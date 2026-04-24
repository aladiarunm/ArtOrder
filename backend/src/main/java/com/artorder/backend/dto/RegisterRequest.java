package com.artorder.backend.dto;

import com.artorder.backend.model.User;
import lombok.Data;

@Data
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
    private User.Role role;   // CUSTOMER or ARTIST
    private String bio;       // optional, for artists
}