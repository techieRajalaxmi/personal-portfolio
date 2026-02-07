package com.portfolio.config;

import com.portfolio.model.ApiAnalytics;
import com.portfolio.service.AnalyticsService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

@Component
public class ApiAnalyticsInterceptor implements HandlerInterceptor {

    @Autowired
    private AnalyticsService analyticsService;

    private ThreadLocal<Long> startTime = new ThreadLocal<>();

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        startTime.set(System.currentTimeMillis());
        return true;
    }

    @Override
    public void afterCompletion(HttpServletRequest request, HttpServletResponse response, Object handler, Exception ex) {
        try {
            long responseTime = System.currentTimeMillis() - startTime.get();
            
            ApiAnalytics analytics = new ApiAnalytics();
            analytics.setEndpoint(request.getRequestURI());
            analytics.setHttpMethod(request.getMethod());
            analytics.setStatusCode(response.getStatus());
            analytics.setResponseTime(responseTime);
            analytics.setIpAddress(request.getRemoteAddr());
            
            if (ex != null) {
                analytics.setErrorMessage(ex.getMessage());
            }
            
            analyticsService.saveAnalytics(analytics);
        } catch (Exception e) {
            // Log error but don't fail the request
            System.err.println("Error saving analytics: " + e.getMessage());
        } finally {
            startTime.remove();
        }
    }
}