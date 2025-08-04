import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { logout } from '../store/slices/authSlice';
import { ANIMATION_CLASSES } from '../utils/constants';
import './Profile.css';

const Profile = ({ isOpen, onClose }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, userRole, userOrganization } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
    onClose(); // Close the profile modal after logout
  };

  if (!isOpen) return null;

  return (
    <div className={`profile-overlay ${ANIMATION_CLASSES.FADE_IN}`} onClick={onClose}>
      <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
        <div className="profile-header">
          <h2>User Profile</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="profile-content">
          <div className="profile-avatar">
            <div className="avatar-circle">
              {user?.firstName ? user.firstName.charAt(0).toUpperCase() : 'U'}
            </div>
          </div>
          
          <div className="profile-info">
            <div className="info-group">
              <label>Full Name</label>
              <span>{user?.firstName} {user?.lastName || 'N/A'}</span>
            </div>
            
            <div className="info-group">
              <label>Email</label>
              <span>{user?.email || 'N/A'}</span>
            </div>
            
            <div className="info-group">
              <label>Role</label>
              <span className="role-badge">{userRole || 'N/A'}</span>
            </div>
            
            {userOrganization && (
              <div className="info-group">
                <label>Organization</label>
                <span>{userOrganization.name || 'N/A'}</span>
              </div>
            )}
            
            <div className="info-group">
              <label>Phone</label>
              <span>{user?.phone || 'N/A'}</span>
            </div>
            
            <div className="info-group">
              <label>Status</label>
              <span className={`status-badge ${user?.isActive ? 'active' : 'inactive'}`}>
                {user?.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>
            
            <div className="info-group">
              <label>User ID</label>
              <span>{user?.id || 'N/A'}</span>
            </div>
          </div>
        </div>
        
        <div className="profile-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <button className="btn btn-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile; 