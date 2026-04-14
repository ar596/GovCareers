package com.publicservice.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import jakarta.annotation.PostConstruct;

@Service
public class SupabaseService {

    @Value("${SUPABASE_URL:}")
    private String supabaseUrl;

    @Value("${SUPABASE_ANON_KEY:}")
    private String supabaseAnonKey;

    @PostConstruct
    public void init() {
        if (supabaseUrl.isEmpty() || supabaseAnonKey.isEmpty()) {
            System.out.println("WARN: Supabase credentials are not fully configured in environment variables.");
        } else {
            System.out.println("Supabase Service initialized with URL: " + supabaseUrl);
        }
    }

    public String getSupabaseUrl() {
        return supabaseUrl;
    }

    public String getSupabaseAnonKey() {
        return supabaseAnonKey;
    }
}
