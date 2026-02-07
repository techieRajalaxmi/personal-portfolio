package com.portfolio.controller;

import com.portfolio.model.ChatMessage;
import com.portfolio.service.ChatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/chat")
public class ChatController {

    @Autowired
    private ChatService chatService;

    @PostMapping("/messages")
    public ResponseEntity<ChatMessage> sendMessage(@RequestBody ChatMessage message) {
        // Save user message
        ChatMessage savedMessage = chatService.saveMessage(message);
        
        // If message is from user, generate AI response
        if ("USER".equals(message.getSenderType())) {
            String aiResponse = chatService.generateAIResponse(message.getMessageContent());
            
            ChatMessage aiMessage = new ChatMessage();
            aiMessage.setSessionId(message.getSessionId());
            aiMessage.setUser(message.getUser());
            aiMessage.setMessageContent(aiResponse);
            aiMessage.setSenderType("AI");
            aiMessage.setIsRead(false);
            
            chatService.saveMessage(aiMessage);
        }
        
        return ResponseEntity.ok(savedMessage);
    }

    @GetMapping("/messages")
    public ResponseEntity<List<ChatMessage>> getMessages(
        @RequestParam(required = false) String sessionId,
        @RequestParam(required = false) Long userId
    ) {
        if (sessionId != null && !sessionId.isEmpty()) {
            return ResponseEntity.ok(chatService.getMessagesBySessionId(sessionId));
        } else if (userId != null) {
            return ResponseEntity.ok(chatService.getMessagesByUserId(userId));
        }
        return ResponseEntity.badRequest().build();
    }
}