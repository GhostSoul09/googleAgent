package com.example.buttonbinding.controller;

import com.example.buttonbinding.model.Button;
import com.example.buttonbinding.model.User;
import com.example.buttonbinding.service.BindingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class ApiController {

    @Autowired
    private BindingService bindingService;

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return bindingService.getAllUsers();
    }

    @PostMapping("/users")
    public User createUser(@RequestBody User user) {
        return bindingService.createUser(user);
    }

    @GetMapping("/buttons")
    public List<Button> getAllButtons() {
        return bindingService.getAllButtons();
    }

    @PostMapping("/buttons")
    public Button createButton(@RequestBody Button button) {
        return bindingService.createButton(button);
    }

    @PostMapping("/bindings")
    public User bindButtonToUser(@RequestBody Map<String, Long> payload) {
        Long userId = payload.get("userId");
        Long buttonId = payload.get("buttonId");
        return bindingService.bindButtonToUser(userId, buttonId);
    }
    
    @GetMapping("/bindings/{userId}")
    public List<Button> getUserButtons(@PathVariable Long userId) {
        return bindingService.getUserButtons(userId);
    }
}
