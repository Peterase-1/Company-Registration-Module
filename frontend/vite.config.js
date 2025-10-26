import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  const isProduction = mode === 'production'

  return {
    plugins: [react()],
    resolve: {
      alias: {
        'firebase/app': 'firebase/app',
        'firebase/auth': 'firebase/auth',
        'firebase/analytics': 'firebase/analytics'
      }
    },
    server: {
      port: 3000,
      proxy: {
        '/api': {
          target: 'http://localhost:5000',
          changeOrigin: true
        }
      }
    },
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      sourcemap: !isProduction,
      minify: isProduction ? 'esbuild' : false,
      rollupOptions: {
        output: {
          manualChunks: (id) => {
            if (id.includes('node_modules')) {
              if (id.includes('react') || id.includes('react-dom')) {
                return 'vendor'
              }
              if (id.includes('@mui')) {
                return 'mui'
              }
              if (id.includes('react-router')) {
                return 'router'
              }
              if (id.includes('@reduxjs') || id.includes('react-redux')) {
                return 'redux'
              }
              if (id.includes('firebase')) {
                return 'firebase'
              }
              return 'utils'
            }
          }
        }
      },
      esbuild: isProduction ? {
        drop: ['console', 'debugger']
      } : {}
    },
    define: {
      __APP_VERSION__: JSON.stringify(process.env.npm_package_version)
    },
    envPrefix: 'VITE_',
    envDir: '.',
    env: {
      VITE_API_URL: process.env.VITE_API_URL || 'http://localhost:5000/api',
      VITE_FIREBASE_API_KEY: process.env.VITE_FIREBASE_API_KEY || '',
      VITE_FIREBASE_AUTH_DOMAIN: process.env.VITE_FIREBASE_AUTH_DOMAIN || '',
      VITE_FIREBASE_PROJECT_ID: process.env.VITE_FIREBASE_PROJECT_ID || '',
      VITE_FIREBASE_STORAGE_BUCKET: process.env.VITE_FIREBASE_STORAGE_BUCKET || '',
      VITE_FIREBASE_MESSAGING_SENDER_ID: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
      VITE_FIREBASE_APP_ID: process.env.VITE_FIREBASE_APP_ID || '',
      VITE_FIREBASE_MEASUREMENT_ID: process.env.VITE_FIREBASE_MEASUREMENT_ID || '',
      VITE_CLOUDINARY_CLOUD_NAME: process.env.VITE_CLOUDINARY_CLOUD_NAME || '',
      VITE_CLOUDINARY_UPLOAD_PRESET: process.env.VITE_CLOUDINARY_UPLOAD_PRESET || ''
    }
  }
})
