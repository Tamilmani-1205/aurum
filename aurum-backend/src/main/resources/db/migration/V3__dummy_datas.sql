-- Insert Roles with explicit IDs:
INSERT INTO Roles (
    id,
    role_name,
    description,
    created_at,
    updated_at,
    created_by,
    updated_by,
    is_deleted,
    is_active
) VALUES
(1, 'SUPER_USER', 'Role with highest privileges and full access', NOW(), NOW(), 1, 1, FALSE, TRUE),
(2, 'ORG_SUPER_ADMIN', 'Organization-level super administrator with full management permissions', NOW(), NOW(), 1, 1, FALSE, TRUE),
(3, 'ORG_FACILITY', 'Organization-level facility who works in the organization', NOW(), NOW(), 1, 1, FALSE, TRUE);

-- Insert Users with explicit IDs:
INSERT INTO Users (
    id,
    first_name,
    last_name,
    email,
    password,
    phone,
    created_at,
    updated_at,
    created_by,
    updated_by,
    is_deleted,
    is_active
) VALUES
(1, 'Super', 'User', 'super@aurum.com', '$2a$10$Pz1aTs2IwrKme8LXWQTAreRcAbT2kOJeXvXTEWJyGgr8M1CGd.fqC', '+91 9876543210', NOW(), NOW(), 1, 1, FALSE, TRUE),
(2, 'Test', 'AdminOrg', 'adminorg@aurum.com', '$2a$10$Pz1aTs2IwrKme8LXWQTAreRcAbT2kOJeXvXTEWJyGgr8M1CGd.fqC', '+91 9876543210', NOW(), NOW(), 1, 1, FALSE, TRUE),
(3, 'Tamilmani', 'K', 'tamilmani.k2001@gmail.com', '$2a$10$Pz1aTs2IwrKme8LXWQTAreRcAbT2kOJeXvXTEWJyGgr8M1CGd.fqC', '+91 9876543210', NOW(), NOW(), 1, 1, FALSE, TRUE);

-- For Roles table:
SELECT setval(pg_get_serial_sequence('Roles', 'id'), (SELECT MAX(id) FROM Roles));

-- For Users table:
SELECT setval(pg_get_serial_sequence('Users', 'id'), (SELECT MAX(id) FROM Users));

INSERT INTO User_Role (
    user_id,
    role_id,
    created_at,
    updated_at,
    created_by,
    updated_by,
    is_deleted,
    is_active
) VALUES
(1, 1, NOW(), NOW(), 1, 1, FALSE, TRUE),
(2, 2, NOW(), NOW(), 1, 1, FALSE, TRUE),
(3, 2, NOW(), NOW(), 1, 1, FALSE, TRUE);

INSERT INTO Organization (
    id,
    name,
    address,
    email,
    phone,
    created_at,
    updated_at,
    created_by,
    updated_by,
    is_deleted,
    is_active
) VALUES
(
    1,
    'aurum_pro',
    '123 Gold Street, Chennai, TN',
    'info@aurumpro.com',
    '+91 9999990001',
    NOW(),
    NOW(),
    1,
    1,
    FALSE,
    TRUE
),
(
    2,
    'kalyan_jewellers',
    '45 Lotus Towers, Bengaluru, KA',
    'contact@kalyanjewellers.com',
    '+91 9999990002',
    NOW(),
    NOW(),
    1,
    1,
    FALSE,
    TRUE
),
(
    3,
    'vasanth_jewellers',
    '78 Silver Road, Coimbatore, TN',
    'hello@vasanthjewellers.com',
    '+91 9999990003',
    NOW(),
    NOW(),
    1,
    1,
    FALSE,
    TRUE
);

-- For Organization table:
SELECT setval(pg_get_serial_sequence('Organization', 'id'), (SELECT MAX(id) FROM Organization));


INSERT INTO User_Organization (
    user_id,
    organization_id,
    joined_at,
    created_at,
    updated_at,
    created_by,
    updated_by,
    is_deleted,
    is_active
) VALUES
    (2, 1, NOW(), NOW(), NOW(), 1, 1, FALSE, TRUE),
    (2, 2, NOW(), NOW(), NOW(), 1, 1, FALSE, TRUE),
    (3, 3, NOW(), NOW(), NOW(), 1, 1, FALSE, TRUE);

INSERT INTO Products (
    id, name, description, price, sku, weight, metal_type, item_type, quantity, image_url,
    created_at, updated_at, created_by, updated_by, is_deleted, is_active
) VALUES
(1, 'Gold Necklace 1', 'Elegant 22K gold necklace with exquisite craftsmanship and beautiful design.', 25000, 'GN-101', 12.5, 'gold', 'necklace', 11, 'https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/1/gold-necklace-1.jpg', NOW(), NOW(), 1, 1, FALSE, TRUE),
(2, 'Gold Ring 1', 'Elegant 22K gold ring with exquisite craftsmanship and beautiful design.', 30000, 'GR-102', 15.0, 'gold', 'ring', 12, 'https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/2/gold-ring-1.jpg', NOW(), NOW(), 1, 1, FALSE, TRUE),
(3, 'Gold Bracelet 1', 'Elegant 22K gold bracelet with exquisite craftsmanship and beautiful design.', 35000, 'GB-103', 16.0, 'gold', 'bracelet', 13, 'https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/3/gold-bracelet-1.jpg', NOW(), NOW(), 1, 1, FALSE, TRUE),
(4, 'Gold Earrings 1', 'Elegant 22K gold earrings with exquisite craftsmanship and beautiful design.', 40000, 'GE-104', 18.5, 'gold', 'earrings', 14, 'https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/4/gold-earrings-1.jpg', NOW(), NOW(), 1, 1, FALSE, TRUE),
(5, 'Gold Pendant 1', 'Elegant 22K gold pendant with exquisite craftsmanship and beautiful design.', 45000, 'GP-105', 21.0, 'gold', 'pendant', 15, 'https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/5/gold-pendant-1.jpg', NOW(), NOW(), 1, 1, FALSE, TRUE),
(6, 'Gold Chain 1', 'Elegant 22K gold chain with exquisite craftsmanship and beautiful design.', 50000, 'GC-106', 22.0, 'gold', 'chain', 16, 'https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/6/gold-chain-1.jpg', NOW(), NOW(), 1, 1, FALSE, TRUE),
(7, 'Gold Necklace 2', 'Elegant 22K gold necklace with exquisite craftsmanship and beautiful design.', 55000, 'GN-107', 24.5, 'gold', 'necklace', 17, 'https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/7/gold-necklace-2.jpg', NOW(), NOW(), 1, 1, FALSE, TRUE),
(8, 'Gold Ring 2', 'Elegant 22K gold ring with exquisite craftsmanship and beautiful design.', 60000, 'GR-108', 27.0, 'gold', 'ring', 18, 'https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/8/gold-ring-2.jpg', NOW(), NOW(), 1, 1, FALSE, TRUE),
(9, 'Gold Bracelet 2', 'Elegant 22K gold bracelet with exquisite craftsmanship and beautiful design.', 65000, 'GB-109', 28.0, 'gold', 'bracelet', 19, 'https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/9/gold-bracelet-2.jpg', NOW(), NOW(), 1, 1, FALSE, TRUE),
(10, 'Gold Earrings 2', 'Elegant 22K gold earrings with exquisite craftsmanship and beautiful design.', 70000, 'GE-110', 30.5, 'gold', 'earrings', 20, 'https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/10/gold-earrings-2.jpg', NOW(), NOW(), 1, 1, FALSE, TRUE),
(11, 'Gold Pendant 2', 'Elegant 22K gold pendant with exquisite craftsmanship and beautiful design.', 75000, 'GP-111', 33.0, 'gold', 'pendant', 21, 'https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/11/gold-pendant-2.jpg', NOW(), NOW(), 1, 1, FALSE, TRUE),
(12, 'Gold Chain 2', 'Elegant 22K gold chain with exquisite craftsmanship and beautiful design.', 80000, 'GC-112', 34.0, 'gold', 'chain', 22, 'https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/12/gold-chain-2.jpg', NOW(), NOW(), 1, 1, FALSE, TRUE),
(13, 'Gold Necklace 3', 'Elegant 22K gold necklace with exquisite craftsmanship and beautiful design.', 85000, 'GN-113', 36.5, 'gold', 'necklace', 23, 'https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/13/gold-necklace-3.jpg', NOW(), NOW(), 1, 1, FALSE, TRUE),
(14, 'Gold Ring 3', 'Elegant 22K gold ring with exquisite craftsmanship and beautiful design.', 90000, 'GR-114', 39.0, 'gold', 'ring', 24, 'https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/14/gold-ring-3.jpg', NOW(), NOW(), 1, 1, FALSE, TRUE),
(15, 'Gold Bracelet 3', 'Elegant 22K gold bracelet with exquisite craftsmanship and beautiful design.', 95000, 'GB-115', 40.0, 'gold', 'bracelet', 25, 'https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/15/gold-bracelet-3.jpg', NOW(), NOW(), 1, 1, FALSE, TRUE);

-- For Products table:
SELECT setval(pg_get_serial_sequence('Products', 'id'), (SELECT MAX(id) FROM Products));

INSERT INTO Products_Organization (
    product_id,
    organization_id,
    added_at,
    status,
    created_at,
    updated_at,
    created_by,
    updated_by,
    is_deleted,
    is_active
) VALUES
(1, 1, NOW(), 'active', NOW(), NOW(), 1, 1, FALSE, TRUE),
(2, 1, NOW(), 'active', NOW(), NOW(), 1, 1, FALSE, TRUE),
(3, 1, NOW(), 'active', NOW(), NOW(), 1, 1, FALSE, TRUE),
(4, 1, NOW(), 'active', NOW(), NOW(), 1, 1, FALSE, TRUE),
(5, 1, NOW(), 'active', NOW(), NOW(), 1, 1, FALSE, TRUE),
(6, 1, NOW(), 'active', NOW(), NOW(), 1, 1, FALSE, TRUE),
(7, 1, NOW(), 'active', NOW(), NOW(), 1, 1, FALSE, TRUE),
(8, 1, NOW(), 'active', NOW(), NOW(), 1, 1, FALSE, TRUE),
(9, 2, NOW(), 'active', NOW(), NOW(), 1, 1, FALSE, TRUE),
(10, 2, NOW(), 'active', NOW(), NOW(), 1, 1, FALSE, TRUE),
(11, 3, NOW(), 'active', NOW(), NOW(), 1, 1, FALSE, TRUE),
(12, 3, NOW(), 'active', NOW(), NOW(), 1, 1, FALSE, TRUE),
(13, 3, NOW(), 'active', NOW(), NOW(), 1, 1, FALSE, TRUE),
(14, 3, NOW(), 'active', NOW(), NOW(), 1, 1, FALSE, TRUE),
(15, 3, NOW(), 'active', NOW(), NOW(), 1, 1, FALSE, TRUE);