const { ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, normalizeStyle, createElementVNode, toDisplayString, createVNode, withCtx, createTextVNode, Fragment, renderList, createBlock, createCommentVNode, withModifiers  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "xg-head" };
const _hoisted_2 = { class: "xg-crumb" };
const _hoisted_3 = { class: "xg-title" };
const _hoisted_4 = { class: "xg-desc" };
const _hoisted_5 = { class: "xg-head-actions" };
const _hoisted_6 = { class: "xg-filter" };
const _hoisted_7 = { class: "xg-kpis" };
const _hoisted_8 = { class: "xg-kpi-label" };
const _hoisted_9 = { class: "xg-kpi-value" };
const _hoisted_10 = { class: "xg-kpi-bar" };
const _hoisted_11 = { class: "xg-grid" };
const _hoisted_12 = { class: "xg-card" };
const _hoisted_13 = { class: "xg-card-hd" };
const _hoisted_14 = { class: "xg-bars" };
const _hoisted_15 = ["title"];
const _hoisted_16 = { class: "xg-bar-track" };
const _hoisted_17 = { class: "xg-bar-val" };
const _hoisted_18 = { class: "xg-card" };
const _hoisted_19 = ["onClick"];
const _hoisted_20 = { class: "xg-card" };
const _hoisted_21 = { class: "xg-card-hd" };
const _hoisted_22 = { class: "xg-pager" };
const _hoisted_23 = { class: "xg-drawer-actions" };
const _hoisted_24 = { class: "xg-modal-body" };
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
const updatedAt = ref('');
const page = ref(1);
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
const pagedRows = computed(() => {
  const start = (page.value - 1) * pageSize;
  return filtered.value.slice(start, start + pageSize);
});

const chartRows = computed(() => {
  const map = new Map();
  rows.value.forEach((r) => {
    const key = String(r[cfg.chart.field] ?? '未设置');
    const val = 1;
    map.set(key, (map.get(key) || 0) + val);
  });
  const arr = Array.from(map.entries()).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value).slice(0, 8);
  const max = Math.max(1, ...arr.map((x) => x.value));
  return arr.map((x) => ({ ...x, pct: Math.max(3, Math.round((x.value / max) * 100)) }));
});

const kpiMax = computed(() => Math.max(1, ...cfg.kpis.map((k) => Number(summary.value[k.key] || 0))));
function kpiWidth(key) {
  const v = Number(summary.value[key] || 0);
  return Math.max(v > 0 ? 4 : 0, Math.round((v / kpiMax.value) * 100));
}

function openAction(a) {
  if (!a) return;
  const [path, query] = String(a.path).split('?');
  const m = /(?:^|&)mode=([^&]+)/.exec(query || '');
  modal.value = { title: a.label, path, mode: m ? m[1] : 'list' };
  modalVisible.value = true;
}
function openDetail(row) {
  detailRow.value = row || {};
  detailTitle.value = cfg.name + ' · 详情';
  detailVisible.value = true;
}
function exportCsv() {
  const head = cfg.cols.map((c) => c.label).join(',');
  const body = filtered.value.map((r) => cfg.cols.map((c) => '"' + String(r[c.key] ?? '').replace(/"/g, '""') + '"').join(',')).join('\n');
  const blob = new Blob(['\ufeff' + head + '\n' + body], { type: 'text/csv;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = cfg.name + '-' + new Date().toISOString().slice(0, 10) + '.csv';
  link.click();
  URL.revokeObjectURL(link.href);
  ElMessage.success('已导出当前筛选结果');
}

async function loadAll() {
  loading.value = true;
  try {
    const params = {};
    if (cfg.params && cfg.params.length) params[cfg.params[0]] = keyword.value.trim() ? '%' + keyword.value.trim() + '%' : '%';
    const [s, l] = await Promise.all([
      callService(cfg.services.summary, params),
      callService(cfg.services.list, params)
    ]);
    summary.value = (s && s[0]) || {};
    rows.value = l || [];
    page.value = 1;
    updatedAt.value = new Date().toLocaleString('zh-CN', { hour12: false });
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
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", {
    class: "xg-page",
    style: normalizeStyle({ '--xg-brand': cfg.theme })
  }, [
    createElementVNode("div", _hoisted_1, [
      createElementVNode("div", null, [
        createElementVNode("div", _hoisted_2, toDisplayString(cfg.subsystem) + " / 重点页面", 1),
        createElementVNode("h1", _hoisted_3, toDisplayString(cfg.name), 1),
        createElementVNode("p", _hoisted_4, toDisplayString(cfg.desc), 1)
      ]),
      createElementVNode("div", _hoisted_5, [
        createVNode(_component_el_button, {
          loading: loading.value,
          onClick: loadAll
        }, {
          default: withCtx(() => [...(_cache[7] || (_cache[7] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading"]),
        createVNode(_component_el_button, { onClick: exportCsv }, {
          default: withCtx(() => [...(_cache[8] || (_cache[8] = [
            createTextVNode("导出", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          onClick: _cache[0] || (_cache[0] = $event => (openAction(cfg.actions[0])))
        }, {
          default: withCtx(() => [...(_cache[9] || (_cache[9] = [
            createTextVNode("业务台账", -1)
          ]))]),
          _: 1
        })
      ])
    ]),
    createElementVNode("div", _hoisted_6, [
      createVNode(_component_el_input, {
        modelValue: keyword.value,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((keyword).value = $event)),
        placeholder: "输入学号 / 姓名 / 类型等关键字筛选",
        clearable: "",
        style: {"max-width":"340px"}
      }, null, 8, ["modelValue"]),
      createVNode(_component_el_tag, {
        effect: "plain",
        type: "info"
      }, {
        default: withCtx(() => [
          createTextVNode("数据更新：" + toDisplayString(updatedAt.value || '—'), 1)
        ]),
        _: 1
      }),
      _cache[10] || (_cache[10] = createElementVNode("span", { class: "xg-spacer" }, null, -1)),
      createVNode(_component_el_tag, {
        type: loading.value ? 'warning' : 'success',
        effect: "plain"
      }, {
        default: withCtx(() => [
          createTextVNode(toDisplayString(loading.value ? '加载中' : '已同步'), 1)
        ]),
        _: 1
      }, 8, ["type"])
    ]),
    createElementVNode("div", _hoisted_7, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.kpis, (k) => {
        return (openBlock(), createElementBlock("div", {
          key: k.key,
          class: "xg-kpi"
        }, [
          createElementVNode("div", _hoisted_8, toDisplayString(k.label), 1),
          createElementVNode("div", _hoisted_9, [
            createTextVNode(toDisplayString(fmt(summary.value[k.key])), 1),
            createElementVNode("em", null, toDisplayString(k.unit), 1)
          ]),
          createElementVNode("div", _hoisted_10, [
            createElementVNode("i", {
              style: normalizeStyle({ width: kpiWidth(k.key) + '%' })
            }, null, 4)
          ])
        ]))
      }), 128))
    ]),
    createElementVNode("div", _hoisted_11, [
      createElementVNode("div", _hoisted_12, [
        createElementVNode("div", _hoisted_13, [
          createElementVNode("span", null, toDisplayString(cfg.chart.title), 1),
          _cache[11] || (_cache[11] = createElementVNode("em", null, "真实聚合", -1))
        ]),
        createElementVNode("div", _hoisted_14, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(chartRows.value, (b) => {
            return (openBlock(), createElementBlock("div", {
              key: b.name,
              class: "xg-bar"
            }, [
              createElementVNode("span", {
                class: "xg-bar-name",
                title: b.name
              }, toDisplayString(b.name), 9, _hoisted_15),
              createElementVNode("div", _hoisted_16, [
                createElementVNode("i", {
                  style: normalizeStyle({ width: b.pct + '%' })
                }, null, 4)
              ]),
              createElementVNode("span", _hoisted_17, toDisplayString(b.value), 1)
            ]))
          }), 128)),
          (!chartRows.value.length)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "暂无数据",
                "image-size": 64
              }))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_18, [
        _cache[13] || (_cache[13] = createElementVNode("div", { class: "xg-card-hd" }, [
          createElementVNode("span", null, "快捷入口"),
          createElementVNode("em", null, "模态打开")
        ], -1)),
        (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.actions, (a) => {
          return (openBlock(), createElementBlock("button", {
            key: a.label,
            class: "xg-action",
            onClick: $event => (openAction(a))
          }, [
            createElementVNode("span", null, toDisplayString(a.label), 1),
            _cache[12] || (_cache[12] = createElementVNode("i", null, "→", -1))
          ], 8, _hoisted_19))
        }), 128)),
        _cache[14] || (_cache[14] = createElementVNode("p", { class: "xg-note" }, "入口均以模态窗口打开，关闭后回到本工作台，当前页面始终保留。", -1))
      ])
    ]),
    createElementVNode("div", _hoisted_20, [
      createElementVNode("div", _hoisted_21, [
        _cache[15] || (_cache[15] = createElementVNode("span", null, "明细列表", -1)),
        createElementVNode("em", null, "共 " + toDisplayString(filtered.value.length) + " 条", 1)
      ]),
      createVNode(_component_el_table, {
        data: pagedRows.value,
        size: "small",
        stripe: "",
        style: {"width":"100%"},
        onRowClick: openDetail
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.cols, (c) => {
            return (openBlock(), createBlock(_component_el_table_column, {
              key: c.key,
              prop: c.key,
              label: c.label,
              "min-width": "120",
              "show-overflow-tooltip": ""
            }, null, 8, ["prop", "label"]))
          }), 128)),
          createVNode(_component_el_table_column, {
            label: "操作",
            width: "80",
            fixed: "right"
          }, {
            default: withCtx((scope) => [
              createVNode(_component_el_button, {
                link: "",
                type: "primary",
                onClick: withModifiers($event => (openDetail(scope.row)), ["stop"])
              }, {
                default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                  createTextVNode("查看", -1)
                ]))]),
                _: 1
              }, 8, ["onClick"])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["data"]),
      createElementVNode("div", _hoisted_22, [
        createVNode(_component_el_pagination, {
          background: "",
          layout: "total, prev, pager, next",
          total: filtered.value.length,
          "page-size": pageSize,
          "current-page": page.value,
          "onUpdate:currentPage": _cache[2] || (_cache[2] = $event => ((page).value = $event))
        }, null, 8, ["total", "current-page"])
      ])
    ]),
    createVNode(_component_el_drawer, {
      modelValue: detailVisible.value,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((detailVisible).value = $event)),
      title: detailTitle.value,
      size: "46%"
    }, {
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          border: ""
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.cols, (c) => {
              return (openBlock(), createBlock(_component_el_descriptions_item, {
                key: c.key,
                label: c.label
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(detailRow.value[c.key] ?? '—'), 1)
                ]),
                _: 2
              }, 1032, ["label"]))
            }), 128))
          ]),
          _: 1
        }),
        createElementVNode("div", _hoisted_23, [
          createVNode(_component_el_button, {
            type: "primary",
            onClick: _cache[3] || (_cache[3] = $event => (openAction(cfg.actions[0])))
          }, {
            default: withCtx(() => [...(_cache[17] || (_cache[17] = [
              createTextVNode("进入业务办理", -1)
            ]))]),
            _: 1
          }),
          createVNode(_component_el_button, {
            onClick: _cache[4] || (_cache[4] = $event => (detailVisible.value = false))
          }, {
            default: withCtx(() => [...(_cache[18] || (_cache[18] = [
              createTextVNode("关闭", -1)
            ]))]),
            _: 1
          })
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: modalVisible.value,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((modalVisible).value = $event)),
      title: modal.value.title,
      width: "80%",
      top: "6vh",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_24, [
          (modalVisible.value && modal.value.path)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: modal.value.path,
                mode: modal.value.mode
              }, null, 8, ["path", "mode"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ], 4))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-778b3c8d"]]);

export { Page, Page as default };
