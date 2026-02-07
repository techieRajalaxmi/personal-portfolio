package com.portfolio.repository;

import com.portfolio.model.UISettings;
import com.portfolio.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UISettingsRepository extends JpaRepository<UISettings, Long> {
    Optional<UISettings> findByUser(User user);
}
