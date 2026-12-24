import { useState } from 'react'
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

  return (
    <>
      <Header />
      <main>
        <Hero onInquire={setInquiryType} />
        <Services />
        <Work />
        <About />
      </main>
      <div id="closing">
        <Contact type={inquiryType} onTypeChange={setInquiryType} copyEmail={copy} copyLabel={label} />
        <Footer />
      </div>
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
