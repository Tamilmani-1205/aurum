// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/aurum/auth/login',
    LOGOUT: '/aurum/auth/logout',
    REGISTER: '/aurum/auth/register',
  },
  PRODUCTS: {
    BASE: '/aurum/products',
    BY_ORGANIZATION: (id) => `/aurum/products/organization/${id}`,
    BY_ID: (id) => `/aurum/products/${id}`,
  },
  ORGANIZATIONS: {
    BASE: '/aurum/organizations',
    BY_ID: (id) => `/aurum/organizations/${id}`,
  },
  USERS: {
    BASE: '/aurum/users',
    BY_ID: (id) => `/aurum/users/${id}`,
  },
};

// Product Types
export const PRODUCT_TYPES = {
  RING: 'ring',
  NECKLACE: 'necklace',
  BRACELET: 'bracelet',
  EARRINGS: 'earrings',
  PENDANT: 'pendant',
  CHAIN: 'chain',
};

// Metal Types
export const METAL_TYPES = {
  GOLD: 'gold',
  SILVER: 'silver',
  PLATINUM: 'platinum',
  WHITE_GOLD: 'white_gold',
  ROSE_GOLD: 'rose_gold',
};

// User Roles
export const USER_ROLES = {
  SUPER_USER: 'SUPER_USER',
  ORG_SUPER_ADMIN: 'ORG_SUPER_ADMIN',
  ADMIN: 'ADMIN',
  USER: 'USER',
};

// Animation Classes
export const ANIMATION_CLASSES = {
  FADE_IN: 'animate__animated animate__fadeIn',
  SLIDE_IN_UP: 'animate__animated animate__slideInUp',
  SLIDE_IN_DOWN: 'animate__animated animate__slideInDown',
  SLIDE_IN_LEFT: 'animate__animated animate__slideInLeft',
  SLIDE_IN_RIGHT: 'animate__animated animate__slideInRight',
  ZOOM_IN: 'animate__animated animate__zoomIn',
  BOUNCE_IN: 'animate__animated animate__bounceIn',
  FLIP_IN_X: 'animate__animated animate__flipInX',
  FLIP_IN_Y: 'animate__animated animate__flipInY',
};

// Form Validation
export const VALIDATION_RULES = {
  REQUIRED: 'This field is required',
  EMAIL: 'Please enter a valid email address',
  MIN_LENGTH: (min) => `Minimum length is ${min} characters`,
  MAX_LENGTH: (max) => `Maximum length is ${max} characters`,
  POSITIVE_NUMBER: 'Please enter a positive number',
  PRICE_MIN: 'Price must be greater than 0',
  WEIGHT_MIN: 'Weight must be greater than 0',
}; 