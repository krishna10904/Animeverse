import { Link } from 'react-router-dom';
import { useLang } from '../../context/LangContext';

export default function AuthHeader() {
  const { lang, setLang, t } = useLang();
  return (
    <header className="l-header">
      <Link to="/welcome" className="l-logo" aria-label="AnimeVerse">
        <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
          <circle cx="16" cy="16" r="16" fill="#0d1117" />
          <path d="M16 6l2.6 6.2 6.7.5-5.1 4.4 1.6 6.5L16 19.9l-5.8 3.7 1.6-6.5-5.1-4.4 6.7-.5z" fill="#ff5c8a" />
        </svg>
        <span>anime<b>verse</b></span>
      </Link>

      <div className="l-right">
        <div className="l-lang" role="group" aria-label="Language">
          <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
          <button className={lang === 'ja' ? 'on' : ''} onClick={() => setLang('ja')}>日本語</button>
        </div>
        <Link to="/login" className="l-signin">{t.signIn}</Link>
        <Link to="/signup" className="l-btn-dark">{t.signUp}</Link>
      </div>
    </header>
  );
}
