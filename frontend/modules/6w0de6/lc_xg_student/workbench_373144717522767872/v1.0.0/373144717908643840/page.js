const { ref, computed, reactive, watch, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, normalizeClass, createElementVNode, toDisplayString, createCommentVNode, withDirectives, vShow, createBlock, Fragment, withCtx, createTextVNode, createVNode, renderList, withKeys, unref  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  key: 0,
  class: "wb-header"
};
const _hoisted_2 = { class: "wb-header-bar" };
const _hoisted_3 = { class: "wb-header-title-text" };
const _hoisted_4 = { class: "wb-header-fields" };
const _hoisted_5 = { class: "wb-info-item" };
const _hoisted_6 = { class: "wb-info-value" };
const _hoisted_7 = { class: "wb-info-item" };
const _hoisted_8 = { class: "wb-info-value" };
const _hoisted_9 = { class: "wb-info-item" };
const _hoisted_10 = { class: "wb-info-value" };
const _hoisted_11 = { class: "wb-info-item" };
const _hoisted_12 = { class: "wb-info-value" };
const _hoisted_13 = { class: "wb-body" };
const _hoisted_14 = {
  key: 0,
  class: "wb-left-nav"
};
const _hoisted_15 = { class: "wb-nav-group" };
const _hoisted_16 = { class: "wb-nav-caret" };
const _hoisted_17 = { class: "wb-nav-group-body" };
const _hoisted_18 = { class: "wb-nav-group" };
const _hoisted_19 = { class: "wb-nav-caret" };
const _hoisted_20 = { class: "wb-nav-group-body" };
const _hoisted_21 = { class: "wb-nav-group" };
const _hoisted_22 = { class: "wb-nav-caret" };
const _hoisted_23 = { class: "wb-nav-group-body" };
const _hoisted_24 = { class: "wb-nav-group" };
const _hoisted_25 = { class: "wb-nav-caret" };
const _hoisted_26 = { class: "wb-nav-group-body" };
const _hoisted_27 = { class: "wb-nav-group" };
const _hoisted_28 = { class: "wb-nav-caret" };
const _hoisted_29 = { class: "wb-nav-group-body" };
const _hoisted_30 = { class: "wb-nav-group" };
const _hoisted_31 = { class: "wb-nav-caret" };
const _hoisted_32 = { class: "wb-nav-group-body" };
const _hoisted_33 = { class: "wb-content" };
const _hoisted_34 = { class: "wb-tab-content" };
const _hoisted_35 = { class: "wb-panel-head" };
const _hoisted_36 = { class: "wb-panel-actions" };
const _hoisted_37 = { key: 0 };
const _hoisted_38 = { key: 0 };
const _hoisted_39 = { key: 0 };
const _hoisted_40 = { key: 0 };
const _hoisted_41 = { key: 0 };
const _hoisted_42 = { key: 0 };
const _hoisted_43 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_44 = { class: "wb-tab-content" };
const _hoisted_45 = { class: "wb-list-toolbar" };
const _hoisted_46 = { class: "wb-query-row" };
const _hoisted_47 = { class: "wb-query-item" };
const _hoisted_48 = { class: "wb-query-item" };
const _hoisted_49 = { class: "wb-query-item" };
const _hoisted_50 = { class: "wb-query-item" };
const _hoisted_51 = { class: "wb-btn-row" };
const _hoisted_52 = { key: 1 };
const _hoisted_53 = { class: "wb-tab-content" };
const _hoisted_54 = { class: "wb-list-toolbar" };
const _hoisted_55 = { class: "wb-query-row" };
const _hoisted_56 = { class: "wb-query-item" };
const _hoisted_57 = { class: "wb-query-item" };
const _hoisted_58 = { class: "wb-query-item" };
const _hoisted_59 = { class: "wb-btn-row" };
const _hoisted_60 = { key: 1 };
const _hoisted_61 = { class: "wb-tab-content" };
const _hoisted_62 = { class: "wb-list-toolbar" };
const _hoisted_63 = { class: "wb-query-row" };
const _hoisted_64 = { class: "wb-query-item" };
const _hoisted_65 = { class: "wb-query-item" };
const _hoisted_66 = { class: "wb-query-item" };
const _hoisted_67 = { class: "wb-query-item" };
const _hoisted_68 = { class: "wb-btn-row" };
const _hoisted_69 = { key: 1 };
const _hoisted_70 = { class: "wb-tab-content" };
const _hoisted_71 = { class: "wb-list-toolbar" };
const _hoisted_72 = { class: "wb-query-row" };
const _hoisted_73 = { class: "wb-query-item" };
const _hoisted_74 = { class: "wb-query-item" };
const _hoisted_75 = { class: "wb-query-item" };
const _hoisted_76 = { class: "wb-query-item" };
const _hoisted_77 = { class: "wb-btn-row" };
const _hoisted_78 = { key: 1 };
const _hoisted_79 = { class: "wb-tab-content" };
const _hoisted_80 = { class: "wb-list-toolbar" };
const _hoisted_81 = { class: "wb-query-row" };
const _hoisted_82 = { class: "wb-query-item" };
const _hoisted_83 = { class: "wb-query-item" };
const _hoisted_84 = { class: "wb-query-item" };
const _hoisted_85 = { class: "wb-btn-row" };
const _hoisted_86 = { key: 1 };
const _hoisted_87 = {
  key: 0,
  class: "wb-advanced-body"
};
const _hoisted_88 = { class: "wb-advanced-item" };
const _hoisted_89 = { class: "wb-advanced-item" };
const _hoisted_90 = { class: "wb-advanced-item" };
const _hoisted_91 = { class: "wb-advanced-item" };
const _hoisted_92 = { class: "wb-advanced-item" };
const _hoisted_93 = { class: "wb-advanced-item" };
const _hoisted_94 = { class: "wb-advanced-item" };
const _hoisted_95 = { class: "wb-advanced-item" };
const _hoisted_96 = { class: "wb-advanced-item" };
const _hoisted_97 = { class: "wb-advanced-item" };
const _hoisted_98 = { class: "wb-advanced-actions" };
const _hoisted_99 = {
  key: 1,
  class: "wb-advanced-body"
};
const _hoisted_100 = { class: "wb-advanced-item" };
const _hoisted_101 = { class: "wb-advanced-item" };
const _hoisted_102 = { class: "wb-advanced-item" };
const _hoisted_103 = { class: "wb-advanced-actions" };
const _hoisted_104 = {
  key: 2,
  class: "wb-advanced-body"
};
const _hoisted_105 = { class: "wb-advanced-item" };
const _hoisted_106 = { class: "wb-advanced-item" };
const _hoisted_107 = { class: "wb-advanced-item" };
const _hoisted_108 = { class: "wb-advanced-item" };
const _hoisted_109 = { class: "wb-advanced-actions" };
const _hoisted_110 = {
  key: 3,
  class: "wb-advanced-body"
};
const _hoisted_111 = { class: "wb-advanced-item" };
const _hoisted_112 = { class: "wb-advanced-item" };
const _hoisted_113 = { class: "wb-advanced-item" };
const _hoisted_114 = { class: "wb-advanced-item" };
const _hoisted_115 = { class: "wb-advanced-actions" };
const _hoisted_116 = {
  key: 4,
  class: "wb-advanced-body"
};
const _hoisted_117 = { class: "wb-advanced-item" };
const _hoisted_118 = { class: "wb-advanced-item" };
const _hoisted_119 = { class: "wb-advanced-item" };
const _hoisted_120 = { class: "wb-advanced-actions" };
const workbenchName = '学生基础信息管理通用工作台';
const mainTableName = 'lc_xg_student';
const mainModelId = '373143771489112064';
const leftTableName = "";
const rightTableName = "";

const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: undefined }
},
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Grid  } = window.ElementPlusIconsVue || {};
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


const SELECT_TYPES = ['select', 'cascader', 'checkbox', 'radio', 'tree-select', 'transfer', 'checkbox-group', 'select-multiple'];
const props = __props;
const route = useRoute();
const metadataStore = useMetadataStore();
const appId = ref(sessionStorage.getItem('App-Id'));
const currentId = computed(() => props.id ?? route.query?.id ?? route.query?.mainId ?? route.params?.id);
const lc_xg_dorm_live_statusOptions = ref([]);
const modelPerms = reactive({});
const formModes = reactive({});
const queryNode = computed(() => {
  const q = route.query || {};
  const raw = q.node || q.panel || q.menu || '';
  return Array.isArray(raw) ? String(raw[0] || '') : String(raw || '')
});
const soloMode = computed(() => {
  const q = route.query || {};
  const raw = q.only ?? q.solo ?? q.embed;
  const v = Array.isArray(raw) ? raw[0] : raw;
  return v === true || v === 1 || v === '1' || v === 'true'
});
const activeNode = ref("lc_xg_student");

const mainRecord = ref({});
const mainForm = ref({});
ref(false);
const selectedLeftId = ref(null);
const expandedGroups = reactive({});
const subState = reactive({});
const subSelection = reactive({});
ref([]);
ref(false);
ref(0);
ref(1);
const rightRows = ref([]);
ref(false);
const rightTotal = ref(0);
ref(1);
const leftDetailForm = ref({});
ref(false);
const singleDetailForm = ref({});
ref(false);
const formOpen = ref(false);
const formTitle = ref('');
const formMode = ref('add');
const formId = ref(null);
const formTableName = ref('');
const formExtra = ref({});
const advancedVisible = ref(false);
const advancedTable = ref('');

const headerTitle = computed(() => {
  const v = cellText("lc_xg_student", "stu_no", "input", mainRecord.value);
  if (v !== null && v !== undefined && v !== '' && v !== '—') return v
  return workbenchName
});

const fieldOptions = reactive({});
function subOf(key) {
  const k = String(key || '');
  if (k === "lc_xg_student" || k === "学生基本信息" || k === "373143771489112064") return { tableName: "lc_xg_student", moduleName: "学生基本信息", id: "373143771489112064", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_family" || k === "家庭信息" || k === "373143778686537728") return { tableName: "lc_xg_family", moduleName: "家庭信息", id: "373143778686537728", oneToOne: false, listServiceCode: "api_wb_373144717522767872_list_lc_xg_family", linkMode: "relation", relateFieldName: "family_list", fkColumnName: "" }
  if (k === "lc_xg_change" || k === "学籍异动" || k === "373143779164688384") return { tableName: "lc_xg_change", moduleName: "学籍异动", id: "373143779164688384", oneToOne: false, listServiceCode: "api_wb_373144717522767872_list_lc_xg_change", linkMode: "relation", relateFieldName: "change_list", fkColumnName: "" }
  if (k === "lc_xg_dorm" || k === "住宿信息" || k === "373143779655421952") return { tableName: "lc_xg_dorm", moduleName: "住宿信息", id: "373143779655421952", oneToOne: true, listServiceCode: "", linkMode: "relation", relateFieldName: "dorm_info", fkColumnName: "" }
  if (k === "lc_xg_class" || k === "班级信息" || k === "373143791344947200") return { tableName: "lc_xg_class", moduleName: "班级信息", id: "373143791344947200", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_tag" || k === "学生标签" || k === "373143795895767040") return { tableName: "lc_xg_tag", moduleName: "学生标签", id: "373143795895767040", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  return null
}
function groupKeyOf(node) {
  const k = String(node || '');
  if (k === "lc_xg_student") return "cat_373144717522767873"
  if (k === "lc_xg_student") return "cat_373144717522767873"
  if (k === "学生基本信息") return "cat_373144717522767873"
  if (k === "学生基本信息") return "cat_373144717522767873"
  if (k === "lc_xg_family") return "cat_373144717526962176"
  if (k === "lc_xg_family") return "cat_373144717526962176"
  if (k === "家庭信息") return "cat_373144717526962176"
  if (k === "家庭信息") return "cat_373144717526962176"
  if (k === "lc_xg_change") return "cat_373144717526962177"
  if (k === "lc_xg_change") return "cat_373144717526962177"
  if (k === "学籍异动") return "cat_373144717526962177"
  if (k === "学籍异动") return "cat_373144717526962177"
  if (k === "lc_xg_dorm") return "cat_373144717531156480"
  if (k === "lc_xg_dorm") return "cat_373144717531156480"
  if (k === "住宿信息") return "cat_373144717531156480"
  if (k === "住宿信息") return "cat_373144717531156480"
  if (k === "lc_xg_class") return "cat_373144717531156481"
  if (k === "lc_xg_class") return "cat_373144717531156481"
  if (k === "班级信息") return "cat_373144717531156481"
  if (k === "班级信息") return "cat_373144717531156481"
  if (k === "lc_xg_tag") return "cat_373144717535350784"
  if (k === "lc_xg_tag") return "cat_373144717535350784"
  if (k === "学生标签") return "cat_373144717535350784"
  if (k === "学生标签") return "cat_373144717535350784"
  return ''
}

function isKnownNode(key) {
  const k = String(key || '');
  if (!k) return false
  if (k === 'main' || k === 'lr_panel' || k === 'single_sub') return true
  return !!subOf(k)
}

function cellText(tableName, columnName, componentType, record) {
  if (!record) return '—'
  const raw = record[columnName];
  if (raw === null || raw === undefined || raw === '') return '—'
  if (SELECT_TYPES.includes(componentType)) {
    const label = getLabel(fieldOptions[String(tableName) + '.' + String(columnName)] || [], raw);
    return label == null || label === '' ? formatValue(raw) : label
  }
  return formatValue(raw)
}

function emptyPerm() {
  return { loaded: false, canView: 0, canAdd: 0, canEdit: 0, canDelete: 0, canImport: 0, canExport: 0 }
}

function hasPerm(tableName, key) {
  if (!tableName) return false
  const p = modelPerms[tableName];
  return !!(p && p.loaded && Number(p[key]) === 1)
}

function isFormReadOnly(tableName) {
  return (formModes[tableName] || 'view') !== 'edit'
}

function startEditForm(tableName) {
  if (!hasPerm(tableName, 'canEdit')) {
    ElMessage.warning('没有修改权限');
    return
  }
  formModes[tableName] = 'edit';
}

async function cancelEditForm(tableName) {
  formModes[tableName] = 'view';
  const sub = subOf(tableName);
  if (sub?.oneToOne) await loadSubForm(tableName);
}

async function loadPermForModel(modelId, tableName) {
  if (!modelId || !tableName) return
  if (!modelPerms[tableName]) modelPerms[tableName] = emptyPerm();
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      const p = modelPerms[tableName]
      ;['canView', 'canAdd', 'canEdit', 'canDelete', 'canImport', 'canExport'].forEach(k => {
        if (res.data[k] !== undefined && res.data[k] !== null) {
          p[k] = Number(res.data[k]) === 1 ? 1 : 0;
        }
      });
      if (res.data.canList != null && res.data.canView == null) {
        p.canView = Number(res.data.canList) === 1 ? 1 : 0;
      }
    }
  } catch (e) {
    console.error('加载模块权限失败:', e);
  } finally {
    modelPerms[tableName].loaded = true;
  }
}

async function loadAllModelPermissions() {
  await Promise.all([
    loadPermForModel(mainModelId, mainTableName),
    loadPermForModel("373143771489112064", "lc_xg_student"),
    loadPermForModel("373143778686537728", "lc_xg_family"),
    loadPermForModel("373143779164688384", "lc_xg_change"),
    loadPermForModel("373143779655421952", "lc_xg_dorm"),
    loadPermForModel("373143791344947200", "lc_xg_class"),
    loadPermForModel("373143795895767040", "lc_xg_tag")
  ]);
}

function parseTextOptions(raw) {
  if (raw == null) return []
  const text = String(raw).trim();
  if (!text || text === '[]') return []
  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) {
      return parsed.map(item => {
        if (item == null || typeof item !== 'object') {
          const s = String(item);
          return { id: s, label: s, name: s }
        }
        const id = item.id ?? item.value ?? '';
        const label = item.label || item.name || String(id);
        const node = { id, label, name: item.name || label };
        if (Array.isArray(item.children) && item.children.length) {
          node.children = parseTextOptions(JSON.stringify(item.children));
        }
        return node
      })
    }
  } catch (e) { /* ignore */ }
  return text.split(',').map(item => {
    const parts = item.split(':');
    const id = (parts[0] || '').trim();
    const label = (parts.length > 1 ? parts.slice(1).join(':') : parts[0] || '').trim();
    return { id, label, name: label }
  }).filter(o => o.id !== '' || o.label !== '')
}

async function loadAllFieldOptions() {
  fieldOptions["lc_xg_student.gender"] = parseTextOptions("男:男,女:女");
  try {
    const data = await metadataStore.getCategoryTree("lc_xg_student_political_status", appId.value);
    fieldOptions["lc_xg_student.political_status"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_xg_student.political_status"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_xg_student_college", appId.value);
    fieldOptions["lc_xg_student.college"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_xg_student.college"] = [];
  }
  fieldOptions["lc_xg_family.relation"] = parseTextOptions("父亲:父亲,母亲:母亲,祖父母:祖父母,兄弟姐妹:兄弟姐妹,其他:其他");
  fieldOptions["lc_xg_change.change_type"] = parseTextOptions("休学:休学,复学:复学,转专业:转专业,退学:退学,保留学籍:保留学籍");
  fieldOptions["lc_xg_change.change_status"] = parseTextOptions("草稿:草稿,审批中:审批中,已通过:已通过,已驳回:已驳回");
  fieldOptions["lc_xg_dorm.live_status"] = parseTextOptions("在住:在住,已退宿:已退宿,待分配:待分配");
  try {
    const data = await metadataStore.getCategoryTree("lc_xg_class_college", appId.value);
    fieldOptions["lc_xg_class.college"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_xg_class.college"] = [];
  }
  fieldOptions["lc_xg_class.grade"] = parseTextOptions("2022级:2022级,2023级:2023级,2024级:2024级,2025级:2025级");
  fieldOptions["lc_xg_tag.tag_type"] = parseTextOptions("学业:学业,心理:心理,资助:资助,行为:行为");
  fieldOptions["lc_xg_tag.apply_grade"] = parseTextOptions("全部:全部,2022级:2022级,2023级:2023级,2024级:2024级,2025级:2025级");
  await loadOneToOneFormOptions();
}

async function loadOneToOneFormOptions() {
  lc_xg_dorm_live_statusOptions.value = [{"id":"在住","label":"在住","name":"在住"},{"id":"已退宿","label":"已退宿","name":"已退宿"},{"id":"待分配","label":"待分配","name":"待分配"}];
}

function normalizeLoadedForm(tableName, row) {
  const form = { ...(row || {}) };
    if (tableName === "lc_xg_family") {
    {
      const v = form["is_guardian"];
      form["is_guardian"] = (v === true || v === 1 || v === '1') ? '1' : '0';
    }

  } else   if (tableName === "lc_xg_dorm") {
    {
      const v = form["is_leader"];
      form["is_leader"] = (v === true || v === 1 || v === '1') ? '1' : '0';
    }

  } else   if (tableName === "lc_xg_tag") {
    {
      const v = form["tag_status"];
      form["tag_status"] = (v === true || v === 1 || v === '1') ? '1' : '0';
    }

  }
  return form
}

function normalizeSubmitForm(tableName, row) {
  const form = { ...(row || {}) };
  return form
}

function getLabel(options, value) {
  if (!options || options.length === 0 || value === undefined || value === null || value === '') return value
  let valArr = value;
  if (typeof value === 'string' && value.startsWith('[') && value.endsWith(']')) {
    try { valArr = JSON.parse(value); } catch (e) { valArr = value; }
  }
  const getValueLabel = (val) => {
    const stack = [...options];
    while (stack.length > 0) {
      const node = stack.pop();
      if (!node || typeof node !== 'object') continue
      if (String(node.id ?? node.value) === String(val)) return node.name || node.label
      if (Array.isArray(node.children) && node.children.length > 0) {
        for (const child of node.children) {
          if (child != null) stack.push(child);
        }
      }
    }
    return val
  };
  if (Array.isArray(valArr)) return valArr.map(v => getValueLabel(v)).join(', ')
  return getValueLabel(valArr)
}

subState["lc_xg_student"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_student"] = [];
subState["lc_xg_family"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_family"] = [];
subState["lc_xg_change"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_change"] = [];
subState["lc_xg_dorm"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_dorm"] = [];
subState["lc_xg_class"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_class"] = [];
subState["lc_xg_tag"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_tag"] = [];

function selectNavNode(key) {
  const next = resolveNodeKey(key);
  activeNode.value = next;
  const gk = groupKeyOf(next);
  if (gk) expandedGroups[gk] = true;
  refreshActivePanel();
}

function resolveNodeKey(raw) {
  if (!raw && raw !== 0) return defaultNodeKey()
  const key = String(raw);
  const sub = subOf(key);
  if (sub) return sub.tableName
  if (key === 'main') return 'main'
  return defaultNodeKey()
}

function defaultNodeKey() {
  return "lc_xg_student"
}

function applyRouteNode() {
  const raw = queryNode.value;
  if (!raw) {
    activeNode.value = defaultNodeKey();
    refreshActivePanel();
    return
  }
  selectNavNode(raw);
}

function toggleGroup(key) {
  expandedGroups[key] = expandedGroups[key] === false;
}

function formatValue(v) {
  if (v === null || v === undefined || v === '') return '—'
  if (typeof v === 'object') { try { return JSON.stringify(v) } catch (e) { return String(v) } }
  return v
}

function buildRelateQuery(linkMode, fkColumn, relateField, parentId, parentTable) {
  // 无父级或无有效关联条件时，返回不可能命中的条件，禁止查全表
  const empty = { id: -1 };
  if (!parentId) return empty
  if (linkMode === 'fk' && fkColumn) {
    return { [fkColumn]: parentId }
  }
  // relation：走中间表（bind 只写中间表，不能靠父行字段拼 id）
  if (linkMode === 'relation' && relateField && parentTable) {
    return {
      relateMainTable: parentTable,
      relateMainId: parentId,
      relateFieldName: relateField
    }
  }
  return empty
}

/** 专用列表数据服务参数：mainId + 查询条件（不再走默认 /lowCode/data 列表） */
function buildListServiceParams(mainId, query) {
  if (!mainId) return null
  return { mainId, ...cleanQuery(query) }
}

/** 解析数据服务列表结果：AjaxResult.data 内为 TableDataInfo，兼容顶层 rows */
function normalizeServiceListResult(res) {
  if (!res) return { rows: [], total: 0 }
  let payload = res;
  if (res.data != null && (Array.isArray(res.data) || Array.isArray(res.data.rows) || res.data.total != null)) {
    payload = res.data;
  }
  let rows = [];
  if (Array.isArray(payload)) {
    rows = payload;
  } else if (Array.isArray(payload?.rows)) {
    rows = payload.rows;
  } else if (Array.isArray(res.rows)) {
    rows = res.rows;
  }
  rows = rows.filter(r => r != null);
  const total = Array.isArray(payload)
    ? rows.length
    : (Number(payload?.total ?? res.total) || rows.length || 0);
  return { rows, total }
}

async function fetchListByService(serviceCode, params, page, pageSize) {
  if (!serviceCode) {
    console.warn('缺少 listServiceCode，跳过默认全表查询');
    return { rows: [], total: 0 }
  }
  if (!params || params.mainId == null || params.mainId === '') {
    return { rows: [], total: 0 }
  }
  const res = await request({
    url: '/api/lc/data-service/' + serviceCode,
    method: 'get',
    params: { ...params, pageNum: page, pageSize }
  });
  if (res.code !== 200) throw new Error(res.msg || '查询失败')
  return normalizeServiceListResult(res)
}

async function fetchList(tableName, params, page, pageSize) {
  const res = await request({
    url: '/lowCode/data/' + tableName + '/list',
    method: 'get',
    params: { ...(params || {}), pageNum: page, pageSize }
  });
  if (res.code !== 200) throw new Error(res.msg || '查询失败')
  return { rows: res.rows || [], total: res.total || 0 }
}

async function loadMainRecord() {
  if (!currentId.value) {
    mainRecord.value = {};
    mainForm.value = {};
    return
  }
  try {
    const res = await request({ url: '/lowCode/data/' + mainTableName + '/' + currentId.value, method: 'get' });
    if (res.code === 200 && res.data) {
      mainRecord.value = res.data;
      mainForm.value = normalizeLoadedForm(mainTableName, res.data);
    }
  } catch (e) { console.error(e); }
}

function cleanQuery(query) {
  const out = {};
  Object.keys(query || {}).forEach(k => {
    const v = query[k];
    if (v !== undefined && v !== null && v !== '') out[k] = v;
  });
  return out
}

function asSub(tableName) {
  return subOf(tableName)
}

async function loadSubList(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  const state = subState[sub.tableName];
  if (!state) return
  if (!currentId.value) {
    state.rows = [];
    state.total = 0;
    return
  }
  state.loading = true;
  try {
    // 子模块列表必须按关联主模块过滤，只走专用数据服务，禁止 /lowCode/data/.../list
    const data = await fetchListByService(sub.listServiceCode, buildListServiceParams(currentId.value, state.query), state.page, state.pageSize);
    state.rows = data.rows;
    state.total = data.total;
  } catch (e) {
    console.error(e);
    state.rows = [];
    state.total = 0;
  } finally { state.loading = false; }
}

async function loadSubForm(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  const state = subState[sub.tableName];
  if (!state) return
  if (!currentId.value) {
    state.form = normalizeLoadedForm(sub.tableName, {});
    return
  }
  state.loading = true;
  try {
    if (sub.linkMode === 'relation' && sub.relateFieldName) {
      const relRes = await request({
        url: '/lowCode/data/' + mainTableName + '/' + currentId.value + '/relations/' + sub.relateFieldName,
        method: 'get'
      });
      const relateId = (relRes.code === 200 && Array.isArray(relRes.data) && relRes.data[0])
        ? (relRes.data[0].relateId || relRes.data[0].relate_id)
        : null;
      if (!relateId) {
        state.form = normalizeLoadedForm(sub.tableName, {});
        return
      }
      const res = await request({ url: '/lowCode/data/' + sub.tableName + '/' + relateId, method: 'get' });
      state.form = normalizeLoadedForm(sub.tableName, (res.code === 200 && res.data) ? res.data : {});
      return
    }
    const params = buildRelateQuery(sub.linkMode, sub.fkColumnName, sub.relateFieldName, currentId.value, mainTableName);
    const data = await fetchList(sub.tableName, params, 1, 1);
    state.form = normalizeLoadedForm(sub.tableName, data.rows[0] || {});
  } catch (e) {
    console.error(e);
    state.form = normalizeLoadedForm(sub.tableName, {});
  } finally { state.loading = false; }
}

async function loadSubPanel(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  if (!subState[sub.tableName]) {
    subState[sub.tableName] = {
      rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false,
      form: {}, query: {}
    };
    subSelection[sub.tableName] = [];
  }
  formModes[sub.tableName] = 'view';
  if (sub.oneToOne) await loadSubForm(sub.tableName);
  else await loadSubList(sub.tableName);
}

async function saveSubForm(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  const state = subState[sub.tableName];
  if (!state) return
  const payload = normalizeSubmitForm(sub.tableName, state.form);
  const isNew = !payload.id;
  if (isNew) {
    if (!hasPerm(sub.tableName, 'canAdd') && !hasPerm(sub.tableName, 'canEdit')) {
      ElMessage.warning('没有新增权限');
      return
    }
  } else if (!hasPerm(sub.tableName, 'canEdit')) {
    ElMessage.warning('没有修改权限');
    return
  }
  state.saving = true;
  try {
    const method = isNew ? 'post' : 'put';
    if (isNew && sub.linkMode === 'fk' && sub.fkColumnName && currentId.value) {
      payload[sub.fkColumnName] = currentId.value;
    }
    const res = await request({ url: '/lowCode/data/' + sub.tableName, method, data: payload });
    if (res.code === 200) {
      const entryId = payload.id || (res.data != null && typeof res.data === 'object' ? res.data.id : res.data);
      // 一对一新增：中间表关联（relation/reverse）需显式 bind，否则刷新后 loadSubForm 查不到
      if (isNew && entryId && currentId.value) {
        if (sub.linkMode === 'relation' && sub.relateFieldName) {
          try {
            await request({
              url: '/lowCode/data/relations/bind',
              method: 'post',
              data: {
                mainTable: mainTableName,
                mainId: currentId.value,
                fieldName: sub.relateFieldName,
                relateTable: sub.tableName,
                relateIds: [entryId]
              }
            });
          } catch (e) {
            console.error('绑定一对一关联失败:', e);
            ElMessage.warning('子模块已保存，但与主模块绑定失败');
          }
        } else if (sub.linkMode === 'reverse' && sub.relateFieldName) {
          try {
            await request({
              url: '/lowCode/data/relations/bind',
              method: 'post',
              data: {
                mainTable: sub.tableName,
                mainId: entryId,
                fieldName: sub.relateFieldName,
                relateTable: mainTableName,
                relateIds: [currentId.value]
              }
            });
          } catch (e) {
            console.error('绑定一对一反向关联失败:', e);
            ElMessage.warning('子模块已保存，但与主模块绑定失败');
          }
        }
      }
      ElMessage.success('保存成功');
      formModes[sub.tableName] = 'view';
      await loadSubForm(sub.tableName);
      await loadMainRecord();
    }
  } catch (e) { console.error(e); }
  finally { state.saving = false; }
}

function runSubQuery(tableName) {
  const sub = asSub(tableName);
  if (!sub) return
  const state = subState[sub.tableName];
  if (state) state.page = 1;
  loadSubList(sub.tableName);
}

function resetSubQuery(tableName) {
  const sub = asSub(tableName);
  if (!sub) return
  const state = subState[sub.tableName];
  if (state) {
    state.query = {};
    state.page = 1;
  }
  loadSubList(sub.tableName);
}

function openAdvancedQuery(tableName) {
  advancedTable.value = tableName;
  advancedVisible.value = true;
}

function onSubSelectionChange(tableName, rows) {
  subSelection[tableName] = rows || [];
}

function hasSingleSelection(tableName) {
  return (subSelection[tableName] || []).length === 1
}

function hasSelection(tableName) {
  return (subSelection[tableName] || []).length > 0
}

async function removeSelected(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  if (!hasPerm(sub.tableName, 'canDelete')) {
    ElMessage.warning('没有删除权限');
    return
  }
  const rows = subSelection[sub.tableName] || [];
  if (!rows.length) {
    ElMessage.warning('请选择要删除的数据');
    return
  }
  const ids = rows.map(r => r.id).filter(Boolean);
  if (!ids.length) return
  try {
    await ElMessageBox.confirm('确认删除选中的 ' + ids.length + ' 条记录？', '提示', { type: 'warning' });
    const res = await request({ url: '/lowCode/data/' + sub.tableName + '/' + ids.join(','), method: 'delete' });
    if (res.code === 200) {
      ElMessage.success('删除成功');
      subSelection[sub.tableName] = [];
      await loadSubList(sub.tableName);
    }
  } catch (e) {
    if (e !== 'cancel') console.error(e);
  }
}

function editSelected(tableName) {
  const row = (subSelection[tableName] || [])[0];
  if (!row) return
  openEditor('sub', row, tableName, 'edit');
}

function viewSelected(tableName) {
  const row = (subSelection[tableName] || [])[0];
  if (!row) return
  openEditor('sub', row, tableName, 'view');
}

function exportSubList(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  if (!hasPerm(sub.tableName, 'canExport')) {
    ElMessage.warning('没有导出权限');
    return
  }
  if (!sub.listServiceCode || !currentId.value) {
    ElMessage.warning('暂无可导出的关联数据');
    return
  }
  const state = subState[sub.tableName];
  const params = new URLSearchParams({
    ...buildListServiceParams(currentId.value, state?.query),
    pageNum: 1,
    pageSize: 10000
  });
  window.open('/api/lc/data-service/' + sub.listServiceCode + '?' + params.toString(), '_blank');
}

async function openDetailView(tableName, row) {
  if (!tableName || !row?.id) return
  const sub = subOf(tableName);
  if (sub) {
    openEditor('sub', row, sub.tableName, 'view');
    return
  }
  if (rightTableName === tableName) {
    openEditor('right', row, null, 'view');
    return
  }
  if (leftTableName === tableName) {
    openEditor('left', row, null, 'view');
    return
  }
  ElMessage.warning('没有查看权限');
}

async function loadLeftList() {
  return
}

async function loadRightList() {
  {
    rightRows.value = [];
    rightTotal.value = 0;
    return
  }
}

async function loadLeftDetail() {
  if (!selectedLeftId.value || !leftTableName) {
    leftDetailForm.value = {};
    return
  }
}

async function loadSingleDetail() {
  if (!selectedLeftId.value || true) {
    singleDetailForm.value = {};
    return
  }
}

function openEditor(mode, row, tableNameArg, pageMode) {
  let tableName = '';
  let title = '编辑';
  const extra = { _panelMode: mode };
  const sub = mode === 'sub' ? subOf(tableNameArg) : null;
  if (mode === 'sub' && sub) {
    tableName = sub.tableName;
    title = (row ? '修改' : '新增') + (sub.moduleName || '');
    extra._subTableName = sub.tableName;
    if (!row && currentId.value) {
      if (sub.linkMode === 'fk' && sub.fkColumnName) {
        extra._fkColumn = sub.fkColumnName;
        extra._fkValue = currentId.value;
      } else if (sub.linkMode === 'relation' && sub.relateFieldName) {
        extra._relateMainTable = mainTableName;
        extra._relateMainId = currentId.value;
        extra._relateFieldName = sub.relateFieldName;
      } else if (sub.linkMode === 'reverse' && sub.relateFieldName) {
        extra._reverseFieldName = sub.relateFieldName;
        extra._reverseRelateTable = mainTableName;
        extra._reverseRelateId = currentId.value;
      }
    }
  } else if (mode === 'left') {
    tableName = leftTableName;
    title = (row ? '修改' : '新增') + ('');
    if (!row && currentId.value) ;
  } else if (mode === 'right') {
    tableName = rightTableName;
    title = (row ? '修改' : '新增') + ('');
    if (!row && selectedLeftId.value) ;
  }
  if (!tableName) {
    ElMessage.warning('未配置目标模块');
    return
  }
  if ((mode === 'sub' || mode === 'left') && !currentId.value) {
    ElMessage.warning('请先选择主数据');
    return
  }
  if (mode === 'right' && !selectedLeftId.value) {
    ElMessage.warning('请先选择左侧数据');
    return
  }
  const resolvedMode = pageMode || (row?.id ? 'edit' : 'add');
  if (resolvedMode === 'view') {
    if (!hasPerm(tableName, 'canView')) {
      ElMessage.warning('没有查看权限');
      return
    }
    title = '查看' + (title.replace(/^(修改|新增)/, '') || '');
  } else if (resolvedMode === 'edit') {
    if (!hasPerm(tableName, 'canEdit')) {
      ElMessage.warning('没有修改权限');
      return
    }
  } else if (!hasPerm(tableName, 'canAdd')) {
    ElMessage.warning('没有新增权限');
    return
  }
  formTableName.value = tableName;
  formMode.value = resolvedMode;
  formId.value = row?.id || null;
  formTitle.value = title;
  formExtra.value = extra;
  formOpen.value = true;
}

function getFormPath() {
  if (!formTableName.value) return ''
  const path = '/dynamic/' + formTableName.value + '/form';
  const aid = sessionStorage.getItem('App-Id');
  return aid ? ('/app/' + aid + path) : path
}

function handleFormSwitchMode(mode, id) {
  formMode.value = mode;
  if (id) formId.value = id;
}

async function reloadAfterForm(extra) {
  const ctx = extra || formExtra.value || {};
  if (ctx._panelMode === 'sub' && ctx._subTableName) {
    const sub = subOf(ctx._subTableName);
    if (sub) await loadSubPanel(sub.tableName);
  } else if (ctx._panelMode === 'left') {
    await loadLeftList();
  } else if (ctx._panelMode === 'right') {
    await loadRightList();
  }
}

async function handleFormSuccess(entryId) {
  const extra = formExtra.value || {};
  const tableName = formTableName.value;
  const wasAdd = formMode.value === 'add';
  formOpen.value = false;
  if (wasAdd && entryId) {
    // relation：写入父模块关联（子→孙 时父=子模块；主→子 时父=主模块）
    if (extra._relateMainTable && extra._relateMainId && extra._relateFieldName) {
      try {
        await request({
          url: '/lowCode/data/relations/bind',
          method: 'post',
          data: {
            mainTable: extra._relateMainTable,
            mainId: extra._relateMainId,
            fieldName: extra._relateFieldName,
            relateTable: tableName,
            relateIds: [entryId]
          }
        });
      } catch (e) {
        console.error('绑定关联失败:', e);
      }
    }
    // 反向：相关字段在子表，中间表 main=新建子记录，relate=当前父记录
    if (extra._reverseFieldName && extra._reverseRelateTable && extra._reverseRelateId) {
      try {
        await request({
          url: '/lowCode/data/relations/bind',
          method: 'post',
          data: {
            mainTable: tableName,
            mainId: entryId,
            fieldName: extra._reverseFieldName,
            relateTable: extra._reverseRelateTable,
            relateIds: [extra._reverseRelateId]
          }
        });
      } catch (e) {
        console.error('绑定反向关联失败:', e);
      }
    }
    // fk：回写子/孙表外键列
    if (extra._fkColumn && extra._fkValue) {
      try {
        await request({
          url: '/lowCode/data/' + tableName + '/' + entryId,
          method: 'put',
          data: { id: entryId, [extra._fkColumn]: extra._fkValue }
        });
      } catch (e) {
        console.error('回写外键失败:', e);
      }
    }
  }
  // 绑到主表时刷新主记录；绑到左侧子表时刷新右侧孙列表（走中间表查询）
  if (extra._relateMainTable && String(extra._relateMainTable) === String(mainTableName)) {
    await loadMainRecord();
  }
  await reloadAfterForm(extra);
}

async function handleFormDialogClose() {
  await reloadAfterForm(formExtra.value);
}

async function removeRow(tableName, id, reloadFn) {
  if (!tableName || !id) return
  if (!hasPerm(tableName, 'canDelete')) {
    ElMessage.warning('没有删除权限');
    return
  }
  try {
    await ElMessageBox.confirm('确认删除该记录？', '提示', { type: 'warning' });
    const res = await request({ url: '/lowCode/data/' + tableName + '/' + id, method: 'delete' });
    if (res.code === 200) {
      ElMessage.success('删除成功');
      if (typeof reloadFn === 'function') await reloadFn();
    }
  } catch (e) {
    if (e !== 'cancel') console.error(e);
  }
}

function refreshActivePanel() {
  const key = String(activeNode.value || '');
  if (!key || key === 'main') return
  if (key === 'lr_panel') {
    loadLeftList();
    if (selectedLeftId.value) {
      loadLeftDetail();
    }
    return
  }
  if (key === 'single_sub') {
    loadLeftList();
    if (selectedLeftId.value) loadSingleDetail();
    return
  }
  const sub = subOf(key);
  if (sub) loadSubPanel(sub.tableName);
}

watch(currentId, async () => {
  selectedLeftId.value = null;
  await loadMainRecord();
  refreshActivePanel();
});

watch(queryNode, () => {
  applyRouteNode();
});

onMounted(async () => {
  expandedGroups["cat_373144717522767873"] = true;
  expandedGroups["cat_373144717526962176"] = true;
  expandedGroups["cat_373144717526962177"] = true;
  expandedGroups["cat_373144717531156480"] = true;
  expandedGroups["cat_373144717531156481"] = true;
  expandedGroups["cat_373144717535350784"] = true;
  await loadAllModelPermissions();
  await loadAllFieldOptions();
  await loadMainRecord();
  applyRouteNode();
  refreshActivePanel();
});

return (_ctx, _cache) => {
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_skeleton = resolveComponent("el-skeleton");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_col = resolveComponent("el-col");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_row = resolveComponent("el-row");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", {
    class: normalizeClass(["wb-detail", { 'wb-solo': soloMode.value }])
  }, [
    (!soloMode.value)
      ? (openBlock(), createElementBlock("div", _hoisted_1, [
          createElementVNode("div", _hoisted_2, [
            createElementVNode("div", _hoisted_3, toDisplayString(headerTitle.value), 1),
            createElementVNode("div", _hoisted_4, [
              createElementVNode("div", _hoisted_5, [
                _cache[145] || (_cache[145] = createElementVNode("span", { class: "wb-info-label" }, "姓名：", -1)),
                createElementVNode("span", _hoisted_6, toDisplayString(cellText("lc_xg_student", "stu_name", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_7, [
                _cache[146] || (_cache[146] = createElementVNode("span", { class: "wb-info-label" }, "性别：", -1)),
                createElementVNode("span", _hoisted_8, toDisplayString(cellText("lc_xg_student", "gender", "select", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_9, [
                _cache[147] || (_cache[147] = createElementVNode("span", { class: "wb-info-label" }, "政治面貌：", -1)),
                createElementVNode("span", _hoisted_10, toDisplayString(cellText("lc_xg_student", "political_status", "select", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_11, [
                _cache[148] || (_cache[148] = createElementVNode("span", { class: "wb-info-label" }, "联系电话：", -1)),
                createElementVNode("span", _hoisted_12, toDisplayString(cellText("lc_xg_student", "phone", "input", mainRecord.value)), 1)
              ])
            ])
          ])
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_13, [
      (!soloMode.value)
        ? (openBlock(), createElementBlock("div", _hoisted_14, [
            createElementVNode("div", _hoisted_15, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144717522767873'] !== false }]),
                onClick: _cache[0] || (_cache[0] = $event => (toggleGroup('cat_373144717522767873')))
              }, [
                _cache[149] || (_cache[149] = createElementVNode("span", null, "学生基本信息", -1)),
                createElementVNode("span", _hoisted_16, toDisplayString(expandedGroups['cat_373144717522767873'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_17, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_student' }]),
                  onClick: _cache[1] || (_cache[1] = $event => (selectNavNode('lc_xg_student')))
                }, [...(_cache[150] || (_cache[150] = [
                  createElementVNode("span", null, "学生基本信息", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144717522767873'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_18, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144717526962176'] !== false }]),
                onClick: _cache[2] || (_cache[2] = $event => (toggleGroup('cat_373144717526962176')))
              }, [
                _cache[151] || (_cache[151] = createElementVNode("span", null, "家庭信息", -1)),
                createElementVNode("span", _hoisted_19, toDisplayString(expandedGroups['cat_373144717526962176'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_20, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_family' }]),
                  onClick: _cache[3] || (_cache[3] = $event => (selectNavNode('lc_xg_family')))
                }, [...(_cache[152] || (_cache[152] = [
                  createElementVNode("span", null, "家庭信息", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144717526962176'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_21, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144717526962177'] !== false }]),
                onClick: _cache[4] || (_cache[4] = $event => (toggleGroup('cat_373144717526962177')))
              }, [
                _cache[153] || (_cache[153] = createElementVNode("span", null, "学籍异动", -1)),
                createElementVNode("span", _hoisted_22, toDisplayString(expandedGroups['cat_373144717526962177'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_23, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_change' }]),
                  onClick: _cache[5] || (_cache[5] = $event => (selectNavNode('lc_xg_change')))
                }, [...(_cache[154] || (_cache[154] = [
                  createElementVNode("span", null, "学籍异动", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144717526962177'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_24, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144717531156480'] !== false }]),
                onClick: _cache[6] || (_cache[6] = $event => (toggleGroup('cat_373144717531156480')))
              }, [
                _cache[155] || (_cache[155] = createElementVNode("span", null, "住宿信息", -1)),
                createElementVNode("span", _hoisted_25, toDisplayString(expandedGroups['cat_373144717531156480'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_26, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_dorm' }]),
                  onClick: _cache[7] || (_cache[7] = $event => (selectNavNode('lc_xg_dorm')))
                }, [...(_cache[156] || (_cache[156] = [
                  createElementVNode("span", null, "住宿信息", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144717531156480'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_27, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144717531156481'] !== false }]),
                onClick: _cache[8] || (_cache[8] = $event => (toggleGroup('cat_373144717531156481')))
              }, [
                _cache[157] || (_cache[157] = createElementVNode("span", null, "班级信息", -1)),
                createElementVNode("span", _hoisted_28, toDisplayString(expandedGroups['cat_373144717531156481'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_29, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_class' }]),
                  onClick: _cache[9] || (_cache[9] = $event => (selectNavNode('lc_xg_class')))
                }, [...(_cache[158] || (_cache[158] = [
                  createElementVNode("span", null, "班级信息", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144717531156481'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_30, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144717535350784'] !== false }]),
                onClick: _cache[10] || (_cache[10] = $event => (toggleGroup('cat_373144717535350784')))
              }, [
                _cache[159] || (_cache[159] = createElementVNode("span", null, "学生标签", -1)),
                createElementVNode("span", _hoisted_31, toDisplayString(expandedGroups['cat_373144717535350784'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_32, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_tag' }]),
                  onClick: _cache[11] || (_cache[11] = $event => (selectNavNode('lc_xg_tag')))
                }, [...(_cache[160] || (_cache[160] = [
                  createElementVNode("span", null, "学生标签", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144717535350784'] !== false]
              ])
            ])
          ]))
        : createCommentVNode("", true),
      createElementVNode("div", _hoisted_33, [
        withDirectives(createElementVNode("div", _hoisted_34, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_35, [
                  _cache[164] || (_cache[164] = createElementVNode("span", null, "住宿信息", -1)),
                  createElementVNode("div", _hoisted_36, [
                    (modelPerms['lc_xg_dorm']?.canEdit === 1 && isFormReadOnly('lc_xg_dorm'))
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          size: "small",
                          onClick: _cache[12] || (_cache[12] = $event => (startEditForm('lc_xg_dorm')))
                        }, {
                          default: withCtx(() => [...(_cache[161] || (_cache[161] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (!isFormReadOnly('lc_xg_dorm'))
                      ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: _cache[13] || (_cache[13] = $event => (cancelEditForm('lc_xg_dorm')))
                          }, {
                            default: withCtx(() => [...(_cache[162] || (_cache[162] = [
                              createTextVNode("取消", -1)
                            ]))]),
                            _: 1
                          }),
                          (modelPerms['lc_xg_dorm']?.canEdit === 1)
                            ? (openBlock(), createBlock(_component_el_button, {
                                key: 0,
                                type: "primary",
                                size: "small",
                                loading: subState['lc_xg_dorm']?.saving,
                                onClick: _cache[14] || (_cache[14] = $event => (saveSubForm('lc_xg_dorm')))
                              }, {
                                default: withCtx(() => [...(_cache[163] || (_cache[163] = [
                                  createTextVNode("保存", -1)
                                ]))]),
                                _: 1
                              }, 8, ["loading"]))
                            : createCommentVNode("", true)
                        ], 64))
                      : createCommentVNode("", true)
                  ])
                ]),
                (subState['lc_xg_dorm']?.loading)
                  ? (openBlock(), createBlock(_component_el_skeleton, {
                      key: 0,
                      rows: 4,
                      animated: ""
                    }))
                  : (openBlock(), createBlock(_component_el_form, {
                      key: 1,
                      model: subState['lc_xg_dorm'].form,
                      "label-width": "160px",
                      class: "lc-table-form",
                      disabled: isFormReadOnly('lc_xg_dorm')
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_row, null, {
                          default: withCtx(() => [
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "宿舍楼",
                                  prop: "dorm_building"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_xg_dorm'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_37, toDisplayString(subState['lc_xg_dorm'].form.dorm_building), 1))
                                      : (openBlock(), createBlock(_component_el_input, {
                                          key: 1,
                                          modelValue: subState['lc_xg_dorm'].form.dorm_building,
                                          "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((subState['lc_xg_dorm'].form.dorm_building) = $event)),
                                          placeholder: "请输入宿舍楼"
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "房间号",
                                  prop: "room_no"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_xg_dorm'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_38, toDisplayString(subState['lc_xg_dorm'].form.room_no), 1))
                                      : (openBlock(), createBlock(_component_el_input, {
                                          key: 1,
                                          modelValue: subState['lc_xg_dorm'].form.room_no,
                                          "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((subState['lc_xg_dorm'].form.room_no) = $event)),
                                          placeholder: "请输入房间号"
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "床位号",
                                  prop: "bed_no"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_xg_dorm'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_39, toDisplayString(subState['lc_xg_dorm'].form.bed_no), 1))
                                      : (openBlock(), createBlock(_component_el_input, {
                                          key: 1,
                                          modelValue: subState['lc_xg_dorm'].form.bed_no,
                                          "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((subState['lc_xg_dorm'].form.bed_no) = $event)),
                                          placeholder: "请输入床位号"
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "入住日期",
                                  prop: "check_in_date"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_xg_dorm'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_40, toDisplayString(subState['lc_xg_dorm'].form.check_in_date), 1))
                                      : (openBlock(), createBlock(_component_el_date_picker, {
                                          key: 1,
                                          modelValue: subState['lc_xg_dorm'].form.check_in_date,
                                          "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((subState['lc_xg_dorm'].form.check_in_date) = $event)),
                                          type: "date",
                                          "value-format": "YYYY-MM-DD",
                                          placeholder: "选择日期",
                                          style: {"width":"100%"}
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "退宿日期",
                                  prop: "check_out_date"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_xg_dorm'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_41, toDisplayString(subState['lc_xg_dorm'].form.check_out_date), 1))
                                      : (openBlock(), createBlock(_component_el_date_picker, {
                                          key: 1,
                                          modelValue: subState['lc_xg_dorm'].form.check_out_date,
                                          "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((subState['lc_xg_dorm'].form.check_out_date) = $event)),
                                          type: "date",
                                          "value-format": "YYYY-MM-DD",
                                          placeholder: "选择日期",
                                          style: {"width":"100%"}
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "住宿状态",
                                  prop: "live_status"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_xg_dorm'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_42, toDisplayString(getLabel(lc_xg_dorm_live_statusOptions.value, subState['lc_xg_dorm'].form.live_status)), 1))
                                      : (openBlock(), createBlock(_component_el_select, {
                                          key: 1,
                                          modelValue: subState['lc_xg_dorm'].form.live_status,
                                          "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((subState['lc_xg_dorm'].form.live_status) = $event)),
                                          placeholder: "请选择住宿状态",
                                          style: {"width":"100%"}
                                        }, {
                                          default: withCtx(() => [
                                            (openBlock(true), createElementBlock(Fragment, null, renderList(lc_xg_dorm_live_statusOptions.value, (item) => {
                                              return (openBlock(), createBlock(_component_el_option, {
                                                key: item.id,
                                                label: item.label,
                                                value: item.id
                                              }, null, 8, ["label", "value"]))
                                            }), 128))
                                          ]),
                                          _: 1
                                        }, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "是否宿舍长",
                                  prop: "is_leader"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_switch, {
                                      modelValue: subState['lc_xg_dorm'].form.is_leader,
                                      "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((subState['lc_xg_dorm'].form.is_leader) = $event)),
                                      "active-value": "1",
                                      "inactive-value": "0",
                                      disabled: isFormReadOnly('lc_xg_dorm')
                                    }, null, 8, ["modelValue", "disabled"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "备注",
                                  prop: "remark"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_xg_dorm'))
                                      ? (openBlock(), createElementBlock("div", _hoisted_43, toDisplayString(subState['lc_xg_dorm'].form.remark), 1))
                                      : (openBlock(), createBlock(_component_el_input, {
                                          key: 1,
                                          type: "textarea",
                                          modelValue: subState['lc_xg_dorm'].form.remark,
                                          "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((subState['lc_xg_dorm'].form.remark) = $event)),
                                          rows: 3,
                                          placeholder: "请输入备注"
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["model", "disabled"]))
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_dorm']
        ]),
        withDirectives(createElementVNode("div", _hoisted_44, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_45, [
                  createElementVNode("div", _hoisted_46, [
                    createElementVNode("div", _hoisted_47, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_student'].query['stu_no'],
                        "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => ((subState['lc_xg_student'].query['stu_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入学号",
                        onKeyup: _cache[24] || (_cache[24] = withKeys($event => (runSubQuery('lc_xg_student')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_48, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_student'].query['stu_name'],
                        "onUpdate:modelValue": _cache[25] || (_cache[25] = $event => ((subState['lc_xg_student'].query['stu_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入姓名",
                        onKeyup: _cache[26] || (_cache[26] = withKeys($event => (runSubQuery('lc_xg_student')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_49, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_student'].query['gender'],
                        "onUpdate:modelValue": _cache[27] || (_cache[27] = $event => ((subState['lc_xg_student'].query['gender']) = $event)),
                        clearable: "",
                        placeholder: "请选择性别",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_50, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_student'].query['political_status'],
                        "onUpdate:modelValue": _cache[28] || (_cache[28] = $event => ((subState['lc_xg_student'].query['political_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择政治面貌",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_51, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[29] || (_cache[29] = $event => (runSubQuery('lc_xg_student')))
                    }, {
                      default: withCtx(() => [...(_cache[165] || (_cache[165] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[30] || (_cache[30] = $event => (resetSubQuery('lc_xg_student')))
                    }, {
                      default: withCtx(() => [...(_cache[166] || (_cache[166] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[31] || (_cache[31] = $event => (openAdvancedQuery('lc_xg_student')))
                    }, {
                      default: withCtx(() => [...(_cache[167] || (_cache[167] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_student']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[32] || (_cache[32] = $event => (openEditor('sub', null, 'lc_xg_student')))
                        }, {
                          default: withCtx(() => [...(_cache[168] || (_cache[168] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_student']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_student'),
                          onClick: _cache[33] || (_cache[33] = $event => (editSelected('lc_xg_student')))
                        }, {
                          default: withCtx(() => [...(_cache[169] || (_cache[169] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_student']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_student'),
                          onClick: _cache[34] || (_cache[34] = $event => (removeSelected('lc_xg_student')))
                        }, {
                          default: withCtx(() => [...(_cache[170] || (_cache[170] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_student']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_student'),
                          onClick: _cache[35] || (_cache[35] = $event => (viewSelected('lc_xg_student')))
                        }, {
                          default: withCtx(() => [...(_cache[171] || (_cache[171] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_student']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[36] || (_cache[36] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[172] || (_cache[172] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_student']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[37] || (_cache[37] = $event => (exportSubList('lc_xg_student')))
                        }, {
                          default: withCtx(() => [...(_cache[173] || (_cache[173] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_student']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[38] || (_cache[38] = rows => onSubSelectionChange('lc_xg_student', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_student']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_student', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_student", "stu_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_52, toDisplayString(cellText("lc_xg_student", "stu_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "姓名",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_student", "stu_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "性别",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_student", "gender", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "政治面貌",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_student", "political_status", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "联系电话",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_student", "phone", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学院",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_student", "college", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_student']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_student', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[174] || (_cache[174] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_student']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_student', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[175] || (_cache[175] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_student']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_student', row.id, () => loadSubList('lc_xg_student')))
                            }, {
                              default: withCtx(() => [...(_cache[176] || (_cache[176] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_xg_student']?.loading]
                ]),
                ((subState['lc_xg_student']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_student'].total,
                      "current-page": subState['lc_xg_student'].page,
                      "onUpdate:currentPage": _cache[39] || (_cache[39] = $event => ((subState['lc_xg_student'].page) = $event)),
                      "page-size": subState['lc_xg_student'].pageSize,
                      onCurrentChange: _cache[40] || (_cache[40] = () => loadSubList('lc_xg_student'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_student']
        ]),
        withDirectives(createElementVNode("div", _hoisted_53, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_54, [
                  createElementVNode("div", _hoisted_55, [
                    createElementVNode("div", _hoisted_56, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_family'].query['stu_no'],
                        "onUpdate:modelValue": _cache[41] || (_cache[41] = $event => ((subState['lc_xg_family'].query['stu_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入学号",
                        onKeyup: _cache[42] || (_cache[42] = withKeys($event => (runSubQuery('lc_xg_family')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_57, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_family'].query['member_name'],
                        "onUpdate:modelValue": _cache[43] || (_cache[43] = $event => ((subState['lc_xg_family'].query['member_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入成员姓名",
                        onKeyup: _cache[44] || (_cache[44] = withKeys($event => (runSubQuery('lc_xg_family')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_58, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_family'].query['relation'],
                        "onUpdate:modelValue": _cache[45] || (_cache[45] = $event => ((subState['lc_xg_family'].query['relation']) = $event)),
                        clearable: "",
                        placeholder: "请选择与学生关系",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_59, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[46] || (_cache[46] = $event => (runSubQuery('lc_xg_family')))
                    }, {
                      default: withCtx(() => [...(_cache[177] || (_cache[177] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[47] || (_cache[47] = $event => (resetSubQuery('lc_xg_family')))
                    }, {
                      default: withCtx(() => [...(_cache[178] || (_cache[178] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[48] || (_cache[48] = $event => (openAdvancedQuery('lc_xg_family')))
                    }, {
                      default: withCtx(() => [...(_cache[179] || (_cache[179] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_family']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[49] || (_cache[49] = $event => (openEditor('sub', null, 'lc_xg_family')))
                        }, {
                          default: withCtx(() => [...(_cache[180] || (_cache[180] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_family']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_family'),
                          onClick: _cache[50] || (_cache[50] = $event => (editSelected('lc_xg_family')))
                        }, {
                          default: withCtx(() => [...(_cache[181] || (_cache[181] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_family']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_family'),
                          onClick: _cache[51] || (_cache[51] = $event => (removeSelected('lc_xg_family')))
                        }, {
                          default: withCtx(() => [...(_cache[182] || (_cache[182] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_family']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_family'),
                          onClick: _cache[52] || (_cache[52] = $event => (viewSelected('lc_xg_family')))
                        }, {
                          default: withCtx(() => [...(_cache[183] || (_cache[183] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_family']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[53] || (_cache[53] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[184] || (_cache[184] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_family']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[54] || (_cache[54] = $event => (exportSubList('lc_xg_family')))
                        }, {
                          default: withCtx(() => [...(_cache[185] || (_cache[185] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_family']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[55] || (_cache[55] = rows => onSubSelectionChange('lc_xg_family', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_family']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_family', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_family", "stu_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_60, toDisplayString(cellText("lc_xg_family", "stu_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "成员姓名",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_family", "member_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "与学生关系",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_family", "relation", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_family']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_family', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[186] || (_cache[186] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_family']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_family', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[187] || (_cache[187] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_family']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_family', row.id, () => loadSubList('lc_xg_family')))
                            }, {
                              default: withCtx(() => [...(_cache[188] || (_cache[188] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_xg_family']?.loading]
                ]),
                ((subState['lc_xg_family']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_family'].total,
                      "current-page": subState['lc_xg_family'].page,
                      "onUpdate:currentPage": _cache[56] || (_cache[56] = $event => ((subState['lc_xg_family'].page) = $event)),
                      "page-size": subState['lc_xg_family'].pageSize,
                      onCurrentChange: _cache[57] || (_cache[57] = () => loadSubList('lc_xg_family'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_family']
        ]),
        withDirectives(createElementVNode("div", _hoisted_61, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_62, [
                  createElementVNode("div", _hoisted_63, [
                    createElementVNode("div", _hoisted_64, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_change'].query['change_no'],
                        "onUpdate:modelValue": _cache[58] || (_cache[58] = $event => ((subState['lc_xg_change'].query['change_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入异动编号",
                        onKeyup: _cache[59] || (_cache[59] = withKeys($event => (runSubQuery('lc_xg_change')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_65, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_change'].query['change_type'],
                        "onUpdate:modelValue": _cache[60] || (_cache[60] = $event => ((subState['lc_xg_change'].query['change_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择异动类型",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_66, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_xg_change'].query['apply_date'],
                        "onUpdate:modelValue": _cache[61] || (_cache[61] = $event => ((subState['lc_xg_change'].query['apply_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择申请日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_67, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_change'].query['change_status'],
                        "onUpdate:modelValue": _cache[62] || (_cache[62] = $event => ((subState['lc_xg_change'].query['change_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择审批状态",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_68, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[63] || (_cache[63] = $event => (runSubQuery('lc_xg_change')))
                    }, {
                      default: withCtx(() => [...(_cache[189] || (_cache[189] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[64] || (_cache[64] = $event => (resetSubQuery('lc_xg_change')))
                    }, {
                      default: withCtx(() => [...(_cache[190] || (_cache[190] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[65] || (_cache[65] = $event => (openAdvancedQuery('lc_xg_change')))
                    }, {
                      default: withCtx(() => [...(_cache[191] || (_cache[191] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_change']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[66] || (_cache[66] = $event => (openEditor('sub', null, 'lc_xg_change')))
                        }, {
                          default: withCtx(() => [...(_cache[192] || (_cache[192] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_change']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_change'),
                          onClick: _cache[67] || (_cache[67] = $event => (editSelected('lc_xg_change')))
                        }, {
                          default: withCtx(() => [...(_cache[193] || (_cache[193] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_change']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_change'),
                          onClick: _cache[68] || (_cache[68] = $event => (removeSelected('lc_xg_change')))
                        }, {
                          default: withCtx(() => [...(_cache[194] || (_cache[194] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_change']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_change'),
                          onClick: _cache[69] || (_cache[69] = $event => (viewSelected('lc_xg_change')))
                        }, {
                          default: withCtx(() => [...(_cache[195] || (_cache[195] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_change']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[70] || (_cache[70] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[196] || (_cache[196] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_change']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[71] || (_cache[71] = $event => (exportSubList('lc_xg_change')))
                        }, {
                          default: withCtx(() => [...(_cache[197] || (_cache[197] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_change']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[72] || (_cache[72] = rows => onSubSelectionChange('lc_xg_change', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "异动编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_change']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_change', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_change", "change_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_69, toDisplayString(cellText("lc_xg_change", "change_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "异动类型",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_change", "change_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "申请日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_change", "apply_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "审批状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_change", "change_status", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_change']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_change', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[198] || (_cache[198] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_change']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_change', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[199] || (_cache[199] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_change']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_change', row.id, () => loadSubList('lc_xg_change')))
                            }, {
                              default: withCtx(() => [...(_cache[200] || (_cache[200] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_xg_change']?.loading]
                ]),
                ((subState['lc_xg_change']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_change'].total,
                      "current-page": subState['lc_xg_change'].page,
                      "onUpdate:currentPage": _cache[73] || (_cache[73] = $event => ((subState['lc_xg_change'].page) = $event)),
                      "page-size": subState['lc_xg_change'].pageSize,
                      onCurrentChange: _cache[74] || (_cache[74] = () => loadSubList('lc_xg_change'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_change']
        ]),
        withDirectives(createElementVNode("div", _hoisted_70, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_71, [
                  createElementVNode("div", _hoisted_72, [
                    createElementVNode("div", _hoisted_73, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_class'].query['class_name'],
                        "onUpdate:modelValue": _cache[75] || (_cache[75] = $event => ((subState['lc_xg_class'].query['class_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入班级名称",
                        onKeyup: _cache[76] || (_cache[76] = withKeys($event => (runSubQuery('lc_xg_class')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_74, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_class'].query['class_code'],
                        "onUpdate:modelValue": _cache[77] || (_cache[77] = $event => ((subState['lc_xg_class'].query['class_code']) = $event)),
                        clearable: "",
                        placeholder: "请输入班级编号",
                        onKeyup: _cache[78] || (_cache[78] = withKeys($event => (runSubQuery('lc_xg_class')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_75, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_class'].query['college'],
                        "onUpdate:modelValue": _cache[79] || (_cache[79] = $event => ((subState['lc_xg_class'].query['college']) = $event)),
                        clearable: "",
                        placeholder: "请选择学院",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_76, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_class'].query['grade'],
                        "onUpdate:modelValue": _cache[80] || (_cache[80] = $event => ((subState['lc_xg_class'].query['grade']) = $event)),
                        clearable: "",
                        placeholder: "请选择年级",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_77, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[81] || (_cache[81] = $event => (runSubQuery('lc_xg_class')))
                    }, {
                      default: withCtx(() => [...(_cache[201] || (_cache[201] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[82] || (_cache[82] = $event => (resetSubQuery('lc_xg_class')))
                    }, {
                      default: withCtx(() => [...(_cache[202] || (_cache[202] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[83] || (_cache[83] = $event => (openAdvancedQuery('lc_xg_class')))
                    }, {
                      default: withCtx(() => [...(_cache[203] || (_cache[203] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_class']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[84] || (_cache[84] = $event => (openEditor('sub', null, 'lc_xg_class')))
                        }, {
                          default: withCtx(() => [...(_cache[204] || (_cache[204] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_class']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_class'),
                          onClick: _cache[85] || (_cache[85] = $event => (editSelected('lc_xg_class')))
                        }, {
                          default: withCtx(() => [...(_cache[205] || (_cache[205] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_class']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_class'),
                          onClick: _cache[86] || (_cache[86] = $event => (removeSelected('lc_xg_class')))
                        }, {
                          default: withCtx(() => [...(_cache[206] || (_cache[206] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_class']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_class'),
                          onClick: _cache[87] || (_cache[87] = $event => (viewSelected('lc_xg_class')))
                        }, {
                          default: withCtx(() => [...(_cache[207] || (_cache[207] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_class']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[88] || (_cache[88] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[208] || (_cache[208] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_class']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[89] || (_cache[89] = $event => (exportSubList('lc_xg_class')))
                        }, {
                          default: withCtx(() => [...(_cache[209] || (_cache[209] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_class']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[90] || (_cache[90] = rows => onSubSelectionChange('lc_xg_class', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "班级名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_class']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_class', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_class", "class_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_78, toDisplayString(cellText("lc_xg_class", "class_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "班级编号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_class", "class_code", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学院",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_class", "college", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "年级",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_class", "grade", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_class']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_class', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[210] || (_cache[210] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_class']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_class', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[211] || (_cache[211] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_class']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_class', row.id, () => loadSubList('lc_xg_class')))
                            }, {
                              default: withCtx(() => [...(_cache[212] || (_cache[212] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_xg_class']?.loading]
                ]),
                ((subState['lc_xg_class']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_class'].total,
                      "current-page": subState['lc_xg_class'].page,
                      "onUpdate:currentPage": _cache[91] || (_cache[91] = $event => ((subState['lc_xg_class'].page) = $event)),
                      "page-size": subState['lc_xg_class'].pageSize,
                      onCurrentChange: _cache[92] || (_cache[92] = () => loadSubList('lc_xg_class'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_class']
        ]),
        withDirectives(createElementVNode("div", _hoisted_79, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_80, [
                  createElementVNode("div", _hoisted_81, [
                    createElementVNode("div", _hoisted_82, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_tag'].query['tag_name'],
                        "onUpdate:modelValue": _cache[93] || (_cache[93] = $event => ((subState['lc_xg_tag'].query['tag_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入标签名称",
                        onKeyup: _cache[94] || (_cache[94] = withKeys($event => (runSubQuery('lc_xg_tag')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_83, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_tag'].query['tag_type'],
                        "onUpdate:modelValue": _cache[95] || (_cache[95] = $event => ((subState['lc_xg_tag'].query['tag_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择标签类型",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_84, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_tag'].query['apply_grade'],
                        "onUpdate:modelValue": _cache[96] || (_cache[96] = $event => ((subState['lc_xg_tag'].query['apply_grade']) = $event)),
                        clearable: "",
                        placeholder: "请选择适用年级",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_85, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[97] || (_cache[97] = $event => (runSubQuery('lc_xg_tag')))
                    }, {
                      default: withCtx(() => [...(_cache[213] || (_cache[213] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[98] || (_cache[98] = $event => (resetSubQuery('lc_xg_tag')))
                    }, {
                      default: withCtx(() => [...(_cache[214] || (_cache[214] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[99] || (_cache[99] = $event => (openAdvancedQuery('lc_xg_tag')))
                    }, {
                      default: withCtx(() => [...(_cache[215] || (_cache[215] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_tag']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[100] || (_cache[100] = $event => (openEditor('sub', null, 'lc_xg_tag')))
                        }, {
                          default: withCtx(() => [...(_cache[216] || (_cache[216] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_tag']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_tag'),
                          onClick: _cache[101] || (_cache[101] = $event => (editSelected('lc_xg_tag')))
                        }, {
                          default: withCtx(() => [...(_cache[217] || (_cache[217] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_tag']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_tag'),
                          onClick: _cache[102] || (_cache[102] = $event => (removeSelected('lc_xg_tag')))
                        }, {
                          default: withCtx(() => [...(_cache[218] || (_cache[218] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_tag']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_tag'),
                          onClick: _cache[103] || (_cache[103] = $event => (viewSelected('lc_xg_tag')))
                        }, {
                          default: withCtx(() => [...(_cache[219] || (_cache[219] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_tag']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[104] || (_cache[104] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[220] || (_cache[220] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_tag']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[105] || (_cache[105] = $event => (exportSubList('lc_xg_tag')))
                        }, {
                          default: withCtx(() => [...(_cache[221] || (_cache[221] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_tag']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[106] || (_cache[106] = rows => onSubSelectionChange('lc_xg_tag', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "标签名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_tag']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_tag', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_tag", "tag_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_86, toDisplayString(cellText("lc_xg_tag", "tag_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "标签类型",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_tag", "tag_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "标签值",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_tag", "tag_value", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "适用年级",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_tag", "apply_grade", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_tag']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_tag', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[222] || (_cache[222] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_tag']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_tag', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[223] || (_cache[223] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_tag']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_tag', row.id, () => loadSubList('lc_xg_tag')))
                            }, {
                              default: withCtx(() => [...(_cache[224] || (_cache[224] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_xg_tag']?.loading]
                ]),
                ((subState['lc_xg_tag']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_tag'].total,
                      "current-page": subState['lc_xg_tag'].page,
                      "onUpdate:currentPage": _cache[107] || (_cache[107] = $event => ((subState['lc_xg_tag'].page) = $event)),
                      "page-size": subState['lc_xg_tag'].pageSize,
                      onCurrentChange: _cache[108] || (_cache[108] = () => loadSubList('lc_xg_tag'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_tag']
        ]),
        (activeNode.value && !isKnownNode(activeNode.value))
          ? (openBlock(), createBlock(_component_el_empty, {
              key: 0,
              description: "未找到对应子模块面板",
              "image-size": 72
            }))
          : createCommentVNode("", true)
      ])
    ]),
    createVNode(_component_el_drawer, {
      modelValue: advancedVisible.value,
      "onUpdate:modelValue": _cache[143] || (_cache[143] = $event => ((advancedVisible).value = $event)),
      title: "高级查询",
      direction: "rtl",
      size: "420px",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (advancedTable.value === 'lc_xg_student')
          ? (openBlock(), createElementBlock("div", _hoisted_87, [
              createElementVNode("div", _hoisted_88, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_student'].query['stu_no'],
                  "onUpdate:modelValue": _cache[109] || (_cache[109] = $event => ((subState['lc_xg_student'].query['stu_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入学号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_89, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_student'].query['stu_name'],
                  "onUpdate:modelValue": _cache[110] || (_cache[110] = $event => ((subState['lc_xg_student'].query['stu_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_90, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_student'].query['gender'],
                  "onUpdate:modelValue": _cache[111] || (_cache[111] = $event => ((subState['lc_xg_student'].query['gender']) = $event)),
                  clearable: "",
                  placeholder: "请选择性别",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_91, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_student'].query['political_status'],
                  "onUpdate:modelValue": _cache[112] || (_cache[112] = $event => ((subState['lc_xg_student'].query['political_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择政治面貌",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_92, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_student'].query['phone'],
                  "onUpdate:modelValue": _cache[113] || (_cache[113] = $event => ((subState['lc_xg_student'].query['phone']) = $event)),
                  clearable: "",
                  placeholder: "请输入联系电话"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_93, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_student'].query['college'],
                  "onUpdate:modelValue": _cache[114] || (_cache[114] = $event => ((subState['lc_xg_student'].query['college']) = $event)),
                  clearable: "",
                  placeholder: "请选择学院",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_94, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_student'].query['major'],
                  "onUpdate:modelValue": _cache[115] || (_cache[115] = $event => ((subState['lc_xg_student'].query['major']) = $event)),
                  clearable: "",
                  placeholder: "请输入专业"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_95, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_student'].query['grade'],
                  "onUpdate:modelValue": _cache[116] || (_cache[116] = $event => ((subState['lc_xg_student'].query['grade']) = $event)),
                  clearable: "",
                  placeholder: "请选择年级",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_96, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_student'].query['class_name'],
                  "onUpdate:modelValue": _cache[117] || (_cache[117] = $event => ((subState['lc_xg_student'].query['class_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入班级"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_97, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_student'].query['stu_status'],
                  "onUpdate:modelValue": _cache[118] || (_cache[118] = $event => ((subState['lc_xg_student'].query['stu_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择学籍状态",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_98, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[119] || (_cache[119] = $event => {runSubQuery('lc_xg_student'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[225] || (_cache[225] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[120] || (_cache[120] = $event => (resetSubQuery('lc_xg_student')))
                }, {
                  default: withCtx(() => [...(_cache[226] || (_cache[226] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_family')
          ? (openBlock(), createElementBlock("div", _hoisted_99, [
              createElementVNode("div", _hoisted_100, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_family'].query['stu_no'],
                  "onUpdate:modelValue": _cache[121] || (_cache[121] = $event => ((subState['lc_xg_family'].query['stu_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入学号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_101, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_family'].query['member_name'],
                  "onUpdate:modelValue": _cache[122] || (_cache[122] = $event => ((subState['lc_xg_family'].query['member_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入成员姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_102, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_family'].query['relation'],
                  "onUpdate:modelValue": _cache[123] || (_cache[123] = $event => ((subState['lc_xg_family'].query['relation']) = $event)),
                  clearable: "",
                  placeholder: "请选择与学生关系",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_103, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[124] || (_cache[124] = $event => {runSubQuery('lc_xg_family'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[227] || (_cache[227] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[125] || (_cache[125] = $event => (resetSubQuery('lc_xg_family')))
                }, {
                  default: withCtx(() => [...(_cache[228] || (_cache[228] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_change')
          ? (openBlock(), createElementBlock("div", _hoisted_104, [
              createElementVNode("div", _hoisted_105, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_change'].query['change_no'],
                  "onUpdate:modelValue": _cache[126] || (_cache[126] = $event => ((subState['lc_xg_change'].query['change_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入异动编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_106, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_change'].query['change_type'],
                  "onUpdate:modelValue": _cache[127] || (_cache[127] = $event => ((subState['lc_xg_change'].query['change_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择异动类型",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_107, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_xg_change'].query['apply_date'],
                  "onUpdate:modelValue": _cache[128] || (_cache[128] = $event => ((subState['lc_xg_change'].query['apply_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择申请日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_108, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_change'].query['change_status'],
                  "onUpdate:modelValue": _cache[129] || (_cache[129] = $event => ((subState['lc_xg_change'].query['change_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择审批状态",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_109, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[130] || (_cache[130] = $event => {runSubQuery('lc_xg_change'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[229] || (_cache[229] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[131] || (_cache[131] = $event => (resetSubQuery('lc_xg_change')))
                }, {
                  default: withCtx(() => [...(_cache[230] || (_cache[230] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_class')
          ? (openBlock(), createElementBlock("div", _hoisted_110, [
              createElementVNode("div", _hoisted_111, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_class'].query['class_name'],
                  "onUpdate:modelValue": _cache[132] || (_cache[132] = $event => ((subState['lc_xg_class'].query['class_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入班级名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_112, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_class'].query['class_code'],
                  "onUpdate:modelValue": _cache[133] || (_cache[133] = $event => ((subState['lc_xg_class'].query['class_code']) = $event)),
                  clearable: "",
                  placeholder: "请输入班级编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_113, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_class'].query['college'],
                  "onUpdate:modelValue": _cache[134] || (_cache[134] = $event => ((subState['lc_xg_class'].query['college']) = $event)),
                  clearable: "",
                  placeholder: "请选择学院",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_114, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_class'].query['grade'],
                  "onUpdate:modelValue": _cache[135] || (_cache[135] = $event => ((subState['lc_xg_class'].query['grade']) = $event)),
                  clearable: "",
                  placeholder: "请选择年级",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_115, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[136] || (_cache[136] = $event => {runSubQuery('lc_xg_class'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[231] || (_cache[231] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[137] || (_cache[137] = $event => (resetSubQuery('lc_xg_class')))
                }, {
                  default: withCtx(() => [...(_cache[232] || (_cache[232] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_tag')
          ? (openBlock(), createElementBlock("div", _hoisted_116, [
              createElementVNode("div", _hoisted_117, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_tag'].query['tag_name'],
                  "onUpdate:modelValue": _cache[138] || (_cache[138] = $event => ((subState['lc_xg_tag'].query['tag_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入标签名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_118, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_tag'].query['tag_type'],
                  "onUpdate:modelValue": _cache[139] || (_cache[139] = $event => ((subState['lc_xg_tag'].query['tag_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择标签类型",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_119, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_tag'].query['apply_grade'],
                  "onUpdate:modelValue": _cache[140] || (_cache[140] = $event => ((subState['lc_xg_tag'].query['apply_grade']) = $event)),
                  clearable: "",
                  placeholder: "请选择适用年级",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_120, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[141] || (_cache[141] = $event => {runSubQuery('lc_xg_tag'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[233] || (_cache[233] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[142] || (_cache[142] = $event => (resetSubQuery('lc_xg_tag')))
                }, {
                  default: withCtx(() => [...(_cache[234] || (_cache[234] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[144] || (_cache[144] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      "align-center": "",
      draggable: "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "form-dialog",
      "show-close": false,
      onClose: handleFormDialogClose
    }, {
      default: withCtx(() => [
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: getFormPath(),
              mode: formMode.value,
              id: formId.value,
              onSuccess: handleFormSuccess,
              onSwitchMode: handleFormSwitchMode
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ], 2))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-cb247949"]]);

export { Page, Page as default };
