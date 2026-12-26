import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

const timestamp = Date.now();

export default defineConfig({
  plugins: [react()],
  build: {
    // Force new filenames every build to bust CDN cache
    rollupOptions: {
      output: {
        entryFileNames: `assets/[name]-${timestamp}.js`,
        chunkFileNames: `assets/[name]-${timestamp}.js`,
        assetFileNames: `assets/[name]-${timestamp}.[ext]`,
      },
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      }
    }
  }
})
