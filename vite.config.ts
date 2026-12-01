import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // The desktop app's launch.json uses autoPort and injects PORT; without
    // this line Vite starts on 5173 while the preview waits elsewhere.
    port: Number(process.env.PORT) || 5173,
    strictPort: false,
  },

  optimizeDeps: {
    // Lazy-loaded 3D chunks: crawl them at startup so their deps pre-bundle
    // up front instead of re-optimizing (and 504-ing) mid-session.
    entries: ['index.html', 'src/three/**/*.tsx'],
    include: [
      'three',
      '@react-three/fiber',
      'gsap',
      'gsap/ScrollTrigger',
      'lenis',
      // CJS deps of the excluded drei package need individual interop
      '@react-three/drei > stats.js',
      '@react-three/drei > stats-gl',
      '@react-three/drei > hls.js',
      'zustand',
      'zustand/traditional',
    ],
    // Norton quarantines the esbuild-minified drei pre-bundle as a false
    // positive, which 504s every 3D scene in dev. Serving drei's plain ESM
    // source avoids creating that file at all. Do NOT add drei to `include`.
    // Leave Norton alone — this is the agreed workaround.
    exclude: ['@react-three/drei'],
  },
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@react-three/fiber', '@react-three/drei'],
        },
      },
    },
  },
})
