package com.example.springapp.controller;
import org.springframework.web.bind.annotation.*;

import com.example.springapp.model.Room;
import com.example.springapp.service.RoomService;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/rooms")
@CrossOrigin("*")
public class RoomController {

    private final RoomService roomService;
    public RoomController(RoomService roomService) {
        this.roomService = roomService;
    }

    @PostMapping
    public Room createRoom(@RequestBody Room room) {
        return roomService.saveRoom(room);
    }

    @GetMapping
    public List<Room> getAllRooms() {
        return roomService.getAllRooms();
    }

    @GetMapping("/page")
    public Page<Room> getRoomsPage(
            @RequestParam(required = false) String status,
            @RequestParam(required = false, name = "q") String query,
            @PageableDefault(size = 10) Pageable pageable
    ) {
        return roomService.searchRooms(status, query, pageable);
    }

    @GetMapping("/{id}")
    public Optional<Room> getRoomById(@PathVariable Long id) {
        return roomService.getRoomById(id);
    }

    @GetMapping("/status/{status}")
    public List<Room> getRoomsByStatus(@PathVariable String status) {
        return roomService.getRoomsByStatus(status);
    }

    @DeleteMapping("/{id}")
    public String deleteRoom(@PathVariable Long id) {
        roomService.deleteRoom(id);
        return "Room deleted successfully!";
    }
}
