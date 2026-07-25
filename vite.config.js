import { defineConfig } from 'vite';

export default defineConfig({
    server: {
        port: 5173,
        open: true,
        strictPort: false
    },
    build: {
        outDir: 'dist',
        assetsDir: 'assets',
        minify: false,
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes('src/components/navbar.js')) {
                        return 'vendor';
                    }
                }
            }
        }
    },
    css: {
        preprocessorOptions: {
            scss: {
                additionalData: `$primary: #0EA5E9;`
            }
        }
    },
    publicDir: 'public',
    base: '/'
});