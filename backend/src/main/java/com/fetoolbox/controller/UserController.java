package com.fetoolbox.controller;

import com.fetoolbox.dto.ApiResult;
import com.fetoolbox.dto.LoginResponse;
import com.fetoolbox.entity.User;
import com.fetoolbox.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/user")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/profile")
    public ApiResult<LoginResponse.UserInfo> profile(HttpServletRequest request) {
        Long userId = (Long) request.getAttribute("userId");
        User user = userService.getById(userId);
        return ApiResult.ok(new LoginResponse.UserInfo(user.getId(), user.getUsername(), user.getAvatar()));
    }

    @PutMapping("/profile")
    public ApiResult<Void> updateProfile(HttpServletRequest request, @RequestBody Map<String, String> body) {
        Long userId = (Long) request.getAttribute("userId");
        userService.updateProfile(userId, body.get("avatar"));
        return ApiResult.ok();
    }
}
