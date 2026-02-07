package com.portfolio.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "past_employment")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PastEmployment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String companyName;

    @Column(nullable = false)
    private String jobRole;

    @Column(nullable = false)
    private LocalDate startDate;

    private LocalDate endDate;

    @Column(nullable = false)
    private Boolean isCurrent = false;

    @Column(length = 2000)
    private String description;

    @ElementCollection
    @CollectionTable(name = "employment_responsibilities", joinColumns = @JoinColumn(name = "employment_id"))
    @Column(name = "responsibility", length = 500)
    private List<String> responsibilities;
}