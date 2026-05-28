package com.example.zuifeng.classappointment.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.example.zuifeng.classappointment.entity.BusinessRecord;
import com.example.zuifeng.classappointment.mapper.BusinessRecordMapper;
import com.example.zuifeng.classappointment.service.BusinessRecordService;
import org.springframework.stereotype.Service;

@Service
public class BusinessRecordServiceImpl extends ServiceImpl<BusinessRecordMapper, BusinessRecord> implements BusinessRecordService {
}
