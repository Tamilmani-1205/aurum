package com.aurum.backend.service;

import com.aurum.backend.dto.ProductCreateRequest;
import com.aurum.backend.dto.ProductDto;
import java.util.List;

public interface ProductService {
    List<ProductDto> getAllProducts();
    List<ProductDto> getProductsByOrganizationId(Long organizationId);
    ProductDto getProductById(Long id);
    ProductDto createProduct(ProductDto productDto);
    ProductDto createProductWithImage(ProductCreateRequest request);
    ProductDto updateProduct(Long id, ProductDto productDto);
    void deleteProduct(Long id);
} 