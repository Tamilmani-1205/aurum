package com.aurum.backend.service.impl;

import com.aurum.backend.dto.LoginRequest;
import com.aurum.backend.dto.LoginResponse;
import com.aurum.backend.dto.UserDto;
import com.aurum.backend.dto.UserInfoResponse;
import com.aurum.backend.entity.User;
import com.aurum.backend.repository.UserRepository;
import com.aurum.backend.service.AuthService;
import com.aurum.backend.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.modelmapper.ModelMapper;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;
    private final ModelMapper modelMapper;

    @Override
    public LoginResponse login(LoginRequest loginRequest) {
        log.info("Attempting login for email: {}", loginRequest.getEmail());
        
        User user = userRepository.findUserByEmail(loginRequest.getEmail())
                .orElseThrow(() -> {
                    log.error("User not found for email: {}", loginRequest.getEmail());
                    return new RuntimeException("Invalid email or password");
                });

        log.info("User found: {}, isActive: {}, isDeleted: {}", 
                user.getEmail(), user.getIsActive(), user.getIsDeleted());

        if (!passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
            log.error("Password mismatch for user: {}", user.getEmail());
            throw new RuntimeException("Invalid email or password");
        }

        if (!user.getIsActive()) {
            log.error("User account is inactive: {}", user.getEmail());
            throw new RuntimeException("User account is inactive");
        }

        log.info("User roles: {}", user.getRoles() != null ? 
                user.getRoles().stream().map(role -> role.getRoleName()).collect(Collectors.joining(",")) : "null");

        // Extract roles as comma-separated string
        String roles = user.getRoles().stream()
                .map(role -> role.getRoleName())
                .collect(Collectors.joining(","));

        // Generate JWT token
        String token = jwtUtil.generateToken(user.getId(), user.getEmail(), roles);

        // Convert user to DTO
        UserDto userDto = modelMapper.map(user, UserDto.class);
        userDto.setRoles(roles);

        log.info("Login successful for user: {}", user.getEmail());
        return new LoginResponse(token, userDto, "Login successful");
    }

    @Override
    public boolean validateToken(String token) {
        return jwtUtil.validateToken(token);
    }

    @Override
    public UserInfoResponse getUserInfoFromToken(String token) {
        try {
            if (jwtUtil.validateToken(token)) {
                String email = jwtUtil.getEmailFromToken(token);
                String roles = jwtUtil.getRolesFromToken(token);
                Long userId = jwtUtil.getUserIdFromToken(token);
                
                // Fetch user from database to get organization information
                User user = userRepository.findById(userId)
                        .filter(u -> Boolean.FALSE.equals(u.getIsDeleted()))
                        .orElse(null);
                
                Long organizationId = null;
                String organizationName = null;
                
                if (user != null && user.getOrganizations() != null && !user.getOrganizations().isEmpty()) {
                    organizationId = user.getOrganizations().get(0).getId();
                    organizationName = user.getOrganizations().get(0).getName();
                }
                
                log.info("Retrieved user info from token - Email: {}, Roles: {}, Organization: {}", 
                        email, roles, organizationName);
                
                return new UserInfoResponse(userId, email, roles, "Token is valid", organizationId, organizationName);
            } else {
                log.warn("Invalid token provided for user info retrieval");
                return new UserInfoResponse(null, null, null, "Invalid token", null, null);
            }
        } catch (Exception e) {
            log.error("Error extracting user info from token: {}", e.getMessage());
            return new UserInfoResponse(null, null, null, "Error processing token", null, null);
        }
    }
} 