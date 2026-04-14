package com.publicservice.repository;

import com.publicservice.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.UUID;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, UUID> {

    // Pull ALL notifications for a User, sorting by newest first (Perfect for rendering a drop-down menu)
    List<Notification> findByUserIdOrderByCreatedAtDesc(UUID userId);

    // Grab a pure count or list of unread alerts for a specific User (Notification bells)
    List<Notification> findByUserIdAndIsReadFalse(UUID userId);

    // Pull ALL notifications for an Admin, sorting by newest first
    List<Notification> findByAdminIdOrderByCreatedAtDesc(UUID adminId);

    // Grab a pure count or list of unread alerts for a specific Admin (e.g., heavily active job posts)
    List<Notification> findByAdminIdAndIsReadFalse(UUID adminId);
}
