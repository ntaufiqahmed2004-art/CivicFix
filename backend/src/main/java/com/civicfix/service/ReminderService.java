package com.civicfix.service;

import com.civicfix.model.Complaint;
import com.civicfix.repository.ComplaintRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class ReminderService {

    @Autowired
    private ComplaintRepository complaintRepository;

    // Run every day at midnight (0 0 0 * * *)
    // For demo purposes, we can run it every 10 minutes or use a simulated trigger
    @Scheduled(cron = "0 0 0 * * *")
    public void checkStagnantComplaints() {
        List<Complaint> complaints = complaintRepository.findAll();
        LocalDateTime twoWeeksAgo = LocalDateTime.now().minusWeeks(2);
        LocalDate today = LocalDate.now();

        for (Complaint complaint : complaints) {
            // Check if stagnant for 2 weeks
            if (complaint.getStatus() != Complaint.Status.RESOLVED && 
                complaint.getCreatedAt().isBefore(twoWeeksAgo)) {
                sendSimulationEmail(complaint.getReporterEmail(), "Stagnant Issue Reminder", 
                        "Your issue " + complaint.getTitle() + " has been stagnant for 2 weeks.");
            }

            // Check if ETA is approaching (within 2 days)
            if (complaint.getEtaDate() != null && 
                complaint.getEtaDate().isBefore(today.plusDays(2)) && 
                complaint.getStatus() != Complaint.Status.RESOLVED) {
                sendSimulationEmail(complaint.getReporterEmail(), "ETA Approaching", 
                        "The resolution for your issue " + complaint.getTitle() + " is expected by " + complaint.getEtaDate());
            }
        }
    }

    private void sendSimulationEmail(String to, String subject, String body) {
        System.out.println("[SIMULATED EMAIL] To: " + to);
        System.out.println("[SIMULATED EMAIL] Subject: " + subject);
        System.out.println("[SIMULATED EMAIL] Body: " + body);
        System.out.println("--------------------------------------------------");
    }
}
