package com.publicservice.service;

import com.publicservice.model.Admin;
import com.publicservice.model.Job;
import com.publicservice.model.User;
import com.publicservice.model.dto.JobRequestDTO;
import com.publicservice.model.dto.JobResponseDTO;
import com.publicservice.repository.AdminRepository;
import com.publicservice.repository.JobRepository;
import com.publicservice.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class JobService {

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private UserRepository userRepository;

    // --- 1. Admin creates a new job ---
    public JobResponseDTO createJob(JobRequestDTO request) {
        Optional<Admin> adminOpt = adminRepository.findById(request.getAdminId());
        if (!adminOpt.isPresent()) return null; 

        Job job = new Job();
        job.setAdmin(adminOpt.get());
        job.setTitle(request.getTitle());
        job.setDescription(request.getDescription());
        job.setLocation(request.getLocation());
        job.setDistrict(request.getDistrict());
        job.setUrbanBodyType(request.getUrbanBodyType());
        job.setQualification(request.getQualification());
        job.setSkill(request.getSkill());
        job.setSalaryRange(request.getSalaryRange());
        job.setEmploymentType(request.getEmploymentType());
        job.setStatus("OPEN");

        Job savedJob = jobRepository.save(job);
        return mapToDTO(savedJob);
    }

    // --- 2. Get All published Jobs ---
    public List<JobResponseDTO> getAllJobs() {
        return jobRepository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    // --- 3. View specific job detail ---
    public JobResponseDTO getJobById(UUID jobId) {
        return jobRepository.findById(jobId).map(this::mapToDTO).orElse(null);
    }

    // --- 4. Update existing job parameters ---
    public JobResponseDTO updateJob(UUID jobId, JobRequestDTO request) {
        Optional<Job> jobOpt = jobRepository.findById(jobId);
        if (jobOpt.isPresent()) {
            Job job = jobOpt.get();
            if (request.getTitle() != null) job.setTitle(request.getTitle());
            if (request.getDescription() != null) job.setDescription(request.getDescription());
            if (request.getLocation() != null) job.setLocation(request.getLocation());
            if (request.getDistrict() != null) job.setDistrict(request.getDistrict());
            if (request.getUrbanBodyType() != null) job.setUrbanBodyType(request.getUrbanBodyType());
            if (request.getQualification() != null) job.setQualification(request.getQualification());
            if (request.getSkill() != null) job.setSkill(request.getSkill());
            if (request.getSalaryRange() != null) job.setSalaryRange(request.getSalaryRange());
            if (request.getEmploymentType() != null) job.setEmploymentType(request.getEmploymentType());
            
            Job updatedJob = jobRepository.save(job);
            return mapToDTO(updatedJob);
        }
        return null;
    }

    // --- 5. Delete a job securely ---
    public boolean deleteJob(UUID jobId) {
        if (jobRepository.existsById(jobId)) {
            jobRepository.deleteById(jobId);
            return true;
        }
        return false;
    }

    // --- 6. Advanced Custom Property Filtering ---
    public List<JobResponseDTO> filterJobs(String district, String urbanBodyType, String employmentType, String qualification, String skill) {
        List<Job> matched = jobRepository.filterJobs(district, urbanBodyType, employmentType, qualification, skill);
        return matched.stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    // --- 7. Location-Based Job Matching System ---
    public List<JobResponseDTO> getMatchedJobsForUser(UUID userId) {
        Optional<User> userOpt = userRepository.findById(userId);
        if (!userOpt.isPresent()) return List.of();

        User user = userOpt.get();
        String userDistrict = user.getDistrict();
        
        List<Job> localJobs;
        // Check if user has established their district geometry natively
        if (userDistrict != null && !userDistrict.isEmpty()) {
            localJobs = jobRepository.findByDistrictAndStatus(userDistrict, "OPEN");
        } else {
            // Failsafe: return general queue 
            localJobs = jobRepository.findByStatus("OPEN");
        }
        return localJobs.stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    // --- Internal Converter Map ---
    private JobResponseDTO mapToDTO(Job job) {
        JobResponseDTO dto = new JobResponseDTO();
        dto.setId(job.getId());
        if (job.getAdmin() != null) {
            dto.setAdminId(job.getAdmin().getId());
            dto.setAdminDepartment(job.getAdmin().getDepartment());
        }
        dto.setTitle(job.getTitle());
        dto.setDescription(job.getDescription());
        dto.setLocation(job.getLocation());
        dto.setDistrict(job.getDistrict());
        dto.setUrbanBodyType(job.getUrbanBodyType());
        dto.setQualification(job.getQualification());
        dto.setSkill(job.getSkill());
        dto.setSalaryRange(job.getSalaryRange());
        dto.setEmploymentType(job.getEmploymentType());
        dto.setStatus(job.getStatus());
        return dto;
    }
}
