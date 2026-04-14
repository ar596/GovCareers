package com.publicservice.model.dto;

import lombok.Data;

@Data
public class LoginRequest {
    // Allows the user to type in either their email address OR their mobile number 
    private String identifier; 
    
    private String password;
}
