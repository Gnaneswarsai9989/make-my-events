import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import loginHandler from './api/login.js'
import deleteHandler from './api/delete.js'

/** Serves the /api functions locally (npm run dev / preview) exactly as Vercel does in production */
function localApi(env) {
  const mount = (server) => {
    for (const [k, v] of Object.entries(env)) if (process.env[k] === undefined) process.env[k] = v
    server.middlewares.use('/api/login', (req, res) => loginHandler(req, res))
    server.middlewares.use('/api/delete', (req, res) => deleteHandler(req, res))
  }
  return { name: 'local-api', configureServer: mount, configurePreviewServer: mount }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), localApi(loadEnv(mode, process.cwd(), ''))],
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ['framer-motion'],
        },
      },
    },
  },
}))
