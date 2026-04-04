import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      build: {
        chunkSizeWarningLimit: 1200,
        rollupOptions: {
          output: {
            manualChunks(id) {
              if (!id.includes('node_modules')) return;

              if (id.includes('@google/genai')) return 'vendor-genai';
              if (id.includes('firebase') || id.includes('@firebase')) return 'vendor-firebase';

              const reactPackages = [
                '/react/',
                '/react-dom/',
                '/scheduler/',
                '/react-router/',
                '/react-markdown/',
                '/@hello-pangea/',
                '/react-is/',
                '/react/jsx-runtime'
              ];
              if (reactPackages.some(pkg => id.includes(pkg))) {
                return 'vendor-react';
              }

              return 'vendor';
            }
          }
        }
      }
    };
});
