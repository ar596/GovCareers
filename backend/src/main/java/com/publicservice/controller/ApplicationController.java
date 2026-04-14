package com.publicservice.controller;

import com.publicservice.model.dto.ApplicationRequestDTO;
import com.publicservice.model.dto.ApplicationResponseDTO;
import com.publicservice.model.dto.ApplicationStatusUpdateRequest;
import com.publicservice.service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "*") 
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    // 1. Core feature: User hitting Submit
    @PostMapping
    public ResponseEntity<?> submitApplication(@RequestBody ApplicationRequestDTO request) {
        try {
            ApplicationResponseDTO response = applicationService.submitApplication(request);
            if (response != null) {
                return ResponseEntity.ok(response);
            }
            return ResponseEntity.badRequest().body("Invalid Job or User structure.");
        } catch (IllegalStateException e) {
            // Allows the Frontend to render a beautiful HTML popup ("You already applied!") 
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // 2. Fetch specific User data natively
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<ApplicationResponseDTO>> getUserApplications(@PathVariable UUID userId) {
        return ResponseEntity.ok(applicationService.getUserApplications(userId));
    }

    // 3. Global Admin Dashboard Table
    @GetMapping
    public ResponseEntity<List<ApplicationResponseDTO>> getAllApplications() {
        return ResponseEntity.ok(applicationService.getAllApplications());
    }

    // 4. Admin specific metric tracker per job
    @GetMapping("/job/{jobId}")
    public ResponseEntity<List<ApplicationResponseDTO>> getApplicationsByJob(@PathVariable UUID jobId) {
        return ResponseEntity.ok(applicationService.getApplicationsByJob(jobId));
    }

    // 5. Status modification system mapped logically via PUT
    @PutMapping("/{applicationId}/status")
    public ResponseEntity<ApplicationResponseDTO> updateApplicationStatus(
            @PathVariable UUID applicationId, 
            @RequestBody ApplicationStatusUpdateRequest request) {
            
        ApplicationResponseDTO updatedApp = applicationService.updateApplicationStatus(applicationId, request);
        return updatedApp != null ? ResponseEntity.ok(updatedApp) : ResponseEntity.notFound().build();
    }
}
