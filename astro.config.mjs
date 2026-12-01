// @ts-check
import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'

// Static site: `npm run build` writes dist/, which Vercel (or Netlify) serves.
export default defineConfig({
  site: 'https://maelstrom-robotics.vercel.app',
  output: 'static',
  // React only powers the interactive islands (3D scenes, contact form);
  // everything else ships as plain HTML.
  integrations: [react()],
  // The desktop app's launch.json uses autoPort and injects PORT; without
  // this the dev server starts on 4321 while the preview waits elsewhere.
  server: { port: Number(process.env.PORT) || 4321 },
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      // Astro already crawls every src component at startup (including the
      // lazy 3D files), so their deps pre-bundle up front.
      include: [
        'three',
        '@react-three/fiber',
        'gsap',
        'gsap/ScrollTrigger',
        'lenis',
      ],
      // This site doesn't use @react-three/drei (three's own loaders and
      // OrbitControls do the job). If it's ever added: Norton quarantines
      // drei's minified pre-bundle as a false positive, which 504s every 3D
      // scene in dev — keep it excluded here and never add it to `include`.
      // Leave Norton alone — this is the agreed workaround.
      exclude: ['@react-three/drei'],
    },
    build: {
      chunkSizeWarningLimit: 1200,
    },
  },
})
