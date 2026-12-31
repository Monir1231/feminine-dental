import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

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
})
