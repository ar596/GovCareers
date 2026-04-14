package com.publicservice.repository;

import com.publicservice.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserRepository extends JpaRepository<User, UUID> {
    
    Optional<User> findByEmail(String email);

    // Dynamic search for Auth login to match exact Email or Mobile values
    Optional<User> findByEmailOrMobile(String email, String mobile);

    boolean existsByEmail(String email);
}
