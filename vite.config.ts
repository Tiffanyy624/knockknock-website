import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      port: 3000,
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            // Core React — loads first, tiny
            'vendor-react': ['react', 'react-dom', 'react-router-dom'],
            // Firebase — loads after auth check
            'vendor-firebase': ['firebase/app', 'firebase/auth', 'firebase/firestore'],
            // Animation libs — loads with UI
            'vendor-motion': ['motion/react', 'gsap'],
            // Three.js + R3F — only needed on 3D pages
            'vendor-three': ['three', '@react-three/fiber', '@react-three/drei'],
            // Zustand state
            'vendor-state': ['zustand'],
          },
        },
      },
    },
  };
});
