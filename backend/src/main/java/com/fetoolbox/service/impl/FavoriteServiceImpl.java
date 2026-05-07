package com.fetoolbox.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.fetoolbox.entity.Favorite;
import com.fetoolbox.mapper.FavoriteMapper;
import com.fetoolbox.service.FavoriteService;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class FavoriteServiceImpl implements FavoriteService {

    private final FavoriteMapper favoriteMapper;

    public FavoriteServiceImpl(FavoriteMapper favoriteMapper) {
        this.favoriteMapper = favoriteMapper;
    }

    @Override
    public void add(Long userId, String toolName) {
        if (!isFavorited(userId, toolName)) {
            Favorite f = new Favorite();
            f.setUserId(userId);
            f.setToolName(toolName);
            favoriteMapper.insert(f);
        }
    }

    @Override
    public void remove(Long userId, String toolName) {
        favoriteMapper.delete(new LambdaQueryWrapper<Favorite>()
                .eq(Favorite::getUserId, userId)
                .eq(Favorite::getToolName, toolName));
    }

    @Override
    public List<String> list(Long userId) {
        return favoriteMapper.selectList(new LambdaQueryWrapper<Favorite>()
                        .eq(Favorite::getUserId, userId))
                .stream()
                .map(Favorite::getToolName)
                .toList();
    }

    @Override
    public boolean isFavorited(Long userId, String toolName) {
        return favoriteMapper.exists(new LambdaQueryWrapper<Favorite>()
                .eq(Favorite::getUserId, userId)
                .eq(Favorite::getToolName, toolName));
    }
}
