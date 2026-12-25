import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  base: './',
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ test: /node_modules/, name: 'vendor' }],
        },
      },
    },
  },
})
