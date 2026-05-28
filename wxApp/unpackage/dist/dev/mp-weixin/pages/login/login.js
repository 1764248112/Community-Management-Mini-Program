"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_request = require("../../utils/request.js");
const _sfc_main = {
  data() {
    return {
      phone: "",
      pwd: ""
    };
  },
  methods: {
    async login() {
      if (!this.phone || !this.pwd)
        return common_vendor.index.showToast({ title: "信息不能为空", icon: "none" });
      let res = await utils_request.request({
        url: "user/login",
        method: "POST",
        data: {
          phoneNumber: this.phone,
          password: this.pwd
        }
      });
      if (res.code === 200) {
        common_vendor.index.setStorageSync("user", res.data);
        common_vendor.index.setStorageSync("userId", res.data.id);
        common_vendor.index.switchTab({ url: "/pages/index/index" });
      } else {
        common_vendor.index.showToast({ title: res.msg, icon: "none" });
      }
    },
    toRegister() {
      common_vendor.index.navigateTo({ url: "/pages/register/register" });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.phone,
    b: common_vendor.o(($event) => $data.phone = $event.detail.value),
    c: $data.pwd,
    d: common_vendor.o(($event) => $data.pwd = $event.detail.value),
    e: common_vendor.o((...args) => $options.login && $options.login(...args)),
    f: common_vendor.o((...args) => $options.toRegister && $options.toRegister(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-e4e4508d"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/login.js.map
