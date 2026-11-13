import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LangContext';
import AuthLayout from '../components/auth/AuthLayout';

export default function LoginPage() {
  const { login } = useAuth();
  const { t } = useLang();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [shy, setShy] = useState(false); // the character closes its eyes while you type a password
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    setBusy(true);
    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (ex) {
      setErr(ex.message);
      setBusy(false);
    }
  };

  return (
    <AuthLayout
      title={t.loginTitle}
      shy={shy}
      footer={<>{t.newHereQ} <Link to="/signup">{t.signUp}</Link></>}
    >
      <form onSubmit={submit} className="auth-form">
        <label>{t.email}
          <input type="email" value={form.email} onChange={set('email')} required autoComplete="email" />
        </label>
        <label>{t.password}
          <input
            type="password" value={form.password} onChange={set('password')} required autoComplete="current-password"
            onFocus={() => setShy(true)} onBlur={() => setShy(false)}
          />
        </label>
        {err && <p className="l-err" role="alert">{err}</p>}
        <button className="l-btn-green full" disabled={busy}>{busy ? t.wait : t.login}</button>
      </form>
    </AuthLayout>
  );
}
