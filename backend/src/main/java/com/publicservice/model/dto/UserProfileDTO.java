package com.publicservice.model.dto;

import lombok.Data;
import java.util.UUID;

@Data
public class UserProfileDTO {
    private UUID id;
    private String firstName;
    private String lastName;
    private String email;
    private String mobile;
    private String district;
    private Boolean isActive;
}
