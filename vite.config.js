import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const streamlitBuild = mode === 'streamlit';

  return {
    base: streamlitBuild ? '/app/static/' : '/',
    plugins: [react()],
    build: {
      outDir: streamlitBuild ? 'static' : 'dist',
      cssCodeSplit: !streamlitBuild,
      rollupOptions: {
        output: {
          ...(streamlitBuild
            ? { inlineDynamicImports: true }
            : {
              manualChunks(id) {
                if (id.includes('/node_modules/three/')) return 'three-vendor';
                if (id.includes('/node_modules/@react-three/fiber/')) return 'fiber-vendor';
                return undefined;
              },
            }),
        },
      },
    },
  };
});
