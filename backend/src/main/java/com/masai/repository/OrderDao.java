package com.masai.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.masai.model.Order;

@Repository
public interface OrderDao extends JpaRepository<Order, Integer>{
    @Query("SELECT o FROM Order o WHERE o.customer.customer_id = :customerId")
    List<Order> getOrdersByCustomer(@Param("customerId") Integer customerId);
}
