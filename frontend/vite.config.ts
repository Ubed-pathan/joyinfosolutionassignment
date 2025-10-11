import { defineConfig } from 'vite'

// Minimal config without the React plugin to avoid ESM require issues.
// The project also has an ESM config (vite.config.mts). If you prefer using
// the React plugin, remove this file and keep vite.config.mts.
export default defineConfig({
  server: {
    port: 5173
  }
})
