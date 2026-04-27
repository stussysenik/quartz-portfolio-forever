import { defineConfig } from 'vite'
import preact from '@preact/preset-vite'
import path from 'node:path'

export default defineConfig({
  plugins: [preact()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './quartz'),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
      },
    },
  },
  build: {
    lib: {
      entry: path.resolve(__dirname, 'quartz/bootstrap-cli.mjs'),
      formats: ['es'],
    },
    rollupOptions: {
      external: ['fsevents', 'chokidar', 'sharp'],
    },
  },
})
