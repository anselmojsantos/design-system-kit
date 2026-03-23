import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
 
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      '@ds': resolve(__dirname, './src/design-system'),
      '@tokens': resolve(__dirname, './src/design-system/tokens'),
      '@theme': resolve(__dirname, './src/design-system/theme'),
      '@atoms': resolve(__dirname, './src/design-system/components/atoms'),
      '@molecules': resolve(__dirname, './src/design-system/components/molecules'),
    },
  },
  css: { devSourcemap: true },
  server: { port: 5173, open: true },
})