-- Update Products table to set organization_id based on the old Products_Organization mapping
-- This migration fixes the issue where products don't have organization_id set

UPDATE Products SET organization_id = 1 WHERE id IN (1, 2, 3, 4, 5, 6, 7, 8);
UPDATE Products SET organization_id = 2 WHERE id IN (9, 10);
UPDATE Products SET organization_id = 3 WHERE id IN (11, 12, 13, 14, 15);

-- Set a default organization_id for any products that might not have one
UPDATE Products SET organization_id = 1 WHERE organization_id IS NULL; 