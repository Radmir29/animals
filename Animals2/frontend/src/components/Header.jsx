import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../api';

function Header() {
  const navigate = useNavigate();
  const user = authService.getUser();
  const isAuth = authService.isAuthenticated();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <Link to="/">
        <h1>🦁 Animals Database</h1>
      </Link>
      <nav className="nav">
        <Link to="/">Animals</Link>
        {isAuth && (
          <>
            <Link to="/sightings">Sightings</Link>
            <Link to="/favorites">Favorites</Link>
          </>
        )}
        {!isAuth ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <div className="user-info">
            <span>👤 {user?.username}</span>
            <button onClick={handleLogout} className="btn btn-small btn-secondary">
              Logout
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;
