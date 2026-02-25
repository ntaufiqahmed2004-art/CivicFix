package com.civicfix.controller;

import com.civicfix.model.Update;
import com.civicfix.model.Complaint;
import com.civicfix.repository.UpdateRepository;
import com.civicfix.repository.ComplaintRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/updates")
@CrossOrigin(origins = "*")
public class UpdateController {

    @Autowired
    private UpdateRepository updateRepository;

    @Autowired
    private ComplaintRepository complaintRepository;

    @PostMapping("/{complaintId}")
    public ResponseEntity<Update> addUpdate(@PathVariable Long complaintId, @RequestBody String text) {
        Complaint complaint = complaintRepository.findById(complaintId).orElseThrow();
        Update update = new Update();
        update.setComplaint(complaint);
        update.setUpdateText(text);
        update.setCreatedAt(LocalDateTime.now());
        return ResponseEntity.ok(updateRepository.save(update));
    }

    @GetMapping("/{complaintId}")
    public ResponseEntity<List<Update>> getUpdates(@PathVariable Long complaintId) {
        return ResponseEntity.ok(updateRepository.findByComplaintId(complaintId));
    }
}
