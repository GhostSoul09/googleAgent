package com.example.buttonbinding.service;

import com.example.buttonbinding.model.Button;
import com.example.buttonbinding.model.User;
import com.example.buttonbinding.repository.ButtonRepository;
import com.example.buttonbinding.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class BindingService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ButtonRepository buttonRepository;

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User createUser(User user) {
        return userRepository.save(user);
    }

    public List<Button> getAllButtons() {
        return buttonRepository.findAll();
    }

    public Button createButton(Button button) {
        return buttonRepository.save(button);
    }

    @Transactional
    public User bindButtonToUser(Long userId, Long buttonId) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        Button button = buttonRepository.findById(buttonId).orElseThrow(() -> new RuntimeException("Button not found"));
        
        user.getButtons().add(button);
        return userRepository.save(user);
    }
    
    public List<Button> getUserButtons(Long userId) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        return user.getButtons();
    }
}
