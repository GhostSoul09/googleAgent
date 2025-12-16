package com.example.buttonbinding.repository;

import com.example.buttonbinding.model.Button;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ButtonRepository extends JpaRepository<Button, Long> {
}
