"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_request = require("../../utils/request.js");
const _sfc_main = {
  data() {
    return {
      user: {},
      showEdit: false,
      editForm: {
        username: "",
        phone: "",
        address: "",
        job: "",
        avatar: ""
        // 头像字段
      }
    };
  },
  onShow() {
    this.loadUserInfo();
  },
  methods: {
    async loadUserInfo() {
      const userId = common_vendor.index.getStorageSync("userId");
      if (!userId) {
        common_vendor.index.reLaunch({ url: "/pages/login/login" });
        return;
      }
      try {
        const res = await utils_request.request({
          url: `/user/get/${userId}`,
          method: "GET"
        });
        if (res.code === 200 && res.data) {
          this.user = res.data;
          common_vendor.index.setStorageSync("user", res.data);
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/profile/profile.vue:122", "获取用户信息失败", error);
      }
    },
    openEdit() {
      this.editForm = { ...this.user };
      this.showEdit = true;
    },
    closePopup() {
      this.showEdit = false;
    },
    // 选择头像
    chooseAvatar() {
      common_vendor.index.chooseImage({
        count: 1,
        sizeType: ["compressed"],
        success: (res) => {
          const tempFilePath = res.tempFilePaths[0];
          this.uploadAvatar(tempFilePath);
        }
      });
    },
    // 上传头像到后端
    async uploadAvatar(filePath) {
      common_vendor.index.showLoading({ title: "上传中..." });
      try {
        const res = await common_vendor.index.uploadFile({
          url: "http://localhost:8080/file/upload/avatar",
          filePath,
          name: "file",
          header: {
            "Content-Type": "multipart/form-data"
          }
        });
        common_vendor.index.hideLoading();
        const data = JSON.parse(res.data);
        if (data.code === 200) {
          this.editForm.avatar = data.data;
          common_vendor.index.showToast({ title: "上传成功" });
        } else {
          common_vendor.index.showToast({ title: data.msg || "上传失败", icon: "none" });
        }
      } catch (error) {
        common_vendor.index.hideLoading();
        common_vendor.index.showToast({ title: "上传异常", icon: "none" });
      }
    },
    // 保存（包含头像）
    async saveInfo() {
      try {
        const res = await utils_request.request({
          url: "user/update",
          method: "PUT",
          data: {
            id: this.user.id,
            ...this.editForm
          }
        });
        if (res.code === 200) {
          this.loadUserInfo();
          this.closePopup();
          common_vendor.index.showToast({ title: "保存成功" });
        } else {
          common_vendor.index.showToast({ title: res.msg || "保存失败", icon: "none" });
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/profile/profile.vue:197", "保存失败", error);
        common_vendor.index.showToast({ title: "保存异常", icon: "none" });
      }
    },
    logout() {
      common_vendor.index.clearStorageSync();
      common_vendor.index.reLaunch({ url: "/pages/login/login" });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.user.avatar || "/static/default-avatar.png",
    b: common_vendor.t($data.user.username),
    c: common_vendor.t($data.user.phone),
    d: common_vendor.t($data.user.userType === 1 ? "业主" : "物业工作人员"),
    e: $data.user.userType === 1
  }, $data.user.userType === 1 ? {
    f: common_vendor.t($data.user.address || "未填写")
  } : {
    g: common_vendor.t($data.user.job || "未填写")
  }, {
    h: common_vendor.o((...args) => $options.openEdit && $options.openEdit(...args)),
    i: common_vendor.o((...args) => $options.logout && $options.logout(...args)),
    j: $data.showEdit,
    k: common_vendor.o((...args) => $options.closePopup && $options.closePopup(...args)),
    l: $data.editForm.avatar || "/static/default-avatar.png",
    m: common_vendor.o((...args) => $options.chooseAvatar && $options.chooseAvatar(...args)),
    n: $data.editForm.username,
    o: common_vendor.o(($event) => $data.editForm.username = $event.detail.value),
    p: $data.editForm.phone,
    q: common_vendor.o(($event) => $data.editForm.phone = $event.detail.value),
    r: $data.user.userType === 1
  }, $data.user.userType === 1 ? {
    s: $data.editForm.address,
    t: common_vendor.o(($event) => $data.editForm.address = $event.detail.value)
  } : {
    v: $data.editForm.job,
    w: common_vendor.o(($event) => $data.editForm.job = $event.detail.value)
  }, {
    x: common_vendor.o((...args) => $options.closePopup && $options.closePopup(...args)),
    y: common_vendor.o((...args) => $options.saveInfo && $options.saveInfo(...args)),
    z: $data.showEdit
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-dd383ca2"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/profile/profile.js.map
