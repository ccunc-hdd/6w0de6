const { ref, reactive, onMounted, computed, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, withModifiers, createTextVNode, createCommentVNode, toDisplayString, normalizeClass, normalizeStyle, unref  } = window.__HC_VUE__ || {};
import * as vant from '/vant-proxy.js';

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "mobile-list-container" };
const _hoisted_2 = { class: "ml-topbar" };
const _hoisted_3 = { class: "custom-title" };
const _hoisted_4 = { class: "custom-label" };
const _hoisted_5 = { class: "custom-label" };
const _hoisted_6 = { class: "custom-label" };
const _hoisted_7 = { class: "ml-drawer-head" };
const _hoisted_8 = { class: "ml-cat-list" };
const _hoisted_9 = ["onClick"];
const _hoisted_10 = {
  key: 0,
  class: "ml-cat-empty"
};
const _hoisted_11 = { class: "ml-drawer-head" };
const _hoisted_12 = { class: "ml-adv-body" };
const _hoisted_13 = { class: "ml-adv-field" };
const _hoisted_14 = { class: "ml-adv-field" };
const _hoisted_15 = { class: "ml-adv-field" };
const _hoisted_16 = { class: "ml-adv-field" };
const _hoisted_17 = { class: "ml-adv-field" };
const _hoisted_18 = { class: "ml-adv-field" };
const _hoisted_19 = { class: "ml-adv-actions" };
const tableName = 'lc_xg_scholarship';
const modelId = '373143969418317824';
// 默认无权，权限加载完成后再显示按钮

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const useMetadataStore = () => (window.__HC_STORES__ && window.__HC_STORES__["metadata"]) || { 
                    actions: {}, 
                    state: () => ({}),
                    getCategoryTree: () => Promise.resolve([]),
                    getDictAsync: () => Promise.resolve([])
                };
const DynamicRenderer = window.DynamicRenderer || (window.__HC_VUE__ ? window.__HC_VUE__.resolveComponent("DynamicRenderer") : "DynamicRenderer");
// --- Browser Console & Prototype Safeguards ---
(function() {
  // Safeguard v-charts Vue 2 properties in Vue 3
  if (typeof Object !== 'undefined' && !Object.prototype.hasOwnProperty('_watchers')) {
    try {
      Object.defineProperty(Object.prototype, '_watchers', {
        get() { return []; },
        configurable: true
      });
    } catch (e) {}
  }

  const patchConsole = (method) => {
    const original = console[method];
    if (!original) return;
    console[method] = function(...args) {
      const safeArgs = args.map(arg => {
        if (arg && typeof arg === 'object') {
          try {
            String(arg);
            return arg;
          } catch (e) {
            return '[Unconvertible Object]';
          }
        }
        return arg;
      });
      try {
        original.apply(console, safeArgs);
      } catch (err) {}
    };
  };
  patchConsole('warn');
  patchConsole('error');
})();


const metadataStore = useMetadataStore();
const dataList = ref([]);
const loading = ref(false);
const finished = ref(false);
const refreshing = ref(false);
const queryParams = reactive({
  apply_no: '',
  award_level: '',
  student_name: '',
  stu_no: '',
  award_name: '',
  academic_year: '',
  apply_status: '',
  public_status: '',
  pageNum: 1,
  pageSize: 20
});

// 通用工具：把树形选项展平（分类抽屉 / 选择器共用）
const flattenOptions = (list, depth) => {
  const out = [];
  (list || []).forEach(n => {
    out.push({ id: n.id, label: n.name || n.label || n.id, _depth: depth || 0 });
    if (n.children && n.children.length) out.push(...flattenOptions(n.children, (depth || 0) + 1));
  });
  return out;
};


const award_nameOptions = ref([]);
const category_idOptions = ref([]);
const award_levelOptions = ref([]);
const apply_statusOptions = ref([]);
const public_statusOptions = ref([]);

const showDetail = ref(false);
const currentId = ref(null);
const formMode = ref('view');

const modelPerm = reactive({
  loaded: false,
  canList: 0,
  canView: 0,
  canAdd: 0,
  canEdit: 0,
  canDelete: 0
});
const loadModelPermission = async () => {
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      Object.keys(modelPerm).forEach((key) => {
        if (key === 'loaded') return;
        if (res.data[key] !== undefined && res.data[key] !== null) {
          modelPerm[key] = Number(res.data[key]) === 1 ? 1 : 0;
        }
      });
      if (res.data.canList == null) {
        modelPerm.canList = Number(res.data.canView) === 1 ? 1 : 0;
      }
    }
  } catch (e) {
    console.error('加载模块权限失败:', e);
  } finally {
    modelPerm.loaded = true;
  }
};

const confirmVisible = ref(false);
const confirmMsg = ref('');
const confirmAction = ref(null);

onMounted(async () => {
  const appId = sessionStorage.getItem('App-Id');
  metadataStore.getCategoryTree(tableName + '_award_name', appId).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group'].includes('select')) {
      award_nameOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      award_nameOptions.value = data || [];
    }
  });
  metadataStore.getCategoryTree(tableName + '_category_id', appId).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group'].includes('cascader')) {
      category_idOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      category_idOptions.value = data || [];
    }
  });
  award_levelOptions.value = [{"id":"国家级","label":"国家级","name":"国家级"},{"id":"省级","label":"省级","name":"省级"},{"id":"校级","label":"校级","name":"校级"},{"id":"院级","label":"院级","name":"院级"}];
  apply_statusOptions.value = [{"id":"待提交","label":"待提交","name":"待提交"},{"id":"评审中","label":"评审中","name":"评审中"},{"id":"已通过","label":"已通过","name":"已通过"},{"id":"已驳回","label":"已驳回","name":"已驳回"},{"id":"已公示","label":"已公示","name":"已公示"}];
  public_statusOptions.value = [{"id":"未公示","label":"未公示","name":"未公示"},{"id":"公示中","label":"公示中","name":"公示中"},{"id":"公示无异议","label":"公示无异议","name":"公示无异议"},{"id":"公示有异议","label":"公示有异议","name":"公示有异议"}];
  await loadModelPermission();
  onRefresh();
});

/** 收集请求参数：空值不下发，范围字段拼为 begin,end */
const buildQueryParams = () => {
  const params = { pageNum: queryParams.pageNum, pageSize: queryParams.pageSize };
  if (queryParams.apply_no !== '' && queryParams.apply_no != null) params.apply_no = queryParams.apply_no;
  if (queryParams.award_level !== '' && queryParams.award_level != null) params.award_level = queryParams.award_level;
  if (queryParams.student_name !== '' && queryParams.student_name != null) params.student_name = queryParams.student_name;
  if (queryParams.stu_no !== '' && queryParams.stu_no != null) params.stu_no = queryParams.stu_no;
  if (queryParams.award_name !== '' && queryParams.award_name != null) params.award_name = queryParams.award_name;
  if (queryParams.academic_year !== '' && queryParams.academic_year != null) params.academic_year = queryParams.academic_year;
  if (queryParams.apply_status !== '' && queryParams.apply_status != null) params.apply_status = queryParams.apply_status;
  if (queryParams.public_status !== '' && queryParams.public_status != null) params.public_status = queryParams.public_status;
  return params;
};

const onLoad = async () => {
  loading.value = true;
  if (queryParams.pageNum === 1) {
    dataList.value = [];
    refreshing.value = false;
  }
  try {
    const res = await request({ url: `/lowCode/data/${tableName}/list`, method: 'get', params: buildQueryParams() });
    if (res.code === 200) {
      dataList.value.push(...res.rows);
      if (dataList.value.length >= res.total) finished.value = true;
      queryParams.pageNum++;
    }
  } finally {
    loading.value = false;
  }
};

const onSearch = () => {
  onRefresh();
};

const onRefresh = () => {
  // 已有请求在加载中（如首次 van-list 自动加载）时跳过，避免并发重复请求
  if (loading.value) {
    refreshing.value = false;
    return;
  }
  queryParams.pageNum = 1;
  finished.value = false;
  loading.value = true;
  onLoad();
};

const catDrawerVisible = ref(false);
const flatTreeOptions = computed(() => flattenOptions(award_levelOptions.value));
const selectCat = (id) => {
  queryParams.award_level = id;
  catDrawerVisible.value = false;
  onRefresh();
};

const advDrawerVisible = ref(false);
const showAwardNamePicker = ref(false);
const pickerColumnsAwardName = computed(() => flattenOptions(award_nameOptions.value).map(o => ({ text: o.label, value: o.id })));
const showApplyStatusPicker = ref(false);
const pickerColumnsApplyStatus = computed(() => flattenOptions(apply_statusOptions.value).map(o => ({ text: o.label, value: o.id })));
const showPublicStatusPicker = ref(false);
const pickerColumnsPublicStatus = computed(() => flattenOptions(public_statusOptions.value).map(o => ({ text: o.label, value: o.id })));
const applyAdvanced = () => {
  advDrawerVisible.value = false;
  onRefresh();
};
const resetAdvanced = () => {
  queryParams.student_name = '';
  queryParams.stu_no = '';
  queryParams.award_name = '';
  queryParams.academic_year = '';
  queryParams.apply_status = '';
  queryParams.public_status = '';
};


const handleAdd = () => {
  if (!modelPerm.loaded || modelPerm.canAdd !== 1) {
    vant.showToast('没有新增权限');
    return;
  }
  currentId.value = null;
  formMode.value = 'add';
  showDetail.value = true;
};

const handleView = (item) => {
  if (!modelPerm.loaded || modelPerm.canView !== 1) {
    vant.showToast('没有查看详情权限');
    return;
  }
  currentId.value = item.id;
  formMode.value = 'view';
  showDetail.value = true;
};

/** 详情弹窗内切换表单模式（如详情页点「编辑」） */
const handleSwitchMode = (mode) => {
  formMode.value = mode;
};

const handleUpdate = (item) => {
  if (!modelPerm.loaded || modelPerm.canEdit !== 1) {
    vant.showToast('没有修改权限');
    return;
  }
  currentId.value = item.id;
  formMode.value = 'edit';
  showDetail.value = true;
};

const handleDelete = (item) => {
  if (!modelPerm.loaded || modelPerm.canDelete !== 1) {
    vant.showToast('没有删除权限');
    return;
  }
  confirmMsg.value = '确定要删除该数据吗？';
  confirmAction.value = async () => {
    const res = await request({ url: `/lowCode/data/${tableName}/${item.id}`, method: 'delete' });
    if (res.code === 200) {
      const success = vant.showSuccessToast || vant.showToast || (vant.Toast ? vant.Toast.success : null);
      if (success) success('删除成功');
      onRefresh();
    }
  };
  confirmVisible.value = true;
};

const handleSubmit = (item) => {
  confirmMsg.value = '确认提交审核吗？';
  confirmAction.value = async () => {
    const res = await request({ url: '/api/lc/flow/submit', method: 'post', data: { modelId: 373143969418317824, recordId: item.id } });
    if (res.code === 200) {
      const success = vant.showSuccessToast || vant.showToast || (vant.Toast ? vant.Toast.success : null);
      if (success) success('提交成功');
      onRefresh();
    }
  };
  confirmVisible.value = true;
};

const onConfirmAction = () => {
  if (confirmAction.value) confirmAction.value();
};

const handleSuccess = () => {
  showDetail.value = false;
  onRefresh();
};

const getFormPath = () => {
  const path = `/dynamic/${tableName}/form`;
  const appId = sessionStorage.getItem('App-Id');
  const base = appId ? `/app/${appId}` : '';
  return `${base}/mobile${path}`;
};

const getLabel = (options, value) => {
  if (!options || !Array.isArray(options) || value === undefined || value === null) return value;
  const findItem = (list, val) => {
    for (const item of list) {
      if (String(item.id) === String(val)) return item;
      if (item.children && item.children.length > 0) {
        const found = findItem(item.children, val);
        if (found) return found;
      }
    }
    return null;
  };
  const item = findItem(options, value);
  return item ? item.name : value;
};

return (_ctx, _cache) => {
  const _component_van_search = resolveComponent("van-search");
  const _component_van_icon = resolveComponent("van-icon");
  const _component_van_button = resolveComponent("van-button");
  const _component_van_cell = resolveComponent("van-cell");
  const _component_van_list = resolveComponent("van-list");
  const _component_van_pull_refresh = resolveComponent("van-pull-refresh");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_picker = resolveComponent("van-picker");
  const _component_van_dialog = resolveComponent("van-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createVNode(_component_van_search, {
        modelValue: queryParams.apply_no,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((queryParams.apply_no) = $event)),
        placeholder: "请输入申请编号",
        onSearch: onSearch
      }, null, 8, ["modelValue"]),
      createElementVNode("div", {
        class: "ml-topbar-btn",
        onClick: _cache[1] || (_cache[1] = $event => (catDrawerVisible.value = true))
      }, [
        createVNode(_component_van_icon, { name: "apps-o" }),
        _cache[29] || (_cache[29] = createElementVNode("span", null, "分类", -1))
      ]),
      createElementVNode("div", {
        class: "ml-topbar-btn",
        onClick: _cache[2] || (_cache[2] = $event => (advDrawerVisible.value = true))
      }, [
        createVNode(_component_van_icon, { name: "filter-o" }),
        _cache[30] || (_cache[30] = createElementVNode("span", null, "筛选", -1))
      ])
    ]),
    createVNode(_component_van_pull_refresh, {
      modelValue: refreshing.value,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((refreshing).value = $event)),
      onRefresh: onRefresh
    }, {
      default: withCtx(() => [
        createVNode(_component_van_list, {
          loading: loading.value,
          "onUpdate:loading": _cache[4] || (_cache[4] = $event => ((loading).value = $event)),
          finished: finished.value,
          "finished-text": "没有更多了",
          onLoad: onLoad
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(dataList.value, (item) => {
              return (openBlock(), createBlock(_component_van_cell, {
                key: item.id,
                class: "list-item",
                onClick: $event => (handleView(item))
              }, {
                title: withCtx(() => [
                  createElementVNode("span", _hoisted_3, toDisplayString(item.apply_no || '业务单据'), 1)
                ]),
                label: withCtx(() => [
                  createElementVNode("div", _hoisted_4, "学生姓名: " + toDisplayString(item.student_name || '无'), 1),
                  createElementVNode("div", _hoisted_5, "学号: " + toDisplayString(item.stu_no || '无'), 1),
                  createElementVNode("div", _hoisted_6, "奖项名称: " + toDisplayString(getLabel(award_nameOptions.value, item.award_name) || '无'), 1)
                ]),
                value: withCtx(() => [
                  createElementVNode("div", {
                    class: "item-ops",
                    onClick: _cache[3] || (_cache[3] = withModifiers(() => {}, ["stop"]))
                  }, [
                    (modelPerm.canEdit === 1)
                      ? (openBlock(), createBlock(_component_van_button, {
                          key: 0,
                          size: "mini",
                          type: "primary",
                          plain: "",
                          onClick: $event => (handleUpdate(item))
                        }, {
                          default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["onClick"]))
                      : createCommentVNode("", true),
                    (modelPerm.canDelete === 1)
                      ? (openBlock(), createBlock(_component_van_button, {
                          key: 1,
                          size: "mini",
                          type: "danger",
                          plain: "",
                          onClick: $event => (handleDelete(item))
                        }, {
                          default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["onClick"]))
                      : createCommentVNode("", true),
                    (modelPerm.canEdit === 1 && (item.audit_status == '0' || !item.audit_status))
                      ? (openBlock(), createBlock(_component_van_button, {
                          key: 2,
                          size: "mini",
                          type: "success",
                          plain: "",
                          onClick: $event => (handleSubmit(item))
                        }, {
                          default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                            createTextVNode("提交审核", -1)
                          ]))]),
                          _: 1
                        }, 8, ["onClick"]))
                      : createCommentVNode("", true)
                  ])
                ]),
                _: 2
              }, 1032, ["onClick"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["loading", "finished"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    (modelPerm.canAdd === 1)
      ? (openBlock(), createBlock(_component_van_button, {
          key: 0,
          icon: "plus",
          type: "primary",
          round: "",
          class: "add-btn",
          onClick: handleAdd
        }))
      : createCommentVNode("", true),
    createVNode(_component_van_popup, {
      show: catDrawerVisible.value,
      "onUpdate:show": _cache[8] || (_cache[8] = $event => ((catDrawerVisible).value = $event)),
      position: "left",
      style: { width: '78%', height: '100%' }
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_7, [
          _cache[34] || (_cache[34] = createElementVNode("span", null, "分类筛选", -1)),
          createVNode(_component_van_icon, {
            name: "cross",
            onClick: _cache[6] || (_cache[6] = $event => (catDrawerVisible.value = false))
          })
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("div", {
            class: normalizeClass(["ml-cat-item", { active: queryParams.award_level === '' }]),
            onClick: _cache[7] || (_cache[7] = $event => (selectCat('')))
          }, "全部", 2),
          (openBlock(true), createElementBlock(Fragment, null, renderList(flatTreeOptions.value, (cat) => {
            return (openBlock(), createElementBlock("div", {
              key: cat.id,
              class: normalizeClass(["ml-cat-item", { active: String(queryParams.award_level) === String(cat.id) }]),
              style: normalizeStyle({ paddingLeft: (14 + cat._depth * 16) + 'px' }),
              onClick: $event => (selectCat(cat.id))
            }, toDisplayString(cat.label), 15, _hoisted_9))
          }), 128)),
          (!flatTreeOptions.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_10, "暂无分类数据"))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: advDrawerVisible.value,
      "onUpdate:show": _cache[25] || (_cache[25] = $event => ((advDrawerVisible).value = $event)),
      position: "right",
      style: { width: '86%', height: '100%' }
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_11, [
          _cache[35] || (_cache[35] = createElementVNode("span", null, "高级查询", -1)),
          createVNode(_component_van_icon, {
            name: "cross",
            onClick: _cache[9] || (_cache[9] = $event => (advDrawerVisible.value = false))
          })
        ]),
        createElementVNode("div", _hoisted_12, [
          createElementVNode("div", _hoisted_13, [
            _cache[36] || (_cache[36] = createElementVNode("div", { class: "ml-adv-label" }, "学生姓名", -1)),
            createVNode(_component_van_field, {
              modelValue: queryParams.student_name,
              "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((queryParams.student_name) = $event)),
              placeholder: "请输入学生姓名"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_14, [
            _cache[37] || (_cache[37] = createElementVNode("div", { class: "ml-adv-label" }, "学号", -1)),
            createVNode(_component_van_field, {
              modelValue: queryParams.stu_no,
              "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((queryParams.stu_no) = $event)),
              placeholder: "请输入学号"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_15, [
            _cache[38] || (_cache[38] = createElementVNode("div", { class: "ml-adv-label" }, "奖项名称", -1)),
            createVNode(_component_van_field, {
              "model-value": getLabel(award_nameOptions.value, queryParams.award_name),
              readonly: "",
              "is-link": "",
              placeholder: "请选择奖项名称",
              onClick: _cache[12] || (_cache[12] = $event => (showAwardNamePicker.value = true))
            }, null, 8, ["model-value"])
          ]),
          createVNode(_component_van_popup, {
            show: showAwardNamePicker.value,
            "onUpdate:show": _cache[15] || (_cache[15] = $event => ((showAwardNamePicker).value = $event)),
            position: "bottom",
            round: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_van_picker, {
                columns: pickerColumnsAwardName.value,
                title: '选择奖项名称',
                onConfirm: _cache[13] || (_cache[13] = (val) => { queryParams.award_name = val.selectedValues[0]; showAwardNamePicker.value = false; }),
                onCancel: _cache[14] || (_cache[14] = $event => (showAwardNamePicker.value = false))
              }, null, 8, ["columns"])
            ]),
            _: 1
          }, 8, ["show"]),
          createElementVNode("div", _hoisted_16, [
            _cache[39] || (_cache[39] = createElementVNode("div", { class: "ml-adv-label" }, "申请学年", -1)),
            createVNode(_component_van_field, {
              modelValue: queryParams.academic_year,
              "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((queryParams.academic_year) = $event)),
              placeholder: "请输入申请学年"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_17, [
            _cache[40] || (_cache[40] = createElementVNode("div", { class: "ml-adv-label" }, "申请状态", -1)),
            createVNode(_component_van_field, {
              "model-value": getLabel(apply_statusOptions.value, queryParams.apply_status),
              readonly: "",
              "is-link": "",
              placeholder: "请选择申请状态",
              onClick: _cache[17] || (_cache[17] = $event => (showApplyStatusPicker.value = true))
            }, null, 8, ["model-value"])
          ]),
          createVNode(_component_van_popup, {
            show: showApplyStatusPicker.value,
            "onUpdate:show": _cache[20] || (_cache[20] = $event => ((showApplyStatusPicker).value = $event)),
            position: "bottom",
            round: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_van_picker, {
                columns: pickerColumnsApplyStatus.value,
                title: '选择申请状态',
                onConfirm: _cache[18] || (_cache[18] = (val) => { queryParams.apply_status = val.selectedValues[0]; showApplyStatusPicker.value = false; }),
                onCancel: _cache[19] || (_cache[19] = $event => (showApplyStatusPicker.value = false))
              }, null, 8, ["columns"])
            ]),
            _: 1
          }, 8, ["show"]),
          createElementVNode("div", _hoisted_18, [
            _cache[41] || (_cache[41] = createElementVNode("div", { class: "ml-adv-label" }, "公示状态", -1)),
            createVNode(_component_van_field, {
              "model-value": getLabel(public_statusOptions.value, queryParams.public_status),
              readonly: "",
              "is-link": "",
              placeholder: "请选择公示状态",
              onClick: _cache[21] || (_cache[21] = $event => (showPublicStatusPicker.value = true))
            }, null, 8, ["model-value"])
          ]),
          createVNode(_component_van_popup, {
            show: showPublicStatusPicker.value,
            "onUpdate:show": _cache[24] || (_cache[24] = $event => ((showPublicStatusPicker).value = $event)),
            position: "bottom",
            round: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_van_picker, {
                columns: pickerColumnsPublicStatus.value,
                title: '选择公示状态',
                onConfirm: _cache[22] || (_cache[22] = (val) => { queryParams.public_status = val.selectedValues[0]; showPublicStatusPicker.value = false; }),
                onCancel: _cache[23] || (_cache[23] = $event => (showPublicStatusPicker.value = false))
              }, null, 8, ["columns"])
            ]),
            _: 1
          }, 8, ["show"]),
          createElementVNode("div", _hoisted_19, [
            createVNode(_component_van_button, {
              block: "",
              plain: "",
              onClick: resetAdvanced
            }, {
              default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                createTextVNode("重置", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_van_button, {
              block: "",
              type: "primary",
              onClick: applyAdvanced
            }, {
              default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                createTextVNode("查询", -1)
              ]))]),
              _: 1
            })
          ])
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: showDetail.value,
      "onUpdate:show": _cache[27] || (_cache[27] = $event => ((showDetail).value = $event)),
      position: "right",
      style: { width: '100%', height: '100%' }
    }, {
      default: withCtx(() => [
        (showDetail.value)
          ? (openBlock(), createBlock(unref(DynamicRenderer), {
              key: 0,
              path: getFormPath(),
              id: currentId.value,
              mode: formMode.value,
              onSuccess: handleSuccess,
              onCancel: _cache[26] || (_cache[26] = $event => (showDetail.value = false)),
              onSwitchMode: handleSwitchMode
            }, null, 8, ["path", "id", "mode"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_dialog, {
      show: confirmVisible.value,
      "onUpdate:show": _cache[28] || (_cache[28] = $event => ((confirmVisible).value = $event)),
      title: "提示",
      message: confirmMsg.value,
      "show-cancel-button": "",
      onConfirm: onConfirmAction
    }, null, 8, ["show", "message"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-c20e211e"]]);

export { Page, Page as default };
