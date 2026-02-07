package com.portfolio.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AnalyticsResponse {
    private Long totalRequests;
    private Long successfulRequests;
    private Long errorCount;
    private Double successRate;
    private Double avgResponseTime;
    private Map<String, Object> additionalData = new HashMap<>();
}