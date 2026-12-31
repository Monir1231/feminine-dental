import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Build for the Muse Space static renderer, which requires a classic script.
// Same source/data/design as the normal build; only the bundle format differs.
const preloadHero = {
  name: 'preload-hero',
  transformIndexHtml(html, ctx) {
    const hero = Object.keys(ctx.bundle || {}).find((f) => /hero-supplied-[^/]+\.webp$/.test(f))
    if (!hero) return html
    return html.replace('</head>', `    <link rel="preload" as="image" href="./${hero}" fetchpriority="high" />\n  </head>`)
  },
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), preloadHero],
  build: {
    outDir: '/tmp/feminine-space-dist',
    emptyOutDir: true,
    rollupOptions: {
      output: { format: 'iife', inlineDynamicImports: true },
    },
  },
})
