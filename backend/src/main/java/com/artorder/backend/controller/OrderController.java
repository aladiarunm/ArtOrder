package com.artorder.backend.controller;

import com.artorder.backend.dto.OrderRequest;
import com.artorder.backend.model.Order;
import com.artorder.backend.service.OrderService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService service;

    public OrderController(OrderService service) { this.service = service; }

    // Customer places order
    @PostMapping
    public ResponseEntity<?> placeOrder(@RequestBody OrderRequest req,
                                        Authentication auth) {
        try {
            Long customerId = (Long) auth.getCredentials();
            return ResponseEntity.status(201).body(service.placeOrder(req, customerId));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Customer views own orders
    @GetMapping("/my")
    public ResponseEntity<?> myOrders(Authentication auth) {
        Long customerId = (Long) auth.getCredentials();
        return ResponseEntity.ok(service.getMyOrders(customerId));
    }

    // Artist views assigned orders
    @GetMapping("/assigned")
    public ResponseEntity<?> assignedOrders(Authentication auth) {
        Long artistId = (Long) auth.getCredentials();
        return ResponseEntity.ok(service.getAssignedOrders(artistId));
    }

    // Artist updates status
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id,
                                          @RequestBody Map<String, String> body,
                                          Authentication auth) {
        try {
            Long artistId = (Long) auth.getCredentials();
            return ResponseEntity.ok(service.updateStatus(id, body.get("status"), artistId));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Customer cancels order
    @DeleteMapping("/{id}")
    public ResponseEntity<?> cancelOrder(@PathVariable Long id, Authentication auth) {
        try {
            Long customerId = (Long) auth.getCredentials();
            service.cancelOrder(id, customerId);
            return ResponseEntity.ok(Map.of("message", "Order cancelled"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}