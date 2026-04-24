package com.artorder.backend.service;

import com.artorder.backend.model.User;
import com.artorder.backend.repository.UserRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ArtistService {

    private final UserRepository repo;

    public ArtistService(UserRepository repo) { this.repo = repo; }

    public List<User> getAvailableArtists() {
        return repo.findByRoleAndIsAvailable(User.Role.ARTIST, true);
    }

    public List<User> getAllArtists() {
        return repo.findByRole(User.Role.ARTIST);
    }
}