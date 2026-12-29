import CopyToast from './components/CopyToast'
import Footer from './components/Footer'
import Header from './components/Header'
import { site } from './data/portfolio'
import SlopChecker from './features/slop/SlopChecker'
import useCopyText from './hooks/useCopyText'

export default function SlopCheckPage() {
  const { copy, label, message } = useCopyText(site.email, { idle: '이메일 복사', done: '이메일이 복사되었습니다' })

  return (
    <>
      <a className="sr-only focus:not-sr-only focus:fixed focus:z-[60] focus:bg-white focus:p-3" href="#top">본문으로 이동</a>
      <Header path="/tools/slop-check/" />
      <main id="top" className="shell pt-10 pb-20 md:pt-16">
        <p className="studio-label" lang="en">Free AI Tool</p>
        <h1 className="section-title mt-3">AI 글투 검사기</h1>
        <p className="mt-3 mb-8 max-w-2xl text-[17px] text-muted">
          글을 붙여넣으면 AI가 쓴 것처럼 읽히는 한국어 표현을 찾아 점수와 고치는 방법을 보여 줍니다.
        </p>
        <SlopChecker />
      </main>
      <Footer home="/" copyEmail={copy} copyLabel={label} />
      <CopyToast message={message} />
    </>
  )
}
