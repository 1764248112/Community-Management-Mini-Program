package com.example.zuifeng.classappointment.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.example.zuifeng.classappointment.entity.CommunityNotice;
import com.example.zuifeng.classappointment.mapper.CommunityNoticeMapper;
import com.example.zuifeng.classappointment.service.CommunityNoticeService;
import org.springframework.stereotype.Service;

@Service
public class CommunityNoticeServiceImpl extends ServiceImpl<CommunityNoticeMapper, CommunityNotice> implements CommunityNoticeService {
}
