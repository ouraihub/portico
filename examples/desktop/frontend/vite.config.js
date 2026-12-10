import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// The production SDK must load before hydration. In development, do not
// serve it at all: WebView2 can expose chrome.webview even with messaging off.
const noDesktopBridge = {
  name: 'portico-no-dev-bridge',
  enforce: 'pre',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url?.split('?', 1)[0] !== '/bridge.js') return next();
      res.statusCode = 404;
      res.end();
    });
  },
};

export default defineConfig(({ command }) => {
  const fixture = process.env.PORTICO_DEV_FIXTURE_PORT;
  const proxy = command === 'serve' && fixture !== undefined;
  if (proxy && (!/^[1-9]\d{0,4}$/.test(fixture) || Number(fixture) > 65535)) {
    throw new Error('PORTICO_DEV_FIXTURE_PORT must be a loopback port number');
  }
  return {
    plugins: [sveltekit({
      adapter: adapter({ pages: '../src/assets', assets: '../src/assets', fallback: 'index.html' }),
      paths: { relative: false },
      csp: {
        mode: 'hash',
        directives: {
          'default-src': ['none'],
          'script-src': ['self'],
          'style-src': ['self'],
          'connect-src': [proxy ? 'self' : 'none'],
          'frame-src': ['none'],
          'object-src': ['none'],
          'base-uri': ['none'],
          'form-action': ['none'],
        },
      },
    }), ...(proxy ? [noDesktopBridge] : [])],
    build: { modulePreload: { polyfill: false } },
    server: {
      host: '127.0.0.1', strictPort: true, cors: false, ws: false,
      proxy: proxy ? { '^/api/health$': {
        target: `http://127.0.0.1:${fixture}`,
        changeOrigin: true,
        configure(server) {
          server.on('proxyReq', (request) => {
            for (const name of ['authorization', 'cookie', 'x-portico-desktop-token']) request.removeHeader(name);
          });
        }
      } } : undefined
    }
  };
});
