# 🏆 AURUM - Gold Management System

A comprehensive gold management application built with Spring Boot backend and React frontend, designed for jewelry businesses to manage their products, organizations, and users efficiently.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

AURUM is a modern, full-stack gold management system that provides comprehensive solutions for jewelry businesses. The application enables organizations to manage their gold products, track inventory, handle user permissions, and generate detailed analytics reports.

### Key Benefits

- **Centralized Management**: Manage all gold products and organizations in one place
- **Role-Based Access**: Secure access control with different user roles
- **Real-time Analytics**: Comprehensive reporting and data visualization
- **Image Management**: Product image upload and storage with AWS S3
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## ✨ Features

### 🔐 Authentication & Authorization
- JWT-based authentication
- Role-based access control (SUPER_USER, ORG_SUPER_ADMIN, ORG_FACILITY)
- Secure password hashing with BCrypt
- Session management

### 🏢 Organization Management
- Create and manage multiple organizations
- Organization-specific product catalogs
- User assignment to organizations
- Organization-level analytics

### 💍 Product Management
- Comprehensive product catalog with detailed information
- Product categorization (Necklace, Ring, Bracelet, Earrings, Pendant, Chain)
- Metal type classification (Gold, Silver, Platinum, Palladium)
- Product image upload and management
- SKU tracking and inventory management
- Price and weight tracking

### 👥 User Management
- User registration and profile management
- Role assignment and permissions
- Organization-based user access
- User activity tracking

### 📊 Analytics & Reporting
- **Bar Chart**: Organizations created over the last 3 months
- **Pie Chart**: Product distribution by organization
- **Line Chart**: User creation trends over the last 3 months
- **Summary Statistics**: Key metrics and KPIs
- Real-time data visualization with Chart.js

### 🖼️ Image Management
- AWS S3 integration for image storage
- Product image upload and retrieval
- Image optimization and compression
- Secure file access

## 🛠️ Technology Stack

### Backend
- **Framework**: Spring Boot 3.x
- **Language**: Java 17
- **Database**: PostgreSQL
- **ORM**: Spring Data JPA with Hibernate
- **Security**: Spring Security with JWT
- **Build Tool**: Maven
- **Cloud Storage**: AWS S3
- **Database Migration**: Flyway

### Frontend
- **Framework**: React 18
- **State Management**: Redux Toolkit
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Charts**: Chart.js with react-chartjs-2
- **Forms**: React Hook Form
- **Styling**: CSS3 with modern animations
- **Build Tool**: Create React App

### DevOps & Tools
- **Version Control**: Git
- **Containerization**: Docker (ready for deployment)
- **API Documentation**: Swagger/OpenAPI
- **Testing**: JUnit, React Testing Library

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React App     │    │  Spring Boot    │    │   PostgreSQL    │
│   (Frontend)    │◄──►│   (Backend)     │◄──►│   (Database)    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Chart.js      │    │   AWS S3        │    │   Flyway        │
│  (Analytics)    │    │  (File Storage) │    │ (Migrations)    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 📋 Prerequisites

Before running this application, ensure you have the following installed:

- **Java 17** or higher
- **Node.js 16** or higher
- **PostgreSQL 12** or higher
- **Maven 3.6** or higher
- **AWS Account** (for S3 storage)
- **Git**

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd gold-management-app
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd aurum-backend

# Install dependencies
mvn clean install

# Configure database (see Configuration section)
# Update application.yaml with your database credentials

# Run the application
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd aurum-frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will start on `http://localhost:3000`

## ⚙️ Configuration

### Backend Configuration

Create or update `aurum-backend/src/main/resources/application.yaml`:

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/aurum_db
    username: your_username
    password: your_password
    driver-class-name: org.postgresql.Driver
  
  jpa:
    hibernate:
      ddl-auto: validate
    show-sql: false
    properties:
      hibernate:
        dialect: org.hibernate.dialect.PostgreSQLDialect

  flyway:
    enabled: true
    baseline-on-migrate: true

# AWS S3 Configuration
aws:
  s3:
    bucket-name: your-s3-bucket-name
    region: ap-south-1
    access-key: your-access-key
    secret-key: your-secret-key

# JWT Configuration
jwt:
  secret: your-jwt-secret-key
  expiration: 86400000 # 24 hours
```

### Frontend Configuration

Create `.env` file in `aurum-frontend/`:

```env
REACT_APP_API_BASE_URL=http://localhost:8080
```

## 📖 Usage

### 1. Initial Setup

1. **Start the backend server** (Spring Boot application)
2. **Start the frontend server** (React application)
3. **Access the application** at `http://localhost:3000`

### 2. Default User Credentials

The application comes with pre-configured users for testing and demonstration:

#### 🔑 SUPER_USER (Full System Access)
- **Email**: `super@aurum.com`
- **Password**: `password123`
- **Role**: SUPER_USER
- **Access**: Full system access, can manage all organizations, products, and users

#### 🔑 ORG_SUPER_ADMIN (Organization Admin)
- **Email**: `adminorg@aurum.com`
- **Password**: `password123`
- **Role**: ORG_SUPER_ADMIN
- **Access**: Organization-specific access, can manage their organization's data

#### 🔑 ORG_SUPER_ADMIN (Additional Admin)
- **Email**: `tamilmani.k2001@gmail.com`
- **Password**: `password123`
- **Role**: ORG_SUPER_ADMIN
- **Access**: Organization-specific access

> **Note**: These are default credentials for development and testing. In production, change these passwords immediately after first login.

### 3. User Roles and Access

#### SUPER_USER
- Full system access
- Can manage all organizations
- Can view all products and users
- Access to comprehensive analytics

#### ORG_SUPER_ADMIN
- Organization-specific access
- Can manage their organization's products and users
- Limited to their organization's data
- Organization-specific analytics

#### ORG_FACILITY
- Basic user access
- View-only access to organization data
- Limited functionality

### 4. Key Features Usage

#### Product Management
1. Navigate to **Products** page
2. Click **"Add New Product"** to create products
3. Fill in product details (name, description, price, weight, etc.)
4. Upload product images
5. Assign to organization
6. Save the product

#### Organization Management
1. Navigate to **Organizations** page (SUPER_USER only)
2. Create new organizations
3. Manage organization details
4. Assign users to organizations

#### User Management
1. Navigate to **Users** page
2. Create new users with specific roles
3. Assign users to organizations
4. Manage user permissions

#### Analytics & Reports
1. Navigate to **Reports** page
2. View comprehensive analytics:
   - Organization creation trends
   - Product distribution
   - User creation trends
   - Summary statistics

## 📚 API Documentation

### Authentication Endpoints
- `POST /aurum/auth/login` - User login
- `POST /aurum/auth/register` - User registration
- `POST /aurum/auth/validate` - Token validation
- `POST /aurum/auth/user-info` - Get user information

### Product Endpoints
- `GET /aurum/products` - Get all products
- `GET /aurum/products/{id}` - Get product by ID
- `POST /aurum/products` - Create new product
- `PUT /aurum/products/{id}` - Update product
- `DELETE /aurum/products/{id}` - Delete product
- `GET /aurum/products/organization/{orgId}` - Get products by organization

### Organization Endpoints
- `GET /aurum/organizations` - Get all organizations
- `GET /aurum/organizations/{id}` - Get organization by ID
- `POST /aurum/organizations` - Create new organization
- `PUT /aurum/organizations/{id}` - Update organization
- `DELETE /aurum/organizations/{id}` - Delete organization

### User Endpoints
- `GET /aurum/users` - Get all users
- `GET /aurum/users/{id}` - Get user by ID
- `POST /aurum/users` - Create new user
- `PUT /aurum/users/{id}` - Update user
- `DELETE /aurum/users/{id}` - Delete user
- `GET /aurum/users/organization/{orgId}` - Get users by organization

## 🚀 Deployment

### Docker Deployment

1. **Build Backend Image**
```bash
cd aurum-backend
docker build -t aurum-backend .
```

2. **Build Frontend Image**
```bash
cd aurum-frontend
docker build -t aurum-frontend .
```

3. **Run with Docker Compose**
```bash
docker-compose up -d
```

### Production Deployment

1. **Backend Deployment**
   - Deploy Spring Boot JAR to cloud platform
   - Configure production database
   - Set up AWS S3 credentials
   - Configure environment variables

2. **Frontend Deployment**
   - Build production version: `npm run build`
   - Deploy to static hosting (Netlify, Vercel, etc.)
   - Configure API base URL for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Commit your changes: `git commit -am 'Add feature'`
5. Push to the branch: `git push origin feature-name`
6. Submit a pull request

### Development Guidelines

- Follow Java coding conventions for backend
- Follow React/JavaScript conventions for frontend
- Write unit tests for new features
- Update documentation for API changes
- Ensure responsive design for new components

## 🧪 Testing

### Backend Testing
```bash
cd aurum-backend
mvn test
```

### Frontend Testing
```bash
cd aurum-frontend
npm test
```

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔄 Version History

- **v1.0.0** - Initial release with core features
- **v1.1.0** - Added analytics and reporting
- **v1.2.0** - Enhanced user management and security

---

**AURUM** - Empowering gold management with modern technology 🏆 