package com.aurum.backend.controller;

import com.aurum.backend.dto.LoginRequest;
import com.aurum.backend.dto.LoginResponse;
import com.aurum.backend.dto.UserInfoResponse;
import com.aurum.backend.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/aurum/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest loginRequest) {
        try {
            LoginResponse response = authService.login(loginRequest);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(new LoginResponse(null, null, e.getMessage()));
        }
    }

    @PostMapping("/validate")
    public ResponseEntity<Boolean> validateToken(@RequestHeader("Authorization") String token) {
        if (token != null && token.startsWith("Bearer ")) {
            String jwtToken = token.substring(7);
            boolean isValid = authService.validateToken(jwtToken);
            return ResponseEntity.ok(isValid);
        }
        return ResponseEntity.ok(false);
    }

    @PostMapping("/user-info")
    public ResponseEntity<UserInfoResponse> getUserInfo(@RequestHeader("Authorization") String token) {
        if (token != null && token.startsWith("Bearer ")) {
            String jwtToken = token.substring(7);
            UserInfoResponse userInfo = authService.getUserInfoFromToken(jwtToken);
            return ResponseEntity.ok(userInfo);
        }
        return ResponseEntity.badRequest()
                .body(new UserInfoResponse(null, null, null, "Invalid token format", null, null));
    }
} 