package com.example.springapp.repository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.springapp.model.Room;

import java.util.List;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {
    List<Room> findByStatus(String status);  // Example: Available / Occupied

    @Query("select r from Room r where (:status is null or r.status = :status) and (:q is null or lower(r.roomNumber) like lower(concat('%', :q, '%')))")
    Page<Room> search(
        @Param("status") String status,
        @Param("q") String query,
        Pageable pageable
    );
}
