package com.masai.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.masai.model.SupportDTO;
import com.masai.service.SupportService;

@RestController
@RequestMapping("/support")
public class SupportController {

    @Autowired
    private SupportService supportService;

    @PostMapping("/contact")
    public ResponseEntity<String> submitMessage(@RequestBody SupportDTO dto) {
        supportService.saveMessage(dto);
        return ResponseEntity.ok("Message received successfully");
    }
}