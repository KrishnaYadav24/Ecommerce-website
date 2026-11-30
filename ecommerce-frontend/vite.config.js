import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['fix-workspace-preview-error-frontend-a48165e7c2d49d5f.v0.build'],
  },
})
