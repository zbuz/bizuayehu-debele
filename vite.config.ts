import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes the build work from any folder or sub-path
// (GitHub Pages, Netlify, Vercel, S3 — no extra config needed).
export default defineConfig({
  plugins: [react()],
  base: '/bizuayehu-debele',
});
