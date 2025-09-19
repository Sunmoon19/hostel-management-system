package com.example.springapp.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.springapp.model.Payment;
import com.example.springapp.model.User;
import java.util.List;


@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {
    List<Payment> findByUser(User user);
    List<Payment> findByStatus(String status); // Pending / Paid / Failed

    @Query("select p from Payment p where (:status is null or p.status = :status) and (:userId is null or p.user.userId = :userId)")
    Page<Payment> search(
        @Param("status") String status,
        @Param("userId") Long userId,
        Pageable pageable
    );
}
