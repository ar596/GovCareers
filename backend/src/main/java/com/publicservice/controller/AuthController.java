package com.publicservice.controller;

import com.publicservice.model.dto.AuthResponse;
import com.publicservice.model.dto.LoginRequest;
import com.publicservice.model.dto.RegisterRequest;
import com.publicservice.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
// Ensures your frontend on different ports (like Live Server) can make API calls here
@CrossOrigin(origins = "*") 
public class AuthController {

    @Autowired
    private AuthService authService;

    // 1. Citizen Registration Route
    @PostMapping("/register")
    public ResponseEntity<AuthResponse> registerUser(@RequestBody RegisterRequest request) {
        AuthResponse response = authService.registerUser(request);
        if (response.isSuccess()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    // 2. Standard User (Citizen) Login Route
    @PostMapping("/login/user")
    public ResponseEntity<AuthResponse> loginUser(@RequestBody LoginRequest request) {
        AuthResponse response = authService.loginUser(request);
        if (response.isSuccess()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.status(401).body(response); // 401 Unauthorized Code
    }

    // 3. Admin Control Login Route
    @PostMapping("/login/admin")
    public ResponseEntity<AuthResponse> loginAdmin(@RequestBody LoginRequest request) {
        AuthResponse response = authService.loginAdmin(request);
        if (response.isSuccess()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.status(401).body(response); 
    }
}
