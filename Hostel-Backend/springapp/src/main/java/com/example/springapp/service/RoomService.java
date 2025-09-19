package com.example.springapp.service;
import org.springframework.stereotype.Service;

import com.example.springapp.model.Room;
import com.example.springapp.repository.RoomRepository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Optional;

@Service
public class RoomService {

    private final RoomRepository roomRepository;

    public RoomService(RoomRepository roomRepository) {
        this.roomRepository = roomRepository;
    }

    public Room saveRoom(Room room) {
        return roomRepository.save(room);
    }

    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

    public Optional<Room> getRoomById(Long id) {
        return roomRepository.findById(id);
    }

    public List<Room> getRoomsByStatus(String status) {
        return roomRepository.findByStatus(status);
    }

    public void deleteRoom(Long id) {
        roomRepository.deleteById(id);
    }

    public Page<Room> searchRooms(String status, String q, Pageable pageable) {
        return roomRepository.search(status, q, pageable);
    }
}
