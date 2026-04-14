package com.publicservice.model.dto;

import lombok.Data;

@Data
public class ApplicationStatusUpdateRequest {
    // Specifically separates the Admin tracking UI logic natively
    private String status; 
    private String remarks;
}
