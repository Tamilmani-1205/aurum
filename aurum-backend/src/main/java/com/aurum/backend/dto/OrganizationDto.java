package com.aurum.backend.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = true)
public class OrganizationDto extends BaseEntityDto {
    private String name;
    private String address;
    private String email;
    private String phone;
} 