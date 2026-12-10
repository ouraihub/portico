#include <gtk/gtk.h>
#include <gio/gio.h>

static GdkDisplay *display(void) {
    return gtk_init_check(NULL, NULL) ? gdk_display_get_default() : NULL;
}

static GtkClipboard *clipboard(void) {
    GdkDisplay *dpy = display();
    return dpy ? gtk_clipboard_get_for_display(dpy, GDK_SELECTION_CLIPBOARD) : NULL;
}

int portico_linux_clipboard_write(const char *text, int length) {
    GtkClipboard *selection = clipboard();
    if (!selection) return 0;
    gtk_clipboard_set_text(selection, text, length);
    gtk_clipboard_set_can_store(selection, NULL, 0);
    return 1;
}

int portico_linux_clipboard_read(char **text) {
    GtkClipboard *selection = clipboard();
    if (!selection) return 0;
    *text = gtk_clipboard_wait_for_text(selection);
    return 1;
}

int portico_linux_dialog_pick(GtkWindow *parent, unsigned kind, char **path) {
    static const GtkFileChooserAction actions[] = {
        GTK_FILE_CHOOSER_ACTION_OPEN,
        GTK_FILE_CHOOSER_ACTION_SAVE,
        GTK_FILE_CHOOSER_ACTION_SELECT_FOLDER,
    };
    static const char *const titles[] = { "Open File", "Save File", "Select Folder" };
    static gboolean active = FALSE;
    if (active || kind >= G_N_ELEMENTS(actions) || !display()) return 0;
    GtkFileChooserNative *dialog = gtk_file_chooser_native_new(titles[kind], parent, actions[kind], NULL, NULL);
    GtkFileChooser *chooser = GTK_FILE_CHOOSER(dialog);
    gtk_native_dialog_set_modal(GTK_NATIVE_DIALOG(dialog), TRUE);
    gtk_file_chooser_set_local_only(chooser, TRUE);
    if (actions[kind] == GTK_FILE_CHOOSER_ACTION_SAVE) gtk_file_chooser_set_do_overwrite_confirmation(chooser, TRUE);
    active = TRUE;
    const int response = gtk_native_dialog_run(GTK_NATIVE_DIALOG(dialog));
    if (response == GTK_RESPONSE_ACCEPT) *path = gtk_file_chooser_get_filename(chooser);
    g_object_unref(dialog);
    active = FALSE;
    return response == GTK_RESPONSE_CANCEL || response == GTK_RESPONSE_DELETE_EVENT ||
           response == GTK_RESPONSE_NONE || (response == GTK_RESPONSE_ACCEPT && *path != NULL);
}

int portico_linux_open_external(const char *uri) {
    return g_app_info_launch_default_for_uri(uri, NULL, NULL);
}
