package com.example.buttonbinding.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "buttons")
public class Button {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String label;
    private String actionIdentifier;
}
