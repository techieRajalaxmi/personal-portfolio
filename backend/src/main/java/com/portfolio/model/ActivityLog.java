package com.portfolio.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

@Entity
@Table(name = "activity_logs")
@Data
@NoArgsConstructor
@AllArgsConstructor
@EntityListeners(AuditingEntityListener.class)
public class ActivityLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    private String module; // Skills, Projects, Employment, etc.
    private String action; // CREATE, UPDATE, DELETE, VIEW
    private String status; // SUCCESS, FAILED
    private String ipAddress;

    @Column(length = 1000)
    private String details;

    @CreatedDate
    @Column(updatable = false)
    private LocalDateTime timestamp;
}