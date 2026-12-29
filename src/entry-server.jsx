import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import SlopCheckPage from './SlopCheckPage.jsx'

// 빌드할 때 본문을 채울 HTML 파일과 화면입니다. 페이지를 추가하면 vite.config.js의 input에도 넣습니다.
const pages = {
  'index.html': App,
  'tools/slop-check/index.html': SlopCheckPage,
}

export const files = Object.keys(pages)

export function render(file) {
  const Page = pages[file]
  return renderToString(
    <StrictMode>
      <Page />
    </StrictMode>,
  )
}
