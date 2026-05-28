package com.example.zuifeng.classappointment.controller;

import com.example.zuifeng.classappointment.common.MinioUtil;
import com.example.zuifeng.classappointment.common.Result;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import javax.annotation.Resource;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/file")
public class FileController {

    @Resource
    private MinioUtil minioUtil;

    /**
     * 头像上传接口
     */
    @PostMapping("/upload/avatar")
    public Result upload(@RequestParam("file") MultipartFile file) {
        try {
            String url = minioUtil.uploadImage(file,"avatar");
            return Result.success(url);
        } catch (Exception e) {
            return Result.error("上传失败");
        }
    }
}
