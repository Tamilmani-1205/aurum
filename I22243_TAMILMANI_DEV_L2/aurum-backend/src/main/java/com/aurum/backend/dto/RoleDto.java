package com.aurum.backend.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = true)
public class RoleDto extends BaseEntityDto {
    private String roleName;
    private String description;
} 