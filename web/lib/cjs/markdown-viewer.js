"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const a=require("./vendor.js"),u=require("@ant-design/x-markdown"),c=require("@ant-design/x");;/* empty css              */const m=require("classnames"),d=require("antd-style"),l=require("./highlighter.js"),p=d.createStyles(({css:e})=>({viewer:e`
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
  `})),g=e=>{var i;const{className:r,children:t}=e,o=((i=r==null?void 0:r.match(/language-(\w+)/))==null?void 0:i[1])||"",{isDarkMode:n}=d.useThemeMode(),s=n?l.oneDark:l.oneLight;return typeof t!="string"?null:o==="mermaid"?a.jsxRuntimeExports.jsx(c.Mermaid,{children:t}):a.jsxRuntimeExports.jsx(c.CodeHighlighter,{highlightProps:{style:{...s,'pre[class*="language-"]':{...s['pre[class*="language-"]'],margin:0,borderRadius:0}}},lang:o,children:t})},k=({content:e,className:r,style:t,paragraphTag:o="div",rootClassName:n,components:s={code:g}})=>{const{isDarkMode:i}=d.useThemeMode(),{styles:h}=p();return a.jsxRuntimeExports.jsx(u.XMarkdown,{content:e,className:m(r,h.viewer,i?"x-markdown-dark":"x-markdown-light"),style:t,components:s,paragraphTag:o,rootClassName:n})};exports.Code=g;exports.default=k;
