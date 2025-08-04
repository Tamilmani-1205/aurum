package com.aurum.backend.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import java.time.LocalDateTime;

@Data
@EqualsAndHashCode(callSuper = true)
public class UserOrganizationDto extends BaseEntityDto {
    private Long userId;
    private Long organizationId;
    private LocalDateTime joinedAt;
} 