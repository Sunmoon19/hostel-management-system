package com.example.springapp.service;
import org.springframework.stereotype.Service;

import com.example.springapp.model.Allocation;
import com.example.springapp.model.User;
import com.example.springapp.repository.AllocationRepository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Optional;

@Service
public class AllocationService {

    private final AllocationRepository allocationRepository;

    public AllocationService(AllocationRepository allocationRepository) {
        this.allocationRepository = allocationRepository;
    }

    public Allocation saveAllocation(Allocation allocation) {
        return allocationRepository.save(allocation);
    }

    public List<Allocation> getAllAllocations() {
        return allocationRepository.findAll();
    }

    public Optional<Allocation> getAllocationById(Long id) {
        return allocationRepository.findById(id);
    }

    public List<Allocation> getAllocationsByUser(User user) {
        return allocationRepository.findByUser(user);
    }

    public void deleteAllocation(Long id) {
        allocationRepository.deleteById(id);
    }

    public Page<Allocation> searchAllocations(Long userId, Pageable pageable) {
        return allocationRepository.search(userId, pageable);
    }
}
