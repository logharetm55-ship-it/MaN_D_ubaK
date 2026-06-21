import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const isReplit = !!process.env.REPLIT_DEV_DOMAIN
  const isProduction = mode === 'production'

  return {
    plugins: [react()],
    server: {
      port: 5000,
      host: '0.0.0.0',
      strictPort: true,
      allowedHosts: isReplit ? true : undefined,
      cors: true,
      hmr: isReplit
        ? {
            clientPort: 443,
            protocol: 'wss',
            host: process.env.REPLIT_DEV_DOMAIN,
          }
        : true,
      proxy: isProduction
        ? undefined
        : {
            '/api': {
              target: 'http://localhost:8787',
              changeOrigin: true,
            },
          },
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom', 'react-router-dom'],
            supabase: ['@supabase/supabase-js'],
          },
        },
      },
    },
  }
})
