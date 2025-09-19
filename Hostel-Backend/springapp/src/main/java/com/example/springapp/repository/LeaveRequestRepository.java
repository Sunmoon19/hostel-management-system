package com.example.springapp.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.springapp.model.LeaveRequest;
import com.example.springapp.model.User;

import java.util.List;

@Repository
public interface LeaveRequestRepository extends JpaRepository<LeaveRequest, Long> {
    List<LeaveRequest> findByUser(User user);
    List<LeaveRequest> findByStatus(String status); // Pending / Approved / Rejected

    @Query("select l from LeaveRequest l where (:status is null or l.status = :status) and (:userId is null or l.user.userId = :userId)")
    Page<LeaveRequest> search(
        @Param("status") String status,
        @Param("userId") Long userId,
        Pageable pageable
    );
}
