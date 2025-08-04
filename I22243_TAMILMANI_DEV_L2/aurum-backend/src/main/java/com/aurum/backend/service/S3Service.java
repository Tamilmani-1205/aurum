package com.aurum.backend.service;

import org.springframework.web.multipart.MultipartFile;
import java.io.InputStream;

public interface S3Service {
    String uploadFile(MultipartFile file, String folderName);
    void deleteFile(String fileUrl);
    boolean isImageFile(MultipartFile file);
    InputStream getImageFromUrl(String imageUrl);
    boolean imageExists(String imageUrl);
} 