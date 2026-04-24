package com.artorder.backend.controller;

import com.artorder.backend.service.ArtistService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/artists")
public class ArtistController {

    private final ArtistService service;

    public ArtistController(ArtistService service) { this.service = service; }

    @GetMapping
    public Object getArtists(@RequestParam(defaultValue = "false") boolean all) {
        return all ? service.getAllArtists() : service.getAvailableArtists();
    }
}