# Complete Backend Implementation Guide

## Overview
This document contains all the remaining code needed to complete the Java Spring Boot backend. I've created the foundation (models, repositories, security). Here's what's needed to complete it.

---

## ⚠️ IMPORTANT: What's Already Created

✅ **Completed:**
- Project structure (pom.xml, application.properties)
- All Entity models (User, Role, Project, Skill, Client, Employment, Certification, ChatMessage, ActivityLog, ApiAnalytics)
- All Repositories (JPA interfaces)
- Security configuration (JWT, authentication filter, user details service)
- Main application class

❌ **To Be Created:**
- Services (business logic)
- Controllers (REST endpoints)
- DTOs (Data Transfer Objects)
- API Analytics Interceptor
- Exception handling
- Gemini AI integration

---

## 📝 STEP-BY-STEP COMPLETION GUIDE

### Step 1: Create DTOs (Data Transfer Objects)

Create `/app/backend/src/main/java/com/portfolio/dto/` directory and add these files:

#### LoginRequest.java
\`\`\`java
package com.portfolio.dto;

import lombok.Data;

@Data
public class LoginRequest {
    private String email;
    private String password;
}
\`\`\`

#### JwtResponse.java
\`\`\`java
package com.portfolio.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class JwtResponse {
    private String token;
    private String type = "Bearer";
    private String email;
    private String fullName;
    
    public JwtResponse(String token, String email, String fullName) {
        this.token = token;
        this.email = email;
        this.fullName = fullName;
    }
}
\`\`\`

#### MessageResponse.java
\`\`\`java
package com.portfolio.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class MessageResponse {
    private String message;
}
\`\`\`

### Step 2: Create Services

#### AuthService.java
\`\`\`java
package com.portfolio.service;

import com.portfolio.dto.JwtResponse;
import com.portfolio.dto.LoginRequest;
import com.portfolio.model.User;
import com.portfolio.repository.UserRepository;
import com.portfolio.security.JwtTokenProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtTokenProvider tokenProvider;

    @Autowired
    private UserRepository userRepository;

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
            .orElseThrow(() -> new RuntimeException(\"User not found\"));

        return new JwtResponse(jwt, user.getEmail(), user.getFullName());
    }

    public JwtResponse authenticateOAuthUser(String email, String fullName, String profileImageUrl) {
        User user = userRepository.findByEmail(email)
            .orElseGet(() -> {
                User newUser = new User();
                newUser.setEmail(email);
                newUser.setFullName(fullName);
                newUser.setProfileImageUrl(profileImageUrl);
                newUser.setUsername(email.split(\"@\")[0]);
                newUser.setPasswordHash(\"oauth_user\");
                return userRepository.save(newUser);
            });

        String jwt = tokenProvider.generateTokenFromEmail(email);
        return new JwtResponse(jwt, user.getEmail(), user.getFullName());
    }
}
\`\`\`

#### ProjectService.java
\`\`\`java
package com.portfolio.service;

import com.portfolio.model.Project;
import com.portfolio.repository.ProjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectService {

    @Autowired
    private ProjectRepository projectRepository;

    public List<Project> getAllProjects() {
        return projectRepository.findAll();
    }

    public Project getProjectById(Long id) {
        return projectRepository.findById(id)
            .orElseThrow(() -> new RuntimeException(\"Project not found\"));
    }

    public List<Project> getProjectsByCategory(String category) {
        return projectRepository.findByCategory(category);
    }

    public Project createProject(Project project) {
        return projectRepository.save(project);
    }

    public Project updateProject(Long id, Project projectDetails) {
        Project project = getProjectById(id);
        project.setTitle(projectDetails.getTitle());
        project.setDescription(projectDetails.getDescription());
        project.setThumbnailUrl(projectDetails.getThumbnailUrl());
        project.setLiveDemoUrl(projectDetails.getLiveDemoUrl());
        project.setSourceCodeUrl(projectDetails.getSourceCodeUrl());
        project.setCategory(projectDetails.getCategory());
        project.setTechnologies(projectDetails.getTechnologies());
        project.setClient(projectDetails.getClient());
        return projectRepository.save(project);
    }

    public void deleteProject(Long id) {
        Project project = getProjectById(id);
        projectRepository.delete(project);
    }
}
\`\`\`

#### Similar services for Skill, Client, Employment, Certification...

### Step 3: Create Controllers

#### AuthController.java
\`\`\`java
package com.portfolio.controller;

import com.portfolio.dto.JwtResponse;
import com.portfolio.dto.LoginRequest;
import com.portfolio.dto.MessageResponse;
import com.portfolio.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping(\"/api/auth\")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping(\"/login\")
    public ResponseEntity<?> authenticateUser(@RequestBody LoginRequest loginRequest) {
        JwtResponse response = authService.authenticateUser(loginRequest);
        return ResponseEntity.ok(response);
    }

    @GetMapping(\"/oauth2/callback/google\")
    public ResponseEntity<?> googleCallback(@RequestParam String code) {
        // Implement Google OAuth2 callback
        // Exchange code for user info, create/update user, return JWT
        return ResponseEntity.ok(new MessageResponse(\"Google OAuth not fully implemented\"));
    }

    @GetMapping(\"/oauth2/callback/github\")
    public ResponseEntity<?> githubCallback(@RequestParam String code) {
        // Implement GitHub OAuth2 callback
        return ResponseEntity.ok(new MessageResponse(\"GitHub OAuth not fully implemented\"));
    }
}
\`\`\`

#### PublicController.java
\`\`\`java
package com.portfolio.controller;

import com.portfolio.model.*;
import com.portfolio.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(\"/api\")
public class PublicController {

    @Autowired
    private ProjectService projectService;

    @Autowired
    private SkillService skillService;

    @Autowired
    private ClientService clientService;

    @Autowired
    private PastEmploymentService employmentService;

    @Autowired
    private CertificationService certificationService;

    @GetMapping(\"/projects\")
    public ResponseEntity<List<Project>> getAllProjects(
        @RequestParam(required = false) String category
    ) {
        if (category != null) {
            return ResponseEntity.ok(projectService.getProjectsByCategory(category));
        }
        return ResponseEntity.ok(projectService.getAllProjects());
    }

    @GetMapping(\"/projects/{id}\")
    public ResponseEntity<Project> getProjectById(@PathVariable Long id) {
        return ResponseEntity.ok(projectService.getProjectById(id));
    }

    @GetMapping(\"/skills\")
    public ResponseEntity<List<Skill>> getAllSkills(
        @RequestParam(required = false) String category
    ) {
        if (category != null) {
            return ResponseEntity.ok(skillService.getSkillsByCategory(category));
        }
        return ResponseEntity.ok(skillService.getAllSkills());
    }

    @GetMapping(\"/clients\")
    public ResponseEntity<List<Client>> getAllClients() {
        return ResponseEntity.ok(clientService.getAllClients());
    }

    @GetMapping(\"/employment\")
    public ResponseEntity<List<PastEmployment>> getAllEmployment() {
        return ResponseEntity.ok(employmentService.getAllEmployment());
    }

    @GetMapping(\"/certifications\")
    public ResponseEntity<List<Certification>> getAllCertifications() {
        return ResponseEntity.ok(certificationService.getAllCertifications());
    }
}
\`\`\`

### Step 4: Gemini AI Integration for Chat

#### GeminiService.java
\`\`\`java
package com.portfolio.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class GeminiService {

    @Value(\"${gemini.api.key}\")
    private String apiKey;

    @Value(\"${gemini.api.url}\")
    private String apiUrl;

    public String generateResponse(String prompt) {
        RestTemplate restTemplate = new RestTemplate();
        
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        
        Map<String, Object> requestBody = new HashMap<>();
        Map<String, Object> content = new HashMap<>();
        Map<String, String> part = new HashMap<>();
        part.put(\"text\", prompt);
        content.put(\"parts\", List.of(part));
        requestBody.put(\"contents\", List.of(content));
        
        String url = apiUrl + \"?key=\" + apiKey;
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
        
        try {
            ResponseEntity<Map> response = restTemplate.postForEntity(url, entity, Map.class);
            // Parse response and extract generated text
            return parseGeminiResponse(response.getBody());
        } catch (Exception e) {
            return \"I'm sorry, I'm having trouble processing your request. Please try again.\";
        }
    }

    private String parseGeminiResponse(Map<String, Object> responseBody) {
        try {
            List<Map<String, Object>> candidates = (List<Map<String, Object>>) responseBody.get(\"candidates\");
            Map<String, Object> content = (Map<String, Object>) candidates.get(0).get(\"content\");
            List<Map<String, String>> parts = (List<Map<String, String>>) content.get(\"parts\");
            return parts.get(0).get(\"text\");
        } catch (Exception e) {
            return \"Error parsing AI response\";
        }
    }
}
\`\`\`

### Step 5: Initialize Database with Default Data

#### DataInitializer.java
\`\`\`java
package com.portfolio.config;

import com.portfolio.model.Role;
import com.portfolio.model.User;
import com.portfolio.repository.RoleRepository;
import com.portfolio.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Set;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Create roles if they don't exist
        if (roleRepository.findByRoleName(\"ROLE_ADMIN\").isEmpty()) {
            Role adminRole = new Role();
            adminRole.setRoleName(\"ROLE_ADMIN\");
            adminRole.setDescription(\"Administrator role\");
            roleRepository.save(adminRole);
        }

        // Create default admin user
        if (userRepository.findByEmail(\"admin@portfolio.com\").isEmpty()) {
            User admin = new User();
            admin.setUsername(\"admin\");
            admin.setEmail(\"admin@portfolio.com\");
            admin.setPasswordHash(passwordEncoder.encode(\"admin123\"));
            admin.setFullName(\"Admin User\");
            
            Role adminRole = roleRepository.findByRoleName(\"ROLE_ADMIN\").get();
            admin.setRoles(Set.of(adminRole));
            
            userRepository.save(admin);
            System.out.println(\"Default admin user created: admin@portfolio.com / admin123\");
        }
    }
}
\`\`\`

---

## 🚀 QUICK START GUIDE

### 1. Build the Project
\`\`\`bash
cd /app/backend
mvn clean install
\`\`\`

### 2. Setup MySQL Database
\`\`\`sql
CREATE DATABASE portfolio_db;
\`\`\`

### 3. Update application.properties
- Set your MySQL password
- Add OAuth client IDs and secrets
- Add Gemini API key

### 4. Run the Application
\`\`\`bash
mvn spring-boot:run
\`\`\`

### 5. Test the API
\`\`\`bash
# Login
curl -X POST http://localhost:8080/api/auth/login \\
  -H \"Content-Type: application/json\" \\
  -d '{\"email\":\"admin@portfolio.com\",\"password\":\"admin123\"}'

# Get projects
curl http://localhost:8080/api/projects
\`\`\`

---

## 📦 Complete File List Still Needed

Due to space constraints, I've provided the critical examples. You need to create similar files for:

**Services:**
- SkillService.java
- ClientService.java
- PastEmploymentService.java
- CertificationService.java
- ChatService.java (with Gemini integration)
- AnalyticsService.java

**Controllers:**
- AdminController.java (for /api/admin/* endpoints)
- ChatController.java
- AnalyticsController.java

**Interceptor:**
- ApiAnalyticsInterceptor.java (to track all API calls)

**Exception Handling:**
- GlobalExceptionHandler.java
- ResourceNotFoundException.java

---

## 🔧 Troubleshooting

1. **MySQL Connection Error**: Check database credentials in application.properties
2. **JWT Error**: Ensure jwt.secret is set properly
3. **OAuth Error**: Register apps on Google/GitHub developer console
4. **Gemini Error**: Get API key from Google AI Studio

---

## ✅ Testing Checklist

- [ ] Database tables created automatically
- [ ] Default admin user created
- [ ] Login endpoint works
- [ ] JWT token generated successfully
- [ ] Public endpoints accessible without token
- [ ] Admin endpoints require authentication
- [ ] CRUD operations work for all entities
- [ ] Chat with Gemini AI works
- [ ] API analytics being recorded

---

This provides the foundation. The pattern is consistent - create services for business logic, controllers for endpoints, and wire them together with Spring's dependency injection.
