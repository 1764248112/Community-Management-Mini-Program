package com.example.zuifeng.classappointment.controller;

import com.baomidou.mybatisplus.extension.plugins.pagination.Page;

import com.example.zuifeng.classappointment.common.Result;
import com.example.zuifeng.classappointment.entity.CommunityNotice;
import com.example.zuifeng.classappointment.service.CommunityNoticeService;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;

@RestController
@RequestMapping("/notice")
public class CommunityNoticeController {

    @Resource
    private CommunityNoticeService noticeService;

    @PostMapping("/add")
    public Result<Boolean> addNotice(@RequestBody CommunityNotice notice) {
        return Result.success(noticeService.save(notice));
    }

    @PutMapping("/update")
    public Result<Boolean> updateNotice(@RequestBody CommunityNotice notice) {
        return Result.success(noticeService.updateById(notice));
    }

    @DeleteMapping("/{id}")
    public Result<Boolean> deleteNotice(@PathVariable Long id) {
        return Result.success(noticeService.removeById(id));
    }

    @GetMapping("/{id}")
    public Result<CommunityNotice> getNoticeById(@PathVariable Long id) {
        return Result.success(noticeService.getById(id));
    }

    @GetMapping("/page")
    public Result<Page<CommunityNotice>> pageNotice(@RequestParam(defaultValue = "1") Long pageNum,
                                                    @RequestParam(defaultValue = "10") Long pageSize) {
        Page<CommunityNotice> page = noticeService.page(new Page<>(pageNum, pageSize));
        return Result.success(page);
    }
}
