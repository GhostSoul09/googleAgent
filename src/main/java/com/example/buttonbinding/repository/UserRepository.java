package com.example.buttonbinding.repository;

import com.example.buttonbinding.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {
}
