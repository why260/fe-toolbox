package com.fetoolbox.controller;

import com.fetoolbox.dto.ApiResult;
import com.fetoolbox.entity.ToolRecord;
import com.fetoolbox.mapper.ToolRecordMapper;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/tools")
public class ToolRecordController {

    private final ToolRecordMapper toolRecordMapper;

    public ToolRecordController(ToolRecordMapper toolRecordMapper) {
        this.toolRecordMapper = toolRecordMapper;
    }

    @PostMapping("/record")
    public ApiResult<Void> record(HttpServletRequest request, @RequestBody Map<String, String> body) {
        ToolRecord record = new ToolRecord();
        record.setToolName(body.get("toolName"));
        record.setIpAddress(request.getRemoteAddr());
        Object userId = request.getAttribute("userId");
        if (userId != null) {
            record.setUserId((Long) userId);
        }
        toolRecordMapper.insert(record);
        return ApiResult.ok();
    }
}
