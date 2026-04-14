package com.publicservice.service;

import com.publicservice.model.Application;
import com.publicservice.model.User;
import com.publicservice.model.dto.UserDashboardSummaryDTO;
import com.publicservice.model.dto.UserProfileDTO;
import com.publicservice.model.dto.UserUpdateRequest;
import com.publicservice.repository.ApplicationRepository;
import com.publicservice.repository.JobRepository;
import com.publicservice.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private JobRepository jobRepository;

    public UserProfileDTO getUserProfile(UUID userId) {
        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            UserProfileDTO dto = new UserProfileDTO();
            dto.setId(user.getId());
            dto.setFirstName(user.getFirstName());
            dto.setLastName(user.getLastName());
            dto.setEmail(user.getEmail());
            dto.setMobile(user.getMobile());
            dto.setDistrict(user.getDistrict());
            dto.setIsActive(user.getIsActive());
            return dto;
        }
        return null;
    }

    public List<UserProfileDTO> getAllUsers() {
        return userRepository.findAll().stream().map(user -> {
            UserProfileDTO dto = new UserProfileDTO();
            dto.setId(user.getId());
            dto.setFirstName(user.getFirstName());
            dto.setLastName(user.getLastName());
            dto.setEmail(user.getEmail());
            dto.setMobile(user.getMobile());
            dto.setDistrict(user.getDistrict());
            dto.setIsActive(user.getIsActive());
            return dto;
        }).toList();
    }

    public UserProfileDTO updateUserProfile(UUID userId, UserUpdateRequest request) {
        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            
            if (request.getFirstName() != null) user.setFirstName(request.getFirstName());
            if (request.getLastName() != null) user.setLastName(request.getLastName());
            if (request.getMobile() != null) user.setMobile(request.getMobile());
            if (request.getDistrict() != null) user.setDistrict(request.getDistrict());
            
            user = userRepository.save(user); 
            
            return getUserProfile(user.getId());
        }
        return null;
    }

    public UserDashboardSummaryDTO getDashboardSummary(UUID userId) {
        // Refactored to leverage purely Native Matching using the user's explicit profile district directly
        Optional<User> userOpt = userRepository.findById(userId);
        long totalJobsAvailable = 0;
        
        if (userOpt.isPresent() && userOpt.get().getDistrict() != null) {
            totalJobsAvailable = jobRepository.findByDistrictAndStatus(userOpt.get().getDistrict(), "OPEN").size();
        } else {
            // Failsafe backup measure
            totalJobsAvailable = jobRepository.findByStatus("OPEN").size();
        }
        
        List<Application> userApps = applicationRepository.findByUserId(userId);
        long totalJobsApplied = userApps.size();
        
        long shortlistedJobs = userApps.stream()
            .filter(app -> app.getStatus().equalsIgnoreCase("ACCEPTED") || app.getStatus().equalsIgnoreCase("SHORTLISTED"))
            .count();
            
        long pendingJobs = userApps.stream()
            .filter(app -> app.getStatus().equalsIgnoreCase("PENDING"))
            .count();
            
        return new UserDashboardSummaryDTO(totalJobsAvailable, totalJobsApplied, shortlistedJobs, pendingJobs);
    }
}
