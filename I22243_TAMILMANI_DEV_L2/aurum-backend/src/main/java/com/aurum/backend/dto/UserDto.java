package com.aurum.backend.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import java.util.List;

@Data
@EqualsAndHashCode(callSuper = true)
public class UserDto extends BaseEntityDto {
    private String firstName;
    private String lastName;
    private String email;
    private String password;
    private String phone;
    private String roles; // Comma-separated roles for JWT
    private List<Long> roleIds;
    private List<Long> organizationIds;
} 