package com.example.springapp.controller;
import org.springframework.web.bind.annotation.*;

import com.example.springapp.model.Allocation;
import com.example.springapp.model.User;
import com.example.springapp.service.AllocationService;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/allocations")
@CrossOrigin("*")
public class AllocationController {

    private final AllocationService allocationService;
    public AllocationController(AllocationService allocationService) {
        this.allocationService = allocationService;
    }

    @PostMapping
    public Allocation createAllocation(@RequestBody Allocation allocation) {
        return allocationService.saveAllocation(allocation);
    }

    @GetMapping
    public List<Allocation> getAllAllocations() {
        return allocationService.getAllAllocations();
    }

    @GetMapping("/page")
    public Page<Allocation> getAllocationsPage(
            @RequestParam(required = false) Long userId,
            @PageableDefault(size = 10) Pageable pageable
    ) {
        return allocationService.searchAllocations(userId, pageable);
    }

    @GetMapping("/{id}")
    public Optional<Allocation> getAllocationById(@PathVariable Long id) {
        return allocationService.getAllocationById(id);
    }

    @GetMapping("/user/{userId}")
    public List<Allocation> getAllocationsByUser(@PathVariable Long userId) {
        User user = new User();
        user.setUserId(userId);
        return allocationService.getAllocationsByUser(user);
    }

    @DeleteMapping("/{id}")
    public String deleteAllocation(@PathVariable Long id) {
        allocationService.deleteAllocation(id);
        return "Allocation deleted successfully!";
    }
}
