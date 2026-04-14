package com.publicservice.model.dto;

import lombok.Data;
import java.util.UUID;

@Data
public class JobRequestDTO {
    // When an admin posts a new job, they send this simplified JSON object
    private UUID adminId;
    private String title;
    private String description;
    
    // Core parameters + Advanced Filtering Parameters
    private String location;
    private String district;
    private String urbanBodyType;
    private String qualification;
    private String skill;
    
    private String salaryRange;
    private String employmentType;
}
