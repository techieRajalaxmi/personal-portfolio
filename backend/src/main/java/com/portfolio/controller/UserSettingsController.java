package com.portfolio.controller;

import com.portfolio.model.UISettings;
import com.portfolio.model.User;
import com.portfolio.repository.UserRepository;
import com.portfolio.service.UISettingsService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user/settings")
public class UserSettingsController {
    private final UISettingsService uiSettingsService;
    private final UserRepository userRepository;

    public UserSettingsController(UISettingsService uiSettingsService, UserRepository userRepository) {
        this.uiSettingsService = uiSettingsService;
        this.userRepository = userRepository;
    }

    @GetMapping
    public ResponseEntity<UISettings> getSettings() {
        User user = getCurrentUser();
        return ResponseEntity.ok(uiSettingsService.getSettings(user));
    }

    @PutMapping
    public ResponseEntity<UISettings> updateSettings(@RequestBody UISettings request) {
        User user = getCurrentUser();
        return ResponseEntity.ok(uiSettingsService.updateSettings(user, request));
    }

    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        return userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
    }
}
