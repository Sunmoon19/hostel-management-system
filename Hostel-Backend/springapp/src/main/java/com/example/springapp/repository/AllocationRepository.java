package com.example.springapp.repository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.springapp.model.Allocation;
import com.example.springapp.model.User;

import java.util.List;

@Repository
public interface AllocationRepository extends JpaRepository<Allocation, Long> {
    List<Allocation> findByUser(User user);  // Get allocation by student

    @Query("select a from Allocation a where (:userId is null or a.user.userId = :userId)")
    Page<Allocation> search(
        @Param("userId") Long userId,
        Pageable pageable
    );
}
