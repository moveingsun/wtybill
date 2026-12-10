import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: ['index.html', 'videos.html', 'creators.html', 'memes.html', 'about.html', '404.html'],
    },
  },
});
