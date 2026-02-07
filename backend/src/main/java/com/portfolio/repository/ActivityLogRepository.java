package com.portfolio.repository;

import com.portfolio.model.ActivityLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ActivityLogRepository extends JpaRepository<ActivityLog, Long> {
    List<ActivityLog> findByModuleAndTimestampBetween(String module, LocalDateTime start, LocalDateTime end);
    List<ActivityLog> findByTimestampBetween(LocalDateTime start, LocalDateTime end);
}