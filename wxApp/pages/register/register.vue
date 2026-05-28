<template>
  <view class="reg-page">
    <!-- 标题 -->
    <view class="reg-title">账号注册</view>
    <view class="reg-subtitle">请填写信息完成注册</view>

    <!-- 输入框 -->
    <view class="input-box">
      <input v-model="username" placeholder="请输入用户名" />
    </view>
    <view class="input-box">
      <input v-model="phone" placeholder="请输入手机号" type="number" />
    </view>
    <view class="input-box">
      <input v-model="pwd" placeholder="请设置密码" password />
    </view>

    <!-- 身份选择 -->
    <view class="input-box radio-box">
      <radio-group @change="changeType">
        <label>
          <radio value="1" :checked="userType===1" />
          <text>业主</text>
        </label>
        <label>
          <radio value="2" :checked="userType===2" />
          <text>物业工作人员</text>
        </label>
      </radio-group>
    </view>

    <!-- 注册按钮 -->
    <button class="reg-btn" @click="register">立即注册</button>
  </view>
</template>

<script>
import request from '@/utils/request'
export default {
  data(){
    return{
      username:'',
      phone:'',
      pwd:'',
      userType:1
    }
  },
  methods:{
    changeType(e){
      this.userType = Number(e.detail.value)
    },
    async register(){
      if(!this.username || !this.phone || !this.pwd){
        return uni.showToast({title:'请填写完整信息',icon:'none'})
      }
      let res = await request({
        url:'user/save',
        method:'POST',
        data:{
          username: this.username,
          password: this.pwd,
          phone: this.phone,
          userType: this.userType
        }
      })
      if(res.code === 200){
        uni.showToast({title:'注册成功'})
        setTimeout(()=>{
          uni.navigateBack()
        },1200)
      } else {
        uni.showToast({title: res.msg || '注册失败', icon: 'none'})
      }
    }
  }
}
</script>

<style scoped>
/* 页面整体 */
.reg-page {
  padding: 100rpx 40rpx;
  background-color: #f5f7fa;
  min-height: 100vh;
  box-sizing: border-box;
}

/* 标题 */
.reg-title {
  font-size: 44rpx;
  font-weight: bold;
  text-align: center;
  color: #1677ff;
  margin-bottom: 16rpx;
}
.reg-subtitle {
  text-align: center;
  font-size: 26rpx;
  color: #999;
  margin-bottom: 60rpx;
}

/* 输入框卡片 */
.input-box {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);
}
.input-box input {
  font-size: 28rpx;
  color: #333;
}

/* 单选框样式 */
.radio-box {
  display: flex;
  align-items: center;
}
.radio-box label {
  margin-right: 40rpx;
  font-size: 28rpx;
  color: #333;
  display: inline-flex;
  align-items: center;
}
.radio-box radio {
  margin-right: 12rpx;
}

/* 注册按钮 */
.reg-btn {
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