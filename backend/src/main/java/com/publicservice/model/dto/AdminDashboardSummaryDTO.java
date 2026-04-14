package com.publicservice.model.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AdminDashboardSummaryDTO {
    // Aggregation models perfectly matching stat-card widget logic on a modern UI.
    private long totalRegisteredUsers;
    private long totalJobsPosted;
    private long totalApplications;
    private long totalShortlisted;
    private long totalApproved;
    
    // A clean serialized slice representing a running list of real-time actions.
    private List<ActivityItemDTO> recentActivity;
}
