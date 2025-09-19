package com.example.springapp.model;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long userId;

    private String name;

    @Column(unique = true, nullable = false)
    private String email;

    private String password;

    private String role; // Admin / Warden / Student

    private String contactNumber;

    private String address;

    public void setUserId(Long userId) {
        throw new UnsupportedOperationException("Not supported yet.");
    }
}
