package com.portfolio.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "ui_settings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UISettings {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String theme;
    private boolean animationsEnabled = true;
    private String layout;
    private String navbarStyle;
    private String sidebarStyle;
    private String footerStyle;
    private String buttonStyle;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
}
