package com.publicservice.service;

import com.publicservice.model.Application;
import com.publicservice.model.dto.ActivityItemDTO;
import com.publicservice.model.dto.AdminDashboardSummaryDTO;
import com.publicservice.repository.ApplicationRepository;
import com.publicservice.repository.JobRepository;
import com.publicservice.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AdminService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    // --- Analytics Aggregation Algorithm ---
    public AdminDashboardSummaryDTO getDashboardSummary() {
        // Leverages native Spring Data `.count()` which converts instantly into `SELECT COUNT(*)` for blazing performance
        long totalUsers = userRepository.count();
        long totalJobs = jobRepository.count();
        
        List<Application> allApps = applicationRepository.findAll();
        long totalApplications = allApps.size();
        
        // Sorting metrics efficiently in Java memory without hitting DB multiple times
        long totalShortlisted = allApps.stream()
            .filter(app -> app.getStatus().equalsIgnoreCase("SHORTLISTED"))
            .count();
            
        long totalApproved = allApps.stream()
            .filter(app -> app.getStatus().equalsIgnoreCase("APPROVED"))
            .count();

        // Synthesizing a real-time 'Recent Activity' feed out of standard data natively
        List<ActivityItemDTO> recentActivity = allApps.stream()
            .sorted((a1, a2) -> a2.getAppliedAt().compareTo(a1.getAppliedAt())) // Sort latest descending
            .limit(5) // Just grab the top 5
            .map(app -> new ActivityItemDTO(
                "NEW_APPLICATION", 
                app.getUser().getFirstName() + " applied for the '" + app.getJob().getTitle() + "' position.", 
                app.getAppliedAt()
            ))
            .collect(Collectors.toList());

        return new AdminDashboardSummaryDTO(
            totalUsers, 
            totalJobs, 
            totalApplications, 
            totalShortlisted, 
            totalApproved, 
            recentActivity
        );
    }
}
