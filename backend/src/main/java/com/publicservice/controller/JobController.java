package com.publicservice.controller;

import com.publicservice.model.dto.JobRequestDTO;
import com.publicservice.model.dto.JobResponseDTO;
import com.publicservice.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "*") 
public class JobController {

    @Autowired
    private JobService jobService;

    @PostMapping
    public ResponseEntity<JobResponseDTO> createJob(@RequestBody JobRequestDTO request) {
        JobResponseDTO response = jobService.createJob(request);
        if (response != null) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().build();
    }

    @GetMapping
    public ResponseEntity<List<JobResponseDTO>> getAllJobs() {
        return ResponseEntity.ok(jobService.getAllJobs());
    }

    @GetMapping("/{jobId}")
    public ResponseEntity<JobResponseDTO> getJobById(@PathVariable UUID jobId) {
        JobResponseDTO response = jobService.getJobById(jobId);
        return response != null ? ResponseEntity.ok(response) : ResponseEntity.notFound().build();
    }

    @PutMapping("/{jobId}")
    public ResponseEntity<JobResponseDTO> updateJob(@PathVariable UUID jobId, @RequestBody JobRequestDTO request) {
        JobResponseDTO response = jobService.updateJob(jobId, request);
        return response != null ? ResponseEntity.ok(response) : ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{jobId}")
    public ResponseEntity<Void> deleteJob(@PathVariable UUID jobId) {
        boolean deleted = jobService.deleteJob(jobId);
        return deleted ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    // Advanced List Filtering Mapping
    // Accessible via: /api/jobs/filter?district=NY&skill=Java
    @GetMapping("/filter")
    public ResponseEntity<List<JobResponseDTO>> filterJobs(
            @RequestParam(required = false) String district,
            @RequestParam(required = false) String urbanBodyType,
            @RequestParam(required = false) String employmentType,
            @RequestParam(required = false) String qualification,
            @RequestParam(required = false) String skill) {
            
        List<JobResponseDTO> response = jobService.filterJobs(district, urbanBodyType, employmentType, qualification, skill);
        return ResponseEntity.ok(response);
    }

    // Dynamic Matching Route Based Directly on User Constraints
    @GetMapping("/matched/{userId}")
    public ResponseEntity<List<JobResponseDTO>> getMatchedJobs(@PathVariable UUID userId) {
        List<JobResponseDTO> response = jobService.getMatchedJobsForUser(userId);
        return ResponseEntity.ok(response);
    }
}
