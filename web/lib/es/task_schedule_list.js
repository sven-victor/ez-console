import { j as s } from "./vendor.js";
import { useState as E, useRef as L, useEffect as N } from "react";
import { App as z, Tag as f, Switch as F, Progress as $, Space as k, Card as x, Table as D, Button as p } from "antd";
import { HistoryOutlined as P, PlayCircleOutlined as O, EyeOutlined as H, DownloadOutlined as U, ReloadOutlined as g } from "@ant-design/icons";
import { useTranslation as m } from "react-i18next";
import { a as o } from "./index.js";
import { p as q, j as w, q as v } from "./components.js";
import { f as c, P as V } from "./base.js";
import { useRequest as B } from "ahooks";
import { useNavigate as G } from "react-router-dom";
const K = {
  pending: "default",
  running: "processing",
  success: "success",
  failed: "error",
  cancelled: "default"
}, se = () => {
  const { message: d } = z.useApp(), { t: a } = m("task"), { t: i } = m("common"), T = G(), [l, h] = E(null), u = L(null), { data: n, loading: j, refresh: y } = B(
    () => o.tasks.listTaskSchedules(),
    {
      onError: (e) => {
        d.error(a("scheduleListFailed", { defaultValue: "Failed to list schedules: {{error}}", error: e }));
      }
    }
  ), _ = Array.isArray(n) ? n : (n == null ? void 0 : n.data) ?? [], C = async (e, t) => {
    try {
      await o.tasks.toggleTaskSchedule({ id: e }, { enabled: t }), d.success(a("scheduleUpdated", { defaultValue: "Schedule updated." })), y();
    } catch {
      d.error(a("scheduleUpdateFailed", { defaultValue: "Failed to update schedule." }));
    }
  };
  N(() => {
    var e, t;
    l && ((t = (e = u.current) == null ? void 0 : e.reload) == null || t.call(e));
  }, [l]);
  const I = async (e) => {
    var t, r;
    try {
      await o.tasks.triggerTaskSchedule({ id: e }), d.success(a("scheduleTriggered", { defaultValue: "Task triggered." })), h(e), e === l && ((r = (t = u.current) == null ? void 0 : t.reload) == null || r.call(t));
    } catch {
      d.error(a("scheduleTriggerFailed", { defaultValue: "Failed to trigger schedule." }));
    }
  }, S = [
    { title: a("scheduleName", { defaultValue: "Name" }), dataIndex: "name", key: "name", width: 260 },
    { title: a("scheduleSpec", { defaultValue: "Cron" }), dataIndex: "spec", key: "spec", width: 120 },
    {
      title: a("scheduleDescription", { defaultValue: "Description" }),
      dataIndex: "description",
      key: "description",
      ellipsis: !0,
      render: (e, t) => a(`description.${t.task_type}`, { defaultValue: e })
    },
    {
      title: a("scheduleTaskType", { defaultValue: "Task Type" }),
      dataIndex: "task_type",
      key: "task_type",
      width: 300,
      render: (e) => {
        const t = a(`type.${e}`, { defaultValue: e });
        return /* @__PURE__ */ s.jsx(f, { color: "blue", children: t });
      }
    },
    {
      title: a("scheduleEnabled", { defaultValue: "Enabled" }),
      dataIndex: "enabled",
      key: "enabled",
      width: 90,
      render: (e, t) => /* @__PURE__ */ s.jsx(q, { permission: "task:schedule:update", children: /* @__PURE__ */ s.jsx(F, { checked: e, onChange: (r) => C(t.id, r), size: "small" }) })
    },
    {
      title: a("scheduleNextRun", { defaultValue: "Next Run" }),
      dataIndex: "next_run",
      key: "next_run",
      width: 180,
      render: (e) => e ? c(e) : "-"
    },
    {
      title: a("scheduleLastRun", { defaultValue: "Last Run" }),
      dataIndex: "last_run",
      key: "last_run",
      width: 180,
      render: (e) => e ? c(e) : "-"
    },
    {
      title: i("actions", { defaultValue: "Actions" }),
      key: "action",
      width: 120,
      fixed: "right",
      render: (e, t) => /* @__PURE__ */ s.jsx(
        w,
        {
          actions: [
            {
              key: "history",
              icon: /* @__PURE__ */ s.jsx(P, {}),
              tooltip: a("viewHistory", { defaultValue: "View history" }),
              onClick: async () => {
                h(t.id);
              }
            },
            {
              key: "trigger",
              icon: /* @__PURE__ */ s.jsx(O, {}),
              tooltip: a("triggerNow", { defaultValue: "Trigger now" }),
              permission: "task:schedule:update",
              onClick: () => I(t.id)
            }
          ]
        }
      )
    }
  ], b = (e) => l ? o.tasks.getTaskScheduleHistory({
    id: l,
    current: e.current ?? V.DEFAULT_CURRENT,
    page_size: e.page_size ?? V.DEFAULT_PAGE_SIZE
  }) : Promise.resolve({
    code: "0",
    data: [],
    total: 0,
    current: 1,
    page_size: 10,
    trace_id: ""
  }), A = async (e) => {
    const t = await o.base.downloadFile({ fileKey: e }, { params: { method: "sign" } }), r = `/api/files/${e}?signature=${t.signature}&expires=${t.expires}`;
    window.open(r, "_blank");
  }, R = [
    {
      title: a("scheduleTaskType", { defaultValue: "Task Type" }),
      dataIndex: "type",
      key: "task_type",
      width: 300,
      render: (e) => {
        const t = a(`type.${e}`, { defaultValue: e });
        return /* @__PURE__ */ s.jsx(f, { color: "blue", children: t });
      }
    },
    {
      title: a("statusLabel", { defaultValue: "Status" }),
      dataIndex: "status",
      key: "status",
      width: 100,
      render: (e) => /* @__PURE__ */ s.jsx(f, { color: K[e] || "default", children: a(`status.${e}`, { defaultValue: e }) })
    },
    {
      title: a("progress", { defaultValue: "Progress" }),
      dataIndex: "progress",
      key: "progress",
      width: 100,
      render: (e, t) => t.status === "running" || t.status === "success" || t.status === "pending" ? /* @__PURE__ */ s.jsx($, { percent: e, size: "small" }) : "-"
    },
    {
      title: a("creatorId", { defaultValue: "Creator" }),
      dataIndex: "creator",
      key: "creator",
      width: 120,
      ellipsis: !0,
      render: (e) => e || "-"
    },
    {
      title: a("notBefore", { defaultValue: "Not Before" }),
      dataIndex: "not_before",
      key: "not_before",
      width: 180,
      render: (e) => e ? c(e) : "-"
    },
    {
      title: a("createdAt", { defaultValue: "Created At" }),
      dataIndex: "created_at",
      key: "created_at",
      width: 180,
      render: (e) => e ? c(e) : "-"
    },
    {
      title: i("actions", { defaultValue: "Actions" }),
      key: "action",
      width: 100,
      render: (e, t) => /* @__PURE__ */ s.jsx(
        w,
        {
          actions: [
            {
              key: "view",
              icon: /* @__PURE__ */ s.jsx(H, {}),
              tooltip: a("view", { defaultValue: "View" }),
              onClick: async () => {
                T(`/tasks/${t.id}`);
              }
            },
            {
              key: "download",
              icon: /* @__PURE__ */ s.jsx(U, {}),
              tooltip: a("download", { defaultValue: "Download" }),
              hidden: !t.artifact_file_key,
              onClick: () => A(t.artifact_file_key)
            }
          ]
        }
      )
    }
  ];
  return /* @__PURE__ */ s.jsxs(k, { direction: "vertical", style: { width: "100%" }, size: "middle", children: [
    /* @__PURE__ */ s.jsx(
      x,
      {
        title: a("scheduledTasks", { defaultValue: "Scheduled Tasks" }),
        extra: /* @__PURE__ */ s.jsx(p, { icon: /* @__PURE__ */ s.jsx(g, {}), onClick: () => y(), children: i("refresh", { defaultValue: "Refresh" }) }),
        children: /* @__PURE__ */ s.jsx(
          D,
          {
            rowKey: "id",
            columns: S,
            dataSource: _,
            loading: j,
            pagination: !1,
            scroll: { x: 900 }
          }
        )
      }
    ),
    l && /* @__PURE__ */ s.jsx(
      x,
      {
        title: a("executionHistory", { defaultValue: "Execution History" }),
        extra: /* @__PURE__ */ s.jsxs(k, { size: "small", children: [
          /* @__PURE__ */ s.jsx(p, { type: "text", size: "small", icon: /* @__PURE__ */ s.jsx(g, {}), onClick: () => {
            var e, t;
            return (t = (e = u.current) == null ? void 0 : e.reload) == null ? void 0 : t.call(e);
          }, children: i("refresh", { defaultValue: "Refresh" }) }),
          /* @__PURE__ */ s.jsx(p, { type: "text", size: "small", onClick: () => h(null), children: i("close", { defaultValue: "Close" }) })
        ] }),
        children: /* @__PURE__ */ s.jsx(
          v,
          {
            actionRef: u,
            request: b,
            columns: R,
            rowKey: "id",
            scroll: { x: 800 }
          }
        )
      }
    )
  ] });
};
export {
  se as default
};
