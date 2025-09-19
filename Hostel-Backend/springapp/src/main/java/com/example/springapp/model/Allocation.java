package com.example.springapp.model;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "allocations")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Allocation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long allocationId;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;  // student

    @ManyToOne
    @JoinColumn(name = "room_id")
    private Room room;

    private LocalDate allocationDate;

    private LocalDate releaseDate;
}
