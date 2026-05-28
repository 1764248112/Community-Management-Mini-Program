"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_request = require("../../utils/request.js");
const _sfc_main = {
  data() {
    return {
      user: {},
      noticeList: []
    };
  },
  onShow() {
    this.user = common_vendor.index.getStorageSync("user");
    this.getNotice();
  },
  methods: {
    async getNotice() {
      let res = await utils_request.request({ url: "notice/page" });
      this.noticeList = res.data.records || [];
    },
    goFeedback() {
      common_vendor.index.navigateTo({ url: "/pages/feedback/feedback" });
    },
    goHandle() {
      common_vendor.index.navigateTo({ url: "/pages/handle/handle" });
    },
    goPublish() {
      common_vendor.index.navigateTo({ url: "/pages/publishNotice/publishNotice" });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.f($data.noticeList, (item, k0, i0) => {
      return {
        a: common_vendor.t(item.title),
        b: common_vendor.t(item.content),
        c: common_vendor.t(item.createTime),
        d: item.id
      };
    }),
    b: $data.user.userType === 1
  }, $data.user.userType === 1 ? {
    c: common_vendor.o((...args) => $options.goFeedback && $options.goFeedback(...args))
  } : {}, {
    d: $data.user.userType === 2
  }, $data.user.userType === 2 ? {
    e: common_vendor.o((...args) => $options.goHandle && $options.goHandle(...args)),
    f: common_vendor.o((...args) => $options.goPublish && $options.goPublish(...args))
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-1cf27b2a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
