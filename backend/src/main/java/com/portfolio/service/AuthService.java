package com.portfolio.service;

import com.portfolio.dto.JwtResponse;
import com.portfolio.dto.LoginRequest;
import com.portfolio.dto.RegisterRequest;
import com.portfolio.model.Role;
import com.portfolio.model.User;
import com.portfolio.repository.RoleRepository;
import com.portfolio.repository.UserRepository;
import com.portfolio.security.JwtTokenProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.Set;

@Service
public class AuthService {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtTokenProvider tokenProvider;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public JwtResponse authenticateUser(LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(
                loginRequest.getEmail(),
                loginRequest.getPassword()
            )
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = tokenProvider.generateToken(authentication);

        User user = userRepository.findByEmail(loginRequest.getEmail())
            .orElseThrow(() -> new RuntimeException("User not found"));

        return new JwtResponse(jwt, user.getEmail(), user.getFullName());
    }

    public JwtResponse authenticateOAuthUser(String email, String fullName, String profileImageUrl) {
        User user = userRepository.findByEmail(email)
            .orElseGet(() -> {
                User newUser = new User();
                newUser.setEmail(email);
                newUser.setFullName(fullName);
                newUser.setProfileImageUrl(profileImageUrl);
                newUser.setUsername(email.split("@")[0]);
                newUser.setPasswordHash(passwordEncoder.encode("oauth_user_" + System.currentTimeMillis()));
                
                // Assign ROLE_USER by default for OAuth users
                Role userRole = roleRepository.findByRoleName("ROLE_USER")
                    .orElseThrow(() -> new RuntimeException("User role not found"));
                Set<Role> roles = new HashSet<>();
                roles.add(userRole);
                newUser.setRoles(roles);
                
                return userRepository.save(newUser);
            });

        String jwt = tokenProvider.generateTokenFromEmail(email);
        return new JwtResponse(jwt, user.getEmail(), user.getFullName());
    }

    public JwtResponse registerUser(RegisterRequest registerRequest) {
        if (userRepository.existsByEmail(registerRequest.getEmail())) {
            throw new RuntimeException("Email already in use");
        }

        User user = new User();
        user.setEmail(registerRequest.getEmail());
        user.setUsername(registerRequest.getEmail().split("@")[0]);
        user.setFullName(registerRequest.getFullName());
        user.setPasswordHash(passwordEncoder.encode(registerRequest.getPassword()));

        Role userRole = roleRepository.findByRoleName("ROLE_USER")
            .orElseThrow(() -> new RuntimeException("User role not found"));
        Set<Role> roles = new HashSet<>();
        roles.add(userRole);
        user.setRoles(roles);

        User savedUser = userRepository.save(user);
        String jwt = tokenProvider.generateTokenFromEmail(savedUser.getEmail());
        return new JwtResponse(jwt, savedUser.getEmail(), savedUser.getFullName());
    }
}