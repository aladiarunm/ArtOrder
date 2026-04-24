package com.artorder.backend.service;

import com.artorder.backend.dto.OrderRequest;
import com.artorder.backend.model.Order;
import com.artorder.backend.model.User;
import com.artorder.backend.repository.OrderRepository;
import com.artorder.backend.repository.UserRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepo;
    private final UserRepository  userRepo;

    public OrderService(OrderRepository orderRepo, UserRepository userRepo) {
        this.orderRepo = orderRepo;
        this.userRepo  = userRepo;
    }

    public Order placeOrder(OrderRequest req, Long customerId) {
        User customer = userRepo.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        User artist = userRepo.findById(req.getArtistId())
                .orElseThrow(() -> new RuntimeException("Artist not found"));

        Order order = new Order();
        order.setCustomer(customer);
        order.setArtist(artist);
        order.setAddress(req.getAddress());
        order.setDriveLink(req.getDriveLink());
        order.setNote(req.getNote());
        return orderRepo.save(order);
    }

    public List<Order> getMyOrders(Long customerId) {
        User customer = userRepo.findById(customerId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return orderRepo.findByCustomer(customer);
    }

    public List<Order> getAssignedOrders(Long artistId) {
        User artist = userRepo.findById(artistId)
                .orElseThrow(() -> new RuntimeException("Artist not found"));
        return orderRepo.findByArtist(artist);
    }

    public Order updateStatus(Long orderId, String status, Long artistId) {
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        if (!order.getArtist().getId().equals(artistId))
            throw new RuntimeException("Not authorized to update this order");
        order.setStatus(Order.Status.valueOf(status.toUpperCase()));
        return orderRepo.save(order);
    }

    public boolean cancelOrder(Long orderId, Long customerId) {
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        if (!order.getCustomer().getId().equals(customerId))
            throw new RuntimeException("Not authorized");
        if (order.getStatus() != Order.Status.PENDING)
            throw new RuntimeException("Only PENDING orders can be cancelled");
        order.setStatus(Order.Status.CANCELLED);
        orderRepo.save(order);
        return true;
    }

    public List<Order> getAllOrders() { return orderRepo.findAll(); }

    public Order reassignArtist(Long orderId, Long artistId) {
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        User artist = userRepo.findById(artistId)
                .orElseThrow(() -> new RuntimeException("Artist not found"));
        order.setArtist(artist);
        return orderRepo.save(order);
    }
}