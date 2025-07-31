package com.aurum.backend.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class BaseEntityDto {
    private Long id;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private Integer createdBy;
    private Integer updatedBy;
    private Boolean isDeleted;
    private Boolean isActive;
} 