"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const r=require("./vendor.js"),n=require("antd"),i=require("react-i18next"),s=require("antd-style"),u=s.createStyles(({css:e,isDarkMode:t})=>({container:e`
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    ${t?e`
      background: #424242;
    `:e`
      background: #f0f2f5;
    `}
  `})),a=()=>{const{t:e}=i.useTranslation(),{styles:t}=u();return r.jsxRuntimeExports.jsx("div",{className:t.container,children:r.jsxRuntimeExports.jsx(n.Result,{status:"error",title:e("mcpOAuth.errorTitle",{defaultValue:"Authorization request invalid"}),subTitle:e("mcpOAuth.invalidRequest",{defaultValue:"The authorization request is invalid."})})})};exports.default=a;
