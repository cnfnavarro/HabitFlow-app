import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';
import { registerUser } from '../services/authService';
import { isValidEmail, isValidPassword } from '../utils/helpers';
import { FiUser, FiMail, FiLock, FiUserPlus } from 'react-icons/fi';
import { GiLeafSwirl } from 'react-icons/gi';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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
    if (!name || !email || !password || !confirmPassword) {
      setError('Por favor, completa todos los campos');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Por favor, introduce un email válido');
      return;
    }
    if (!isValidPassword(password)) {
      setError('La contraseña debe tener al menos 6 caracteres');
      return;
    }
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    setLoading(true);
    try {
      const data = await registerUser(name, email, password);
      login(data.user);
      navigate('/dashboard');
    } catch (err) {
      const message = err.response?.data?.message || 'Error al registrarse';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page" id="register-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-logo">
            <div className="auth-logo-icon">
              <GiLeafSwirl />
            </div>
            <h1>HabitFlow</h1>
            <p>Crea tu cuenta y empieza a mejorar tus hábitos</p>
          </div>

          {error && (
            <div className="alert-custom mb-3" id="register-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} id="register-form">
            <div className="form-floating">
              <input
                type="text"
                className="form-control"
                id="register-name"
                placeholder="Tu nombre"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
              />
              <label htmlFor="register-name">
                <FiUser className="me-2" />
                Nombre completo
              </label>
            </div>

            <div className="form-floating">
              <input
                type="email"
                className="form-control"
                id="register-email"
                placeholder="correo@ejemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
              <label htmlFor="register-email">
                <FiMail className="me-2" />
                Correo electrónico
              </label>
            </div>

            <div className="form-floating">
              <input
                type="password"
                className="form-control"
                id="register-password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
              />
              <label htmlFor="register-password">
                <FiLock className="me-2" />
                Contraseña (mín. 6 caracteres)
              </label>
            </div>

            <div className="form-floating">
              <input
                type="password"
                className="form-control"
                id="register-confirm-password"
                placeholder="Confirmar contraseña"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
              />
              <label htmlFor="register-confirm-password">
                <FiLock className="me-2" />
                Confirmar contraseña
              </label>
            </div>

            <button
              type="submit"
              className="btn btn-accent w-100 mt-2"
              disabled={loading}
              id="register-submit"
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" />
                  Registrando...
                </>
              ) : (
                <>
                  <FiUserPlus className="me-2" />
                  Crear Cuenta
                </>
              )}
            </button>
          </form>

          <div className="auth-link">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" id="link-to-login">Inicia sesión</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
