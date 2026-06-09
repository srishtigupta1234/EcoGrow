package com.masai.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.AuthorityUtils;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.masai.Errors.LoginException;
import com.masai.config.JwtProvider;
import com.masai.model.Admin;
import com.masai.model.Customers;
import com.masai.model.LoginDTO;
import com.masai.repository.AdminDao;
import com.masai.repository.CustomerDao;

@Service
public class LoginServiceImpl implements LoginService {

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtProvider jwtProvider;

    @Autowired
    private CustomerDao cDao;

    @Autowired
    private AdminDao aDao;

    @Override
    public String logIn(LoginDTO dto) throws LoginException {

        if (dto.getType().equalsIgnoreCase("Customer")) {

            Customers customer = cDao.findByEmail(dto.getEmail());

            if (customer == null) {
                throw new LoginException("Invalid Email");
            }

            if (!passwordEncoder.matches(
                    dto.getPassword(),
                    customer.getPassword())) {

                throw new LoginException("Invalid Password");
            }
            Authentication auth = new UsernamePasswordAuthenticationToken(
                    customer.getEmail(),
                    null,
                    AuthorityUtils.createAuthorityList(
                            "ROLE_CUSTOMER"));

            return jwtProvider.generateToken(auth);
        }

        else if (dto.getType().equalsIgnoreCase("Admin")) {

            Admin admin = aDao.findByEmail(dto.getEmail());

            if (admin == null) {
                throw new LoginException("Invalid Email");
            }

            if (!passwordEncoder.matches(
                    dto.getPassword(),
                    admin.getPassword())) {

                throw new LoginException("Invalid Password");
            }
            Authentication auth = new UsernamePasswordAuthenticationToken(
                    admin.getEmail(),
                    null,
                    AuthorityUtils.createAuthorityList(
                            "ROLE_ADMIN"));

            return jwtProvider.generateToken(auth);
        }

        throw new LoginException("Invalid User Type");
    }

    @Override
    public String logOut(String key, String type)
            throws LoginException {

        return "JWT Logout Successful. Please delete the token on client side.";
    }
}