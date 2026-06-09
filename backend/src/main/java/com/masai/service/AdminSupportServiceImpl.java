package com.masai.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.masai.model.AdminReplyDTO;
import com.masai.model.SupportMessage;
import com.masai.model.SupportStatus;
import com.masai.repository.SupportDao;
import com.masai.service.AdminSupportService;
import com.masai.service.EmailService;

@Service
public class AdminSupportServiceImpl implements AdminSupportService {

    @Autowired
    private SupportDao supportDao;

    @Autowired
    private EmailService emailService;

    @Override
    public List<SupportMessage> getAllMessages() {
        return supportDao.findAll();
    }

    @Override
    public List<SupportMessage> getPendingMessages() {
        return supportDao.findByStatus(SupportStatus.NEW);
    }

    @Override
    public List<SupportMessage> getResolvedMessages() {
        return supportDao.findByStatus(SupportStatus.RESOLVED);
    }

    @Override
    public SupportMessage getMessageById(Long id) {

        return supportDao.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Support ticket not found"));
    }

    @Override
    public void replyToCustomer(AdminReplyDTO dto) {

        SupportMessage support =
                supportDao.findById(dto.getSupportId())
                .orElseThrow(() ->
                        new RuntimeException("Support ticket not found"));

        String emailBody =
                "Hello " + support.getName() + ",\n\n" +
                "Thank you for contacting EcoGrow.\n\n" +
                "Our support team has reviewed your request.\n\n" +
                "Reply:\n\n" +
                dto.getReplyMessage() +
                "\n\nRegards,\nEcoGrow Support Team 🌿";

        emailService.sendEmail(
                support.getEmail(),
                "EcoGrow Support Response",
                emailBody
        );

        support.setAdminReply(dto.getReplyMessage());
        support.setReplied(true);
        support.setStatus(SupportStatus.RESOLVED);

        supportDao.save(support);
    }
}