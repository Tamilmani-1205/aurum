package com.aurum.backend.service;

import com.aurum.backend.dto.LoginRequest;
import com.aurum.backend.dto.LoginResponse;
import com.aurum.backend.dto.UserInfoResponse;

public interface AuthService {
    LoginResponse login(LoginRequest loginRequest);
    boolean validateToken(String token);
    UserInfoResponse getUserInfoFromToken(String token);
} 