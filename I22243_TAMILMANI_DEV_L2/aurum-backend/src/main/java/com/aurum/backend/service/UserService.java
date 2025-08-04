package com.aurum.backend.service;

import com.aurum.backend.dto.UserDto;
import java.util.List;

public interface UserService {
    List<UserDto> getAllUsers();
    List<UserDto> getUsersByOrganizationId(Long organizationId);
    UserDto getUserById(Long id);
    UserDto createUser(UserDto userDto);
    UserDto updateUser(Long id, UserDto userDto);
    void deleteUser(Long id);
} 