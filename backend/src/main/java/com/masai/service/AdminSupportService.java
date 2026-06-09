package com.masai.service;

import java.util.List;

import com.masai.model.AdminReplyDTO;
import com.masai.model.SupportMessage;

public interface AdminSupportService {

    List<SupportMessage> getAllMessages();

    List<SupportMessage> getPendingMessages();

    List<SupportMessage> getResolvedMessages();

    SupportMessage getMessageById(Long id);

    void replyToCustomer(AdminReplyDTO dto);
   
}