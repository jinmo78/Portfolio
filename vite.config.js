import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const page = path => fileURLToPath(new URL(path, import.meta.url))

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  base: '/',
  appType: 'mpa',
  plugins: [react(), tailwindcss()],
  // 여기에 넣은 페이지만 배포됩니다.
  build: isSsrBuild ? {} : {
    rolldownOptions: {
      input: {
        main: page('./index.html'),
        'slop-check': page('./tools/slop-check/index.html'),
      },
    },
  },
}))
