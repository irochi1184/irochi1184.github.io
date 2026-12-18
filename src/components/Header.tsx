import { site } from "@/data/site";

export default function Header() {
  return (
    <header id="top" className="site-header">
      <div className="wrap header-inner">
        <a className="wordmark" href="#top">
          <svg viewBox="0 0 48 36" width="42" aria-hidden="true">
            <path fill="#00a38e" d="M0 26 20 2h13L13 26Z"/>
            <path fill="#005652" d="M14 34 34 10h13L27 34Z"/>
          </svg>
          {site.name}
        </a>
        <nav aria-label="メインナビゲーション">
          <a href="#services">研修内容</a>
          <a href="#results">登壇実績</a>
          <a href="#book">著書</a>
          <a href="#works">開発実績</a>
          <a href="#experience">プロフィール</a>
        </nav>
        <a className="primary consult" href="#training-contact">
          <svg viewBox="0 0 24 18" width="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <rect x="1" y="1" width="22" height="16" rx="2"/><path d="m2 3 10 7L22 3"/>
          </svg>研修のご相談
        </a>
      </div>
    </header>
  );
}
