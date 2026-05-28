<template>
  <view class="login-page">
    <!-- 标题 -->
    <view class="login-title">掌上物业</view>
    <view class="login-subtitle">欢迎使用小区智能服务平台</view>

    <!-- 输入框 -->
    <view class="input-box">
      <input v-model="phone" placeholder="请输入手机号" type="number" />
    </view>
    <view class="input-box">
      <input v-model="pwd" placeholder="请输入密码" password />
    </view>

    <!-- 按钮 -->
    <button class="login-btn" @click="login">登录</button>
    <button class="register-btn" plain @click="toRegister">账号注册</button>
  </view>
</template>

<script>
import request from '@/utils/request'
export default {
  data(){
    return{
      phone:'',
      pwd:''
    }
  },
  methods:{
    async login(){
      if(!this.phone||!this.pwd)return uni.showToast({title:'信息不能为空',icon:'none'})
      let res=await request({
        url:'user/login',
        method:'POST',
        data:{
          phoneNumber: this.phone,
          password: this.pwd
        }
      })
      if(res.code===200){
        uni.setStorageSync('user', res.data)
        uni.setStorageSync('userId', res.data.id)
        uni.switchTab({url:'/pages/index/index'})
      }else{
        uni.showToast({title:res.msg,icon:'none'})
      }
    },
    toRegister(){
      uni.navigateTo({url:'/pages/register/register'})
    }
  }
}
</script>

<style scoped>
/* 页面整体 */
.login-page {
  padding: 120rpx 40rpx;
  background-color: #f5f7fa;
  min-height: 100vh;
  box-sizing: border-box;
}

/* 主标题 */
.login-title {
  font-size: 48rpx;
  font-weight: bold;
  text-align: center;
  color: #1677ff;
  margin-bottom: 16rpx;
}

/* 副标题 */
.login-subtitle {
  text-align: center;
  font-size: 26rpx;
  color: #999;
  margin-bottom: 80rpx;
}

/* 输入框容器 */
.input-box {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);
}

/* 输入框样式 */
.input-box input {
  font-size: 28rpx;
  color: #333;
}

/* 登录按钮 */
.login-btn {
  width: 100%;
  height: 88rpx;
  line-height: 88rpx;
  background-color: #1677ff;
  color: #fff;
  font-size: 30rpx;
  border-radius: 16rpx;
  margin: 40rpx 0 20rpx;
  border: none;
}

/* 注册按钮 */
.register-btn {
  width: 100%;
  height: 80rpx;
  line-height: 80rpx;
  font-size: 28rpx;
  border-radius: 16rpx;
  color: #1677ff;
  border-color: #1677ff;
}
</style>