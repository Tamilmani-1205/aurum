import React from 'react';
import { ANIMATION_CLASSES } from '../../utils/constants';
import './Footer.css';

const Footer = () => {
  return (
    <footer className={`footer ${ANIMATION_CLASSES.SLIDE_IN_UP}`}>
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Aurum</h3>
            <p>Gold Management Application</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/products">Products</a></li>
              <li><a href="/organizations">Organizations</a></li>
              <li><a href="/users">Users</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>Email: info@aurum.com</p>
            <p>Phone: +1 234 567 890</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Aurum. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 