package com.fetoolbox.service;

import java.util.List;

public interface FavoriteService {
    void add(Long userId, String toolName);
    void remove(Long userId, String toolName);
    List<String> list(Long userId);
    boolean isFavorited(Long userId, String toolName);
}
