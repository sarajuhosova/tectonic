import { defineConfig } from 'vite'

export default defineConfig({
    base: './', // relative paths, so GitHub Pages subfolders work
    server: {
        port: 8080,
        open: true
    },
})
