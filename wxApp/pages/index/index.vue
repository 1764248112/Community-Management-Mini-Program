<template>
  <view class="page-container">
    <!-- 通知模块标题 -->
    <view class="section-title">📢 小区最新通知</view>

    <!-- 通知列表 -->
    <view class="notice-card" v-for="item in noticeList" :key="item.id">
      <view class="notice-title">{{ item.title }}</view>
      <view class="notice-content">{{ item.content }}</view>
      <view class="notice-time">{{ item.createTime }}</view>
    </view>

    <!-- 功能模块标题 -->
    <view class="section-title" style="margin-top: 30px">🔧 功能入口</view>

    <!-- 业主功能 -->
    <view v-if="user.userType === 1">
      <view class="func-card" @click="goFeedback">
        <text class="func-text">业主问题反馈</text>
      </view>
    </view>

    <!-- 物业功能 -->
    <view v-if="user.userType === 2">
      <view class="func-card" @click="goHandle">
        <text class="func-text">工单处理</text>
      </view>
      <view class="func-card" @click="goPublish">
        <text class="func-text">发布小区通知</text>
      </view>
    </view>
  </view>
</template>

<script>
import request from '@/utils/request'
export default {
  data() {
    return {
      user: {},
      noticeList: []
    }
  },
  onShow() {
    this.user = uni.getStorageSync('user')
    this.getNotice()
  },
  methods: {
    async getNotice() {
      let res = await request({ url: 'notice/page' })
      this.noticeList = res.data.records || []
    },
    goFeedback() {
      uni.navigateTo({ url: '/pages/feedback/feedback' })
    },
    goHandle() {
      uni.navigateTo({ url: '/pages/handle/handle' })
    },
    goPublish() {
      uni.navigateTo({ url: '/pages/publishNotice/publishNotice' })
    }
  }
}
</script>

<style scoped>
/* 页面整体容器 */
.page-container {
  padding: 20rpx;
  background-color: #f5f7fa;
  min-height: 100vh;
}

/* 模块标题 */
.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
  padding-left: 10rpx;
  border-left: 6rpx solid #409eff;
}

/* 通知卡片 */
.notice-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.08);
}

/* 通知标题 */
.notice-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #222;
  margin-bottom: 16rpx;
}

/* 通知内容 */
.notice-content {
  font-size: 26rpx;
  color: #666;
  line-height: 1.5;
  margin-bottom: 20rpx;
}

/* 通知时间 */
.notice-time {
  font-size: 22rpx;
  color: #999;
}

/* 功能卡片 - 可点击 */
.func-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 32rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.08);
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: 0.2s;
}

/* 点击按下效果 */
.func-card:active {
  transform: scale(0.98);
  opacity: 0.9;
  background-color: #fafafa;
}

/* 功能文字 */
.func-text {
  font-size: 28rpx;
  color: #333;
  font-weight: 500;
}

/* 右侧箭头 */
.func-arrow {
  font-size: 28rpx;
  color: #ccc;
}
</style>