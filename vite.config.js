import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages では /task-board/ の下で配信されるため、相対パスで読み込む
  base: './',
  plugins: [react()],
})
