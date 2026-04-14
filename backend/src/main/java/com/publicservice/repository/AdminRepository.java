package com.publicservice.repository;

import com.publicservice.model.Admin;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface AdminRepository extends JpaRepository<Admin, UUID> {

    Optional<Admin> findByEmail(String email);

    // Dynamic search for Auth login to match exact Email or Mobile values
    Optional<Admin> findByEmailOrMobile(String email, String mobile);

    boolean existsByEmail(String email);
}
