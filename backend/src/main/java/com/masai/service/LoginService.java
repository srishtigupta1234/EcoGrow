package com.masai.service;

import com.masai.Errors.*;
import com.masai.model.LoginDTO;

public interface LoginService {
    String logIn(LoginDTO dto) throws LoginException;
    String logOut(String key, String type) throws LoginException;
}