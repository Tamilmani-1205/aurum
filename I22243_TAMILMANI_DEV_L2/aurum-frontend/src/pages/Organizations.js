import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import {
  fetchOrganizations,
  createOrganization,
  updateOrganization,
  deleteOrganization,
  clearError,
  clearSuccess
} from '../store/slices/organizationSlice';
import { Header, Footer } from '../components/Layout';
import { ANIMATION_CLASSES } from '../utils/constants';
import './Organizations.css';

const Organizations = () => {
  const dispatch = useAppDispatch();
  const { organizations, loading, error, success } = useAppSelector((state) => state.organizations);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(6);
  
  // Filter state
  const [selectedStatus, setSelectedStatus] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingOrganization, setEditingOrganization] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    dispatch(fetchOrganizations());
  }, [dispatch]);

  useEffect(() => {
    if (success) {
      setTimeout(() => dispatch(clearSuccess()), 3000);
    }
    if (error) {
      setTimeout(() => dispatch(clearError()), 5000);
    }
  }, [success, error, dispatch]);

  const onSubmit = (data) => {
    const organizationData = {
      ...data,
      isActive: data.isActive === 'true',
    };

    if (editingOrganization) {
      dispatch(updateOrganization({ id: editingOrganization.id, organizationData }));
    } else {
      dispatch(createOrganization(organizationData));
    }
    
    handleCloseForm();
  };

  const handleEdit = (organization) => {
    setEditingOrganization(organization);
    reset({
      ...organization,
      isActive: organization.isActive.toString()
    });
    setShowForm(true);
  };

  const handleDelete = (organizationId) => {
    if (window.confirm('Are you sure you want to delete this organization?')) {
      dispatch(deleteOrganization(organizationId));
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingOrganization(null);
    reset();
  };

  // Filter organizations by status
  const filteredOrganizations = organizations.filter(org => {
    const statusMatch = !selectedStatus || org.isActive.toString() === selectedStatus;
    return statusMatch;
  });

  // Pagination logic
  const totalOrganizations = filteredOrganizations.length;
  const totalPages = Math.ceil(totalOrganizations / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentOrganizations = filteredOrganizations.slice(startIndex, endIndex);

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Handle status filter change
  const handleStatusFilter = (status) => {
    setSelectedStatus(status);
    setCurrentPage(1); // Reset to first page when filter changes
  };

  return (
    <div className="organizations-page">
      <Header />
      
      <main className="organizations-main">
        <div className="container">
          <div className={`organizations-header ${ANIMATION_CLASSES.FADE_IN}`}>
            <h1>Organizations Management</h1>
            <button 
              onClick={() => setShowForm(true)} 
              className="btn btn-primary"
            >
              Add New Organization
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

          <div className="organizations-filters">
            <div className="filter-section">
              <label className="filter-label">Filter by Status:</label>
              <select
                value={selectedStatus}
                onChange={(e) => handleStatusFilter(e.target.value)}
                className="form-input"
              >
                <option value="">All Status</option>
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>
            </div>
            
            <div className="filter-info">
              <span className="filter-count">
                Showing {currentOrganizations.length} of {totalOrganizations} organizations
                {selectedStatus && ` (filtered by ${selectedStatus === 'true' ? 'Active' : 'Inactive'})`}
              </span>
            </div>
          </div>

          {showForm && (
            <div className={`organization-form-overlay ${ANIMATION_CLASSES.FADE_IN}`}>
              <div className="organization-form-container">
                <h2>{editingOrganization ? 'Edit Organization' : 'Add New Organization'}</h2>
                
                <form onSubmit={handleSubmit(onSubmit)} className="organization-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Organization Name *</label>
                      <input
                        {...register('name', { required: 'Organization name is required' })}
                        className="form-input"
                        placeholder="Enter organization name"
                      />
                      {errors.name && <span className="error">{errors.name.message}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Email</label>
                      <input
                        {...register('email')}
                        type="email"
                        className="form-input"
                        placeholder="Enter email"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Phone</label>
                      <input
                        {...register('phone')}
                        className="form-input"
                        placeholder="Enter phone number"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Status</label>
                      <select
                        {...register('isActive')}
                        className="form-input"
                      >
                        <option value="true">Active</option>
                        <option value="false">Inactive</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Address</label>
                    <textarea
                      {...register('address')}
                      className="form-input"
                      rows="3"
                      placeholder="Enter address"
                    />
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                      {loading ? 'Saving...' : (editingOrganization ? 'Update Organization' : 'Create Organization')}
                    </button>
                    <button type="button" onClick={handleCloseForm} className="btn btn-secondary">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {loading ? (
            <div className="loading">Loading organizations...</div>
          ) : (
            <>
              <div className="organizations-grid">
                {currentOrganizations.map((organization) => (
                  <div key={organization.id} className={`organization-card ${ANIMATION_CLASSES.ZOOM_IN}`}>
                    <div className="organization-content">
                      <h3 className="organization-name">{organization.name}</h3>
                      
                      <div className="organization-details">
                        <div className="organization-info">
                          {organization.email && (
                            <p className="organization-email">
                              <strong>Email:</strong> {organization.email}
                            </p>
                          )}
                          {organization.phone && (
                            <p className="organization-phone">
                              <strong>Phone:</strong> {organization.phone}
                            </p>
                          )}
                          {organization.address && (
                            <p className="organization-address">
                              <strong>Address:</strong> {organization.address}
                            </p>
                          )}
                        </div>
                        
                        <div className="organization-meta">
                          <span className={`status ${organization.isActive ? 'active' : 'inactive'}`}>
                            {organization.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </div>
                      </div>
                      
                      <div className="organization-actions">
                        <button onClick={() => handleEdit(organization)} className="btn btn-secondary">
                          Edit
                        </button>
                        <button onClick={() => handleDelete(organization.id)} className="btn btn-secondary">
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className={`pagination ${ANIMATION_CLASSES.FADE_IN}`}>
                  <div className="pagination-info">
                    <span>Page {currentPage} of {totalPages}</span>
                  </div>
                  <div className="pagination-controls">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="btn btn-secondary pagination-btn"
                    >
                      Previous
                    </button>
                    <div className="pagination-numbers">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`btn pagination-number ${currentPage === page ? 'active' : ''}`}
                        >
                          {page}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="btn btn-secondary pagination-btn"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          {currentOrganizations.length === 0 && !loading && (
            <div className="no-organizations">
              <p>
                {selectedStatus
                  ? `No organizations found with ${selectedStatus === 'true' ? 'active' : 'inactive'} status.`
                  : 'No organizations found.'
                }
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Organizations; 