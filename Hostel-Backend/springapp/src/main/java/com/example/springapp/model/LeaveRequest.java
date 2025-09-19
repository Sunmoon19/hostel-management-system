package com.example.springapp.model;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "leave_requests")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LeaveRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long leaveId;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user; // student

    private LocalDate fromDate;

    private LocalDate toDate;

    private String reason;

    private String status; // Pending / Approved / Rejected
}
