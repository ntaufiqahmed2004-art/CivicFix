package com.civicfix.controller;

import com.civicfix.model.Complaint;
import com.civicfix.service.ComplaintService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/complaints")
@CrossOrigin(origins = "*")
public class ComplaintController {

    @Autowired
    private ComplaintService complaintService;

    @PostMapping("/report")
    public ResponseEntity<Complaint> reportComplaint(@RequestBody Complaint complaint) {
        // Mock AI validation logic could be triggered here or in service
        return ResponseEntity.ok(complaintService.saveComplaint(complaint));
    }

    @GetMapping("/all")
    public ResponseEntity<List<Complaint>> getAllComplaints(
            @RequestParam(required = false) boolean sorted,
            @RequestParam(required = false) String department,
            @RequestParam(required = false) String location) {
        if (sorted) {
            return ResponseEntity.ok(complaintService.getSortedComplaints(department, location));
        }
        return ResponseEntity.ok(complaintService.getComplaintsForAdmin(department, location));
    }

    @GetMapping("/my")
    public ResponseEntity<List<Complaint>> getMyComplaints(@RequestParam String email) {
        return ResponseEntity.ok(complaintService.getComplaintsByReporter(email));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Complaint> updateStatus(
            @PathVariable Long id,
            @RequestBody Map<String, Object> payload) {

        String statusStr = (String) payload.get("status");
        String etaStr = (String) payload.get("etaDate");

        Complaint.Status status = Complaint.Status.valueOf(statusStr);
        LocalDate etaDate = etaStr != null ? LocalDate.parse(etaStr) : null;

        return ResponseEntity.ok(complaintService.updateStatus(id, status, etaDate));
    }
}
