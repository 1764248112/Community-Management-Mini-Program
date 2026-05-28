<template>
  <view class="handle-page">
    <!-- 标题 -->
    <view class="section-title">📋 工单处理中心</view>

    <!-- 工单列表 -->
    <view class="work-card" v-for="item in workList" :key="item.id">
      <view class="work-label">工单类型</view>
      <view class="work-value">{{ getType(item.type) }}</view>

      <view class="work-label">问题描述</view>
      <view class="work-value work-content">{{ item.content }}</view>

      <view class="work-label">当前状态</view>
      <view class="status-tag" :class="getStatusClass(item.status)">
        {{ getStatus(item.status) }}
      </view>

      <!-- 修改状态 -->
      <picker :range="statusArr" :value="item.status - 1" @change="editStatus($event, item.id)">
        <view class="edit-status">点击修改处理状态 →</view>
      </picker>
    </view>

    <!-- 空数据提示 -->
    <view class="empty" v-if="workList.length === 0">
      暂无待处理工单
    </view>
  </view>
</template>

<script>
import request from '@/utils/request'
export default {
  data(){
    return{
      workList:[],
      statusArr:['待处理','处理中','已完成']
    }
  },
  onShow(){
    this.getWorkList()
  },
  methods:{
    async getWorkList(){
      let res=await request({url:'business/page'})
      this.workList=res.data.records || []
    },
    getType(t){return [,'报失','报修','问题反馈'][t]},
    getStatus(s){return [,'待处理','处理中','已完成'][s]},
    getStatusClass(s){
      if(s === 1) return 'status-wait'
      if(s === 2) return 'status-ing'
      if(s === 3) return 'status-success'
      return ''
    },
    async editStatus(e,id){
      let newStatus=Number(e.detail.value)+1
      await request({
        url:'business/update',
        method:'PUT',
        data:{
          id,
          status:newStatus,
          handlerId:uni.getStorageSync('userId')
        }
      })
      uni.showToast({title:'状态修改成功'})
      this.getWorkList()
    }
  }
}
</script>

<style scoped>
/* 页面整体 */
.handle-page {
  padding: 20rpx;
  background-color: #f5f7fa;
  min-height: 100vh;
}

/* 模块标题 */
.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin: 20rpx 0 30rpx;
  padding-left: 10rpx;
  border-left: 6rpx solid #1677ff;
}

/* 工单卡片 */
.work-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.08);
}

/* 标签 + 内容 */
.work-label {
  font-size: 24rpx;
  color: #666;
  margin-bottom: 8rpx;
  margin-top: 16rpx;
}
.work-value {
  font-size: 28rpx;
  color: #333;
  line-height: 1.5;
  margin-bottom: 8rpx;
}
.work-content {
  padding-bottom: 12rpx;
  border-bottom: 1rpx solid #f5f5f5;
}

/* 状态标签样式 */
.status-tag {
  display: inline-block;
  padding: 6rpx 16rpx;
  border-radius: 30rpx;
  font-size: 24rpx;
  margin: 10rpx 0 20rpx;
}
.status-wait {
  background: #fff7e6;
  color: #fa8c16;
}
.status-ing {
  background: #e6f7ff;
  color: #1890ff;
}
.status-success {
  background: #f6ffed;
  color: #52c41a;
}

/* 修改状态入口 */
.edit-status {
  color: #1677ff;
  font-size: 26rpx;
  margin-top: 20rpx;
  text-align: right;
}

/* 空数据 */
.empty {
  text-align: center;
  color: #999;
  font-size: 26rpx;
  margin-top: 100rpx;
}
</style>