package com.portfolio.service;

import com.portfolio.model.ChatMessage;
import com.portfolio.repository.ChatMessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ChatService {

    @Autowired
    private ChatMessageRepository chatMessageRepository;

    @Value("${gemini.api.key:}")
    private String geminiApiKey;

    @Value("${gemini.api.url:}")
    private String geminiApiUrl;

    public ChatMessage saveMessage(ChatMessage message) {
        return chatMessageRepository.save(message);
    }

    public List<ChatMessage> getMessagesBySessionId(String sessionId) {
        return chatMessageRepository.findBySessionIdOrderByTimestampAsc(sessionId);
    }

    public List<ChatMessage> getMessagesByUserId(Long userId) {
        return chatMessageRepository.findByUserIdOrderByTimestampAsc(userId);
    }

    public String generateAIResponse(String userMessage) {
        // Simple rule-based responses (Gemini API integration can be added)
        String lowerMessage = userMessage.toLowerCase();
        
        if (lowerMessage.contains("experience") || lowerMessage.contains("work")) {
            return "I have over 5 years of experience as a Full-Stack Developer, working with companies like Tech Innovations Inc. I specialize in building scalable enterprise applications.";
        } else if (lowerMessage.contains("skill") || lowerMessage.contains("technology")) {
            return "I'm proficient in Java, Spring Boot, React, Angular, Node.js, Python, and various databases including MySQL and MongoDB. I also have experience with cloud platforms like AWS and containerization with Docker.";
        } else if (lowerMessage.contains("project")) {
            return "I've worked on various projects including e-commerce platforms, healthcare management systems, real-time analytics dashboards, and AI-powered applications. Check out my Projects page for details!";
        } else if (lowerMessage.contains("contact") || lowerMessage.contains("hire")) {
            return "I'm currently available for new opportunities! You can reach me through the contact form or email me directly. I'd love to discuss how I can contribute to your team.";
        } else if (lowerMessage.contains("react")) {
            return "I have extensive experience with React, including state management with Redux, performance optimization, and building reusable component libraries for enterprise applications.";
        } else {
            return "Thank you for your question! I'm here to help you learn more about my portfolio. Feel free to ask about my experience, skills, projects, or how to get in touch.";
        }
    }

    // Method to integrate with Gemini AI (if API key is configured)
    private String callGeminiAPI(String prompt) {
        if (geminiApiKey == null || geminiApiKey.isEmpty()) {
            return generateAIResponse(prompt);
        }

        try {
            RestTemplate restTemplate = new RestTemplate();
            
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            
            Map<String, Object> requestBody = new HashMap<>();
            Map<String, Object> content = new HashMap<>();
            Map<String, String> part = new HashMap<>();
            part.put("text", prompt);
            content.put("parts", List.of(part));
            requestBody.put("contents", List.of(content));
            
            String url = geminiApiUrl + "?key=" + geminiApiKey;
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
            
            ResponseEntity<Map> response = restTemplate.postForEntity(url, entity, Map.class);
            return parseGeminiResponse(response.getBody());
        } catch (Exception e) {
            return generateAIResponse(prompt);
        }
    }

    @SuppressWarnings("unchecked")
    private String parseGeminiResponse(Map<String, Object> responseBody) {
        try {
            List<Map<String, Object>> candidates = (List<Map<String, Object>>) responseBody.get("candidates");
            Map<String, Object> content = (Map<String, Object>) candidates.get(0).get("content");
            List<Map<String, String>> parts = (List<Map<String, String>>) content.get("parts");
            return parts.get(0).get("text");
        } catch (Exception e) {
            return "Error parsing AI response";
        }
    }
}