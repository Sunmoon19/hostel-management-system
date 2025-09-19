package com.example.springapp.repository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.springapp.model.Complaint;
import com.example.springapp.model.User;

import java.util.List;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, Long> {
    List<Complaint> findByUser(User user);
    List<Complaint> findByStatus(String status); // Open / In-progress / Resolved

    @Query("select c from Complaint c where (:status is null or c.status = :status) and (:userId is null or c.user.userId = :userId)")
    Page<Complaint> search(
        @Param("status") String status,
        @Param("userId") Long userId,
        Pageable pageable
    );
}
