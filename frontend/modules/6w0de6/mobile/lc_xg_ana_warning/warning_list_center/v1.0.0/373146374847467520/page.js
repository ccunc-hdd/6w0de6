const { ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, normalizeStyle, createElementVNode, toDisplayString, withDirectives, vModelText, Fragment, renderList, normalizeClass, createTextVNode, vShow, createCommentVNode, createVNode, withCtx, createBlock  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "xgm-head" };
const _hoisted_2 = { class: "xgm-crumb" };
const _hoisted_3 = { class: "xgm-title" };
const _hoisted_4 = { class: "xgm-desc" };
const _hoisted_5 = { class: "xgm-head-actions" };
const _hoisted_6 = { class: "xgm-search" };
const _hoisted_7 = { class: "xgm-tabs" };
const _hoisted_8 = ["onClick"];
const _hoisted_9 = { class: "xgm-kpis" };
const _hoisted_10 = { class: "label" };
const _hoisted_11 = { class: "value" };
const _hoisted_12 = { class: "bar" };
const _hoisted_13 = { class: "xgm-card" };
const _hoisted_14 = { class: "xgm-card-hd" };
const _hoisted_15 = { class: "xgm-bar-top" };
const _hoisted_16 = { class: "xgm-bar-track" };
const _hoisted_17 = {
  key: 0,
  class: "xgm-empty"
};
const _hoisted_18 = { class: "xgm-list" };
const _hoisted_19 = ["onClick"];
const _hoisted_20 = { class: "xgm-item-title" };
const _hoisted_21 = {
  key: 0,
  class: "xgm-empty"
};
const _hoisted_22 = {
  key: 1,
  class: "xgm-pager"
};
const _hoisted_23 = ["disabled"];
const _hoisted_24 = ["disabled"];
const _hoisted_25 = { class: "xgm-actions" };
const _hoisted_26 = ["onClick"];
const _hoisted_27 = { class: "xgm-detail" };
const pageSize = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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


const cfg = {
  "code": "warning_list_center",
  "name": "学生预警名单中心",
  "subsystem": "学工数据分析与决策",
  "desc": "汇聚学业、心理、资助、行为四类预警名单，按等级筛选、按负责人派单并跟踪闭环，点击名单弹出学生信息与处置入口。",
  "theme": "#b91c1c",
  "kpis": [
    {
      "key": "total",
      "label": "预警总数",
      "unit": "条"
    },
    {
      "key": "high",
      "label": "高等级",
      "unit": "条"
    },
    {
      "key": "mid",
      "label": "中等级",
      "unit": "条"
    },
    {
      "key": "pending",
      "label": "待处置",
      "unit": "条"
    }
  ],
  "chart": {
    "title": "预警类型分布",
    "field": "warning_type",
    "agg": "count",
    "value": ""
  },
  "cols": [
    {
      "key": "stu_no",
      "label": "学号"
    },
    {
      "key": "student_name",
      "label": "学生"
    },
    {
      "key": "college",
      "label": "学院"
    },
    {
      "key": "warning_type",
      "label": "类型"
    },
    {
      "key": "warning_level",
      "label": "等级"
    },
    {
      "key": "handle_status",
      "label": "状态"
    }
  ],
  "actions": [
    {
      "label": "预警台账",
      "path": "/dynamic/lc_xg_ana_warning/list"
    },
    {
      "label": "心理预警",
      "path": "/dynamic/lc_xg_psy_warning/list"
    },
    {
      "label": "学风分析",
      "path": "/dynamic/lc_xg_ana_study/list"
    }
  ],
  "services": {
    "summary": "api_xg_warn_center_summary",
    "list": "api_xg_warn_center_list"
  },
  "params": [],
  "metaTitle": "学生预警名单中心_学工数据分析与决策_高校学工一体化平台"
};
const summary = ref({});
const rows = ref([]);
const loading = ref(false);
const keyword = ref('');
const page = ref(1);
const tab = ref('kpi');
const tabs = [
  { key: 'kpi', label: '指标' },
  { key: 'chart', label: '分布' },
  { key: 'list', label: '明细' }
];
const detailVisible = ref(false);
const detailRow = ref({});
const detailTitle = ref('详情');
const modalVisible = ref(false);
const modal = ref({ title: '', path: '', mode: 'list' });
let timer = null;

const appId = (() => {
  const m = window.location.pathname.match(/\/app\/([^/]+)/);
  return m ? decodeURIComponent(m[1]) : '';
})();
const apiUrl = (p) => (window.__HC_API_URL__ ? window.__HC_API_URL__(p) : p);

async function callService(code, params) {
  const resp = await fetch(apiUrl('/api/lc/data-service/' + code), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-App-Id': appId },
    body: JSON.stringify(params || {})
  });
  const json = await resp.json();
  if (!json || json.code !== 200) throw new Error((json && json.msg) || '接口异常');
  const d = json.data;
  if (Array.isArray(d)) return d;
  if (d && Array.isArray(d.rows)) return d.rows;
  if (d && typeof d === 'object') return [d];
  return [];
}

function fmt(v) {
  if (v === null || v === undefined || v === '') return '—';
  const n = Number(v);
  if (Number.isNaN(n)) return v;
  if (Math.abs(n) >= 10000) return (n / 10000).toFixed(1) + '万';
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}

const filtered = computed(() => {
  const kw = keyword.value.trim().toLowerCase();
  if (!kw) return rows.value;
  return rows.value.filter((r) => cfg.cols.some((c) => String(r[c.key] ?? '').toLowerCase().includes(kw)));
});
const pagedRows = computed(() => filtered.value.slice((page.value - 1) * pageSize, page.value * pageSize));
const chartRows = computed(() => {
  const map = new Map();
  rows.value.forEach((r) => {
    const key = String(r[cfg.chart.field] ?? '未设置');
    const val = 1;
    map.set(key, (map.get(key) || 0) + val);
  });
  const arr = Array.from(map.entries()).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value).slice(0, 6);
  const max = Math.max(1, ...arr.map((x) => x.value));
  return arr.map((x) => ({ ...x, pct: Math.max(4, Math.round((x.value / max) * 100)) }));
});
const kpiMax = computed(() => Math.max(1, ...cfg.kpis.map((k) => Number(summary.value[k.key] || 0))));
function kpiWidth(key) {
  const v = Number(summary.value[key] || 0);
  return Math.max(v > 0 ? 5 : 0, Math.round((v / kpiMax.value) * 100));
}
function openDetail(row) {
  detailRow.value = row || {};
  detailTitle.value = cfg.name;
  detailVisible.value = true;
}
function openAction(a) {
  if (!a) return;
  const [path, query] = String(a.path).split('?');
  const m = /(?:^|&)mode=([^&]+)/.exec(query || '');
  modal.value = { title: a.label, path, mode: m ? m[1] : 'list' };
  modalVisible.value = true;
}
async function loadAll() {
  loading.value = true;
  try {
    const params = {};
    if (cfg.params && cfg.params.length) params[cfg.params[0]] = keyword.value.trim() ? '%' + keyword.value.trim() + '%' : '%';
    const [s, l] = await Promise.all([callService(cfg.services.summary, params), callService(cfg.services.list, params)]);
    summary.value = (s && s[0]) || {};
    rows.value = l || [];
    page.value = 1;
  } catch (e) {
    ElMessage.error('数据加载失败：' + (e.message || '请稍后重试'));
  } finally {
    loading.value = false;
  }
}
onMounted(() => {
  document.title = cfg.metaTitle;
  loadAll();
  timer = setInterval(loadAll, 60000);
});
onBeforeUnmount(() => { if (timer) clearInterval(timer); });

return (_ctx, _cache) => {
  const _component_el_drawer = resolveComponent("el-drawer");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", {
    class: "xgm-page",
    style: normalizeStyle({ '--xg-brand': cfg.theme })
  }, [
    createElementVNode("div", _hoisted_1, [
      createElementVNode("div", _hoisted_2, toDisplayString(cfg.subsystem), 1),
      createElementVNode("h1", _hoisted_3, toDisplayString(cfg.name), 1),
      createElementVNode("p", _hoisted_4, toDisplayString(cfg.desc), 1),
      createElementVNode("div", _hoisted_5, [
        createElementVNode("button", {
          class: "xgm-btn ghost",
          onClick: loadAll
        }, "刷新"),
        createElementVNode("button", {
          class: "xgm-btn",
          onClick: _cache[0] || (_cache[0] = $event => (openAction(cfg.actions[0])))
        }, "进入办理")
      ])
    ]),
    createElementVNode("div", _hoisted_6, [
      withDirectives(createElementVNode("input", {
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((keyword).value = $event)),
        placeholder: "搜索关键字"
      }, null, 512), [
        [vModelText, keyword.value]
      ]),
      createElementVNode("span", null, toDisplayString(filtered.value.length) + " 条", 1)
    ]),
    createElementVNode("div", _hoisted_7, [
      (openBlock(), createElementBlock(Fragment, null, renderList(tabs, (t) => {
        return createElementVNode("button", {
          key: t.key,
          class: normalizeClass(['xgm-tab', { active: tab.value === t.key }]),
          onClick: $event => (tab.value = t.key)
        }, toDisplayString(t.label), 11, _hoisted_8)
      }), 64))
    ]),
    withDirectives(createElementVNode("div", _hoisted_9, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.kpis, (k) => {
        return (openBlock(), createElementBlock("div", {
          key: k.key,
          class: "xgm-kpi"
        }, [
          createElementVNode("div", _hoisted_10, toDisplayString(k.label), 1),
          createElementVNode("div", _hoisted_11, [
            createTextVNode(toDisplayString(fmt(summary.value[k.key])), 1),
            createElementVNode("em", null, toDisplayString(k.unit), 1)
          ]),
          createElementVNode("div", _hoisted_12, [
            createElementVNode("i", {
              style: normalizeStyle({ width: kpiWidth(k.key) + '%' })
            }, null, 4)
          ])
        ]))
      }), 128))
    ], 512), [
      [vShow, tab.value === 'kpi']
    ]),
    withDirectives(createElementVNode("div", _hoisted_13, [
      createElementVNode("div", _hoisted_14, toDisplayString(cfg.chart.title), 1),
      (openBlock(true), createElementBlock(Fragment, null, renderList(chartRows.value, (b) => {
        return (openBlock(), createElementBlock("div", {
          key: b.name,
          class: "xgm-bar"
        }, [
          createElementVNode("div", _hoisted_15, [
            createElementVNode("span", null, toDisplayString(b.name), 1),
            createElementVNode("em", null, toDisplayString(b.value), 1)
          ]),
          createElementVNode("div", _hoisted_16, [
            createElementVNode("i", {
              style: normalizeStyle({ width: b.pct + '%' })
            }, null, 4)
          ])
        ]))
      }), 128)),
      (!chartRows.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_17, "暂无数据"))
        : createCommentVNode("", true)
    ], 512), [
      [vShow, tab.value === 'chart']
    ]),
    withDirectives(createElementVNode("div", _hoisted_18, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(pagedRows.value, (r, idx) => {
        return (openBlock(), createElementBlock("div", {
          key: idx,
          class: "xgm-item",
          onClick: $event => (openDetail(r))
        }, [
          createElementVNode("div", _hoisted_20, toDisplayString(r[cfg.cols[1] ? cfg.cols[1].key : cfg.cols[0].key] || r[cfg.cols[0].key]), 1),
          (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.cols.slice(2, 5), (c) => {
            return (openBlock(), createElementBlock("div", {
              class: "xgm-item-row",
              key: c.key
            }, [
              createElementVNode("span", null, toDisplayString(c.label), 1),
              createElementVNode("em", null, toDisplayString(r[c.key] ?? '—'), 1)
            ]))
          }), 128)),
          _cache[6] || (_cache[6] = createElementVNode("div", { class: "xgm-item-more" }, "查看详情 →", -1))
        ], 8, _hoisted_19))
      }), 128)),
      (!pagedRows.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_21, "暂无数据"))
        : createCommentVNode("", true),
      (filtered.value.length > pageSize)
        ? (openBlock(), createElementBlock("div", _hoisted_22, [
            createElementVNode("button", {
              disabled: page.value <= 1,
              onClick: _cache[2] || (_cache[2] = $event => (page.value--))
            }, "上一页", 8, _hoisted_23),
            createElementVNode("span", null, toDisplayString(page.value) + " / " + toDisplayString(Math.ceil(filtered.value.length / pageSize)), 1),
            createElementVNode("button", {
              disabled: page.value >= Math.ceil(filtered.value.length / pageSize),
              onClick: _cache[3] || (_cache[3] = $event => (page.value++))
            }, "下一页", 8, _hoisted_24)
          ]))
        : createCommentVNode("", true)
    ], 512), [
      [vShow, tab.value === 'list']
    ]),
    createElementVNode("div", _hoisted_25, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.actions, (a) => {
        return (openBlock(), createElementBlock("button", {
          key: a.label,
          class: "xgm-action",
          onClick: $event => (openAction(a))
        }, toDisplayString(a.label) + " →", 9, _hoisted_26))
      }), 128))
    ]),
    createVNode(_component_el_drawer, {
      modelValue: detailVisible.value,
      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((detailVisible).value = $event)),
      direction: "btt",
      size: "78%",
      title: detailTitle.value
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_27, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.cols, (c) => {
            return (openBlock(), createElementBlock("div", {
              key: c.key,
              class: "xgm-detail-row"
            }, [
              createElementVNode("span", null, toDisplayString(c.label), 1),
              createElementVNode("em", null, toDisplayString(detailRow.value[c.key] ?? '—'), 1)
            ]))
          }), 128))
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: modalVisible.value,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((modalVisible).value = $event)),
      title: modal.value.title,
      fullscreen: "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (modalVisible.value && modal.value.path)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: modal.value.path,
              mode: modal.value.mode
            }, null, 8, ["path", "mode"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ], 4))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-7f5c2824"]]);

export { Page, Page as default };
