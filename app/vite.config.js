import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        jasaKontraktorRumah: resolve(__dirname, 'jasa-kontraktor-rumah/index.html'),
        tentangKami: resolve(__dirname, 'tentang-kami/index.html'),
        layananKami: resolve(__dirname, 'layanan-kami/index.html'),
        portofolio: resolve(__dirname, 'portofolio/index.html'),
        faq: resolve(__dirname, 'faq/index.html'),
        admin: resolve(__dirname, 'admin/index.html'),
      },
    },
  },
});
