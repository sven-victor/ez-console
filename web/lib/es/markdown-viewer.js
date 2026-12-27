import { j as n } from "./vendor.js";
import { XMarkdown as c } from "@ant-design/x-markdown";
import { Mermaid as g, CodeHighlighter as h } from "@ant-design/x";
/* empty css             */
import m from "classnames";
import { useThemeMode as d, createStyles as p } from "antd-style";
import { o as u, a as k } from "./highlighter.js";
const w = p(({ css: e }) => ({
  viewer: e`
    /* The light markdown theme excludes "-highlightCode-code", but CodeHighlighter
       uses ant-codeHighlighter-code, so fenced blocks pick up pre/code theme rules.
       Reset those so skill preview matches AI chat bubbles. */
    &.x-markdown-light .ant-codeHighlighter pre code,
    &.x-markdown-dark .ant-codeHighlighter pre code {
      background: transparent !important;
      color: unset !important;
      padding: 0;
      margin: 0;
    }
  `
})), f = (e) => {
  var i;
  const { className: r, children: o } = e, t = ((i = r == null ? void 0 : r.match(/language-(\w+)/)) == null ? void 0 : i[1]) || "", { isDarkMode: a } = d(), s = a ? u : k;
  return typeof o != "string" ? null : t === "mermaid" ? /* @__PURE__ */ n.jsx(g, { children: o }) : /* @__PURE__ */ n.jsx(
    h,
    {
      highlightProps: {
        style: {
          ...s,
          'pre[class*="language-"]': {
            ...s['pre[class*="language-"]'],
            margin: 0,
            borderRadius: 0
          }
        }
      },
      lang: t,
      children: o
    }
  );
}, C = ({
  content: e,
  className: r,
  style: o,
  paragraphTag: t = "div",
  rootClassName: a,
  components: s = { code: f }
}) => {
  const { isDarkMode: i } = d(), { styles: l } = w();
  return /* @__PURE__ */ n.jsx(
    c,
    {
      content: e,
      className: m(r, l.viewer, i ? "x-markdown-dark" : "x-markdown-light"),
      style: o,
      components: s,
      paragraphTag: t,
      rootClassName: a
    }
  );
};
export {
  f as Code,
  C as default
};
