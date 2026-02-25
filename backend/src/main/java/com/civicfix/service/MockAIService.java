package com.civicfix.service;

import org.springframework.stereotype.Service;
import java.util.Random;
import java.util.concurrent.CompletableFuture;

@Service
public class MockAIService {

    public CompletableFuture<Boolean> validateImage(String imageUrl) {
        return CompletableFuture.supplyAsync(() -> {
            try {
                // Simulate 2 second delay
                Thread.sleep(2000);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
            // 80% chance of success for demo
            return new Random().nextDouble() < 0.8;
        });
    }
}
