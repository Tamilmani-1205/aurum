package com.aurum.backend.service.impl;

import com.aurum.backend.service.S3Service;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest;
import software.amazon.awssdk.services.s3.model.GetObjectRequest;
import software.amazon.awssdk.services.s3.model.HeadObjectRequest;
import software.amazon.awssdk.services.s3.model.NoSuchKeyException;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import software.amazon.awssdk.services.s3.model.S3Exception;

import java.io.IOException;
import java.io.InputStream;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class S3ServiceImpl implements S3Service {

    private final S3Client s3Client;

    @Value("${aws.s3.bucket-name}")
    private String bucketName;

    @Value("${aws.s3.region}")
    private String region;

    @Override
    public String uploadFile(MultipartFile file, String folderName) {
        try {
            // Generate unique filename
            String originalFilename = file.getOriginalFilename();
            String fileExtension = originalFilename != null ? 
                originalFilename.substring(originalFilename.lastIndexOf(".")) : ".jpg";
            String fileName = UUID.randomUUID().toString() + fileExtension;
            
            // Create S3 key (path) - using folderName as product_id
            String s3Key = folderName + "/" + fileName;
            
            // Upload file to S3
            PutObjectRequest putObjectRequest = PutObjectRequest.builder()
                    .bucket(bucketName)
                    .key(s3Key)
                    .contentType(file.getContentType())
                    .build();

            s3Client.putObject(putObjectRequest, RequestBody.fromInputStream(
                    file.getInputStream(), file.getSize()));

            // Return the S3 URL
            return String.format("https://%s.s3.%s.amazonaws.com/%s", bucketName, region, s3Key);
            
        } catch (IOException e) {
            log.error("Error uploading file to S3: {}", e.getMessage());
            throw new RuntimeException("Failed to upload file to S3", e);
        } catch (S3Exception e) {
            log.error("S3 error: {}", e.getMessage());
            throw new RuntimeException("S3 operation failed", e);
        }
    }

    @Override
    public void deleteFile(String fileUrl) {
        try {
            // Extract S3 key from URL
            String s3Key = extractS3KeyFromUrl(fileUrl);
            
            DeleteObjectRequest deleteObjectRequest = DeleteObjectRequest.builder()
                    .bucket(bucketName)
                    .key(s3Key)
                    .build();

            s3Client.deleteObject(deleteObjectRequest);
            log.info("File deleted from S3: {}", s3Key);
            
        } catch (S3Exception e) {
            log.error("Error deleting file from S3: {}", e.getMessage());
            throw new RuntimeException("Failed to delete file from S3", e);
        }
    }

    @Override
    public boolean isImageFile(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            return false;
        }
        
        String contentType = file.getContentType();
        return contentType != null && contentType.startsWith("image/");
    }

    @Override
    public InputStream getImageFromUrl(String imageUrl) {
        try {
            String s3Key = extractS3KeyFromUrl(imageUrl);
            
            GetObjectRequest getObjectRequest = GetObjectRequest.builder()
                    .bucket(bucketName)
                    .key(s3Key)
                    .build();

            return s3Client.getObject(getObjectRequest);
            
        } catch (S3Exception e) {
            log.error("Error getting image from S3: {}", e.getMessage());
            throw new RuntimeException("Failed to get image from S3", e);
        }
    }

    @Override
    public boolean imageExists(String imageUrl) {
        try {
            String s3Key = extractS3KeyFromUrl(imageUrl);
            
            HeadObjectRequest headObjectRequest = HeadObjectRequest.builder()
                    .bucket(bucketName)
                    .key(s3Key)
                    .build();

            s3Client.headObject(headObjectRequest);
            return true;
            
        } catch (NoSuchKeyException e) {
            log.warn("Image not found in S3: {}", imageUrl);
            return false;
        } catch (S3Exception e) {
            log.error("Error checking image existence in S3: {}", e.getMessage());
            return false;
        }
    }

    private String extractS3KeyFromUrl(String fileUrl) {
        // Extract key from URL like: https://bucket-name.s3.region.amazonaws.com/folder/filename.jpg
        String[] urlParts = fileUrl.split("/");
        if (urlParts.length >= 4) {
            // Skip the protocol, bucket, and region parts
            StringBuilder keyBuilder = new StringBuilder();
            for (int i = 3; i < urlParts.length; i++) {
                if (i > 3) keyBuilder.append("/");
                keyBuilder.append(urlParts[i]);
            }
            return keyBuilder.toString();
        }
        throw new IllegalArgumentException("Invalid S3 URL format");
    }
} 