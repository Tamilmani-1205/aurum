# Aurum Frontend - Gold Management Application

A modern React frontend application for managing gold products and organizations, built with React 18, Redux Toolkit, and Animate.css.

## Features

- 🎨 **Modern UI/UX** - Clean, responsive design with smooth animations
- 🔐 **Authentication System** - Login/logout functionality with protected routes
- 📦 **Product Management** - Full CRUD operations for gold products
- 🏢 **Organization Management** - Manage multiple organizations
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- ⚡ **Performance Optimized** - Built with modern React patterns and hooks
- 🎭 **Smooth Animations** - Integrated Animate.css for delightful user experience

## Tech Stack

- **React 18** - Latest React with functional components and hooks
- **Redux Toolkit** - State management with RTK Query
- **React Router v6** - Client-side routing
- **React Hook Form** - Form handling and validation
- **Axios** - HTTP client for API communication
- **Animate.css** - CSS animation library
- **CSS Modules** - Scoped styling

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout/         # Header, Footer components
│   └── ProductCard.js  # Product display component
├── pages/              # Page-level components
│   ├── Dashboard.js    # Main dashboard
│   ├── Products.js     # Product management
│   └── Login.js        # Authentication
├── store/              # Redux store configuration
│   ├── index.js        # Store setup
│   └── slices/         # Redux slices
│       ├── authSlice.js
│       ├── productSlice.js
│       └── organizationSlice.js
├── services/           # API service layer
│   └── api.js         # Axios configuration and API calls
├── hooks/              # Custom React hooks
│   ├── useAppDispatch.js
│   └── useAppSelector.js
├── utils/              # Utility functions and constants
│   └── constants.js
├── App.js              # Main app component
└── index.js            # Entry point
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd aurum-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   REACT_APP_API_BASE_URL=http://localhost:8080
   REACT_APP_NAME=Aurum Gold Management
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

The application will be available at `http://localhost:3000`

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## API Integration

The frontend is configured to work with the Aurum backend API. Make sure the backend server is running on `http://localhost:8080` before using the frontend.

### API Endpoints

- **Authentication**: `/aurum/auth/*`
- **Products**: `/aurum/products/*`
- **Organizations**: `/aurum/organizations/*`
- **Users**: `/aurum/users/*`

## Key Features

### 1. Dashboard
- Overview of products and organizations
- Quick statistics and metrics
- Recent products display
- Quick action buttons

### 2. Product Management
- View all products with filtering
- Add new products with form validation
- Edit existing products
- Delete products with confirmation
- Organization-based filtering

### 3. Authentication
- Login form with validation
- Protected routes
- Automatic redirect on authentication
- Error handling and user feedback

### 4. Responsive Design
- Mobile-first approach
- Responsive grid layouts
- Touch-friendly interfaces
- Optimized for all screen sizes

## Animation Classes

The application uses Animate.css for smooth animations:

- `animate__fadeIn` - Fade in effects
- `animate__slideInUp` - Slide up animations
- `animate__slideInDown` - Slide down animations
- `animate__slideInLeft` - Slide from left
- `animate__slideInRight` - Slide from right
- `animate__zoomIn` - Zoom in effects
- `animate__bounceIn` - Bounce animations

## State Management

The application uses Redux Toolkit for state management with the following slices:

- **Auth Slice**: User authentication state
- **Product Slice**: Product data and operations
- **Organization Slice**: Organization data and operations

## Form Handling

React Hook Form is used for form management with features like:

- Form validation
- Error handling
- Performance optimization
- Easy integration with UI libraries

## Styling

- CSS Modules for component-scoped styles
- Responsive design with CSS Grid and Flexbox
- Custom CSS variables for theming
- Animate.css integration for animations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Adding New Components

1. Create component file in `src/components/`
2. Add corresponding CSS file
3. Export from component index if needed
4. Import and use in pages

### Adding New Pages

1. Create page component in `src/pages/`
2. Add route in `App.js`
3. Add navigation link in Header component
4. Implement protected route if needed

### API Integration

1. Add API methods in `src/services/api.js`
2. Create Redux slice for state management
3. Use in components with `useAppDispatch` and `useAppSelector`

## Production Build

To create a production build:

```bash
npm run build
```

The build files will be created in the `build/` directory.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team or create an issue in the repository. 