import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LangContext';
import AuthLayout from '../components/auth/AuthLayout';

export default function SignupPage() {
  const { register } = useAuth();
  const { t } = useLang();
  const navigate = useNavigate();
  const { state } = useLocation(); // the email typed on the welcome page
  const [form, setForm] = useState({ username: '', email: state?.email || '', password: '' });
  const [shy, setShy] = useState(false);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    setBusy(true);
    try {
      await register(form.username, form.email, form.password);
      navigate('/');
    } catch (ex) {
      setErr(ex.message);
      setBusy(false);
    }
  };

  return (
    <AuthLayout
      title={t.signupTitle}
      shy={shy}
      footer={<>{t.haveAccountQ} <Link to="/login">{t.signIn}</Link></>}
    >
      <form onSubmit={submit} className="auth-form">
        <label>{t.username}
          <input value={form.username} onChange={set('username')} required minLength={3} maxLength={20} autoComplete="username" />
        </label>
        <label>{t.email}
          <input type="email" value={form.email} onChange={set('email')} required autoComplete="email" />
        </label>
        <label>{t.password}
          <input
            type="password" value={form.password} onChange={set('password')} required minLength={6} autoComplete="new-password"
            onFocus={() => setShy(true)} onBlur={() => setShy(false)}
          />
        </label>
        {err && <p className="l-err" role="alert">{err}</p>}
        <button className="l-btn-green full" disabled={busy}>{busy ? t.wait : t.signUp}</button>
      </form>
    </AuthLayout>
  );
}
