import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';
import { loginUser } from '../services/authService';
import { isValidEmail } from '../utils/helpers';
import { FiMail, FiLock, FiLogIn } from 'react-icons/fi';
import { GiLeafSwirl } from 'react-icons/gi';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, isAuth } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in
  React.useEffect(() => {
    if (isAuth) navigate('/dashboard', { replace: true });
  }, [isAuth, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validations
    if (!email || !password) {
      setError('Por favor, completa todos los campos');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Por favor, introduce un email válido');
      return;
    }

    setLoading(true);
    try {
      const data = await loginUser(email, password);
      login(data.user);
      navigate('/dashboard');
    } catch (err) {
      const message = err.response?.data?.message || 'Error al iniciar sesión';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page" id="login-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-logo">
            <div className="auth-logo-icon">
              <GiLeafSwirl />
            </div>
            <h1>HabitFlow</h1>
            <p>Inicia sesión para gestionar tus hábitos</p>
          </div>

          {error && (
            <div className="alert-custom mb-3" id="login-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} id="login-form">
            <div className="form-floating">
              <input
                type="email"
                className="form-control"
                id="login-email"
                placeholder="correo@ejemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
              <label htmlFor="login-email">
                <FiMail className="me-2" />
                Correo electrónico
              </label>
            </div>

            <div className="form-floating">
              <input
                type="password"
                className="form-control"
                id="login-password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
              <label htmlFor="login-password">
                <FiLock className="me-2" />
                Contraseña
              </label>
            </div>

            <button
              type="submit"
              className="btn btn-accent w-100 mt-2"
              disabled={loading}
              id="login-submit"
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" />
                  Iniciando sesión...
                </>
              ) : (
                <>
                  <FiLogIn className="me-2" />
                  Iniciar Sesión
                </>
              )}
            </button>
          </form>

          <div className="auth-link">
            ¿No tienes cuenta?{' '}
            <Link to="/register" id="link-to-register">Regístrate aquí</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
