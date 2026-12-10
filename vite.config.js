import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { profile } from './src/data/career.js'

// Fills the page title and link-preview tags in index.html from src/data/career.js.
function careerMeta() {
  const escape = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  return {
    name: 'career-meta',
    transformIndexHtml(html) {
      return html
        .replaceAll('%FULL_NAME%', escape(`${profile.firstName} ${profile.lastName}`))
        .replaceAll('%SHORT_DESCRIPTION%', escape(profile.shortDescription))
    },
  }
}

export default defineConfig({
  plugins: [react(), careerMeta()],
})
