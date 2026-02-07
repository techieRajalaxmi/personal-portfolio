package com.portfolio.repository;

import com.portfolio.model.ApiAnalytics;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ApiAnalyticsRepository extends JpaRepository<ApiAnalytics, Long> {
    List<ApiAnalytics> findByTimestampBetween(LocalDateTime start, LocalDateTime end);
    
    @Query("SELECT a.endpoint, AVG(a.responseTime) as avgTime, COUNT(a) as count " +
           "FROM ApiAnalytics a " +
           "GROUP BY a.endpoint " +
           "ORDER BY count DESC")
    List<Object[]> findTopEndpoints();
    
    @Query("SELECT COUNT(a) FROM ApiAnalytics a WHERE a.statusCode >= 200 AND a.statusCode < 300")
    Long countSuccessfulRequests();
    
    @Query("SELECT COUNT(a) FROM ApiAnalytics a WHERE a.statusCode >= 400")
    Long countErrors();
}