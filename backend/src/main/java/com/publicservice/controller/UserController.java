package com.publicservice.controller;

import com.publicservice.model.dto.UserDashboardSummaryDTO;
import com.publicservice.model.dto.UserProfileDTO;
import com.publicservice.model.dto.UserUpdateRequest;
import com.publicservice.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*") 
public class UserController {

    @Autowired
    private UserService userService;

    // --- 0. Get All Users ---
    @GetMapping
    public ResponseEntity<java.util.List<UserProfileDTO>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }
    
    // --- 1. Get User by ID Endpoint ---
    @GetMapping("/{userId}")
    public ResponseEntity<UserProfileDTO> getUserProfile(@PathVariable UUID userId) {
        UserProfileDTO profile = userService.getUserProfile(userId);
        if (profile != null) {
            return ResponseEntity.ok(profile);
        }
        return ResponseEntity.notFound().build(); // Standard 404 response if ID is wrong
    }

    // --- 2. Update User Profile Endpoint ---
    @PutMapping("/{userId}")
    public ResponseEntity<UserProfileDTO> updateUserProfile(
            @PathVariable UUID userId, 
            @RequestBody UserUpdateRequest request) {
            
        UserProfileDTO updatedProfile = userService.updateUserProfile(userId, request);
        if (updatedProfile != null) {
            return ResponseEntity.ok(updatedProfile);
        }
        return ResponseEntity.notFound().build();
    }

    // --- 3. Get Aggregated Dashboard Summary ---
    @GetMapping("/{userId}/dashboard-summary")
    public ResponseEntity<UserDashboardSummaryDTO> getDashboardSummary(@PathVariable UUID userId) {
        // Automatically spins up aggregated data streams without the Frontend needing to make 4 different API calls.
        UserDashboardSummaryDTO summary = userService.getDashboardSummary(userId);
        return ResponseEntity.ok(summary);
    }
}
