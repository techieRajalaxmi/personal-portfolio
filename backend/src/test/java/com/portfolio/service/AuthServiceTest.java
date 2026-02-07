package com.portfolio.service;

import com.portfolio.dto.RegisterRequest;
import com.portfolio.model.Role;
import com.portfolio.model.User;
import com.portfolio.repository.RoleRepository;
import com.portfolio.repository.UserRepository;
import com.portfolio.security.JwtTokenProvider;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;

class AuthServiceTest {

    private AuthenticationManager authenticationManager;
    private JwtTokenProvider tokenProvider;
    private UserRepository userRepository;
    private RoleRepository roleRepository;
    private PasswordEncoder passwordEncoder;
    private AuthService authService;

    @BeforeEach
    void setup() {
        authenticationManager = Mockito.mock(AuthenticationManager.class);
        tokenProvider = Mockito.mock(JwtTokenProvider.class);
        userRepository = Mockito.mock(UserRepository.class);
        roleRepository = Mockito.mock(RoleRepository.class);
        passwordEncoder = Mockito.mock(PasswordEncoder.class);
        authService = new AuthService();

        TestUtils.setField(authService, "authenticationManager", authenticationManager);
        TestUtils.setField(authService, "tokenProvider", tokenProvider);
        TestUtils.setField(authService, "userRepository", userRepository);
        TestUtils.setField(authService, "roleRepository", roleRepository);
        TestUtils.setField(authService, "passwordEncoder", passwordEncoder);
    }

    @Test
    void registerUser_createsUserAndReturnsJwt() {
        RegisterRequest request = new RegisterRequest();
        request.setEmail("user@test.com");
        request.setFullName("Test User");
        request.setPassword("password123");

        Role userRole = new Role();
        userRole.setRoleName("ROLE_USER");

        when(userRepository.existsByEmail(anyString())).thenReturn(false);
        when(roleRepository.findByRoleName("ROLE_USER")).thenReturn(Optional.of(userRole));
        when(passwordEncoder.encode(anyString())).thenReturn("hashed");
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));
        when(tokenProvider.generateTokenFromEmail(anyString())).thenReturn("jwt-token");

        var response = authService.registerUser(request);

        assertEquals("jwt-token", response.getToken());
        assertEquals("user@test.com", response.getEmail());
        assertEquals("Test User", response.getFullName());
    }
}
