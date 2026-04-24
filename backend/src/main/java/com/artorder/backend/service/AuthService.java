package com.artorder.backend.service;

import com.artorder.backend.dto.*;
import com.artorder.backend.model.User;
import com.artorder.backend.repository.UserRepository;
import com.artorder.backend.security.JwtUtil;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository repo;
    private final PasswordEncoder encoder;
    private final JwtUtil jwtUtil;

    public AuthService(UserRepository repo, PasswordEncoder encoder, JwtUtil jwtUtil) {
        this.repo    = repo;
        this.encoder = encoder;
        this.jwtUtil = jwtUtil;
    }

    public String register(RegisterRequest req) {
        if (repo.existsByEmail(req.getEmail()))
            throw new RuntimeException("Email already registered");

        User user = new User();
        user.setName(req.getName());
        user.setEmail(req.getEmail());
        user.setPasswordHash(encoder.encode(req.getPassword()));
        user.setRole(req.getRole());
        user.setBio(req.getBio());
        repo.save(user);
        return "Registered successfully";
    }

    public LoginResponse login(LoginRequest req) {
        User user = repo.findByEmail(req.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!encoder.matches(req.getPassword(), user.getPasswordHash()))
            throw new RuntimeException("Invalid email or password");

        String token = jwtUtil.generateToken(
                user.getEmail(), user.getRole().name(), user.getId());

        return new LoginResponse(token, user.getRole().name(), user.getName(), user.getId());
    }
}