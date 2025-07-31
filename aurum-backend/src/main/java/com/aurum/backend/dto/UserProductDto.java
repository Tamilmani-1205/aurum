package com.aurum.backend.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import java.time.LocalDateTime;

@Data
@EqualsAndHashCode(callSuper = true)
public class UserProductDto extends BaseEntityDto {
    private Long customerId;
    private Long productId;
    private LocalDateTime purchaseDate;
    private Integer quantity;
    private String status;
    private String notes;
} 