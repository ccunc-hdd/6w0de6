const { ref, computed, reactive, watch, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, normalizeClass, createElementVNode, toDisplayString, createCommentVNode, withDirectives, vShow, createBlock, Fragment, createVNode, withKeys, withCtx, createTextVNode, unref  } = window.__HC_VUE__ || {};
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
const _hoisted_9 = { class: "wb-body" };
const _hoisted_10 = {
  key: 0,
  class: "wb-left-nav"
};
const _hoisted_11 = { class: "wb-nav-group" };
const _hoisted_12 = { class: "wb-nav-caret" };
const _hoisted_13 = { class: "wb-nav-group-body" };
const _hoisted_14 = { class: "wb-nav-group" };
const _hoisted_15 = { class: "wb-nav-caret" };
const _hoisted_16 = { class: "wb-nav-group-body" };
const _hoisted_17 = { class: "wb-nav-group" };
const _hoisted_18 = { class: "wb-nav-caret" };
const _hoisted_19 = { class: "wb-nav-group-body" };
const _hoisted_20 = { class: "wb-nav-group" };
const _hoisted_21 = { class: "wb-nav-caret" };
const _hoisted_22 = { class: "wb-nav-group-body" };
const _hoisted_23 = { class: "wb-nav-group" };
const _hoisted_24 = { class: "wb-nav-caret" };
const _hoisted_25 = { class: "wb-nav-group-body" };
const _hoisted_26 = { class: "wb-content" };
const _hoisted_27 = { class: "wb-tab-content" };
const _hoisted_28 = { class: "wb-list-toolbar" };
const _hoisted_29 = { class: "wb-query-row" };
const _hoisted_30 = { class: "wb-query-item" };
const _hoisted_31 = { class: "wb-query-item" };
const _hoisted_32 = { class: "wb-query-item" };
const _hoisted_33 = { class: "wb-btn-row" };
const _hoisted_34 = { key: 1 };
const _hoisted_35 = { class: "wb-tab-content" };
const _hoisted_36 = { class: "wb-list-toolbar" };
const _hoisted_37 = { class: "wb-query-row" };
const _hoisted_38 = { class: "wb-query-item" };
const _hoisted_39 = { class: "wb-query-item" };
const _hoisted_40 = { class: "wb-btn-row" };
const _hoisted_41 = { key: 1 };
const _hoisted_42 = { class: "wb-tab-content" };
const _hoisted_43 = { class: "wb-list-toolbar" };
const _hoisted_44 = { class: "wb-query-row" };
const _hoisted_45 = { class: "wb-query-item" };
const _hoisted_46 = { class: "wb-query-item" };
const _hoisted_47 = { class: "wb-query-item" };
const _hoisted_48 = { class: "wb-query-item" };
const _hoisted_49 = { class: "wb-btn-row" };
const _hoisted_50 = { key: 1 };
const _hoisted_51 = { class: "wb-tab-content" };
const _hoisted_52 = { class: "wb-list-toolbar" };
const _hoisted_53 = { class: "wb-query-row" };
const _hoisted_54 = { class: "wb-query-item" };
const _hoisted_55 = { class: "wb-query-item" };
const _hoisted_56 = { class: "wb-btn-row" };
const _hoisted_57 = { key: 1 };
const _hoisted_58 = { class: "wb-tab-content" };
const _hoisted_59 = { class: "wb-list-toolbar" };
const _hoisted_60 = { class: "wb-query-row" };
const _hoisted_61 = { class: "wb-query-item" };
const _hoisted_62 = { class: "wb-query-item" };
const _hoisted_63 = { class: "wb-btn-row" };
const _hoisted_64 = { key: 1 };
const _hoisted_65 = {
  key: 0,
  class: "wb-advanced-body"
};
const _hoisted_66 = { class: "wb-advanced-item" };
const _hoisted_67 = { class: "wb-advanced-item" };
const _hoisted_68 = { class: "wb-advanced-item" };
const _hoisted_69 = { class: "wb-advanced-actions" };
const _hoisted_70 = {
  key: 1,
  class: "wb-advanced-body"
};
const _hoisted_71 = { class: "wb-advanced-item" };
const _hoisted_72 = { class: "wb-advanced-item" };
const _hoisted_73 = { class: "wb-advanced-actions" };
const _hoisted_74 = {
  key: 2,
  class: "wb-advanced-body"
};
const _hoisted_75 = { class: "wb-advanced-item" };
const _hoisted_76 = { class: "wb-advanced-item" };
const _hoisted_77 = { class: "wb-advanced-item" };
const _hoisted_78 = { class: "wb-advanced-item" };
const _hoisted_79 = { class: "wb-advanced-item" };
const _hoisted_80 = { class: "wb-advanced-item" };
const _hoisted_81 = { class: "wb-advanced-actions" };
const _hoisted_82 = {
  key: 3,
  class: "wb-advanced-body"
};
const _hoisted_83 = { class: "wb-advanced-item" };
const _hoisted_84 = { class: "wb-advanced-item" };
const _hoisted_85 = { class: "wb-advanced-actions" };
const _hoisted_86 = {
  key: 4,
  class: "wb-advanced-body"
};
const _hoisted_87 = { class: "wb-advanced-item" };
const _hoisted_88 = { class: "wb-advanced-item" };
const _hoisted_89 = { class: "wb-advanced-actions" };
const workbenchName = '学工数据分析与决策通用工作台';
const mainTableName = 'lc_xg_ana_overview';
const mainModelId = '373144074254946304';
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
const activeNode = ref("lc_xg_ana_overview");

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
  const v = cellText("lc_xg_ana_overview", "metric_code", "input", mainRecord.value);
  if (v !== null && v !== undefined && v !== '' && v !== '—') return v
  return workbenchName
});

const fieldOptions = reactive({});
function subOf(key) {
  const k = String(key || '');
  if (k === "lc_xg_ana_overview" || k === "学工总览指标" || k === "373144074254946304") return { tableName: "lc_xg_ana_overview", moduleName: "学工总览指标", id: "373144074254946304", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_ana_college" || k === "学院学工对比" || k === "373144078222757888") return { tableName: "lc_xg_ana_college", moduleName: "学院学工对比", id: "373144078222757888", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_ana_warning" || k === "学生预警名单" || k === "373144082630971392") return { tableName: "lc_xg_ana_warning", moduleName: "学生预警名单", id: "373144082630971392", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_ana_aid" || k === "资助成效分析" || k === "373144087513141248") return { tableName: "lc_xg_ana_aid", moduleName: "资助成效分析", id: "373144087513141248", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_ana_study" || k === "学风分析" || k === "373144090876973056") return { tableName: "lc_xg_ana_study", moduleName: "学风分析", id: "373144090876973056", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  return null
}
function groupKeyOf(node) {
  const k = String(node || '');
  if (k === "lc_xg_ana_overview") return "cat_373144103107563520"
  if (k === "lc_xg_ana_overview") return "cat_373144103107563520"
  if (k === "学工总览指标") return "cat_373144103107563520"
  if (k === "学工总览指标") return "cat_373144103107563520"
  if (k === "lc_xg_ana_college") return "cat_373144103107563521"
  if (k === "lc_xg_ana_college") return "cat_373144103107563521"
  if (k === "学院学工对比") return "cat_373144103107563521"
  if (k === "学院学工对比") return "cat_373144103107563521"
  if (k === "lc_xg_ana_warning") return "cat_373144103111757824"
  if (k === "lc_xg_ana_warning") return "cat_373144103111757824"
  if (k === "学生预警名单") return "cat_373144103111757824"
  if (k === "学生预警名单") return "cat_373144103111757824"
  if (k === "lc_xg_ana_aid") return "cat_373144103111757825"
  if (k === "lc_xg_ana_aid") return "cat_373144103111757825"
  if (k === "资助成效分析") return "cat_373144103111757825"
  if (k === "资助成效分析") return "cat_373144103111757825"
  if (k === "lc_xg_ana_study") return "cat_373144103115952128"
  if (k === "lc_xg_ana_study") return "cat_373144103115952128"
  if (k === "学风分析") return "cat_373144103115952128"
  if (k === "学风分析") return "cat_373144103115952128"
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
    loadPermForModel("373144074254946304", "lc_xg_ana_overview"),
    loadPermForModel("373144078222757888", "lc_xg_ana_college"),
    loadPermForModel("373144082630971392", "lc_xg_ana_warning"),
    loadPermForModel("373144087513141248", "lc_xg_ana_aid"),
    loadPermForModel("373144090876973056", "lc_xg_ana_study")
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
  fieldOptions["lc_xg_ana_overview.period"] = parseTextOptions("本周:本周,本月:本月,本学期:本学期,本学年:本学年");
  try {
    const data = await metadataStore.getCategoryTree("lc_xg_ana_college_college", appId.value);
    fieldOptions["lc_xg_ana_college.college"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_xg_ana_college.college"] = [];
  }
  fieldOptions["lc_xg_ana_college.period"] = parseTextOptions("本月:本月,本学期:本学期,本学年:本学年");
  try {
    const data = await metadataStore.getCategoryTree("lc_xg_ana_warning_college", appId.value);
    fieldOptions["lc_xg_ana_warning.college"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_xg_ana_warning.college"] = [];
  }
  fieldOptions["lc_xg_ana_warning.warning_type"] = parseTextOptions("学业预警:学业预警,心理预警:心理预警,资助预警:资助预警,行为预警:行为预警");
  fieldOptions["lc_xg_ana_warning.warning_level"] = parseTextOptions("高:高,中:中,低:低");
  fieldOptions["lc_xg_ana_warning.handle_status"] = parseTextOptions("待处置:待处置,处置中:处置中,已闭环:已闭环");
  fieldOptions["lc_xg_ana_aid.period"] = parseTextOptions("本学期:本学期,本学年:本学年");
  try {
    const data = await metadataStore.getCategoryTree("lc_xg_ana_study_college", appId.value);
    fieldOptions["lc_xg_ana_study.college"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_xg_ana_study.college"] = [];
  }
  fieldOptions["lc_xg_ana_study.period"] = parseTextOptions("本学期:本学期,本学年:本学年");
  await loadOneToOneFormOptions();
}

async function loadOneToOneFormOptions() {
  // no pc-form select fields
}

function normalizeLoadedForm(tableName, row) {
  const form = { ...(row || {}) };
  // no switch/upload fields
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

subState["lc_xg_ana_overview"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_ana_overview"] = [];
subState["lc_xg_ana_college"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_ana_college"] = [];
subState["lc_xg_ana_warning"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_ana_warning"] = [];
subState["lc_xg_ana_aid"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_ana_aid"] = [];
subState["lc_xg_ana_study"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_ana_study"] = [];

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
  return "lc_xg_ana_overview"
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
  expandedGroups["cat_373144103107563520"] = true;
  expandedGroups["cat_373144103107563521"] = true;
  expandedGroups["cat_373144103111757824"] = true;
  expandedGroups["cat_373144103111757825"] = true;
  expandedGroups["cat_373144103115952128"] = true;
  await loadAllModelPermissions();
  await loadAllFieldOptions();
  await loadMainRecord();
  applyRouteNode();
  refreshActivePanel();
});

return (_ctx, _cache) => {
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_button = resolveComponent("el-button");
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
                _cache[115] || (_cache[115] = createElementVNode("span", { class: "wb-info-label" }, "指标名称：", -1)),
                createElementVNode("span", _hoisted_6, toDisplayString(cellText("lc_xg_ana_overview", "metric_name", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_7, [
                _cache[116] || (_cache[116] = createElementVNode("span", { class: "wb-info-label" }, "统计周期：", -1)),
                createElementVNode("span", _hoisted_8, toDisplayString(cellText("lc_xg_ana_overview", "period", "select", mainRecord.value)), 1)
              ])
            ])
          ])
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_9, [
      (!soloMode.value)
        ? (openBlock(), createElementBlock("div", _hoisted_10, [
            createElementVNode("div", _hoisted_11, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144103107563520'] !== false }]),
                onClick: _cache[0] || (_cache[0] = $event => (toggleGroup('cat_373144103107563520')))
              }, [
                _cache[117] || (_cache[117] = createElementVNode("span", null, "学工总览指标", -1)),
                createElementVNode("span", _hoisted_12, toDisplayString(expandedGroups['cat_373144103107563520'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_13, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_ana_overview' }]),
                  onClick: _cache[1] || (_cache[1] = $event => (selectNavNode('lc_xg_ana_overview')))
                }, [...(_cache[118] || (_cache[118] = [
                  createElementVNode("span", null, "学工总览指标", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144103107563520'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_14, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144103107563521'] !== false }]),
                onClick: _cache[2] || (_cache[2] = $event => (toggleGroup('cat_373144103107563521')))
              }, [
                _cache[119] || (_cache[119] = createElementVNode("span", null, "学院学工对比", -1)),
                createElementVNode("span", _hoisted_15, toDisplayString(expandedGroups['cat_373144103107563521'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_16, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_ana_college' }]),
                  onClick: _cache[3] || (_cache[3] = $event => (selectNavNode('lc_xg_ana_college')))
                }, [...(_cache[120] || (_cache[120] = [
                  createElementVNode("span", null, "学院学工对比", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144103107563521'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_17, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144103111757824'] !== false }]),
                onClick: _cache[4] || (_cache[4] = $event => (toggleGroup('cat_373144103111757824')))
              }, [
                _cache[121] || (_cache[121] = createElementVNode("span", null, "学生预警名单", -1)),
                createElementVNode("span", _hoisted_18, toDisplayString(expandedGroups['cat_373144103111757824'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_19, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_ana_warning' }]),
                  onClick: _cache[5] || (_cache[5] = $event => (selectNavNode('lc_xg_ana_warning')))
                }, [...(_cache[122] || (_cache[122] = [
                  createElementVNode("span", null, "学生预警名单", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144103111757824'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_20, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144103111757825'] !== false }]),
                onClick: _cache[6] || (_cache[6] = $event => (toggleGroup('cat_373144103111757825')))
              }, [
                _cache[123] || (_cache[123] = createElementVNode("span", null, "资助成效分析", -1)),
                createElementVNode("span", _hoisted_21, toDisplayString(expandedGroups['cat_373144103111757825'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_22, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_ana_aid' }]),
                  onClick: _cache[7] || (_cache[7] = $event => (selectNavNode('lc_xg_ana_aid')))
                }, [...(_cache[124] || (_cache[124] = [
                  createElementVNode("span", null, "资助成效分析", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144103111757825'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_23, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144103115952128'] !== false }]),
                onClick: _cache[8] || (_cache[8] = $event => (toggleGroup('cat_373144103115952128')))
              }, [
                _cache[125] || (_cache[125] = createElementVNode("span", null, "学风分析", -1)),
                createElementVNode("span", _hoisted_24, toDisplayString(expandedGroups['cat_373144103115952128'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_25, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_ana_study' }]),
                  onClick: _cache[9] || (_cache[9] = $event => (selectNavNode('lc_xg_ana_study')))
                }, [...(_cache[126] || (_cache[126] = [
                  createElementVNode("span", null, "学风分析", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144103115952128'] !== false]
              ])
            ])
          ]))
        : createCommentVNode("", true),
      createElementVNode("div", _hoisted_26, [
        withDirectives(createElementVNode("div", _hoisted_27, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_28, [
                  createElementVNode("div", _hoisted_29, [
                    createElementVNode("div", _hoisted_30, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_ana_overview'].query['metric_code'],
                        "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((subState['lc_xg_ana_overview'].query['metric_code']) = $event)),
                        clearable: "",
                        placeholder: "请输入指标编码",
                        onKeyup: _cache[11] || (_cache[11] = withKeys($event => (runSubQuery('lc_xg_ana_overview')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_31, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_ana_overview'].query['metric_name'],
                        "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((subState['lc_xg_ana_overview'].query['metric_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入指标名称",
                        onKeyup: _cache[13] || (_cache[13] = withKeys($event => (runSubQuery('lc_xg_ana_overview')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_32, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_ana_overview'].query['period'],
                        "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((subState['lc_xg_ana_overview'].query['period']) = $event)),
                        clearable: "",
                        placeholder: "请选择统计周期",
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
                  createElementVNode("div", _hoisted_33, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[15] || (_cache[15] = $event => (runSubQuery('lc_xg_ana_overview')))
                    }, {
                      default: withCtx(() => [...(_cache[127] || (_cache[127] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[16] || (_cache[16] = $event => (resetSubQuery('lc_xg_ana_overview')))
                    }, {
                      default: withCtx(() => [...(_cache[128] || (_cache[128] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[17] || (_cache[17] = $event => (openAdvancedQuery('lc_xg_ana_overview')))
                    }, {
                      default: withCtx(() => [...(_cache[129] || (_cache[129] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_ana_overview']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[18] || (_cache[18] = $event => (openEditor('sub', null, 'lc_xg_ana_overview')))
                        }, {
                          default: withCtx(() => [...(_cache[130] || (_cache[130] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_overview']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_ana_overview'),
                          onClick: _cache[19] || (_cache[19] = $event => (editSelected('lc_xg_ana_overview')))
                        }, {
                          default: withCtx(() => [...(_cache[131] || (_cache[131] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_overview']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_ana_overview'),
                          onClick: _cache[20] || (_cache[20] = $event => (removeSelected('lc_xg_ana_overview')))
                        }, {
                          default: withCtx(() => [...(_cache[132] || (_cache[132] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_overview']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_ana_overview'),
                          onClick: _cache[21] || (_cache[21] = $event => (viewSelected('lc_xg_ana_overview')))
                        }, {
                          default: withCtx(() => [...(_cache[133] || (_cache[133] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_overview']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[22] || (_cache[22] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[134] || (_cache[134] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_overview']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[23] || (_cache[23] = $event => (exportSubList('lc_xg_ana_overview')))
                        }, {
                          default: withCtx(() => [...(_cache[135] || (_cache[135] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_ana_overview']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[24] || (_cache[24] = rows => onSubSelectionChange('lc_xg_ana_overview', rows))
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
                      label: "指标编码",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_ana_overview']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_ana_overview', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_ana_overview", "metric_code", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_34, toDisplayString(cellText("lc_xg_ana_overview", "metric_code", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "指标名称",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_ana_overview", "metric_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "统计周期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_ana_overview", "period", "select", row)), 1)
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
                        (modelPerms['lc_xg_ana_overview']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_ana_overview', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[136] || (_cache[136] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_ana_overview']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_ana_overview', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[137] || (_cache[137] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_ana_overview']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_ana_overview', row.id, () => loadSubList('lc_xg_ana_overview')))
                            }, {
                              default: withCtx(() => [...(_cache[138] || (_cache[138] = [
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
                  [_directive_loading, subState['lc_xg_ana_overview']?.loading]
                ]),
                ((subState['lc_xg_ana_overview']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_ana_overview'].total,
                      "current-page": subState['lc_xg_ana_overview'].page,
                      "onUpdate:currentPage": _cache[25] || (_cache[25] = $event => ((subState['lc_xg_ana_overview'].page) = $event)),
                      "page-size": subState['lc_xg_ana_overview'].pageSize,
                      onCurrentChange: _cache[26] || (_cache[26] = () => loadSubList('lc_xg_ana_overview'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_ana_overview']
        ]),
        withDirectives(createElementVNode("div", _hoisted_35, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_36, [
                  createElementVNode("div", _hoisted_37, [
                    createElementVNode("div", _hoisted_38, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_ana_college'].query['college'],
                        "onUpdate:modelValue": _cache[27] || (_cache[27] = $event => ((subState['lc_xg_ana_college'].query['college']) = $event)),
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
                    createElementVNode("div", _hoisted_39, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_ana_college'].query['period'],
                        "onUpdate:modelValue": _cache[28] || (_cache[28] = $event => ((subState['lc_xg_ana_college'].query['period']) = $event)),
                        clearable: "",
                        placeholder: "请选择统计周期",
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
                  createElementVNode("div", _hoisted_40, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[29] || (_cache[29] = $event => (runSubQuery('lc_xg_ana_college')))
                    }, {
                      default: withCtx(() => [...(_cache[139] || (_cache[139] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[30] || (_cache[30] = $event => (resetSubQuery('lc_xg_ana_college')))
                    }, {
                      default: withCtx(() => [...(_cache[140] || (_cache[140] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[31] || (_cache[31] = $event => (openAdvancedQuery('lc_xg_ana_college')))
                    }, {
                      default: withCtx(() => [...(_cache[141] || (_cache[141] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_ana_college']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[32] || (_cache[32] = $event => (openEditor('sub', null, 'lc_xg_ana_college')))
                        }, {
                          default: withCtx(() => [...(_cache[142] || (_cache[142] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_college']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_ana_college'),
                          onClick: _cache[33] || (_cache[33] = $event => (editSelected('lc_xg_ana_college')))
                        }, {
                          default: withCtx(() => [...(_cache[143] || (_cache[143] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_college']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_ana_college'),
                          onClick: _cache[34] || (_cache[34] = $event => (removeSelected('lc_xg_ana_college')))
                        }, {
                          default: withCtx(() => [...(_cache[144] || (_cache[144] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_college']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_ana_college'),
                          onClick: _cache[35] || (_cache[35] = $event => (viewSelected('lc_xg_ana_college')))
                        }, {
                          default: withCtx(() => [...(_cache[145] || (_cache[145] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_college']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[36] || (_cache[36] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[146] || (_cache[146] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_college']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[37] || (_cache[37] = $event => (exportSubList('lc_xg_ana_college')))
                        }, {
                          default: withCtx(() => [...(_cache[147] || (_cache[147] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_ana_college']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[38] || (_cache[38] = rows => onSubSelectionChange('lc_xg_ana_college', rows))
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
                      label: "学院",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_ana_college']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_ana_college', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_ana_college", "college", "select", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_41, toDisplayString(cellText("lc_xg_ana_college", "college", "select", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "统计周期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_ana_college", "period", "select", row)), 1)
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
                        (modelPerms['lc_xg_ana_college']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_ana_college', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[148] || (_cache[148] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_ana_college']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_ana_college', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[149] || (_cache[149] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_ana_college']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_ana_college', row.id, () => loadSubList('lc_xg_ana_college')))
                            }, {
                              default: withCtx(() => [...(_cache[150] || (_cache[150] = [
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
                  [_directive_loading, subState['lc_xg_ana_college']?.loading]
                ]),
                ((subState['lc_xg_ana_college']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_ana_college'].total,
                      "current-page": subState['lc_xg_ana_college'].page,
                      "onUpdate:currentPage": _cache[39] || (_cache[39] = $event => ((subState['lc_xg_ana_college'].page) = $event)),
                      "page-size": subState['lc_xg_ana_college'].pageSize,
                      onCurrentChange: _cache[40] || (_cache[40] = () => loadSubList('lc_xg_ana_college'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_ana_college']
        ]),
        withDirectives(createElementVNode("div", _hoisted_42, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_43, [
                  createElementVNode("div", _hoisted_44, [
                    createElementVNode("div", _hoisted_45, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_ana_warning'].query['stu_no'],
                        "onUpdate:modelValue": _cache[41] || (_cache[41] = $event => ((subState['lc_xg_ana_warning'].query['stu_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入学号",
                        onKeyup: _cache[42] || (_cache[42] = withKeys($event => (runSubQuery('lc_xg_ana_warning')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_46, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_ana_warning'].query['student_name'],
                        "onUpdate:modelValue": _cache[43] || (_cache[43] = $event => ((subState['lc_xg_ana_warning'].query['student_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入学生姓名",
                        onKeyup: _cache[44] || (_cache[44] = withKeys($event => (runSubQuery('lc_xg_ana_warning')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_47, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_ana_warning'].query['college'],
                        "onUpdate:modelValue": _cache[45] || (_cache[45] = $event => ((subState['lc_xg_ana_warning'].query['college']) = $event)),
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
                    createElementVNode("div", _hoisted_48, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_ana_warning'].query['warning_type'],
                        "onUpdate:modelValue": _cache[46] || (_cache[46] = $event => ((subState['lc_xg_ana_warning'].query['warning_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择预警类型",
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
                  createElementVNode("div", _hoisted_49, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[47] || (_cache[47] = $event => (runSubQuery('lc_xg_ana_warning')))
                    }, {
                      default: withCtx(() => [...(_cache[151] || (_cache[151] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[48] || (_cache[48] = $event => (resetSubQuery('lc_xg_ana_warning')))
                    }, {
                      default: withCtx(() => [...(_cache[152] || (_cache[152] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[49] || (_cache[49] = $event => (openAdvancedQuery('lc_xg_ana_warning')))
                    }, {
                      default: withCtx(() => [...(_cache[153] || (_cache[153] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_ana_warning']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[50] || (_cache[50] = $event => (openEditor('sub', null, 'lc_xg_ana_warning')))
                        }, {
                          default: withCtx(() => [...(_cache[154] || (_cache[154] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_warning']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_ana_warning'),
                          onClick: _cache[51] || (_cache[51] = $event => (editSelected('lc_xg_ana_warning')))
                        }, {
                          default: withCtx(() => [...(_cache[155] || (_cache[155] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_warning']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_ana_warning'),
                          onClick: _cache[52] || (_cache[52] = $event => (removeSelected('lc_xg_ana_warning')))
                        }, {
                          default: withCtx(() => [...(_cache[156] || (_cache[156] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_warning']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_ana_warning'),
                          onClick: _cache[53] || (_cache[53] = $event => (viewSelected('lc_xg_ana_warning')))
                        }, {
                          default: withCtx(() => [...(_cache[157] || (_cache[157] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_warning']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[54] || (_cache[54] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[158] || (_cache[158] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_warning']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[55] || (_cache[55] = $event => (exportSubList('lc_xg_ana_warning')))
                        }, {
                          default: withCtx(() => [...(_cache[159] || (_cache[159] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_ana_warning']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[56] || (_cache[56] = rows => onSubSelectionChange('lc_xg_ana_warning', rows))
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
                        (modelPerms['lc_xg_ana_warning']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_ana_warning', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_ana_warning", "stu_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_50, toDisplayString(cellText("lc_xg_ana_warning", "stu_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学生姓名",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_ana_warning", "student_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学院",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_ana_warning", "college", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "预警类型",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_ana_warning", "warning_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "预警等级",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_ana_warning", "warning_level", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "处置状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_ana_warning", "handle_status", "select", row)), 1)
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
                        (modelPerms['lc_xg_ana_warning']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_ana_warning', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[160] || (_cache[160] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_ana_warning']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_ana_warning', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[161] || (_cache[161] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_ana_warning']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_ana_warning', row.id, () => loadSubList('lc_xg_ana_warning')))
                            }, {
                              default: withCtx(() => [...(_cache[162] || (_cache[162] = [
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
                  [_directive_loading, subState['lc_xg_ana_warning']?.loading]
                ]),
                ((subState['lc_xg_ana_warning']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_ana_warning'].total,
                      "current-page": subState['lc_xg_ana_warning'].page,
                      "onUpdate:currentPage": _cache[57] || (_cache[57] = $event => ((subState['lc_xg_ana_warning'].page) = $event)),
                      "page-size": subState['lc_xg_ana_warning'].pageSize,
                      onCurrentChange: _cache[58] || (_cache[58] = () => loadSubList('lc_xg_ana_warning'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_ana_warning']
        ]),
        withDirectives(createElementVNode("div", _hoisted_51, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_52, [
                  createElementVNode("div", _hoisted_53, [
                    createElementVNode("div", _hoisted_54, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_ana_aid'].query['period'],
                        "onUpdate:modelValue": _cache[59] || (_cache[59] = $event => ((subState['lc_xg_ana_aid'].query['period']) = $event)),
                        clearable: "",
                        placeholder: "请选择统计周期",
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
                    createElementVNode("div", _hoisted_55, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_ana_aid'].query['aid_project'],
                        "onUpdate:modelValue": _cache[60] || (_cache[60] = $event => ((subState['lc_xg_ana_aid'].query['aid_project']) = $event)),
                        clearable: "",
                        placeholder: "请输入资助项目",
                        onKeyup: _cache[61] || (_cache[61] = withKeys($event => (runSubQuery('lc_xg_ana_aid')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_56, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[62] || (_cache[62] = $event => (runSubQuery('lc_xg_ana_aid')))
                    }, {
                      default: withCtx(() => [...(_cache[163] || (_cache[163] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[63] || (_cache[63] = $event => (resetSubQuery('lc_xg_ana_aid')))
                    }, {
                      default: withCtx(() => [...(_cache[164] || (_cache[164] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[64] || (_cache[64] = $event => (openAdvancedQuery('lc_xg_ana_aid')))
                    }, {
                      default: withCtx(() => [...(_cache[165] || (_cache[165] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_ana_aid']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[65] || (_cache[65] = $event => (openEditor('sub', null, 'lc_xg_ana_aid')))
                        }, {
                          default: withCtx(() => [...(_cache[166] || (_cache[166] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_aid']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_ana_aid'),
                          onClick: _cache[66] || (_cache[66] = $event => (editSelected('lc_xg_ana_aid')))
                        }, {
                          default: withCtx(() => [...(_cache[167] || (_cache[167] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_aid']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_ana_aid'),
                          onClick: _cache[67] || (_cache[67] = $event => (removeSelected('lc_xg_ana_aid')))
                        }, {
                          default: withCtx(() => [...(_cache[168] || (_cache[168] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_aid']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_ana_aid'),
                          onClick: _cache[68] || (_cache[68] = $event => (viewSelected('lc_xg_ana_aid')))
                        }, {
                          default: withCtx(() => [...(_cache[169] || (_cache[169] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_aid']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[69] || (_cache[69] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[170] || (_cache[170] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_aid']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[70] || (_cache[70] = $event => (exportSubList('lc_xg_ana_aid')))
                        }, {
                          default: withCtx(() => [...(_cache[171] || (_cache[171] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_ana_aid']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[71] || (_cache[71] = rows => onSubSelectionChange('lc_xg_ana_aid', rows))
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
                      label: "统计周期",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_ana_aid']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_ana_aid', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_ana_aid", "period", "select", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_57, toDisplayString(cellText("lc_xg_ana_aid", "period", "select", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "资助项目",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_ana_aid", "aid_project", "input", row)), 1)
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
                        (modelPerms['lc_xg_ana_aid']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_ana_aid', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[172] || (_cache[172] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_ana_aid']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_ana_aid', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[173] || (_cache[173] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_ana_aid']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_ana_aid', row.id, () => loadSubList('lc_xg_ana_aid')))
                            }, {
                              default: withCtx(() => [...(_cache[174] || (_cache[174] = [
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
                  [_directive_loading, subState['lc_xg_ana_aid']?.loading]
                ]),
                ((subState['lc_xg_ana_aid']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_ana_aid'].total,
                      "current-page": subState['lc_xg_ana_aid'].page,
                      "onUpdate:currentPage": _cache[72] || (_cache[72] = $event => ((subState['lc_xg_ana_aid'].page) = $event)),
                      "page-size": subState['lc_xg_ana_aid'].pageSize,
                      onCurrentChange: _cache[73] || (_cache[73] = () => loadSubList('lc_xg_ana_aid'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_ana_aid']
        ]),
        withDirectives(createElementVNode("div", _hoisted_58, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_59, [
                  createElementVNode("div", _hoisted_60, [
                    createElementVNode("div", _hoisted_61, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_ana_study'].query['college'],
                        "onUpdate:modelValue": _cache[74] || (_cache[74] = $event => ((subState['lc_xg_ana_study'].query['college']) = $event)),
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
                    createElementVNode("div", _hoisted_62, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_ana_study'].query['period'],
                        "onUpdate:modelValue": _cache[75] || (_cache[75] = $event => ((subState['lc_xg_ana_study'].query['period']) = $event)),
                        clearable: "",
                        placeholder: "请选择统计周期",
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
                  createElementVNode("div", _hoisted_63, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[76] || (_cache[76] = $event => (runSubQuery('lc_xg_ana_study')))
                    }, {
                      default: withCtx(() => [...(_cache[175] || (_cache[175] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[77] || (_cache[77] = $event => (resetSubQuery('lc_xg_ana_study')))
                    }, {
                      default: withCtx(() => [...(_cache[176] || (_cache[176] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[78] || (_cache[78] = $event => (openAdvancedQuery('lc_xg_ana_study')))
                    }, {
                      default: withCtx(() => [...(_cache[177] || (_cache[177] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_ana_study']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[79] || (_cache[79] = $event => (openEditor('sub', null, 'lc_xg_ana_study')))
                        }, {
                          default: withCtx(() => [...(_cache[178] || (_cache[178] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_study']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_ana_study'),
                          onClick: _cache[80] || (_cache[80] = $event => (editSelected('lc_xg_ana_study')))
                        }, {
                          default: withCtx(() => [...(_cache[179] || (_cache[179] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_study']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_ana_study'),
                          onClick: _cache[81] || (_cache[81] = $event => (removeSelected('lc_xg_ana_study')))
                        }, {
                          default: withCtx(() => [...(_cache[180] || (_cache[180] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_study']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_ana_study'),
                          onClick: _cache[82] || (_cache[82] = $event => (viewSelected('lc_xg_ana_study')))
                        }, {
                          default: withCtx(() => [...(_cache[181] || (_cache[181] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_study']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[83] || (_cache[83] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[182] || (_cache[182] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_ana_study']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[84] || (_cache[84] = $event => (exportSubList('lc_xg_ana_study')))
                        }, {
                          default: withCtx(() => [...(_cache[183] || (_cache[183] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_ana_study']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[85] || (_cache[85] = rows => onSubSelectionChange('lc_xg_ana_study', rows))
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
                      label: "学院",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_ana_study']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_ana_study', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_ana_study", "college", "select", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_64, toDisplayString(cellText("lc_xg_ana_study", "college", "select", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "统计周期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_ana_study", "period", "select", row)), 1)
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
                        (modelPerms['lc_xg_ana_study']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_ana_study', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[184] || (_cache[184] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_ana_study']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_ana_study', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[185] || (_cache[185] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_ana_study']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_ana_study', row.id, () => loadSubList('lc_xg_ana_study')))
                            }, {
                              default: withCtx(() => [...(_cache[186] || (_cache[186] = [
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
                  [_directive_loading, subState['lc_xg_ana_study']?.loading]
                ]),
                ((subState['lc_xg_ana_study']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_ana_study'].total,
                      "current-page": subState['lc_xg_ana_study'].page,
                      "onUpdate:currentPage": _cache[86] || (_cache[86] = $event => ((subState['lc_xg_ana_study'].page) = $event)),
                      "page-size": subState['lc_xg_ana_study'].pageSize,
                      onCurrentChange: _cache[87] || (_cache[87] = () => loadSubList('lc_xg_ana_study'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_ana_study']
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
      "onUpdate:modelValue": _cache[113] || (_cache[113] = $event => ((advancedVisible).value = $event)),
      title: "高级查询",
      direction: "rtl",
      size: "420px",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (advancedTable.value === 'lc_xg_ana_overview')
          ? (openBlock(), createElementBlock("div", _hoisted_65, [
              createElementVNode("div", _hoisted_66, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_ana_overview'].query['metric_code'],
                  "onUpdate:modelValue": _cache[88] || (_cache[88] = $event => ((subState['lc_xg_ana_overview'].query['metric_code']) = $event)),
                  clearable: "",
                  placeholder: "请输入指标编码"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_67, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_ana_overview'].query['metric_name'],
                  "onUpdate:modelValue": _cache[89] || (_cache[89] = $event => ((subState['lc_xg_ana_overview'].query['metric_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入指标名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_68, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_ana_overview'].query['period'],
                  "onUpdate:modelValue": _cache[90] || (_cache[90] = $event => ((subState['lc_xg_ana_overview'].query['period']) = $event)),
                  clearable: "",
                  placeholder: "请选择统计周期",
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
              createElementVNode("div", _hoisted_69, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[91] || (_cache[91] = $event => {runSubQuery('lc_xg_ana_overview'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[187] || (_cache[187] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[92] || (_cache[92] = $event => (resetSubQuery('lc_xg_ana_overview')))
                }, {
                  default: withCtx(() => [...(_cache[188] || (_cache[188] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_ana_college')
          ? (openBlock(), createElementBlock("div", _hoisted_70, [
              createElementVNode("div", _hoisted_71, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_ana_college'].query['college'],
                  "onUpdate:modelValue": _cache[93] || (_cache[93] = $event => ((subState['lc_xg_ana_college'].query['college']) = $event)),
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
              createElementVNode("div", _hoisted_72, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_ana_college'].query['period'],
                  "onUpdate:modelValue": _cache[94] || (_cache[94] = $event => ((subState['lc_xg_ana_college'].query['period']) = $event)),
                  clearable: "",
                  placeholder: "请选择统计周期",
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
              createElementVNode("div", _hoisted_73, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[95] || (_cache[95] = $event => {runSubQuery('lc_xg_ana_college'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[189] || (_cache[189] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[96] || (_cache[96] = $event => (resetSubQuery('lc_xg_ana_college')))
                }, {
                  default: withCtx(() => [...(_cache[190] || (_cache[190] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_ana_warning')
          ? (openBlock(), createElementBlock("div", _hoisted_74, [
              createElementVNode("div", _hoisted_75, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_ana_warning'].query['stu_no'],
                  "onUpdate:modelValue": _cache[97] || (_cache[97] = $event => ((subState['lc_xg_ana_warning'].query['stu_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入学号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_76, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_ana_warning'].query['student_name'],
                  "onUpdate:modelValue": _cache[98] || (_cache[98] = $event => ((subState['lc_xg_ana_warning'].query['student_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入学生姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_77, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_ana_warning'].query['college'],
                  "onUpdate:modelValue": _cache[99] || (_cache[99] = $event => ((subState['lc_xg_ana_warning'].query['college']) = $event)),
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
              createElementVNode("div", _hoisted_78, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_ana_warning'].query['warning_type'],
                  "onUpdate:modelValue": _cache[100] || (_cache[100] = $event => ((subState['lc_xg_ana_warning'].query['warning_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择预警类型",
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
              createElementVNode("div", _hoisted_79, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_ana_warning'].query['warning_level'],
                  "onUpdate:modelValue": _cache[101] || (_cache[101] = $event => ((subState['lc_xg_ana_warning'].query['warning_level']) = $event)),
                  clearable: "",
                  placeholder: "请选择预警等级",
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
              createElementVNode("div", _hoisted_80, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_ana_warning'].query['handle_status'],
                  "onUpdate:modelValue": _cache[102] || (_cache[102] = $event => ((subState['lc_xg_ana_warning'].query['handle_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择处置状态",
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
              createElementVNode("div", _hoisted_81, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[103] || (_cache[103] = $event => {runSubQuery('lc_xg_ana_warning'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[191] || (_cache[191] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[104] || (_cache[104] = $event => (resetSubQuery('lc_xg_ana_warning')))
                }, {
                  default: withCtx(() => [...(_cache[192] || (_cache[192] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_ana_aid')
          ? (openBlock(), createElementBlock("div", _hoisted_82, [
              createElementVNode("div", _hoisted_83, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_ana_aid'].query['period'],
                  "onUpdate:modelValue": _cache[105] || (_cache[105] = $event => ((subState['lc_xg_ana_aid'].query['period']) = $event)),
                  clearable: "",
                  placeholder: "请选择统计周期",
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
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_ana_aid'].query['aid_project'],
                  "onUpdate:modelValue": _cache[106] || (_cache[106] = $event => ((subState['lc_xg_ana_aid'].query['aid_project']) = $event)),
                  clearable: "",
                  placeholder: "请输入资助项目"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_85, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[107] || (_cache[107] = $event => {runSubQuery('lc_xg_ana_aid'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[193] || (_cache[193] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[108] || (_cache[108] = $event => (resetSubQuery('lc_xg_ana_aid')))
                }, {
                  default: withCtx(() => [...(_cache[194] || (_cache[194] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_ana_study')
          ? (openBlock(), createElementBlock("div", _hoisted_86, [
              createElementVNode("div", _hoisted_87, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_ana_study'].query['college'],
                  "onUpdate:modelValue": _cache[109] || (_cache[109] = $event => ((subState['lc_xg_ana_study'].query['college']) = $event)),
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
              createElementVNode("div", _hoisted_88, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_ana_study'].query['period'],
                  "onUpdate:modelValue": _cache[110] || (_cache[110] = $event => ((subState['lc_xg_ana_study'].query['period']) = $event)),
                  clearable: "",
                  placeholder: "请选择统计周期",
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
              createElementVNode("div", _hoisted_89, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[111] || (_cache[111] = $event => {runSubQuery('lc_xg_ana_study'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[195] || (_cache[195] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[112] || (_cache[112] = $event => (resetSubQuery('lc_xg_ana_study')))
                }, {
                  default: withCtx(() => [...(_cache[196] || (_cache[196] = [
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
      "onUpdate:modelValue": _cache[114] || (_cache[114] = $event => ((formOpen).value = $event)),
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-9d791db4"]]);

export { Page, Page as default };
