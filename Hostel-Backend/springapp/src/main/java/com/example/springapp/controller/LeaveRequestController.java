package com.example.springapp.controller;

import org.springframework.web.bind.annotation.*;

import com.example.springapp.model.LeaveRequest;
import com.example.springapp.model.User;
import com.example.springapp.service.LeaveRequestService;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/leave-requests")
@CrossOrigin("*")
public class LeaveRequestController {

    private final LeaveRequestService leaveRequestService;
    public LeaveRequestController(LeaveRequestService leaveRequestService) {
        this.leaveRequestService = leaveRequestService;
    }

    @PostMapping
    public LeaveRequest createLeaveRequest(@RequestBody LeaveRequest leaveRequest) {
        return leaveRequestService.saveLeaveRequest(leaveRequest);
    }

    @GetMapping
    public List<LeaveRequest> getAllLeaveRequests() {
        return leaveRequestService.getAllLeaveRequests();
    }

    @GetMapping("/page")
    public Page<LeaveRequest> getLeaveRequestsPage(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) Long userId,
            @PageableDefault(size = 10) Pageable pageable
    ) {
        return leaveRequestService.searchLeaveRequests(status, userId, pageable);
    }

    @GetMapping("/{id}")
    public Optional<LeaveRequest> getLeaveRequestById(@PathVariable Long id) {
        return leaveRequestService.getLeaveRequestById(id);
    }

    @GetMapping("/user/{userId}")
    public List<LeaveRequest> getLeaveRequestsByUser(@PathVariable Long userId) {
        User user = new User();
        user.setUserId(userId);
        return leaveRequestService.getLeaveRequestsByUser(user);
    }

    @GetMapping("/status/{status}")
    public List<LeaveRequest> getLeaveRequestsByStatus(@PathVariable String status) {
        return leaveRequestService.getLeaveRequestsByStatus(status);
    }

    @DeleteMapping("/{id}")
    public String deleteLeaveRequest(@PathVariable Long id) {
        leaveRequestService.deleteLeaveRequest(id);
        return "Leave request deleted successfully!";
    }
}
