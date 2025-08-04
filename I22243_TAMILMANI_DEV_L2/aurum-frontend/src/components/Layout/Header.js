import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '../../hooks/useAppSelector';
import { ROLES } from '../../store/slices/authSlice';
import { ANIMATION_CLASSES } from '../../utils/constants';
import Logo from '../Logo';
import Profile from '../Profile';
import './Header.css';

const Header = () => {
  const { isAuthenticated, user, userRole } = useAppSelector((state) => state.auth);
  const [showProfile, setShowProfile] = useState(false);

  const handleProfileClick = () => {
    setShowProfile(true);
  };

  // Show organization tab only for SUPER_USER
  const showOrganizationTab = userRole === ROLES.SUPER_USER;

  return (
    <>
      <header className={`header ${ANIMATION_CLASSES.SLIDE_IN_DOWN}`}>
        <div className="container">
          <div className="header-content">
            <Link to="/" className="logo">
              <Logo size="medium" variant="full" />
            </Link>
            
            <nav className="nav">
              {isAuthenticated ? (
                <>
                  <Link to="/" className="nav-link">Dashboard</Link>
                  <Link to="/products" className="nav-link">Products</Link>
                  {showOrganizationTab && (
                    <Link to="/organizations" className="nav-link">Organizations</Link>
                  )}
                  <Link to="/users" className="nav-link">Users</Link>
                  <Link to="/reports" className="nav-link">Reports</Link>
                </>
              ) : (
                <>
                  <Link to="/login" className="nav-link">Login</Link>
                  <Link to="/register" className="nav-link">Register</Link>
                </>
              )}
            </nav>

            {isAuthenticated && (
              <div className="user-menu">
                <div className="profile-section">
                  <button 
                    className="profile-btn" 
                    onClick={handleProfileClick}
                    title="View Profile"
                  >
                    <div className="profile-avatar">
                      {user?.firstName ? user.firstName.charAt(0).toUpperCase() : 'U'}
                    </div>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>
      
      <Profile isOpen={showProfile} onClose={() => setShowProfile(false)} />
    </>
  );
};

export default Header; 