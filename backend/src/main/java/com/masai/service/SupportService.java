package com.masai.service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.masai.model.SupportDTO;
import com.masai.model.SupportMessage;
import com.masai.model.SupportStatus;
import com.masai.repository.SupportDao;

@Service
public class SupportService {

    @Autowired
    private SupportDao repo;

    @Autowired
    private EmailService emailService;

    private final Map<String, LocalDateTime> lastRequest = new ConcurrentHashMap<>();

    public void saveMessage(SupportDTO dto) {

        String email = dto.getEmail();

        if (lastRequest.containsKey(email)) {
            LocalDateTime last = lastRequest.get(email);

            long seconds = Duration.between(last, LocalDateTime.now()).getSeconds();

            if (seconds < 30) {
                throw new RuntimeException("Please wait before sending another message");
            }
        }

        lastRequest.put(email, LocalDateTime.now());

        SupportMessage msg = new SupportMessage();
        msg.setName(dto.getName());
        msg.setEmail(dto.getEmail());
        msg.setSubject(dto.getSubject());
        msg.setMessage(dto.getMessage());
        msg.setStatus(SupportStatus.NEW);
        msg.setCreatedAt(LocalDateTime.now());
        msg.setReplied(false);

        repo.save(msg);

        // auto email confirmation
        emailService.sendEmail(
                dto.getEmail(),
                "EcoGrow Support Received 🌿",
                "Hello " + dto.getName() + ",\n\n" +
                        "Thank you for contacting EcoGrow.\n\n" +
                        "We have received your message and our team will get back to you soon.\n\n" +
                        "Your Message:\n" +
                        dto.getMessage() + "\n\n" +
                        "Regards,\n" +
                        "EcoGrow Team");

        emailService.sendEmail(
                "ecogrow@gmail.com",
                "New Support Ticket",
                "New support request from: " + dto.getEmail());
    }
}