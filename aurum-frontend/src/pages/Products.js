import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  clearError,
  clearSuccess,
  fetchProductsByOrganization
} from '../store/slices/productSlice';
import { fetchOrganizations } from '../store/slices/organizationSlice';
import { ROLES } from '../store/slices/authSlice';
import { Header, Footer } from '../components/Layout';
import { ANIMATION_CLASSES } from '../utils/constants';
import ProductCard from '../components/ProductCard';
import './Products.css';

const PRODUCT_TYPES = {
  NECKLACE: 'necklace',
  RING: 'ring',
  BRACELET: 'bracelet',
  EARRINGS: 'earrings',
  PENDANT: 'pendant',
  CHAIN: 'chain'
};

const METAL_TYPES = {
  GOLD: 'gold',
  SILVER: 'silver',
  PLATINUM: 'platinum',
  PALLADIUM: 'palladium'
};

const Products = () => {
  const dispatch = useAppDispatch();
  const { products, loading, error, success } = useAppSelector((state) => state.products);
  const { organizations, loading: orgLoading } = useAppSelector((state) => state.organizations);
  const { userRole, userOrganization, isInitialized } = useAppSelector((state) => state.auth);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(6);
  
  // Filter state
  const [selectedOrganization, setSelectedOrganization] = useState('');
  const [selectedItemType, setSelectedItemType] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    // Only proceed if authentication is initialized
    if (!isInitialized) {
      console.log('Products: Waiting for authentication initialization...');
      return;
    }
    
    console.log('Products: Authentication initialized, checking user role and organization...', {
      userRole,
      userOrganization,
      isAuthenticated: true
    });
    
    if (userRole === ROLES.SUPER_USER) {
      console.log('Products: Fetching all products for SUPER_USER');
      dispatch(fetchProducts());
    } else if (userRole === ROLES.ORG_SUPER_ADMIN && userOrganization) {
      // For ORG_SUPER_ADMIN, fetch products by their organization
      const orgId = userOrganization.id || userOrganization;
      console.log('Products: Fetching products for ORG_SUPER_ADMIN, organization ID:', orgId);
      dispatch(fetchProductsByOrganization(orgId));
    } else if (userRole === ROLES.ORG_SUPER_ADMIN && !userOrganization) {
      console.log('Products: ORG_SUPER_ADMIN but no userOrganization available yet');
    }
    dispatch(fetchOrganizations());
  }, [dispatch, userRole, userOrganization, isInitialized]);

  // Handle the case when userRole is available but userOrganization is not yet loaded
  useEffect(() => {
    // Only proceed if authentication is initialized
    if (!isInitialized) return;
    
    if (userRole === ROLES.ORG_SUPER_ADMIN && !userOrganization && !loading) {
      console.log('Products: Setting up timeout to retry fetching products for ORG_SUPER_ADMIN');
      // If we're ORG_SUPER_ADMIN but userOrganization is not yet available, wait a bit and try again
      const timer = setTimeout(() => {
        console.log('Products: Timeout triggered, checking if userOrganization is now available...', {
          userRole,
          userOrganization
        });
        if (userRole === ROLES.ORG_SUPER_ADMIN && userOrganization) {
          const orgId = userOrganization.id || userOrganization;
          console.log('Products: Timeout success! Fetching products for organization ID:', orgId);
          dispatch(fetchProductsByOrganization(orgId));
        } else {
          console.log('Products: Timeout failed - userOrganization still not available');
        }
      }, 1000); // Wait 1 second for userOrganization to be loaded
      
      return () => clearTimeout(timer);
    }
  }, [dispatch, userRole, userOrganization, loading, isInitialized]);

  // Additional useEffect to handle when userOrganization becomes available after initial load
  useEffect(() => {
    // Only proceed if authentication is initialized
    if (!isInitialized) return;
    
    if (userRole === ROLES.ORG_SUPER_ADMIN && userOrganization && !loading && products.length === 0) {
      // If we're ORG_SUPER_ADMIN, have userOrganization, not loading, but no products loaded yet
      const orgId = userOrganization.id || userOrganization;
      console.log('Products: Fallback useEffect - fetching products for organization ID:', orgId);
      dispatch(fetchProductsByOrganization(orgId));
    }
  }, [dispatch, userRole, userOrganization, loading, products.length, isInitialized]);

  // Aggressive retry mechanism for ORG_SUPER_ADMIN without userOrganization
  useEffect(() => {
    if (!isInitialized || userRole !== ROLES.ORG_SUPER_ADMIN || userOrganization || loading) {
      return;
    }

    console.log('Products: Starting aggressive retry mechanism for ORG_SUPER_ADMIN');
    
    const retryInterval = setInterval(() => {
      console.log('Products: Retry check - userOrganization available?', !!userOrganization);
      
      if (userOrganization) {
        console.log('Products: Retry success! userOrganization found:', userOrganization);
        const orgId = userOrganization.id || userOrganization;
        dispatch(fetchProductsByOrganization(orgId));
        clearInterval(retryInterval);
      }
    }, 500); // Check every 500ms

    // Stop retrying after 10 seconds
    const timeout = setTimeout(() => {
      console.log('Products: Retry timeout - giving up after 10 seconds');
      clearInterval(retryInterval);
    }, 10000);

    return () => {
      clearInterval(retryInterval);
      clearTimeout(timeout);
    };
  }, [dispatch, userRole, userOrganization, loading, isInitialized]);

  useEffect(() => {
    if (success) {
      setTimeout(() => dispatch(clearSuccess()), 3000);
    }
    if (error) {
      setTimeout(() => dispatch(clearError()), 5000);
    }
  }, [success, error, dispatch]);

  // Set default organization filter for ORG_SUPER_ADMIN
  useEffect(() => {
    if (userRole === ROLES.ORG_SUPER_ADMIN && userOrganization) {
      setSelectedOrganization(userOrganization.id?.toString() || userOrganization.toString());
    }
  }, [userRole, userOrganization]);

  const onSubmit = (data) => {
    console.log('Form data being submitted:', data);
    
    const formData = new FormData();
    
    // Add all form fields to FormData
    formData.append('name', data.name);
    formData.append('description', data.description);
    formData.append('price', data.price);
    formData.append('sku', data.sku);
    formData.append('weight', data.weight);
    formData.append('metalType', data.metalType);
    formData.append('itemType', data.itemType);
    formData.append('quantity', data.quantity || 0);
    formData.append('userId', 1); // Default user ID - in real app, get from auth context
    
    // Add organization ID from form - ensure it's a number
    const orgId = parseInt(data.organizationId);
    formData.append('organizationId', orgId);
    console.log('Organization ID being sent:', orgId);
    
    // Add image if selected
    if (selectedImage) {
      formData.append('image', selectedImage);
    }

    if (editingProduct) {
      // For editing, we'll still use the old method since we haven't implemented image update yet
      const productData = {
        ...data,
        price: parseInt(data.price),
        weight: parseFloat(data.weight),
        quantity: parseInt(data.quantity) || 0,
        userId: 1,
        organizationId: parseInt(data.organizationId),
      };
      dispatch(updateProduct({ id: editingProduct.id, productData }));
    } else {
      // For creating new product, use FormData with image
      dispatch(createProduct(formData));
    }
    
    handleCloseForm();
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    // Ensure organizationId is set for the form
    const productWithOrg = {
      ...product,
      organizationId: product.organizationId?.toString() || product.organizationId
    };
    reset(productWithOrg);
    setShowForm(true);
  };

  const handleDelete = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      dispatch(deleteProduct(productId));
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingProduct(null);
    setSelectedImage(null);
    setImagePreview(null);
    reset();
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(file);
      
      // Create preview URL
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Filter products by organization and item type
  const filteredProducts = products.filter(p => {
    // For ORG_SUPER_ADMIN, only show products from their organization
    if (userRole === ROLES.ORG_SUPER_ADMIN) {
      const orgMatch = p.organizationId === (userOrganization?.id || userOrganization);
      const itemTypeMatch = !selectedItemType || p.itemType === selectedItemType;
      return orgMatch && itemTypeMatch;
    }
    
    // For SUPER_USER, show all products with filters
    const orgMatch = !selectedOrganization || p.organizationId === parseInt(selectedOrganization);
    const itemTypeMatch = !selectedItemType || p.itemType === selectedItemType;
    return orgMatch && itemTypeMatch;
  });

  // Pagination logic for products
  const totalProducts = filteredProducts.length;
  const totalPages = Math.ceil(totalProducts / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Handle organization filter change (only for SUPER_USER)
  const handleOrganizationFilter = (organizationId) => {
    setSelectedOrganization(organizationId);
    setCurrentPage(1); // Reset to first page when filter changes
  };

  // Handle item type filter change
  const handleItemTypeFilter = (itemType) => {
    setSelectedItemType(itemType);
    setCurrentPage(1); // Reset to first page when filter changes
  };

  // Get organization name by ID
  const getOrganizationName = (organizationId) => {
    const org = organizations.find(o => o.id === organizationId);
    return org ? org.name : 'Unknown Organization';
  };

  return (
    <div className="products-page">
      <Header />
      
      <main className="products-main">
        <div className="container">
          <div className={`products-header ${ANIMATION_CLASSES.FADE_IN}`}>
            <h1>Products Management</h1>
            <button 
              onClick={() => setShowForm(true)} 
              className="btn btn-primary"
            >
              Add New Product
            </button>
          </div>

          {error && (
            <div className={`alert alert-error ${ANIMATION_CLASSES.BOUNCE_IN}`}>
              {typeof error === 'string' ? error : 'An error occurred'}
            </div>
          )}

          {success && (
            <div className={`alert alert-success ${ANIMATION_CLASSES.BOUNCE_IN}`}>
              {success}
            </div>
          )}

          <div className="products-filters">
            {/* Show organization filter only for SUPER_USER */}
            {userRole === ROLES.SUPER_USER && (
              <div className="filter-section">
                <label className="filter-label">Filter by Organization:</label>
                <select
                  value={selectedOrganization}
                  onChange={(e) => handleOrganizationFilter(e.target.value)}
                  className="form-input"
                  disabled={orgLoading}
                >
                  <option value="">All Organizations</option>
                  {orgLoading ? (
                    <option value="" disabled>Loading organizations...</option>
                  ) : (
                    organizations.map((org) => (
                      <option key={org.id} value={org.id}>
                        {org.name}
                      </option>
                    ))
                  )}
                </select>
              </div>
            )}
            
            <div className="filter-section">
              <label className="filter-label">Filter by Item Type:</label>
              <select
                value={selectedItemType}
                onChange={(e) => handleItemTypeFilter(e.target.value)}
                className="form-input"
              >
                <option value="">All Item Types</option>
                {Object.entries(PRODUCT_TYPES).map(([key, value]) => (
                  <option key={value} value={value}>
                    {key.charAt(0) + key.slice(1).toLowerCase()}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="filter-info">
              <span className="filter-count">
                Showing {currentProducts.length} of {totalProducts} products
                {userRole === ROLES.SUPER_USER && selectedOrganization && ` (filtered by ${organizations.find(org => org.id === parseInt(selectedOrganization))?.name || 'Organization'})`}
                {userRole === ROLES.ORG_SUPER_ADMIN && ` (${getOrganizationName(userOrganization?.id || userOrganization)})`}
                {selectedItemType && `, ${PRODUCT_TYPES[selectedItemType] || selectedItemType}`}
              </span>
            </div>
          </div>

          {/* Show loading while authentication is initializing */}
          {!isInitialized ? (
            <div className="loading">Initializing authentication...</div>
          ) : loading ? (
            <div className="loading">Loading products...</div>
          ) : currentProducts.length === 0 ? (
            <div className="no-data">No products found.</div>
          ) : (
            <div className="products-grid">
              {currentProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onEdit={() => handleEdit(product)}
                  onDelete={() => handleDelete(product.id)}
                  organizationName={getOrganizationName(product.organizationId)}
                />
              ))}
            </div>
          )}

          {/* Products Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="btn btn-secondary"
              >
                Previous
              </button>
              <span className="page-info">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="btn btn-secondary"
              >
                Next
              </button>
            </div>
          )}

          {showForm && (
            <div className={`product-form-overlay ${ANIMATION_CLASSES.FADE_IN}`}>
              <div className="product-form-container">
                <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
                
                <form onSubmit={handleSubmit(onSubmit)} className="product-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Product Name *</label>
                      <input
                        {...register('name', { required: 'Product name is required' })}
                        className="form-input"
                        placeholder="Enter product name"
                      />
                      {errors.name && <span className="error">{errors.name.message}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">SKU</label>
                      <input
                        {...register('sku')}
                        className="form-input"
                        placeholder="Enter SKU"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Description</label>
                    <textarea
                      {...register('description')}
                      className="form-input"
                      rows="3"
                      placeholder="Enter product description"
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Price (₹) *</label>
                      <input
                        {...register('price', { 
                          required: 'Price is required',
                          min: { value: 1, message: 'Price must be greater than 0' }
                        })}
                        type="number"
                        className="form-input"
                        placeholder="Enter price"
                      />
                      {errors.price && <span className="error">{errors.price.message}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Weight (g) *</label>
                      <input
                        {...register('weight', { 
                          required: 'Weight is required',
                          min: { value: 0.1, message: 'Weight must be greater than 0' }
                        })}
                        type="number"
                        step="0.1"
                        className="form-input"
                        placeholder="Enter weight"
                      />
                      {errors.weight && <span className="error">{errors.weight.message}</span>}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Organization *</label>
                      <select
                        {...register('organizationId', { required: 'Organization is required' })}
                        className="form-input"
                        disabled={userRole === ROLES.ORG_SUPER_ADMIN}
                        defaultValue={userRole === ROLES.ORG_SUPER_ADMIN && userOrganization ? 
                          (userOrganization.id || userOrganization) : ''}
                      >
                        <option value="">Select organization</option>
                        {userRole === ROLES.SUPER_USER ? (
                          organizations.map((org) => (
                            <option key={org.id} value={org.id}>
                              {org.name}
                            </option>
                          ))
                        ) : (
                          userOrganization && (
                            <option value={userOrganization.id || userOrganization}>
                              {userOrganization.name || 'Your Organization'}
                            </option>
                          )
                        )}
                      </select>
                      {errors.organizationId && <span className="error">{errors.organizationId.message}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Item Type *</label>
                      <select
                        {...register('itemType', { required: 'Item type is required' })}
                        className="form-input"
                      >
                        <option value="">Select item type</option>
                        {Object.entries(PRODUCT_TYPES).map(([key, value]) => (
                          <option key={value} value={value}>
                            {key.charAt(0) + key.slice(1).toLowerCase()}
                          </option>
                        ))}
                      </select>
                      {errors.itemType && <span className="error">{errors.itemType.message}</span>}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Metal Type</label>
                      <select
                        {...register('metalType')}
                        className="form-input"
                      >
                        {Object.entries(METAL_TYPES).map(([key, value]) => (
                          <option key={value} value={value}>
                            {key.charAt(0) + key.slice(1).toLowerCase().replace('_', ' ')}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Quantity</label>
                      <input
                        {...register('quantity')}
                        type="number"
                        className="form-input"
                        placeholder="Enter quantity"
                        defaultValue="0"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Product Image</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="form-input"
                      style={{ padding: '8px' }}
                    />
                    {imagePreview && (
                      <div style={{ marginTop: '10px' }}>
                        <img 
                          src={imagePreview} 
                          alt="Preview" 
                          style={{ 
                            maxWidth: '100px', 
                            maxHeight: '100px', 
                            objectFit: 'cover',
                            border: '1px solid #ddd',
                            borderRadius: '4px'
                          }} 
                        />
                      </div>
                    )}
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                      {loading ? 'Saving...' : (editingProduct ? 'Update Product' : 'Create Product')}
                    </button>
                    <button type="button" onClick={handleCloseForm} className="btn btn-secondary">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Products; 