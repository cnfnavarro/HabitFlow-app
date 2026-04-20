import React from 'react';
import { useAuth } from '../utils/AuthContext';
import { useNavigate } from 'react-router-dom';
import { getInitials } from '../utils/helpers';
import { FiLogOut } from 'react-icons/fi';
import { GiLeafSwirl } from 'react-icons/gi';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="app-navbar" id="main-navbar">
      <div className="container">
        <div className="d-flex align-items-center justify-content-between">
          <div className="navbar-brand-custom">
            <div className="navbar-brand-icon">
              <GiLeafSwirl />
            </div>
            <span>HabitFlow</span>
          </div>

          <div className="user-menu">
            <span className="user-name d-none d-md-inline">
              {user?.name}
            </span>
            <div className="user-avatar" id="user-avatar">
              {getInitials(user?.name)}
            </div>
            <button
              className="btn btn-logout"
              onClick={handleLogout}
              id="btn-logout"
              title="Cerrar sesión"
            >
              <FiLogOut className="me-1" />
              Salir
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
