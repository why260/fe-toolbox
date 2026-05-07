package com.fetoolbox.service;

import com.fetoolbox.dto.LoginRequest;
import com.fetoolbox.dto.LoginResponse;
import com.fetoolbox.dto.RegisterRequest;
import com.fetoolbox.entity.User;

public interface UserService {
    LoginResponse register(RegisterRequest request);
    LoginResponse login(LoginRequest request);
    User getById(Long id);
    void updateProfile(Long userId, String avatar);
}
