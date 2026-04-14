package com.publicservice.model.dto;

import lombok.Data;
import java.util.UUID;

@Data
public class JobResponseDTO {
    // Defines exactly what the frontend receives perfectly organized
    private UUID id;
    private UUID adminId;
    private String adminDepartment; // Extracted safely from the relationship
    
    private String title;
    private String description;
    private String location;
    private String district;
    private String urbanBodyType;
    private String qualification;
    private String skill;
    private String salaryRange;
    private String employmentType;
    private String status;
}
