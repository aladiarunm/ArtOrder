package com.artorder.backend.repository;

import com.artorder.backend.model.Order;
import com.artorder.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByCustomer(User customer);
    List<Order> findByArtist(User artist);
}