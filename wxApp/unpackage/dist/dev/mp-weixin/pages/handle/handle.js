"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_request = require("../../utils/request.js");
const _sfc_main = {
  data() {
    return {
      workList: [],
      statusArr: ["待处理", "处理中", "已完成"]
    };
  },
  onShow() {
    this.getWorkList();
  },
  methods: {
    async getWorkList() {
      let res = await utils_request.request({ url: "business/page" });
      this.workList = res.data.records || [];
    },
    getType(t) {
      return [, "报失", "报修", "问题反馈"][t];
    },
    getStatus(s) {
      return [, "待处理", "处理中", "已完成"][s];
    },
    getStatusClass(s) {
      if (s === 1)
        return "status-wait";
      if (s === 2)
        return "status-ing";
      if (s === 3)
        return "status-success";
      return "";
    },
    async editStatus(e, id) {
      let newStatus = Number(e.detail.value) + 1;
      await utils_request.request({
        url: "business/update",
        method: "PUT",
        data: {
          id,
          status: newStatus,
          handlerId: common_vendor.index.getStorageSync("userId")
        }
      });
      common_vendor.index.showToast({ title: "状态修改成功" });
      this.getWorkList();
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.f($data.workList, (item, k0, i0) => {
      return {
        a: common_vendor.t($options.getType(item.type)),
        b: common_vendor.t(item.content),
        c: common_vendor.t($options.getStatus(item.status)),
        d: common_vendor.n($options.getStatusClass(item.status)),
        e: item.status - 1,
        f: common_vendor.o(($event) => $options.editStatus($event, item.id), item.id),
        g: item.id
      };
    }),
    b: $data.statusArr,
    c: $data.workList.length === 0
  }, $data.workList.length === 0 ? {} : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-9c1b2250"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/handle/handle.js.map
