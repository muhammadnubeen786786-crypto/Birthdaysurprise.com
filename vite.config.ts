import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Preview hosts: the sandbox proxy forwards `Host: <port>-<sandbox id>.<domain>`
 * and the browser sends `Origin: https://3000-<public suffix>`.
 * In preview mode we extend Vite's host allowlist with the sandbox wildcard only.
 * Everywhere else the allowlist stays empty (Vite's default behaviour).
 */
const previewMode = process.env.BASE44_PREVIEW_MODE === '1';
const sandboxDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN;

const allowedHosts =
  previewMode && sandboxDomain ? [`.${sandboxDomain}`] : [];

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts,
    hmr: previewMode ? { clientPort: 443, protocol: 'wss' } : true,
    watch: {
      // Bind mounts on Linux VMs do not always emit native FS events.
      usePolling: previewMode,
      interval: 220,
    },
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts,
  },
  build: {
    target: 'es2020',
    sourcemap: false,
    chunkSizeWarningLimit: 900,
  },
});
