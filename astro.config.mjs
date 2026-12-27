import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://vinaykumarnaguru.com',
  // Keeps your current addresses working: /services.html, /projects.html
  build: { format: 'file' },
});
