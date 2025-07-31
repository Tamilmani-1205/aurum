import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authAPI } from '../../services/api';

// Role constants
export const ROLES = {
  SUPER_USER: 'SUPER_USER',
  ORG_SUPER_ADMIN: 'ORG_SUPER_ADMIN'
};

// Helper function to extract error message
const extractErrorMessage = (error) => {
  if (typeof error === 'string') return error;
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.response?.data?.error) return error.response.data.error;
  if (error?.message) return error.message;
  return 'An unexpected error occurred';
};

// Helper function to create user object from token info
const createUserFromTokenInfo = (userInfo) => {
  return {
    id: userInfo.userId,
    email: userInfo.email,
    roles: userInfo.roles,
    organizationId: userInfo.organizationId,
    organizationName: userInfo.organizationName,
    // Add other default fields as needed
    firstName: '',
    lastName: '',
    phone: '',
    isActive: true,
    isDeleted: false
  };
};

// Async thunks
export const login = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await authAPI.login(credentials);
      return response.data;
    } catch (error) {
      return rejectWithValue(extractErrorMessage(error));
    }
  }
);

export const logout = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await authAPI.logout();
      return null;
    } catch (error) {
      return rejectWithValue(extractErrorMessage(error));
    }
  }
);

export const getUserInfoFromToken = createAsyncThunk(
  'auth/getUserInfoFromToken',
  async (_, { rejectWithValue }) => {
    try {
      const response = await authAPI.getUserInfo();
      return response.data;
    } catch (error) {
      return rejectWithValue(extractErrorMessage(error));
    }
  }
);

const initialState = {
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: false, // Start as false, will be set to true after validation
  loading: false,
  error: null,
  userRole: null,
  userOrganization: null,
  isInitialized: !localStorage.getItem('token'), // If no token, we're already initialized
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      // Extract role and organization from user data
      if (action.payload) {
        state.userRole = action.payload.role || ROLES.SUPER_USER;
        state.userOrganization = action.payload.organization || null;
      }
    },
    initializeAuth: (state) => {
      state.isInitialized = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        // Extract role and organization from user data
        state.userRole = action.payload.user?.roles?.split(',')[0] || ROLES.SUPER_USER;
        state.userOrganization = action.payload.user?.organizations?.[0] || null;
        state.isInitialized = true;
        localStorage.setItem('token', action.payload.token);
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isInitialized = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.userRole = null;
        state.userOrganization = null;
        state.isInitialized = true;
        localStorage.removeItem('token');
      })
      .addCase(getUserInfoFromToken.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserInfoFromToken.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.userId && action.payload.email) {
          state.user = createUserFromTokenInfo(action.payload);
          state.isAuthenticated = true;
          state.userRole = action.payload.roles?.split(',')[0] || ROLES.SUPER_USER;
          state.userOrganization = action.payload.organizationId ? {
            id: action.payload.organizationId,
            name: action.payload.organizationName
          } : null;
        } else {
          // Invalid token, clear everything
          state.user = null;
          state.token = null;
          state.isAuthenticated = false;
          state.userRole = null;
          state.userOrganization = null;
          localStorage.removeItem('token');
        }
        state.isInitialized = true;
      })
      .addCase(getUserInfoFromToken.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        // Clear invalid session
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.userRole = null;
        state.userOrganization = null;
        state.isInitialized = true;
        localStorage.removeItem('token');
      });
  },
});

export const { clearError, setUser, initializeAuth } = authSlice.actions;
export default authSlice.reducer; 