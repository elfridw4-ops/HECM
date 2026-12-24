import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copie src/assets dans dist/ afin que les URL absolues depuis la racine
      // (ex. « /src/assets/images/... ») restent valides en production. Ne pas retirer.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    // Pré-groupe React et les bibliothèques de hooks au démarrage pour éviter
    // qu’une découverte tardive sans HMR ne duplique React entre deux empreintes .vite/deps.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // Le HMR est désactivé dans AI Studio via la variable d’environnement DISABLE_HMR.
      // Ne pas modifier : la surveillance des fichiers est coupée pour éviter les clignotements.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Désactive la surveillance des fichiers quand DISABLE_HMR vaut true pour économiser le CPU.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
