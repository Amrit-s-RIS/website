import { defineConfig } from 'astro/config';

// Static output; Vercel serves dist/ as-is.
export default defineConfig({
  output: 'static',
  site: 'https://maelstrom-robotics.vercel.app',
});
