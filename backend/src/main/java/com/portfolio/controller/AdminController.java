package com.portfolio.controller;

import com.portfolio.dto.MessageResponse;
import com.portfolio.model.*;
import com.portfolio.service.*;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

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

    @GetMapping("/stats")
    public ResponseEntity<?> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalProjects", projectService.getAllProjects().size());
        stats.put("totalSkills", skillService.getAllSkills().size());
        stats.put("totalClients", clientService.getAllClients().size());
        stats.put("totalEmployment", employmentService.getAllEmployment().size());
        return ResponseEntity.ok(stats);
    }

    // Projects CRUD
    @PostMapping("/projects")
    public ResponseEntity<Project> createProject(@Valid @RequestBody Project project) {
        return ResponseEntity.ok(projectService.createProject(project));
    }

    @PutMapping("/projects/{id}")
    public ResponseEntity<Project> updateProject(@PathVariable Long id, @Valid @RequestBody Project project) {
        return ResponseEntity.ok(projectService.updateProject(id, project));
    }

    @DeleteMapping("/projects/{id}")
    public ResponseEntity<?> deleteProject(@PathVariable Long id) {
        projectService.deleteProject(id);
        return ResponseEntity.ok(new MessageResponse("Project deleted successfully"));
    }

    // Skills CRUD
    @PostMapping("/skills")
    public ResponseEntity<Skill> createSkill(@Valid @RequestBody Skill skill) {
        return ResponseEntity.ok(skillService.createSkill(skill));
    }

    @PutMapping("/skills/{id}")
    public ResponseEntity<Skill> updateSkill(@PathVariable Long id, @Valid @RequestBody Skill skill) {
        return ResponseEntity.ok(skillService.updateSkill(id, skill));
    }

    @DeleteMapping("/skills/{id}")
    public ResponseEntity<?> deleteSkill(@PathVariable Long id) {
        skillService.deleteSkill(id);
        return ResponseEntity.ok(new MessageResponse("Skill deleted successfully"));
    }

    // Clients CRUD
    @PostMapping("/clients")
    public ResponseEntity<Client> createClient(@Valid @RequestBody Client client) {
        return ResponseEntity.ok(clientService.createClient(client));
    }

    @PutMapping("/clients/{id}")
    public ResponseEntity<Client> updateClient(@PathVariable Long id, @Valid @RequestBody Client client) {
        return ResponseEntity.ok(clientService.updateClient(id, client));
    }

    @DeleteMapping("/clients/{id}")
    public ResponseEntity<?> deleteClient(@PathVariable Long id) {
        clientService.deleteClient(id);
        return ResponseEntity.ok(new MessageResponse("Client deleted successfully"));
    }

    // Employment CRUD
    @PostMapping("/employment")
    public ResponseEntity<PastEmployment> createEmployment(@Valid @RequestBody PastEmployment employment) {
        return ResponseEntity.ok(employmentService.createEmployment(employment));
    }

    @PutMapping("/employment/{id}")
    public ResponseEntity<PastEmployment> updateEmployment(@PathVariable Long id, @Valid @RequestBody PastEmployment employment) {
        return ResponseEntity.ok(employmentService.updateEmployment(id, employment));
    }

    @DeleteMapping("/employment/{id}")
    public ResponseEntity<?> deleteEmployment(@PathVariable Long id) {
        employmentService.deleteEmployment(id);
        return ResponseEntity.ok(new MessageResponse("Employment deleted successfully"));
    }

    // Certifications CRUD
    @PostMapping("/certifications")
    public ResponseEntity<Certification> createCertification(@Valid @RequestBody Certification certification) {
        return ResponseEntity.ok(certificationService.createCertification(certification));
    }

    @PutMapping("/certifications/{id}")
    public ResponseEntity<Certification> updateCertification(@PathVariable Long id, @Valid @RequestBody Certification certification) {
        return ResponseEntity.ok(certificationService.updateCertification(id, certification));
    }

    @DeleteMapping("/certifications/{id}")
    public ResponseEntity<?> deleteCertification(@PathVariable Long id) {
        certificationService.deleteCertification(id);
        return ResponseEntity.ok(new MessageResponse("Certification deleted successfully"));
    }
}