package com.example.lib.service;

import org.springframework.stereotype.Service;

@Service
public class LibraryService {
    public String getMessage() {
        return "Hello from the Shared Library Module!";
    }
}
