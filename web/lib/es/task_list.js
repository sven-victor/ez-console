import { j as s } from "./vendor.js";
import { useRef as k, useState as y, useMemo as A, useEffect as D } from "react";
import { App as F, Tag as h, Progress as v, Card as E, Space as m, Select as P, Input as L, Button as c } from "antd";
import { EyeOutlined as $, StopOutlined as N, RedoOutlined as z, DownloadOutlined as q, DeleteOutlined as B, SearchOutlined as x, ReloadOutlined as G, CalendarOutlined as U } from "@ant-design/icons";
import { useTranslation as j } from "react-i18next";
import { a as i } from "./index.js";
import { j as M, q as Z, p as H } from "./components.js";
import { f as w, P as V } from "./base.js";
import { useNavigate as J } from "react-router-dom";
const K = {
  pending: "default",
  running: "processing",
  success: "success",
  failed: "error",
  cancelled: "default"
}, re = () => {
  const { message: n } = F.useApp(), { t: a } = j("task"), { t: o } = j("common"), r = k(null), [u, T] = y(""), [d, g] = y(), f = k(!0), p = J(), C = A(() => {
    const e = a("type", { returnObjects: !0 });
    return !e || typeof e != "object" ? [] : Object.entries(e).map(([t, l]) => ({
      value: t,
      label: l
    }));
  }, [a]);
  D(() => {
    var e, t;
    if (f.current) {
      f.current = !1;
      return;
    }
    (t = (e = r.current) == null ? void 0 : e.reload) == null || t.call(e);
  }, [d]);
  const _ = async (e) => {
    var t, l;
    try {
      await i.tasks.cancelTask({ id: e }), n.success(a("cancelSuccess", { defaultValue: "Task cancelled." })), (l = (t = r.current) == null ? void 0 : t.reload) == null || l.call(t);
    } catch {
      n.error(a("cancelFailed", { defaultValue: "Failed to cancel task." }));
    }
  }, b = async (e) => {
    var t, l;
    try {
      await i.tasks.retryTask({ id: e }), n.success(a("retrySuccess", { defaultValue: "Task retry requested." })), (l = (t = r.current) == null ? void 0 : t.reload) == null || l.call(t);
    } catch {
      n.error(a("retryFailed", { defaultValue: "Failed to retry task." }));
    }
  }, S = async (e) => {
    var t, l;
    try {
      await i.tasks.deleteTask({ id: e }), n.success(a("deleteSuccess", { defaultValue: "Task deleted." })), (l = (t = r.current) == null ? void 0 : t.reload) == null || l.call(t);
    } catch {
      n.error(a("deleteFailed", { defaultValue: "Failed to delete task." }));
    }
  }, I = async (e) => {
    const t = await i.base.downloadFile({ fileKey: e }, { params: { method: "sign" } }), l = `/api/files/${e}?signature=${t.signature}&expires=${t.expires}`;
    window.open(l, "_blank");
  }, O = [
    {
      title: a("scheduleTaskType", { defaultValue: "Task Type" }),
      dataIndex: "type",
      key: "task_type",
      width: 300,
      render: (e) => {
        const t = a(`type.${e}`, { defaultValue: e });
        return /* @__PURE__ */ s.jsx(h, { color: "blue", children: t });
      }
    },
    {
      title: a("statusLabel", { defaultValue: "Status" }),
      dataIndex: "status",
      key: "status",
      width: 100,
      render: (e) => /* @__PURE__ */ s.jsx(h, { color: K[e] || "default", children: a(`status.${e}`, { defaultValue: e }) })
    },
    {
      title: a("progress", { defaultValue: "Progress" }),
      dataIndex: "progress",
      key: "progress",
      width: 100,
      render: (e, t) => t.status === "running" || t.status === "success" || t.status === "pending" ? /* @__PURE__ */ s.jsx(v, { percent: e, size: "small" }) : "-"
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
      render: (e) => e ? w(e) : "-"
    },
    {
      title: a("createdAt", { defaultValue: "Created At" }),
      dataIndex: "created_at",
      key: "created_at",
      width: 180,
      render: (e) => e ? w(e) : "-"
    },
    {
      title: o("actions", { defaultValue: "Actions" }),
      key: "action",
      width: 100,
      fixed: "right",
      render: (e, t) => /* @__PURE__ */ s.jsx(
        M,
        {
          actions: [
            {
              key: "view",
              icon: /* @__PURE__ */ s.jsx($, {}),
              tooltip: a("view", { defaultValue: "View" }),
              onClick: async () => {
                p(`/tasks/${t.id}`);
              }
            },
            {
              key: "cancel",
              icon: /* @__PURE__ */ s.jsx(N, {}),
              tooltip: a("cancel", { defaultValue: "Cancel" }),
              hidden: t.status !== "running" && t.status !== "pending",
              permission: "task:cancel",
              confirm: {
                title: a("cancelConfirm", { defaultValue: "Cancel this task?" }),
                onConfirm: () => _(t.id)
              }
            },
            {
              key: "retry",
              icon: /* @__PURE__ */ s.jsx(z, {}),
              tooltip: a("retry", { defaultValue: "Retry" }),
              hidden: t.status !== "failed" && t.status !== "cancelled",
              permission: "task:retry",
              onClick: () => b(t.id)
            },
            {
              key: "download",
              icon: /* @__PURE__ */ s.jsx(q, {}),
              tooltip: a("download", { defaultValue: "Download" }),
              hidden: !t.artifact_file_key,
              onClick: () => I(t.artifact_file_key)
            },
            {
              key: "delete",
              icon: /* @__PURE__ */ s.jsx(B, {}),
              tooltip: a("delete", { defaultValue: "Delete" }),
              danger: !0,
              permission: "task:delete",
              confirm: {
                title: a("deleteConfirm", { defaultValue: "Delete this task?" }),
                onConfirm: () => S(t.id)
              }
            }
          ]
        }
      )
    }
  ], R = (e) => i.tasks.listTasks({
    current: e.current ?? V.DEFAULT_CURRENT,
    page_size: e.page_size ?? V.DEFAULT_PAGE_SIZE,
    search: u || void 0,
    type: d || void 0
  });
  return /* @__PURE__ */ s.jsx(
    E,
    {
      title: a("listTitle", { defaultValue: "Task List" }),
      extra: /* @__PURE__ */ s.jsx(H, { permission: "task:schedule:list", children: /* @__PURE__ */ s.jsx(c, { type: "link", icon: /* @__PURE__ */ s.jsx(U, {}), onClick: () => p("/tasks/schedules"), children: a("scheduledTasks", { defaultValue: "Scheduled Tasks" }) }) }),
      children: /* @__PURE__ */ s.jsxs(m, { direction: "vertical", style: { width: "100%" }, size: "middle", children: [
        /* @__PURE__ */ s.jsxs(m, { wrap: !0, children: [
          /* @__PURE__ */ s.jsx(
            P,
            {
              placeholder: a("typeFilterPlaceholder", { defaultValue: "Filter by type" }),
              value: d,
              onChange: (e) => g(e),
              options: C,
              allowClear: !0,
              style: { width: 240 }
            }
          ),
          /* @__PURE__ */ s.jsx(
            L,
            {
              placeholder: a("searchPlaceholder", { defaultValue: "Search by type or ID" }),
              prefix: /* @__PURE__ */ s.jsx(x, {}),
              value: u,
              onChange: (e) => T(e.target.value),
              onPressEnter: () => {
                var e, t;
                return (t = (e = r.current) == null ? void 0 : e.reload) == null ? void 0 : t.call(e);
              },
              style: { width: 320 },
              allowClear: !0
            }
          ),
          /* @__PURE__ */ s.jsx(c, { icon: /* @__PURE__ */ s.jsx(x, {}), onClick: () => {
            var e, t;
            (t = (e = r.current) == null ? void 0 : e.reload) == null || t.call(e);
          }, children: o("search", { defaultValue: "Search" }) }),
          /* @__PURE__ */ s.jsx(c, { icon: /* @__PURE__ */ s.jsx(G, {}), onClick: () => {
            var e, t;
            return (t = (e = r.current) == null ? void 0 : e.reload) == null ? void 0 : t.call(e);
          }, children: o("refresh", { defaultValue: "Refresh" }) })
        ] }),
        /* @__PURE__ */ s.jsx(
          Z,
          {
            actionRef: r,
            request: R,
            columns: O,
            rowKey: "id",
            scroll: { x: 900 }
          }
        )
      ] })
    }
  );
};
export {
  re as default
};
