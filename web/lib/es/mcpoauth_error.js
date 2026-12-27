import { j as r } from "./vendor.js";
import { Result as i } from "antd";
import { useTranslation as o } from "react-i18next";
import { createStyles as a } from "antd-style";
const n = a(({ css: t, isDarkMode: e }) => ({
  container: t`
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    ${e ? t`
      background: #424242;
    ` : t`
      background: #f0f2f5;
    `}
  `
})), m = () => {
  const { t } = o(), { styles: e } = n();
  return /* @__PURE__ */ r.jsx("div", { className: e.container, children: /* @__PURE__ */ r.jsx(
    i,
    {
      status: "error",
      title: t("mcpOAuth.errorTitle", { defaultValue: "Authorization request invalid" }),
      subTitle: t("mcpOAuth.invalidRequest", { defaultValue: "The authorization request is invalid." })
    }
  ) });
};
export {
  m as default
};
