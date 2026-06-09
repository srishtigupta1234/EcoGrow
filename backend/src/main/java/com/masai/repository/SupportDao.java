package com.masai.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.masai.model.SupportMessage;
import com.masai.model.SupportStatus;

@Repository
public interface  SupportDao extends JpaRepository<SupportMessage, Long> {
    
    List<SupportMessage> findByStatus(SupportStatus status);
}
