#!/usr/bin/env python3
"""
Script to download and upload real product images to S3
"""

import boto3
import requests
import os
import uuid
from urllib.parse import urlparse
import mimetypes

# S3 Configuration
BUCKET_NAME = 'aurum-product-images-test'
REGION = 'ap-south-1'
AWS_ACCESS_KEY = ''
AWS_SECRET_KEY = ''

# Product image URLs (real jewelry images)
PRODUCT_IMAGES = {
    1: {
        'name': 'Gold Necklace 1',
        'item_type': 'necklace',
        'url': 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&h=600&fit=crop',
        'filename': 'gold-necklace-1.jpg'
    },
    2: {
        'name': 'Gold Ring 1',
        'item_type': 'ring',
        'url': 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=600&fit=crop',
        'filename': 'gold-ring-1.jpg'
    },
    3: {
        'name': 'Gold Bracelet 1',
        'item_type': 'bracelet',
        'url': 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=600&fit=crop',
        'filename': 'gold-bracelet-1.jpg'
    },
    4: {
        'name': 'Gold Earrings 1',
        'item_type': 'earrings',
        'url': 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=600&fit=crop',
        'filename': 'gold-earrings-1.jpg'
    },
    5: {
        'name': 'Gold Pendant 1',
        'item_type': 'pendant',
        'url': 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&h=600&fit=crop',
        'filename': 'gold-pendant-1.jpg'
    },
    6: {
        'name': 'Gold Chain 1',
        'item_type': 'chain',
        'url': 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=600&fit=crop',
        'filename': 'gold-chain-1.jpg'
    },
    7: {
        'name': 'Gold Necklace 2',
        'item_type': 'necklace',
        'url': 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&h=600&fit=crop',
        'filename': 'gold-necklace-2.jpg'
    },
    8: {
        'name': 'Gold Ring 2',
        'item_type': 'ring',
        'url': 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=600&fit=crop',
        'filename': 'gold-ring-2.jpg'
    },
    9: {
        'name': 'Gold Bracelet 2',
        'item_type': 'bracelet',
        'url': 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=600&fit=crop',
        'filename': 'gold-bracelet-2.jpg'
    },
    10: {
        'name': 'Gold Earrings 2',
        'item_type': 'earrings',
        'url': 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=600&fit=crop',
        'filename': 'gold-earrings-2.jpg'
    },
    11: {
        'name': 'Gold Pendant 2',
        'item_type': 'pendant',
        'url': 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&h=600&fit=crop',
        'filename': 'gold-pendant-2.jpg'
    },
    12: {
        'name': 'Gold Chain 2',
        'item_type': 'chain',
        'url': 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=600&fit=crop',
        'filename': 'gold-chain-2.jpg'
    },
    13: {
        'name': 'Gold Necklace 3',
        'item_type': 'necklace',
        'url': 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&h=600&fit=crop',
        'filename': 'gold-necklace-3.jpg'
    },
    14: {
        'name': 'Gold Ring 3',
        'item_type': 'ring',
        'url': 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&h=600&fit=crop',
        'filename': 'gold-ring-3.jpg'
    },
    15: {
        'name': 'Gold Bracelet 3',
        'item_type': 'bracelet',
        'url': 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=600&fit=crop',
        'filename': 'gold-bracelet-3.jpg'
    }
}

def download_image(url, filename):
    """Download image from URL"""
    try:
        response = requests.get(url, stream=True)
        response.raise_for_status()
        
        with open(filename, 'wb') as f:
            for chunk in response.iter_content(chunk_size=8192):
                f.write(chunk)
        
        print(f"Downloaded: {filename}")
        return True
    except Exception as e:
        print(f"Error downloading {url}: {e}")
        return False

def upload_to_s3(s3_client, local_file, s3_key, content_type):
    """Upload file to S3"""
    try:
        with open(local_file, 'rb') as f:
            s3_client.upload_fileobj(
                f,
                BUCKET_NAME,
                s3_key,
                ExtraArgs={
                    'ContentType': content_type
                }
            )
        
        s3_url = f"https://{BUCKET_NAME}.s3.{REGION}.amazonaws.com/{s3_key}"
        print(f"Uploaded to S3: {s3_url}")
        return s3_url
    except Exception as e:
        print(f"Error uploading to S3: {e}")
        return None

def main():
    """Main function to download and upload images"""
    
    # Initialize S3 client
    s3_client = boto3.client(
        's3',
        aws_access_key_id=AWS_ACCESS_KEY,
        aws_secret_access_key=AWS_SECRET_KEY,
        region_name=REGION
    )
    
    # Create temp directory
    os.makedirs('temp_images', exist_ok=True)
    
    uploaded_urls = {}
    
    for product_id, product_info in PRODUCT_IMAGES.items():
        print(f"\nProcessing {product_info['name']} (ID: {product_id})")
        
        # Download image
        local_filename = f"temp_images/{product_info['filename']}"
        if download_image(product_info['url'], local_filename):
            
            # Determine content type
            content_type, _ = mimetypes.guess_type(local_filename)
            if not content_type:
                content_type = 'image/jpeg'
            
            # Upload to S3 with product ID pattern
            s3_key = f"{product_id}/{product_info['filename']}"
            s3_url = upload_to_s3(s3_client, local_filename, s3_key, content_type)
            
            if s3_url:
                uploaded_urls[product_id] = s3_url
            
            # Clean up local file
            os.remove(local_filename)
    
    # Clean up temp directory
    os.rmdir('temp_images')
    
    print(f"\nUpload completed! {len(uploaded_urls)} images uploaded to S3.")
    print("\nS3 URLs:")
    for product_id, url in uploaded_urls.items():
        print(f"Product {product_id}: {url}")

if __name__ == "__main__":
    main() 