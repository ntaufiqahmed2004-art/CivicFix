package com.civicfix.service;

import com.civicfix.model.Complaint;
import com.civicfix.repository.ComplaintRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ComplaintService {

    @Autowired
    private ComplaintRepository complaintRepository;

    public Complaint saveComplaint(Complaint complaint) {
        // AI Validation Logic
        String content = (complaint.getTitle() + " " + complaint.getDescription()).toLowerCase();
        if (content.contains("pothole") || content.contains("garbage") || content.contains("sewage")
                || content.contains("water")) {
            complaint.setAiValidated(true);
            complaint.setAiValidationResult("AI CONFIRMED: Valid civic issue detected.");
            // Set default severity based on keywords
            if (content.contains("sewage") || content.contains("water leakage")) {
                complaint.setSeverity(Complaint.Severity.HIGH);
            }
        } else {
            complaint.setAiValidated(false);
            complaint.setAiValidationResult("AI WARNING: No clear civic issue detected. Manual review required.");
        }

        return complaintRepository.save(complaint);
    }

    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }

    public List<Complaint> getComplaintsForAdmin(String department, String location) {
        // Filter by location if provided, else return all for department
        if (location != null && !location.isEmpty()) {
            return complaintRepository.findAll().stream()
                    .filter(c -> (department == null || department.equalsIgnoreCase(c.getDepartment()))
                            && location.equalsIgnoreCase(c.getLocation()))
                    .collect(Collectors.toList());
        }
        return complaintRepository.findAll().stream()
                .filter(c -> department == null || department.equalsIgnoreCase(c.getDepartment()))
                .collect(Collectors.toList());
    }

    public List<Complaint> getComplaintsByReporter(String email) {
        return complaintRepository.findByReporterEmail(email);
    }

    public Complaint getComplaintById(Long id) {
        return complaintRepository.findById(id).orElse(null);
    }

    public List<Complaint> getSortedComplaints(String department, String location) {
        List<Complaint> complaints = getComplaintsForAdmin(department, location);
        return complaints.stream()
                .sorted(Comparator.comparing(this::calculatePriorityScore).reversed())
                .collect(Collectors.toList());
    }

    private double calculatePriorityScore(Complaint c) {
        int severityScore = switch (c.getSeverity()) {
            case HIGH -> 3;
            case MEDIUM -> 2;
            case LOW -> 1;
        };
        // Algorithm: Weighted score of report count and severity
        return (c.getReportCount() * 1.5) + (severityScore * 5.0) + (c.isAiValidated() ? 10.0 : 0.0);
    }

    public Complaint updateStatus(Long id, Complaint.Status status, LocalDate etaDate) {
        Complaint complaint = complaintRepository.findById(id).orElse(null);
        if (complaint != null) {
            complaint.setStatus(status);
            if (etaDate != null) {
                complaint.setEtaDate(etaDate);
            }
            return complaintRepository.save(complaint);
        }
        return null;
    }
}
