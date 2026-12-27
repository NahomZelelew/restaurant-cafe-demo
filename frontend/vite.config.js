
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const PACKAGE = process.env.VITE_PACKAGE || 'basic'

if (!['basic', 'standard'].includes(PACKAGE)) {
  throw new Error(`Invalid VITE_PACKAGE: "${PACKAGE}". Must be 'basic' or 'standard'.`)
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
