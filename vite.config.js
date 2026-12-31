import { defineConfig } from 'vite';

// Relative base so the built app works under any subpath
// (GitHub Pages serves it at /<repo>/).
export default defineConfig({
  base: './',
  server: {
    proxy: {
      // Same-origin proxy for the EMT live feed (it sends no CORS headers).
      // Prod hosts can map the same path — see vercel.json / public/_redirects.
      '/emt-live': {
        target: 'https://datosabiertos.malaga.eu',
        changeOrigin: true,
        headers: { 'user-agent': 'Mozilla/5.0 (malaga-3d live feed)' },
        rewrite: () => '/recursos/transporte/EMT/EMTlineasUbicaciones/lineasyubicaciones.geojson'
      }
    }
  }
});
