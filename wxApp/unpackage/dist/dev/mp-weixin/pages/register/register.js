"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_request = require("../../utils/request.js");
const _sfc_main = {
  data() {
    return {
      username: "",
      phone: "",
      pwd: "",
      userType: 1
    };
  },
  methods: {
    changeType(e) {
      this.userType = Number(e.detail.value);
    },
    async register() {
      if (!this.username || !this.phone || !this.pwd) {
        return common_vendor.index.showToast({ title: "请填写完整信息", icon: "none" });
      }
      let res = await utils_request.request({
        url: "user/save",
        method: "POST",
        data: {
          username: this.username,
          password: this.pwd,
          phone: this.phone,
          userType: this.userType
        }
      });
      if (res.code === 200) {
        common_vendor.index.showToast({ title: "注册成功" });
        setTimeout(() => {
          common_vendor.index.navigateBack();
        }, 1200);
      } else {
        common_vendor.index.showToast({ title: res.msg || "注册失败", icon: "none" });
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.username,
    b: common_vendor.o(($event) => $data.username = $event.detail.value),
    c: $data.phone,
    d: common_vendor.o(($event) => $data.phone = $event.detail.value),
    e: $data.pwd,
    f: common_vendor.o(($event) => $data.pwd = $event.detail.value),
    g: $data.userType === 1,
    h: $data.userType === 2,
    i: common_vendor.o((...args) => $options.changeType && $options.changeType(...args)),
    j: common_vendor.o((...args) => $options.register && $options.register(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-bac4a35d"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/register/register.js.map
