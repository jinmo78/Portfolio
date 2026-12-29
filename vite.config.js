import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import workspace from './workspace/plugin.js'

const page = path => fileURLToPath(new URL(path, import.meta.url))

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  base: '/',
  appType: 'mpa',
  plugins: [react(), tailwindcss(), workspace()],
  // 여기에 넣은 페이지만 배포됩니다. /workspace/는 개발 서버 전용이라 넣지 않습니다.
  build: isSsrBuild ? {} : {
    rolldownOptions: {
      input: {
        main: page('./index.html'),
        'slop-check': page('./tools/slop-check/index.html'),
      },
    },
  },
}))
