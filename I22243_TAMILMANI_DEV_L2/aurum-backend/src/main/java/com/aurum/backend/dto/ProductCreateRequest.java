package com.aurum.backend.dto;

import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

import java.math.BigDecimal;

@Data
public class ProductCreateRequest {
    private String name;
    private String description;
    private Integer price;
    private String sku;
    private BigDecimal weight;
    private String metalType;
    private String itemType;
    private Integer quantity;
    private Long userId;
    private Long organizationId;
    private MultipartFile image;
} 