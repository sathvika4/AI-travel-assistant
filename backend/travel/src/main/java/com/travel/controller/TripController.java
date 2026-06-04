package com.travel.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TripController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello from Travel Backend!";
    }
}
