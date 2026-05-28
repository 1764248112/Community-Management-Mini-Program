package com.example.zuifeng.classappointment.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.example.zuifeng.classappointment.entity.User;
import com.example.zuifeng.classappointment.mapper.UserMapper;
import com.example.zuifeng.classappointment.service.UserService;
import org.springframework.stereotype.Service;

@Service
public class UserServiceImpl extends ServiceImpl<UserMapper, User> implements UserService {
}
