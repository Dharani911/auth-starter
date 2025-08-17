// Private profile: greet the user and offer logout.
import { useNavigate } from 'react-router-dom';
import { clearToken, getUsername } from '../services/tokenStorage';
import Layout from '../components/Layout';

export default function ProfilePage() {
  const navigate = useNavigate();
  const name = getUsername() || 'there';

  const logout = () => {
    clearToken();
    navigate('/login', { replace: true });
  };

  return (
    <Layout title="Profile">
      <div className="stack-sm">
        <h2 className="title-xl" style={{ marginTop: 0 }}>Hello, {name} 👋</h2>
        <button className="btn" onClick={logout}>Logout</button>
      </div>
    </Layout>
  );
}
