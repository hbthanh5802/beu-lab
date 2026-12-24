import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv, type Connect } from 'vite'
import { createNodeMediaHandler } from './server/media-node.ts'

export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ['MEDIA_', 'SAVERAPI_KEY']), ...process.env }
  const provider = env.MEDIA_PROVIDER ?? (env.SAVERAPI_KEY ? 'saverapi' : 'mock')
  const handler = createNodeMediaHandler({ ...env, MEDIA_PROVIDER: provider })
  function mountApi(server: { middlewares: Connect.Server }) {
    server.middlewares.use((req, res, next) => {
      if (req.url?.split('?')[0] !== '/api/media/resolve') return next()
      void handler(req, res)
    })
  }

  return {
    define: {
      'import.meta.env.MEDIA_DEMO': JSON.stringify(provider === 'mock'),
    },
    envPrefix: ['VITE_'],
    devtools: {
      // Remove this `apply` property to enable devtools for build as well
      apply: 'serve',
    },
    plugins: [
      { name: 'beu-media-api', configureServer: mountApi, configurePreviewServer: mountApi },
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      tailwindcss(),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
