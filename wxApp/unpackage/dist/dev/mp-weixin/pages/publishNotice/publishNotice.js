"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_request = require("../../utils/request.js");
const _sfc_main = {
  data() {
    return {
      title: "",
      content: "",
      user: {}
    };
  },
  onLoad() {
    this.user = common_vendor.index.getStorageSync("user");
  },
  methods: {
    async publish() {
      if (!this.title || !this.content) {
        return common_vendor.index.showToast({ title: "标题和内容不能为空", icon: "none" });
      }
      let params = {
        title: this.title,
        content: this.content,
        publisherId: this.user.id
      };
      let res = await utils_request.request({
        url: "notice/add",
        method: "POST",
        data: params
      });
      if (res.code === 200) {
        common_vendor.index.showToast({ title: "发布成功" });
        setTimeout(() => common_vendor.index.navigateBack(), 1200);
      } else {
        common_vendor.index.showToast({ title: res.msg || "发布失败", icon: "none" });
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.title,
    b: common_vendor.o(($event) => $data.title = $event.detail.value),
    c: $data.content,
    d: common_vendor.o(($event) => $data.content = $event.detail.value),
    e: common_vendor.o((...args) => $options.publish && $options.publish(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-b0111de0"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/publishNotice/publishNotice.js.map
