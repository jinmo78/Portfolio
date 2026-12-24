import { useEffect, useState } from 'react'
import useCopyEmail from '../hooks/useCopyEmail'

/** 모바일 하단 고정 바. 문의 섹션부터는 같은 버튼이 있으므로 숨깁니다. */
export default function MobileActionBar() {
  const { copy, label } = useCopyEmail()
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
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] transition-transform duration-200 motion-reduce:transition-none md:hidden ${
        hidden ? 'translate-y-full' : ''
      }`}
    >
      <div className="grid grid-cols-2 gap-3">
        <button type="button" onClick={copy} className="h-12 rounded-lg border border-[#bdbdb8] bg-white font-semibold">
          <span aria-live="polite">{label}</span>
        </button>
        <a href="#contact" className="flex h-12 items-center justify-center rounded-lg bg-accent font-semibold text-white">
          문의하기
        </a>
      </div>
    </div>
  )
}
