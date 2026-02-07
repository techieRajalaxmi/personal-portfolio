package com.portfolio.controller;

import com.portfolio.dto.JwtResponse;
import com.portfolio.dto.LoginRequest;
import com.portfolio.dto.MessageResponse;
import com.portfolio.dto.RegisterRequest;
import com.portfolio.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
        try {
            JwtResponse response = authService.authenticateUser(loginRequest);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new MessageResponse("Error: Invalid email or password"));
        }
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody RegisterRequest registerRequest) {
        try {
            JwtResponse response = authService.registerUser(registerRequest);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(new MessageResponse("Error: Unable to register user"));
        }
    }

    @GetMapping("/oauth2/callback/google")
    public ResponseEntity<?> googleCallback(
        @RequestParam String code,
        @RequestParam(required = false) String email,
        @RequestParam(required = false) String name,
        @RequestParam(required = false) String picture
    ) {
        // In production, exchange code for tokens and get user info
        // For now, returning mock response
        return ResponseEntity.ok(
            new MessageResponse("Google OAuth callback received. Implement token exchange.")
        );
    }

    @GetMapping("/oauth2/callback/github")
    public ResponseEntity<?> githubCallback(
        @RequestParam String code,
        @RequestParam(required = false) String email,
        @RequestParam(required = false) String name
    ) {
        // In production, exchange code for tokens and get user info
        return ResponseEntity.ok(
            new MessageResponse("GitHub OAuth callback received. Implement token exchange.")
        );
    }
}