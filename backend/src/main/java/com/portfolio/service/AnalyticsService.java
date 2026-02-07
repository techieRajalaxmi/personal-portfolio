package com.portfolio.service;

import com.portfolio.dto.AnalyticsResponse;
import com.portfolio.model.ApiAnalytics;
import com.portfolio.repository.ApiAnalyticsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AnalyticsService {

    @Autowired
    private ApiAnalyticsRepository analyticsRepository;

    public ApiAnalytics saveAnalytics(ApiAnalytics analytics) {
        return analyticsRepository.save(analytics);
    }

    public AnalyticsResponse getOverallAnalytics() {
        Long totalRequests = analyticsRepository.count();
        Long successfulRequests = analyticsRepository.countSuccessfulRequests();
        Long errorCount = analyticsRepository.countErrors();
        
        Double successRate = totalRequests > 0 
            ? (successfulRequests.doubleValue() / totalRequests.doubleValue()) * 100 
            : 0.0;
        
        List<ApiAnalytics> allAnalytics = analyticsRepository.findAll();
        Double avgResponseTime = allAnalytics.stream()
            .mapToLong(ApiAnalytics::getResponseTime)
            .average()
            .orElse(0.0);
        
        AnalyticsResponse response = new AnalyticsResponse();
        response.setTotalRequests(totalRequests);
        response.setSuccessfulRequests(successfulRequests);
        response.setErrorCount(errorCount);
        response.setSuccessRate(Math.round(successRate * 100.0) / 100.0);
        response.setAvgResponseTime(Math.round(avgResponseTime * 100.0) / 100.0);
        
        return response;
    }

    public List<ApiAnalytics> getRecentErrors(int limit) {
        List<ApiAnalytics> allAnalytics = analyticsRepository.findAll();
        return allAnalytics.stream()
            .filter(a -> a.getStatusCode() >= 400)
            .sorted((a, b) -> b.getTimestamp().compareTo(a.getTimestamp()))
            .limit(limit)
            .toList();
    }

    public List<Map<String, Object>> getRequestBreakdown() {
        List<ApiAnalytics> allAnalytics = analyticsRepository.findAll();
        Map<String, Long> methodCounts = new HashMap<>();
        
        for (ApiAnalytics analytics : allAnalytics) {
            methodCounts.merge(analytics.getHttpMethod(), 1L, Long::sum);
        }
        
        List<Map<String, Object>> breakdown = new ArrayList<>();
        for (Map.Entry<String, Long> entry : methodCounts.entrySet()) {
            Map<String, Object> item = new HashMap<>();
            item.put("method", entry.getKey());
            item.put("count", entry.getValue());
            item.put("percentage", (entry.getValue().doubleValue() / allAnalytics.size()) * 100);
            breakdown.add(item);
        }
        
        return breakdown;
    }

    public List<Map<String, Object>> getTopEndpoints(int limit) {
        List<Object[]> topEndpoints = analyticsRepository.findTopEndpoints();
        List<Map<String, Object>> result = new ArrayList<>();
        
        for (int i = 0; i < Math.min(limit, topEndpoints.size()); i++) {
            Object[] row = topEndpoints.get(i);
            Map<String, Object> item = new HashMap<>();
            item.put("endpoint", row[0]);
            item.put("avgResponseTime", row[1]);
            item.put("requests", row[2]);
            result.add(item);
        }
        
        return result;
    }

    public List<Map<String, Object>> getTrends(int days) {
        LocalDateTime startDate = LocalDateTime.now().minusDays(days);
        List<ApiAnalytics> analytics = analyticsRepository.findByTimestampBetween(startDate, LocalDateTime.now());
        
        Map<String, Map<String, Long>> dailyStats = new HashMap<>();
        
        for (ApiAnalytics a : analytics) {
            String date = a.getTimestamp().toLocalDate().toString();
            dailyStats.putIfAbsent(date, new HashMap<>());
            Map<String, Long> dayStats = dailyStats.get(date);
            dayStats.merge("requests", 1L, Long::sum);
            if (a.getStatusCode() >= 200 && a.getStatusCode() < 300) {
                dayStats.merge("success", 1L, Long::sum);
            } else if (a.getStatusCode() >= 400) {
                dayStats.merge("errors", 1L, Long::sum);
            }
        }
        
        List<Map<String, Object>> trends = new ArrayList<>();
        for (Map.Entry<String, Map<String, Long>> entry : dailyStats.entrySet()) {
            Map<String, Object> trend = new HashMap<>();
            trend.put("date", entry.getKey());
            trend.putAll(entry.getValue());
            trends.add(trend);
        }
        
        return trends;
    }
}