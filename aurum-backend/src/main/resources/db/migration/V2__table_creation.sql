CREATE TABLE Products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price INTEGER NOT NULL,
    sku VARCHAR(100) UNIQUE,
    weight NUMERIC(10, 2) NOT NULL,
    metal_type VARCHAR(50) DEFAULT 'gold',
    item_type VARCHAR(50) NOT NULL,
    quantity INTEGER DEFAULT 0,
    image_url VARCHAR(255),
    created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    created_by INTEGER DEFAULT 1,
    updated_by INTEGER DEFAULT 1,
    is_deleted BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE Users (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    created_by INTEGER DEFAULT 1,
    updated_by INTEGER DEFAULT 1,
    is_deleted BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE Roles (
    id SERIAL PRIMARY KEY,
    role_name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    created_by INTEGER DEFAULT 1,
    updated_by INTEGER DEFAULT 1,
    is_deleted BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE Organization (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(500) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    created_by INTEGER DEFAULT 1,
    updated_by INTEGER DEFAULT 1,
    is_deleted BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE User_Products (
    id SERIAL PRIMARY KEY,
    customer_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    purchase_date TIMESTAMP,
    quantity INTEGER DEFAULT 1,
    status VARCHAR(50),
    notes TEXT,
    CONSTRAINT fk_user_products_customer FOREIGN KEY (customer_id) REFERENCES Users(id),
    CONSTRAINT fk_user_products_product FOREIGN KEY (product_id) REFERENCES Products(id)
);

CREATE TABLE User_Role (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    role_id INTEGER NOT NULL,
    created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    created_by INTEGER DEFAULT 1,
    updated_by INTEGER DEFAULT 1,
    is_deleted BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    CONSTRAINT fk_user_role_user FOREIGN KEY (user_id) REFERENCES Users(id),
    CONSTRAINT fk_user_role_role FOREIGN KEY (role_id) REFERENCES Roles(id)
);

CREATE TABLE User_Organization (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    organization_id INTEGER NOT NULL,
    joined_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    created_by INTEGER DEFAULT 1,
    updated_by INTEGER DEFAULT 1,
    is_deleted BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    CONSTRAINT fk_user_organization_user FOREIGN KEY (user_id) REFERENCES Users(id),
    CONSTRAINT fk_user_organization_organization FOREIGN KEY (organization_id) REFERENCES Organization(id)
);

CREATE TABLE Products_Organization (
    id SERIAL PRIMARY KEY,
    product_id INTEGER NOT NULL,
    organization_id INTEGER NOT NULL,
    added_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    status VARCHAR(50),
    created_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    created_by INTEGER DEFAULT 1,
    updated_by INTEGER DEFAULT 1,
    is_deleted BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    CONSTRAINT fk_products_organization_product FOREIGN KEY (product_id) REFERENCES Products(id),
    CONSTRAINT fk_products_organization_organization FOREIGN KEY (organization_id) REFERENCES Organization(id)
); 