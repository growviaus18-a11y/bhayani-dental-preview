import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, existsSync } from 'fs'
import { resolve } from 'path'

// Copy generated dental images to public folder
function copyDentalImages() {
    return {
        name: 'copy-dental-images',
        buildStart() {
            const dest = resolve(__dirname, 'public');
            const files = [
                // Old images
                ['C:/Users/PC/.gemini/antigravity/brain/b33c0814-00ac-4f4f-b40d-c674e8e5c346/teeth_before_1772452628053.png', 'teeth-before.png'],
                ['C:/Users/PC/.gemini/antigravity/brain/b33c0814-00ac-4f4f-b40d-c674e8e5c346/teeth_after_1772452641727.png', 'teeth-after.png'],
                ['C:/Users/PC/.gemini/antigravity/brain/b33c0814-00ac-4f4f-b40d-c674e8e5c346/veneers_smile_1772452658611.png', 'veneers-smile.png'],
                ['C:/Users/PC/.gemini/antigravity/brain/b33c0814-00ac-4f4f-b40d-c674e8e5c346/dental_implant_1772452674971.png', 'dental-implant.png'],
                // New problem images
                ['C:/Users/PC/.gemini/antigravity/brain/04648752-39c7-48ef-8e2e-712536b3bcdd/missing_teeth_problem_1772795623906.png', 'problem-missing.png'],
                ['C:/Users/PC/.gemini/antigravity/brain/04648752-39c7-48ef-8e2e-712536b3bcdd/stained_teeth_problem_1772795669680.png', 'problem-stained.png'],
                ['C:/Users/PC/.gemini/antigravity/brain/04648752-39c7-48ef-8e2e-712536b3bcdd/uneven_smile_problem_1772795642908.png', 'problem-uneven.png'],
            ];
            for (const [srcPath, to] of files) {
                if (existsSync(srcPath)) {
                    try { copyFileSync(srcPath, `${dest}/${to}`); } catch (e) { /* skip if locked */ }
                }
            }
        }
    };
}

export default defineConfig({
    plugins: [copyDentalImages(), react()],
    build: {
        rollupOptions: {
            output: {
                manualChunks: {
                    three: ['three'],
                    gsap: ['gsap'],
                    framer: ['framer-motion'],
                }
            }
        }
    }
})
