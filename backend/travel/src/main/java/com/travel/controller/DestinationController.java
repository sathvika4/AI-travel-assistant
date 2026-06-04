package com.travel.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.travel.model.Destination;
import com.travel.service.DestinationService;

@RestController
@CrossOrigin(origins = "http://localhost:5173") // Vite dev server
public class DestinationController {

    private final DestinationService destinationService;

    public DestinationController(DestinationService destinationService) {
        this.destinationService = destinationService;
    }

    @GetMapping("/api/destinations")
    public List<Destination> getDestinations() {
        return destinationService.getAllDestinations();
    }
}
