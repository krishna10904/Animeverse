import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { socket } from '../socket';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LangContext';
import AuthHeader from '../components/auth/AuthHeader';
import CharacterStage from '../components/character/CharacterStage';

export default function WelcomePage() {
  const { continueAsGuest } = useAuth();
  const { t } = useLang();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [online, setOnline] = useState(0);

  // live visitor count right on the landing page
  useEffect(() => {
    const on = (n) => setOnline(n);
    socket.on('online', on);
    return () => socket.off('online', on);
  }, []);

  const submit = (e) => {
    e.preventDefault();
    navigate('/signup', { state: { email } });
  };

  return (
    <div className="light-page">
      <AuthHeader />

      <section className="l-hero">
        <Link to="/signup" className="l-pill">
          <i /> {t.heroPill(online)} <span aria-hidden="true">›</span>
        </Link>

        <h1 className="l-title">{t.heroTitle}</h1>

        <form className="l-cta" onSubmit={submit}>
          <div className="l-email">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.emailPlaceholder} aria-label={t.email} />
            <button className="l-btn-green">{t.signUpCta}</button>
          </div>
          <button type="button" className="l-btn-light" onClick={continueAsGuest}>{t.guestCta}</button>
        </form>

        <p className="l-small">{t.haveAccountQ} <Link to="/login">{t.signIn}</Link></p>

        <CharacterStage label={t.pickBuddy} />
      </section>

      <div className="l-line" />

      <section className="l-features">
        {t.features.map((f) => (
          <article key={f.t}>
            <h3>{f.t}</h3>
            <p>{f.d}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
