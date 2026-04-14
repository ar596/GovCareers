package com.publicservice.model.dto;

import lombok.Data;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
public class ApplicationResponseDTO {
    // Extracts raw Data safely, bypassing cyclical JPA recursive mapping problems
    private UUID id;
    
    // Re-mapped user properties
    private UUID userId;
    private String userFullName;
    private String userEmail;
    
    // Re-mapped job properties
    private UUID jobId;
    private String jobTitle;
    
    private String resumeUrl;
    private String status;
    private String remarks;
    private LocalDateTime appliedAt;
}
