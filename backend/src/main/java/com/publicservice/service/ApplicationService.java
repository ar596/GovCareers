package com.publicservice.service;

import com.publicservice.model.Application;
import com.publicservice.model.Job;
import com.publicservice.model.User;
import com.publicservice.model.dto.ApplicationRequestDTO;
import com.publicservice.model.dto.ApplicationResponseDTO;
import com.publicservice.model.dto.ApplicationStatusUpdateRequest;
import com.publicservice.repository.ApplicationRepository;
import com.publicservice.repository.JobRepository;
import com.publicservice.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JobRepository jobRepository;

    // --- 1. User Application Submission ---
    public ApplicationResponseDTO submitApplication(ApplicationRequestDTO request) {
        
        // Anti-spammer check natively accessing our previous Repository
        Optional<Application> existingApp = applicationRepository.findByUserIdAndJobId(request.getUserId(), request.getJobId());
        if (existingApp.isPresent()) {
            throw new IllegalStateException("You have already applied for this position!");
        }

        Optional<User> userOpt = userRepository.findById(request.getUserId());
        Optional<Job> jobOpt = jobRepository.findById(request.getJobId());

        if (userOpt.isPresent() && jobOpt.isPresent()) {
            Application application = new Application();
            application.setUser(userOpt.get());
            application.setJob(jobOpt.get());
            application.setResumeUrl(request.getResumeUrl());
            
            // Note: Our DB constraints auto-default status to "PENDING"
            
            Application savedApp = applicationRepository.save(application);
            return mapToDTO(savedApp);
        }
        return null;
    }

    // --- 2. Retrieve Job Seeker List ---
    public List<ApplicationResponseDTO> getUserApplications(UUID userId) {
        return applicationRepository.findByUserId(userId).stream()
                .map(this::mapToDTO).collect(Collectors.toList());
    }

    // --- 3. Admin View Aggregation Lists ---
    public List<ApplicationResponseDTO> getAllApplications() {
        return applicationRepository.findAll().stream()
                .map(this::mapToDTO).collect(Collectors.toList());
    }
    
    public List<ApplicationResponseDTO> getApplicationsByJob(UUID jobId) {
        return applicationRepository.findByJobId(jobId).stream()
                .map(this::mapToDTO).collect(Collectors.toList());
    }

    // --- 4. Admin Feedback & Rating Algorithm ---
    public ApplicationResponseDTO updateApplicationStatus(UUID id, ApplicationStatusUpdateRequest request) {
        Optional<Application> appOpt = applicationRepository.findById(id);
        
        if (appOpt.isPresent()) {
            Application application = appOpt.get();
            
            if (request.getStatus() != null) {
                // Instantly clean structural whitespace ("Under Review" -> "UNDER_REVIEW")
                String s = request.getStatus().toUpperCase().replace(" ", "_"); 
                application.setStatus(s);
            }
            
            if (request.getRemarks() != null) {
                application.setRemarks(request.getRemarks());
            }

            Application updatedApp = applicationRepository.save(application);
            return mapToDTO(updatedApp);
        }
        return null;
    }

    // --- Helper Utility Mapping ---
    private ApplicationResponseDTO mapToDTO(Application app) {
        ApplicationResponseDTO dto = new ApplicationResponseDTO();
        dto.setId(app.getId());
        
        dto.setUserId(app.getUser().getId());
        dto.setUserFullName(app.getUser().getFirstName() + " " + app.getUser().getLastName());
        dto.setUserEmail(app.getUser().getEmail());
        
        dto.setJobId(app.getJob().getId());
        dto.setJobTitle(app.getJob().getTitle());
        
        dto.setResumeUrl(app.getResumeUrl());
        
        // Flips backend raw strings ("UNDER_REVIEW") back to a neat frontend standard ("UNDER REVIEW")
        dto.setStatus(app.getStatus().replace("_", " ")); 
        dto.setRemarks(app.getRemarks());
        dto.setAppliedAt(app.getAppliedAt());
        
        return dto;
    }
}
