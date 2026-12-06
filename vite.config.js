import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// VITE_BASE is the folder the site is served from. Locally it is '/'. On a
// GitHub Pages project site it is '/<repo-name>/' (set by the deploy workflow).
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
})
