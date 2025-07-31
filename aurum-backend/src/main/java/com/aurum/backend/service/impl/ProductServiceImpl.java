package com.aurum.backend.service.impl;

import com.aurum.backend.dto.ProductCreateRequest;
import com.aurum.backend.dto.ProductDto;
import com.aurum.backend.entity.Organization;
import com.aurum.backend.entity.Product;
import com.aurum.backend.entity.User;
import com.aurum.backend.repository.OrganizationRepository;
import com.aurum.backend.repository.ProductRepository;
import com.aurum.backend.repository.UserRepository;
import com.aurum.backend.service.ProductService;
import com.aurum.backend.service.S3Service;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;
import java.math.BigDecimal;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Base64;

@Service
@RequiredArgsConstructor
@Transactional
public class ProductServiceImpl implements ProductService {
    private final ProductRepository productRepository;
    private final OrganizationRepository organizationRepository;
    private final UserRepository userRepository;
    private final ModelMapper modelMapper;
    private final S3Service s3Service;

    @Override
    @Transactional(readOnly = true)
    public List<ProductDto> getAllProducts() {
        return productRepository.findByIsDeletedFalseAndIsActiveTrue()
                .stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductDto> getProductsByOrganizationId(Long organizationId) {
        return productRepository.findByOrganizationIdAndIsDeletedFalseAndIsActiveTrue(organizationId)
                .stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public ProductDto getProductById(Long id) {
        Product product = productRepository.findByIdAndIsDeletedFalseAndIsActiveTrue(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        return convertToDto(product);
    }

    @Override
    public ProductDto createProduct(ProductDto productDto) {
        validateProductDto(productDto);
        
        // Set organization based on user if userId is provided in DTO
        if (productDto.getUserId() != null) {
            User user = userRepository.findById(productDto.getUserId())
                    .orElseThrow(() -> new IllegalArgumentException("User not found with id: " + productDto.getUserId()));
            
            if (user.getOrganizations() != null && !user.getOrganizations().isEmpty()) {
                // Use the first organization the user belongs to
                Organization userOrganization = user.getOrganizations().get(0);
                productDto.setOrganizationId(userOrganization.getId());
            } else {
                throw new IllegalArgumentException("User does not belong to any organization");
            }
        } else if (productDto.getOrganizationId() == null) {
            throw new IllegalArgumentException("Either userId or organizationId must be provided");
        }
        
        Product product = convertToEntity(productDto);
        product.setCreatedAt(LocalDateTime.now());
        product.setUpdatedAt(LocalDateTime.now());
        product.setCreatedBy(productDto.getUserId() != null ? productDto.getUserId().intValue() : 1); // Use provided user ID or default
        product.setUpdatedBy(productDto.getUserId() != null ? productDto.getUserId().intValue() : 1);
        product.setIsDeleted(false);
        product.setIsActive(true);
        
        Product savedProduct = productRepository.save(product);
        return convertToDto(savedProduct);
    }

    @Override
    public ProductDto createProductWithImage(ProductCreateRequest request) {
        // Debug logging
        System.out.println("Received ProductCreateRequest:");
        System.out.println("Name: " + request.getName());
        System.out.println("Price: " + request.getPrice());
        System.out.println("Weight: " + request.getWeight());
        System.out.println("ItemType: " + request.getItemType());
        System.out.println("OrganizationId: " + request.getOrganizationId());
        System.out.println("UserId: " + request.getUserId());
        System.out.println("Image: " + (request.getImage() != null ? "Present" : "Not present"));
        
        // Validate the request
        validateProductCreateRequest(request);
        
        // Convert request to ProductDto
        ProductDto productDto = new ProductDto();
        productDto.setName(request.getName());
        productDto.setDescription(request.getDescription());
        productDto.setPrice(request.getPrice());
        productDto.setSku(request.getSku());
        productDto.setWeight(request.getWeight());
        productDto.setMetalType(request.getMetalType());
        productDto.setItemType(request.getItemType());
        productDto.setQuantity(request.getQuantity());
        productDto.setUserId(request.getUserId());
        productDto.setOrganizationId(request.getOrganizationId());
        
        // Validate organization assignment
        if (productDto.getOrganizationId() == null) {
            // If no organizationId provided, try to get it from user
            if (productDto.getUserId() != null) {
                User user = userRepository.findById(productDto.getUserId())
                        .orElseThrow(() -> new IllegalArgumentException("User not found with id: " + productDto.getUserId()));
                
                if (user.getOrganizations() != null && !user.getOrganizations().isEmpty()) {
                    // Use the first organization the user belongs to
                    Organization userOrganization = user.getOrganizations().get(0);
                    productDto.setOrganizationId(userOrganization.getId());
                } else {
                    throw new IllegalArgumentException("User does not belong to any organization");
                }
            } else {
                throw new IllegalArgumentException("Either userId or organizationId must be provided");
            }
        }
        
        Product product = convertToEntity(productDto);
        product.setCreatedAt(LocalDateTime.now());
        product.setUpdatedAt(LocalDateTime.now());
        product.setCreatedBy(productDto.getUserId() != null ? productDto.getUserId().intValue() : 1);
        product.setUpdatedBy(productDto.getUserId() != null ? productDto.getUserId().intValue() : 1);
        product.setIsDeleted(false);
        product.setIsActive(true);
        
        // Save product first to get the ID
        Product savedProduct = productRepository.save(product);
        
        // Handle image upload if provided (now we have the product ID)
        if (request.getImage() != null && !request.getImage().isEmpty()) {
            if (!s3Service.isImageFile(request.getImage())) {
                throw new IllegalArgumentException("Uploaded file must be an image");
            }
            
            // Upload image to S3 using product ID as folder name
            String imageUrl = s3Service.uploadFile(request.getImage(), String.valueOf(savedProduct.getId()));
            
            // Update product with image URL
            savedProduct.setImageUrl(imageUrl);
            savedProduct.setUpdatedAt(LocalDateTime.now());
            savedProduct = productRepository.save(savedProduct);
        }
        
        return convertToDto(savedProduct);
    }

    @Override
    public ProductDto updateProduct(Long id, ProductDto productDto) {
        Product existingProduct = productRepository.findByIdAndIsDeletedFalseAndIsActiveTrue(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        
        validateProductDto(productDto);
        
        // Update fields
        existingProduct.setName(productDto.getName());
        existingProduct.setDescription(productDto.getDescription());
        existingProduct.setPrice(productDto.getPrice());
        existingProduct.setSku(productDto.getSku());
        existingProduct.setWeight(productDto.getWeight());
        existingProduct.setMetalType(productDto.getMetalType());
        existingProduct.setItemType(productDto.getItemType());
        existingProduct.setQuantity(productDto.getQuantity());
        existingProduct.setImageUrl(productDto.getImageUrl());
        
        // Update organization if provided
        if (productDto.getOrganizationId() != null) {
            Organization organization = organizationRepository.findById(productDto.getOrganizationId())
                    .orElseThrow(() -> new RuntimeException("Organization not found with id: " + productDto.getOrganizationId()));
            existingProduct.setOrganization(organization);
        }
        
        existingProduct.setUpdatedAt(LocalDateTime.now());
        existingProduct.setUpdatedBy(1); // Default user ID, should be replaced with actual user context
        
        Product updatedProduct = productRepository.save(existingProduct);
        return convertToDto(updatedProduct);
    }

    @Override
    public void deleteProduct(Long id) {
        Product product = productRepository.findByIdAndIsDeletedFalseAndIsActiveTrue(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
        
        // Soft delete only - do not remove image from S3
        product.setIsDeleted(true);
        product.setIsActive(false);
        product.setUpdatedAt(LocalDateTime.now());
        product.setUpdatedBy(1); // Default user ID, should be replaced with actual user context
        
        productRepository.save(product);
    }

    private void validateProductDto(ProductDto productDto) {
        if (productDto.getName() == null || productDto.getName().trim().isEmpty()) {
            throw new IllegalArgumentException("Product name is required");
        }
        if (productDto.getPrice() == null || productDto.getPrice() <= 0) {
            throw new IllegalArgumentException("Product price must be greater than 0");
        }
        if (productDto.getWeight() == null || productDto.getWeight().compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Product weight must be greater than 0");
        }
        if (productDto.getItemType() == null || productDto.getItemType().trim().isEmpty()) {
            throw new IllegalArgumentException("Product item type is required");
        }
        // Organization validation is now handled in createProduct method
    }

    private void validateProductCreateRequest(ProductCreateRequest request) {
        System.out.println("Validating ProductCreateRequest...");
        
        if (request.getName() == null || request.getName().trim().isEmpty()) {
            System.out.println("Validation failed: Product name is required");
            throw new IllegalArgumentException("Product name is required");
        }
        if (request.getPrice() == null || request.getPrice() <= 0) {
            System.out.println("Validation failed: Product price must be greater than 0");
            throw new IllegalArgumentException("Product price must be greater than 0");
        }
        if (request.getWeight() == null || request.getWeight().compareTo(BigDecimal.ZERO) <= 0) {
            System.out.println("Validation failed: Product weight must be greater than 0");
            throw new IllegalArgumentException("Product weight must be greater than 0");
        }
        if (request.getItemType() == null || request.getItemType().trim().isEmpty()) {
            System.out.println("Validation failed: Product item type is required");
            throw new IllegalArgumentException("Product item type is required");
        }
        if (request.getOrganizationId() == null) {
            System.out.println("Validation failed: Organization is required");
            throw new IllegalArgumentException("Organization is required");
        }
        
        // Validate image if provided
        if (request.getImage() != null && !request.getImage().isEmpty()) {
            if (request.getImage().getSize() > 10 * 1024 * 1024) { // 10MB limit
                throw new IllegalArgumentException("Image file size must be less than 10MB");
            }
        }
    }

    private ProductDto convertToDto(Product product) {
        ProductDto dto = modelMapper.map(product, ProductDto.class);
        if (product.getOrganization() != null) {
            dto.setOrganizationId(product.getOrganization().getId());
        }
        // Set userId based on createdBy field
        if (product.getCreatedBy() != null) {
            dto.setUserId(product.getCreatedBy().longValue());
        }
        
        // Fetch image data from S3 if imageUrl exists
        if (product.getImageUrl() != null && !product.getImageUrl().trim().isEmpty()) {
            try {
                // Check if image exists in S3
                if (s3Service.imageExists(product.getImageUrl())) {
                    // Get image stream from S3
                    var imageStream = s3Service.getImageFromUrl(product.getImageUrl());
                    
                    // Convert stream to byte array
                    ByteArrayOutputStream baos = new ByteArrayOutputStream();
                    byte[] buffer = new byte[1024];
                    int bytesRead;
                    while ((bytesRead = imageStream.read(buffer)) != -1) {
                        baos.write(buffer, 0, bytesRead);
                    }
                    byte[] imageBytes = baos.toByteArray();
                    
                    // Set image data and content type
                    dto.setImageData(imageBytes);
                    
                    // Determine content type from URL
                    String contentType = "image/jpeg"; // default
                    if (product.getImageUrl().toLowerCase().endsWith(".png")) {
                        contentType = "image/png";
                    } else if (product.getImageUrl().toLowerCase().endsWith(".gif")) {
                        contentType = "image/gif";
                    } else if (product.getImageUrl().toLowerCase().endsWith(".webp")) {
                        contentType = "image/webp";
                    }
                    dto.setImageContentType(contentType);
                    
                    imageStream.close();
                    baos.close();
                }
            } catch (Exception e) {
                // Log error but don't fail the conversion
                System.err.println("Error fetching image from S3 for product " + product.getId() + ": " + e.getMessage());
                // Image data will remain null, but imageUrl will still be available
            }
        }
        
        return dto;
    }

    private Product convertToEntity(ProductDto dto) {
        Product product = modelMapper.map(dto, Product.class);
        if (dto.getOrganizationId() != null) {
            Organization organization = organizationRepository.findById(dto.getOrganizationId())
                    .orElseThrow(() -> new RuntimeException("Organization not found with id: " + dto.getOrganizationId()));
            product.setOrganization(organization);
        }
        return product;
    }
} 