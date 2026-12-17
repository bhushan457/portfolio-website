import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configured for GitHub Pages deployment at https://bhushan457.github.io/portfolio-website/
export default defineConfig({
  plugins: [react()],
  base: '/portfolio-website/',
});
