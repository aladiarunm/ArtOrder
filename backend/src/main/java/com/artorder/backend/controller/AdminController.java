package com.artorder.backend.controller;

import com.artorder.backend.model.User;
import com.artorder.backend.repository.UserRepository;
import com.artorder.backend.service.OrderService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final OrderService   orderService;
    private final UserRepository userRepo;

    public AdminController(OrderService orderService, UserRepository userRepo) {
        this.orderService = orderService;
        this.userRepo     = userRepo;
    }

    @GetMapping("/orders")
    public ResponseEntity<?> allOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    @GetMapping("/users")
    public ResponseEntity<?> allUsers() {
        return ResponseEntity.ok(userRepo.findAll());
    }

    @PutMapping("/orders/{id}/assign")
    public ResponseEntity<?> reassign(@PathVariable Long id,
                                      @RequestBody Map<String, Long> body) {
        try {
            return ResponseEntity.ok(orderService.reassignArtist(id, body.get("artistId")));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/users/{id}/available")
    public ResponseEntity<?> toggleAvailability(@PathVariable Long id) {
        User user = userRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setIsAvailable(!user.getIsAvailable());
        userRepo.save(user);
        return ResponseEntity.ok(Map.of("isAvailable", user.getIsAvailable()));
    }
}
