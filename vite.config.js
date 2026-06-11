import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative base so the build works on GitHub Pages project sites
  // (taha1243.github.io/portfolio-website) and custom domains alike.
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // Keep the 3D runtime in its own chunk so the content shell
        // loads and renders before WebGL code is even fetched.
        manualChunks(id) {
          if (id.includes('node_modules/three') || id.includes('@react-three')) {
            return 'three'
          }
        },
      },
    },
  },
})
