-- Add authentication roles (only if they don't exist)
INSERT INTO Roles (id, role_name, description, created_at, updated_at, created_by, updated_by, is_deleted, is_active) 
VALUES (1, 'SUPER_USER', 'Super user with full system access', NOW(), NOW(), 1, 1, FALSE, TRUE)
ON CONFLICT (id) DO UPDATE SET 
    role_name = EXCLUDED.role_name,
    description = EXCLUDED.description,
    updated_at = NOW(),
    updated_by = 1,
    is_deleted = FALSE,
    is_active = TRUE;

INSERT INTO Roles (id, role_name, description, created_at, updated_at, created_by, updated_by, is_deleted, is_active) 
VALUES (2, 'ORG_SUPER_ADMIN', 'Organization super admin with limited access', NOW(), NOW(), 1, 1, FALSE, TRUE)
ON CONFLICT (id) DO UPDATE SET 
    role_name = EXCLUDED.role_name,
    description = EXCLUDED.description,
    updated_at = NOW(),
    updated_by = 1,
    is_deleted = FALSE,
    is_active = TRUE;

-- Update existing users with BCrypt hashed passwords (password: 'password123')
-- BCrypt hash for 'password123' with salt rounds 10
UPDATE Users SET 
    password = '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVEFDa',
    updated_at = NOW(),
    updated_by = 1
WHERE id IN (1, 2, 3);

-- Assign SUPER_USER role to user with ID 1 (only if not already assigned)
INSERT INTO User_Role (user_id, role_id, created_at, updated_at, created_by, updated_by, is_deleted, is_active)
SELECT 1, 1, NOW(), NOW(), 1, 1, FALSE, TRUE
WHERE NOT EXISTS (
    SELECT 1 FROM User_Role WHERE user_id = 1 AND role_id = 1
);

-- Assign ORG_SUPER_ADMIN role to users with ID 2 and 3 (only if not already assigned)
INSERT INTO User_Role (user_id, role_id, created_at, updated_at, created_by, updated_by, is_deleted, is_active)
SELECT 2, 2, NOW(), NOW(), 1, 1, FALSE, TRUE
WHERE NOT EXISTS (
    SELECT 1 FROM User_Role WHERE user_id = 2 AND role_id = 2
);

INSERT INTO User_Role (user_id, role_id, created_at, updated_at, created_by, updated_by, is_deleted, is_active)
SELECT 3, 2, NOW(), NOW(), 1, 1, FALSE, TRUE
WHERE NOT EXISTS (
    SELECT 1 FROM User_Role WHERE user_id = 3 AND role_id = 2
);