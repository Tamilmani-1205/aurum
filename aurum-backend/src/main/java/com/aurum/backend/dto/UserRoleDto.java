package com.aurum.backend.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = true)
public class UserRoleDto extends BaseEntityDto {
    private Long userId;
    private Long roleId;
}