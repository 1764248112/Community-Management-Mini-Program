package com.example.zuifeng.classappointment.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@TableName("business_record")
public class BusinessRecord {
    @TableId(type = IdType.AUTO)
    private Long id;
    private Long userId;
    private Integer type; // 1-报失 2-报修 3-问题反馈
    private String content;
    private Integer status; // 1-待处理 2-处理中 3-已完成
    private Long handlerId;
    private String handlerRemark;
    private Integer evaluateScore;
    private String evaluateContent;

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createTime;

    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updateTime;
}
