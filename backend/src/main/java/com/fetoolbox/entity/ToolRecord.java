package com.fetoolbox.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@TableName("tool_records")
public class ToolRecord {
    @TableId(type = IdType.AUTO)
    private Long id;
    private Long userId;
    private String toolName;
    private String ipAddress;
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
}
