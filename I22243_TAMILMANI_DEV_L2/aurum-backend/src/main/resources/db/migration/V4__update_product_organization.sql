-- Add organization_id column to Products table
ALTER TABLE Products ADD COLUMN organization_id INTEGER;

-- Add foreign key constraint
ALTER TABLE Products ADD CONSTRAINT fk_products_organization 
    FOREIGN KEY (organization_id) REFERENCES Organization(id);

-- Drop the Products_Organization table as it's no longer needed
DROP TABLE IF EXISTS Products_Organization; 