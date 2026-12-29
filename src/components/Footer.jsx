import { appCatalog, site } from '../data/portfolio'
import ExternalLink from './ExternalLink'
import { Brand } from './Header'
import Icon from './Icon'

export default function Footer({ home = '', copyEmail, copyLabel }) {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-inquiry">
          <div>
            <h2>함께 만들고 싶은 <span>프로젝트가 있으신가요?</span></h2>
            <p>웹 · 앱 · AI 개발 프로젝트에 대해 이야기 나눠보세요.</p>
          </div>
          <a href={`${home}#contact`} className="button footer-cta">
            프로젝트 문의하기
            <Icon name="external" className="size-5" />
          </a>
        </div>

        <div className="footer-info">
          <Brand home={home} />
          <div className="footer-email">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <button type="button" aria-label={copyLabel} title={copyLabel} onClick={copyEmail}>
              <Icon name="copy" className="size-4" />
            </button>
          </div>
          <nav className="footer-links" aria-label="앱 소개 및 블로그">
            <ExternalLink href={appCatalog}>
              앱 소개
              <Icon name="external" className="size-4" />
            </ExternalLink>
            <ExternalLink href="https://truelab-dev.tistory.com/" className="footer-blog">
              <span lang="en">Blog</span>
              엉클트루
              <Icon name="external" className="size-4" />
            </ExternalLink>
          </nav>
          <p className="footer-credit">© {site.name}</p>
        </div>
      </div>
    </footer>
  )
}
