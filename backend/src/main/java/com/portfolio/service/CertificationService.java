package com.portfolio.service;

import com.portfolio.model.Certification;
import com.portfolio.repository.CertificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CertificationService {

    @Autowired
    private CertificationRepository certificationRepository;

    public List<Certification> getAllCertifications() {
        return certificationRepository.findAll();
    }

    public Certification getCertificationById(Long id) {
        return certificationRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Certification not found with id: " + id));
    }

    public Certification createCertification(Certification certification) {
        return certificationRepository.save(certification);
    }

    public Certification updateCertification(Long id, Certification certificationDetails) {
        Certification certification = getCertificationById(id);
        certification.setName(certificationDetails.getName());
        certification.setIssuer(certificationDetails.getIssuer());
        certification.setDate(certificationDetails.getDate());
        certification.setCredentialUrl(certificationDetails.getCredentialUrl());
        return certificationRepository.save(certification);
    }

    public void deleteCertification(Long id) {
        Certification certification = getCertificationById(id);
        certificationRepository.delete(certification);
    }
}