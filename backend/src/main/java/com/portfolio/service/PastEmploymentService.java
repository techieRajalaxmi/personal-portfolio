package com.portfolio.service;

import com.portfolio.model.PastEmployment;
import com.portfolio.repository.PastEmploymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PastEmploymentService {

    @Autowired
    private PastEmploymentRepository employmentRepository;

    public List<PastEmployment> getAllEmployment() {
        return employmentRepository.findAll();
    }

    public PastEmployment getEmploymentById(Long id) {
        return employmentRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Employment not found with id: " + id));
    }

    public List<PastEmployment> getCurrentEmployment() {
        return employmentRepository.findByIsCurrentTrue();
    }

    public PastEmployment createEmployment(PastEmployment employment) {
        return employmentRepository.save(employment);
    }

    public PastEmployment updateEmployment(Long id, PastEmployment employmentDetails) {
        PastEmployment employment = getEmploymentById(id);
        employment.setCompanyName(employmentDetails.getCompanyName());
        employment.setJobRole(employmentDetails.getJobRole());
        employment.setStartDate(employmentDetails.getStartDate());
        employment.setEndDate(employmentDetails.getEndDate());
        employment.setIsCurrent(employmentDetails.getIsCurrent());
        employment.setDescription(employmentDetails.getDescription());
        employment.setResponsibilities(employmentDetails.getResponsibilities());
        return employmentRepository.save(employment);
    }

    public void deleteEmployment(Long id) {
        PastEmployment employment = getEmploymentById(id);
        employmentRepository.delete(employment);
    }
}