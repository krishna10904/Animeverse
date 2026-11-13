import { useAuth } from '../../context/AuthContext';
import { useLang } from '../../context/LangContext';
import AuthHeader from './AuthHeader';
import CharacterStage from '../character/CharacterStage';

// Shared look of the Login and Signup pages: character on top, form card below.
export default function AuthLayout({ title, shy, children, footer }) {
  const { continueAsGuest } = useAuth();
  const { t } = useLang();
  return (
    <div className="light-page">
      <AuthHeader />
      <main className="auth-wrap">
        <CharacterStage compact shy={shy} showPicker={false} />
        <div className="auth-card">
          <h1>{title}</h1>
          {children}
          <div className="or"><span>{t.or}</span></div>
          <button type="button" className="l-btn-light full" onClick={continueAsGuest}>{t.guestCta}</button>
          <p className="guest-note">{t.guestNote}</p>
          <p className="auth-foot">{footer}</p>
        </div>
      </main>
    </div>
  );
}
