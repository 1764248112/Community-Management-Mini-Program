<template>
  <view class="publish-page">
    <!-- 标题 -->
    <view class="publish-title">发布小区通知</view>
    <view class="publish-subtitle">请填写通知内容并发布</view>

    <!-- 输入框 -->
    <view class="input-box">
      <input v-model="title" placeholder="请输入通知标题" />
    </view>

    <view class="input-box">
      <textarea v-model="content" placeholder="请输入通知详情内容" style="height:200px" />
    </view>

    <!-- 发布按钮 -->
    <button class="publish-btn" @click="publish">发布通知</button>
  </view>
</template>

<script>
import request from '@/utils/request'
export default {
  data(){
    return{
      title:'',
      content:'',
      user:{}
    }
  },
  onLoad(){
    this.user = uni.getStorageSync('user')
  },
  methods:{
    async publish(){
      if(!this.title || !this.content){
        return uni.showToast({title:'标题和内容不能为空',icon:'none'})
      }
      let params = {
        title: this.title,
        content: this.content,
        publisherId: this.user.id
      }
      let res = await request({
        url:'notice/add',
        method:'POST',
        data:params
      })
      if(res.code === 200){
        uni.showToast({title:'发布成功'})
        setTimeout(()=>uni.navigateBack(),1200)
      } else {
        uni.showToast({title: res.msg || '发布失败', icon: 'none'})
      }
    }
  }
}
</script>

<style scoped>
/* 页面整体 */
.publish-page {
  padding: 100rpx 40rpx;
  background-color: #f5f7fa;
  min-height: 100vh;
  box-sizing: border-box;
}

/* 标题 */
.publish-title {
  font-size: 44rpx;
  font-weight: bold;
  text-align: center;
  color: #1677ff;
  margin-bottom: 16rpx;
}
.publish-subtitle {
  text-align: center;
  font-size: 26rpx;
  color: #999;
  margin-bottom: 60rpx;
}

/* 卡片输入框 */
.input-box {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);
}
.input-box input,
.input-box textarea {
  font-size: 28rpx;
  color: #333;
}

/* 按钮 */
.publish-btn {
  width: 100%;
  height: 88rpx;
  line-height: 88rpx;
  background-color: #1677ff;
  color: #fff;
  font-size: 30rpx;
  border-radius: 16rpx;
  margin-top: 40rpx;
  border: none;
}
</style>