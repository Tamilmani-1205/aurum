package com.aurum.backend.service.impl;

import com.aurum.backend.dto.UserDto;
import com.aurum.backend.entity.User;
import com.aurum.backend.entity.Role;
import com.aurum.backend.entity.Organization;
import com.aurum.backend.repository.UserRepository;
import com.aurum.backend.repository.RoleRepository;
import com.aurum.backend.repository.OrganizationRepository;
import com.aurum.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final OrganizationRepository organizationRepository;
    private final ModelMapper modelMapper;
    private final PasswordEncoder passwordEncoder;

    /**
     * Retrieves all active users from the database and converts them to DTOs.
     * This method fetches only non-deleted and active users, mapping their roles
     * and organizations to ID lists for the DTO representation.
     * 
     * @return List of UserDto objects containing all active users with their roles and organizations
     */
    @Override
    public List<UserDto> getAllUsers() {
        return userRepository.findAllActiveUsers().stream()
                .map(user -> {
                    UserDto userDto = modelMapper.map(user, UserDto.class);
                    List<Long> roleIds = user.getRoles() != null ? 
                        user.getRoles().stream()
                            .map(Role::getId)
                            .collect(Collectors.toList()) : 
                        List.of();
                    userDto.setRoleIds(roleIds);
                    
                    List<Long> organizationIds = user.getOrganizations() != null ? 
                        user.getOrganizations().stream()
                            .map(Organization::getId)
                            .collect(Collectors.toList()) : 
                        List.of();
                    userDto.setOrganizationIds(organizationIds);
                    return userDto;
                })
                .collect(Collectors.toList());
    }

    /**
     * Retrieves all users belonging to a specific organization and converts them to DTOs.
     * This method filters users by organization ID and maps their roles and organizations
     * to ID lists for the DTO representation.
     * 
     * @param organizationId the ID of the organization to filter users by
     * @return List of UserDto objects containing users from the specified organization
     */
    @Override
    public List<UserDto> getUsersByOrganizationId(Long organizationId) {
        return userRepository.findUsersByOrganizationId(organizationId).stream()
                .map(user -> {
                    UserDto userDto = modelMapper.map(user, UserDto.class);
                    List<Long> roleIds = user.getRoles() != null ? 
                        user.getRoles().stream()
                            .map(Role::getId)
                            .collect(Collectors.toList()) : 
                        List.of();
                    userDto.setRoleIds(roleIds);
                    
                    List<Long> organizationIds = user.getOrganizations() != null ? 
                        user.getOrganizations().stream()
                            .map(Organization::getId)
                            .collect(Collectors.toList()) : 
                        List.of();
                    userDto.setOrganizationIds(organizationIds);
                    return userDto;
                })
                .collect(Collectors.toList());
    }

    /**
     * Retrieves a specific user by their ID and converts it to a DTO.
     * This method fetches a non-deleted user and maps their roles and organizations
     * to ID lists for the DTO representation.
     * 
     * @param id the unique identifier of the user to retrieve
     * @return UserDto object containing the user's information with roles and organizations
     * @throws RuntimeException if the user is not found or has been deleted
     */
    @Override
    public UserDto getUserById(Long id) {
        User user = userRepository.findById(id)
                .filter(u -> Boolean.FALSE.equals(u.getIsDeleted()))
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        UserDto userDto = modelMapper.map(user, UserDto.class);
        List<Long> roleIds = user.getRoles() != null ? 
            user.getRoles().stream()
                .map(Role::getId)
                .collect(Collectors.toList()) : 
            List.of();
        userDto.setRoleIds(roleIds);
        
        List<Long> organizationIds = user.getOrganizations() != null ? 
            user.getOrganizations().stream()
                .map(Organization::getId)
                .collect(Collectors.toList()) : 
            List.of();
        userDto.setOrganizationIds(organizationIds);
        return userDto;
    }

    /**
     * Creates a new user in the system with proper validation and security measures.
     * This method validates the user data, checks for email uniqueness, validates password strength,
     * hashes the password securely, and assigns roles and organizations if provided.
     * 
     * @param userDto the user data transfer object containing user information
     * @return UserDto object containing the created user's information
     * @throws IllegalArgumentException if email is missing, password is missing, or password doesn't meet requirements
     * @throws DataIntegrityViolationException if email already exists in the system
     */
    @Override
    @Transactional
    public UserDto createUser(UserDto userDto) {
        if (!StringUtils.hasText(userDto.getEmail())) {
            throw new IllegalArgumentException("Email is required");
        }
        if (userRepository.findUserByEmail(userDto.getEmail()).isPresent()) {
            throw new DataIntegrityViolationException("Email already exists");
        }
        
        // Validate password
        if (!StringUtils.hasText(userDto.getPassword())) {
            throw new IllegalArgumentException("Password is required");
        }
        validatePassword(userDto.getPassword());
        
        User user = modelMapper.map(userDto, User.class);
        user.setCreatedAt(LocalDateTime.now());
        user.setUpdatedAt(LocalDateTime.now());
        user.setIsDeleted(false);
        user.setIsActive(true);
        
        // Hash the password before saving
        user.setPassword(passwordEncoder.encode(userDto.getPassword()));
        
        // Assign roles if provided
        if (userDto.getRoleIds() != null && !userDto.getRoleIds().isEmpty()) {
            List<Role> roles = roleRepository.findAllById(userDto.getRoleIds());
            user.setRoles(roles);
        }
        
        // Assign organizations if provided
        if (userDto.getOrganizationIds() != null && !userDto.getOrganizationIds().isEmpty()) {
            List<Organization> organizations = organizationRepository.findAllById(userDto.getOrganizationIds());
            user.setOrganizations(organizations);
        }
        
        User saved = userRepository.save(user);
        return getUserById(saved.getId());
    }

    /**
     * Updates an existing user's information with proper validation and security measures.
     * This method validates the user data, checks for email uniqueness if email is being changed,
     * validates and hashes password if it's being updated, and updates roles and organizations if provided.
     * 
     * @param id the unique identifier of the user to update
     * @param userDto the user data transfer object containing updated user information
     * @return UserDto object containing the updated user's information
     * @throws RuntimeException if the user is not found or has been deleted
     * @throws IllegalArgumentException if password doesn't meet requirements
     * @throws DataIntegrityViolationException if the new email already exists in the system
     */
    @Override
    @Transactional
    public UserDto updateUser(Long id, UserDto userDto) {
        User user = userRepository.findById(id)
                .filter(u -> Boolean.FALSE.equals(u.getIsDeleted()))
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (StringUtils.hasText(userDto.getEmail()) && !user.getEmail().equalsIgnoreCase(userDto.getEmail())) {
            if (userRepository.findUserByEmail(userDto.getEmail()).isPresent()) {
                throw new DataIntegrityViolationException("Email already exists");
            }
            user.setEmail(userDto.getEmail());
        }
        if (StringUtils.hasText(userDto.getFirstName())) user.setFirstName(userDto.getFirstName());
        if (StringUtils.hasText(userDto.getLastName())) user.setLastName(userDto.getLastName());
        if (StringUtils.hasText(userDto.getPhone())) user.setPhone(userDto.getPhone());
        if (StringUtils.hasText(userDto.getPassword())) {
            // Validate and hash the password before updating
            validatePassword(userDto.getPassword());
            user.setPassword(passwordEncoder.encode(userDto.getPassword()));
        }
        user.setUpdatedAt(LocalDateTime.now());
        
        // Update roles if provided
        if (userDto.getRoleIds() != null) {
            List<Role> roles = roleRepository.findAllById(userDto.getRoleIds());
            user.setRoles(roles);
        }
        
        // Update organizations if provided
        if (userDto.getOrganizationIds() != null) {
            List<Organization> organizations = organizationRepository.findAllById(userDto.getOrganizationIds());
            user.setOrganizations(organizations);
        }
        
        User saved = userRepository.save(user);
        return getUserById(saved.getId());
    }

    /**
     * Performs a soft delete of a user by marking them as deleted instead of removing from the database.
     * This method sets the isDeleted flag to true and updates the timestamp, preserving the user's
     * data for audit purposes while preventing them from being retrieved by normal queries.
     * 
     * @param id the unique identifier of the user to delete
     * @throws RuntimeException if the user is not found or has already been deleted
     */
    @Override
    @Transactional
    public void deleteUser(Long id) {
        User user = userRepository.findById(id)
                .filter(u -> Boolean.FALSE.equals(u.getIsDeleted()))
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setIsDeleted(true);
        user.setUpdatedAt(LocalDateTime.now());
        userRepository.save(user);
    }
    
    /**
     * Validates password strength and requirements.
     * This method ensures that passwords meet minimum security requirements
     * before they are hashed and stored in the database.
     * 
     * @param password the password string to validate
     * @throws IllegalArgumentException if password is null or doesn't meet minimum length requirements
     */
    private void validatePassword(String password) {
        if (password == null || password.length() < 6) {
            throw new IllegalArgumentException("Password must be at least 6 characters long");
        }
    }
} 