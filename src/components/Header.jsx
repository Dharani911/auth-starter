// App header with brand, simple nav, and login/logout action.
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { getToken, clearToken, getUsername } from '../services/tokenStorage';

export default function Header() {
  const token = getToken();
  const name = getUsername();
  const navigate = useNavigate();

  const logout = () => {
    clearToken();
    navigate('/login', { replace: true });
  };

  return (
    <header className="header">
      <Link to="/" className="brand">Auth Starter</Link>
      <nav className="nav">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/profile">Profile</NavLink>
        {token ? (
          <>
            <span style={{
              fontSize: 14, padding: '4px 10px', border: '1px solid var(--border)',
              borderRadius: 999, background: '#fff'
            }}>
              Hi, {name || 'user'}
            </span>
            <button className="btn" onClick={logout}>Logout</button>
          </>
        ) : (
          <NavLink to="/login" className="btn">Login</NavLink>
        )}
      </nav>
    </header>
  );
}
