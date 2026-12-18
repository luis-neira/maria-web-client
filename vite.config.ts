import { reactRouter } from '@react-router/dev/vite'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'DEV_ALLOWED_HOSTS')

  return {
    plugins: [reactRouter()],
    server: {
      proxy: {
        '/api': {
          target: 'http://localhost:3000',
          changeOrigin: true
        }
      },
      allowedHosts: (env.DEV_ALLOWED_HOSTS ?? '')
        .split(',')
        .map(host => host.trim())
        .filter(Boolean)
    },
    resolve: {
      tsconfigPaths: true
    }
  }
})
