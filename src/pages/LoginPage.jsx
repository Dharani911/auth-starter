// Login page: centered card; saves fake token + username then goes to /profile.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { setToken, setUsername } from '../services/tokenStorage';
import Layout from '../components/Layout';

export default function LoginPage() {
  const [username, setUsernameInput] = useState('');
  const [password, setPasswordInput] = useState('');
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (!username || !password) return setErr('Enter username and password');
    if (username.length < 4 || password.length < 4) return setErr('Too short');

    setToken('fake-jwt-' + Date.now());
    setUsername(username);
    navigate('/profile', { replace: true });
  };

  return (
    <Layout title="Login">
      <div className="vh-center">
        <div className="card card-lg" style={{ width: 380 }}>
          <h2 className="title-xl" style={{ marginTop: 0 }}>Welcome back</h2>
          {err && <div style={{ color: '#dc2626', marginBottom: 6 }}>{err}</div>}
          <form onSubmit={submit} className="form-grid">
            <input
              placeholder="username"
              value={username}
              onChange={(e) => setUsernameInput(e.target.value)}
              autoFocus
            />
            <input
              placeholder="password"
              type="password"
              value={password}
              onChange={(e) => setPasswordInput(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Sign in</button>
          </form>
        </div>
      </div>
    </Layout>
  );
}
