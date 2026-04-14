package com.publicservice.repository;

import com.publicservice.model.Job;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface JobRepository extends JpaRepository<Job, UUID> {

    List<Job> findByAdminId(UUID adminId);

    List<Job> findByStatus(String status);
    
    // Simplifies matching logic to isolate location parameters specifically
    List<Job> findByDistrictAndStatus(String district, String status);

    List<Job> findByEmploymentType(String employmentType);
    
    List<Job> findByTitleContainingIgnoreCase(String keyword);
    
    // Beginner-friendly raw SQL Query mapping optional filter parameters over Spring JPA
    @Query("SELECT j FROM Job j WHERE " +
           "(:district IS NULL OR j.district = :district) AND " +
           "(:urbanBodyType IS NULL OR j.urbanBodyType = :urbanBodyType) AND " +
           "(:employmentType IS NULL OR j.employmentType = :employmentType) AND " +
           "(:qualification IS NULL OR j.qualification = :qualification) AND " +
           "(:skill IS NULL OR LOWER(j.skill) LIKE LOWER(CONCAT('%',:skill,'%')))")
    List<Job> filterJobs(@Param("district") String district, 
                         @Param("urbanBodyType") String urbanBodyType, 
                         @Param("employmentType") String employmentType, 
                         @Param("qualification") String qualification, 
                         @Param("skill") String skill);
}
