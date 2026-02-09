/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import dts from 'vite-plugin-dts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    dts({
      insertTypesEntry: true,
      include: ['src/components/AnimatedButton']
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/components/AnimatedButton/AnimatedButton.tsx'),
      name: 'AnimatedButton',
      fileName: 'animated-button',
    },
    rollupOptions: {
      external: ['react', 'react-dom', '@fluentui/react-components', '@fluentui/react-icons'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          '@fluentui/react-components': 'FluentUIReactComponents',
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
