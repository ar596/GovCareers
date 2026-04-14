package com.publicservice.model.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {
    // Simple beginner-friendly flags your frontend can use (e.g. if(response.success) { renderDashboard(); })
    private boolean success;
    private String message;
    
    // Core data returned to cache inside the browser's Local Storage natively
    private UUID userId;
    private String role; // "USER" or "ADMIN"
    private String email;
}
