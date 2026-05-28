package com.example.zuifeng.classappointment.controller;

import com.baomidou.mybatisplus.core.toolkit.Wrappers;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.example.zuifeng.classappointment.common.Result;
import com.example.zuifeng.classappointment.entity.LoginDTO;
import com.example.zuifeng.classappointment.entity.User;
import com.example.zuifeng.classappointment.service.UserService;
import org.springframework.web.bind.annotation.*;
import javax.annotation.Resource;

@RestController
@RequestMapping("/user")
public class UserController {
    @Resource
    private UserService userService;

    //登录
    @PostMapping("/login")
    public Result login(@RequestBody LoginDTO loginDTO) {
        // 获取前端传的手机号和密码
        String phoneNumber = loginDTO.getPhoneNumber();
        String password = loginDTO.getPassword();

        //通过手机号查找用户
        User user = userService.getOne(Wrappers.<User>lambdaQuery().eq(User::getPhone, phoneNumber));
        if (user == null) {
            return Result.error("用户不存在");
        }

        if (!user.getPassword().equals(password)) {
            return Result.error("密码错误");
        }
        return Result.success(user);
    }

    // 新增/注册用户
    @PostMapping("/save")
    public Result save(@RequestBody User user) {
        userService.save(user);
        return Result.success();
    }

    // 修改用户信息
    @PutMapping("/update")
    public Result update(@RequestBody User user) {
        userService.updateById(user);
        return Result.success();
    }

    // 删除用户
    @DeleteMapping("/delete/{id}")
    public Result delete(@PathVariable Long id) {
        userService.removeById(id);
        return Result.success();
    }

    // 分页查询用户
    @GetMapping("/page")
    public Result<Page<User>> page(@RequestParam(defaultValue = "1") Integer pageNum,
                           @RequestParam(defaultValue = "10") Integer pageSize) {
        return Result.success(userService.page(new Page<>(pageNum, pageSize)));
    }

    // 根据ID查询用户
    @GetMapping("/get/{id}")
    public Result getById(@PathVariable Long id) {
        User user = userService.getById(id);
        return Result.success(user);
    }
}
