import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import api from '../api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      await Swal.fire({
        icon: 'success',
        title: 'Login Successful!',
        text: 'Welcome back.',
        timer: 1500,
        showConfirmButton: false
      });
      
      navigate('/');
    } catch (err: any) {
      const errorMsg = err.response?.data?.error || 'Invalid credentials. Please try again.';
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: errorMsg,
      });
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-form">
      <h2>Login to SurveyApp</h2>
      <form onSubmit={handleLogin}>
        <input 
          type="email" 
          placeholder="Email address" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? <><span className="spinner"></span>Logging in...</> : 'Login'}
        </button>
      </form>
      <p style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.9rem' }}>
        Don't have an account? <a href="/register" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>Register first</a>
      </p>
    </div>
  );
};

export default Login;
