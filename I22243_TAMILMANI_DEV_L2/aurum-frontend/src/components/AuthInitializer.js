import React, { useEffect } from 'react';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { getUserInfoFromToken, initializeAuth } from '../store/slices/authSlice';

const AuthInitializer = ({ children }) => {
  const dispatch = useAppDispatch();
  const { token, isAuthenticated, isInitialized } = useAppSelector((state) => state.auth);

  useEffect(() => {
    const initializeAuthState = async () => {
      console.log('AuthInitializer: Starting initialization', { token: !!token, isAuthenticated, isInitialized });
      
      // If we have a token but no user data, try to restore the session
      if (token && !isAuthenticated) {
        console.log('AuthInitializer: Attempting to restore session with token');
        try {
          await dispatch(getUserInfoFromToken()).unwrap();
          console.log('AuthInitializer: Session restored successfully');
        } catch (error) {
          console.log('AuthInitializer: Failed to restore session:', error);
          // Mark as initialized even if session restoration fails
          dispatch(initializeAuth());
        }
      } else {
        console.log('AuthInitializer: No token or already authenticated, marking as initialized');
        dispatch(initializeAuth());
      }
    };

    if (!isInitialized) {
      initializeAuthState();
    }
  }, [dispatch, token, isAuthenticated, isInitialized]);

  console.log('AuthInitializer: Render state', { token: !!token, isAuthenticated, isInitialized });

  // Show loading while initializing
  if (!isInitialized) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #f4e4bc 0%, #f7e7c3 25%, #faf0d7 50%, #fdf8e8 75%, #fff9f0 100%)'
      }}>
        <div style={{
          textAlign: 'center',
          padding: '2rem',
          background: 'rgba(255, 255, 255, 0.9)',
          borderRadius: '12px',
          boxShadow: '0 8px 32px rgba(255, 215, 0, 0.2)'
        }}>
          <div style={{
            fontSize: '3.5rem',
            marginBottom: '1rem',
            animation: 'shimmer 2s ease-in-out infinite',
            background: 'linear-gradient(135deg, #FFD700, #FFA500, #FF8C00)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontWeight: '900',
            fontFamily: 'Arial, sans-serif',
            textShadow: '0 0 20px rgba(255, 215, 0, 0.3)',
            letterSpacing: '-2px'
          }}>
            A
          </div>
          <div style={{
            fontSize: '1.2rem',
            color: '#2c3e50',
            fontWeight: '600',
            marginBottom: '0.5rem'
          }}>
            Aurum Gold
          </div>
          <div style={{
            fontSize: '0.9rem',
            color: '#7f8c8d'
          }}>
            Initializing...
          </div>
        </div>
      </div>
    );
  }

  return children;
};

export default AuthInitializer; 