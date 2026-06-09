package com.masai.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.masai.Errors.AdminException;
import com.masai.Errors.CustomerException;
import com.masai.Errors.OrderException;
import com.masai.Errors.PlantException;
import com.masai.Errors.PlanterException;
import com.masai.Errors.SeedException;
import com.masai.model.Admin;
import com.masai.model.AdminReplyDTO;
import com.masai.model.Customers;
import com.masai.model.Order;
import com.masai.model.Plant;
import com.masai.model.Planter;
import com.masai.model.Seeds;
import com.masai.model.SupportMessage;
import com.masai.service.AdminServices;
import com.masai.service.AdminSupportService;

@RestController
@RequestMapping("/admin")
public class AdminController {

    @Autowired
    private AdminServices aService;

     @Autowired
    private AdminSupportService adminSupportService;

    @PostMapping("/support/reply")
    public ResponseEntity<?> replyToCustomer(
            @RequestBody AdminReplyDTO dto) {

        adminSupportService.replyToCustomer(dto);

        return ResponseEntity.ok(
                Map.of(
                        "success", true,
                        "message", "Reply sent successfully"
                )
        );
    }
      @GetMapping("/support/all")
    public ResponseEntity<List<SupportMessage>> getAllMessages() {

        return ResponseEntity.ok(
                adminSupportService.getAllMessages()
        );
    }

    @GetMapping("/support/pending")
    public ResponseEntity<List<SupportMessage>> getPendingMessages() {

        return ResponseEntity.ok(
                adminSupportService.getPendingMessages()
        );
    }

    @GetMapping("/support/resolved")
    public ResponseEntity<List<SupportMessage>> getResolvedMessages() {

        return ResponseEntity.ok(
                adminSupportService.getResolvedMessages()
        );
    }

    @GetMapping("/support/{id}")
    public ResponseEntity<SupportMessage> getMessageById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                adminSupportService.getMessageById(id)
        );
    }
      @GetMapping("/profile")
    public ResponseEntity<Admin> getProfile()
            throws AdminException {

        return ResponseEntity.ok(
                aService.getProfile());
    }

    @PostMapping("/register")
    public ResponseEntity<Admin> registerAdmin(
            @RequestBody Admin admin)
            throws AdminException {

        return new ResponseEntity<>(
                aService.registerAdmin(admin),
                HttpStatus.CREATED);
    }

    // ================= PLANTERS =================

    @PostMapping("/planters")
    public ResponseEntity<Planter> registerPlanter(
            @RequestBody Planter planter)
            throws PlanterException, AdminException {

        return new ResponseEntity<>(
                aService.registerPlanter(planter),
                HttpStatus.CREATED);
    }

    @PutMapping("/planters")
    public ResponseEntity<Planter> updatePlanter(
            @RequestBody Planter planter)
            throws PlanterException, AdminException {

        return ResponseEntity.ok(
                aService.updatePlanter(planter));
    }

    @DeleteMapping("/planters/{id}")
    public ResponseEntity<Planter> deletePlanter(
            @PathVariable Integer id)
            throws PlanterException, AdminException {

        return ResponseEntity.ok(
                aService.deletePlanter(id));
    }

    @GetMapping("/planters")
    public ResponseEntity<List<Planter>> getPlanters()
            throws PlanterException, AdminException {

        return ResponseEntity.ok(
                aService.getPlanters());
    }


    @PostMapping("/plants")
    public ResponseEntity<Plant> registerPlant(
            @RequestBody Plant plant)
            throws PlantException, AdminException {

        return new ResponseEntity<>(
                aService.registerPlant(plant),
                HttpStatus.CREATED);
    }

    @PutMapping("/plants")
    public ResponseEntity<Plant> updatePlant(
            @RequestBody Plant plant)
            throws PlantException, AdminException {

        return ResponseEntity.ok(
                aService.updatePlant(plant));
    }

    @DeleteMapping("/plants/{id}")
    public ResponseEntity<Plant> deletePlant(
            @PathVariable Integer id)
            throws PlantException, AdminException {

        return ResponseEntity.ok(
                aService.deletePlant(id));
    }

    @GetMapping("/plants")
    public ResponseEntity<List<Plant>> getPlants()
            throws PlantException, AdminException {

        return ResponseEntity.ok(
                aService.getPlant());
    }

    // ================= SEEDS =================

    @PostMapping("/seeds")
    public ResponseEntity<Seeds> registerSeed(
            @RequestBody Seeds seed)
            throws SeedException, AdminException {

        return new ResponseEntity<>(
                aService.registerSeed(seed),
                HttpStatus.CREATED);
    }

    @PutMapping("/seeds")
    public ResponseEntity<Seeds> updateSeed(
            @RequestBody Seeds seed)
            throws SeedException, AdminException {

        return ResponseEntity.ok(
                aService.updateSeed(seed));
    }

    @DeleteMapping("/seeds/{id}")
    public ResponseEntity<Seeds> deleteSeed(
            @PathVariable Integer id)
            throws SeedException, AdminException {

        return ResponseEntity.ok(
                aService.deleteSeed(id));
    }

    @GetMapping("/seeds")
    public ResponseEntity<List<Seeds>> getSeeds()
            throws SeedException, AdminException {

        return ResponseEntity.ok(
                aService.getSeeds());
    }

    // ================= CUSTOMERS =================

    @GetMapping("/customers")
    public ResponseEntity<List<Customers>> getCustomers()
            throws CustomerException, AdminException {

        return ResponseEntity.ok(
                aService.getCustomers());
    }

    @DeleteMapping("/customers/{id}")
    public ResponseEntity<String> deleteCustomer(
            @PathVariable Integer id)
            throws CustomerException, AdminException {

        aService.deleteCustomer(id);

        return ResponseEntity.ok(
                "Customer deleted successfully");
    }

    // ================= ORDERS =================

    @GetMapping("/orders")
    public ResponseEntity<List<Order>> getOrders()
            throws OrderException, AdminException {

        return ResponseEntity.ok(
                aService.getOrder());
    }
}