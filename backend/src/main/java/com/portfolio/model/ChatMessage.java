package com.portfolio.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

@Entity
@Table(name = "chat_messages")
@Data
@NoArgsConstructor
@AllArgsConstructor
@EntityListeners(AuditingEntityListener.class)
public class ChatMessage {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    private String sessionId; // For guest users

    @Column(nullable = false, length = 2000)
    private String messageContent;

    @Column(nullable = false)
    private String senderType; // USER, ADMIN, AI

    @CreatedDate
    @Column(updatable = false)
    private LocalDateTime timestamp;

    @Column(nullable = false)
    private Boolean isRead = false;
}