package com.publicservice.controller;

import com.publicservice.model.dto.AdminDashboardSummaryDTO;
import com.publicservice.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*") 
public class AdminController {

    @Autowired
    private AdminService adminService;

    // 1. Fetch entire Administrator aggregate logic
    @GetMapping("/dashboard-summary")
    public ResponseEntity<AdminDashboardSummaryDTO> getDashboardSummary() {
        return ResponseEntity.ok(adminService.getDashboardSummary());
    }
}
