package com.portfolio.repository;

import com.portfolio.model.PastEmployment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PastEmploymentRepository extends JpaRepository<PastEmployment, Long> {
    List<PastEmployment> findByIsCurrentTrue();
}