# AWS S3 Integration for Product Images

This document explains how to set up and use AWS S3 for handling product image uploads in the Aurum backend.

## Configuration

### 1. AWS S3 Setup

1. **Create an S3 Bucket**:
   - Go to AWS S3 Console
   - Create a new bucket named `aurum-product-images` (or update the configuration)
   - Set the region (default: us-east-1)
   - Configure CORS if needed for direct browser uploads

2. **Create IAM User**:
   - Go to AWS IAM Console
   - Create a new user with programmatic access
   - Attach the `AmazonS3FullAccess` policy (or create a custom policy with minimal permissions)
   - Note down the Access Key ID and Secret Access Key

### 2. Environment Variables

Set the following environment variables:

```bash
export AWS_ACCESS_KEY=your-access-key-id
export AWS_SECRET_KEY=your-secret-access-key
```

Or update the `application.yaml` file:

```yaml
aws:
  s3:
    bucket-name: aurum-product-images
    region: us-east-1
    access-key: your-access-key-id
    secret-key: your-secret-access-key
```

## Usage

### Product Retrieval with Image Data

All product retrieval endpoints now automatically include image data from S3:

- **GET `/aurum/products`** - Get all products with image data
- **GET `/aurum/products/{id}`** - Get product by ID with image data  
- **GET `/aurum/products/organization/{organizationId}`** - Get products by organization with image data

### Product Creation with Image Upload

The existing POST endpoint `/aurum/products` now supports multipart form data for image uploads.

#### cURL Example:

```bash
curl -X POST http://localhost:8080/aurum/products \
  -H "Content-Type: multipart/form-data" \
  -F "name=Gold Ring" \
  -F "description=Beautiful 18K gold ring" \
  -F "price=1500" \
  -F "sku=GR001" \
  -F "weight=5.5" \
  -F "metalType=gold" \
  -F "itemType=ring" \
  -F "quantity=10" \
  -F "userId=1" \
  -F "image=@/path/to/your/image.jpg"
```

**Note**: The image will be stored in S3 with the pattern `{product_id}/uuid-filename.jpg` where `product_id` is the auto-generated ID of the created product.

#### Form Data Fields:

- `name` (required): Product name
- `description`: Product description
- `price` (required): Product price (integer)
- `sku`: Stock Keeping Unit
- `weight` (required): Product weight (decimal)
- `metalType`: Type of metal (default: gold)
- `itemType` (required): Type of jewelry item
- `quantity`: Available quantity (default: 0)
- `userId`: User ID (optional, for organization assignment)
- `organizationId`: Organization ID (optional, if not using userId)
- `image`: Image file (optional, max 10MB)

#### Response Example:

```json
{
  "id": 1,
  "name": "Gold Ring",
  "description": "Beautiful 18K gold ring",
  "price": 1500,
  "sku": "GR001",
  "weight": 5.5,
  "metalType": "gold",
  "itemType": "ring",
  "quantity": 10,
  "imageUrl": "https://aurum-product-images.s3.us-east-1.amazonaws.com/1/uuid-filename.jpg",
  "imageData": "iVBORw0KGgoAAAANSUhEUgAA...", // Base64 encoded image data
  "imageContentType": "image/jpeg",
  "organizationId": 1,
  "userId": 1,
  "createdAt": "2024-01-01T10:00:00",
  "updatedAt": "2024-01-01T10:00:00",
  "createdBy": 1,
  "updatedBy": 1,
  "isDeleted": false,
  "isActive": true
}
```

### Image Retrieval

#### GET `/aurum/products/image?imageUrl=<s3-url>`

Retrieve product images from S3 URLs.

#### cURL Example:

```bash
curl -X GET "http://localhost:8080/aurum/products/image?imageUrl=https://aurum-product-images.s3.us-east-1.amazonaws.com/1/uuid-filename.jpg" \
  -H "Accept: image/*" \
  --output product-image.jpg
```

#### Response:
- **Success**: Returns the image file with appropriate content-type
- **Not Found**: 404 if image doesn't exist in S3
- **Error**: 500 with error message for other issues

#### Supported Image Formats:
- JPEG (.jpg, .jpeg)
- PNG (.png)
- GIF (.gif)
- WebP (.webp)

## Features

### 1. Image Validation
- Only image files are accepted (MIME type validation)
- Maximum file size: 10MB
- Supported formats: JPG, PNG, GIF, etc.

### 2. Automatic File Management
- Unique filenames generated using UUID
- Organized folder structure: `{product_id}/uuid-filename.jpg`
- Soft delete - images remain in S3 when products are deleted (no physical deletion)

### 3. Image Retrieval
- Get images from S3 URLs via API endpoint
- Automatic content-type detection
- Image existence validation
- Stream-based delivery for efficient memory usage
- **NEW**: Automatic image data inclusion in product responses

### 4. Error Handling
- Comprehensive error messages for validation failures
- S3 operation error handling
- Graceful fallback if image upload fails

### 5. Security
- File type validation
- Size limits
- Secure S3 access with IAM credentials

## File Structure in S3

```
aurum-product-images/
├── 1/
│   ├── 550e8400-e29b-41d4-a716-446655440000.jpg
│   └── 550e8400-e29b-41d4-a716-446655440001.png
├── 2/
│   ├── 550e8400-e29b-41d4-a716-446655440002.gif
│   └── 550e8400-e29b-41d4-a716-446655440003.webp
└── ...
```

## Troubleshooting

### Common Issues:

1. **Access Denied Error**:
   - Check IAM permissions
   - Verify bucket name and region
   - Ensure credentials are correct

2. **File Upload Fails**:
   - Check file size (max 10MB)
   - Verify file is an image
   - Check network connectivity

3. **Bucket Not Found**:
   - Verify bucket name in configuration
   - Check if bucket exists in the specified region

### Logs:

Check application logs for detailed error messages:

```bash
tail -f logs/application.log
```

## Security Considerations

1. **IAM Permissions**: Use minimal required permissions
2. **Bucket Policy**: Configure appropriate bucket policies
3. **CORS**: Set up CORS if needed for browser uploads
4. **Encryption**: Enable server-side encryption for the S3 bucket
5. **Access Logging**: Enable access logging for audit purposes

## Cost Optimization

1. **Lifecycle Policies**: Set up lifecycle policies to move old images to cheaper storage
2. **CDN**: Consider using CloudFront for better performance
3. **Compression**: Implement image compression before upload
4. **Cleanup**: Regularly clean up unused images 