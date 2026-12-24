import { useEffect, useState } from 'react'

/** 모바일 하단 고정 바. 문의 섹션부터는 같은 버튼이 있으므로 숨깁니다. */
export default function MobileActionBar({ copyEmail, copyLabel }) {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const target = document.getElementById('closing')
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), {
      rootMargin: '0px 0px -20% 0px',
    })
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return (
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
  )
}
