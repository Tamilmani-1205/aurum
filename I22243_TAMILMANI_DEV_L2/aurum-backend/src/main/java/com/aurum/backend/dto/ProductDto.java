package com.aurum.backend.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import java.math.BigDecimal;

@Data
@EqualsAndHashCode(callSuper = true)
public class ProductDto extends BaseEntityDto {
    private String name;
    private String description;
    private Integer price;
    private String sku;
    private BigDecimal weight;
    private String metalType;
    private String itemType;
    private Integer quantity;
    private String imageUrl;
    private byte[] imageData; // Base64 encoded image data
    private String imageContentType; // MIME type of the image
    private Long organizationId;
    private Long userId;
} 