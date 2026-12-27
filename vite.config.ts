import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api/movies': {
          target: 'https://api.themoviedb.org',
          changeOrigin: true,
          rewrite: path => path.replace(/^\/api\/movies/, '/3/search/movie'),
          configure: proxy => {
            proxy.on('proxyReq', proxyReq => {
              const targetUrl = new URL(
                proxyReq.path,
                'https://api.themoviedb.org'
              );
              targetUrl.searchParams.set('api_key', env.TMDB_API_KEY ?? '');
              proxyReq.path = `${targetUrl.pathname}${targetUrl.search}`;
            });
          }
        }
      }
    }
  };
});
