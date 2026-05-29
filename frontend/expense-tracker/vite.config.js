/*import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  
  optimizeDeps: {
    exclude: ['recharts']
   }
})*/
/*import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      'lodash': 'lodash-es',
    },
  },
  optimizeDeps: {
    exclude: ['recharts'],
  },
})
*/
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      lodash: 'lodash-es', // OK
    },
  },
  optimizeDeps: {
    // ✅ Let Vite auto-optimize recharts
    include: ['react-is'], // only this, NOT 'recharts'
    exclude: [], // explicitly empty to avoid conflict
  },
  build: {
    commonjsOptions: {
      include: [/node_modules/],
    },
  },
})
