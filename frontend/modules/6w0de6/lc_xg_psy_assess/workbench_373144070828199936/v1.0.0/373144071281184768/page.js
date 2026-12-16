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
const _hoisted_55 = { class: "wb-query-item" };
const _hoisted_56 = { class: "wb-btn-row" };
const _hoisted_57 = { key: 1 };
const _hoisted_58 = { class: "wb-tab-content" };
const _hoisted_59 = { class: "wb-list-toolbar" };
const _hoisted_60 = { class: "wb-query-row" };
const _hoisted_61 = { class: "wb-query-item" };
const _hoisted_62 = { class: "wb-query-item" };
const _hoisted_63 = { class: "wb-query-item" };
const _hoisted_64 = { class: "wb-query-item" };
const _hoisted_65 = { class: "wb-btn-row" };
const _hoisted_66 = { key: 1 };
const _hoisted_67 = { class: "wb-tab-content" };
const _hoisted_68 = { class: "wb-list-toolbar" };
const _hoisted_69 = { class: "wb-query-row" };
const _hoisted_70 = { class: "wb-query-item" };
const _hoisted_71 = { class: "wb-btn-row" };
const _hoisted_72 = { key: 1 };
const _hoisted_73 = { class: "wb-tab-content" };
const _hoisted_74 = { class: "wb-list-toolbar" };
const _hoisted_75 = { class: "wb-query-row" };
const _hoisted_76 = { class: "wb-query-item" };
const _hoisted_77 = { class: "wb-query-item" };
const _hoisted_78 = { class: "wb-query-item" };
const _hoisted_79 = { class: "wb-query-item" };
const _hoisted_80 = { class: "wb-btn-row" };
const _hoisted_81 = { key: 1 };
const _hoisted_82 = { class: "wb-tab-content" };
const _hoisted_83 = { class: "wb-list-toolbar" };
const _hoisted_84 = { class: "wb-query-row" };
const _hoisted_85 = { class: "wb-query-item" };
const _hoisted_86 = { class: "wb-btn-row" };
const _hoisted_87 = { key: 1 };
const _hoisted_88 = { class: "wb-tab-content" };
const _hoisted_89 = { class: "wb-list-toolbar" };
const _hoisted_90 = { class: "wb-query-row" };
const _hoisted_91 = { class: "wb-query-item" };
const _hoisted_92 = { class: "wb-query-item" };
const _hoisted_93 = { class: "wb-query-item" };
const _hoisted_94 = { class: "wb-query-item" };
const _hoisted_95 = { class: "wb-btn-row" };
const _hoisted_96 = { key: 1 };
const _hoisted_97 = { class: "wb-tab-content" };
const _hoisted_98 = { class: "wb-list-toolbar" };
const _hoisted_99 = { class: "wb-query-row" };
const _hoisted_100 = { class: "wb-query-item" };
const _hoisted_101 = { class: "wb-query-item" };
const _hoisted_102 = { class: "wb-query-item" };
const _hoisted_103 = { class: "wb-query-item" };
const _hoisted_104 = { class: "wb-btn-row" };
const _hoisted_105 = { key: 1 };
const _hoisted_106 = {
  key: 0,
  class: "wb-advanced-body"
};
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
const _hoisted_118 = { class: "wb-advanced-item" };
const _hoisted_119 = { class: "wb-advanced-item" };
const _hoisted_120 = { class: "wb-advanced-item" };
const _hoisted_121 = { class: "wb-advanced-item" };
const _hoisted_122 = { class: "wb-advanced-actions" };
const _hoisted_123 = {
  key: 2,
  class: "wb-advanced-body"
};
const _hoisted_124 = { class: "wb-advanced-item" };
const _hoisted_125 = { class: "wb-advanced-item" };
const _hoisted_126 = { class: "wb-advanced-item" };
const _hoisted_127 = { class: "wb-advanced-item" };
const _hoisted_128 = { class: "wb-advanced-item" };
const _hoisted_129 = { class: "wb-advanced-item" };
const _hoisted_130 = { class: "wb-advanced-item" };
const _hoisted_131 = { class: "wb-advanced-actions" };
const _hoisted_132 = {
  key: 3,
  class: "wb-advanced-body"
};
const _hoisted_133 = { class: "wb-advanced-item" };
const _hoisted_134 = { class: "wb-advanced-actions" };
const _hoisted_135 = {
  key: 4,
  class: "wb-advanced-body"
};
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
const _hoisted_150 = { class: "wb-advanced-actions" };
const _hoisted_151 = {
  key: 7,
  class: "wb-advanced-body"
};
const _hoisted_152 = { class: "wb-advanced-item" };
const _hoisted_153 = { class: "wb-advanced-item" };
const _hoisted_154 = { class: "wb-advanced-item" };
const _hoisted_155 = { class: "wb-advanced-item" };
const _hoisted_156 = { class: "wb-advanced-item" };
const _hoisted_157 = { class: "wb-advanced-actions" };
const workbenchName = '心理健康与成长服务通用工作台';
const mainTableName = 'lc_xg_psy_assess';
const mainModelId = '373144017472458752';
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
useMetadataStore();
ref(sessionStorage.getItem('App-Id'));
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
const activeNode = ref("lc_xg_psy_assess");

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
  const v = cellText("lc_xg_psy_assess", "assess_no", "input", mainRecord.value);
  if (v !== null && v !== undefined && v !== '' && v !== '—') return v
  return workbenchName
});

const fieldOptions = reactive({});
function subOf(key) {
  const k = String(key || '');
  if (k === "lc_xg_psy_assess" || k === "心理测评" || k === "373144017472458752") return { tableName: "lc_xg_psy_assess", moduleName: "心理测评", id: "373144017472458752", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_psy_appoint" || k === "咨询预约" || k === "373144022123941888") return { tableName: "lc_xg_psy_appoint", moduleName: "咨询预约", id: "373144022123941888", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_psy_warning" || k === "危机预警" || k === "373144027220021248") return { tableName: "lc_xg_psy_warning", moduleName: "危机预警", id: "373144027220021248", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_psy_handle" || k === "处置记录" || k === "373144032278351872") return { tableName: "lc_xg_psy_handle", moduleName: "处置记录", id: "373144032278351872", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_psy_record" || k === "心理档案" || k === "373144035205976064") return { tableName: "lc_xg_psy_record", moduleName: "心理档案", id: "373144035205976064", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_psy_follow" || k === "跟进记录" || k === "373144039677104128") return { tableName: "lc_xg_psy_follow", moduleName: "跟进记录", id: "373144039677104128", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_psy_group" || k === "团体辅导" || k === "373144042755723264") return { tableName: "lc_xg_psy_group", moduleName: "团体辅导", id: "373144042755723264", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_psy_growth" || k === "成长活动" || k === "373144047147159552") return { tableName: "lc_xg_psy_growth", moduleName: "成长活动", id: "373144047147159552", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  return null
}
function groupKeyOf(node) {
  const k = String(node || '');
  if (k === "lc_xg_psy_assess") return "cat_373144070832394240"
  if (k === "lc_xg_psy_assess") return "cat_373144070832394240"
  if (k === "心理测评") return "cat_373144070832394240"
  if (k === "心理测评") return "cat_373144070832394240"
  if (k === "lc_xg_psy_appoint") return "cat_373144070832394241"
  if (k === "lc_xg_psy_appoint") return "cat_373144070832394241"
  if (k === "咨询预约") return "cat_373144070832394241"
  if (k === "咨询预约") return "cat_373144070832394241"
  if (k === "lc_xg_psy_warning") return "cat_373144070836588544"
  if (k === "lc_xg_psy_warning") return "cat_373144070836588544"
  if (k === "危机预警") return "cat_373144070836588544"
  if (k === "危机预警") return "cat_373144070836588544"
  if (k === "lc_xg_psy_handle") return "cat_373144070836588545"
  if (k === "lc_xg_psy_handle") return "cat_373144070836588545"
  if (k === "处置记录") return "cat_373144070836588545"
  if (k === "处置记录") return "cat_373144070836588545"
  if (k === "lc_xg_psy_record") return "cat_373144070840782848"
  if (k === "lc_xg_psy_record") return "cat_373144070840782848"
  if (k === "心理档案") return "cat_373144070840782848"
  if (k === "心理档案") return "cat_373144070840782848"
  if (k === "lc_xg_psy_follow") return "cat_373144070840782849"
  if (k === "lc_xg_psy_follow") return "cat_373144070840782849"
  if (k === "跟进记录") return "cat_373144070840782849"
  if (k === "跟进记录") return "cat_373144070840782849"
  if (k === "lc_xg_psy_group") return "cat_373144070844977152"
  if (k === "lc_xg_psy_group") return "cat_373144070844977152"
  if (k === "团体辅导") return "cat_373144070844977152"
  if (k === "团体辅导") return "cat_373144070844977152"
  if (k === "lc_xg_psy_growth") return "cat_373144070844977153"
  if (k === "lc_xg_psy_growth") return "cat_373144070844977153"
  if (k === "成长活动") return "cat_373144070844977153"
  if (k === "成长活动") return "cat_373144070844977153"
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
    loadPermForModel("373144017472458752", "lc_xg_psy_assess"),
    loadPermForModel("373144022123941888", "lc_xg_psy_appoint"),
    loadPermForModel("373144027220021248", "lc_xg_psy_warning"),
    loadPermForModel("373144032278351872", "lc_xg_psy_handle"),
    loadPermForModel("373144035205976064", "lc_xg_psy_record"),
    loadPermForModel("373144039677104128", "lc_xg_psy_follow"),
    loadPermForModel("373144042755723264", "lc_xg_psy_group"),
    loadPermForModel("373144047147159552", "lc_xg_psy_growth")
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
  fieldOptions["lc_xg_psy_assess.risk_level"] = parseTextOptions("正常:正常,关注:关注,预警:预警,高危:高危");
  fieldOptions["lc_xg_psy_appoint.time_slot"] = parseTextOptions("上午:上午,下午:下午,晚上:晚上");
  fieldOptions["lc_xg_psy_appoint.consult_type"] = parseTextOptions("面询:面询,电话:电话,网络:网络");
  fieldOptions["lc_xg_psy_warning.warning_level"] = parseTextOptions("一级:一级,二级:二级,三级:三级");
  fieldOptions["lc_xg_psy_warning.warning_source"] = parseTextOptions("测评:测评,辅导员上报:辅导员上报,同学反映:同学反映,自主求助:自主求助");
  fieldOptions["lc_xg_psy_handle.handle_way"] = parseTextOptions("谈心疏导:谈心疏导,家校沟通:家校沟通,转介就医:转介就医,安全陪护:安全陪护,其他:其他");
  fieldOptions["lc_xg_psy_record.focus_level"] = parseTextOptions("一般关注:一般关注,重点关注:重点关注,紧急关注:紧急关注");
  fieldOptions["lc_xg_psy_follow.follow_way"] = parseTextOptions("面谈:面谈,电话:电话,网络:网络,家校沟通:家校沟通");
  fieldOptions["lc_xg_psy_follow.level_change"] = parseTextOptions("维持:维持,上调:上调,下调:下调,解除:解除");
  fieldOptions["lc_xg_psy_group.activity_status"] = parseTextOptions("报名中:报名中,已满员:已满员,已结束:已结束");
  fieldOptions["lc_xg_psy_growth.activity_type"] = parseTextOptions("讲座:讲座,沙龙:沙龙,实践:实践,竞赛:竞赛");
  fieldOptions["lc_xg_psy_growth.activity_status"] = parseTextOptions("报名中:报名中,进行中:进行中,已结束:已结束");
  await loadOneToOneFormOptions();
}

async function loadOneToOneFormOptions() {
  // no pc-form select fields
}

function normalizeLoadedForm(tableName, row) {
  const form = { ...(row || {}) };
    if (tableName === "lc_xg_psy_assess") {
    {
      const v = form["need_interview"];
      form["need_interview"] = (v === true || v === 1 || v === '1') ? '1' : '0';
    }

  } else   if (tableName === "lc_xg_psy_assess") {
    {
      const v = form["need_interview"];
      form["need_interview"] = (v === true || v === 1 || v === '1') ? '1' : '0';
    }

  } else   if (tableName === "lc_xg_psy_warning") {
    {
      const v = form["is_released"];
      form["is_released"] = (v === true || v === 1 || v === '1') ? '1' : '0';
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

subState["lc_xg_psy_assess"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_psy_assess"] = [];
subState["lc_xg_psy_appoint"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_psy_appoint"] = [];
subState["lc_xg_psy_warning"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_psy_warning"] = [];
subState["lc_xg_psy_handle"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_psy_handle"] = [];
subState["lc_xg_psy_record"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_psy_record"] = [];
subState["lc_xg_psy_follow"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_psy_follow"] = [];
subState["lc_xg_psy_group"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_psy_group"] = [];
subState["lc_xg_psy_growth"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_psy_growth"] = [];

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
  return "lc_xg_psy_assess"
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
  expandedGroups["cat_373144070832394240"] = true;
  expandedGroups["cat_373144070832394241"] = true;
  expandedGroups["cat_373144070836588544"] = true;
  expandedGroups["cat_373144070836588545"] = true;
  expandedGroups["cat_373144070840782848"] = true;
  expandedGroups["cat_373144070840782849"] = true;
  expandedGroups["cat_373144070844977152"] = true;
  expandedGroups["cat_373144070844977153"] = true;
  await loadAllModelPermissions();
  await loadAllFieldOptions();
  await loadMainRecord();
  applyRouteNode();
  refreshActivePanel();
});

return (_ctx, _cache) => {
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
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
                _cache[209] || (_cache[209] = createElementVNode("span", { class: "wb-info-label" }, "学生姓名：", -1)),
                createElementVNode("span", _hoisted_6, toDisplayString(cellText("lc_xg_psy_assess", "student_name", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_7, [
                _cache[210] || (_cache[210] = createElementVNode("span", { class: "wb-info-label" }, "学号：", -1)),
                createElementVNode("span", _hoisted_8, toDisplayString(cellText("lc_xg_psy_assess", "stu_no", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_9, [
                _cache[211] || (_cache[211] = createElementVNode("span", { class: "wb-info-label" }, "测评量表：", -1)),
                createElementVNode("span", _hoisted_10, toDisplayString(cellText("lc_xg_psy_assess", "scale_name", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_11, [
                _cache[212] || (_cache[212] = createElementVNode("span", { class: "wb-info-label" }, "测评日期：", -1)),
                createElementVNode("span", _hoisted_12, toDisplayString(cellText("lc_xg_psy_assess", "assess_date", "date-picker", mainRecord.value)), 1)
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
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144070832394240'] !== false }]),
                onClick: _cache[0] || (_cache[0] = $event => (toggleGroup('cat_373144070832394240')))
              }, [
                _cache[213] || (_cache[213] = createElementVNode("span", null, "心理测评", -1)),
                createElementVNode("span", _hoisted_16, toDisplayString(expandedGroups['cat_373144070832394240'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_17, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_psy_assess' }]),
                  onClick: _cache[1] || (_cache[1] = $event => (selectNavNode('lc_xg_psy_assess')))
                }, [...(_cache[214] || (_cache[214] = [
                  createElementVNode("span", null, "心理测评", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144070832394240'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_18, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144070832394241'] !== false }]),
                onClick: _cache[2] || (_cache[2] = $event => (toggleGroup('cat_373144070832394241')))
              }, [
                _cache[215] || (_cache[215] = createElementVNode("span", null, "咨询预约", -1)),
                createElementVNode("span", _hoisted_19, toDisplayString(expandedGroups['cat_373144070832394241'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_20, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_psy_appoint' }]),
                  onClick: _cache[3] || (_cache[3] = $event => (selectNavNode('lc_xg_psy_appoint')))
                }, [...(_cache[216] || (_cache[216] = [
                  createElementVNode("span", null, "咨询预约", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144070832394241'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_21, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144070836588544'] !== false }]),
                onClick: _cache[4] || (_cache[4] = $event => (toggleGroup('cat_373144070836588544')))
              }, [
                _cache[217] || (_cache[217] = createElementVNode("span", null, "危机预警", -1)),
                createElementVNode("span", _hoisted_22, toDisplayString(expandedGroups['cat_373144070836588544'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_23, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_psy_warning' }]),
                  onClick: _cache[5] || (_cache[5] = $event => (selectNavNode('lc_xg_psy_warning')))
                }, [...(_cache[218] || (_cache[218] = [
                  createElementVNode("span", null, "危机预警", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144070836588544'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_24, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144070836588545'] !== false }]),
                onClick: _cache[6] || (_cache[6] = $event => (toggleGroup('cat_373144070836588545')))
              }, [
                _cache[219] || (_cache[219] = createElementVNode("span", null, "处置记录", -1)),
                createElementVNode("span", _hoisted_25, toDisplayString(expandedGroups['cat_373144070836588545'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_26, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_psy_handle' }]),
                  onClick: _cache[7] || (_cache[7] = $event => (selectNavNode('lc_xg_psy_handle')))
                }, [...(_cache[220] || (_cache[220] = [
                  createElementVNode("span", null, "处置记录", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144070836588545'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_27, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144070840782848'] !== false }]),
                onClick: _cache[8] || (_cache[8] = $event => (toggleGroup('cat_373144070840782848')))
              }, [
                _cache[221] || (_cache[221] = createElementVNode("span", null, "心理档案", -1)),
                createElementVNode("span", _hoisted_28, toDisplayString(expandedGroups['cat_373144070840782848'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_29, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_psy_record' }]),
                  onClick: _cache[9] || (_cache[9] = $event => (selectNavNode('lc_xg_psy_record')))
                }, [...(_cache[222] || (_cache[222] = [
                  createElementVNode("span", null, "心理档案", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144070840782848'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_30, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144070840782849'] !== false }]),
                onClick: _cache[10] || (_cache[10] = $event => (toggleGroup('cat_373144070840782849')))
              }, [
                _cache[223] || (_cache[223] = createElementVNode("span", null, "跟进记录", -1)),
                createElementVNode("span", _hoisted_31, toDisplayString(expandedGroups['cat_373144070840782849'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_32, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_psy_follow' }]),
                  onClick: _cache[11] || (_cache[11] = $event => (selectNavNode('lc_xg_psy_follow')))
                }, [...(_cache[224] || (_cache[224] = [
                  createElementVNode("span", null, "跟进记录", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144070840782849'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_33, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144070844977152'] !== false }]),
                onClick: _cache[12] || (_cache[12] = $event => (toggleGroup('cat_373144070844977152')))
              }, [
                _cache[225] || (_cache[225] = createElementVNode("span", null, "团体辅导", -1)),
                createElementVNode("span", _hoisted_34, toDisplayString(expandedGroups['cat_373144070844977152'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_35, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_psy_group' }]),
                  onClick: _cache[13] || (_cache[13] = $event => (selectNavNode('lc_xg_psy_group')))
                }, [...(_cache[226] || (_cache[226] = [
                  createElementVNode("span", null, "团体辅导", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144070844977152'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_36, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144070844977153'] !== false }]),
                onClick: _cache[14] || (_cache[14] = $event => (toggleGroup('cat_373144070844977153')))
              }, [
                _cache[227] || (_cache[227] = createElementVNode("span", null, "成长活动", -1)),
                createElementVNode("span", _hoisted_37, toDisplayString(expandedGroups['cat_373144070844977153'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_38, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_psy_growth' }]),
                  onClick: _cache[15] || (_cache[15] = $event => (selectNavNode('lc_xg_psy_growth')))
                }, [...(_cache[228] || (_cache[228] = [
                  createElementVNode("span", null, "成长活动", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144070844977153'] !== false]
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
                        modelValue: subState['lc_xg_psy_assess'].query['assess_no'],
                        "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((subState['lc_xg_psy_assess'].query['assess_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入测评编号",
                        onKeyup: _cache[17] || (_cache[17] = withKeys($event => (runSubQuery('lc_xg_psy_assess')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_44, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_psy_assess'].query['student_name'],
                        "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((subState['lc_xg_psy_assess'].query['student_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入学生姓名",
                        onKeyup: _cache[19] || (_cache[19] = withKeys($event => (runSubQuery('lc_xg_psy_assess')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_45, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_psy_assess'].query['stu_no'],
                        "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((subState['lc_xg_psy_assess'].query['stu_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入学号",
                        onKeyup: _cache[21] || (_cache[21] = withKeys($event => (runSubQuery('lc_xg_psy_assess')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_46, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_psy_assess'].query['scale_name'],
                        "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((subState['lc_xg_psy_assess'].query['scale_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入测评量表",
                        onKeyup: _cache[23] || (_cache[23] = withKeys($event => (runSubQuery('lc_xg_psy_assess')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_47, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[24] || (_cache[24] = $event => (runSubQuery('lc_xg_psy_assess')))
                    }, {
                      default: withCtx(() => [...(_cache[229] || (_cache[229] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[25] || (_cache[25] = $event => (resetSubQuery('lc_xg_psy_assess')))
                    }, {
                      default: withCtx(() => [...(_cache[230] || (_cache[230] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[26] || (_cache[26] = $event => (openAdvancedQuery('lc_xg_psy_assess')))
                    }, {
                      default: withCtx(() => [...(_cache[231] || (_cache[231] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_psy_assess']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[27] || (_cache[27] = $event => (openEditor('sub', null, 'lc_xg_psy_assess')))
                        }, {
                          default: withCtx(() => [...(_cache[232] || (_cache[232] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_assess']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_psy_assess'),
                          onClick: _cache[28] || (_cache[28] = $event => (editSelected('lc_xg_psy_assess')))
                        }, {
                          default: withCtx(() => [...(_cache[233] || (_cache[233] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_assess']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_psy_assess'),
                          onClick: _cache[29] || (_cache[29] = $event => (removeSelected('lc_xg_psy_assess')))
                        }, {
                          default: withCtx(() => [...(_cache[234] || (_cache[234] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_assess']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_psy_assess'),
                          onClick: _cache[30] || (_cache[30] = $event => (viewSelected('lc_xg_psy_assess')))
                        }, {
                          default: withCtx(() => [...(_cache[235] || (_cache[235] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_assess']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[31] || (_cache[31] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[236] || (_cache[236] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_assess']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[32] || (_cache[32] = $event => (exportSubList('lc_xg_psy_assess')))
                        }, {
                          default: withCtx(() => [...(_cache[237] || (_cache[237] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_psy_assess']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[33] || (_cache[33] = rows => onSubSelectionChange('lc_xg_psy_assess', rows))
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
                      label: "测评编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_psy_assess']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_psy_assess', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_psy_assess", "assess_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_48, toDisplayString(cellText("lc_xg_psy_assess", "assess_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学生姓名",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_assess", "student_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_assess", "stu_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "测评量表",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_assess", "scale_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "测评日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_assess", "assess_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "风险等级",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_assess", "risk_level", "select", row)), 1)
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
                        (modelPerms['lc_xg_psy_assess']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_psy_assess', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[238] || (_cache[238] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_psy_assess']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_psy_assess', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[239] || (_cache[239] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_psy_assess']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_psy_assess', row.id, () => loadSubList('lc_xg_psy_assess')))
                            }, {
                              default: withCtx(() => [...(_cache[240] || (_cache[240] = [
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
                  [_directive_loading, subState['lc_xg_psy_assess']?.loading]
                ]),
                ((subState['lc_xg_psy_assess']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_psy_assess'].total,
                      "current-page": subState['lc_xg_psy_assess'].page,
                      "onUpdate:currentPage": _cache[34] || (_cache[34] = $event => ((subState['lc_xg_psy_assess'].page) = $event)),
                      "page-size": subState['lc_xg_psy_assess'].pageSize,
                      onCurrentChange: _cache[35] || (_cache[35] = () => loadSubList('lc_xg_psy_assess'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_psy_assess']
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
                        modelValue: subState['lc_xg_psy_appoint'].query['appoint_no'],
                        "onUpdate:modelValue": _cache[36] || (_cache[36] = $event => ((subState['lc_xg_psy_appoint'].query['appoint_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入预约编号",
                        onKeyup: _cache[37] || (_cache[37] = withKeys($event => (runSubQuery('lc_xg_psy_appoint')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_53, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_psy_appoint'].query['student_name'],
                        "onUpdate:modelValue": _cache[38] || (_cache[38] = $event => ((subState['lc_xg_psy_appoint'].query['student_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入学生姓名",
                        onKeyup: _cache[39] || (_cache[39] = withKeys($event => (runSubQuery('lc_xg_psy_appoint')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_54, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_psy_appoint'].query['stu_no'],
                        "onUpdate:modelValue": _cache[40] || (_cache[40] = $event => ((subState['lc_xg_psy_appoint'].query['stu_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入学号",
                        onKeyup: _cache[41] || (_cache[41] = withKeys($event => (runSubQuery('lc_xg_psy_appoint')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_55, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_xg_psy_appoint'].query['appoint_date'],
                        "onUpdate:modelValue": _cache[42] || (_cache[42] = $event => ((subState['lc_xg_psy_appoint'].query['appoint_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择预约日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_56, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[43] || (_cache[43] = $event => (runSubQuery('lc_xg_psy_appoint')))
                    }, {
                      default: withCtx(() => [...(_cache[241] || (_cache[241] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[44] || (_cache[44] = $event => (resetSubQuery('lc_xg_psy_appoint')))
                    }, {
                      default: withCtx(() => [...(_cache[242] || (_cache[242] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[45] || (_cache[45] = $event => (openAdvancedQuery('lc_xg_psy_appoint')))
                    }, {
                      default: withCtx(() => [...(_cache[243] || (_cache[243] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_psy_appoint']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[46] || (_cache[46] = $event => (openEditor('sub', null, 'lc_xg_psy_appoint')))
                        }, {
                          default: withCtx(() => [...(_cache[244] || (_cache[244] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_appoint']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_psy_appoint'),
                          onClick: _cache[47] || (_cache[47] = $event => (editSelected('lc_xg_psy_appoint')))
                        }, {
                          default: withCtx(() => [...(_cache[245] || (_cache[245] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_appoint']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_psy_appoint'),
                          onClick: _cache[48] || (_cache[48] = $event => (removeSelected('lc_xg_psy_appoint')))
                        }, {
                          default: withCtx(() => [...(_cache[246] || (_cache[246] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_appoint']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_psy_appoint'),
                          onClick: _cache[49] || (_cache[49] = $event => (viewSelected('lc_xg_psy_appoint')))
                        }, {
                          default: withCtx(() => [...(_cache[247] || (_cache[247] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_appoint']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[50] || (_cache[50] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[248] || (_cache[248] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_appoint']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[51] || (_cache[51] = $event => (exportSubList('lc_xg_psy_appoint')))
                        }, {
                          default: withCtx(() => [...(_cache[249] || (_cache[249] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_psy_appoint']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[52] || (_cache[52] = rows => onSubSelectionChange('lc_xg_psy_appoint', rows))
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
                      label: "预约编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_psy_appoint']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_psy_appoint', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_psy_appoint", "appoint_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_57, toDisplayString(cellText("lc_xg_psy_appoint", "appoint_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学生姓名",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_appoint", "student_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_appoint", "stu_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "预约日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_appoint", "appoint_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "预约时段",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_appoint", "time_slot", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "咨询方式",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_appoint", "consult_type", "select", row)), 1)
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
                        (modelPerms['lc_xg_psy_appoint']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_psy_appoint', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[250] || (_cache[250] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_psy_appoint']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_psy_appoint', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[251] || (_cache[251] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_psy_appoint']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_psy_appoint', row.id, () => loadSubList('lc_xg_psy_appoint')))
                            }, {
                              default: withCtx(() => [...(_cache[252] || (_cache[252] = [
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
                  [_directive_loading, subState['lc_xg_psy_appoint']?.loading]
                ]),
                ((subState['lc_xg_psy_appoint']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_psy_appoint'].total,
                      "current-page": subState['lc_xg_psy_appoint'].page,
                      "onUpdate:currentPage": _cache[53] || (_cache[53] = $event => ((subState['lc_xg_psy_appoint'].page) = $event)),
                      "page-size": subState['lc_xg_psy_appoint'].pageSize,
                      onCurrentChange: _cache[54] || (_cache[54] = () => loadSubList('lc_xg_psy_appoint'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_psy_appoint']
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
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_psy_warning'].query['warning_no'],
                        "onUpdate:modelValue": _cache[55] || (_cache[55] = $event => ((subState['lc_xg_psy_warning'].query['warning_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入预警编号",
                        onKeyup: _cache[56] || (_cache[56] = withKeys($event => (runSubQuery('lc_xg_psy_warning')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_62, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_psy_warning'].query['student_name'],
                        "onUpdate:modelValue": _cache[57] || (_cache[57] = $event => ((subState['lc_xg_psy_warning'].query['student_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入学生姓名",
                        onKeyup: _cache[58] || (_cache[58] = withKeys($event => (runSubQuery('lc_xg_psy_warning')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_63, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_psy_warning'].query['stu_no'],
                        "onUpdate:modelValue": _cache[59] || (_cache[59] = $event => ((subState['lc_xg_psy_warning'].query['stu_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入学号",
                        onKeyup: _cache[60] || (_cache[60] = withKeys($event => (runSubQuery('lc_xg_psy_warning')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_64, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_psy_warning'].query['warning_level'],
                        "onUpdate:modelValue": _cache[61] || (_cache[61] = $event => ((subState['lc_xg_psy_warning'].query['warning_level']) = $event)),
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
                    ])
                  ]),
                  createElementVNode("div", _hoisted_65, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[62] || (_cache[62] = $event => (runSubQuery('lc_xg_psy_warning')))
                    }, {
                      default: withCtx(() => [...(_cache[253] || (_cache[253] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[63] || (_cache[63] = $event => (resetSubQuery('lc_xg_psy_warning')))
                    }, {
                      default: withCtx(() => [...(_cache[254] || (_cache[254] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[64] || (_cache[64] = $event => (openAdvancedQuery('lc_xg_psy_warning')))
                    }, {
                      default: withCtx(() => [...(_cache[255] || (_cache[255] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_psy_warning']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[65] || (_cache[65] = $event => (openEditor('sub', null, 'lc_xg_psy_warning')))
                        }, {
                          default: withCtx(() => [...(_cache[256] || (_cache[256] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_warning']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_psy_warning'),
                          onClick: _cache[66] || (_cache[66] = $event => (editSelected('lc_xg_psy_warning')))
                        }, {
                          default: withCtx(() => [...(_cache[257] || (_cache[257] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_warning']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_psy_warning'),
                          onClick: _cache[67] || (_cache[67] = $event => (removeSelected('lc_xg_psy_warning')))
                        }, {
                          default: withCtx(() => [...(_cache[258] || (_cache[258] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_warning']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_psy_warning'),
                          onClick: _cache[68] || (_cache[68] = $event => (viewSelected('lc_xg_psy_warning')))
                        }, {
                          default: withCtx(() => [...(_cache[259] || (_cache[259] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_warning']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[69] || (_cache[69] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[260] || (_cache[260] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_warning']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[70] || (_cache[70] = $event => (exportSubList('lc_xg_psy_warning')))
                        }, {
                          default: withCtx(() => [...(_cache[261] || (_cache[261] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_psy_warning']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[71] || (_cache[71] = rows => onSubSelectionChange('lc_xg_psy_warning', rows))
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
                      label: "预警编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_psy_warning']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_psy_warning', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_psy_warning", "warning_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_66, toDisplayString(cellText("lc_xg_psy_warning", "warning_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学生姓名",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_warning", "student_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_warning", "stu_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "预警等级",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_warning", "warning_level", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "预警来源",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_warning", "warning_source", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "预警时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_warning", "warning_time", "datetime", row)), 1)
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
                        (modelPerms['lc_xg_psy_warning']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_psy_warning', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[262] || (_cache[262] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_psy_warning']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_psy_warning', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[263] || (_cache[263] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_psy_warning']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_psy_warning', row.id, () => loadSubList('lc_xg_psy_warning')))
                            }, {
                              default: withCtx(() => [...(_cache[264] || (_cache[264] = [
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
                  [_directive_loading, subState['lc_xg_psy_warning']?.loading]
                ]),
                ((subState['lc_xg_psy_warning']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_psy_warning'].total,
                      "current-page": subState['lc_xg_psy_warning'].page,
                      "onUpdate:currentPage": _cache[72] || (_cache[72] = $event => ((subState['lc_xg_psy_warning'].page) = $event)),
                      "page-size": subState['lc_xg_psy_warning'].pageSize,
                      onCurrentChange: _cache[73] || (_cache[73] = () => loadSubList('lc_xg_psy_warning'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_psy_warning']
        ]),
        withDirectives(createElementVNode("div", _hoisted_67, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_68, [
                  createElementVNode("div", _hoisted_69, [
                    createElementVNode("div", _hoisted_70, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_xg_psy_handle'].query['handle_time'],
                        "onUpdate:modelValue": _cache[74] || (_cache[74] = $event => ((subState['lc_xg_psy_handle'].query['handle_time']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择处置时间",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_71, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[75] || (_cache[75] = $event => (runSubQuery('lc_xg_psy_handle')))
                    }, {
                      default: withCtx(() => [...(_cache[265] || (_cache[265] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[76] || (_cache[76] = $event => (resetSubQuery('lc_xg_psy_handle')))
                    }, {
                      default: withCtx(() => [...(_cache[266] || (_cache[266] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[77] || (_cache[77] = $event => (openAdvancedQuery('lc_xg_psy_handle')))
                    }, {
                      default: withCtx(() => [...(_cache[267] || (_cache[267] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_psy_handle']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[78] || (_cache[78] = $event => (openEditor('sub', null, 'lc_xg_psy_handle')))
                        }, {
                          default: withCtx(() => [...(_cache[268] || (_cache[268] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_handle']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_psy_handle'),
                          onClick: _cache[79] || (_cache[79] = $event => (editSelected('lc_xg_psy_handle')))
                        }, {
                          default: withCtx(() => [...(_cache[269] || (_cache[269] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_handle']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_psy_handle'),
                          onClick: _cache[80] || (_cache[80] = $event => (removeSelected('lc_xg_psy_handle')))
                        }, {
                          default: withCtx(() => [...(_cache[270] || (_cache[270] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_handle']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_psy_handle'),
                          onClick: _cache[81] || (_cache[81] = $event => (viewSelected('lc_xg_psy_handle')))
                        }, {
                          default: withCtx(() => [...(_cache[271] || (_cache[271] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_handle']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[82] || (_cache[82] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[272] || (_cache[272] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_handle']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[83] || (_cache[83] = $event => (exportSubList('lc_xg_psy_handle')))
                        }, {
                          default: withCtx(() => [...(_cache[273] || (_cache[273] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_psy_handle']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[84] || (_cache[84] = rows => onSubSelectionChange('lc_xg_psy_handle', rows))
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
                      label: "处置时间",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_psy_handle']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_psy_handle', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_psy_handle", "handle_time", "datetime", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_72, toDisplayString(cellText("lc_xg_psy_handle", "handle_time", "datetime", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "处置方式",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_handle", "handle_way", "select", row)), 1)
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
                        (modelPerms['lc_xg_psy_handle']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_psy_handle', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[274] || (_cache[274] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_psy_handle']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_psy_handle', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[275] || (_cache[275] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_psy_handle']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_psy_handle', row.id, () => loadSubList('lc_xg_psy_handle')))
                            }, {
                              default: withCtx(() => [...(_cache[276] || (_cache[276] = [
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
                  [_directive_loading, subState['lc_xg_psy_handle']?.loading]
                ]),
                ((subState['lc_xg_psy_handle']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_psy_handle'].total,
                      "current-page": subState['lc_xg_psy_handle'].page,
                      "onUpdate:currentPage": _cache[85] || (_cache[85] = $event => ((subState['lc_xg_psy_handle'].page) = $event)),
                      "page-size": subState['lc_xg_psy_handle'].pageSize,
                      onCurrentChange: _cache[86] || (_cache[86] = () => loadSubList('lc_xg_psy_handle'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_psy_handle']
        ]),
        withDirectives(createElementVNode("div", _hoisted_73, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_74, [
                  createElementVNode("div", _hoisted_75, [
                    createElementVNode("div", _hoisted_76, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_psy_record'].query['record_no'],
                        "onUpdate:modelValue": _cache[87] || (_cache[87] = $event => ((subState['lc_xg_psy_record'].query['record_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入档案编号",
                        onKeyup: _cache[88] || (_cache[88] = withKeys($event => (runSubQuery('lc_xg_psy_record')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_77, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_psy_record'].query['student_name'],
                        "onUpdate:modelValue": _cache[89] || (_cache[89] = $event => ((subState['lc_xg_psy_record'].query['student_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入学生姓名",
                        onKeyup: _cache[90] || (_cache[90] = withKeys($event => (runSubQuery('lc_xg_psy_record')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_78, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_psy_record'].query['stu_no'],
                        "onUpdate:modelValue": _cache[91] || (_cache[91] = $event => ((subState['lc_xg_psy_record'].query['stu_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入学号",
                        onKeyup: _cache[92] || (_cache[92] = withKeys($event => (runSubQuery('lc_xg_psy_record')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_79, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_xg_psy_record'].query['record_date'],
                        "onUpdate:modelValue": _cache[93] || (_cache[93] = $event => ((subState['lc_xg_psy_record'].query['record_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择建档日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_80, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[94] || (_cache[94] = $event => (runSubQuery('lc_xg_psy_record')))
                    }, {
                      default: withCtx(() => [...(_cache[277] || (_cache[277] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[95] || (_cache[95] = $event => (resetSubQuery('lc_xg_psy_record')))
                    }, {
                      default: withCtx(() => [...(_cache[278] || (_cache[278] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[96] || (_cache[96] = $event => (openAdvancedQuery('lc_xg_psy_record')))
                    }, {
                      default: withCtx(() => [...(_cache[279] || (_cache[279] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_psy_record']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[97] || (_cache[97] = $event => (openEditor('sub', null, 'lc_xg_psy_record')))
                        }, {
                          default: withCtx(() => [...(_cache[280] || (_cache[280] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_record']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_psy_record'),
                          onClick: _cache[98] || (_cache[98] = $event => (editSelected('lc_xg_psy_record')))
                        }, {
                          default: withCtx(() => [...(_cache[281] || (_cache[281] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_record']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_psy_record'),
                          onClick: _cache[99] || (_cache[99] = $event => (removeSelected('lc_xg_psy_record')))
                        }, {
                          default: withCtx(() => [...(_cache[282] || (_cache[282] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_record']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_psy_record'),
                          onClick: _cache[100] || (_cache[100] = $event => (viewSelected('lc_xg_psy_record')))
                        }, {
                          default: withCtx(() => [...(_cache[283] || (_cache[283] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_record']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[101] || (_cache[101] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[284] || (_cache[284] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_record']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[102] || (_cache[102] = $event => (exportSubList('lc_xg_psy_record')))
                        }, {
                          default: withCtx(() => [...(_cache[285] || (_cache[285] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_psy_record']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[103] || (_cache[103] = rows => onSubSelectionChange('lc_xg_psy_record', rows))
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
                      label: "档案编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_psy_record']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_psy_record', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_psy_record", "record_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_81, toDisplayString(cellText("lc_xg_psy_record", "record_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学生姓名",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_record", "student_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_record", "stu_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "建档日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_record", "record_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "关注等级",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_record", "focus_level", "select", row)), 1)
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
                        (modelPerms['lc_xg_psy_record']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_psy_record', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[286] || (_cache[286] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_psy_record']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_psy_record', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[287] || (_cache[287] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_psy_record']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_psy_record', row.id, () => loadSubList('lc_xg_psy_record')))
                            }, {
                              default: withCtx(() => [...(_cache[288] || (_cache[288] = [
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
                  [_directive_loading, subState['lc_xg_psy_record']?.loading]
                ]),
                ((subState['lc_xg_psy_record']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_psy_record'].total,
                      "current-page": subState['lc_xg_psy_record'].page,
                      "onUpdate:currentPage": _cache[104] || (_cache[104] = $event => ((subState['lc_xg_psy_record'].page) = $event)),
                      "page-size": subState['lc_xg_psy_record'].pageSize,
                      onCurrentChange: _cache[105] || (_cache[105] = () => loadSubList('lc_xg_psy_record'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_psy_record']
        ]),
        withDirectives(createElementVNode("div", _hoisted_82, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_83, [
                  createElementVNode("div", _hoisted_84, [
                    createElementVNode("div", _hoisted_85, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_xg_psy_follow'].query['follow_date'],
                        "onUpdate:modelValue": _cache[106] || (_cache[106] = $event => ((subState['lc_xg_psy_follow'].query['follow_date']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择跟进日期",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_86, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[107] || (_cache[107] = $event => (runSubQuery('lc_xg_psy_follow')))
                    }, {
                      default: withCtx(() => [...(_cache[289] || (_cache[289] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[108] || (_cache[108] = $event => (resetSubQuery('lc_xg_psy_follow')))
                    }, {
                      default: withCtx(() => [...(_cache[290] || (_cache[290] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[109] || (_cache[109] = $event => (openAdvancedQuery('lc_xg_psy_follow')))
                    }, {
                      default: withCtx(() => [...(_cache[291] || (_cache[291] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_psy_follow']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[110] || (_cache[110] = $event => (openEditor('sub', null, 'lc_xg_psy_follow')))
                        }, {
                          default: withCtx(() => [...(_cache[292] || (_cache[292] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_follow']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_psy_follow'),
                          onClick: _cache[111] || (_cache[111] = $event => (editSelected('lc_xg_psy_follow')))
                        }, {
                          default: withCtx(() => [...(_cache[293] || (_cache[293] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_follow']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_psy_follow'),
                          onClick: _cache[112] || (_cache[112] = $event => (removeSelected('lc_xg_psy_follow')))
                        }, {
                          default: withCtx(() => [...(_cache[294] || (_cache[294] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_follow']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_psy_follow'),
                          onClick: _cache[113] || (_cache[113] = $event => (viewSelected('lc_xg_psy_follow')))
                        }, {
                          default: withCtx(() => [...(_cache[295] || (_cache[295] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_follow']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[114] || (_cache[114] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[296] || (_cache[296] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_follow']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[115] || (_cache[115] = $event => (exportSubList('lc_xg_psy_follow')))
                        }, {
                          default: withCtx(() => [...(_cache[297] || (_cache[297] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_psy_follow']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[116] || (_cache[116] = rows => onSubSelectionChange('lc_xg_psy_follow', rows))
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
                        (modelPerms['lc_xg_psy_follow']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_psy_follow', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_psy_follow", "follow_date", "date", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_87, toDisplayString(cellText("lc_xg_psy_follow", "follow_date", "date", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "跟进方式",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_follow", "follow_way", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "关注等级变化",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_follow", "level_change", "select", row)), 1)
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
                        (modelPerms['lc_xg_psy_follow']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_psy_follow', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[298] || (_cache[298] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_psy_follow']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_psy_follow', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[299] || (_cache[299] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_psy_follow']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_psy_follow', row.id, () => loadSubList('lc_xg_psy_follow')))
                            }, {
                              default: withCtx(() => [...(_cache[300] || (_cache[300] = [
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
                  [_directive_loading, subState['lc_xg_psy_follow']?.loading]
                ]),
                ((subState['lc_xg_psy_follow']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_psy_follow'].total,
                      "current-page": subState['lc_xg_psy_follow'].page,
                      "onUpdate:currentPage": _cache[117] || (_cache[117] = $event => ((subState['lc_xg_psy_follow'].page) = $event)),
                      "page-size": subState['lc_xg_psy_follow'].pageSize,
                      onCurrentChange: _cache[118] || (_cache[118] = () => loadSubList('lc_xg_psy_follow'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_psy_follow']
        ]),
        withDirectives(createElementVNode("div", _hoisted_88, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_89, [
                  createElementVNode("div", _hoisted_90, [
                    createElementVNode("div", _hoisted_91, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_psy_group'].query['activity_no'],
                        "onUpdate:modelValue": _cache[119] || (_cache[119] = $event => ((subState['lc_xg_psy_group'].query['activity_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入活动编号",
                        onKeyup: _cache[120] || (_cache[120] = withKeys($event => (runSubQuery('lc_xg_psy_group')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_92, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_psy_group'].query['activity_name'],
                        "onUpdate:modelValue": _cache[121] || (_cache[121] = $event => ((subState['lc_xg_psy_group'].query['activity_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入活动名称",
                        onKeyup: _cache[122] || (_cache[122] = withKeys($event => (runSubQuery('lc_xg_psy_group')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_93, [
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_xg_psy_group'].query['activity_time'],
                        "onUpdate:modelValue": _cache[123] || (_cache[123] = $event => ((subState['lc_xg_psy_group'].query['activity_time']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择活动时间",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_94, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_psy_group'].query['activity_status'],
                        "onUpdate:modelValue": _cache[124] || (_cache[124] = $event => ((subState['lc_xg_psy_group'].query['activity_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择活动状态",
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
                  createElementVNode("div", _hoisted_95, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[125] || (_cache[125] = $event => (runSubQuery('lc_xg_psy_group')))
                    }, {
                      default: withCtx(() => [...(_cache[301] || (_cache[301] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[126] || (_cache[126] = $event => (resetSubQuery('lc_xg_psy_group')))
                    }, {
                      default: withCtx(() => [...(_cache[302] || (_cache[302] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[127] || (_cache[127] = $event => (openAdvancedQuery('lc_xg_psy_group')))
                    }, {
                      default: withCtx(() => [...(_cache[303] || (_cache[303] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_psy_group']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[128] || (_cache[128] = $event => (openEditor('sub', null, 'lc_xg_psy_group')))
                        }, {
                          default: withCtx(() => [...(_cache[304] || (_cache[304] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_group']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_psy_group'),
                          onClick: _cache[129] || (_cache[129] = $event => (editSelected('lc_xg_psy_group')))
                        }, {
                          default: withCtx(() => [...(_cache[305] || (_cache[305] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_group']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_psy_group'),
                          onClick: _cache[130] || (_cache[130] = $event => (removeSelected('lc_xg_psy_group')))
                        }, {
                          default: withCtx(() => [...(_cache[306] || (_cache[306] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_group']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_psy_group'),
                          onClick: _cache[131] || (_cache[131] = $event => (viewSelected('lc_xg_psy_group')))
                        }, {
                          default: withCtx(() => [...(_cache[307] || (_cache[307] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_group']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[132] || (_cache[132] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[308] || (_cache[308] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_group']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[133] || (_cache[133] = $event => (exportSubList('lc_xg_psy_group')))
                        }, {
                          default: withCtx(() => [...(_cache[309] || (_cache[309] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_psy_group']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[134] || (_cache[134] = rows => onSubSelectionChange('lc_xg_psy_group', rows))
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
                      label: "活动编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_psy_group']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_psy_group', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_psy_group", "activity_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_96, toDisplayString(cellText("lc_xg_psy_group", "activity_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "活动名称",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_group", "activity_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "活动时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_group", "activity_time", "datetime", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "活动状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_group", "activity_status", "select", row)), 1)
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
                        (modelPerms['lc_xg_psy_group']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_psy_group', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[310] || (_cache[310] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_psy_group']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_psy_group', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[311] || (_cache[311] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_psy_group']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_psy_group', row.id, () => loadSubList('lc_xg_psy_group')))
                            }, {
                              default: withCtx(() => [...(_cache[312] || (_cache[312] = [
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
                  [_directive_loading, subState['lc_xg_psy_group']?.loading]
                ]),
                ((subState['lc_xg_psy_group']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_psy_group'].total,
                      "current-page": subState['lc_xg_psy_group'].page,
                      "onUpdate:currentPage": _cache[135] || (_cache[135] = $event => ((subState['lc_xg_psy_group'].page) = $event)),
                      "page-size": subState['lc_xg_psy_group'].pageSize,
                      onCurrentChange: _cache[136] || (_cache[136] = () => loadSubList('lc_xg_psy_group'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_psy_group']
        ]),
        withDirectives(createElementVNode("div", _hoisted_97, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_98, [
                  createElementVNode("div", _hoisted_99, [
                    createElementVNode("div", _hoisted_100, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_psy_growth'].query['growth_no'],
                        "onUpdate:modelValue": _cache[137] || (_cache[137] = $event => ((subState['lc_xg_psy_growth'].query['growth_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入活动编号",
                        onKeyup: _cache[138] || (_cache[138] = withKeys($event => (runSubQuery('lc_xg_psy_growth')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_101, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_psy_growth'].query['activity_name'],
                        "onUpdate:modelValue": _cache[139] || (_cache[139] = $event => ((subState['lc_xg_psy_growth'].query['activity_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入活动名称",
                        onKeyup: _cache[140] || (_cache[140] = withKeys($event => (runSubQuery('lc_xg_psy_growth')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_102, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_psy_growth'].query['activity_type'],
                        "onUpdate:modelValue": _cache[141] || (_cache[141] = $event => ((subState['lc_xg_psy_growth'].query['activity_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择活动类别",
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
                      createVNode(_component_el_date_picker, {
                        modelValue: subState['lc_xg_psy_growth'].query['activity_time'],
                        "onUpdate:modelValue": _cache[142] || (_cache[142] = $event => ((subState['lc_xg_psy_growth'].query['activity_time']) = $event)),
                        type: "date",
                        "value-format": "YYYY-MM-DD",
                        clearable: "",
                        placeholder: "请选择活动时间",
                        style: {"width":"100%"}
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_104, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[143] || (_cache[143] = $event => (runSubQuery('lc_xg_psy_growth')))
                    }, {
                      default: withCtx(() => [...(_cache[313] || (_cache[313] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[144] || (_cache[144] = $event => (resetSubQuery('lc_xg_psy_growth')))
                    }, {
                      default: withCtx(() => [...(_cache[314] || (_cache[314] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[145] || (_cache[145] = $event => (openAdvancedQuery('lc_xg_psy_growth')))
                    }, {
                      default: withCtx(() => [...(_cache[315] || (_cache[315] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_psy_growth']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[146] || (_cache[146] = $event => (openEditor('sub', null, 'lc_xg_psy_growth')))
                        }, {
                          default: withCtx(() => [...(_cache[316] || (_cache[316] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_growth']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_psy_growth'),
                          onClick: _cache[147] || (_cache[147] = $event => (editSelected('lc_xg_psy_growth')))
                        }, {
                          default: withCtx(() => [...(_cache[317] || (_cache[317] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_growth']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_psy_growth'),
                          onClick: _cache[148] || (_cache[148] = $event => (removeSelected('lc_xg_psy_growth')))
                        }, {
                          default: withCtx(() => [...(_cache[318] || (_cache[318] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_growth']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_psy_growth'),
                          onClick: _cache[149] || (_cache[149] = $event => (viewSelected('lc_xg_psy_growth')))
                        }, {
                          default: withCtx(() => [...(_cache[319] || (_cache[319] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_growth']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[150] || (_cache[150] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[320] || (_cache[320] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_psy_growth']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[151] || (_cache[151] = $event => (exportSubList('lc_xg_psy_growth')))
                        }, {
                          default: withCtx(() => [...(_cache[321] || (_cache[321] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_psy_growth']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[152] || (_cache[152] = rows => onSubSelectionChange('lc_xg_psy_growth', rows))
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
                      label: "活动编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_psy_growth']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_psy_growth', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_psy_growth", "growth_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_105, toDisplayString(cellText("lc_xg_psy_growth", "growth_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "活动名称",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_growth", "activity_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "活动类别",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_growth", "activity_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "活动时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_growth", "activity_time", "datetime", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "活动状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_psy_growth", "activity_status", "select", row)), 1)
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
                        (modelPerms['lc_xg_psy_growth']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_psy_growth', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[322] || (_cache[322] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_psy_growth']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_psy_growth', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[323] || (_cache[323] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_psy_growth']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_psy_growth', row.id, () => loadSubList('lc_xg_psy_growth')))
                            }, {
                              default: withCtx(() => [...(_cache[324] || (_cache[324] = [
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
                  [_directive_loading, subState['lc_xg_psy_growth']?.loading]
                ]),
                ((subState['lc_xg_psy_growth']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_psy_growth'].total,
                      "current-page": subState['lc_xg_psy_growth'].page,
                      "onUpdate:currentPage": _cache[153] || (_cache[153] = $event => ((subState['lc_xg_psy_growth'].page) = $event)),
                      "page-size": subState['lc_xg_psy_growth'].pageSize,
                      onCurrentChange: _cache[154] || (_cache[154] = () => loadSubList('lc_xg_psy_growth'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_psy_growth']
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
      "onUpdate:modelValue": _cache[207] || (_cache[207] = $event => ((advancedVisible).value = $event)),
      title: "高级查询",
      direction: "rtl",
      size: "420px",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (advancedTable.value === 'lc_xg_psy_assess')
          ? (openBlock(), createElementBlock("div", _hoisted_106, [
              createElementVNode("div", _hoisted_107, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_psy_assess'].query['assess_no'],
                  "onUpdate:modelValue": _cache[155] || (_cache[155] = $event => ((subState['lc_xg_psy_assess'].query['assess_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入测评编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_108, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_psy_assess'].query['student_name'],
                  "onUpdate:modelValue": _cache[156] || (_cache[156] = $event => ((subState['lc_xg_psy_assess'].query['student_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入学生姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_109, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_psy_assess'].query['stu_no'],
                  "onUpdate:modelValue": _cache[157] || (_cache[157] = $event => ((subState['lc_xg_psy_assess'].query['stu_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入学号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_110, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_psy_assess'].query['scale_name'],
                  "onUpdate:modelValue": _cache[158] || (_cache[158] = $event => ((subState['lc_xg_psy_assess'].query['scale_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入测评量表"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_111, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_xg_psy_assess'].query['assess_date'],
                  "onUpdate:modelValue": _cache[159] || (_cache[159] = $event => ((subState['lc_xg_psy_assess'].query['assess_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择测评日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_112, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_psy_assess'].query['risk_level'],
                  "onUpdate:modelValue": _cache[160] || (_cache[160] = $event => ((subState['lc_xg_psy_assess'].query['risk_level']) = $event)),
                  clearable: "",
                  placeholder: "请选择风险等级",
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
                  onClick: _cache[161] || (_cache[161] = $event => {runSubQuery('lc_xg_psy_assess'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[325] || (_cache[325] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[162] || (_cache[162] = $event => (resetSubQuery('lc_xg_psy_assess')))
                }, {
                  default: withCtx(() => [...(_cache[326] || (_cache[326] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_psy_appoint')
          ? (openBlock(), createElementBlock("div", _hoisted_114, [
              createElementVNode("div", _hoisted_115, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_psy_appoint'].query['appoint_no'],
                  "onUpdate:modelValue": _cache[163] || (_cache[163] = $event => ((subState['lc_xg_psy_appoint'].query['appoint_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入预约编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_116, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_psy_appoint'].query['student_name'],
                  "onUpdate:modelValue": _cache[164] || (_cache[164] = $event => ((subState['lc_xg_psy_appoint'].query['student_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入学生姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_117, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_psy_appoint'].query['stu_no'],
                  "onUpdate:modelValue": _cache[165] || (_cache[165] = $event => ((subState['lc_xg_psy_appoint'].query['stu_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入学号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_118, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_xg_psy_appoint'].query['appoint_date'],
                  "onUpdate:modelValue": _cache[166] || (_cache[166] = $event => ((subState['lc_xg_psy_appoint'].query['appoint_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择预约日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_119, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_psy_appoint'].query['time_slot'],
                  "onUpdate:modelValue": _cache[167] || (_cache[167] = $event => ((subState['lc_xg_psy_appoint'].query['time_slot']) = $event)),
                  clearable: "",
                  placeholder: "请选择预约时段",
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
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_psy_appoint'].query['consult_type'],
                  "onUpdate:modelValue": _cache[168] || (_cache[168] = $event => ((subState['lc_xg_psy_appoint'].query['consult_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择咨询方式",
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
              createElementVNode("div", _hoisted_121, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_psy_appoint'].query['appoint_status'],
                  "onUpdate:modelValue": _cache[169] || (_cache[169] = $event => ((subState['lc_xg_psy_appoint'].query['appoint_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择预约状态",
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
              createElementVNode("div", _hoisted_122, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[170] || (_cache[170] = $event => {runSubQuery('lc_xg_psy_appoint'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[327] || (_cache[327] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[171] || (_cache[171] = $event => (resetSubQuery('lc_xg_psy_appoint')))
                }, {
                  default: withCtx(() => [...(_cache[328] || (_cache[328] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_psy_warning')
          ? (openBlock(), createElementBlock("div", _hoisted_123, [
              createElementVNode("div", _hoisted_124, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_psy_warning'].query['warning_no'],
                  "onUpdate:modelValue": _cache[172] || (_cache[172] = $event => ((subState['lc_xg_psy_warning'].query['warning_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入预警编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_125, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_psy_warning'].query['student_name'],
                  "onUpdate:modelValue": _cache[173] || (_cache[173] = $event => ((subState['lc_xg_psy_warning'].query['student_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入学生姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_126, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_psy_warning'].query['stu_no'],
                  "onUpdate:modelValue": _cache[174] || (_cache[174] = $event => ((subState['lc_xg_psy_warning'].query['stu_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入学号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_127, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_psy_warning'].query['warning_level'],
                  "onUpdate:modelValue": _cache[175] || (_cache[175] = $event => ((subState['lc_xg_psy_warning'].query['warning_level']) = $event)),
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
              createElementVNode("div", _hoisted_128, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_psy_warning'].query['warning_source'],
                  "onUpdate:modelValue": _cache[176] || (_cache[176] = $event => ((subState['lc_xg_psy_warning'].query['warning_source']) = $event)),
                  clearable: "",
                  placeholder: "请选择预警来源",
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
              createElementVNode("div", _hoisted_129, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_xg_psy_warning'].query['warning_time'],
                  "onUpdate:modelValue": _cache[177] || (_cache[177] = $event => ((subState['lc_xg_psy_warning'].query['warning_time']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择预警时间",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_130, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_psy_warning'].query['handle_status'],
                  "onUpdate:modelValue": _cache[178] || (_cache[178] = $event => ((subState['lc_xg_psy_warning'].query['handle_status']) = $event)),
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
              createElementVNode("div", _hoisted_131, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[179] || (_cache[179] = $event => {runSubQuery('lc_xg_psy_warning'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[329] || (_cache[329] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[180] || (_cache[180] = $event => (resetSubQuery('lc_xg_psy_warning')))
                }, {
                  default: withCtx(() => [...(_cache[330] || (_cache[330] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_psy_handle')
          ? (openBlock(), createElementBlock("div", _hoisted_132, [
              createElementVNode("div", _hoisted_133, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_xg_psy_handle'].query['handle_time'],
                  "onUpdate:modelValue": _cache[181] || (_cache[181] = $event => ((subState['lc_xg_psy_handle'].query['handle_time']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择处置时间",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_134, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[182] || (_cache[182] = $event => {runSubQuery('lc_xg_psy_handle'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[331] || (_cache[331] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[183] || (_cache[183] = $event => (resetSubQuery('lc_xg_psy_handle')))
                }, {
                  default: withCtx(() => [...(_cache[332] || (_cache[332] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_psy_record')
          ? (openBlock(), createElementBlock("div", _hoisted_135, [
              createElementVNode("div", _hoisted_136, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_psy_record'].query['record_no'],
                  "onUpdate:modelValue": _cache[184] || (_cache[184] = $event => ((subState['lc_xg_psy_record'].query['record_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入档案编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_137, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_psy_record'].query['student_name'],
                  "onUpdate:modelValue": _cache[185] || (_cache[185] = $event => ((subState['lc_xg_psy_record'].query['student_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入学生姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_138, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_psy_record'].query['stu_no'],
                  "onUpdate:modelValue": _cache[186] || (_cache[186] = $event => ((subState['lc_xg_psy_record'].query['stu_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入学号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_139, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_xg_psy_record'].query['record_date'],
                  "onUpdate:modelValue": _cache[187] || (_cache[187] = $event => ((subState['lc_xg_psy_record'].query['record_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择建档日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_140, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_psy_record'].query['focus_level'],
                  "onUpdate:modelValue": _cache[188] || (_cache[188] = $event => ((subState['lc_xg_psy_record'].query['focus_level']) = $event)),
                  clearable: "",
                  placeholder: "请选择关注等级",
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
                  onClick: _cache[189] || (_cache[189] = $event => {runSubQuery('lc_xg_psy_record'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[333] || (_cache[333] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[190] || (_cache[190] = $event => (resetSubQuery('lc_xg_psy_record')))
                }, {
                  default: withCtx(() => [...(_cache[334] || (_cache[334] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_psy_follow')
          ? (openBlock(), createElementBlock("div", _hoisted_142, [
              createElementVNode("div", _hoisted_143, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_xg_psy_follow'].query['follow_date'],
                  "onUpdate:modelValue": _cache[191] || (_cache[191] = $event => ((subState['lc_xg_psy_follow'].query['follow_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择跟进日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_144, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[192] || (_cache[192] = $event => {runSubQuery('lc_xg_psy_follow'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[335] || (_cache[335] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[193] || (_cache[193] = $event => (resetSubQuery('lc_xg_psy_follow')))
                }, {
                  default: withCtx(() => [...(_cache[336] || (_cache[336] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_psy_group')
          ? (openBlock(), createElementBlock("div", _hoisted_145, [
              createElementVNode("div", _hoisted_146, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_psy_group'].query['activity_no'],
                  "onUpdate:modelValue": _cache[194] || (_cache[194] = $event => ((subState['lc_xg_psy_group'].query['activity_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入活动编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_147, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_psy_group'].query['activity_name'],
                  "onUpdate:modelValue": _cache[195] || (_cache[195] = $event => ((subState['lc_xg_psy_group'].query['activity_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入活动名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_148, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_xg_psy_group'].query['activity_time'],
                  "onUpdate:modelValue": _cache[196] || (_cache[196] = $event => ((subState['lc_xg_psy_group'].query['activity_time']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择活动时间",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_149, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_psy_group'].query['activity_status'],
                  "onUpdate:modelValue": _cache[197] || (_cache[197] = $event => ((subState['lc_xg_psy_group'].query['activity_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择活动状态",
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
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[198] || (_cache[198] = $event => {runSubQuery('lc_xg_psy_group'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[337] || (_cache[337] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[199] || (_cache[199] = $event => (resetSubQuery('lc_xg_psy_group')))
                }, {
                  default: withCtx(() => [...(_cache[338] || (_cache[338] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_psy_growth')
          ? (openBlock(), createElementBlock("div", _hoisted_151, [
              createElementVNode("div", _hoisted_152, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_psy_growth'].query['growth_no'],
                  "onUpdate:modelValue": _cache[200] || (_cache[200] = $event => ((subState['lc_xg_psy_growth'].query['growth_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入活动编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_153, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_psy_growth'].query['activity_name'],
                  "onUpdate:modelValue": _cache[201] || (_cache[201] = $event => ((subState['lc_xg_psy_growth'].query['activity_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入活动名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_154, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_psy_growth'].query['activity_type'],
                  "onUpdate:modelValue": _cache[202] || (_cache[202] = $event => ((subState['lc_xg_psy_growth'].query['activity_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择活动类别",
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
              createElementVNode("div", _hoisted_155, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_xg_psy_growth'].query['activity_time'],
                  "onUpdate:modelValue": _cache[203] || (_cache[203] = $event => ((subState['lc_xg_psy_growth'].query['activity_time']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择活动时间",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_156, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_psy_growth'].query['activity_status'],
                  "onUpdate:modelValue": _cache[204] || (_cache[204] = $event => ((subState['lc_xg_psy_growth'].query['activity_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择活动状态",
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
              createElementVNode("div", _hoisted_157, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[205] || (_cache[205] = $event => {runSubQuery('lc_xg_psy_growth'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[339] || (_cache[339] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[206] || (_cache[206] = $event => (resetSubQuery('lc_xg_psy_growth')))
                }, {
                  default: withCtx(() => [...(_cache[340] || (_cache[340] = [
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
      "onUpdate:modelValue": _cache[208] || (_cache[208] = $event => ((formOpen).value = $event)),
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-abbb989c"]]);

export { Page, Page as default };
