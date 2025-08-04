import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useAppSelector } from '../hooks/useAppSelector';
import { useAppDispatch } from '../hooks/useAppDispatch';
import {
  fetchUsers,
  fetchUsersByOrganization,
  createUser,
  updateUser,
  deleteUser,
  clearError,
  clearSuccess
} from '../store/slices/userSlice';
import { fetchOrganizations } from '../store/slices/organizationSlice';
import { ROLES } from '../store/slices/authSlice';
import { Header, Footer } from '../components/Layout';
import { ANIMATION_CLASSES } from '../utils/constants';
import './Users.css';

const Users = () => {
  const dispatch = useAppDispatch();
  const { users, loading, error, success } = useAppSelector((state) => state.users);
  const { organizations } = useAppSelector((state) => state.organizations);
  const { userRole, userOrganization } = useAppSelector((state) => state.auth);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(6);
  
  // Filter state
  const [selectedRole, setSelectedRole] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (userRole === ROLES.SUPER_USER) {
      dispatch(fetchUsers());
    } else if (userRole === ROLES.ORG_SUPER_ADMIN && userOrganization) {
      // For ORG_SUPER_ADMIN, fetch users by their organization
      const orgId = userOrganization.id || userOrganization;
      dispatch(fetchUsersByOrganization(orgId));
    }
    dispatch(fetchOrganizations());
  }, [dispatch, userRole, userOrganization]);

  useEffect(() => {
    if (success) {
      setTimeout(() => dispatch(clearSuccess()), 3000);
    }
    if (error) {
      setTimeout(() => dispatch(clearError()), 5000);
    }
  }, [success, error, dispatch]);

  const onSubmit = (data) => {
    console.log('Form data being submitted:', data);
    
    // Convert role to roleIds based on the selected role
    const roleToRoleIdMap = {
      'admin': 2, // ORG_SUPER_ADMIN role ID is 2
      'manager': 3, // ORG_FACILITY role ID is 3
      'user': 3 // ORG_FACILITY role ID is 3 (regular users)
    };
    
    const userData = {
      ...data,
      isActive: data.isActive === 'true',
      roleIds: [roleToRoleIdMap[data.role]], // Convert role to roleIds array
      organizationIds: userRole === ROLES.ORG_SUPER_ADMIN && userOrganization ? 
        [userOrganization.id || userOrganization] : 
        [parseInt(data.organizationIds)] // Convert to array of organization IDs
    };

    // Remove the role field as it's not needed in the backend
    delete userData.role;

    console.log('Processed user data:', userData);

    if (editingUser) {
      dispatch(updateUser({ id: editingUser.id, userData }));
    } else {
      dispatch(createUser(userData));
    }
    
    handleCloseForm();
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    
    // Convert roleIds back to role for the form
    const roleIdToRoleMap = {
      1: 'super_user', // SUPER_USER
      2: 'admin', // ORG_SUPER_ADMIN
      3: 'user' // ORG_FACILITY
    };
    
    // Get the first role from roleIds (assuming single role for now)
    const role = user.roleIds && user.roleIds.length > 0 ? 
      roleIdToRoleMap[user.roleIds[0]] || 'user' : 'user';
    
    // If the role is super_user, we can't edit it, so default to user
    const editableRole = role === 'super_user' ? 'user' : role;
    
    // Get the first organization from organizationIds
    const organizationId = user.organizationIds && user.organizationIds.length > 0 ? 
      user.organizationIds[0] : '';
    
    reset({
      ...user,
      role: editableRole,
      organizationIds: organizationId?.toString() || '',
      isActive: user.isActive.toString()
    });
    setShowForm(true);
  };

  const handleDelete = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      dispatch(deleteUser(userId));
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingUser(null);
    reset();
  };

  // Filter users by role, status, and organization
  const filteredUsers = users.filter(user => {
    // For ORG_SUPER_ADMIN, only show users from their organization
    if (userRole === ROLES.ORG_SUPER_ADMIN) {
      const orgMatch = user.organizationId === (userOrganization?.id || userOrganization);
      const roleMatch = !selectedRole || (user.role || 'user') === selectedRole;
      const statusMatch = !selectedStatus || (user.isActive !== undefined ? user.isActive.toString() : 'true') === selectedStatus;
      return orgMatch && roleMatch && statusMatch;
    }
    
    // For SUPER_USER, show all users with filters
    const roleMatch = !selectedRole || (user.role || 'user') === selectedRole;
    const statusMatch = !selectedStatus || (user.isActive !== undefined ? user.isActive.toString() : 'true') === selectedStatus;
    return roleMatch && statusMatch;
  });

  // Pagination logic
  const totalUsers = filteredUsers.length;
  const totalPages = Math.ceil(totalUsers / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentUsers = filteredUsers.slice(startIndex, endIndex);

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Handle role filter change
  const handleRoleFilter = (role) => {
    setSelectedRole(role);
    setCurrentPage(1); // Reset to first page when filter changes
  };

  // Handle status filter change
  const handleStatusFilter = (status) => {
    setSelectedStatus(status);
    setCurrentPage(1); // Reset to first page when filter changes
  };

  // Get organization name by ID
  const getOrganizationName = (organizationId) => {
    const org = organizations.find(o => o.id === organizationId);
    return org ? org.name : 'Unknown Organization';
  };

  return (
    <div className="users-page">
      <Header />
      
      <main className="users-main">
        <div className="container">
          <div className={`users-header ${ANIMATION_CLASSES.FADE_IN}`}>
            <h1>Users Management</h1>
            <button 
              onClick={() => setShowForm(true)} 
              className="btn btn-primary"
            >
              Add New User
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

          <div className="users-filters">
            <div className="filter-section">
              <label className="filter-label">Filter by Role:</label>
              <select
                value={selectedRole}
                onChange={(e) => handleRoleFilter(e.target.value)}
                className="form-input"
              >
                <option value="">All Roles</option>
                <option value="admin">Admin</option>
                <option value="user">User</option>
              </select>
            </div>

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
                Showing {currentUsers.length} of {totalUsers} users
                {userRole === ROLES.ORG_SUPER_ADMIN && ` (${getOrganizationName(userOrganization?.id || userOrganization)})`}
                {selectedRole && ` (filtered by ${selectedRole})`}
                {selectedStatus && `, ${selectedStatus === 'true' ? 'Active' : 'Inactive'}`}
              </span>
            </div>
          </div>

          {showForm && (
            <div className={`user-form-overlay ${ANIMATION_CLASSES.FADE_IN}`}>
              <div className="user-form-container">
                <h2>{editingUser ? 'Edit User' : 'Add New User'}</h2>
                
                <form onSubmit={handleSubmit(onSubmit)} className="user-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">First Name *</label>
                      <input
                        {...register('firstName', { required: 'First name is required' })}
                        className="form-input"
                        placeholder="Enter first name"
                      />
                      {errors.firstName && <span className="error">{errors.firstName.message}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Last Name *</label>
                      <input
                        {...register('lastName', { required: 'Last name is required' })}
                        className="form-input"
                        placeholder="Enter last name"
                      />
                      {errors.lastName && <span className="error">{errors.lastName.message}</span>}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Email *</label>
                      <input
                        {...register('email', { 
                          required: 'Email is required',
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Invalid email address'
                          }
                        })}
                        type="email"
                        className="form-input"
                        placeholder="Enter email"
                      />
                      {errors.email && <span className="error">{errors.email.message}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Phone</label>
                      <input
                        {...register('phone')}
                        className="form-input"
                        placeholder="Enter phone number"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Organization *</label>
                      <select
                        {...register('organizationIds', { required: 'Organization is required' })}
                        className="form-input"
                        disabled={userRole === ROLES.ORG_SUPER_ADMIN}
                        defaultValue={userRole === ROLES.ORG_SUPER_ADMIN && userOrganization ? 
                          [userOrganization.id || userOrganization] : []}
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
                      {errors.organizationIds && <span className="error">{errors.organizationIds.message}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Role *</label>
                      <select
                        {...register('role', { required: 'Role is required' })}
                        className="form-input"
                      >
                        <option value="">Select role</option>
                        <option value="admin">Admin</option>
                        <option value="user">User</option>
                      </select>
                      {errors.role && <span className="error">{errors.role.message}</span>}
                    </div>
                  </div>

                  <div className="form-row">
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

                    <div className="form-group">
                      <label className="form-label">Password</label>
                      <input
                        {...register('password')}
                        type="password"
                        className="form-input"
                        placeholder="Enter password"
                      />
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
                      {loading ? 'Saving...' : (editingUser ? 'Update User' : 'Create User')}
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
            <div className="loading">Loading users...</div>
          ) : (
            <>
              <div className="users-grid">
                {currentUsers.map((user) => (
                  <div key={user.id} className={`user-card ${ANIMATION_CLASSES.ZOOM_IN}`}>
                    <div className="user-content">
                      <div className="user-header">
                        <h3 className="user-name">{user.firstName} {user.lastName}</h3>
                        <span className={`role ${user.role || 'user'}`}>
                          {(user.role || 'user').charAt(0).toUpperCase() + (user.role || 'user').slice(1)}
                        </span>
                      </div>
                      
                      <div className="user-details">
                        <div className="user-info">
                          <p className="user-email">
                            <strong>Email:</strong> {user.email}
                          </p>
                          {user.phone && (
                            <p className="user-phone">
                              <strong>Phone:</strong> {user.phone}
                            </p>
                          )}
                          {user.address && (
                            <p className="user-address">
                              <strong>Address:</strong> {user.address}
                            </p>
                          )}
                          {/* Organization Information */}
                          {user.organizationId && (
                            <p className="user-organization">
                              <strong>Organization:</strong> {getOrganizationName(user.organizationId)}
                            </p>
                          )}
                        </div>
                        
                        <div className="user-meta">
                          <span className={`status ${user.isActive !== undefined ? (user.isActive ? 'active' : 'inactive') : 'active'}`}>
                            {user.isActive !== undefined ? (user.isActive ? 'Active' : 'Inactive') : 'Active'}
                          </span>
                        </div>
                      </div>
                      
                      <div className="user-actions">
                        <button onClick={() => handleEdit(user)} className="btn btn-secondary">
                          Edit
                        </button>
                        <button onClick={() => handleDelete(user.id)} className="btn btn-secondary">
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

          {currentUsers.length === 0 && !loading && (
            <div className="no-users">
              <p>
                {selectedRole || selectedStatus
                  ? `No users found with the selected filters.`
                  : 'No users found.'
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

export default Users; 