import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

/**
 * The sandbox preview proxies port 3000 and rewrites the Host header to the
 * sandbox host. In preview mode only, allow the preview domains so the dev
 * server answers them. With BASE44_PREVIEW_MODE unset, Vite keeps its default
 * host checking untouched.
 */
function previewAllowedHosts(): string[] | undefined {
  const hosts = new Set<string>()

  const injected = process.env.__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS
  if (injected) {
    injected.split(',').map((host) => host.trim()).filter(Boolean).forEach((host) => hosts.add(host))
  }

  if (process.env.BASE44_PREVIEW_MODE === '1') {
    const domain = process.env.BASE44_SANDBOX_HOST_DOMAIN
    const publicSuffix = process.env.BASE44_PUBLIC_HOST_SUFFIX
    if (domain) {
      hosts.add(domain)
      hosts.add(`.${domain}`)
    }
    if (publicSuffix) hosts.add(`.${publicSuffix}`)
  }

  return hosts.size > 0 ? [...hosts] : undefined
}

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: previewAllowedHosts(),
    // Bind mounts inside containers often miss inotify events; polling keeps
    // the preview in sync. Opt-in via CHOKIDAR_USEPOLLING=1 (set by Compose).
    watch: { usePolling: process.env.CHOKIDAR_USEPOLLING === '1' },
  },
})
