import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    fs: {
      deny: [
        '**/reference-assets/**',
        '**/.tools/**',
        '**/.qa/**',
        '.env',
        '.env.*',
        '*.{crt,pem}',
      ],
    },
  },
})
