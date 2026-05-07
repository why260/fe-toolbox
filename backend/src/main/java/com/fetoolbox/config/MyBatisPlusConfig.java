package com.fetoolbox.config;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.context.annotation.Configuration;

@Configuration
@MapperScan("com.fetoolbox.mapper")
public class MyBatisPlusConfig {
}
