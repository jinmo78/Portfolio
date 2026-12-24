import { useEffect, useState } from 'react'
import Icon from './Icon'

export default function MobileActionBar({ copyEmail, copyLabel }) {
  const [hidden, setHidden] = useState(false)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const updateTop = () => setShowTop(window.scrollY > 120)
    updateTop()
    window.addEventListener('scroll', updateTop, { passive: true })

    // 문의 영역에 진입하면 하단 바를 숨기고 맨 위로 버튼을 내립니다.
    const observer = new IntersectionObserver(([entry]) => {
      setHidden(entry.isIntersecting || entry.boundingClientRect.top < 0)
    }, {
      rootMargin: '0px 0px -20% 0px',
    })
    observer.observe(document.getElementById('contact'))
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', updateTop)
    }
  }, [])

  return (
    <>
      <a
        href="#top"
        aria-label="맨 위로"
        title="맨 위로"
        inert={!showTop}
        className={`back-to-top ${hidden ? 'bar-hidden' : ''}`}
      >
        <Icon name="arrow" className="size-5 -rotate-90" />
      </a>
      <div
        inert={hidden}
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/80 px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-4px_24px_rgb(24_27_35/5%)] backdrop-blur-[12px] transition-transform duration-200 motion-reduce:transition-none md:hidden ${hidden ? 'translate-y-full' : ''}`}
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <button type="button" onClick={copyEmail} className="button button-secondary px-2">
            {copyLabel}
          </button>
          <a href="#contact" className="button button-primary">
            문의하기
          </a>
        </div>
      </div>
    </>
  )
}
