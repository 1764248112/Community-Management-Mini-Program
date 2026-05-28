<template>
  <view class="p15">
    <!-- 头像 + 信息展示 -->
    <view class="card">
      <!-- 头像区域 -->
      <view class="avatar-wrapper">
        <image
          class="avatar"
          :src="user.avatar || '/static/default-avatar.png'"
          mode="widthFix"
        ></image>
      </view>

      <view class="item">
        <text class="label">用户名</text>
        <text class="value">{{ user.username }}</text>
      </view>
      <view class="item">
        <text class="label">手机号</text>
        <text class="value">{{ user.phone }}</text>
      </view>
      <view class="item">
        <text class="label">身份</text>
        <text class="value">{{ user.userType === 1 ? '业主' : '物业工作人员' }}</text>
      </view>
      <view class="item" v-if="user.userType === 1">
        <text class="label">居住地址</text>
        <text class="value">{{ user.address || '未填写' }}</text>
      </view>
      <view class="item" v-else>
        <text class="label">工作单位</text>
        <text class="value">{{ user.job || '未填写' }}</text>
      </view>
    </view>

    <button type="primary" @click="openEdit" style="margin:30px 0">
      编辑个人信息
    </button>
    <button plain @click="logout">退出登录</button>

    <!-- 编辑弹窗 -->
    <view class="popup-mask" v-show="showEdit" @click="closePopup"></view>
    <view class="popup-content" v-show="showEdit">
      <view class="edit-title">编辑信息</view>

      <!-- 上传头像 -->
      <view class="edit-avatar">
        <text>点击更换头像</text>
        <view class="avatar-box" @click="chooseAvatar">
          <image
            class="preview"
            :src="editForm.avatar || '/static/default-avatar.png'"
            mode="widthFix"
          ></image>
        </view>
      </view>

      <view class="edit-item">
        <text>用户名</text>
        <input v-model="editForm.username" />
      </view>
      <view class="edit-item">
        <text>手机号</text>
        <input v-model="editForm.phone" type="number" />
      </view>
      <view class="edit-item" v-if="user.userType === 1">
        <text>地址</text>
        <input v-model="editForm.address" />
      </view>
      <view class="edit-item" v-else>
        <text>工作单位</text>
        <input v-model="editForm.job" />
      </view>

      <view class="btns">
        <button plain @click="closePopup">取消</button>
        <button type="primary" @click="saveInfo">保存</button>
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
      showEdit: false,
      editForm: {
        username: '',
        phone: '',
        address: '',
        job: '',
        avatar: '' // 头像字段
      }
    }
  },
  onShow() {
    this.loadUserInfo()
  },
  methods: {
    async loadUserInfo() {
      const userId = uni.getStorageSync('userId')
      if (!userId) {
        uni.reLaunch({ url: '/pages/login/login' })
        return
      }

      try {
        const res = await request({
          url: `/user/get/${userId}`,
          method: 'GET'
        })

        if (res.code === 200 && res.data) {
          this.user = res.data
          uni.setStorageSync('user', res.data)
        }
      } catch (error) {
        console.error('获取用户信息失败', error)
      }
    },

    openEdit() {
      this.editForm = { ...this.user }
      this.showEdit = true
    },
    closePopup() {
      this.showEdit = false
    },

    // 选择头像
    chooseAvatar() {
      uni.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        success: (res) => {
          const tempFilePath = res.tempFilePaths[0]
          // 上传到 MinIO
          this.uploadAvatar(tempFilePath)
        }
      })
    },

    // 上传头像到后端
    async uploadAvatar(filePath) {
      uni.showLoading({ title: '上传中...' })

      try {
        const res = await uni.uploadFile({
          url: 'http://localhost:8080/file/upload/avatar', 
          filePath: filePath,
          name: 'file',
          header: {
            'Content-Type': 'multipart/form-data'
          }
        })

        uni.hideLoading()
        const data = JSON.parse(res.data)

        if (data.code === 200) {
          // 上传成功，把 URL 赋值给表单
          this.editForm.avatar = data.data
          uni.showToast({ title: '上传成功' })
        } else {
          uni.showToast({ title: data.msg || '上传失败', icon: 'none' })
        }
      } catch (error) {
        uni.hideLoading()
        uni.showToast({ title: '上传异常', icon: 'none' })
      }
    },

    // 保存（包含头像）
    async saveInfo() {
      try {
        const res = await request({
          url: 'user/update',
          method: 'PUT',
          data: {
            id: this.user.id,
            ...this.editForm
          }
        })

        if (res.code === 200) {
          this.loadUserInfo()
          this.closePopup()
          uni.showToast({ title: '保存成功' })
        } else {
          uni.showToast({ title: res.msg || '保存失败', icon: 'none' })
        }
      } catch (error) {
        console.error('保存失败', error)
        uni.showToast({ title: '保存异常', icon: 'none' })
      }
    },

    logout() {
      uni.clearStorageSync()
      uni.reLaunch({ url: '/pages/login/login' })
    }
  }
}
</script>

<style scoped>
.p15 { padding: 15px; }
.card { background: #fff; border-radius: 12px; padding: 20px; }
.avatar-wrapper { display: flex; justify-content: center; margin-bottom: 20px; }
.avatar { width: 100px; height: 100px; border-radius: 50%; background: #f5f5f5; }
.item { padding: 14px 0; border-bottom: 1px solid #f5f5f5; display: flex; justify-content: space-between; }
.label { color: #666; }

.popup-mask { position: fixed; top:0; left:0; width:100%; height:100%; background: rgba(0,0,0,0.5); z-index:99; }
.popup-content { position: fixed; top:50%; left:50%; transform:translate(-50%,-50%); width:80%; background:#fff; border-radius:12px; padding:25px; z-index:100; }
.edit-title { font-size: 18px; font-weight: bold; text-align: center; margin-bottom: 20px; }
.edit-avatar { text-align: center; margin-bottom: 20px; }
.avatar-box { display: inline-block; margin-top: 10px; }
.preview { width: 80px; height: 80px; border-radius: 50%; background: #f5f5f5; }
.edit-item { margin-bottom: 15px; }
.edit-item input { border: 1px solid #eee; padding: 8px; border-radius: 6px; margin-top: 6px; width: 100%; }
.btns { display: flex; justify-content: space-between; margin-top: 20px; }
.btns button { width: 48%; }
</style>