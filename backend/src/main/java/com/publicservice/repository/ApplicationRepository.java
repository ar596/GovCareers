package com.publicservice.repository;

import com.publicservice.model.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, UUID> {

    // Allows a Job Seeker to see a list of ALL applications they submitted
    List<Application> findByUserId(UUID userId);

    // Allows an Admin to pull the list of ALL applications submitted for a single Job
    List<Application> findByJobId(UUID jobId);

    // Allows sorting applications on an admin dashboard (e.g., looking at 'PENDING' applications for Job ID 123)
    List<Application> findByJobIdAndStatus(UUID jobId, String status);

    // Useful verification query to ensure a user never submits a duplicate application to the same job
    Optional<Application> findByUserIdAndJobId(UUID userId, UUID jobId);
}
