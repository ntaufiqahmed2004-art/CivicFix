package com.civicfix.repository;

import com.civicfix.model.Update;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface UpdateRepository extends JpaRepository<Update, Long> {
    List<Update> findByComplaintId(Long complaintId);
}
