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
const _hoisted_33 = { class: "wb-nav-group" };
const _hoisted_34 = { class: "wb-nav-caret" };
const _hoisted_35 = { class: "wb-nav-group-body" };
const _hoisted_36 = { class: "wb-nav-group" };
const _hoisted_37 = { class: "wb-nav-caret" };
const _hoisted_38 = { class: "wb-nav-group-body" };
const _hoisted_39 = { class: "wb-content" };
const _hoisted_40 = { class: "wb-tab-content" };
const _hoisted_41 = { class: "wb-list-toolbar" };
const _hoisted_42 = { class: "wb-query-row" };
const _hoisted_43 = { class: "wb-query-item" };
const _hoisted_44 = { class: "wb-query-item" };
const _hoisted_45 = { class: "wb-query-item" };
const _hoisted_46 = { class: "wb-query-item" };
const _hoisted_47 = { class: "wb-btn-row" };
const _hoisted_48 = { key: 1 };
const _hoisted_49 = { class: "wb-tab-content" };
const _hoisted_50 = { class: "wb-list-toolbar" };
const _hoisted_51 = { class: "wb-query-row" };
const _hoisted_52 = { class: "wb-query-item" };
const _hoisted_53 = { class: "wb-query-item" };
const _hoisted_54 = { class: "wb-query-item" };
const _hoisted_55 = { class: "wb-btn-row" };
const _hoisted_56 = { key: 1 };
const _hoisted_57 = { class: "wb-tab-content" };
const _hoisted_58 = { class: "wb-list-toolbar" };
const _hoisted_59 = { class: "wb-query-row" };
const _hoisted_60 = { class: "wb-query-item" };
const _hoisted_61 = { class: "wb-query-item" };
const _hoisted_62 = { class: "wb-query-item" };
const _hoisted_63 = { class: "wb-query-item" };
const _hoisted_64 = { class: "wb-btn-row" };
const _hoisted_65 = { key: 1 };
const _hoisted_66 = { class: "wb-tab-content" };
const _hoisted_67 = { class: "wb-list-toolbar" };
const _hoisted_68 = { class: "wb-query-row" };
const _hoisted_69 = { class: "wb-query-item" };
const _hoisted_70 = { class: "wb-query-item" };
const _hoisted_71 = { class: "wb-query-item" };
const _hoisted_72 = { class: "wb-query-item" };
const _hoisted_73 = { class: "wb-btn-row" };
const _hoisted_74 = { key: 1 };
const _hoisted_75 = { class: "wb-tab-content" };
const _hoisted_76 = { class: "wb-list-toolbar" };
const _hoisted_77 = { class: "wb-query-row" };
const _hoisted_78 = { class: "wb-query-item" };
const _hoisted_79 = { class: "wb-query-item" };
const _hoisted_80 = { class: "wb-query-item" };
const _hoisted_81 = { class: "wb-query-item" };
const _hoisted_82 = { class: "wb-btn-row" };
const _hoisted_83 = { key: 1 };
const _hoisted_84 = { class: "wb-tab-content" };
const _hoisted_85 = { class: "wb-list-toolbar" };
const _hoisted_86 = { class: "wb-query-row" };
const _hoisted_87 = { class: "wb-query-item" };
const _hoisted_88 = { class: "wb-btn-row" };
const _hoisted_89 = { key: 1 };
const _hoisted_90 = { class: "wb-tab-content" };
const _hoisted_91 = { class: "wb-list-toolbar" };
const _hoisted_92 = { class: "wb-query-row" };
const _hoisted_93 = { class: "wb-query-item" };
const _hoisted_94 = { class: "wb-query-item" };
const _hoisted_95 = { class: "wb-query-item" };
const _hoisted_96 = { class: "wb-query-item" };
const _hoisted_97 = { class: "wb-btn-row" };
const _hoisted_98 = { key: 1 };
const _hoisted_99 = { class: "wb-tab-content" };
const _hoisted_100 = { class: "wb-list-toolbar" };
const _hoisted_101 = { class: "wb-query-row" };
const _hoisted_102 = { class: "wb-query-item" };
const _hoisted_103 = { class: "wb-btn-row" };
const _hoisted_104 = { key: 1 };
const _hoisted_105 = {
  key: 0,
  class: "wb-advanced-body"
};
const _hoisted_106 = { class: "wb-advanced-item" };
const _hoisted_107 = { class: "wb-advanced-item" };
const _hoisted_108 = { class: "wb-advanced-item" };
const _hoisted_109 = { class: "wb-advanced-item" };
const _hoisted_110 = { class: "wb-advanced-item" };
const _hoisted_111 = { class: "wb-advanced-item" };
const _hoisted_112 = { class: "wb-advanced-item" };
const _hoisted_113 = { class: "wb-advanced-actions" };
const _hoisted_114 = {
  key: 1,
  class: "wb-advanced-body"
};
const _hoisted_115 = { class: "wb-advanced-item" };
const _hoisted_116 = { class: "wb-advanced-item" };
const _hoisted_117 = { class: "wb-advanced-item" };
const _hoisted_118 = { class: "wb-advanced-actions" };
const _hoisted_119 = {
  key: 2,
  class: "wb-advanced-body"
};
const _hoisted_120 = { class: "wb-advanced-item" };
const _hoisted_121 = { class: "wb-advanced-item" };
const _hoisted_122 = { class: "wb-advanced-item" };
const _hoisted_123 = { class: "wb-advanced-item" };
const _hoisted_124 = { class: "wb-advanced-item" };
const _hoisted_125 = { class: "wb-advanced-item" };
const _hoisted_126 = { class: "wb-advanced-actions" };
const _hoisted_127 = {
  key: 3,
  class: "wb-advanced-body"
};
const _hoisted_128 = { class: "wb-advanced-item" };
const _hoisted_129 = { class: "wb-advanced-item" };
const _hoisted_130 = { class: "wb-advanced-item" };
const _hoisted_131 = { class: "wb-advanced-item" };
const _hoisted_132 = { class: "wb-advanced-actions" };
const _hoisted_133 = {
  key: 4,
  class: "wb-advanced-body"
};
const _hoisted_134 = { class: "wb-advanced-item" };
const _hoisted_135 = { class: "wb-advanced-item" };
const _hoisted_136 = { class: "wb-advanced-item" };
const _hoisted_137 = { class: "wb-advanced-item" };
const _hoisted_138 = { class: "wb-advanced-item" };
const _hoisted_139 = { class: "wb-advanced-item" };
const _hoisted_140 = { class: "wb-advanced-item" };
const _hoisted_141 = { class: "wb-advanced-actions" };
const _hoisted_142 = {
  key: 5,
  class: "wb-advanced-body"
};
const _hoisted_143 = { class: "wb-advanced-item" };
const _hoisted_144 = { class: "wb-advanced-actions" };
const _hoisted_145 = {
  key: 6,
  class: "wb-advanced-body"
};
const _hoisted_146 = { class: "wb-advanced-item" };
const _hoisted_147 = { class: "wb-advanced-item" };
const _hoisted_148 = { class: "wb-advanced-item" };
const _hoisted_149 = { class: "wb-advanced-item" };
const _hoisted_150 = { class: "wb-advanced-item" };
const _hoisted_151 = { class: "wb-advanced-actions" };
const _hoisted_152 = {
  key: 7,
  class: "wb-advanced-body"
};
const _hoisted_153 = { class: "wb-advanced-item" };
const _hoisted_154 = { class: "wb-advanced-actions" };
const workbenchName = '学工日常事务管理通用工作台';
const mainTableName = 'lc_xg_leave';
const mainModelId = '373143910941331456';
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
const activeNode = ref("lc_xg_leave");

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
  const v = cellText("lc_xg_leave", "leave_no", "input", mainRecord.value);
  if (v !== null && v !== undefined && v !== '' && v !== '—') return v
  return workbenchName
});

const fieldOptions = reactive({});
function subOf(key) {
  const k = String(key || '');
  if (k === "lc_xg_leave" || k === "请假申请" || k === "373143910941331456") return { tableName: "lc_xg_leave", moduleName: "请假申请", id: "373143910941331456", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_leave_ext" || k === "请假延期" || k === "373143917291507712") return { tableName: "lc_xg_leave_ext", moduleName: "请假延期", id: "373143917291507712", oneToOne: false, listServiceCode: "api_wb_373143957980450816_list_lc_xg_leave_ext", linkMode: "relation", relateFieldName: "ext_list", fkColumnName: "" }
  if (k === "lc_xg_return" || k === "离返校登记" || k === "373143921078964224") return { tableName: "lc_xg_return", moduleName: "离返校登记", id: "373143921078964224", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_attendance" || k === "考勤上报" || k === "373143925692698624") return { tableName: "lc_xg_attendance", moduleName: "考勤上报", id: "373143925692698624", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_dormcheck" || k === "宿舍检查" || k === "373143929945722880") return { tableName: "lc_xg_dormcheck", moduleName: "宿舍检查", id: "373143929945722880", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_dormcheck_item" || k === "检查明细" || k === "373143934630760448") return { tableName: "lc_xg_dormcheck_item", moduleName: "检查明细", id: "373143934630760448", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_talk" || k === "谈心谈话" || k === "373143937168314368") return { tableName: "lc_xg_talk", moduleName: "谈心谈话", id: "373143937168314368", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_talk_follow" || k === "谈话跟进" || k === "373143942054678528") return { tableName: "lc_xg_talk_follow", moduleName: "谈话跟进", id: "373143942054678528", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  return null
}
function groupKeyOf(node) {
  const k = String(node || '');
  if (k === "lc_xg_leave") return "cat_373143957980450817"
  if (k === "lc_xg_leave") return "cat_373143957980450817"
  if (k === "请假申请") return "cat_373143957980450817"
  if (k === "请假申请") return "cat_373143957980450817"
  if (k === "lc_xg_leave_ext") return "cat_373143957988839424"
  if (k === "lc_xg_leave_ext") return "cat_373143957988839424"
  if (k === "请假延期") return "cat_373143957988839424"
  if (k === "请假延期") return "cat_373143957988839424"
  if (k === "lc_xg_return") return "cat_373143957988839425"
  if (k === "lc_xg_return") return "cat_373143957988839425"
  if (k === "离返校登记") return "cat_373143957988839425"
  if (k === "离返校登记") return "cat_373143957988839425"
  if (k === "lc_xg_attendance") return "cat_373143957993033728"
  if (k === "lc_xg_attendance") return "cat_373143957993033728"
  if (k === "考勤上报") return "cat_373143957993033728"
  if (k === "考勤上报") return "cat_373143957993033728"
  if (k === "lc_xg_dormcheck") return "cat_373143957993033729"
  if (k === "lc_xg_dormcheck") return "cat_373143957993033729"
  if (k === "宿舍检查") return "cat_373143957993033729"
  if (k === "宿舍检查") return "cat_373143957993033729"
  if (k === "lc_xg_dormcheck_item") return "cat_373143957997228032"
  if (k === "lc_xg_dormcheck_item") return "cat_373143957997228032"
  if (k === "检查明细") return "cat_373143957997228032"
  if (k === "检查明细") return "cat_373143957997228032"
  if (k === "lc_xg_talk") return "cat_373143957997228033"
  if (k === "lc_xg_talk") return "cat_373143957997228033"
  if (k === "谈心谈话") return "cat_373143957997228033"
  if (k === "谈心谈话") return "cat_373143957997228033"
  if (k === "lc_xg_talk_follow") return "cat_373143957997228034"
  if (k === "lc_xg_talk_follow") return "cat_373143957997228034"
  if (k === "谈话跟进") return "cat_373143957997228034"
  if (k === "谈话跟进") return "cat_373143957997228034"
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
    loadPermForModel("373143910941331456", "lc_xg_leave"),
    loadPermForModel("373143917291507712", "lc_xg_leave_ext"),
    loadPermForModel("373143921078964224", "lc_xg_return"),
    loadPermForModel("373143925692698624", "lc_xg_attendance"),
    loadPermForModel("373143929945722880", "lc_xg_dormcheck"),
    loadPermForModel("373143934630760448", "lc_xg_dormcheck_item"),
    loadPermForModel("373143937168314368", "lc_xg_talk"),
    loadPermForModel("373143942054678528", "lc_xg_talk_follow")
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
  try {
    const data = await metadataStore.getCategoryTree("lc_xg_leave_leave_type", appId.value);
    fieldOptions["lc_xg_leave.leave_type"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_xg_leave.leave_type"] = [];
  }
  fieldOptions["lc_xg_leave_ext.ext_status"] = parseTextOptions("待审批:待审批,已通过:已通过,已驳回:已驳回");
  fieldOptions["lc_xg_return.transport"] = parseTextOptions("火车:火车,飞机:飞机,汽车:汽车,自驾:自驾,其他:其他");
  fieldOptions["lc_xg_dormcheck.check_type"] = parseTextOptions("卫生检查:卫生检查,安全检查:安全检查,夜不归宿:夜不归宿");
  fieldOptions["lc_xg_talk.talk_type"] = parseTextOptions("学业:学业,心理:心理,生活:生活,就业:就业");
  fieldOptions["lc_xg_talk_follow.follow_way"] = parseTextOptions("面谈:面谈,电话:电话,微信:微信,家访:家访");
  await loadOneToOneFormOptions();
}

async function loadOneToOneFormOptions() {
  // no pc-form select fields
}

function normalizeLoadedForm(tableName, row) {
  const form = { ...(row || {}) };
    if (tableName === "lc_xg_leave") {

    {
      const v = form["proof_file"];
      if (typeof v === 'string' && v) {
        try { form["proof_file"] = JSON.parse(v); } catch (e) { form["proof_file"] = []; }
      } else if (!v) {
        form["proof_file"] = [];
      }
    }
  } else   if (tableName === "lc_xg_leave") {

    {
      const v = form["proof_file"];
      if (typeof v === 'string' && v) {
        try { form["proof_file"] = JSON.parse(v); } catch (e) { form["proof_file"] = []; }
      } else if (!v) {
        form["proof_file"] = [];
      }
    }
  } else   if (tableName === "lc_xg_dormcheck_item") {
    {
      const v = form["is_rectified"];
      form["is_rectified"] = (v === true || v === 1 || v === '1') ? '1' : '0';
    }

  } else   if (tableName === "lc_xg_talk") {
    {
      const v = form["need_follow"];
      form["need_follow"] = (v === true || v === 1 || v === '1') ? '1' : '0';
    }

  } else   if (tableName === "lc_xg_talk_follow") {
    {
      const v = form["is_closed"];
      form["is_closed"] = (v === true || v === 1 || v === '1') ? '1' : '0';
    }

  }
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

subState["lc_xg_leave"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_leave"] = [];
subState["lc_xg_leave_ext"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_leave_ext"] = [];
subState["lc_xg_return"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_return"] = [];
subState["lc_xg_attendance"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_attendance"] = [];
subState["lc_xg_dormcheck"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_dormcheck"] = [];
subState["lc_xg_dormcheck_item"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_dormcheck_item"] = [];
subState["lc_xg_talk"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_talk"] = [];
subState["lc_xg_talk_follow"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_talk_follow"] = [];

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
  return "lc_xg_leave"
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
  expandedGroups["cat_373143957980450817"] = true;
  expandedGroups["cat_373143957988839424"] = true;
  expandedGroups["cat_373143957988839425"] = true;
  expandedGroups["cat_373143957993033728"] = true;
  expandedGroups["cat_373143957993033729"] = true;
  expandedGroups["cat_373143957997228032"] = true;
  expandedGroups["cat_373143957997228033"] = true;
  expandedGroups["cat_373143957997228034"] = true;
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
  const _component_el_date_picker = resolveComponent("el-date-picker");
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
                _cache[205] || (_cache[205] = createElementVNode("span", { class: "wb-info-label" }, "学生姓名：", -1)),
                createElementVNode("span", _hoisted_6, toDisplayString(cellText("lc_xg_leave", "student_name", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_7, [
                _cache[206] || (_cache[206] = createElementVNode("span", { class: "wb-info-label" }, "学号：", -1)),
                createElementVNode("span", _hoisted_8, toDisplayString(cellText("lc_xg_leave", "stu_no", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_9, [
                _cache[207] || (_cache[207] = createElementVNode("span", { class: "wb-info-label" }, "请假类型：", -1)),
                createElementVNode("span", _hoisted_10, toDisplayString(cellText("lc_xg_leave", "leave_type", "select", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_11, [
                _cache[208] || (_cache[208] = createElementVNode("span", { class: "wb-info-label" }, "开始时间：", -1)),
                createElementVNode("span", _hoisted_12, toDisplayString(cellText("lc_xg_leave", "start_time", "datetime", mainRecord.value)), 1)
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
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373143957980450817'] !== false }]),
                onClick: _cache[0] || (_cache[0] = $event => (toggleGroup('cat_373143957980450817')))
              }, [
                _cache[209] || (_cache[209] = createElementVNode("span", null, "请假申请", -1)),
                createElementVNode("span", _hoisted_16, toDisplayString(expandedGroups['cat_373143957980450817'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_17, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_leave' }]),
                  onClick: _cache[1] || (_cache[1] = $event => (selectNavNode('lc_xg_leave')))
                }, [...(_cache[210] || (_cache[210] = [
                  createElementVNode("span", null, "请假申请", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373143957980450817'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_18, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373143957988839424'] !== false }]),
                onClick: _cache[2] || (_cache[2] = $event => (toggleGroup('cat_373143957988839424')))
              }, [
                _cache[211] || (_cache[211] = createElementVNode("span", null, "请假延期", -1)),
                createElementVNode("span", _hoisted_19, toDisplayString(expandedGroups['cat_373143957988839424'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_20, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_leave_ext' }]),
                  onClick: _cache[3] || (_cache[3] = $event => (selectNavNode('lc_xg_leave_ext')))
                }, [...(_cache[212] || (_cache[212] = [
                  createElementVNode("span", null, "请假延期", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373143957988839424'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_21, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373143957988839425'] !== false }]),
                onClick: _cache[4] || (_cache[4] = $event => (toggleGroup('cat_373143957988839425')))
              }, [
                _cache[213] || (_cache[213] = createElementVNode("span", null, "离返校登记", -1)),
                createElementVNode("span", _hoisted_22, toDisplayString(expandedGroups['cat_373143957988839425'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_23, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_return' }]),
                  onClick: _cache[5] || (_cache[5] = $event => (selectNavNode('lc_xg_return')))
                }, [...(_cache[214] || (_cache[214] = [
                  createElementVNode("span", null, "离返校登记", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373143957988839425'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_24, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373143957993033728'] !== false }]),
                onClick: _cache[6] || (_cache[6] = $event => (toggleGroup('cat_373143957993033728')))
              }, [
                _cache[215] || (_cache[215] = createElementVNode("span", null, "考勤上报", -1)),
                createElementVNode("span", _hoisted_25, toDisplayString(expandedGroups['cat_373143957993033728'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_26, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_attendance' }]),
                  onClick: _cache[7] || (_cache[7] = $event => (selectNavNode('lc_xg_attendance')))
                }, [...(_cache[216] || (_cache[216] = [
                  createElementVNode("span", null, "考勤上报", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373143957993033728'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_27, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373143957993033729'] !== false }]),
                onClick: _cache[8] || (_cache[8] = $event => (toggleGroup('cat_373143957993033729')))
              }, [
                _cache[217] || (_cache[217] = createElementVNode("span", null, "宿舍检查", -1)),
                createElementVNode("span", _hoisted_28, toDisplayString(expandedGroups['cat_373143957993033729'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_29, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_dormcheck' }]),
                  onClick: _cache[9] || (_cache[9] = $event => (selectNavNode('lc_xg_dormcheck')))
                }, [...(_cache[218] || (_cache[218] = [
                  createElementVNode("span", null, "宿舍检查", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373143957993033729'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_30, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373143957997228032'] !== false }]),
                onClick: _cache[10] || (_cache[10] = $event => (toggleGroup('cat_373143957997228032')))
              }, [
                _cache[219] || (_cache[219] = createElementVNode("span", null, "检查明细", -1)),
                createElementVNode("span", _hoisted_31, toDisplayString(expandedGroups['cat_373143957997228032'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_32, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_dormcheck_item' }]),
                  onClick: _cache[11] || (_cache[11] = $event => (selectNavNode('lc_xg_dormcheck_item')))
                }, [...(_cache[220] || (_cache[220] = [
                  createElementVNode("span", null, "检查明细", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373143957997228032'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_33, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373143957997228033'] !== false }]),
                onClick: _cache[12] || (_cache[12] = $event => (toggleGroup('cat_373143957997228033')))
              }, [
                _cache[221] || (_cache[221] = createElementVNode("span", null, "谈心谈话", -1)),
                createElementVNode("span", _hoisted_34, toDisplayString(expandedGroups['cat_373143957997228033'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_35, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_talk' }]),
                  onClick: _cache[13] || (_cache[13] = $event => (selectNavNode('lc_xg_talk')))
                }, [...(_cache[222] || (_cache[222] = [
                  createElementVNode("span", null, "谈心谈话", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373143957997228033'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_36, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373143957997228034'] !== false }]),
                onClick: _cache[14] || (_cache[14] = $event => (toggleGroup('cat_373143957997228034')))
              }, [
                _cache[223] || (_cache[223] = createElementVNode("span", null, "谈话跟进", -1)),
                createElementVNode("span", _hoisted_37, toDisplayString(expandedGroups['cat_373143957997228034'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_38, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_talk_follow' }]),
                  onClick: _cache[15] || (_cache[15] = $event => (selectNavNode('lc_xg_talk_follow')))
                }, [...(_cache[224] || (_cache[224] = [
                  createElementVNode("span", null, "谈话跟进", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373143957997228034'] !== false]
              ])
            ])
          ]))
        : createCommentVNode("", true),
      createElementVNode("div", _hoisted_39, [
        withDirectives(createElementVNode("div", _hoisted_40, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_41, [
                  createElementVNode("div", _hoisted_42, [
                    createElementVNode("div", _hoisted_43, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_leave'].query['leave_no'],
                        "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((subState['lc_xg_leave'].query['leave_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入请假编号",
                        onKeyup: _cache[17] || (_cache[17] = withKeys($event => (runSubQuery('lc_xg_leave')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_44, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_leave'].query['student_name'],
                        "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((subState['lc_xg_leave'].query['student_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入学生姓名",
                        onKeyup: _cache[19] || (_cache[19] = withKeys($event => (runSubQuery('lc_xg_leave')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_45, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_leave'].query['stu_no'],
                        "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((subState['lc_xg_leave'].query['stu_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入学号",
                        onKeyup: _cache[21] || (_cache[21] = withKeys($event => (runSubQuery('lc_xg_leave')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_46, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_leave'].query['leave_type'],
                        "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((subState['lc_xg_leave'].query['leave_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择请假类型",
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
                  createElementVNode("div", _hoisted_47, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[23] || (_cache[23] = $event => (runSubQuery('lc_xg_leave')))
                    }, {
                      default: withCtx(() => [...(_cache[225] || (_cache[225] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[24] || (_cache[24] = $event => (resetSubQuery('lc_xg_leave')))
                    }, {
                      default: withCtx(() => [...(_cache[226] || (_cache[226] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[25] || (_cache[25] = $event => (openAdvancedQuery('lc_xg_leave')))
                    }, {
                      default: withCtx(() => [...(_cache[227] || (_cache[227] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_leave']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[26] || (_cache[26] = $event => (openEditor('sub', null, 'lc_xg_leave')))
                        }, {
                          default: withCtx(() => [...(_cache[228] || (_cache[228] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_leave']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_leave'),
                          onClick: _cache[27] || (_cache[27] = $event => (editSelected('lc_xg_leave')))
                        }, {
                          default: withCtx(() => [...(_cache[229] || (_cache[229] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_leave']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_leave'),
                          onClick: _cache[28] || (_cache[28] = $event => (removeSelected('lc_xg_leave')))
                        }, {
                          default: withCtx(() => [...(_cache[230] || (_cache[230] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_leave']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_leave'),
                          onClick: _cache[29] || (_cache[29] = $event => (viewSelected('lc_xg_leave')))
                        }, {
                          default: withCtx(() => [...(_cache[231] || (_cache[231] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_leave']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[30] || (_cache[30] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[232] || (_cache[232] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_leave']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[31] || (_cache[31] = $event => (exportSubList('lc_xg_leave')))
                        }, {
                          default: withCtx(() => [...(_cache[233] || (_cache[233] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_leave']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[32] || (_cache[32] = rows => onSubSelectionChange('lc_xg_leave', rows))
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
                      label: "请假编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_leave']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_leave', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_leave", "leave_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_48, toDisplayString(cellText("lc_xg_leave", "leave_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学生姓名",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_leave", "student_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_leave", "stu_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "请假类型",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_leave", "leave_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "开始时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_leave", "start_time", "datetime", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "结束时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_leave", "end_time", "datetime", row)), 1)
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
                        (modelPerms['lc_xg_leave']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_leave', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[234] || (_cache[234] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_leave']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_leave', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[235] || (_cache[235] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_leave']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_leave', row.id, () => loadSubList('lc_xg_leave')))
                            }, {
                              default: withCtx(() => [...(_cache[236] || (_cache[236] = [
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
                  [_directive_loading, subState['lc_xg_leave']?.loading]
                ]),
                ((subState['lc_xg_leave']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_leave'].total,
                      "current-page": subState['lc_xg_leave'].page,
                      "onUpdate:currentPage": _cache[33] || (_cache[33] = $event => ((subState['lc_xg_leave'].page) = $event)),
                      "page-size": subState['lc_xg_leave'].pageSize,
                      onCurrentChange: _cache[34] || (_cache[34] = () => loadSubList('lc_xg_leave'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_leave']
        ]),
        withDirectives(createElementVNode("div", _hoisted_49, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_50, [
                  createElementVNode("div", _hoisted_51, [
                    createElementVNode("div", _hoisted_52, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_leave_ext'].query['ext_days'],
                        "onUpdate:modelValue": _cache[35] || (_cache[35] = $event => ((subState['lc_xg_leave_ext'].query['ext_days']) = $event)),
                        clearable: "",
                        placeholder: "请输入延期天数",
                        onKeyup: _cache[36] || (_cache[36] = withKeys($event => (runSubQuery('lc_xg_leave_ext')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_53, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_xg_leave_ext'].query['new_end_time'],
                        "onUpdate:modelValue": _cache[37] || (_cache[37] = $event => ((subState['lc_xg_leave_ext'].query['new_end_time']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择新结束时间",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_54, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_leave_ext'].query['ext_status'],
                        "onUpdate:modelValue": _cache[38] || (_cache[38] = $event => ((subState['lc_xg_leave_ext'].query['ext_status']) = $event)),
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
                  createElementVNode("div", _hoisted_55, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[39] || (_cache[39] = $event => (runSubQuery('lc_xg_leave_ext')))
                    }, {
                      default: withCtx(() => [...(_cache[237] || (_cache[237] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[40] || (_cache[40] = $event => (resetSubQuery('lc_xg_leave_ext')))
                    }, {
                      default: withCtx(() => [...(_cache[238] || (_cache[238] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[41] || (_cache[41] = $event => (openAdvancedQuery('lc_xg_leave_ext')))
                    }, {
                      default: withCtx(() => [...(_cache[239] || (_cache[239] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_leave_ext']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[42] || (_cache[42] = $event => (openEditor('sub', null, 'lc_xg_leave_ext')))
                        }, {
                          default: withCtx(() => [...(_cache[240] || (_cache[240] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_leave_ext']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_leave_ext'),
                          onClick: _cache[43] || (_cache[43] = $event => (editSelected('lc_xg_leave_ext')))
                        }, {
                          default: withCtx(() => [...(_cache[241] || (_cache[241] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_leave_ext']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_leave_ext'),
                          onClick: _cache[44] || (_cache[44] = $event => (removeSelected('lc_xg_leave_ext')))
                        }, {
                          default: withCtx(() => [...(_cache[242] || (_cache[242] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_leave_ext']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_leave_ext'),
                          onClick: _cache[45] || (_cache[45] = $event => (viewSelected('lc_xg_leave_ext')))
                        }, {
                          default: withCtx(() => [...(_cache[243] || (_cache[243] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_leave_ext']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[46] || (_cache[46] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[244] || (_cache[244] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_leave_ext']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[47] || (_cache[47] = $event => (exportSubList('lc_xg_leave_ext')))
                        }, {
                          default: withCtx(() => [...(_cache[245] || (_cache[245] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_leave_ext']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[48] || (_cache[48] = rows => onSubSelectionChange('lc_xg_leave_ext', rows))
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
                      label: "延期天数",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_leave_ext']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_leave_ext', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_leave_ext", "ext_days", "number", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_56, toDisplayString(cellText("lc_xg_leave_ext", "ext_days", "number", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "新结束时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_leave_ext", "new_end_time", "datetime", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "审批状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_leave_ext", "ext_status", "select", row)), 1)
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
                        (modelPerms['lc_xg_leave_ext']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_leave_ext', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[246] || (_cache[246] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_leave_ext']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_leave_ext', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[247] || (_cache[247] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_leave_ext']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_leave_ext', row.id, () => loadSubList('lc_xg_leave_ext')))
                            }, {
                              default: withCtx(() => [...(_cache[248] || (_cache[248] = [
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
                  [_directive_loading, subState['lc_xg_leave_ext']?.loading]
                ]),
                ((subState['lc_xg_leave_ext']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_leave_ext'].total,
                      "current-page": subState['lc_xg_leave_ext'].page,
                      "onUpdate:currentPage": _cache[49] || (_cache[49] = $event => ((subState['lc_xg_leave_ext'].page) = $event)),
                      "page-size": subState['lc_xg_leave_ext'].pageSize,
                      onCurrentChange: _cache[50] || (_cache[50] = () => loadSubList('lc_xg_leave_ext'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_leave_ext']
        ]),
        withDirectives(createElementVNode("div", _hoisted_57, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_58, [
                  createElementVNode("div", _hoisted_59, [
                    createElementVNode("div", _hoisted_60, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_return'].query['record_no'],
                        "onUpdate:modelValue": _cache[51] || (_cache[51] = $event => ((subState['lc_xg_return'].query['record_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入登记编号",
                        onKeyup: _cache[52] || (_cache[52] = withKeys($event => (runSubQuery('lc_xg_return')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_61, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_return'].query['student_name'],
                        "onUpdate:modelValue": _cache[53] || (_cache[53] = $event => ((subState['lc_xg_return'].query['student_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入学生姓名",
                        onKeyup: _cache[54] || (_cache[54] = withKeys($event => (runSubQuery('lc_xg_return')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_62, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_return'].query['stu_no'],
                        "onUpdate:modelValue": _cache[55] || (_cache[55] = $event => ((subState['lc_xg_return'].query['stu_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入学号",
                        onKeyup: _cache[56] || (_cache[56] = withKeys($event => (runSubQuery('lc_xg_return')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_63, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_xg_return'].query['leave_time'],
                        "onUpdate:modelValue": _cache[57] || (_cache[57] = $event => ((subState['lc_xg_return'].query['leave_time']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择离校时间",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_64, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[58] || (_cache[58] = $event => (runSubQuery('lc_xg_return')))
                    }, {
                      default: withCtx(() => [...(_cache[249] || (_cache[249] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[59] || (_cache[59] = $event => (resetSubQuery('lc_xg_return')))
                    }, {
                      default: withCtx(() => [...(_cache[250] || (_cache[250] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[60] || (_cache[60] = $event => (openAdvancedQuery('lc_xg_return')))
                    }, {
                      default: withCtx(() => [...(_cache[251] || (_cache[251] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_return']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[61] || (_cache[61] = $event => (openEditor('sub', null, 'lc_xg_return')))
                        }, {
                          default: withCtx(() => [...(_cache[252] || (_cache[252] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_return']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_return'),
                          onClick: _cache[62] || (_cache[62] = $event => (editSelected('lc_xg_return')))
                        }, {
                          default: withCtx(() => [...(_cache[253] || (_cache[253] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_return']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_return'),
                          onClick: _cache[63] || (_cache[63] = $event => (removeSelected('lc_xg_return')))
                        }, {
                          default: withCtx(() => [...(_cache[254] || (_cache[254] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_return']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_return'),
                          onClick: _cache[64] || (_cache[64] = $event => (viewSelected('lc_xg_return')))
                        }, {
                          default: withCtx(() => [...(_cache[255] || (_cache[255] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_return']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[65] || (_cache[65] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[256] || (_cache[256] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_return']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[66] || (_cache[66] = $event => (exportSubList('lc_xg_return')))
                        }, {
                          default: withCtx(() => [...(_cache[257] || (_cache[257] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_return']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[67] || (_cache[67] = rows => onSubSelectionChange('lc_xg_return', rows))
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
                      label: "登记编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_return']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_return', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_return", "record_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_65, toDisplayString(cellText("lc_xg_return", "record_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学生姓名",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_return", "student_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_return", "stu_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "离校时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_return", "leave_time", "datetime", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "预计返校时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_return", "plan_return", "datetime", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "交通方式",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_return", "transport", "select", row)), 1)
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
                        (modelPerms['lc_xg_return']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_return', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[258] || (_cache[258] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_return']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_return', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[259] || (_cache[259] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_return']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_return', row.id, () => loadSubList('lc_xg_return')))
                            }, {
                              default: withCtx(() => [...(_cache[260] || (_cache[260] = [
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
                  [_directive_loading, subState['lc_xg_return']?.loading]
                ]),
                ((subState['lc_xg_return']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_return'].total,
                      "current-page": subState['lc_xg_return'].page,
                      "onUpdate:currentPage": _cache[68] || (_cache[68] = $event => ((subState['lc_xg_return'].page) = $event)),
                      "page-size": subState['lc_xg_return'].pageSize,
                      onCurrentChange: _cache[69] || (_cache[69] = () => loadSubList('lc_xg_return'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_return']
        ]),
        withDirectives(createElementVNode("div", _hoisted_66, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_67, [
                  createElementVNode("div", _hoisted_68, [
                    createElementVNode("div", _hoisted_69, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_attendance'].query['report_no'],
                        "onUpdate:modelValue": _cache[70] || (_cache[70] = $event => ((subState['lc_xg_attendance'].query['report_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入上报编号",
                        onKeyup: _cache[71] || (_cache[71] = withKeys($event => (runSubQuery('lc_xg_attendance')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_70, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_attendance'].query['class_name'],
                        "onUpdate:modelValue": _cache[72] || (_cache[72] = $event => ((subState['lc_xg_attendance'].query['class_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入班级",
                        onKeyup: _cache[73] || (_cache[73] = withKeys($event => (runSubQuery('lc_xg_attendance')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_71, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_xg_attendance'].query['report_date'],
                        "onUpdate:modelValue": _cache[74] || (_cache[74] = $event => ((subState['lc_xg_attendance'].query['report_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择上报日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_72, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_attendance'].query['report_status'],
                        "onUpdate:modelValue": _cache[75] || (_cache[75] = $event => ((subState['lc_xg_attendance'].query['report_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择上报状态",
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
                  createElementVNode("div", _hoisted_73, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[76] || (_cache[76] = $event => (runSubQuery('lc_xg_attendance')))
                    }, {
                      default: withCtx(() => [...(_cache[261] || (_cache[261] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[77] || (_cache[77] = $event => (resetSubQuery('lc_xg_attendance')))
                    }, {
                      default: withCtx(() => [...(_cache[262] || (_cache[262] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[78] || (_cache[78] = $event => (openAdvancedQuery('lc_xg_attendance')))
                    }, {
                      default: withCtx(() => [...(_cache[263] || (_cache[263] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_attendance']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[79] || (_cache[79] = $event => (openEditor('sub', null, 'lc_xg_attendance')))
                        }, {
                          default: withCtx(() => [...(_cache[264] || (_cache[264] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_attendance']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_attendance'),
                          onClick: _cache[80] || (_cache[80] = $event => (editSelected('lc_xg_attendance')))
                        }, {
                          default: withCtx(() => [...(_cache[265] || (_cache[265] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_attendance']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_attendance'),
                          onClick: _cache[81] || (_cache[81] = $event => (removeSelected('lc_xg_attendance')))
                        }, {
                          default: withCtx(() => [...(_cache[266] || (_cache[266] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_attendance']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_attendance'),
                          onClick: _cache[82] || (_cache[82] = $event => (viewSelected('lc_xg_attendance')))
                        }, {
                          default: withCtx(() => [...(_cache[267] || (_cache[267] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_attendance']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[83] || (_cache[83] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[268] || (_cache[268] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_attendance']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[84] || (_cache[84] = $event => (exportSubList('lc_xg_attendance')))
                        }, {
                          default: withCtx(() => [...(_cache[269] || (_cache[269] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_attendance']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[85] || (_cache[85] = rows => onSubSelectionChange('lc_xg_attendance', rows))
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
                      label: "上报编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_attendance']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_attendance', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_attendance", "report_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_74, toDisplayString(cellText("lc_xg_attendance", "report_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "班级",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_attendance", "class_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "上报日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_attendance", "report_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "应到人数",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_attendance", "should_count", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "实到人数",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_attendance", "actual_count", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "缺勤人数",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_attendance", "absent_count", "number", row)), 1)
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
                        (modelPerms['lc_xg_attendance']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_attendance', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[270] || (_cache[270] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_attendance']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_attendance', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[271] || (_cache[271] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_attendance']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_attendance', row.id, () => loadSubList('lc_xg_attendance')))
                            }, {
                              default: withCtx(() => [...(_cache[272] || (_cache[272] = [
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
                  [_directive_loading, subState['lc_xg_attendance']?.loading]
                ]),
                ((subState['lc_xg_attendance']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_attendance'].total,
                      "current-page": subState['lc_xg_attendance'].page,
                      "onUpdate:currentPage": _cache[86] || (_cache[86] = $event => ((subState['lc_xg_attendance'].page) = $event)),
                      "page-size": subState['lc_xg_attendance'].pageSize,
                      onCurrentChange: _cache[87] || (_cache[87] = () => loadSubList('lc_xg_attendance'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_attendance']
        ]),
        withDirectives(createElementVNode("div", _hoisted_75, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_76, [
                  createElementVNode("div", _hoisted_77, [
                    createElementVNode("div", _hoisted_78, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_dormcheck'].query['check_no'],
                        "onUpdate:modelValue": _cache[88] || (_cache[88] = $event => ((subState['lc_xg_dormcheck'].query['check_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入检查编号",
                        onKeyup: _cache[89] || (_cache[89] = withKeys($event => (runSubQuery('lc_xg_dormcheck')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_79, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_dormcheck'].query['dorm_building'],
                        "onUpdate:modelValue": _cache[90] || (_cache[90] = $event => ((subState['lc_xg_dormcheck'].query['dorm_building']) = $event)),
                        clearable: "",
                        placeholder: "请输入宿舍楼",
                        onKeyup: _cache[91] || (_cache[91] = withKeys($event => (runSubQuery('lc_xg_dormcheck')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_80, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_dormcheck'].query['room_no'],
                        "onUpdate:modelValue": _cache[92] || (_cache[92] = $event => ((subState['lc_xg_dormcheck'].query['room_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入房间号",
                        onKeyup: _cache[93] || (_cache[93] = withKeys($event => (runSubQuery('lc_xg_dormcheck')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_81, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_xg_dormcheck'].query['check_date'],
                        "onUpdate:modelValue": _cache[94] || (_cache[94] = $event => ((subState['lc_xg_dormcheck'].query['check_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择检查日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_82, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[95] || (_cache[95] = $event => (runSubQuery('lc_xg_dormcheck')))
                    }, {
                      default: withCtx(() => [...(_cache[273] || (_cache[273] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[96] || (_cache[96] = $event => (resetSubQuery('lc_xg_dormcheck')))
                    }, {
                      default: withCtx(() => [...(_cache[274] || (_cache[274] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[97] || (_cache[97] = $event => (openAdvancedQuery('lc_xg_dormcheck')))
                    }, {
                      default: withCtx(() => [...(_cache[275] || (_cache[275] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_dormcheck']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[98] || (_cache[98] = $event => (openEditor('sub', null, 'lc_xg_dormcheck')))
                        }, {
                          default: withCtx(() => [...(_cache[276] || (_cache[276] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_dormcheck']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_dormcheck'),
                          onClick: _cache[99] || (_cache[99] = $event => (editSelected('lc_xg_dormcheck')))
                        }, {
                          default: withCtx(() => [...(_cache[277] || (_cache[277] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_dormcheck']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_dormcheck'),
                          onClick: _cache[100] || (_cache[100] = $event => (removeSelected('lc_xg_dormcheck')))
                        }, {
                          default: withCtx(() => [...(_cache[278] || (_cache[278] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_dormcheck']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_dormcheck'),
                          onClick: _cache[101] || (_cache[101] = $event => (viewSelected('lc_xg_dormcheck')))
                        }, {
                          default: withCtx(() => [...(_cache[279] || (_cache[279] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_dormcheck']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[102] || (_cache[102] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[280] || (_cache[280] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_dormcheck']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[103] || (_cache[103] = $event => (exportSubList('lc_xg_dormcheck')))
                        }, {
                          default: withCtx(() => [...(_cache[281] || (_cache[281] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_dormcheck']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[104] || (_cache[104] = rows => onSubSelectionChange('lc_xg_dormcheck', rows))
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
                      label: "检查编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_dormcheck']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_dormcheck', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_dormcheck", "check_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_83, toDisplayString(cellText("lc_xg_dormcheck", "check_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "宿舍楼",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_dormcheck", "dorm_building", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "房间号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_dormcheck", "room_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "检查日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_dormcheck", "check_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "检查类型",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_dormcheck", "check_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "检查得分",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_dormcheck", "score", "number", row)), 1)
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
                        (modelPerms['lc_xg_dormcheck']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_dormcheck', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[282] || (_cache[282] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_dormcheck']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_dormcheck', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[283] || (_cache[283] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_dormcheck']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_dormcheck', row.id, () => loadSubList('lc_xg_dormcheck')))
                            }, {
                              default: withCtx(() => [...(_cache[284] || (_cache[284] = [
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
                  [_directive_loading, subState['lc_xg_dormcheck']?.loading]
                ]),
                ((subState['lc_xg_dormcheck']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_dormcheck'].total,
                      "current-page": subState['lc_xg_dormcheck'].page,
                      "onUpdate:currentPage": _cache[105] || (_cache[105] = $event => ((subState['lc_xg_dormcheck'].page) = $event)),
                      "page-size": subState['lc_xg_dormcheck'].pageSize,
                      onCurrentChange: _cache[106] || (_cache[106] = () => loadSubList('lc_xg_dormcheck'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_dormcheck']
        ]),
        withDirectives(createElementVNode("div", _hoisted_84, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_85, [
                  createElementVNode("div", _hoisted_86, [
                    createElementVNode("div", _hoisted_87, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_dormcheck_item'].query['item_name'],
                        "onUpdate:modelValue": _cache[107] || (_cache[107] = $event => ((subState['lc_xg_dormcheck_item'].query['item_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入检查项",
                        onKeyup: _cache[108] || (_cache[108] = withKeys($event => (runSubQuery('lc_xg_dormcheck_item')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_88, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[109] || (_cache[109] = $event => (runSubQuery('lc_xg_dormcheck_item')))
                    }, {
                      default: withCtx(() => [...(_cache[285] || (_cache[285] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[110] || (_cache[110] = $event => (resetSubQuery('lc_xg_dormcheck_item')))
                    }, {
                      default: withCtx(() => [...(_cache[286] || (_cache[286] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[111] || (_cache[111] = $event => (openAdvancedQuery('lc_xg_dormcheck_item')))
                    }, {
                      default: withCtx(() => [...(_cache[287] || (_cache[287] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_dormcheck_item']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[112] || (_cache[112] = $event => (openEditor('sub', null, 'lc_xg_dormcheck_item')))
                        }, {
                          default: withCtx(() => [...(_cache[288] || (_cache[288] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_dormcheck_item']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_dormcheck_item'),
                          onClick: _cache[113] || (_cache[113] = $event => (editSelected('lc_xg_dormcheck_item')))
                        }, {
                          default: withCtx(() => [...(_cache[289] || (_cache[289] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_dormcheck_item']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_dormcheck_item'),
                          onClick: _cache[114] || (_cache[114] = $event => (removeSelected('lc_xg_dormcheck_item')))
                        }, {
                          default: withCtx(() => [...(_cache[290] || (_cache[290] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_dormcheck_item']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_dormcheck_item'),
                          onClick: _cache[115] || (_cache[115] = $event => (viewSelected('lc_xg_dormcheck_item')))
                        }, {
                          default: withCtx(() => [...(_cache[291] || (_cache[291] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_dormcheck_item']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[116] || (_cache[116] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[292] || (_cache[292] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_dormcheck_item']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[117] || (_cache[117] = $event => (exportSubList('lc_xg_dormcheck_item')))
                        }, {
                          default: withCtx(() => [...(_cache[293] || (_cache[293] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_dormcheck_item']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[118] || (_cache[118] = rows => onSubSelectionChange('lc_xg_dormcheck_item', rows))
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
                      label: "检查项",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_dormcheck_item']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_dormcheck_item', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_dormcheck_item", "item_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_89, toDisplayString(cellText("lc_xg_dormcheck_item", "item_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "扣分",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_dormcheck_item", "deduct_score", "number", row)), 1)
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
                        (modelPerms['lc_xg_dormcheck_item']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_dormcheck_item', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[294] || (_cache[294] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_dormcheck_item']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_dormcheck_item', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[295] || (_cache[295] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_dormcheck_item']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_dormcheck_item', row.id, () => loadSubList('lc_xg_dormcheck_item')))
                            }, {
                              default: withCtx(() => [...(_cache[296] || (_cache[296] = [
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
                  [_directive_loading, subState['lc_xg_dormcheck_item']?.loading]
                ]),
                ((subState['lc_xg_dormcheck_item']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_dormcheck_item'].total,
                      "current-page": subState['lc_xg_dormcheck_item'].page,
                      "onUpdate:currentPage": _cache[119] || (_cache[119] = $event => ((subState['lc_xg_dormcheck_item'].page) = $event)),
                      "page-size": subState['lc_xg_dormcheck_item'].pageSize,
                      onCurrentChange: _cache[120] || (_cache[120] = () => loadSubList('lc_xg_dormcheck_item'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_dormcheck_item']
        ]),
        withDirectives(createElementVNode("div", _hoisted_90, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_91, [
                  createElementVNode("div", _hoisted_92, [
                    createElementVNode("div", _hoisted_93, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_talk'].query['talk_no'],
                        "onUpdate:modelValue": _cache[121] || (_cache[121] = $event => ((subState['lc_xg_talk'].query['talk_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入谈话编号",
                        onKeyup: _cache[122] || (_cache[122] = withKeys($event => (runSubQuery('lc_xg_talk')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_94, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_talk'].query['student_name'],
                        "onUpdate:modelValue": _cache[123] || (_cache[123] = $event => ((subState['lc_xg_talk'].query['student_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入学生姓名",
                        onKeyup: _cache[124] || (_cache[124] = withKeys($event => (runSubQuery('lc_xg_talk')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_95, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_talk'].query['stu_no'],
                        "onUpdate:modelValue": _cache[125] || (_cache[125] = $event => ((subState['lc_xg_talk'].query['stu_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入学号",
                        onKeyup: _cache[126] || (_cache[126] = withKeys($event => (runSubQuery('lc_xg_talk')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_96, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_talk'].query['talk_type'],
                        "onUpdate:modelValue": _cache[127] || (_cache[127] = $event => ((subState['lc_xg_talk'].query['talk_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择谈话类型",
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
                  createElementVNode("div", _hoisted_97, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[128] || (_cache[128] = $event => (runSubQuery('lc_xg_talk')))
                    }, {
                      default: withCtx(() => [...(_cache[297] || (_cache[297] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[129] || (_cache[129] = $event => (resetSubQuery('lc_xg_talk')))
                    }, {
                      default: withCtx(() => [...(_cache[298] || (_cache[298] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[130] || (_cache[130] = $event => (openAdvancedQuery('lc_xg_talk')))
                    }, {
                      default: withCtx(() => [...(_cache[299] || (_cache[299] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_talk']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[131] || (_cache[131] = $event => (openEditor('sub', null, 'lc_xg_talk')))
                        }, {
                          default: withCtx(() => [...(_cache[300] || (_cache[300] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_talk']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_talk'),
                          onClick: _cache[132] || (_cache[132] = $event => (editSelected('lc_xg_talk')))
                        }, {
                          default: withCtx(() => [...(_cache[301] || (_cache[301] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_talk']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_talk'),
                          onClick: _cache[133] || (_cache[133] = $event => (removeSelected('lc_xg_talk')))
                        }, {
                          default: withCtx(() => [...(_cache[302] || (_cache[302] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_talk']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_talk'),
                          onClick: _cache[134] || (_cache[134] = $event => (viewSelected('lc_xg_talk')))
                        }, {
                          default: withCtx(() => [...(_cache[303] || (_cache[303] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_talk']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[135] || (_cache[135] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[304] || (_cache[304] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_talk']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[136] || (_cache[136] = $event => (exportSubList('lc_xg_talk')))
                        }, {
                          default: withCtx(() => [...(_cache[305] || (_cache[305] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_talk']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[137] || (_cache[137] = rows => onSubSelectionChange('lc_xg_talk', rows))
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
                      label: "谈话编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_talk']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_talk', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_talk", "talk_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_98, toDisplayString(cellText("lc_xg_talk", "talk_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学生姓名",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_talk", "student_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_talk", "stu_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "谈话类型",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_talk", "talk_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "谈话时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_talk", "talk_time", "datetime", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "谈话主题",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_talk", "talk_topic", "input", row)), 1)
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
                        (modelPerms['lc_xg_talk']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_talk', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[306] || (_cache[306] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_talk']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_talk', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[307] || (_cache[307] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_talk']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_talk', row.id, () => loadSubList('lc_xg_talk')))
                            }, {
                              default: withCtx(() => [...(_cache[308] || (_cache[308] = [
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
                  [_directive_loading, subState['lc_xg_talk']?.loading]
                ]),
                ((subState['lc_xg_talk']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_talk'].total,
                      "current-page": subState['lc_xg_talk'].page,
                      "onUpdate:currentPage": _cache[138] || (_cache[138] = $event => ((subState['lc_xg_talk'].page) = $event)),
                      "page-size": subState['lc_xg_talk'].pageSize,
                      onCurrentChange: _cache[139] || (_cache[139] = () => loadSubList('lc_xg_talk'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_talk']
        ]),
        withDirectives(createElementVNode("div", _hoisted_99, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_100, [
                  createElementVNode("div", _hoisted_101, [
                    createElementVNode("div", _hoisted_102, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_xg_talk_follow'].query['follow_date'],
                        "onUpdate:modelValue": _cache[140] || (_cache[140] = $event => ((subState['lc_xg_talk_follow'].query['follow_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择跟进日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_103, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[141] || (_cache[141] = $event => (runSubQuery('lc_xg_talk_follow')))
                    }, {
                      default: withCtx(() => [...(_cache[309] || (_cache[309] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[142] || (_cache[142] = $event => (resetSubQuery('lc_xg_talk_follow')))
                    }, {
                      default: withCtx(() => [...(_cache[310] || (_cache[310] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[143] || (_cache[143] = $event => (openAdvancedQuery('lc_xg_talk_follow')))
                    }, {
                      default: withCtx(() => [...(_cache[311] || (_cache[311] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_talk_follow']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[144] || (_cache[144] = $event => (openEditor('sub', null, 'lc_xg_talk_follow')))
                        }, {
                          default: withCtx(() => [...(_cache[312] || (_cache[312] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_talk_follow']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_talk_follow'),
                          onClick: _cache[145] || (_cache[145] = $event => (editSelected('lc_xg_talk_follow')))
                        }, {
                          default: withCtx(() => [...(_cache[313] || (_cache[313] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_talk_follow']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_talk_follow'),
                          onClick: _cache[146] || (_cache[146] = $event => (removeSelected('lc_xg_talk_follow')))
                        }, {
                          default: withCtx(() => [...(_cache[314] || (_cache[314] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_talk_follow']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_talk_follow'),
                          onClick: _cache[147] || (_cache[147] = $event => (viewSelected('lc_xg_talk_follow')))
                        }, {
                          default: withCtx(() => [...(_cache[315] || (_cache[315] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_talk_follow']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[148] || (_cache[148] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[316] || (_cache[316] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_talk_follow']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[149] || (_cache[149] = $event => (exportSubList('lc_xg_talk_follow')))
                        }, {
                          default: withCtx(() => [...(_cache[317] || (_cache[317] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_talk_follow']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[150] || (_cache[150] = rows => onSubSelectionChange('lc_xg_talk_follow', rows))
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
                      label: "跟进日期",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_talk_follow']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_talk_follow', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_talk_follow", "follow_date", "date", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_104, toDisplayString(cellText("lc_xg_talk_follow", "follow_date", "date", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "跟进方式",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_talk_follow", "follow_way", "select", row)), 1)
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
                        (modelPerms['lc_xg_talk_follow']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_talk_follow', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[318] || (_cache[318] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_talk_follow']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_talk_follow', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[319] || (_cache[319] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_talk_follow']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_talk_follow', row.id, () => loadSubList('lc_xg_talk_follow')))
                            }, {
                              default: withCtx(() => [...(_cache[320] || (_cache[320] = [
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
                  [_directive_loading, subState['lc_xg_talk_follow']?.loading]
                ]),
                ((subState['lc_xg_talk_follow']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_talk_follow'].total,
                      "current-page": subState['lc_xg_talk_follow'].page,
                      "onUpdate:currentPage": _cache[151] || (_cache[151] = $event => ((subState['lc_xg_talk_follow'].page) = $event)),
                      "page-size": subState['lc_xg_talk_follow'].pageSize,
                      onCurrentChange: _cache[152] || (_cache[152] = () => loadSubList('lc_xg_talk_follow'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_talk_follow']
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
      "onUpdate:modelValue": _cache[203] || (_cache[203] = $event => ((advancedVisible).value = $event)),
      title: "高级查询",
      direction: "rtl",
      size: "420px",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (advancedTable.value === 'lc_xg_leave')
          ? (openBlock(), createElementBlock("div", _hoisted_105, [
              createElementVNode("div", _hoisted_106, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_leave'].query['leave_no'],
                  "onUpdate:modelValue": _cache[153] || (_cache[153] = $event => ((subState['lc_xg_leave'].query['leave_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入请假编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_107, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_leave'].query['student_name'],
                  "onUpdate:modelValue": _cache[154] || (_cache[154] = $event => ((subState['lc_xg_leave'].query['student_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入学生姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_108, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_leave'].query['stu_no'],
                  "onUpdate:modelValue": _cache[155] || (_cache[155] = $event => ((subState['lc_xg_leave'].query['stu_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入学号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_109, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_leave'].query['leave_type'],
                  "onUpdate:modelValue": _cache[156] || (_cache[156] = $event => ((subState['lc_xg_leave'].query['leave_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择请假类型",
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
              createElementVNode("div", _hoisted_110, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_xg_leave'].query['start_time'],
                  "onUpdate:modelValue": _cache[157] || (_cache[157] = $event => ((subState['lc_xg_leave'].query['start_time']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择开始时间",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_111, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_xg_leave'].query['end_time'],
                  "onUpdate:modelValue": _cache[158] || (_cache[158] = $event => ((subState['lc_xg_leave'].query['end_time']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择结束时间",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_112, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_leave'].query['apply_status'],
                  "onUpdate:modelValue": _cache[159] || (_cache[159] = $event => ((subState['lc_xg_leave'].query['apply_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择申请状态",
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
              createElementVNode("div", _hoisted_113, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[160] || (_cache[160] = $event => {runSubQuery('lc_xg_leave'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[321] || (_cache[321] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[161] || (_cache[161] = $event => (resetSubQuery('lc_xg_leave')))
                }, {
                  default: withCtx(() => [...(_cache[322] || (_cache[322] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_leave_ext')
          ? (openBlock(), createElementBlock("div", _hoisted_114, [
              createElementVNode("div", _hoisted_115, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_leave_ext'].query['ext_days'],
                  "onUpdate:modelValue": _cache[162] || (_cache[162] = $event => ((subState['lc_xg_leave_ext'].query['ext_days']) = $event)),
                  clearable: "",
                  placeholder: "请输入延期天数"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_116, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_xg_leave_ext'].query['new_end_time'],
                  "onUpdate:modelValue": _cache[163] || (_cache[163] = $event => ((subState['lc_xg_leave_ext'].query['new_end_time']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择新结束时间",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_117, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_leave_ext'].query['ext_status'],
                  "onUpdate:modelValue": _cache[164] || (_cache[164] = $event => ((subState['lc_xg_leave_ext'].query['ext_status']) = $event)),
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
              createElementVNode("div", _hoisted_118, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[165] || (_cache[165] = $event => {runSubQuery('lc_xg_leave_ext'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[323] || (_cache[323] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[166] || (_cache[166] = $event => (resetSubQuery('lc_xg_leave_ext')))
                }, {
                  default: withCtx(() => [...(_cache[324] || (_cache[324] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_return')
          ? (openBlock(), createElementBlock("div", _hoisted_119, [
              createElementVNode("div", _hoisted_120, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_return'].query['record_no'],
                  "onUpdate:modelValue": _cache[167] || (_cache[167] = $event => ((subState['lc_xg_return'].query['record_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入登记编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_121, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_return'].query['student_name'],
                  "onUpdate:modelValue": _cache[168] || (_cache[168] = $event => ((subState['lc_xg_return'].query['student_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入学生姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_122, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_return'].query['stu_no'],
                  "onUpdate:modelValue": _cache[169] || (_cache[169] = $event => ((subState['lc_xg_return'].query['stu_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入学号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_123, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_xg_return'].query['leave_time'],
                  "onUpdate:modelValue": _cache[170] || (_cache[170] = $event => ((subState['lc_xg_return'].query['leave_time']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择离校时间",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_124, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_xg_return'].query['plan_return'],
                  "onUpdate:modelValue": _cache[171] || (_cache[171] = $event => ((subState['lc_xg_return'].query['plan_return']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择预计返校时间",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_125, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_return'].query['record_status'],
                  "onUpdate:modelValue": _cache[172] || (_cache[172] = $event => ((subState['lc_xg_return'].query['record_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择登记状态",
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
              createElementVNode("div", _hoisted_126, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[173] || (_cache[173] = $event => {runSubQuery('lc_xg_return'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[325] || (_cache[325] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[174] || (_cache[174] = $event => (resetSubQuery('lc_xg_return')))
                }, {
                  default: withCtx(() => [...(_cache[326] || (_cache[326] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_attendance')
          ? (openBlock(), createElementBlock("div", _hoisted_127, [
              createElementVNode("div", _hoisted_128, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_attendance'].query['report_no'],
                  "onUpdate:modelValue": _cache[175] || (_cache[175] = $event => ((subState['lc_xg_attendance'].query['report_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入上报编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_129, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_attendance'].query['class_name'],
                  "onUpdate:modelValue": _cache[176] || (_cache[176] = $event => ((subState['lc_xg_attendance'].query['class_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入班级"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_130, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_xg_attendance'].query['report_date'],
                  "onUpdate:modelValue": _cache[177] || (_cache[177] = $event => ((subState['lc_xg_attendance'].query['report_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择上报日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_131, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_attendance'].query['report_status'],
                  "onUpdate:modelValue": _cache[178] || (_cache[178] = $event => ((subState['lc_xg_attendance'].query['report_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择上报状态",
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
              createElementVNode("div", _hoisted_132, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[179] || (_cache[179] = $event => {runSubQuery('lc_xg_attendance'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[327] || (_cache[327] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[180] || (_cache[180] = $event => (resetSubQuery('lc_xg_attendance')))
                }, {
                  default: withCtx(() => [...(_cache[328] || (_cache[328] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_dormcheck')
          ? (openBlock(), createElementBlock("div", _hoisted_133, [
              createElementVNode("div", _hoisted_134, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_dormcheck'].query['check_no'],
                  "onUpdate:modelValue": _cache[181] || (_cache[181] = $event => ((subState['lc_xg_dormcheck'].query['check_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入检查编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_135, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_dormcheck'].query['dorm_building'],
                  "onUpdate:modelValue": _cache[182] || (_cache[182] = $event => ((subState['lc_xg_dormcheck'].query['dorm_building']) = $event)),
                  clearable: "",
                  placeholder: "请输入宿舍楼"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_136, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_dormcheck'].query['room_no'],
                  "onUpdate:modelValue": _cache[183] || (_cache[183] = $event => ((subState['lc_xg_dormcheck'].query['room_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入房间号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_137, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_xg_dormcheck'].query['check_date'],
                  "onUpdate:modelValue": _cache[184] || (_cache[184] = $event => ((subState['lc_xg_dormcheck'].query['check_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择检查日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_138, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_dormcheck'].query['check_type'],
                  "onUpdate:modelValue": _cache[185] || (_cache[185] = $event => ((subState['lc_xg_dormcheck'].query['check_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择检查类型",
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
              createElementVNode("div", _hoisted_139, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_dormcheck'].query['check_result'],
                  "onUpdate:modelValue": _cache[186] || (_cache[186] = $event => ((subState['lc_xg_dormcheck'].query['check_result']) = $event)),
                  clearable: "",
                  placeholder: "请选择检查结果",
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
              createElementVNode("div", _hoisted_140, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_dormcheck'].query['rectify_status'],
                  "onUpdate:modelValue": _cache[187] || (_cache[187] = $event => ((subState['lc_xg_dormcheck'].query['rectify_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择整改状态",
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
              createElementVNode("div", _hoisted_141, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[188] || (_cache[188] = $event => {runSubQuery('lc_xg_dormcheck'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[329] || (_cache[329] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[189] || (_cache[189] = $event => (resetSubQuery('lc_xg_dormcheck')))
                }, {
                  default: withCtx(() => [...(_cache[330] || (_cache[330] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_dormcheck_item')
          ? (openBlock(), createElementBlock("div", _hoisted_142, [
              createElementVNode("div", _hoisted_143, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_dormcheck_item'].query['item_name'],
                  "onUpdate:modelValue": _cache[190] || (_cache[190] = $event => ((subState['lc_xg_dormcheck_item'].query['item_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入检查项"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_144, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[191] || (_cache[191] = $event => {runSubQuery('lc_xg_dormcheck_item'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[331] || (_cache[331] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[192] || (_cache[192] = $event => (resetSubQuery('lc_xg_dormcheck_item')))
                }, {
                  default: withCtx(() => [...(_cache[332] || (_cache[332] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_talk')
          ? (openBlock(), createElementBlock("div", _hoisted_145, [
              createElementVNode("div", _hoisted_146, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_talk'].query['talk_no'],
                  "onUpdate:modelValue": _cache[193] || (_cache[193] = $event => ((subState['lc_xg_talk'].query['talk_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入谈话编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_147, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_talk'].query['student_name'],
                  "onUpdate:modelValue": _cache[194] || (_cache[194] = $event => ((subState['lc_xg_talk'].query['student_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入学生姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_148, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_talk'].query['stu_no'],
                  "onUpdate:modelValue": _cache[195] || (_cache[195] = $event => ((subState['lc_xg_talk'].query['stu_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入学号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_149, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_talk'].query['talk_type'],
                  "onUpdate:modelValue": _cache[196] || (_cache[196] = $event => ((subState['lc_xg_talk'].query['talk_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择谈话类型",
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
              createElementVNode("div", _hoisted_150, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_xg_talk'].query['talk_time'],
                  "onUpdate:modelValue": _cache[197] || (_cache[197] = $event => ((subState['lc_xg_talk'].query['talk_time']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择谈话时间",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_151, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[198] || (_cache[198] = $event => {runSubQuery('lc_xg_talk'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[333] || (_cache[333] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[199] || (_cache[199] = $event => (resetSubQuery('lc_xg_talk')))
                }, {
                  default: withCtx(() => [...(_cache[334] || (_cache[334] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_talk_follow')
          ? (openBlock(), createElementBlock("div", _hoisted_152, [
              createElementVNode("div", _hoisted_153, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_xg_talk_follow'].query['follow_date'],
                  "onUpdate:modelValue": _cache[200] || (_cache[200] = $event => ((subState['lc_xg_talk_follow'].query['follow_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择跟进日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_154, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[201] || (_cache[201] = $event => {runSubQuery('lc_xg_talk_follow'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[335] || (_cache[335] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[202] || (_cache[202] = $event => (resetSubQuery('lc_xg_talk_follow')))
                }, {
                  default: withCtx(() => [...(_cache[336] || (_cache[336] = [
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
      "onUpdate:modelValue": _cache[204] || (_cache[204] = $event => ((formOpen).value = $event)),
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-262d06d5"]]);

export { Page, Page as default };
