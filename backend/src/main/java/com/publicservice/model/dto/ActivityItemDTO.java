package com.publicservice.model.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ActivityItemDTO {
    // Specifically categorizes feed events natively for the dashboard.
    // e.g. type="NEW_APPLICATION", description="John applied for Developer"
    private String type; 
    private String description;
    private LocalDateTime timestamp;
}
