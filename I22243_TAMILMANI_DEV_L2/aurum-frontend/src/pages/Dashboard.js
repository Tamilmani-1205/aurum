import React, { useEffect, useState } from 'react';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { fetchProducts } from '../store/slices/productSlice';
import { fetchOrganizations } from '../store/slices/organizationSlice';
import { Header, Footer } from '../components/Layout';
import { ANIMATION_CLASSES } from '../utils/constants';
import './Dashboard.css';

const Dashboard = () => {
  const dispatch = useAppDispatch();
  const { products, loading: productsLoading } = useAppSelector((state) => state.products);
  const { organizations, loading: orgsLoading } = useAppSelector((state) => state.organizations);
  const { user } = useAppSelector((state) => state.auth);
  
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchOrganizations());
  }, [dispatch]);

  const totalProducts = products.length;
  const totalOrganizations = organizations.length;
  const lowStockProducts = products.filter(p => p.quantity < 10).length;
  const outOfStockProducts = products.filter(p => p.quantity === 0).length;

  // Get user role
  const userRole = user?.roles || '';
  const isSuperUser = userRole.includes('SUPER_USER');
  const isOrgAdmin = userRole.includes('ORG_SUPER_ADMIN');

  // Sort data by created_at desc and get items for carousel
  const sortedProducts = [...products].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const sortedOrganizations = [...organizations].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  
  const carouselItems = isSuperUser ? sortedOrganizations : sortedProducts;
  const maxIndex = Math.max(0, carouselItems.length - 1);

  const handlePrevious = () => {
    setCurrentIndex(prev => prev > 0 ? prev - 1 : maxIndex);
  };

  const handleNext = () => {
    setCurrentIndex(prev => prev < maxIndex ? prev + 1 : 0);
  };

  const renderCarouselItem = () => {
    if (carouselItems.length === 0) {
      return (
        <div className="no-items">
          <p>No {isSuperUser ? 'organizations' : 'products'} found.</p>
        </div>
      );
    }

    const item = carouselItems[currentIndex];
    
    if (isSuperUser) {
      // Render organization item
      return (
        <div className="carousel-item organization-item">
          <div className="item-image">
            <div className="org-icon">🏢</div>
          </div>
          <div className="item-content">
            <h4>{item.name}</h4>
            <p>Email: {item.email}</p>
            <p>Phone: {item.phone}</p>
            <p>Address: {item.address}</p>
            <p className="item-date">Created: {new Date(item.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      );
    } else {
      // Render product item
      return (
        <div className="carousel-item product-item">
          <div className="item-image">
            {item.imageData ? (
              <img 
                src={`data:${item.imageContentType};base64,${item.imageData}`} 
                alt={item.name}
                className="product-image"
              />
            ) : (
              <div className="product-icon">📦</div>
            )}
          </div>
          <div className="item-content">
            <h4>{item.name}</h4>
            <p>Price: ₹{item.price}</p>
            <p>Quantity: {item.quantity} in stock</p>
            <p>Type: {item.itemType}</p>
            <p className="item-date">Created: {new Date(item.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="dashboard">
      <Header />
      
      <main className="dashboard-main">
        <div className="container">
          <div className={`dashboard-header ${ANIMATION_CLASSES.FADE_IN}`}>
            <h1>Welcome to Aurum Dashboard</h1>
            <p>Manage your gold products and organizations efficiently</p>
          </div>

          <div className="dashboard-stats">
            <div className={`stat-card ${ANIMATION_CLASSES.SLIDE_IN_UP}`}>
              <div className="stat-icon">📦</div>
              <div className="stat-content">
                <h3>{totalProducts}</h3>
                <p>Total Products</p>
              </div>
            </div>

            <div className={`stat-card ${ANIMATION_CLASSES.SLIDE_IN_UP}`}>
              <div className="stat-icon">🏢</div>
              <div className="stat-content">
                <h3>{totalOrganizations}</h3>
                <p>Organizations</p>
              </div>
            </div>

            <div className={`stat-card ${ANIMATION_CLASSES.SLIDE_IN_UP}`}>
              <div className="stat-icon">⚠️</div>
              <div className="stat-content">
                <h3>{lowStockProducts}</h3>
                <p>Low Stock Items</p>
              </div>
            </div>

            <div className={`stat-card ${ANIMATION_CLASSES.SLIDE_IN_UP}`}>
              <div className="stat-icon">❌</div>
              <div className="stat-content">
                <h3>{outOfStockProducts}</h3>
                <p>Out of Stock</p>
              </div>
            </div>
          </div>

          <div className="dashboard-sections">
            <div className={`recent-products ${ANIMATION_CLASSES.SLIDE_IN_LEFT}`}>
              <h2>Recent {isSuperUser ? 'Organizations' : 'Products'}</h2>
              {(isSuperUser ? orgsLoading : productsLoading) ? (
                <div className="loading">Loading {isSuperUser ? 'organizations' : 'products'}...</div>
              ) : (
                <div className="carousel-container">
                  <button 
                    className="carousel-arrow carousel-arrow-left" 
                    onClick={handlePrevious}
                    disabled={carouselItems.length <= 1}
                  >
                    ‹
                  </button>
                  
                  <div className="carousel-content">
                    {renderCarouselItem()}
                  </div>
                  
                  <button 
                    className="carousel-arrow carousel-arrow-right" 
                    onClick={handleNext}
                    disabled={carouselItems.length <= 1}
                  >
                    ›
                  </button>
                </div>
              )}
            </div>

            <div className={`quick-actions ${ANIMATION_CLASSES.SLIDE_IN_RIGHT}`}>
              <h2>Quick Actions</h2>
              <div className="action-buttons">
                <button className="btn btn-primary">Add New Product</button>
                <button className="btn btn-secondary">View All Products</button>
                <button className="btn btn-secondary">Manage Organizations</button>
                <button className="btn btn-secondary">User Management</button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard; 