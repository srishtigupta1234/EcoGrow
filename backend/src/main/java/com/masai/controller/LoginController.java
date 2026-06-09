package com.masai.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.masai.Errors.AdminException;
import com.masai.Errors.CustomerException;
import com.masai.Errors.LoginException;
import com.masai.model.Admin;
import com.masai.model.AuthResponse;
import com.masai.model.Customers;
import com.masai.model.LoginDTO;
import com.masai.service.AdminServices;
import com.masai.service.CustomerServices;
import com.masai.service.LoginService;

@RestController
@RequestMapping("/auth")
public class LoginController {

    @Autowired
    private LoginService loginService;

    @Autowired
    private CustomerServices customerService;

    @Autowired
    private AdminServices adminService;

    @PostMapping("/customers/register")
    public ResponseEntity<Customers> registerCustomer(
            @RequestBody Customers customer)
            throws CustomerException {

        Customers savedCustomer =
                customerService.createCustomer(customer);

        return new ResponseEntity<>(
                savedCustomer,
                HttpStatus.CREATED);
    }

    @PostMapping("/admins/register")
    public ResponseEntity<Admin> registerAdmin(
            @RequestBody Admin admin)
            throws AdminException {

        Admin savedAdmin =
                adminService.registerAdmin(admin);

        return new ResponseEntity<>(
                savedAdmin,
                HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @RequestBody LoginDTO loginDTO)
            throws LoginException {

        String jwt = loginService.logIn(loginDTO);

        AuthResponse response = new AuthResponse(
                "Login Successful",
                jwt);

        return new ResponseEntity<>(
                response,
                HttpStatus.OK);
    }
}