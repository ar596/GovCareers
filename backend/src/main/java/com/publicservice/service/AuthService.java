package com.publicservice.service;

import com.publicservice.model.Admin;
import com.publicservice.model.User;
import com.publicservice.model.dto.AuthResponse;
import com.publicservice.model.dto.LoginRequest;
import com.publicservice.model.dto.RegisterRequest;
import com.publicservice.repository.AdminRepository;
import com.publicservice.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AdminRepository adminRepository;

    // --- User Registration Logic ---
    public AuthResponse registerUser(RegisterRequest request) {
        
        // 1. Basic Validation
        if (userRepository.existsByEmail(request.getEmail())) {
            return new AuthResponse(false, "Email is already registered.", null, null, null);
        }
        
        // 2. Map DTO to User Entity
        User newUser = new User();
        newUser.setFirstName(request.getFirstName());
        newUser.setLastName(request.getLastName());
        newUser.setEmail(request.getEmail());
        newUser.setMobile(request.getMobile());
        
        // IMPORTANT: For simplicity/beginner setup, we are matching plain text passwords.
        // In full production, this field should be encoded first using BCryptPasswordEncoder!
        newUser.setPassword(request.getPassword());
        
        // 3. Save to database
        User savedUser = userRepository.save(newUser);
        
        return new AuthResponse(true, "Registration successful!", savedUser.getId(), "USER", savedUser.getEmail());
    }

    // --- User Login Logic ---
    public AuthResponse loginUser(LoginRequest request) {
        // Find using custom repository method allowing either Email or Mobile search
        String identifier = request.getIdentifier();
        Optional<User> userOpt = userRepository.findByEmailOrMobile(identifier, identifier);
        
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            // Validate password natively
            if (user.getPassword().equals(request.getPassword())) {
                return new AuthResponse(true, "Login successful!", user.getId(), "USER", user.getEmail());
            } else {
                return new AuthResponse(false, "Invalid password.", null, null, null);
            }
        }
        return new AuthResponse(false, "User not found with this email/mobile.", null, null, null);
    }

    // --- Admin Login Logic ---
    public AuthResponse loginAdmin(LoginRequest request) {
        String identifier = request.getIdentifier();
        Optional<Admin> adminOpt = adminRepository.findByEmailOrMobile(identifier, identifier);
        
        if (adminOpt.isPresent()) {
            Admin admin = adminOpt.get();
            if (admin.getPassword().equals(request.getPassword())) {
                return new AuthResponse(true, "Admin login successful!", admin.getId(), admin.getRole(), admin.getEmail());
            } else {
                return new AuthResponse(false, "Invalid password.", null, null, null);
            }
        }
        return new AuthResponse(false, "Admin not found.", null, null, null);
    }
}
