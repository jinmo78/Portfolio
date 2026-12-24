import { useEffect, useState } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import MobileActionBar from './components/MobileActionBar'
import Services from './components/Services'
import Work from './components/Work'
import { site } from './data/portfolio'
import useCopyText from './hooks/useCopyText'

export default function App() {
  const { copy, label, message } = useCopyText(site.email, {
    idle: '이메일 복사',
    done: '이메일이 복사되었습니다',
  })
  const [inquiryType, setInquiryType] = useState('')

  // 개발 서버에서는 브라우저가 처음 해시를 찾을 때 본문이 아직 비어 있습니다.
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (!target || window.scrollY > 0) return
    const frame = requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant' }))
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('entered')
        observer.unobserve(entry.target)
      }
    })
    document.querySelectorAll('.section-space').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="sr-only focus:not-sr-only focus:fixed focus:z-[60] focus:bg-white focus:p-3" href="#top">본문으로 이동</a>
      <Header />
      <main>
        <Hero onInquire={setInquiryType} />
        <Services onInquire={setInquiryType} />
        <Work />
        <About />
        <Contact type={inquiryType} onTypeChange={setInquiryType} copyEmail={copy} copyLabel={label} />
      </main>
      <Footer copyEmail={copy} copyLabel={label} />
      <MobileActionBar copyEmail={copy} copyLabel={label} />
      <div role="status" aria-atomic="true" className="pointer-events-none fixed inset-x-4 bottom-[calc(var(--mobile-bar-space)+0.75rem)] z-50 flex justify-center md:bottom-6">
        {message && (
          <p className="copy-toast rounded-full border border-white/15 bg-ink px-4 py-2.5 text-center text-sm font-semibold text-white shadow-lg">
            {message}
          </p>
        )}
      </div>
    </>
  )
}
