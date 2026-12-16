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
const _hoisted_39 = { class: "wb-nav-group" };
const _hoisted_40 = { class: "wb-nav-caret" };
const _hoisted_41 = { class: "wb-nav-group-body" };
const _hoisted_42 = { class: "wb-content" };
const _hoisted_43 = { class: "wb-tab-content" };
const _hoisted_44 = { class: "wb-list-toolbar" };
const _hoisted_45 = { class: "wb-query-row" };
const _hoisted_46 = { class: "wb-query-item" };
const _hoisted_47 = { class: "wb-query-item" };
const _hoisted_48 = { class: "wb-query-item" };
const _hoisted_49 = { class: "wb-query-item" };
const _hoisted_50 = { class: "wb-btn-row" };
const _hoisted_51 = { key: 1 };
const _hoisted_52 = { class: "wb-tab-content" };
const _hoisted_53 = { class: "wb-list-toolbar" };
const _hoisted_54 = { class: "wb-query-row" };
const _hoisted_55 = { class: "wb-query-item" };
const _hoisted_56 = { class: "wb-query-item" };
const _hoisted_57 = { class: "wb-btn-row" };
const _hoisted_58 = { key: 1 };
const _hoisted_59 = { class: "wb-tab-content" };
const _hoisted_60 = { class: "wb-list-toolbar" };
const _hoisted_61 = { class: "wb-query-row" };
const _hoisted_62 = { class: "wb-query-item" };
const _hoisted_63 = { class: "wb-query-item" };
const _hoisted_64 = { class: "wb-query-item" };
const _hoisted_65 = { class: "wb-query-item" };
const _hoisted_66 = { class: "wb-btn-row" };
const _hoisted_67 = { key: 1 };
const _hoisted_68 = { class: "wb-tab-content" };
const _hoisted_69 = { class: "wb-list-toolbar" };
const _hoisted_70 = { class: "wb-query-row" };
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
const _hoisted_88 = { class: "wb-query-item" };
const _hoisted_89 = { class: "wb-query-item" };
const _hoisted_90 = { class: "wb-query-item" };
const _hoisted_91 = { class: "wb-btn-row" };
const _hoisted_92 = { key: 1 };
const _hoisted_93 = { class: "wb-tab-content" };
const _hoisted_94 = { class: "wb-list-toolbar" };
const _hoisted_95 = { class: "wb-query-row" };
const _hoisted_96 = { class: "wb-query-item" };
const _hoisted_97 = { class: "wb-query-item" };
const _hoisted_98 = { class: "wb-query-item" };
const _hoisted_99 = { class: "wb-btn-row" };
const _hoisted_100 = { key: 1 };
const _hoisted_101 = { class: "wb-tab-content" };
const _hoisted_102 = { class: "wb-list-toolbar" };
const _hoisted_103 = { class: "wb-query-row" };
const _hoisted_104 = { class: "wb-query-item" };
const _hoisted_105 = { class: "wb-query-item" };
const _hoisted_106 = { class: "wb-query-item" };
const _hoisted_107 = { class: "wb-query-item" };
const _hoisted_108 = { class: "wb-btn-row" };
const _hoisted_109 = { key: 1 };
const _hoisted_110 = { class: "wb-tab-content" };
const _hoisted_111 = { class: "wb-list-toolbar" };
const _hoisted_112 = { class: "wb-query-row" };
const _hoisted_113 = { class: "wb-query-item" };
const _hoisted_114 = { class: "wb-query-item" };
const _hoisted_115 = { class: "wb-query-item" };
const _hoisted_116 = { class: "wb-query-item" };
const _hoisted_117 = { class: "wb-btn-row" };
const _hoisted_118 = { key: 1 };
const _hoisted_119 = {
  key: 0,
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
  key: 1,
  class: "wb-advanced-body"
};
const _hoisted_128 = { class: "wb-advanced-item" };
const _hoisted_129 = { class: "wb-advanced-item" };
const _hoisted_130 = { class: "wb-advanced-actions" };
const _hoisted_131 = {
  key: 2,
  class: "wb-advanced-body"
};
const _hoisted_132 = { class: "wb-advanced-item" };
const _hoisted_133 = { class: "wb-advanced-item" };
const _hoisted_134 = { class: "wb-advanced-item" };
const _hoisted_135 = { class: "wb-advanced-item" };
const _hoisted_136 = { class: "wb-advanced-item" };
const _hoisted_137 = { class: "wb-advanced-item" };
const _hoisted_138 = { class: "wb-advanced-item" };
const _hoisted_139 = { class: "wb-advanced-item" };
const _hoisted_140 = { class: "wb-advanced-actions" };
const _hoisted_141 = {
  key: 3,
  class: "wb-advanced-body"
};
const _hoisted_142 = { class: "wb-advanced-item" };
const _hoisted_143 = { class: "wb-advanced-item" };
const _hoisted_144 = { class: "wb-advanced-actions" };
const _hoisted_145 = {
  key: 4,
  class: "wb-advanced-body"
};
const _hoisted_146 = { class: "wb-advanced-item" };
const _hoisted_147 = { class: "wb-advanced-item" };
const _hoisted_148 = { class: "wb-advanced-item" };
const _hoisted_149 = { class: "wb-advanced-item" };
const _hoisted_150 = { class: "wb-advanced-item" };
const _hoisted_151 = { class: "wb-advanced-item" };
const _hoisted_152 = { class: "wb-advanced-actions" };
const _hoisted_153 = {
  key: 5,
  class: "wb-advanced-body"
};
const _hoisted_154 = { class: "wb-advanced-item" };
const _hoisted_155 = { class: "wb-advanced-item" };
const _hoisted_156 = { class: "wb-advanced-item" };
const _hoisted_157 = { class: "wb-advanced-item" };
const _hoisted_158 = { class: "wb-advanced-actions" };
const _hoisted_159 = {
  key: 6,
  class: "wb-advanced-body"
};
const _hoisted_160 = { class: "wb-advanced-item" };
const _hoisted_161 = { class: "wb-advanced-item" };
const _hoisted_162 = { class: "wb-advanced-item" };
const _hoisted_163 = { class: "wb-advanced-actions" };
const _hoisted_164 = {
  key: 7,
  class: "wb-advanced-body"
};
const _hoisted_165 = { class: "wb-advanced-item" };
const _hoisted_166 = { class: "wb-advanced-item" };
const _hoisted_167 = { class: "wb-advanced-item" };
const _hoisted_168 = { class: "wb-advanced-item" };
const _hoisted_169 = { class: "wb-advanced-item" };
const _hoisted_170 = { class: "wb-advanced-item" };
const _hoisted_171 = { class: "wb-advanced-actions" };
const _hoisted_172 = {
  key: 8,
  class: "wb-advanced-body"
};
const _hoisted_173 = { class: "wb-advanced-item" };
const _hoisted_174 = { class: "wb-advanced-item" };
const _hoisted_175 = { class: "wb-advanced-item" };
const _hoisted_176 = { class: "wb-advanced-item" };
const _hoisted_177 = { class: "wb-advanced-item" };
const _hoisted_178 = { class: "wb-advanced-item" };
const _hoisted_179 = { class: "wb-advanced-actions" };
const workbenchName = '奖助贷与勤工助学通用工作台';
const mainTableName = 'lc_xg_poverty';
const mainModelId = '373143961449140224';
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
const activeNode = ref("lc_xg_poverty");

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
  const v = cellText("lc_xg_poverty", "certify_no", "input", mainRecord.value);
  if (v !== null && v !== undefined && v !== '' && v !== '—') return v
  return workbenchName
});

const fieldOptions = reactive({});
function subOf(key) {
  const k = String(key || '');
  if (k === "lc_xg_poverty" || k === "困难生认定" || k === "373143961449140224") return { tableName: "lc_xg_poverty", moduleName: "困难生认定", id: "373143961449140224", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_poverty_material" || k === "佐证材料" || k === "373143966452944896") return { tableName: "lc_xg_poverty_material", moduleName: "佐证材料", id: "373143966452944896", oneToOne: false, listServiceCode: "api_wb_373144013835997184_list_lc_xg_poverty_material", linkMode: "relation", relateFieldName: "material_list", fkColumnName: "" }
  if (k === "lc_xg_scholarship" || k === "奖助学金申请" || k === "373143969418317824") return { tableName: "lc_xg_scholarship", moduleName: "奖助学金申请", id: "373143969418317824", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_scholarship_review" || k === "评审记录" || k === "373143974799609856") return { tableName: "lc_xg_scholarship_review", moduleName: "评审记录", id: "373143974799609856", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_loan" || k === "助学贷款" || k === "373143978524151808") return { tableName: "lc_xg_loan", moduleName: "助学贷款", id: "373143978524151808", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_job" || k === "勤工助学岗位" || k === "373143983293075456") return { tableName: "lc_xg_job", moduleName: "勤工助学岗位", id: "373143983293075456", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_job_apply" || k === "岗位申请" || k === "373143987558682624") return { tableName: "lc_xg_job_apply", moduleName: "岗位申请", id: "373143987558682624", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_subsidy" || k === "临时困难补助" || k === "373143991224504320") return { tableName: "lc_xg_subsidy", moduleName: "临时困难补助", id: "373143991224504320", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_xg_waiver" || k === "学费减免" || k === "373143995280396288") return { tableName: "lc_xg_waiver", moduleName: "学费减免", id: "373143995280396288", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  return null
}
function groupKeyOf(node) {
  const k = String(node || '');
  if (k === "lc_xg_poverty") return "cat_373144013835997185"
  if (k === "lc_xg_poverty") return "cat_373144013835997185"
  if (k === "困难生认定") return "cat_373144013835997185"
  if (k === "困难生认定") return "cat_373144013835997185"
  if (k === "lc_xg_poverty_material") return "cat_373144013840191488"
  if (k === "lc_xg_poverty_material") return "cat_373144013840191488"
  if (k === "佐证材料") return "cat_373144013840191488"
  if (k === "佐证材料") return "cat_373144013840191488"
  if (k === "lc_xg_scholarship") return "cat_373144013840191489"
  if (k === "lc_xg_scholarship") return "cat_373144013840191489"
  if (k === "奖助学金申请") return "cat_373144013840191489"
  if (k === "奖助学金申请") return "cat_373144013840191489"
  if (k === "lc_xg_scholarship_review") return "cat_373144013844385792"
  if (k === "lc_xg_scholarship_review") return "cat_373144013844385792"
  if (k === "评审记录") return "cat_373144013844385792"
  if (k === "评审记录") return "cat_373144013844385792"
  if (k === "lc_xg_loan") return "cat_373144013844385793"
  if (k === "lc_xg_loan") return "cat_373144013844385793"
  if (k === "助学贷款") return "cat_373144013844385793"
  if (k === "助学贷款") return "cat_373144013844385793"
  if (k === "lc_xg_job") return "cat_373144013844385794"
  if (k === "lc_xg_job") return "cat_373144013844385794"
  if (k === "勤工助学岗位") return "cat_373144013844385794"
  if (k === "勤工助学岗位") return "cat_373144013844385794"
  if (k === "lc_xg_job_apply") return "cat_373144013848580096"
  if (k === "lc_xg_job_apply") return "cat_373144013848580096"
  if (k === "岗位申请") return "cat_373144013848580096"
  if (k === "岗位申请") return "cat_373144013848580096"
  if (k === "lc_xg_subsidy") return "cat_373144013848580097"
  if (k === "lc_xg_subsidy") return "cat_373144013848580097"
  if (k === "临时困难补助") return "cat_373144013848580097"
  if (k === "临时困难补助") return "cat_373144013848580097"
  if (k === "lc_xg_waiver") return "cat_373144013852774400"
  if (k === "lc_xg_waiver") return "cat_373144013852774400"
  if (k === "学费减免") return "cat_373144013852774400"
  if (k === "学费减免") return "cat_373144013852774400"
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
    loadPermForModel("373143961449140224", "lc_xg_poverty"),
    loadPermForModel("373143966452944896", "lc_xg_poverty_material"),
    loadPermForModel("373143969418317824", "lc_xg_scholarship"),
    loadPermForModel("373143974799609856", "lc_xg_scholarship_review"),
    loadPermForModel("373143978524151808", "lc_xg_loan"),
    loadPermForModel("373143983293075456", "lc_xg_job"),
    loadPermForModel("373143987558682624", "lc_xg_job_apply"),
    loadPermForModel("373143991224504320", "lc_xg_subsidy"),
    loadPermForModel("373143995280396288", "lc_xg_waiver")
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
  fieldOptions["lc_xg_poverty.poverty_level"] = parseTextOptions("特别困难:特别困难,困难:困难,一般困难:一般困难");
  fieldOptions["lc_xg_poverty.certify_status"] = parseTextOptions("待认定:待认定,认定中:认定中,已认定:已认定,未通过:未通过");
  fieldOptions["lc_xg_poverty_material.material_type"] = parseTextOptions("低保证:低保证,残疾证:残疾证,医疗票据:医疗票据,受灾证明:受灾证明,收入证明:收入证明,其他:其他");
  try {
    const data = await metadataStore.getCategoryTree("lc_xg_scholarship_award_name", appId.value);
    fieldOptions["lc_xg_scholarship.award_name"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_xg_scholarship.award_name"] = [];
  }
  fieldOptions["lc_xg_scholarship.award_level"] = parseTextOptions("国家级:国家级,省级:省级,校级:校级,院级:院级");
  fieldOptions["lc_xg_scholarship_review.review_round"] = parseTextOptions("班级评议:班级评议,学院初审:学院初审,学校终审:学校终审");
  fieldOptions["lc_xg_scholarship_review.review_result"] = parseTextOptions("通过:通过,不通过:不通过,待定:待定");
  fieldOptions["lc_xg_loan.loan_type"] = parseTextOptions("生源地贷款:生源地贷款,校园地贷款:校园地贷款");
  fieldOptions["lc_xg_job.job_type"] = parseTextOptions("助教:助教,助管:助管,助研:助研,服务:服务");
  fieldOptions["lc_xg_job.job_status"] = parseTextOptions("招聘中:招聘中,已满岗:已满岗,已结束:已结束");
  fieldOptions["lc_xg_job_apply.hire_result"] = parseTextOptions("待审核:待审核,已录用:已录用,未录用:未录用,已退岗:已退岗");
  fieldOptions["lc_xg_job_apply.month_review"] = parseTextOptions("优秀:优秀,合格:合格,不合格:不合格");
  fieldOptions["lc_xg_subsidy.subsidy_reason"] = parseTextOptions("突发疾病:突发疾病,家庭变故:家庭变故,自然灾害:自然灾害,其他:其他");
  fieldOptions["lc_xg_waiver.waiver_type"] = parseTextOptions("全免:全免,半免:半免,部分减免:部分减免");
  fieldOptions["lc_xg_waiver.approve_status"] = parseTextOptions("待审批:待审批,已通过:已通过,已驳回:已驳回");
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

subState["lc_xg_poverty"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_poverty"] = [];
subState["lc_xg_poverty_material"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_poverty_material"] = [];
subState["lc_xg_scholarship"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_scholarship"] = [];
subState["lc_xg_scholarship_review"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_scholarship_review"] = [];
subState["lc_xg_loan"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_loan"] = [];
subState["lc_xg_job"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_job"] = [];
subState["lc_xg_job_apply"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_job_apply"] = [];
subState["lc_xg_subsidy"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_subsidy"] = [];
subState["lc_xg_waiver"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_xg_waiver"] = [];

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
  return "lc_xg_poverty"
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
  expandedGroups["cat_373144013835997185"] = true;
  expandedGroups["cat_373144013840191488"] = true;
  expandedGroups["cat_373144013840191489"] = true;
  expandedGroups["cat_373144013844385792"] = true;
  expandedGroups["cat_373144013844385793"] = true;
  expandedGroups["cat_373144013844385794"] = true;
  expandedGroups["cat_373144013848580096"] = true;
  expandedGroups["cat_373144013848580097"] = true;
  expandedGroups["cat_373144013852774400"] = true;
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
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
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
                _cache[242] || (_cache[242] = createElementVNode("span", { class: "wb-info-label" }, "学生姓名：", -1)),
                createElementVNode("span", _hoisted_6, toDisplayString(cellText("lc_xg_poverty", "student_name", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_7, [
                _cache[243] || (_cache[243] = createElementVNode("span", { class: "wb-info-label" }, "学号：", -1)),
                createElementVNode("span", _hoisted_8, toDisplayString(cellText("lc_xg_poverty", "stu_no", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_9, [
                _cache[244] || (_cache[244] = createElementVNode("span", { class: "wb-info-label" }, "认定学年：", -1)),
                createElementVNode("span", _hoisted_10, toDisplayString(cellText("lc_xg_poverty", "academic_year", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_11, [
                _cache[245] || (_cache[245] = createElementVNode("span", { class: "wb-info-label" }, "困难等级：", -1)),
                createElementVNode("span", _hoisted_12, toDisplayString(cellText("lc_xg_poverty", "poverty_level", "select", mainRecord.value)), 1)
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
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144013835997185'] !== false }]),
                onClick: _cache[0] || (_cache[0] = $event => (toggleGroup('cat_373144013835997185')))
              }, [
                _cache[246] || (_cache[246] = createElementVNode("span", null, "困难生认定", -1)),
                createElementVNode("span", _hoisted_16, toDisplayString(expandedGroups['cat_373144013835997185'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_17, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_poverty' }]),
                  onClick: _cache[1] || (_cache[1] = $event => (selectNavNode('lc_xg_poverty')))
                }, [...(_cache[247] || (_cache[247] = [
                  createElementVNode("span", null, "困难生认定", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144013835997185'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_18, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144013840191488'] !== false }]),
                onClick: _cache[2] || (_cache[2] = $event => (toggleGroup('cat_373144013840191488')))
              }, [
                _cache[248] || (_cache[248] = createElementVNode("span", null, "佐证材料", -1)),
                createElementVNode("span", _hoisted_19, toDisplayString(expandedGroups['cat_373144013840191488'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_20, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_poverty_material' }]),
                  onClick: _cache[3] || (_cache[3] = $event => (selectNavNode('lc_xg_poverty_material')))
                }, [...(_cache[249] || (_cache[249] = [
                  createElementVNode("span", null, "佐证材料", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144013840191488'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_21, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144013840191489'] !== false }]),
                onClick: _cache[4] || (_cache[4] = $event => (toggleGroup('cat_373144013840191489')))
              }, [
                _cache[250] || (_cache[250] = createElementVNode("span", null, "奖助学金申请", -1)),
                createElementVNode("span", _hoisted_22, toDisplayString(expandedGroups['cat_373144013840191489'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_23, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_scholarship' }]),
                  onClick: _cache[5] || (_cache[5] = $event => (selectNavNode('lc_xg_scholarship')))
                }, [...(_cache[251] || (_cache[251] = [
                  createElementVNode("span", null, "奖助学金申请", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144013840191489'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_24, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144013844385792'] !== false }]),
                onClick: _cache[6] || (_cache[6] = $event => (toggleGroup('cat_373144013844385792')))
              }, [
                _cache[252] || (_cache[252] = createElementVNode("span", null, "评审记录", -1)),
                createElementVNode("span", _hoisted_25, toDisplayString(expandedGroups['cat_373144013844385792'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_26, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_scholarship_review' }]),
                  onClick: _cache[7] || (_cache[7] = $event => (selectNavNode('lc_xg_scholarship_review')))
                }, [...(_cache[253] || (_cache[253] = [
                  createElementVNode("span", null, "评审记录", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144013844385792'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_27, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144013844385793'] !== false }]),
                onClick: _cache[8] || (_cache[8] = $event => (toggleGroup('cat_373144013844385793')))
              }, [
                _cache[254] || (_cache[254] = createElementVNode("span", null, "助学贷款", -1)),
                createElementVNode("span", _hoisted_28, toDisplayString(expandedGroups['cat_373144013844385793'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_29, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_loan' }]),
                  onClick: _cache[9] || (_cache[9] = $event => (selectNavNode('lc_xg_loan')))
                }, [...(_cache[255] || (_cache[255] = [
                  createElementVNode("span", null, "助学贷款", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144013844385793'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_30, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144013844385794'] !== false }]),
                onClick: _cache[10] || (_cache[10] = $event => (toggleGroup('cat_373144013844385794')))
              }, [
                _cache[256] || (_cache[256] = createElementVNode("span", null, "勤工助学岗位", -1)),
                createElementVNode("span", _hoisted_31, toDisplayString(expandedGroups['cat_373144013844385794'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_32, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_job' }]),
                  onClick: _cache[11] || (_cache[11] = $event => (selectNavNode('lc_xg_job')))
                }, [...(_cache[257] || (_cache[257] = [
                  createElementVNode("span", null, "勤工助学岗位", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144013844385794'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_33, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144013848580096'] !== false }]),
                onClick: _cache[12] || (_cache[12] = $event => (toggleGroup('cat_373144013848580096')))
              }, [
                _cache[258] || (_cache[258] = createElementVNode("span", null, "岗位申请", -1)),
                createElementVNode("span", _hoisted_34, toDisplayString(expandedGroups['cat_373144013848580096'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_35, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_job_apply' }]),
                  onClick: _cache[13] || (_cache[13] = $event => (selectNavNode('lc_xg_job_apply')))
                }, [...(_cache[259] || (_cache[259] = [
                  createElementVNode("span", null, "岗位申请", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144013848580096'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_36, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144013848580097'] !== false }]),
                onClick: _cache[14] || (_cache[14] = $event => (toggleGroup('cat_373144013848580097')))
              }, [
                _cache[260] || (_cache[260] = createElementVNode("span", null, "临时困难补助", -1)),
                createElementVNode("span", _hoisted_37, toDisplayString(expandedGroups['cat_373144013848580097'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_38, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_subsidy' }]),
                  onClick: _cache[15] || (_cache[15] = $event => (selectNavNode('lc_xg_subsidy')))
                }, [...(_cache[261] || (_cache[261] = [
                  createElementVNode("span", null, "临时困难补助", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144013848580097'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_39, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_373144013852774400'] !== false }]),
                onClick: _cache[16] || (_cache[16] = $event => (toggleGroup('cat_373144013852774400')))
              }, [
                _cache[262] || (_cache[262] = createElementVNode("span", null, "学费减免", -1)),
                createElementVNode("span", _hoisted_40, toDisplayString(expandedGroups['cat_373144013852774400'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_41, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_xg_waiver' }]),
                  onClick: _cache[17] || (_cache[17] = $event => (selectNavNode('lc_xg_waiver')))
                }, [...(_cache[263] || (_cache[263] = [
                  createElementVNode("span", null, "学费减免", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_373144013852774400'] !== false]
              ])
            ])
          ]))
        : createCommentVNode("", true),
      createElementVNode("div", _hoisted_42, [
        withDirectives(createElementVNode("div", _hoisted_43, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_44, [
                  createElementVNode("div", _hoisted_45, [
                    createElementVNode("div", _hoisted_46, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_poverty'].query['certify_no'],
                        "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((subState['lc_xg_poverty'].query['certify_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入认定编号",
                        onKeyup: _cache[19] || (_cache[19] = withKeys($event => (runSubQuery('lc_xg_poverty')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_47, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_poverty'].query['student_name'],
                        "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((subState['lc_xg_poverty'].query['student_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入学生姓名",
                        onKeyup: _cache[21] || (_cache[21] = withKeys($event => (runSubQuery('lc_xg_poverty')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_48, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_poverty'].query['stu_no'],
                        "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((subState['lc_xg_poverty'].query['stu_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入学号",
                        onKeyup: _cache[23] || (_cache[23] = withKeys($event => (runSubQuery('lc_xg_poverty')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_49, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_poverty'].query['academic_year'],
                        "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((subState['lc_xg_poverty'].query['academic_year']) = $event)),
                        clearable: "",
                        placeholder: "请输入认定学年",
                        onKeyup: _cache[25] || (_cache[25] = withKeys($event => (runSubQuery('lc_xg_poverty')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_50, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[26] || (_cache[26] = $event => (runSubQuery('lc_xg_poverty')))
                    }, {
                      default: withCtx(() => [...(_cache[264] || (_cache[264] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[27] || (_cache[27] = $event => (resetSubQuery('lc_xg_poverty')))
                    }, {
                      default: withCtx(() => [...(_cache[265] || (_cache[265] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[28] || (_cache[28] = $event => (openAdvancedQuery('lc_xg_poverty')))
                    }, {
                      default: withCtx(() => [...(_cache[266] || (_cache[266] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_poverty']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[29] || (_cache[29] = $event => (openEditor('sub', null, 'lc_xg_poverty')))
                        }, {
                          default: withCtx(() => [...(_cache[267] || (_cache[267] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_poverty']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_poverty'),
                          onClick: _cache[30] || (_cache[30] = $event => (editSelected('lc_xg_poverty')))
                        }, {
                          default: withCtx(() => [...(_cache[268] || (_cache[268] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_poverty']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_poverty'),
                          onClick: _cache[31] || (_cache[31] = $event => (removeSelected('lc_xg_poverty')))
                        }, {
                          default: withCtx(() => [...(_cache[269] || (_cache[269] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_poverty']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_poverty'),
                          onClick: _cache[32] || (_cache[32] = $event => (viewSelected('lc_xg_poverty')))
                        }, {
                          default: withCtx(() => [...(_cache[270] || (_cache[270] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_poverty']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[33] || (_cache[33] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[271] || (_cache[271] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_poverty']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[34] || (_cache[34] = $event => (exportSubList('lc_xg_poverty')))
                        }, {
                          default: withCtx(() => [...(_cache[272] || (_cache[272] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_poverty']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[35] || (_cache[35] = rows => onSubSelectionChange('lc_xg_poverty', rows))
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
                      label: "认定编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_poverty']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_poverty', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_poverty", "certify_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_51, toDisplayString(cellText("lc_xg_poverty", "certify_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学生姓名",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_poverty", "student_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_poverty", "stu_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "认定学年",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_poverty", "academic_year", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "困难等级",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_poverty", "poverty_level", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "认定状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_poverty", "certify_status", "select", row)), 1)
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
                        (modelPerms['lc_xg_poverty']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_poverty', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[273] || (_cache[273] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_poverty']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_poverty', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[274] || (_cache[274] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_poverty']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_poverty', row.id, () => loadSubList('lc_xg_poverty')))
                            }, {
                              default: withCtx(() => [...(_cache[275] || (_cache[275] = [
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
                  [_directive_loading, subState['lc_xg_poverty']?.loading]
                ]),
                ((subState['lc_xg_poverty']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_poverty'].total,
                      "current-page": subState['lc_xg_poverty'].page,
                      "onUpdate:currentPage": _cache[36] || (_cache[36] = $event => ((subState['lc_xg_poverty'].page) = $event)),
                      "page-size": subState['lc_xg_poverty'].pageSize,
                      onCurrentChange: _cache[37] || (_cache[37] = () => loadSubList('lc_xg_poverty'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_poverty']
        ]),
        withDirectives(createElementVNode("div", _hoisted_52, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_53, [
                  createElementVNode("div", _hoisted_54, [
                    createElementVNode("div", _hoisted_55, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_poverty_material'].query['material_name'],
                        "onUpdate:modelValue": _cache[38] || (_cache[38] = $event => ((subState['lc_xg_poverty_material'].query['material_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入材料名称",
                        onKeyup: _cache[39] || (_cache[39] = withKeys($event => (runSubQuery('lc_xg_poverty_material')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_56, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_poverty_material'].query['material_type'],
                        "onUpdate:modelValue": _cache[40] || (_cache[40] = $event => ((subState['lc_xg_poverty_material'].query['material_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择材料类型",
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
                  createElementVNode("div", _hoisted_57, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[41] || (_cache[41] = $event => (runSubQuery('lc_xg_poverty_material')))
                    }, {
                      default: withCtx(() => [...(_cache[276] || (_cache[276] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[42] || (_cache[42] = $event => (resetSubQuery('lc_xg_poverty_material')))
                    }, {
                      default: withCtx(() => [...(_cache[277] || (_cache[277] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[43] || (_cache[43] = $event => (openAdvancedQuery('lc_xg_poverty_material')))
                    }, {
                      default: withCtx(() => [...(_cache[278] || (_cache[278] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_poverty_material']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[44] || (_cache[44] = $event => (openEditor('sub', null, 'lc_xg_poverty_material')))
                        }, {
                          default: withCtx(() => [...(_cache[279] || (_cache[279] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_poverty_material']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_poverty_material'),
                          onClick: _cache[45] || (_cache[45] = $event => (editSelected('lc_xg_poverty_material')))
                        }, {
                          default: withCtx(() => [...(_cache[280] || (_cache[280] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_poverty_material']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_poverty_material'),
                          onClick: _cache[46] || (_cache[46] = $event => (removeSelected('lc_xg_poverty_material')))
                        }, {
                          default: withCtx(() => [...(_cache[281] || (_cache[281] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_poverty_material']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_poverty_material'),
                          onClick: _cache[47] || (_cache[47] = $event => (viewSelected('lc_xg_poverty_material')))
                        }, {
                          default: withCtx(() => [...(_cache[282] || (_cache[282] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_poverty_material']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[48] || (_cache[48] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[283] || (_cache[283] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_poverty_material']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[49] || (_cache[49] = $event => (exportSubList('lc_xg_poverty_material')))
                        }, {
                          default: withCtx(() => [...(_cache[284] || (_cache[284] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_poverty_material']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[50] || (_cache[50] = rows => onSubSelectionChange('lc_xg_poverty_material', rows))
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
                      label: "材料名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_poverty_material']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_poverty_material', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_poverty_material", "material_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_58, toDisplayString(cellText("lc_xg_poverty_material", "material_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "材料类型",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_poverty_material", "material_type", "select", row)), 1)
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
                        (modelPerms['lc_xg_poverty_material']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_poverty_material', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[285] || (_cache[285] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_poverty_material']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_poverty_material', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[286] || (_cache[286] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_poverty_material']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_poverty_material', row.id, () => loadSubList('lc_xg_poverty_material')))
                            }, {
                              default: withCtx(() => [...(_cache[287] || (_cache[287] = [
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
                  [_directive_loading, subState['lc_xg_poverty_material']?.loading]
                ]),
                ((subState['lc_xg_poverty_material']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_poverty_material'].total,
                      "current-page": subState['lc_xg_poverty_material'].page,
                      "onUpdate:currentPage": _cache[51] || (_cache[51] = $event => ((subState['lc_xg_poverty_material'].page) = $event)),
                      "page-size": subState['lc_xg_poverty_material'].pageSize,
                      onCurrentChange: _cache[52] || (_cache[52] = () => loadSubList('lc_xg_poverty_material'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_poverty_material']
        ]),
        withDirectives(createElementVNode("div", _hoisted_59, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_60, [
                  createElementVNode("div", _hoisted_61, [
                    createElementVNode("div", _hoisted_62, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_scholarship'].query['apply_no'],
                        "onUpdate:modelValue": _cache[53] || (_cache[53] = $event => ((subState['lc_xg_scholarship'].query['apply_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入申请编号",
                        onKeyup: _cache[54] || (_cache[54] = withKeys($event => (runSubQuery('lc_xg_scholarship')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_63, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_scholarship'].query['student_name'],
                        "onUpdate:modelValue": _cache[55] || (_cache[55] = $event => ((subState['lc_xg_scholarship'].query['student_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入学生姓名",
                        onKeyup: _cache[56] || (_cache[56] = withKeys($event => (runSubQuery('lc_xg_scholarship')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_64, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_scholarship'].query['stu_no'],
                        "onUpdate:modelValue": _cache[57] || (_cache[57] = $event => ((subState['lc_xg_scholarship'].query['stu_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入学号",
                        onKeyup: _cache[58] || (_cache[58] = withKeys($event => (runSubQuery('lc_xg_scholarship')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_65, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_scholarship'].query['award_name'],
                        "onUpdate:modelValue": _cache[59] || (_cache[59] = $event => ((subState['lc_xg_scholarship'].query['award_name']) = $event)),
                        clearable: "",
                        placeholder: "请选择奖项名称",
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
                  createElementVNode("div", _hoisted_66, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[60] || (_cache[60] = $event => (runSubQuery('lc_xg_scholarship')))
                    }, {
                      default: withCtx(() => [...(_cache[288] || (_cache[288] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[61] || (_cache[61] = $event => (resetSubQuery('lc_xg_scholarship')))
                    }, {
                      default: withCtx(() => [...(_cache[289] || (_cache[289] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[62] || (_cache[62] = $event => (openAdvancedQuery('lc_xg_scholarship')))
                    }, {
                      default: withCtx(() => [...(_cache[290] || (_cache[290] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_scholarship']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[63] || (_cache[63] = $event => (openEditor('sub', null, 'lc_xg_scholarship')))
                        }, {
                          default: withCtx(() => [...(_cache[291] || (_cache[291] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_scholarship']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_scholarship'),
                          onClick: _cache[64] || (_cache[64] = $event => (editSelected('lc_xg_scholarship')))
                        }, {
                          default: withCtx(() => [...(_cache[292] || (_cache[292] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_scholarship']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_scholarship'),
                          onClick: _cache[65] || (_cache[65] = $event => (removeSelected('lc_xg_scholarship')))
                        }, {
                          default: withCtx(() => [...(_cache[293] || (_cache[293] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_scholarship']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_scholarship'),
                          onClick: _cache[66] || (_cache[66] = $event => (viewSelected('lc_xg_scholarship')))
                        }, {
                          default: withCtx(() => [...(_cache[294] || (_cache[294] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_scholarship']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[67] || (_cache[67] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[295] || (_cache[295] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_scholarship']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[68] || (_cache[68] = $event => (exportSubList('lc_xg_scholarship')))
                        }, {
                          default: withCtx(() => [...(_cache[296] || (_cache[296] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_scholarship']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[69] || (_cache[69] = rows => onSubSelectionChange('lc_xg_scholarship', rows))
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
                      label: "申请编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_scholarship']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_scholarship', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_scholarship", "apply_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_67, toDisplayString(cellText("lc_xg_scholarship", "apply_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学生姓名",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_scholarship", "student_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_scholarship", "stu_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "奖项名称",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_scholarship", "award_name", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "奖项等级",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_scholarship", "award_level", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "申请学年",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_scholarship", "academic_year", "input", row)), 1)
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
                        (modelPerms['lc_xg_scholarship']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_scholarship', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[297] || (_cache[297] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_scholarship']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_scholarship', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[298] || (_cache[298] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_scholarship']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_scholarship', row.id, () => loadSubList('lc_xg_scholarship')))
                            }, {
                              default: withCtx(() => [...(_cache[299] || (_cache[299] = [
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
                  [_directive_loading, subState['lc_xg_scholarship']?.loading]
                ]),
                ((subState['lc_xg_scholarship']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_scholarship'].total,
                      "current-page": subState['lc_xg_scholarship'].page,
                      "onUpdate:currentPage": _cache[70] || (_cache[70] = $event => ((subState['lc_xg_scholarship'].page) = $event)),
                      "page-size": subState['lc_xg_scholarship'].pageSize,
                      onCurrentChange: _cache[71] || (_cache[71] = () => loadSubList('lc_xg_scholarship'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_scholarship']
        ]),
        withDirectives(createElementVNode("div", _hoisted_68, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_69, [
                  createElementVNode("div", _hoisted_70, [
                    createElementVNode("div", _hoisted_71, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_scholarship_review'].query['review_round'],
                        "onUpdate:modelValue": _cache[72] || (_cache[72] = $event => ((subState['lc_xg_scholarship_review'].query['review_round']) = $event)),
                        clearable: "",
                        placeholder: "请选择评审轮次",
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
                        modelValue: subState['lc_xg_scholarship_review'].query['review_result'],
                        "onUpdate:modelValue": _cache[73] || (_cache[73] = $event => ((subState['lc_xg_scholarship_review'].query['review_result']) = $event)),
                        clearable: "",
                        placeholder: "请选择评审结果",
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
                      onClick: _cache[74] || (_cache[74] = $event => (runSubQuery('lc_xg_scholarship_review')))
                    }, {
                      default: withCtx(() => [...(_cache[300] || (_cache[300] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[75] || (_cache[75] = $event => (resetSubQuery('lc_xg_scholarship_review')))
                    }, {
                      default: withCtx(() => [...(_cache[301] || (_cache[301] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[76] || (_cache[76] = $event => (openAdvancedQuery('lc_xg_scholarship_review')))
                    }, {
                      default: withCtx(() => [...(_cache[302] || (_cache[302] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_scholarship_review']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[77] || (_cache[77] = $event => (openEditor('sub', null, 'lc_xg_scholarship_review')))
                        }, {
                          default: withCtx(() => [...(_cache[303] || (_cache[303] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_scholarship_review']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_scholarship_review'),
                          onClick: _cache[78] || (_cache[78] = $event => (editSelected('lc_xg_scholarship_review')))
                        }, {
                          default: withCtx(() => [...(_cache[304] || (_cache[304] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_scholarship_review']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_scholarship_review'),
                          onClick: _cache[79] || (_cache[79] = $event => (removeSelected('lc_xg_scholarship_review')))
                        }, {
                          default: withCtx(() => [...(_cache[305] || (_cache[305] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_scholarship_review']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_scholarship_review'),
                          onClick: _cache[80] || (_cache[80] = $event => (viewSelected('lc_xg_scholarship_review')))
                        }, {
                          default: withCtx(() => [...(_cache[306] || (_cache[306] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_scholarship_review']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[81] || (_cache[81] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[307] || (_cache[307] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_scholarship_review']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[82] || (_cache[82] = $event => (exportSubList('lc_xg_scholarship_review')))
                        }, {
                          default: withCtx(() => [...(_cache[308] || (_cache[308] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_scholarship_review']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[83] || (_cache[83] = rows => onSubSelectionChange('lc_xg_scholarship_review', rows))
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
                      label: "评审轮次",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_scholarship_review']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_scholarship_review', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_scholarship_review", "review_round", "select", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_74, toDisplayString(cellText("lc_xg_scholarship_review", "review_round", "select", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "评审结果",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_scholarship_review", "review_result", "select", row)), 1)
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
                        (modelPerms['lc_xg_scholarship_review']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_scholarship_review', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[309] || (_cache[309] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_scholarship_review']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_scholarship_review', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[310] || (_cache[310] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_scholarship_review']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_scholarship_review', row.id, () => loadSubList('lc_xg_scholarship_review')))
                            }, {
                              default: withCtx(() => [...(_cache[311] || (_cache[311] = [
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
                  [_directive_loading, subState['lc_xg_scholarship_review']?.loading]
                ]),
                ((subState['lc_xg_scholarship_review']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_scholarship_review'].total,
                      "current-page": subState['lc_xg_scholarship_review'].page,
                      "onUpdate:currentPage": _cache[84] || (_cache[84] = $event => ((subState['lc_xg_scholarship_review'].page) = $event)),
                      "page-size": subState['lc_xg_scholarship_review'].pageSize,
                      onCurrentChange: _cache[85] || (_cache[85] = () => loadSubList('lc_xg_scholarship_review'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_scholarship_review']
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
                        modelValue: subState['lc_xg_loan'].query['loan_no'],
                        "onUpdate:modelValue": _cache[86] || (_cache[86] = $event => ((subState['lc_xg_loan'].query['loan_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入贷款编号",
                        onKeyup: _cache[87] || (_cache[87] = withKeys($event => (runSubQuery('lc_xg_loan')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_79, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_loan'].query['student_name'],
                        "onUpdate:modelValue": _cache[88] || (_cache[88] = $event => ((subState['lc_xg_loan'].query['student_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入学生姓名",
                        onKeyup: _cache[89] || (_cache[89] = withKeys($event => (runSubQuery('lc_xg_loan')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_80, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_loan'].query['stu_no'],
                        "onUpdate:modelValue": _cache[90] || (_cache[90] = $event => ((subState['lc_xg_loan'].query['stu_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入学号",
                        onKeyup: _cache[91] || (_cache[91] = withKeys($event => (runSubQuery('lc_xg_loan')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_81, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_loan'].query['loan_type'],
                        "onUpdate:modelValue": _cache[92] || (_cache[92] = $event => ((subState['lc_xg_loan'].query['loan_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择贷款类型",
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
                  createElementVNode("div", _hoisted_82, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[93] || (_cache[93] = $event => (runSubQuery('lc_xg_loan')))
                    }, {
                      default: withCtx(() => [...(_cache[312] || (_cache[312] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[94] || (_cache[94] = $event => (resetSubQuery('lc_xg_loan')))
                    }, {
                      default: withCtx(() => [...(_cache[313] || (_cache[313] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[95] || (_cache[95] = $event => (openAdvancedQuery('lc_xg_loan')))
                    }, {
                      default: withCtx(() => [...(_cache[314] || (_cache[314] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_loan']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[96] || (_cache[96] = $event => (openEditor('sub', null, 'lc_xg_loan')))
                        }, {
                          default: withCtx(() => [...(_cache[315] || (_cache[315] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_loan']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_loan'),
                          onClick: _cache[97] || (_cache[97] = $event => (editSelected('lc_xg_loan')))
                        }, {
                          default: withCtx(() => [...(_cache[316] || (_cache[316] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_loan']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_loan'),
                          onClick: _cache[98] || (_cache[98] = $event => (removeSelected('lc_xg_loan')))
                        }, {
                          default: withCtx(() => [...(_cache[317] || (_cache[317] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_loan']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_loan'),
                          onClick: _cache[99] || (_cache[99] = $event => (viewSelected('lc_xg_loan')))
                        }, {
                          default: withCtx(() => [...(_cache[318] || (_cache[318] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_loan']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[100] || (_cache[100] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[319] || (_cache[319] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_loan']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[101] || (_cache[101] = $event => (exportSubList('lc_xg_loan')))
                        }, {
                          default: withCtx(() => [...(_cache[320] || (_cache[320] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_loan']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[102] || (_cache[102] = rows => onSubSelectionChange('lc_xg_loan', rows))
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
                      label: "贷款编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_loan']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_loan', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_loan", "loan_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_83, toDisplayString(cellText("lc_xg_loan", "loan_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学生姓名",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_loan", "student_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_loan", "stu_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "贷款类型",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_loan", "loan_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "贷款金额",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_loan", "loan_amount", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "贷款学年",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_loan", "academic_year", "input", row)), 1)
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
                        (modelPerms['lc_xg_loan']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_loan', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[321] || (_cache[321] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_loan']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_loan', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[322] || (_cache[322] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_loan']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_loan', row.id, () => loadSubList('lc_xg_loan')))
                            }, {
                              default: withCtx(() => [...(_cache[323] || (_cache[323] = [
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
                  [_directive_loading, subState['lc_xg_loan']?.loading]
                ]),
                ((subState['lc_xg_loan']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_loan'].total,
                      "current-page": subState['lc_xg_loan'].page,
                      "onUpdate:currentPage": _cache[103] || (_cache[103] = $event => ((subState['lc_xg_loan'].page) = $event)),
                      "page-size": subState['lc_xg_loan'].pageSize,
                      onCurrentChange: _cache[104] || (_cache[104] = () => loadSubList('lc_xg_loan'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_loan']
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
                        modelValue: subState['lc_xg_job'].query['job_no'],
                        "onUpdate:modelValue": _cache[105] || (_cache[105] = $event => ((subState['lc_xg_job'].query['job_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入岗位编号",
                        onKeyup: _cache[106] || (_cache[106] = withKeys($event => (runSubQuery('lc_xg_job')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_88, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_job'].query['job_name'],
                        "onUpdate:modelValue": _cache[107] || (_cache[107] = $event => ((subState['lc_xg_job'].query['job_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入岗位名称",
                        onKeyup: _cache[108] || (_cache[108] = withKeys($event => (runSubQuery('lc_xg_job')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_89, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_job'].query['job_type'],
                        "onUpdate:modelValue": _cache[109] || (_cache[109] = $event => ((subState['lc_xg_job'].query['job_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择岗位类型",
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
                    createElementVNode("div", _hoisted_90, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_job'].query['job_status'],
                        "onUpdate:modelValue": _cache[110] || (_cache[110] = $event => ((subState['lc_xg_job'].query['job_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择岗位状态",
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
                  createElementVNode("div", _hoisted_91, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[111] || (_cache[111] = $event => (runSubQuery('lc_xg_job')))
                    }, {
                      default: withCtx(() => [...(_cache[324] || (_cache[324] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[112] || (_cache[112] = $event => (resetSubQuery('lc_xg_job')))
                    }, {
                      default: withCtx(() => [...(_cache[325] || (_cache[325] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[113] || (_cache[113] = $event => (openAdvancedQuery('lc_xg_job')))
                    }, {
                      default: withCtx(() => [...(_cache[326] || (_cache[326] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_job']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[114] || (_cache[114] = $event => (openEditor('sub', null, 'lc_xg_job')))
                        }, {
                          default: withCtx(() => [...(_cache[327] || (_cache[327] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_job']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_job'),
                          onClick: _cache[115] || (_cache[115] = $event => (editSelected('lc_xg_job')))
                        }, {
                          default: withCtx(() => [...(_cache[328] || (_cache[328] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_job']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_job'),
                          onClick: _cache[116] || (_cache[116] = $event => (removeSelected('lc_xg_job')))
                        }, {
                          default: withCtx(() => [...(_cache[329] || (_cache[329] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_job']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_job'),
                          onClick: _cache[117] || (_cache[117] = $event => (viewSelected('lc_xg_job')))
                        }, {
                          default: withCtx(() => [...(_cache[330] || (_cache[330] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_job']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[118] || (_cache[118] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[331] || (_cache[331] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_job']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[119] || (_cache[119] = $event => (exportSubList('lc_xg_job')))
                        }, {
                          default: withCtx(() => [...(_cache[332] || (_cache[332] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_job']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[120] || (_cache[120] = rows => onSubSelectionChange('lc_xg_job', rows))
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
                      label: "岗位编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_job']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_job', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_job", "job_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_92, toDisplayString(cellText("lc_xg_job", "job_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "岗位名称",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_job", "job_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "岗位类型",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_job", "job_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "岗位状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_job", "job_status", "select", row)), 1)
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
                        (modelPerms['lc_xg_job']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_job', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[333] || (_cache[333] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_job']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_job', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[334] || (_cache[334] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_job']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_job', row.id, () => loadSubList('lc_xg_job')))
                            }, {
                              default: withCtx(() => [...(_cache[335] || (_cache[335] = [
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
                  [_directive_loading, subState['lc_xg_job']?.loading]
                ]),
                ((subState['lc_xg_job']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_job'].total,
                      "current-page": subState['lc_xg_job'].page,
                      "onUpdate:currentPage": _cache[121] || (_cache[121] = $event => ((subState['lc_xg_job'].page) = $event)),
                      "page-size": subState['lc_xg_job'].pageSize,
                      onCurrentChange: _cache[122] || (_cache[122] = () => loadSubList('lc_xg_job'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_job']
        ]),
        withDirectives(createElementVNode("div", _hoisted_93, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_94, [
                  createElementVNode("div", _hoisted_95, [
                    createElementVNode("div", _hoisted_96, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_job_apply'].query['student_name'],
                        "onUpdate:modelValue": _cache[123] || (_cache[123] = $event => ((subState['lc_xg_job_apply'].query['student_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入学生姓名",
                        onKeyup: _cache[124] || (_cache[124] = withKeys($event => (runSubQuery('lc_xg_job_apply')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_97, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_job_apply'].query['stu_no'],
                        "onUpdate:modelValue": _cache[125] || (_cache[125] = $event => ((subState['lc_xg_job_apply'].query['stu_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入学号",
                        onKeyup: _cache[126] || (_cache[126] = withKeys($event => (runSubQuery('lc_xg_job_apply')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_98, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_job_apply'].query['hire_result'],
                        "onUpdate:modelValue": _cache[127] || (_cache[127] = $event => ((subState['lc_xg_job_apply'].query['hire_result']) = $event)),
                        clearable: "",
                        placeholder: "请选择录用结果",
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
                  createElementVNode("div", _hoisted_99, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[128] || (_cache[128] = $event => (runSubQuery('lc_xg_job_apply')))
                    }, {
                      default: withCtx(() => [...(_cache[336] || (_cache[336] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[129] || (_cache[129] = $event => (resetSubQuery('lc_xg_job_apply')))
                    }, {
                      default: withCtx(() => [...(_cache[337] || (_cache[337] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[130] || (_cache[130] = $event => (openAdvancedQuery('lc_xg_job_apply')))
                    }, {
                      default: withCtx(() => [...(_cache[338] || (_cache[338] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_job_apply']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[131] || (_cache[131] = $event => (openEditor('sub', null, 'lc_xg_job_apply')))
                        }, {
                          default: withCtx(() => [...(_cache[339] || (_cache[339] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_job_apply']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_job_apply'),
                          onClick: _cache[132] || (_cache[132] = $event => (editSelected('lc_xg_job_apply')))
                        }, {
                          default: withCtx(() => [...(_cache[340] || (_cache[340] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_job_apply']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_job_apply'),
                          onClick: _cache[133] || (_cache[133] = $event => (removeSelected('lc_xg_job_apply')))
                        }, {
                          default: withCtx(() => [...(_cache[341] || (_cache[341] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_job_apply']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_job_apply'),
                          onClick: _cache[134] || (_cache[134] = $event => (viewSelected('lc_xg_job_apply')))
                        }, {
                          default: withCtx(() => [...(_cache[342] || (_cache[342] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_job_apply']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[135] || (_cache[135] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[343] || (_cache[343] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_job_apply']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[136] || (_cache[136] = $event => (exportSubList('lc_xg_job_apply')))
                        }, {
                          default: withCtx(() => [...(_cache[344] || (_cache[344] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_job_apply']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[137] || (_cache[137] = rows => onSubSelectionChange('lc_xg_job_apply', rows))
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
                      label: "学生姓名",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_job_apply']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_job_apply', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_job_apply", "student_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_100, toDisplayString(cellText("lc_xg_job_apply", "student_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_job_apply", "stu_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "录用结果",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_job_apply", "hire_result", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "月度考核",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_job_apply", "month_review", "select", row)), 1)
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
                        (modelPerms['lc_xg_job_apply']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_job_apply', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[345] || (_cache[345] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_job_apply']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_job_apply', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[346] || (_cache[346] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_job_apply']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_job_apply', row.id, () => loadSubList('lc_xg_job_apply')))
                            }, {
                              default: withCtx(() => [...(_cache[347] || (_cache[347] = [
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
                  [_directive_loading, subState['lc_xg_job_apply']?.loading]
                ]),
                ((subState['lc_xg_job_apply']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_job_apply'].total,
                      "current-page": subState['lc_xg_job_apply'].page,
                      "onUpdate:currentPage": _cache[138] || (_cache[138] = $event => ((subState['lc_xg_job_apply'].page) = $event)),
                      "page-size": subState['lc_xg_job_apply'].pageSize,
                      onCurrentChange: _cache[139] || (_cache[139] = () => loadSubList('lc_xg_job_apply'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_job_apply']
        ]),
        withDirectives(createElementVNode("div", _hoisted_101, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_102, [
                  createElementVNode("div", _hoisted_103, [
                    createElementVNode("div", _hoisted_104, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_subsidy'].query['subsidy_no'],
                        "onUpdate:modelValue": _cache[140] || (_cache[140] = $event => ((subState['lc_xg_subsidy'].query['subsidy_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入补助编号",
                        onKeyup: _cache[141] || (_cache[141] = withKeys($event => (runSubQuery('lc_xg_subsidy')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_105, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_subsidy'].query['student_name'],
                        "onUpdate:modelValue": _cache[142] || (_cache[142] = $event => ((subState['lc_xg_subsidy'].query['student_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入学生姓名",
                        onKeyup: _cache[143] || (_cache[143] = withKeys($event => (runSubQuery('lc_xg_subsidy')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_106, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_subsidy'].query['stu_no'],
                        "onUpdate:modelValue": _cache[144] || (_cache[144] = $event => ((subState['lc_xg_subsidy'].query['stu_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入学号",
                        onKeyup: _cache[145] || (_cache[145] = withKeys($event => (runSubQuery('lc_xg_subsidy')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_107, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_xg_subsidy'].query['subsidy_reason'],
                        "onUpdate:modelValue": _cache[146] || (_cache[146] = $event => ((subState['lc_xg_subsidy'].query['subsidy_reason']) = $event)),
                        clearable: "",
                        placeholder: "请选择补助事由",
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
                  createElementVNode("div", _hoisted_108, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[147] || (_cache[147] = $event => (runSubQuery('lc_xg_subsidy')))
                    }, {
                      default: withCtx(() => [...(_cache[348] || (_cache[348] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[148] || (_cache[148] = $event => (resetSubQuery('lc_xg_subsidy')))
                    }, {
                      default: withCtx(() => [...(_cache[349] || (_cache[349] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[149] || (_cache[149] = $event => (openAdvancedQuery('lc_xg_subsidy')))
                    }, {
                      default: withCtx(() => [...(_cache[350] || (_cache[350] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_subsidy']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[150] || (_cache[150] = $event => (openEditor('sub', null, 'lc_xg_subsidy')))
                        }, {
                          default: withCtx(() => [...(_cache[351] || (_cache[351] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_subsidy']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_subsidy'),
                          onClick: _cache[151] || (_cache[151] = $event => (editSelected('lc_xg_subsidy')))
                        }, {
                          default: withCtx(() => [...(_cache[352] || (_cache[352] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_subsidy']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_subsidy'),
                          onClick: _cache[152] || (_cache[152] = $event => (removeSelected('lc_xg_subsidy')))
                        }, {
                          default: withCtx(() => [...(_cache[353] || (_cache[353] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_subsidy']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_subsidy'),
                          onClick: _cache[153] || (_cache[153] = $event => (viewSelected('lc_xg_subsidy')))
                        }, {
                          default: withCtx(() => [...(_cache[354] || (_cache[354] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_subsidy']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[154] || (_cache[154] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[355] || (_cache[355] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_subsidy']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[155] || (_cache[155] = $event => (exportSubList('lc_xg_subsidy')))
                        }, {
                          default: withCtx(() => [...(_cache[356] || (_cache[356] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_subsidy']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[156] || (_cache[156] = rows => onSubSelectionChange('lc_xg_subsidy', rows))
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
                      label: "补助编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_subsidy']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_subsidy', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_subsidy", "subsidy_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_109, toDisplayString(cellText("lc_xg_subsidy", "subsidy_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学生姓名",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_subsidy", "student_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_subsidy", "stu_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "补助事由",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_subsidy", "subsidy_reason", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "补助金额",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_subsidy", "subsidy_amount", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "申请日期",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_subsidy", "apply_date", "date", row)), 1)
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
                        (modelPerms['lc_xg_subsidy']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_subsidy', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[357] || (_cache[357] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_subsidy']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_subsidy', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[358] || (_cache[358] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_subsidy']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_subsidy', row.id, () => loadSubList('lc_xg_subsidy')))
                            }, {
                              default: withCtx(() => [...(_cache[359] || (_cache[359] = [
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
                  [_directive_loading, subState['lc_xg_subsidy']?.loading]
                ]),
                ((subState['lc_xg_subsidy']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_subsidy'].total,
                      "current-page": subState['lc_xg_subsidy'].page,
                      "onUpdate:currentPage": _cache[157] || (_cache[157] = $event => ((subState['lc_xg_subsidy'].page) = $event)),
                      "page-size": subState['lc_xg_subsidy'].pageSize,
                      onCurrentChange: _cache[158] || (_cache[158] = () => loadSubList('lc_xg_subsidy'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_subsidy']
        ]),
        withDirectives(createElementVNode("div", _hoisted_110, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_111, [
                  createElementVNode("div", _hoisted_112, [
                    createElementVNode("div", _hoisted_113, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_waiver'].query['waiver_no'],
                        "onUpdate:modelValue": _cache[159] || (_cache[159] = $event => ((subState['lc_xg_waiver'].query['waiver_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入减免编号",
                        onKeyup: _cache[160] || (_cache[160] = withKeys($event => (runSubQuery('lc_xg_waiver')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_114, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_waiver'].query['student_name'],
                        "onUpdate:modelValue": _cache[161] || (_cache[161] = $event => ((subState['lc_xg_waiver'].query['student_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入学生姓名",
                        onKeyup: _cache[162] || (_cache[162] = withKeys($event => (runSubQuery('lc_xg_waiver')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_115, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_waiver'].query['stu_no'],
                        "onUpdate:modelValue": _cache[163] || (_cache[163] = $event => ((subState['lc_xg_waiver'].query['stu_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入学号",
                        onKeyup: _cache[164] || (_cache[164] = withKeys($event => (runSubQuery('lc_xg_waiver')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_116, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_xg_waiver'].query['academic_year'],
                        "onUpdate:modelValue": _cache[165] || (_cache[165] = $event => ((subState['lc_xg_waiver'].query['academic_year']) = $event)),
                        clearable: "",
                        placeholder: "请输入减免学年",
                        onKeyup: _cache[166] || (_cache[166] = withKeys($event => (runSubQuery('lc_xg_waiver')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_117, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[167] || (_cache[167] = $event => (runSubQuery('lc_xg_waiver')))
                    }, {
                      default: withCtx(() => [...(_cache[360] || (_cache[360] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[168] || (_cache[168] = $event => (resetSubQuery('lc_xg_waiver')))
                    }, {
                      default: withCtx(() => [...(_cache[361] || (_cache[361] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[169] || (_cache[169] = $event => (openAdvancedQuery('lc_xg_waiver')))
                    }, {
                      default: withCtx(() => [...(_cache[362] || (_cache[362] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_xg_waiver']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[170] || (_cache[170] = $event => (openEditor('sub', null, 'lc_xg_waiver')))
                        }, {
                          default: withCtx(() => [...(_cache[363] || (_cache[363] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_waiver']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_xg_waiver'),
                          onClick: _cache[171] || (_cache[171] = $event => (editSelected('lc_xg_waiver')))
                        }, {
                          default: withCtx(() => [...(_cache[364] || (_cache[364] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_waiver']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_xg_waiver'),
                          onClick: _cache[172] || (_cache[172] = $event => (removeSelected('lc_xg_waiver')))
                        }, {
                          default: withCtx(() => [...(_cache[365] || (_cache[365] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_waiver']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_xg_waiver'),
                          onClick: _cache[173] || (_cache[173] = $event => (viewSelected('lc_xg_waiver')))
                        }, {
                          default: withCtx(() => [...(_cache[366] || (_cache[366] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_waiver']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[174] || (_cache[174] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[367] || (_cache[367] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_xg_waiver']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[175] || (_cache[175] = $event => (exportSubList('lc_xg_waiver')))
                        }, {
                          default: withCtx(() => [...(_cache[368] || (_cache[368] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_xg_waiver']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[176] || (_cache[176] = rows => onSubSelectionChange('lc_xg_waiver', rows))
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
                      label: "减免编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_xg_waiver']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_xg_waiver', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_xg_waiver", "waiver_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_118, toDisplayString(cellText("lc_xg_waiver", "waiver_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学生姓名",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_waiver", "student_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_waiver", "stu_no", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "减免学年",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_waiver", "academic_year", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "减免类型",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_waiver", "waiver_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "审批状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_xg_waiver", "approve_status", "select", row)), 1)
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
                        (modelPerms['lc_xg_waiver']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_waiver', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[369] || (_cache[369] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_waiver']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_xg_waiver', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[370] || (_cache[370] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_xg_waiver']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_xg_waiver', row.id, () => loadSubList('lc_xg_waiver')))
                            }, {
                              default: withCtx(() => [...(_cache[371] || (_cache[371] = [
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
                  [_directive_loading, subState['lc_xg_waiver']?.loading]
                ]),
                ((subState['lc_xg_waiver']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_xg_waiver'].total,
                      "current-page": subState['lc_xg_waiver'].page,
                      "onUpdate:currentPage": _cache[177] || (_cache[177] = $event => ((subState['lc_xg_waiver'].page) = $event)),
                      "page-size": subState['lc_xg_waiver'].pageSize,
                      onCurrentChange: _cache[178] || (_cache[178] = () => loadSubList('lc_xg_waiver'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_xg_waiver']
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
      "onUpdate:modelValue": _cache[240] || (_cache[240] = $event => ((advancedVisible).value = $event)),
      title: "高级查询",
      direction: "rtl",
      size: "420px",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (advancedTable.value === 'lc_xg_poverty')
          ? (openBlock(), createElementBlock("div", _hoisted_119, [
              createElementVNode("div", _hoisted_120, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_poverty'].query['certify_no'],
                  "onUpdate:modelValue": _cache[179] || (_cache[179] = $event => ((subState['lc_xg_poverty'].query['certify_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入认定编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_121, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_poverty'].query['student_name'],
                  "onUpdate:modelValue": _cache[180] || (_cache[180] = $event => ((subState['lc_xg_poverty'].query['student_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入学生姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_122, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_poverty'].query['stu_no'],
                  "onUpdate:modelValue": _cache[181] || (_cache[181] = $event => ((subState['lc_xg_poverty'].query['stu_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入学号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_123, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_poverty'].query['academic_year'],
                  "onUpdate:modelValue": _cache[182] || (_cache[182] = $event => ((subState['lc_xg_poverty'].query['academic_year']) = $event)),
                  clearable: "",
                  placeholder: "请输入认定学年"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_124, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_poverty'].query['poverty_level'],
                  "onUpdate:modelValue": _cache[183] || (_cache[183] = $event => ((subState['lc_xg_poverty'].query['poverty_level']) = $event)),
                  clearable: "",
                  placeholder: "请选择困难等级",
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
              createElementVNode("div", _hoisted_125, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_poverty'].query['certify_status'],
                  "onUpdate:modelValue": _cache[184] || (_cache[184] = $event => ((subState['lc_xg_poverty'].query['certify_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择认定状态",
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
                  onClick: _cache[185] || (_cache[185] = $event => {runSubQuery('lc_xg_poverty'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[372] || (_cache[372] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[186] || (_cache[186] = $event => (resetSubQuery('lc_xg_poverty')))
                }, {
                  default: withCtx(() => [...(_cache[373] || (_cache[373] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_poverty_material')
          ? (openBlock(), createElementBlock("div", _hoisted_127, [
              createElementVNode("div", _hoisted_128, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_poverty_material'].query['material_name'],
                  "onUpdate:modelValue": _cache[187] || (_cache[187] = $event => ((subState['lc_xg_poverty_material'].query['material_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入材料名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_129, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_poverty_material'].query['material_type'],
                  "onUpdate:modelValue": _cache[188] || (_cache[188] = $event => ((subState['lc_xg_poverty_material'].query['material_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择材料类型",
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
              createElementVNode("div", _hoisted_130, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[189] || (_cache[189] = $event => {runSubQuery('lc_xg_poverty_material'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[374] || (_cache[374] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[190] || (_cache[190] = $event => (resetSubQuery('lc_xg_poverty_material')))
                }, {
                  default: withCtx(() => [...(_cache[375] || (_cache[375] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_scholarship')
          ? (openBlock(), createElementBlock("div", _hoisted_131, [
              createElementVNode("div", _hoisted_132, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_scholarship'].query['apply_no'],
                  "onUpdate:modelValue": _cache[191] || (_cache[191] = $event => ((subState['lc_xg_scholarship'].query['apply_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入申请编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_133, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_scholarship'].query['student_name'],
                  "onUpdate:modelValue": _cache[192] || (_cache[192] = $event => ((subState['lc_xg_scholarship'].query['student_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入学生姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_134, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_scholarship'].query['stu_no'],
                  "onUpdate:modelValue": _cache[193] || (_cache[193] = $event => ((subState['lc_xg_scholarship'].query['stu_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入学号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_135, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_scholarship'].query['award_name'],
                  "onUpdate:modelValue": _cache[194] || (_cache[194] = $event => ((subState['lc_xg_scholarship'].query['award_name']) = $event)),
                  clearable: "",
                  placeholder: "请选择奖项名称",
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
              createElementVNode("div", _hoisted_136, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_scholarship'].query['award_level'],
                  "onUpdate:modelValue": _cache[195] || (_cache[195] = $event => ((subState['lc_xg_scholarship'].query['award_level']) = $event)),
                  clearable: "",
                  placeholder: "请选择奖项等级",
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
              createElementVNode("div", _hoisted_137, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_scholarship'].query['academic_year'],
                  "onUpdate:modelValue": _cache[196] || (_cache[196] = $event => ((subState['lc_xg_scholarship'].query['academic_year']) = $event)),
                  clearable: "",
                  placeholder: "请输入申请学年"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_138, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_scholarship'].query['apply_status'],
                  "onUpdate:modelValue": _cache[197] || (_cache[197] = $event => ((subState['lc_xg_scholarship'].query['apply_status']) = $event)),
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
              createElementVNode("div", _hoisted_139, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_scholarship'].query['public_status'],
                  "onUpdate:modelValue": _cache[198] || (_cache[198] = $event => ((subState['lc_xg_scholarship'].query['public_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择公示状态",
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
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[199] || (_cache[199] = $event => {runSubQuery('lc_xg_scholarship'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[376] || (_cache[376] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[200] || (_cache[200] = $event => (resetSubQuery('lc_xg_scholarship')))
                }, {
                  default: withCtx(() => [...(_cache[377] || (_cache[377] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_scholarship_review')
          ? (openBlock(), createElementBlock("div", _hoisted_141, [
              createElementVNode("div", _hoisted_142, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_scholarship_review'].query['review_round'],
                  "onUpdate:modelValue": _cache[201] || (_cache[201] = $event => ((subState['lc_xg_scholarship_review'].query['review_round']) = $event)),
                  clearable: "",
                  placeholder: "请选择评审轮次",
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
              createElementVNode("div", _hoisted_143, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_scholarship_review'].query['review_result'],
                  "onUpdate:modelValue": _cache[202] || (_cache[202] = $event => ((subState['lc_xg_scholarship_review'].query['review_result']) = $event)),
                  clearable: "",
                  placeholder: "请选择评审结果",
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
              createElementVNode("div", _hoisted_144, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[203] || (_cache[203] = $event => {runSubQuery('lc_xg_scholarship_review'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[378] || (_cache[378] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[204] || (_cache[204] = $event => (resetSubQuery('lc_xg_scholarship_review')))
                }, {
                  default: withCtx(() => [...(_cache[379] || (_cache[379] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_loan')
          ? (openBlock(), createElementBlock("div", _hoisted_145, [
              createElementVNode("div", _hoisted_146, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_loan'].query['loan_no'],
                  "onUpdate:modelValue": _cache[205] || (_cache[205] = $event => ((subState['lc_xg_loan'].query['loan_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入贷款编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_147, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_loan'].query['student_name'],
                  "onUpdate:modelValue": _cache[206] || (_cache[206] = $event => ((subState['lc_xg_loan'].query['student_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入学生姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_148, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_loan'].query['stu_no'],
                  "onUpdate:modelValue": _cache[207] || (_cache[207] = $event => ((subState['lc_xg_loan'].query['stu_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入学号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_149, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_loan'].query['loan_type'],
                  "onUpdate:modelValue": _cache[208] || (_cache[208] = $event => ((subState['lc_xg_loan'].query['loan_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择贷款类型",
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
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_loan'].query['academic_year'],
                  "onUpdate:modelValue": _cache[209] || (_cache[209] = $event => ((subState['lc_xg_loan'].query['academic_year']) = $event)),
                  clearable: "",
                  placeholder: "请输入贷款学年"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_151, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_loan'].query['repay_status'],
                  "onUpdate:modelValue": _cache[210] || (_cache[210] = $event => ((subState['lc_xg_loan'].query['repay_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择还款状态",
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
              createElementVNode("div", _hoisted_152, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[211] || (_cache[211] = $event => {runSubQuery('lc_xg_loan'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[380] || (_cache[380] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[212] || (_cache[212] = $event => (resetSubQuery('lc_xg_loan')))
                }, {
                  default: withCtx(() => [...(_cache[381] || (_cache[381] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_job')
          ? (openBlock(), createElementBlock("div", _hoisted_153, [
              createElementVNode("div", _hoisted_154, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_job'].query['job_no'],
                  "onUpdate:modelValue": _cache[213] || (_cache[213] = $event => ((subState['lc_xg_job'].query['job_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入岗位编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_155, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_job'].query['job_name'],
                  "onUpdate:modelValue": _cache[214] || (_cache[214] = $event => ((subState['lc_xg_job'].query['job_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入岗位名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_156, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_job'].query['job_type'],
                  "onUpdate:modelValue": _cache[215] || (_cache[215] = $event => ((subState['lc_xg_job'].query['job_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择岗位类型",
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
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_job'].query['job_status'],
                  "onUpdate:modelValue": _cache[216] || (_cache[216] = $event => ((subState['lc_xg_job'].query['job_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择岗位状态",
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
              createElementVNode("div", _hoisted_158, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[217] || (_cache[217] = $event => {runSubQuery('lc_xg_job'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[382] || (_cache[382] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[218] || (_cache[218] = $event => (resetSubQuery('lc_xg_job')))
                }, {
                  default: withCtx(() => [...(_cache[383] || (_cache[383] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_job_apply')
          ? (openBlock(), createElementBlock("div", _hoisted_159, [
              createElementVNode("div", _hoisted_160, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_job_apply'].query['student_name'],
                  "onUpdate:modelValue": _cache[219] || (_cache[219] = $event => ((subState['lc_xg_job_apply'].query['student_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入学生姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_161, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_job_apply'].query['stu_no'],
                  "onUpdate:modelValue": _cache[220] || (_cache[220] = $event => ((subState['lc_xg_job_apply'].query['stu_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入学号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_162, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_job_apply'].query['hire_result'],
                  "onUpdate:modelValue": _cache[221] || (_cache[221] = $event => ((subState['lc_xg_job_apply'].query['hire_result']) = $event)),
                  clearable: "",
                  placeholder: "请选择录用结果",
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
              createElementVNode("div", _hoisted_163, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[222] || (_cache[222] = $event => {runSubQuery('lc_xg_job_apply'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[384] || (_cache[384] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[223] || (_cache[223] = $event => (resetSubQuery('lc_xg_job_apply')))
                }, {
                  default: withCtx(() => [...(_cache[385] || (_cache[385] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_subsidy')
          ? (openBlock(), createElementBlock("div", _hoisted_164, [
              createElementVNode("div", _hoisted_165, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_subsidy'].query['subsidy_no'],
                  "onUpdate:modelValue": _cache[224] || (_cache[224] = $event => ((subState['lc_xg_subsidy'].query['subsidy_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入补助编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_166, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_subsidy'].query['student_name'],
                  "onUpdate:modelValue": _cache[225] || (_cache[225] = $event => ((subState['lc_xg_subsidy'].query['student_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入学生姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_167, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_subsidy'].query['stu_no'],
                  "onUpdate:modelValue": _cache[226] || (_cache[226] = $event => ((subState['lc_xg_subsidy'].query['stu_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入学号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_168, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_subsidy'].query['subsidy_reason'],
                  "onUpdate:modelValue": _cache[227] || (_cache[227] = $event => ((subState['lc_xg_subsidy'].query['subsidy_reason']) = $event)),
                  clearable: "",
                  placeholder: "请选择补助事由",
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
              createElementVNode("div", _hoisted_169, [
                createVNode(_component_el_date_picker, {
                  modelValue: subState['lc_xg_subsidy'].query['apply_date'],
                  "onUpdate:modelValue": _cache[228] || (_cache[228] = $event => ((subState['lc_xg_subsidy'].query['apply_date']) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  clearable: "",
                  placeholder: "请选择申请日期",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_170, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_subsidy'].query['approve_status'],
                  "onUpdate:modelValue": _cache[229] || (_cache[229] = $event => ((subState['lc_xg_subsidy'].query['approve_status']) = $event)),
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
              createElementVNode("div", _hoisted_171, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[230] || (_cache[230] = $event => {runSubQuery('lc_xg_subsidy'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[386] || (_cache[386] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[231] || (_cache[231] = $event => (resetSubQuery('lc_xg_subsidy')))
                }, {
                  default: withCtx(() => [...(_cache[387] || (_cache[387] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_xg_waiver')
          ? (openBlock(), createElementBlock("div", _hoisted_172, [
              createElementVNode("div", _hoisted_173, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_waiver'].query['waiver_no'],
                  "onUpdate:modelValue": _cache[232] || (_cache[232] = $event => ((subState['lc_xg_waiver'].query['waiver_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入减免编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_174, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_waiver'].query['student_name'],
                  "onUpdate:modelValue": _cache[233] || (_cache[233] = $event => ((subState['lc_xg_waiver'].query['student_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入学生姓名"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_175, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_waiver'].query['stu_no'],
                  "onUpdate:modelValue": _cache[234] || (_cache[234] = $event => ((subState['lc_xg_waiver'].query['stu_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入学号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_176, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_xg_waiver'].query['academic_year'],
                  "onUpdate:modelValue": _cache[235] || (_cache[235] = $event => ((subState['lc_xg_waiver'].query['academic_year']) = $event)),
                  clearable: "",
                  placeholder: "请输入减免学年"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_177, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_waiver'].query['waiver_type'],
                  "onUpdate:modelValue": _cache[236] || (_cache[236] = $event => ((subState['lc_xg_waiver'].query['waiver_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择减免类型",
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
              createElementVNode("div", _hoisted_178, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_xg_waiver'].query['approve_status'],
                  "onUpdate:modelValue": _cache[237] || (_cache[237] = $event => ((subState['lc_xg_waiver'].query['approve_status']) = $event)),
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
              createElementVNode("div", _hoisted_179, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[238] || (_cache[238] = $event => {runSubQuery('lc_xg_waiver'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[388] || (_cache[388] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[239] || (_cache[239] = $event => (resetSubQuery('lc_xg_waiver')))
                }, {
                  default: withCtx(() => [...(_cache[389] || (_cache[389] = [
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
      "onUpdate:modelValue": _cache[241] || (_cache[241] = $event => ((formOpen).value = $event)),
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-79c2ad87"]]);

export { Page, Page as default };
