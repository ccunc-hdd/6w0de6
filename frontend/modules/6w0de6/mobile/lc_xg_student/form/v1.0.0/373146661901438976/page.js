const { computed, ref, reactive, onMounted, resolveComponent, openBlock, createElementBlock, createVNode, withCtx, createBlock, createTextVNode, createCommentVNode  } = window.__HC_VUE__ || {};
const { useRouter, useRoute  } = window.__HC_VUE_ROUTER__ || {};
import * as vant from '/vant-proxy.js';

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "mobile-form-container form-double-bg" };
const _hoisted_2 = {
  key: 0,
  style: {"margin":"16px"}
};
const modelId = '373143771489112064';
const tableName = 'lc_xg_student';

const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: undefined },
  mode: { type: String, default: undefined }
},
  emits: ['success', 'cancel', 'switch-mode'],
  setup(__props, { emit: __emit }) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const useMetadataStore = () => (window.__HC_STORES__ && window.__HC_STORES__["metadata"]) || { 
                    actions: {}, 
                    state: () => ({}),
                    getCategoryTree: () => Promise.resolve([]),
                    getDictAsync: () => Promise.resolve([])
                };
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


const props = __props;

const router = useRouter();
const route = useRoute();
const emit = __emit;

const currentMode = computed(() => props.mode || route.query?.mode || 'add');
const currentId = computed(() => props.id || route.query?.id);
const isReadOnly = computed(() => ['view', 'audit'].includes(currentMode.value));
const modeText = computed(() => {
  const map = { add: '新增', edit: '修改', view: '详情', audit: '审核' };
  return map[currentMode.value] || '表单';
});

const metadataStore = useMetadataStore();
const submitLoading = ref(false);
const appId = sessionStorage.getItem('App-Id');
// 默认无权，权限加载完成后再显示提交按钮
const modelPerm = reactive({
  loaded: false,
  canView: 0,
  canAdd: 0,
  canEdit: 0
});
const loadModelPermission = async () => {
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      modelPerm.canView = Number(res.data.canView) === 1 ? 1 : 0;
      modelPerm.canAdd = Number(res.data.canAdd) === 1 ? 1 : 0;
      modelPerm.canEdit = Number(res.data.canEdit) === 1 ? 1 : 0;
    }
  } catch (e) {
    console.error('加载模块权限失败:', e);
  } finally {
    modelPerm.loaded = true;
  }
};
const canSubmit = computed(() => {
  if (!modelPerm.loaded || isReadOnly.value) return false;
  if (currentMode.value === 'edit') return modelPerm.canEdit === 1;
  return modelPerm.canAdd === 1;
});
const refreshing = ref(false);
const showPreview = ref(false);
const previewImages = ref([]);
const errorVisible = ref(false);
const errorMsg = ref('');

const genderOptions = ref([]);
const showgenderPicker = ref(false);
const showbirth_datePicker = ref(false);
const political_statusOptions = ref([]);
const showpolitical_statusPicker = ref(false);
const collegeOptions = ref([]);
const showcollegePicker = ref(false);
const gradeOptions = ref([]);
const showgradePicker = ref(false);
const stu_statusOptions = ref([]);
const showstu_statusPicker = ref(false);
const showenroll_datePicker = ref(false);

const form = reactive({
  stu_no: undefined,
  stu_name: undefined,
  gender: undefined,
  birth_date: undefined,
  political_status: undefined,
  nation: undefined,
  id_card: undefined,
  phone: undefined,
  college: undefined,
  major: undefined,
  grade: undefined,
  class_name: undefined,
  dorm_building: undefined,
  stu_status: undefined,
  enroll_date: undefined,
  home_address: undefined,
  specialty: undefined,
  remark: undefined,
  family_list: undefined,
  change_list: undefined,
  dorm_info: undefined,
});

onMounted(async () => {
  await loadModelPermission();
  loadOptions();
  if (currentId.value && currentMode.value !== 'add') {
    loadDetail();
  }
});

const loadOptions = async () => {
  const promises = [];
  genderOptions.value = [{"id":"男","label":"男","name":"男"},{"id":"女","label":"女","name":"女"}];
  promises.push(metadataStore.getCategoryTree('lc_xg_student_political_status', appId).then(data => {
    political_statusOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
  }));
  promises.push(metadataStore.getCategoryTree('lc_xg_student_college', appId).then(data => {
    collegeOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
  }));
  gradeOptions.value = [{"id":"2022级","label":"2022级","name":"2022级"},{"id":"2023级","label":"2023级","name":"2023级"},{"id":"2024级","label":"2024级","name":"2024级"},{"id":"2025级","label":"2025级","name":"2025级"}];
  stu_statusOptions.value = [{"id":"在读","label":"在读","name":"在读"},{"id":"休学","label":"休学","name":"休学"},{"id":"退学","label":"退学","name":"退学"},{"id":"毕业","label":"毕业","name":"毕业"},{"id":"保留学籍","label":"保留学籍","name":"保留学籍"}];
  await Promise.all(promises);
};

const onRefresh = async () => {
  await loadOptions();
  if (currentId.value && currentMode.value !== 'add') {
    await loadDetail();
  }
  refreshing.value = false;
  // `showToast` handled correctly internally by project framework
};

const safeJsonParse = (str) => {
  if (!str) return [];
  try {
    const trimmed = str.trim();
    if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
      const processedStr = trimmed
        .replace(/:\s*(-?\d{15,})(?=\s*[,}\]])/g, ': "$1"')
        .replace(/([\[,]\s*)(-?\d{15,})(?=\s*[,}\]])/g, '$1"$2"');
      return JSON.parse(processedStr);
    }
    return trimmed;
  } catch (e) {
    try {
      return JSON.parse(str);
    } catch (err) {
      return [];
    }
  }
};

const parseFiles = (val) => {
  if (!val) return [];
  let list = [];
  if (typeof val === 'string') {
    if (val.startsWith('[')) {
      try { list = safeJsonParse(val); } catch (e) { list = []; }
    } else {
      list = val.split(',').filter(Boolean).map(i => ({ id: i }));
    }
  } else {
    list = Array.isArray(val) ? val : [val];
  }
  return list.map(i => {
    const obj = typeof i === 'object' ? { ...i } : { id: i };
    return obj;
  });
};

const loadDetail = async () => {
  const res = await request({ url: `/lowCode/data/${tableName}/${currentId.value}`, method: 'get' });
  if (res.code === 200 && res.data) {
    const row = res.data;
    const attachmentFiles = parseFiles(row.attachment);
    for (const f of attachmentFiles) {
      if (f.id) {
        f.url = ((window.__HC_BASE_API__ || '') || '') + '/lowCode/file/preview?id=' + f.id;
      }
      f.status = 'done';
    }
    row.attachment = attachmentFiles;
    Object.assign(form, row);
  }
};

const onSubmit = async () => {
  const requiredPerm = currentMode.value === 'edit' ? modelPerm.canEdit : modelPerm.canAdd;
  if (!modelPerm.loaded || requiredPerm !== 1) {
    vant.showToast(currentMode.value === 'edit' ? '没有修改权限' : '没有新增权限');
    return;
  }
  submitLoading.value = true;
  try {
    const isEdit = currentMode.value === 'edit';
    const postData = reactive({ ...form });
    if (Array.isArray(postData.attachment)) {
      postData.attachment = postData.attachment.map(f => f.id || f).filter(Boolean).join(',');
    }
    const res = await request({
      url: isEdit ? `/lowCode/data/${tableName}/${currentId.value}` : `/lowCode/data/${tableName}`,
      method: isEdit ? 'put' : 'post',
      data: postData
    });
    if (res.code === 200) {
      const success = vant.showSuccessToast || vant.showToast || (vant.Toast ? vant.Toast.success : null);
      if (success) success('保存成功');
      emit('success');
      if (!props.mode) router.back();
    }
  } catch (error) {
    console.error(error);
    errorMsg.value = error.message || '保存失败';
    errorVisible.value = true;
  } finally {
    submitLoading.value = false;
  }
};

const onBack = () => {
  if (props.mode) emit('cancel');
  else router.back();
};

const handleEdit = () => {
  if (!modelPerm.loaded || modelPerm.canEdit !== 1) {
    vant.showToast('没有修改权限');
    return;
  }
  emit('switch-mode', 'edit');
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
  const _component_van_button = resolveComponent("van-button");
  const _component_van_nav_bar = resolveComponent("van-nav-bar");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_picker = resolveComponent("van-picker");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_van_date_picker = resolveComponent("van-date-picker");
  const _component_van_cell_group = resolveComponent("van-cell-group");
  const _component_van_form = resolveComponent("van-form");
  const _component_van_pull_refresh = resolveComponent("van-pull-refresh");
  const _component_van_image_preview = resolveComponent("van-image-preview");
  const _component_van_dialog = resolveComponent("van-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_van_nav_bar, {
      title: modeText.value,
      "left-arrow": "",
      onClickLeft: onBack
    }, {
      right: withCtx(() => [
        (currentMode.value === 'view' && modelPerm.canEdit === 1)
          ? (openBlock(), createBlock(_component_van_button, {
              key: 0,
              size: "small",
              type: "primary",
              plain: "",
              onClick: handleEdit
            }, {
              default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                createTextVNode("编辑", -1)
              ]))]),
              _: 1
            }))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["title"]),
    createVNode(_component_van_pull_refresh, {
      modelValue: refreshing.value,
      "onUpdate:modelValue": _cache[42] || (_cache[42] = $event => ((refreshing).value = $event)),
      onRefresh: onRefresh,
      style: {"min-height":"calc(100vh - 46px)"}
    }, {
      default: withCtx(() => [
        createVNode(_component_van_form, {
          onSubmit: onSubmit,
          class: "custom-form"
        }, {
          default: withCtx(() => [
            createVNode(_component_van_cell_group, {
              inset: "",
              class: "form-group"
            }, {
              default: withCtx(() => [
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.stu_no,
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((form.stu_no) = $event)),
                  label: "学号",
                  placeholder: "请输入学号",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.stu_name,
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((form.stu_name) = $event)),
                  label: "姓名",
                  placeholder: "请输入姓名",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "性别",
                  "model-value": getLabel(genderOptions.value, form.gender),
                  placeholder: "请选择性别",
                  onClick: _cache[2] || (_cache[2] = $event => (!isReadOnly.value && (showgenderPicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showgenderPicker.value,
                  "onUpdate:show": _cache[5] || (_cache[5] = $event => ((showgenderPicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: genderOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[3] || (_cache[3] = (val) => { form.gender = val.selectedValues[0]; showgenderPicker.value = false; }),
                      onCancel: _cache[4] || (_cache[4] = $event => (showgenderPicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "出生日期",
                  "model-value": form.birth_date,
                  placeholder: "请选择出生日期",
                  onClick: _cache[6] || (_cache[6] = $event => (!isReadOnly.value && (showbirth_datePicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showbirth_datePicker.value,
                  "onUpdate:show": _cache[9] || (_cache[9] = $event => ((showbirth_datePicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_date_picker, {
                      type: "date",
                      title: "选择日期",
                      "model-value": form.birth_date ? String(form.birth_date).substring(0, 10).split('-') : undefined,
                      onConfirm: _cache[7] || (_cache[7] = (val) => { form.birth_date = val.selectedValues.join('-'); showbirth_datePicker.value = false; }),
                      onCancel: _cache[8] || (_cache[8] = $event => (showbirth_datePicker.value = false))
                    }, null, 8, ["model-value"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "政治面貌",
                  "model-value": getLabel(political_statusOptions.value, form.political_status),
                  placeholder: "请选择政治面貌",
                  onClick: _cache[10] || (_cache[10] = $event => (!isReadOnly.value && (showpolitical_statusPicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showpolitical_statusPicker.value,
                  "onUpdate:show": _cache[13] || (_cache[13] = $event => ((showpolitical_statusPicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: political_statusOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[11] || (_cache[11] = (val) => { form.political_status = val.selectedValues[0]; showpolitical_statusPicker.value = false; }),
                      onCancel: _cache[12] || (_cache[12] = $event => (showpolitical_statusPicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.nation,
                  "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((form.nation) = $event)),
                  label: "民族",
                  placeholder: "请输入民族",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.id_card,
                  "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((form.id_card) = $event)),
                  label: "身份证号",
                  placeholder: "请输入身份证号",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.phone,
                  "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((form.phone) = $event)),
                  label: "联系电话",
                  placeholder: "请输入联系电话",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "学院",
                  "model-value": getLabel(collegeOptions.value, form.college),
                  placeholder: "请选择学院",
                  onClick: _cache[17] || (_cache[17] = $event => (!isReadOnly.value && (showcollegePicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showcollegePicker.value,
                  "onUpdate:show": _cache[20] || (_cache[20] = $event => ((showcollegePicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: collegeOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[18] || (_cache[18] = (val) => { form.college = val.selectedValues[0]; showcollegePicker.value = false; }),
                      onCancel: _cache[19] || (_cache[19] = $event => (showcollegePicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.major,
                  "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((form.major) = $event)),
                  label: "专业",
                  placeholder: "请输入专业",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "年级",
                  "model-value": getLabel(gradeOptions.value, form.grade),
                  placeholder: "请选择年级",
                  onClick: _cache[22] || (_cache[22] = $event => (!isReadOnly.value && (showgradePicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showgradePicker.value,
                  "onUpdate:show": _cache[25] || (_cache[25] = $event => ((showgradePicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: gradeOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[23] || (_cache[23] = (val) => { form.grade = val.selectedValues[0]; showgradePicker.value = false; }),
                      onCancel: _cache[24] || (_cache[24] = $event => (showgradePicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.class_name,
                  "onUpdate:modelValue": _cache[26] || (_cache[26] = $event => ((form.class_name) = $event)),
                  label: "班级",
                  placeholder: "请输入班级",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.dorm_building,
                  "onUpdate:modelValue": _cache[27] || (_cache[27] = $event => ((form.dorm_building) = $event)),
                  label: "宿舍楼",
                  placeholder: "请输入宿舍楼",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "学籍状态",
                  "model-value": getLabel(stu_statusOptions.value, form.stu_status),
                  placeholder: "请选择学籍状态",
                  onClick: _cache[28] || (_cache[28] = $event => (!isReadOnly.value && (showstu_statusPicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showstu_statusPicker.value,
                  "onUpdate:show": _cache[31] || (_cache[31] = $event => ((showstu_statusPicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: stu_statusOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[29] || (_cache[29] = (val) => { form.stu_status = val.selectedValues[0]; showstu_statusPicker.value = false; }),
                      onCancel: _cache[30] || (_cache[30] = $event => (showstu_statusPicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "入学日期",
                  "model-value": form.enroll_date,
                  placeholder: "请选择入学日期",
                  onClick: _cache[32] || (_cache[32] = $event => (!isReadOnly.value && (showenroll_datePicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showenroll_datePicker.value,
                  "onUpdate:show": _cache[35] || (_cache[35] = $event => ((showenroll_datePicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_date_picker, {
                      type: "date",
                      title: "选择日期",
                      "model-value": form.enroll_date ? String(form.enroll_date).substring(0, 10).split('-') : undefined,
                      onConfirm: _cache[33] || (_cache[33] = (val) => { form.enroll_date = val.selectedValues.join('-'); showenroll_datePicker.value = false; }),
                      onCancel: _cache[34] || (_cache[34] = $event => (showenroll_datePicker.value = false))
                    }, null, 8, ["model-value"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.home_address,
                  "onUpdate:modelValue": _cache[36] || (_cache[36] = $event => ((form.home_address) = $event)),
                  label: "家庭住址",
                  type: "textarea",
                  rows: "3",
                  autosize: "",
                  "show-word-limit": "",
                  maxlength: "200",
                  placeholder: "请输入家庭住址",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.specialty,
                  "onUpdate:modelValue": _cache[37] || (_cache[37] = $event => ((form.specialty) = $event)),
                  label: "个人特长",
                  type: "textarea",
                  rows: "3",
                  autosize: "",
                  "show-word-limit": "",
                  maxlength: "200",
                  placeholder: "请输入个人特长",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.remark,
                  "onUpdate:modelValue": _cache[38] || (_cache[38] = $event => ((form.remark) = $event)),
                  label: "备注",
                  type: "textarea",
                  rows: "3",
                  autosize: "",
                  "show-word-limit": "",
                  maxlength: "200",
                  placeholder: "请输入备注",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.family_list,
                  "onUpdate:modelValue": _cache[39] || (_cache[39] = $event => ((form.family_list) = $event)),
                  label: "家庭信息",
                  placeholder: "请输入家庭信息",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.change_list,
                  "onUpdate:modelValue": _cache[40] || (_cache[40] = $event => ((form.change_list) = $event)),
                  label: "学籍异动",
                  placeholder: "请输入学籍异动",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.dorm_info,
                  "onUpdate:modelValue": _cache[41] || (_cache[41] = $event => ((form.dorm_info) = $event)),
                  label: "住宿信息",
                  placeholder: "请输入住宿信息",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"])
              ]),
              _: 1
            }),
            (canSubmit.value)
              ? (openBlock(), createElementBlock("div", _hoisted_2, [
                  createVNode(_component_van_button, {
                    round: "",
                    block: "",
                    type: "primary",
                    "native-type": "submit",
                    loading: submitLoading.value
                  }, {
                    default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                      createTextVNode("提交", -1)
                    ]))]),
                    _: 1
                  }, 8, ["loading"])
                ]))
              : createCommentVNode("", true)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_van_image_preview, {
      show: showPreview.value,
      "onUpdate:show": _cache[43] || (_cache[43] = $event => ((showPreview).value = $event)),
      images: previewImages.value,
      teleport: "body"
    }, null, 8, ["show", "images"]),
    createVNode(_component_van_dialog, {
      show: errorVisible.value,
      "onUpdate:show": _cache[44] || (_cache[44] = $event => ((errorVisible).value = $event)),
      title: "提示",
      message: errorMsg.value,
      theme: "round-button"
    }, null, 8, ["show", "message"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-28ec6848"]]);

export { Page, Page as default };
