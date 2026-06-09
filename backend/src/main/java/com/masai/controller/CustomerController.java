package com.masai.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.masai.Errors.CustomerException;
import com.masai.Errors.OrderException;
import com.masai.Errors.PlantException;
import com.masai.Errors.PlanterException;
import com.masai.Errors.SeedException;
import com.masai.model.Customers;
import com.masai.model.Order;
import com.masai.model.Plant;
import com.masai.model.Planter;
import com.masai.model.Seeds;
import com.masai.service.CustomerServices;

@RestController
@RequestMapping("/customer")
public class CustomerController {

        @Autowired
        private CustomerServices customerService;

        @GetMapping("/profile")
        public ResponseEntity<Customers> getProfile()
                        throws CustomerException {

                return ResponseEntity.ok(
                                customerService.getProfile());
        }

        // Register Customer
        @PostMapping("/register")
        public ResponseEntity<Customers> registerCustomer(
                        @RequestBody Customers customer)
                        throws CustomerException {

                Customers savedCustomer = customerService.createCustomer(customer);

                return new ResponseEntity<>(
                                savedCustomer,
                                HttpStatus.CREATED);
        }

        // Update Customer
        @PutMapping("/update/{customerId}")
        public ResponseEntity<Customers> updateCustomer(
                        @PathVariable Integer customerId,
                        @RequestBody Customers customer)
                        throws CustomerException {

                Customers updatedCustomer = customerService.updateCustomer(
                                customerId,
                                customer);

                return new ResponseEntity<>(
                                updatedCustomer,
                                HttpStatus.OK);
        }

        // Place Order
        @PostMapping("/orders/{customerId}")
        public ResponseEntity<Order> placeOrder(
                        @RequestBody Order order, @PathVariable Integer customerId)
                        throws OrderException, CustomerException {

                Order savedOrder = customerService.placeOrder(order, customerId);

                return new ResponseEntity<>(
                                savedOrder,
                                HttpStatus.CREATED);
        }

        // Get All Orders of Logged In Customer
        @GetMapping("/orders")
        public ResponseEntity<List<Order>> getOrders()
                        throws OrderException {

                List<Order> orders = customerService.getOrders();

                return new ResponseEntity<>(
                                orders,
                                HttpStatus.OK);
        }

        // Get Plants
        @GetMapping("/plants")
        public ResponseEntity<List<Plant>> getPlants()
                        throws PlantException {

                return ResponseEntity.ok(
                                customerService.getPlants());
        }

        // Get Planters
        @GetMapping("/planters")
        public ResponseEntity<List<Planter>> getPlanters()
                        throws PlanterException {

                return ResponseEntity.ok(
                                customerService.getPlanters());
        }

        // Get Seeds
        @GetMapping("/seeds")
        public ResponseEntity<List<Seeds>> getSeeds()
                        throws SeedException {

                return ResponseEntity.ok(
                                customerService.getSeeds());
        }

        // Get Plant By Id
        @GetMapping("/plants/{id}")
        public ResponseEntity<Plant> getPlantById(
                        @PathVariable Integer id)
                        throws PlantException {

                return ResponseEntity.ok(
                                customerService.getPlantById(id));
        }

        // Get Planter By Id
        @GetMapping("/planters/{id}")
        public ResponseEntity<Planter> getPlanterById(
                        @PathVariable Integer id)
                        throws PlanterException {

                return ResponseEntity.ok(
                                customerService.getPlanterById(id));
        }

        // Get Seed By Id
        @GetMapping("/seeds/{id}")
        public ResponseEntity<Seeds> getSeedById(
                        @PathVariable Integer id)
                        throws SeedException {

                return ResponseEntity.ok(
                                customerService.getSeedById(id));
        }

        @GetMapping("/orders/customer/{customerId}")
        public ResponseEntity<List<Order>> getCustomerOrders(
                        @PathVariable Integer customerId)
                        throws CustomerException, OrderException {

                List<Order> orders = customerService.getOrdersByCustomer(customerId);

                return ResponseEntity.ok(orders);
        }
}