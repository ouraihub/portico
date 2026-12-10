#include <gtk/gtk.h>
#include <glib/gstdio.h>
#include <webkit2/webkit2.h>
#include <string.h>

/* The Zig Host stays alive through widget destruction and filter cancellation. */
typedef struct {
    int (*document)(void *, const char *);
    void (*load)(void *, int);
    void (*message)(void *, const char *, size_t);
    void (*close)(void *);
} Callbacks;

typedef struct {
    void *host;
    const Callbacks *callbacks;
    GtkWidget *window;
    WebKitWebView *view;
    char *uri;
    WebKitUserContentFilterStore *store;
    GCancellable *filter_pending;
    char *filter_dir;
    int filter_active;
    int normal_width, normal_height;
} View;

static const char world[] = "Portico";
static const char relay[] =
    "(()=>{const nonce=Array.from(crypto.getRandomValues(new Uint8Array(16)),"
    "b=>b.toString(16).padStart(2,'0')).join('');"
    "const send=window.webkit.messageHandlers.portico;"
    "Object.defineProperty(window,'porticoReceive',{value:(key,value)=>{"
    "if(key===nonce)window.dispatchEvent(new CustomEvent('portico-native-message',{detail:value}));}});"
    "window.addEventListener('portico-page-message',e=>{"
    "if(e.target===window&&typeof e.detail==='string'&&e.detail.length<=16430)send.postMessage(nonce+':'+e.detail);});"
    "Object.defineProperty(window,'porticoStart',{value:key=>send.postMessage(nonce+':'+key)});})();";

static gboolean delete_window(GtkWidget *widget, GdkEvent *event, View *v) {
    (void)widget; (void)event;
    v->callbacks->close(v->host);
    return TRUE;
}

static gboolean policy(WebKitWebView *web, WebKitPolicyDecision *decision, WebKitPolicyDecisionType type, View *v) {
    (void)web;
    if (type == WEBKIT_POLICY_DECISION_TYPE_NEW_WINDOW_ACTION) goto deny;
    if (type == WEBKIT_POLICY_DECISION_TYPE_RESPONSE) {
        WebKitResponsePolicyDecision *response = WEBKIT_RESPONSE_POLICY_DECISION(decision);
        if (!webkit_response_policy_decision_is_mime_type_supported(response)) goto deny;
        if (webkit_response_policy_decision_is_main_frame_main_resource(response)) {
            WebKitURIResponse *head = webkit_response_policy_decision_get_response(response);
            if (!v->callbacks->document(v->host, webkit_uri_response_get_uri(head))) goto deny;
        }
        return FALSE;
    }
    if (type == WEBKIT_POLICY_DECISION_TYPE_NAVIGATION_ACTION) {
        WebKitNavigationAction *action = webkit_navigation_policy_decision_get_navigation_action(WEBKIT_NAVIGATION_POLICY_DECISION(decision));
        if (v->callbacks->document(v->host, webkit_uri_request_get_uri(webkit_navigation_action_get_request(action)))) return FALSE;
    }
 deny:
    webkit_policy_decision_ignore(decision);
    return TRUE;
}

static void load_changed(WebKitWebView *web, WebKitLoadEvent event, View *v) {
    (void)web;
    v->callbacks->load(v->host, event);
}

static gboolean load_failed(WebKitWebView *web, WebKitLoadEvent event, const char *uri, GError *error, View *v) {
    (void)web; (void)event; (void)uri;
    if (!g_error_matches(error, WEBKIT_NETWORK_ERROR, WEBKIT_NETWORK_ERROR_CANCELLED) &&
        !g_error_matches(error, WEBKIT_POLICY_ERROR, WEBKIT_POLICY_ERROR_FRAME_LOAD_INTERRUPTED_BY_POLICY_CHANGE))
        v->callbacks->load(v->host, -1);
    return TRUE;
}

static void terminated(WebKitWebView *web, WebKitWebProcessTerminationReason reason, View *v) {
    (void)web; (void)reason;
    v->callbacks->load(v->host, -1);
}

static void message(WebKitUserContentManager *manager, WebKitJavascriptResult *result, View *v) {
    (void)manager;
    JSCValue *value = webkit_javascript_result_get_js_value(result);
    if (!jsc_value_is_string(value) || !v->callbacks->document(v->host, webkit_web_view_get_uri(v->view))) return;
    GBytes *bytes = jsc_value_to_string_as_bytes(value);
    gsize n;
    const char *text = g_bytes_get_data(bytes, &n);
    if (n && n <= 6 * 16384 + 128) v->callbacks->message(v->host, text, n);
    g_bytes_unref(bytes);
}

static void filtered(GObject *object, GAsyncResult *result, gpointer data) {
    View *v = data;
    GError *error = NULL;
    WebKitUserContentFilter *filter = webkit_user_content_filter_store_save_finish(WEBKIT_USER_CONTENT_FILTER_STORE(object), result, &error);
    v->filter_active = 0;
    if (filter) {
        webkit_user_content_manager_add_filter(webkit_web_view_get_user_content_manager(v->view), filter);
        webkit_user_content_filter_unref(filter);
        if (!g_cancellable_is_cancelled(v->filter_pending)) webkit_web_view_load_uri(v->view, v->uri);
    } else if (!g_cancellable_is_cancelled(v->filter_pending)) {
        g_warning("Portico content filter: %s", error ? error->message : "not created");
        v->callbacks->load(v->host, -1);
    }
    g_clear_error(&error);
}

void *portico_linux_new(void *host, const Callbacks *callbacks, const char *title, int width, int height, int min_width, int min_height, int resizable, int decorations, int center, const char *profile) {
    if (!gtk_init_check(NULL, NULL)) return NULL;
    View *v = g_new0(View, 1);
    v->host = host;
    v->callbacks = callbacks;
    v->normal_width = width;
    v->normal_height = height;
    v->window = gtk_window_new(GTK_WINDOW_TOPLEVEL);
    WebKitWebsiteDataManager *data = webkit_website_data_manager_new("base-data-directory", profile, "base-cache-directory", profile, NULL);
    WebKitWebContext *context = webkit_web_context_new_with_website_data_manager(data);
    g_object_unref(data);
    webkit_website_data_manager_set_network_proxy_settings(webkit_web_context_get_website_data_manager(context), WEBKIT_NETWORK_PROXY_MODE_NO_PROXY, NULL);
    v->view = WEBKIT_WEB_VIEW(webkit_web_view_new_with_context(context));
    g_object_unref(context);
    WebKitSettings *settings = webkit_web_view_get_settings(v->view);
    webkit_settings_set_enable_developer_extras(settings, FALSE);
    webkit_settings_set_enable_media_stream(settings, FALSE);
    webkit_settings_set_javascript_can_open_windows_automatically(settings, FALSE);
    GdkGeometry geometry = { .min_width = min_width, .min_height = min_height };
    gtk_window_set_title(GTK_WINDOW(v->window), title);
    gtk_window_set_default_size(GTK_WINDOW(v->window), width, height);
    gtk_window_set_geometry_hints(GTK_WINDOW(v->window), NULL, &geometry, GDK_HINT_MIN_SIZE);
    gtk_window_set_resizable(GTK_WINDOW(v->window), resizable);
    gtk_window_set_decorated(GTK_WINDOW(v->window), decorations);
    if (center) gtk_window_set_position(GTK_WINDOW(v->window), GTK_WIN_POS_CENTER);
    gtk_container_add(GTK_CONTAINER(v->window), GTK_WIDGET(v->view));
    g_signal_connect(v->window, "delete-event", G_CALLBACK(delete_window), v);
    g_signal_connect(v->view, "decide-policy", G_CALLBACK(policy), v);
    g_signal_connect(v->view, "load-changed", G_CALLBACK(load_changed), v);
    g_signal_connect(v->view, "load-failed", G_CALLBACK(load_failed), v);
    g_signal_connect(v->view, "web-process-terminated", G_CALLBACK(terminated), v);
    return v;
}

int portico_linux_start(View *v, const char *content, unsigned port, int mode) {
    gtk_widget_show_all(v->window);
    if (mode == 0) {
        webkit_settings_set_enable_javascript(webkit_web_view_get_settings(v->view), FALSE);
        webkit_web_view_load_html(v->view, content, NULL);
        return 1;
    }
    WebKitUserContentManager *manager = webkit_web_view_get_user_content_manager(v->view);
    if (mode == 2) {
        g_signal_connect(manager, "script-message-received::portico", G_CALLBACK(message), v);
        if (!webkit_user_content_manager_register_script_message_handler_in_world(manager, "portico", world)) return 0;
        WebKitUserScript *script = webkit_user_script_new_for_world(relay, WEBKIT_USER_CONTENT_INJECT_TOP_FRAME, WEBKIT_USER_SCRIPT_INJECT_AT_DOCUMENT_START, world, NULL, NULL);
        webkit_user_content_manager_add_script(manager, script);
        webkit_user_script_unref(script);
        script = webkit_user_script_new("Object.defineProperty(window,'porticoWebKit',{value:true})", WEBKIT_USER_CONTENT_INJECT_TOP_FRAME, WEBKIT_USER_SCRIPT_INJECT_AT_DOCUMENT_START, NULL, NULL);
        webkit_user_content_manager_add_script(manager, script);
        webkit_user_script_unref(script);
    }
    /* Block external and child-document network loads before a request is sent. */
    char *rules = g_strdup_printf("[{\"trigger\":{\"url-filter\":\".*\"},\"action\":{\"type\":\"block\"}},"
        "{\"trigger\":{\"url-filter\":\"^http://127[.]0[.]0[.]1:%u/\"},\"action\":{\"type\":\"ignore-previous-rules\"}}%s]", port,
        mode == 2 ? ",{\"trigger\":{\"url-filter\":\".*\",\"resource-type\":[\"child-document\"]},\"action\":{\"type\":\"block\"}}" : "");
    GBytes *source = g_bytes_new_take(rules, strlen(rules));
    v->filter_dir = g_dir_make_tmp("portico-filter-XXXXXX", NULL);
    if (!v->filter_dir) { g_bytes_unref(source); return 0; }
    v->uri = g_strdup(content);
    v->store = webkit_user_content_filter_store_new(v->filter_dir);
    v->filter_pending = g_cancellable_new();
    v->filter_active = 1;
    webkit_user_content_filter_store_save(v->store, "policy", source, v->filter_pending, filtered, v);
    g_bytes_unref(source);
    return 1;
}

void portico_linux_eval(View *v, const char *script, size_t length) {
    webkit_web_view_evaluate_javascript(v->view, script, (gssize)length, world, NULL, NULL, NULL, NULL);
}

static gboolean tick(gpointer unused) { (void)unused; return G_SOURCE_REMOVE; }
void portico_linux_pump(void) {
    guint timer = g_timeout_add(50, tick, NULL);
    g_main_context_iteration(NULL, TRUE);
    if (g_main_context_find_source_by_id(NULL, timer)) g_source_remove(timer);
}

void portico_linux_destroy(View *v) {
    if (v->filter_pending) {
        g_cancellable_cancel(v->filter_pending);
        while (v->filter_active) g_main_context_iteration(NULL, TRUE);
        g_object_unref(v->filter_pending);
        g_object_unref(v->store);
    }
    GtkWidget *widget = v->window;
    gtk_widget_destroy(widget);
    if (v->filter_dir) {
        GDir *dir = g_dir_open(v->filter_dir, 0, NULL);
        if (dir) {
            const char *name;
            while ((name = g_dir_read_name(dir))) {
                char *path = g_build_filename(v->filter_dir, name, NULL);
                g_remove(path);
                g_free(path);
            }
            g_dir_close(dir);
        }
        g_rmdir(v->filter_dir);
        g_free(v->filter_dir);
    }
    g_free(v->uri);
    g_free(v);
}

void portico_linux_focus(View *v) { gtk_window_present(GTK_WINDOW(v->window)); }
void portico_linux_minimize(View *v) { gtk_window_iconify(GTK_WINDOW(v->window)); }
void portico_linux_maximize(View *v, int maximize) {
    if (maximize) gtk_window_maximize(GTK_WINDOW(v->window));
    else gtk_window_unmaximize(GTK_WINDOW(v->window));
}
void portico_linux_resize(View *v, int width, int height) {
    v->normal_width = width;
    v->normal_height = height;
    gtk_window_resize(GTK_WINDOW(v->window), width, height);
}
void portico_linux_geometry(View *v, int *width, int *height, int *normal_width, int *normal_height, int *maximized, int *focused) {
    GdkWindow *window = gtk_widget_get_window(v->window);
    GdkWindowState state = window ? gdk_window_get_state(window) : 0;
    gtk_window_get_size(GTK_WINDOW(v->window), width, height);
    *maximized = !!(state & GDK_WINDOW_STATE_MAXIMIZED);
    *focused = gtk_window_is_active(GTK_WINDOW(v->window));
    if (!(state & (GDK_WINDOW_STATE_MAXIMIZED | GDK_WINDOW_STATE_ICONIFIED | GDK_WINDOW_STATE_FULLSCREEN))) {
        v->normal_width = *width;
        v->normal_height = *height;
    }
    *normal_width = v->normal_width;
    *normal_height = v->normal_height;
}
void *portico_linux_parent(View *v) { return v->window; }

size_t portico_linux_version(char *out, size_t capacity) {
    int len = g_snprintf(out, capacity, "%u.%u.%u", webkit_get_major_version(), webkit_get_minor_version(), webkit_get_micro_version());
    return len > 0 && (size_t)len < capacity ? (size_t)len : 0;
}
