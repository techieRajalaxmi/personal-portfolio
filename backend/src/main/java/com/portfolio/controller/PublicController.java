package com.portfolio.controller;

import com.portfolio.dto.ContactRequest;
import com.portfolio.dto.MessageResponse;
import com.portfolio.model.*;
import com.portfolio.repository.UserRepository;
import com.portfolio.service.*;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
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

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/users/profile")
    public ResponseEntity<?> getPortfolioOwnerProfile() {
        // Return the main portfolio owner profile
        // For now, return first user
        List<User> users = userRepository.findAll();
        if (!users.isEmpty()) {
            return ResponseEntity.ok(users.get(0));
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/projects")
    public ResponseEntity<List<Project>> getAllProjects(
        @RequestParam(required = false) String category,
        @RequestParam(required = false) Integer limit
    ) {
        List<Project> projects;
        if (category != null && !category.isEmpty()) {
            projects = projectService.getProjectsByCategory(category);
        } else {
            projects = projectService.getAllProjects();
        }
        
        if (limit != null && limit > 0 && projects.size() > limit) {
            projects = projects.subList(0, limit);
        }
        
        return ResponseEntity.ok(projects);
    }

    @GetMapping("/projects/{id}")
    public ResponseEntity<Project> getProjectById(@PathVariable Long id) {
        return ResponseEntity.ok(projectService.getProjectById(id));
    }

    @GetMapping("/skills")
    public ResponseEntity<List<Skill>> getAllSkills(
        @RequestParam(required = false) String category,
        @RequestParam(required = false) Integer minProficiency
    ) {
        List<Skill> skills;
        if (category != null && !category.isEmpty()) {
            skills = skillService.getSkillsByCategory(category);
        } else if (minProficiency != null) {
            skills = skillService.getSkillsByProficiencyLevel(minProficiency);
        } else {
            skills = skillService.getAllSkills();
        }
        return ResponseEntity.ok(skills);
    }

    @GetMapping("/clients")
    public ResponseEntity<List<Client>> getAllClients() {
        return ResponseEntity.ok(clientService.getAllClients());
    }

    @GetMapping("/employment")
    public ResponseEntity<List<PastEmployment>> getAllEmployment() {
        return ResponseEntity.ok(employmentService.getAllEmployment());
    }

    @GetMapping("/certifications")
    public ResponseEntity<List<Certification>> getAllCertifications() {
        return ResponseEntity.ok(certificationService.getAllCertifications());
    }

    @PostMapping("/contact")
    public ResponseEntity<?> submitContactForm(@Valid @RequestBody ContactRequest contactRequest) {
        // In production, send email or save to database
        System.out.println("Contact form submitted: " + contactRequest.getFullName());
        return ResponseEntity.ok(
            new MessageResponse("Thank you for contacting us! We'll get back to you soon.")
        );
    }
}