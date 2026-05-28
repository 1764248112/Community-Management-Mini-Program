"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_request = require("../../utils/request.js");
const _sfc_main = {
  data() {
    return {
      typeArr: ["报失", "报修", "问题反馈"],
      typeIndex: 0,
      content: "",
      user: {}
    };
  },
  onLoad() {
    this.user = common_vendor.index.getStorageSync("user");
  },
  methods: {
    typeChange(e) {
      this.typeIndex = e.detail.value;
    },
    async submit() {
      if (!this.content) {
        return common_vendor.index.showToast({ title: "请填写问题描述", icon: "none" });
      }
      let params = {
        userId: this.user.id,
        type: Number(this.typeIndex) + 1,
        content: this.content,
        status: 1
      };
      let res = await utils_request.request({
        url: "business/add",
        method: "POST",
        data: params
      });
      if (res.code === 200) {
        common_vendor.index.showToast({ title: "提交成功" });
        setTimeout(() => common_vendor.index.navigateBack(), 1200);
      } else {
        common_vendor.index.showToast({ title: res.msg || "提交失败", icon: "none" });
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($data.typeArr[$data.typeIndex]),
    b: $data.typeArr,
    c: common_vendor.o((...args) => $options.typeChange && $options.typeChange(...args)),
    d: $data.content,
    e: common_vendor.o(($event) => $data.content = $event.detail.value),
    f: common_vendor.o((...args) => $options.submit && $options.submit(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-a24b82f2"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/feedback/feedback.js.map
