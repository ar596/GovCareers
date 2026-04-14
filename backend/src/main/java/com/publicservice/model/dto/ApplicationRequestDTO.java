package com.publicservice.model.dto;

import lombok.Data;
import java.util.UUID;

@Data
public class ApplicationRequestDTO {
    // Highly simplistic payload needed when a user hits "Submit"
    private UUID userId;
    private UUID jobId;
    private String resumeUrl; 
}
