package com.example.springapp.service;

import org.springframework.stereotype.Service;

import com.example.springapp.model.Complaint;
import com.example.springapp.model.User;
import com.example.springapp.repository.ComplaintRepository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Optional;

@Service
public class ComplaintService {

    private final ComplaintRepository complaintRepository;

    public ComplaintService(ComplaintRepository complaintRepository) {
        this.complaintRepository = complaintRepository;
    }

    public Complaint saveComplaint(Complaint complaint) {
        return complaintRepository.save(complaint);
    }

    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }

    public Optional<Complaint> getComplaintById(Long id) {
        return complaintRepository.findById(id);
    }

    public List<Complaint> getComplaintsByUser(User user) {
        return complaintRepository.findByUser(user);
    }

    public List<Complaint> getComplaintsByStatus(String status) {
        return complaintRepository.findByStatus(status);
    }

    public void deleteComplaint(Long id) {
        complaintRepository.deleteById(id);
    }

    public Page<Complaint> searchComplaints(String status, Long userId, Pageable pageable) {
        return complaintRepository.search(status, userId, pageable);
    }
}
