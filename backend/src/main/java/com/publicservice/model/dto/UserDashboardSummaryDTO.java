package com.publicservice.model.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserDashboardSummaryDTO {
    // Used specifically to build the beautiful stat-cards on your dashboard
    private long totalJobsAvailable; 
    private long totalJobsApplied;
    private long shortlistedJobs;
    private long pendingJobs;
}
