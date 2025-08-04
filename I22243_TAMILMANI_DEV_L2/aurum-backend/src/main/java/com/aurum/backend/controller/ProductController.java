package com.aurum.backend.controller;

import com.aurum.backend.dto.ProductCreateRequest;
import com.aurum.backend.dto.ProductDto;
import com.aurum.backend.service.ProductService;
import com.aurum.backend.service.S3Service;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/aurum/products")
@RequiredArgsConstructor
public class ProductController {
    private final ProductService productService;
    private final S3Service s3Service;

    @GetMapping
    @PreAuthorize("hasAnyRole('SUPER_USER', 'ORG_SUPER_ADMIN')")
    public ResponseEntity<List<ProductDto>> getAllProducts() {
        return ResponseEntity.ok(productService.getAllProducts());
    }

    @GetMapping("/organization/{organizationId}")
    @PreAuthorize("hasAnyRole('SUPER_USER', 'ORG_SUPER_ADMIN')")
    public ResponseEntity<List<ProductDto>> getProductsByOrganizationId(@PathVariable Long organizationId) {
        return ResponseEntity.ok(productService.getProductsByOrganizationId(organizationId));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('SUPER_USER', 'ORG_SUPER_ADMIN')")
    public ResponseEntity<ProductDto> getProductById(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(productService.getProductById(id));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }
    }

    @PostMapping(consumes = {"multipart/form-data"})
    @PreAuthorize("hasAnyRole('SUPER_USER', 'ORG_SUPER_ADMIN')")
    public ResponseEntity<?> createProduct(@ModelAttribute ProductCreateRequest request) {
        try {
            ProductDto created = productService.createProductWithImage(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(created);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('SUPER_USER', 'ORG_SUPER_ADMIN')")
    public ResponseEntity<?> updateProduct(@PathVariable Long id, @RequestBody ProductDto productDto) {
        try {
            ProductDto updated = productService.updateProduct(id, productDto);
            return ResponseEntity.ok(updated);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('SUPER_USER', 'ORG_SUPER_ADMIN')")
    public ResponseEntity<?> deleteProduct(@PathVariable Long id) {
        try {
            productService.deleteProduct(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    @GetMapping("/image")
    @PreAuthorize("hasAnyRole('SUPER_USER', 'ORG_SUPER_ADMIN')")
    public ResponseEntity<?> getProductImage(@RequestParam String imageUrl) {
        try {
            if (imageUrl == null || imageUrl.trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Image URL is required");
            }

            // Check if image exists in S3
            if (!s3Service.imageExists(imageUrl)) {
                return ResponseEntity.notFound().build();
            }

            // Get image stream from S3
            var imageStream = s3Service.getImageFromUrl(imageUrl);
            
            // Determine content type from URL
            String contentType = "image/jpeg"; // default
            if (imageUrl.toLowerCase().endsWith(".png")) {
                contentType = "image/png";
            } else if (imageUrl.toLowerCase().endsWith(".gif")) {
                contentType = "image/gif";
            } else if (imageUrl.toLowerCase().endsWith(".webp")) {
                contentType = "image/webp";
            }

            return ResponseEntity.ok()
                    .contentType(org.springframework.http.MediaType.parseMediaType(contentType))
                    .body(new org.springframework.core.io.InputStreamResource(imageStream));
                    
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error retrieving image: " + e.getMessage());
        }
    }
} 