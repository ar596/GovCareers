
package com.publicservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import com.publicservice.repository.AdminRepository;
import com.publicservice.model.Admin;

@SpringBootApplication
public class PublicServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(PublicServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner initAdmin(AdminRepository adminRepo) {
        return args -> {
            if (adminRepo.findByEmailOrMobile("admin@gov.com", "admin@gov.com").isEmpty()) {
                Admin admin = new Admin();
                admin.setEmail("admin@gov.com");
                admin.setMobile("ADMIN-SYS-01");
                admin.setPassword("admin123");
                admin.setDepartment("Central Command");
                admin.setRole("SUPER_ADMIN");
                adminRepo.save(admin);
                System.out.println("====== DEFAULT ADMIN CREATED: admin@gov.com / admin123 ======");
            }
        };
    }
}
