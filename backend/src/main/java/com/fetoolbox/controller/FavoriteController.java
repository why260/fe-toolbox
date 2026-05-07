package com.fetoolbox.controller;

import com.fetoolbox.dto.ApiResult;
import com.fetoolbox.service.FavoriteService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/favorites")
public class FavoriteController {

    private final FavoriteService favoriteService;

    public FavoriteController(FavoriteService favoriteService) {
        this.favoriteService = favoriteService;
    }

    @GetMapping
    public ApiResult<List<String>> list(HttpServletRequest request) {
        Long userId = (Long) request.getAttribute("userId");
        return ApiResult.ok(favoriteService.list(userId));
    }

    @PostMapping
    public ApiResult<Void> add(HttpServletRequest request, @RequestBody Map<String, String> body) {
        Long userId = (Long) request.getAttribute("userId");
        favoriteService.add(userId, body.get("toolName"));
        return ApiResult.ok();
    }

    @DeleteMapping("/{toolName}")
    public ApiResult<Void> remove(HttpServletRequest request, @PathVariable String toolName) {
        Long userId = (Long) request.getAttribute("userId");
        favoriteService.remove(userId, toolName);
        return ApiResult.ok();
    }
}
