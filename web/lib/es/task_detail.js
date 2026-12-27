import { j as t } from "./vendor.js";
import T from "react";
import { App as C, Card as u, Spin as _, Button as n, Space as o, Descriptions as r, Tag as I, Progress as D } from "antd";
import { DownloadOutlined as A, StopOutlined as S, RedoOutlined as F, DeleteOutlined as R, ArrowLeftOutlined as v } from "@ant-design/icons";
import { useParams as L, useNavigate as O } from "react-router-dom";
import { useTranslation as h } from "react-i18next";
import { useRequest as P } from "ahooks";
import { a as c } from "./index.js";
import { F as E, o as f, i as $ } from "./components.js";
import { f as p } from "./base.js";
const z = {
  pending: "default",
  running: "processing",
  success: "success",
  failed: "error",
  cancelled: "default"
}, Q = () => {
  const { message: l } = C.useApp(), { id: s } = L(), d = O(), { t: a } = h("task"), { t: x } = h("common"), { data: e, loading: j, refresh: i } = P(
    () => s ? c.tasks.getTask({ id: s }) : Promise.reject(new Error("No id")),
    {
      refreshDeps: [s],
      ready: !!s
    }
  );
  T.useEffect(() => {
    if (!s || !e || e.status !== "running" && e.status !== "pending") return;
    const m = setInterval(i, 2e3);
    return () => clearInterval(m);
  }, [s, e == null ? void 0 : e.status, i]);
  const k = async () => {
    if (s)
      try {
        await c.tasks.cancelTask({ id: s }), l.success(a("cancelSuccess", { defaultValue: "Task cancelled." })), i();
      } catch {
        l.error(a("cancelFailed", { defaultValue: "Failed to cancel task." }));
      }
  }, y = async () => {
    if (s)
      try {
        await c.tasks.retryTask({ id: s }), l.success(a("retrySuccess", { defaultValue: "Task retry requested." })), i();
      } catch {
        l.error(a("retryFailed", { defaultValue: "Failed to retry task." }));
      }
  }, g = async () => {
    if (s)
      try {
        await c.tasks.deleteTask({ id: s }), l.success(a("deleteSuccess", { defaultValue: "Task deleted." })), d("/tasks");
      } catch {
        l.error(a("deleteFailed", { defaultValue: "Failed to delete task." }));
      }
  }, V = () => {
    if (!(e != null && e.artifact_file_key)) return;
    window.open(`/api/files/${e.artifact_file_key}`, "_blank");
  };
  if (j && !e)
    return /* @__PURE__ */ t.jsx(u, { children: /* @__PURE__ */ t.jsx(_, { spinning: !0 }) });
  if (!e)
    return /* @__PURE__ */ t.jsxs(u, { children: [
      /* @__PURE__ */ t.jsx("p", { children: a("notFound", { defaultValue: "Task not found." }) }),
      /* @__PURE__ */ t.jsx(n, { type: "primary", onClick: () => d("/tasks"), children: a("backToList", { defaultValue: "Back to list" }) })
    ] });
  const b = e.status === "running" || e.status === "pending", w = e.status === "failed" || e.status === "cancelled";
  return /* @__PURE__ */ t.jsx(
    u,
    {
      title: a("detailTitle", { defaultValue: "Task Detail" }),
      extra: /* @__PURE__ */ t.jsx(n, { type: "text", icon: /* @__PURE__ */ t.jsx(v, {}), onClick: () => d("/tasks"), children: x("back", { defaultValue: "Back" }) }),
      children: /* @__PURE__ */ t.jsxs(o, { direction: "vertical", style: { width: "100%" }, size: "middle", children: [
        /* @__PURE__ */ t.jsxs(r, { bordered: !0, column: 1, size: "small", labelStyle: { minWidth: 150 }, children: [
          /* @__PURE__ */ t.jsx(r.Item, { label: a("typeLabel", { defaultValue: "Type" }), children: a(`type.${e.type}`, { defaultValue: e.type }) }),
          /* @__PURE__ */ t.jsx(r.Item, { label: a("statusLabel", { defaultValue: "Status" }), children: /* @__PURE__ */ t.jsx(I, { color: z[e.status] || "default", children: a(`status.${e.status}`, { defaultValue: e.status }) }) }),
          /* @__PURE__ */ t.jsxs(r.Item, { label: a("progress", { defaultValue: "Progress" }), children: [
            (e.status === "running" || e.status === "pending") && /* @__PURE__ */ t.jsx(D, { percent: e.progress ?? 0, size: "small", style: { maxWidth: 200 } }),
            e.status !== "running" && e.status !== "pending" && "-"
          ] }),
          /* @__PURE__ */ t.jsx(r.Item, { label: a("creatorId", { defaultValue: "Creator" }), children: e.creator || "-" }),
          /* @__PURE__ */ t.jsx(r.Item, { label: a("createdAt", { defaultValue: "Created At" }), children: e.created_at ? p(e.created_at) : "-" }),
          /* @__PURE__ */ t.jsx(r.Item, { label: a("startedAt", { defaultValue: "Started At" }), children: e.started_at ? p(e.started_at) : "-" }),
          /* @__PURE__ */ t.jsx(r.Item, { label: a("finishedAt", { defaultValue: "Finished At" }), children: e.finished_at ? p(e.finished_at) : "-" }),
          e.error && /* @__PURE__ */ t.jsx(r.Item, { label: a("error", { defaultValue: "Error" }), children: /* @__PURE__ */ t.jsx("pre", { style: { margin: 0, whiteSpace: "pre-wrap", color: "var(--ant-color-error)" }, children: e.error }) }),
          e.result && /* @__PURE__ */ t.jsx(r.Item, { label: a("result", { defaultValue: "Result" }), children: /* @__PURE__ */ t.jsx("pre", { style: { margin: 0, whiteSpace: "pre-wrap", maxHeight: 200, overflow: "auto" }, children: e.result }) })
        ] }),
        s && /* @__PURE__ */ t.jsx(
          E,
          {
            taskId: s,
            poll: e.status === "running" || e.status === "pending"
          }
        ),
        e.artifact_file_key && /* @__PURE__ */ t.jsx(o, { children: /* @__PURE__ */ t.jsx(n, { type: "primary", icon: /* @__PURE__ */ t.jsx(A, {}), onClick: V, children: a("downloadArtifact", { defaultValue: "Download artifact" }) }) }),
        /* @__PURE__ */ t.jsxs(o, { wrap: !0, children: [
          b && /* @__PURE__ */ t.jsx(f, { permission: "task:cancel", children: /* @__PURE__ */ t.jsx(n, { icon: /* @__PURE__ */ t.jsx(S, {}), onClick: k, children: a("cancel", { defaultValue: "Cancel" }) }) }),
          w && /* @__PURE__ */ t.jsx(f, { permission: "task:retry", children: /* @__PURE__ */ t.jsx(n, { icon: /* @__PURE__ */ t.jsx(F, {}), onClick: y, children: a("retry", { defaultValue: "Retry" }) }) }),
          /* @__PURE__ */ t.jsx(f, { permission: "task:delete", children: /* @__PURE__ */ t.jsx(
            $,
            {
              actions: [
                {
                  key: "delete",
                  label: a("delete", { defaultValue: "Delete" }),
                  icon: /* @__PURE__ */ t.jsx(R, {}),
                  danger: !0,
                  confirm: {
                    title: a("deleteConfirm", { defaultValue: "Delete this task?" }),
                    onConfirm: g
                  }
                }
              ]
            }
          ) })
        ] })
      ] })
    }
  );
};
export {
  Q as default
};
