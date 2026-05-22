import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'
import fs from 'fs'

const presentationFiles = fs.existsSync('src/presentations')
  ? fs.readdirSync('src/presentations').filter(f => f.endsWith('.html'))
  : []

const presentationInputs = presentationFiles.reduce((acc, file) => {
  const name = file.replace('.html', '')
  acc[`src/presentations/${name}`] = resolve(import.meta.dirname, `src/presentations/${file}`)
  return acc
}, {})

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        ...presentationInputs,
      },
    },
  },
})
