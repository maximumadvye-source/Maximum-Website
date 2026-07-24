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
        minify: 'terser',
        terserOptions: {
            compress: {
                drop_console: true
            }
        },
        rollupOptions: {
            output: {
                manualChunks: {
                    'vendor': ['src/components/navbar.js']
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