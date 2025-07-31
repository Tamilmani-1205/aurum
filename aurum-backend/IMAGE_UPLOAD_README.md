# Product Image Upload Process

This document explains how to upload real product images to S3 for the Aurum backend.

## Overview

The system now includes:
- Updated dummy data with proper item types (necklace, ring, bracelet, earrings, pendant, chain)
- Real product images from Unsplash
- S3 upload script to populate the bucket with actual images

## Updated Product Types

The dummy data now includes these specific jewelry types:

1. **Necklace** - Gold necklaces with elegant designs
2. **Ring** - Gold rings with exquisite craftsmanship
3. **Bracelet** - Gold bracelets with beautiful patterns
4. **Earrings** - Gold earrings with sophisticated designs
5. **Pendant** - Gold pendants with intricate details
6. **Chain** - Gold chains with premium quality

## S3 Configuration

- **Bucket Name**: `aurum-product-images-test`
- **Region**: `ap-south-1`
- **URL Pattern**: `https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/{product_id}/{filename}.jpg`

## Image Upload Process

### Prerequisites

1. **Install Python dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **AWS Credentials**: Ensure your AWS credentials are configured with S3 access

### Running the Upload Script

1. **Execute the script**:
   ```bash
   python upload_product_images.py
   ```

2. **Script will**:
   - Download 15 real jewelry images from Unsplash
   - Upload each image to S3 with the pattern `{product_id}/{filename}.jpg`
   - Set proper content types
   - Clean up temporary files

### Expected Output

```
Processing Gold Necklace 1 (ID: 1)
Downloaded: temp_images/gold-necklace-1.jpg
Uploaded to S3: https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/1/gold-necklace-1.jpg

Processing Gold Ring 1 (ID: 2)
Downloaded: temp_images/gold-ring-1.jpg
Uploaded to S3: https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/2/gold-ring-1.jpg

...

Upload completed! 15 images uploaded to S3.
```

## Updated Database Data

The dummy data now includes:

```sql
-- Example entries
(1, 'Gold Necklace 1', 'Elegant 22K gold necklace with exquisite craftsmanship and beautiful design.', 25000, 'GN-101', 12.5, 'gold', 'necklace', 11, 'https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/1/gold-necklace-1.jpg', NOW(), NOW(), 1, 1, FALSE, TRUE),
(2, 'Gold Ring 1', 'Elegant 22K gold ring with exquisite craftsmanship and beautiful design.', 30000, 'GR-102', 15.0, 'gold', 'ring', 12, 'https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/2/gold-ring-1.jpg', NOW(), NOW(), 1, 1, FALSE, TRUE),
```

## Image Sources

All images are sourced from Unsplash with appropriate licensing:
- **Necklaces**: High-quality gold necklace images
- **Rings**: Elegant gold ring designs
- **Bracelets**: Beautiful gold bracelet patterns
- **Earrings**: Sophisticated gold earring designs
- **Pendants**: Intricate gold pendant details
- **Chains**: Premium quality gold chains

## S3 Bucket Structure

After upload, the bucket will contain:

```
aurum-product-images-test/
├── 1/
│   └── gold-necklace-1.jpg
├── 2/
│   └── gold-ring-1.jpg
├── 3/
│   └── gold-bracelet-1.jpg
├── 4/
│   └── gold-earrings-1.jpg
├── 5/
│   └── gold-pendant-1.jpg
├── 6/
│   └── gold-chain-1.jpg
├── 7/
│   └── gold-necklace-2.jpg
├── 8/
│   └── gold-ring-2.jpg
├── 9/
│   └── gold-bracelet-2.jpg
├── 10/
│   └── gold-earrings-2.jpg
├── 11/
│   └── gold-pendant-2.jpg
├── 12/
│   └── gold-chain-2.jpg
├── 13/
│   └── gold-necklace-3.jpg
├── 14/
│   └── gold-ring-3.jpg
└── 15/
    └── gold-bracelet-3.jpg
```

## Testing the Integration

After uploading images, test the API endpoints:

```bash
# Get all products with images
curl -X GET "http://localhost:8080/aurum/products"

# Get specific product with image
curl -X GET "http://localhost:8080/aurum/products/1"

# Get products by organization
curl -X GET "http://localhost:8080/aurum/products/organization/1"
```

## Troubleshooting

### Common Issues

1. **AWS Credentials Error**:
   - Verify AWS credentials are correct
   - Check S3 bucket permissions
   - Ensure bucket exists in the specified region

2. **Image Download Failures**:
   - Check internet connectivity
   - Verify image URLs are accessible
   - Check disk space for temporary files

3. **S3 Upload Failures**:
   - Verify bucket name and region
   - Check AWS credentials
   - Ensure bucket has appropriate permissions
   - Note: Modern S3 buckets may not support ACLs - use bucket policies instead

### Verification

1. **Check S3 Bucket**:
   ```bash
   aws s3 ls s3://aurum-product-images-test/ --recursive
   ```

2. **Test Image URLs**:
   ```bash
   curl -I "https://aurum-product-images-test.s3.ap-south-1.amazonaws.com/1/gold-necklace-1.jpg"
   ```

3. **Verify API Response**:
   ```bash
   curl -X GET "http://localhost:8080/aurum/products/1" | jq '.imageData'
   ```

## Security Notes

- Images are uploaded without ACLs (bucket policy controls access)
- In production, consider using signed URLs or CloudFront
- Regularly rotate AWS credentials
- Monitor S3 bucket access logs 