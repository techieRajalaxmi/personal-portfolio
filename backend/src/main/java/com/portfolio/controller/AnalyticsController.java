package com.portfolio.controller;

import com.portfolio.dto.AnalyticsResponse;
import com.portfolio.model.ApiAnalytics;
import com.portfolio.service.AnalyticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    @Autowired
    private AnalyticsService analyticsService;

    @GetMapping("/usage")
    public ResponseEntity<AnalyticsResponse> getUsageAnalytics() {
        return ResponseEntity.ok(analyticsService.getOverallAnalytics());
    }

    @GetMapping("/request-breakdown")
    public ResponseEntity<List<Map<String, Object>>> getRequestBreakdown() {
        return ResponseEntity.ok(analyticsService.getRequestBreakdown());
    }

    @GetMapping("/response-times")
    public ResponseEntity<List<Map<String, Object>>> getResponseTimes() {
        return ResponseEntity.ok(analyticsService.getTopEndpoints(10));
    }

    @GetMapping("/errors")
    public ResponseEntity<List<ApiAnalytics>> getRecentErrors(
        @RequestParam(defaultValue = "10") int limit
    ) {
        return ResponseEntity.ok(analyticsService.getRecentErrors(limit));
    }

    @GetMapping("/top-endpoints")
    public ResponseEntity<List<Map<String, Object>>> getTopEndpoints(
        @RequestParam(defaultValue = "5") int limit
    ) {
        return ResponseEntity.ok(analyticsService.getTopEndpoints(limit));
    }

    @GetMapping("/trends")
    public ResponseEntity<List<Map<String, Object>>> getTrends(
        @RequestParam(defaultValue = "7") int days
    ) {
        return ResponseEntity.ok(analyticsService.getTrends(days));
    }
}