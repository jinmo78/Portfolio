import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'

export default function mount(Page) {
  const root = document.getElementById('root')
  const app = (
    <StrictMode>
      <Page />
    </StrictMode>
  )

  // 배포용 HTML에는 본문이 이미 들어 있고, 개발 서버에서는 비어 있습니다.
  if (root.hasChildNodes()) {
    hydrateRoot(root, app)
  } else {
    createRoot(root).render(app)
  }
}
