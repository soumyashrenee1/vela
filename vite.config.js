import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' makes all asset URLs relative, so the build works whether it's served
// from a domain root or a GitHub Pages project sub-path (username.github.io/<repo>/).
export default defineConfig({
  base: './',
  plugins: [react()],
})
