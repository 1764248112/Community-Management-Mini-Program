<template>
  <view class="feedback-page">
    <!-- 标题 -->
    <view class="feedback-title">业主问题反馈</view>
    <view class="feedback-subtitle">请选择类型并描述您遇到的问题</view>

    <!-- 反馈类型 -->
    <view class="input-box">
      <picker :range="typeArr" @change="typeChange">
        <view class="picker-text">反馈类型：{{ typeArr[typeIndex] }}</view>
      </picker>
    </view>

    <!-- 问题描述 -->
    <view class="input-box">
      <textarea v-model="content" placeholder="请描述具体问题" style="height:180px"></textarea>
    </view>

    <!-- 提交按钮 -->
    <button class="submit-btn" @click="submit">提交反馈</button>
  </view>
</template>

<script>
import request from '@/utils/request'
export default {
  data(){
    return{
      typeArr:['报失','报修','问题反馈'],
      typeIndex:0,
      content:'',
      user:{}
    }
  },
  onLoad(){
    this.user = uni.getStorageSync('user')
  },
  methods:{
    typeChange(e){
      this.typeIndex = e.detail.value
    },
    async submit(){
      if(!this.content){
        return uni.showToast({title:'请填写问题描述',icon:'none'})
      }
      let params={
        userId:this.user.id,
        type: Number(this.typeIndex) + 1,
        content:this.content,
        status:1
      }
      let res=await request({
        url:'business/add',
        method:'POST',
        data:params
      })
      if(res.code === 200){
        uni.showToast({title:'提交成功'})
        setTimeout(()=>uni.navigateBack(),1200)
      } else {
        uni.showToast({title: res.msg || '提交失败', icon:'none'})
      }
    }
  }
}
</script>

<style scoped>
/* 页面整体 */
.feedback-page {
  padding: 100rpx 40rpx;
  background-color: #f5f7fa;
  min-height: 100vh;
  box-sizing: border-box;
}

/* 标题 */
.feedback-title {
  font-size: 44rpx;
  font-weight: bold;
  text-align: center;
  color: #1677ff;
  margin-bottom: 16rpx;
}
.feedback-subtitle {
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

/* 选择器文字 */
.picker-text {
  font-size: 28rpx;
  color: #333;
}

/* 提交按钮 */
.submit-btn {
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