import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <h1 onClick={() => navigate('/')}>SurveyApp</h1>
      <div className="nav-links">
        {token ? (
          <>
            <Link to="/">Dashboard</Link>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="primary-btn">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
