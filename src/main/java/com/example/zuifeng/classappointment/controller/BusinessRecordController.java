package com.example.zuifeng.classappointment.controller;


import com.baomidou.mybatisplus.extension.plugins.pagination.Page;

import com.example.zuifeng.classappointment.common.Result;
import com.example.zuifeng.classappointment.entity.BusinessRecord;
import com.example.zuifeng.classappointment.service.BusinessRecordService;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;

@RestController
@RequestMapping("/business")
public class BusinessRecordController {

    @Resource
    private BusinessRecordService businessService;

    @PostMapping("/add")
    public Result<Boolean> addRecord(@RequestBody BusinessRecord record) {
        return Result.success(businessService.save(record));
    }

    @PutMapping("/update")
    public Result<Boolean> updateRecord(@RequestBody BusinessRecord record) {
        return Result.success(businessService.updateById(record));
    }

    @DeleteMapping("/{id}")
    public Result<Boolean> deleteRecord(@PathVariable Long id) {
        return Result.success(businessService.removeById(id));
    }

    @GetMapping("/{id}")
    public Result<BusinessRecord> getRecordById(@PathVariable Long id) {
        return Result.success(businessService.getById(id));
    }

    @GetMapping("/page")
    public Result<Page<BusinessRecord>> pageRecord(@RequestParam(defaultValue = "1") Long pageNum,
                                                   @RequestParam(defaultValue = "10") Long pageSize) {
        Page<BusinessRecord> page = businessService.page(new Page<>(pageNum, pageSize));
        return Result.success(page);
    }
}
