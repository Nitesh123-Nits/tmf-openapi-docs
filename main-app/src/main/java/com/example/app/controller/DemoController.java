package com.example.app.controller;

import com.example.lib.service.LibraryService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DemoController {

    private final LibraryService libraryService;

    public DemoController(LibraryService libraryService) {
        this.libraryService = libraryService;
    }

    @GetMapping("/greet")
    public String greet() {
        return libraryService.getMessage();
    }
}
