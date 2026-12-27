import{u as i,j as r,R as a,b as s}from"./vendor.DGdu1418.js";import"./vite.CnSqVV0U.js";import"./lodash.Bb75kzRV.js";import"./highlight.DHmnecVl.js";const n=s(({css:t,isDarkMode:e})=>({container:t`
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    ${e?t`
      background: #424242;
    `:t`
      background: #f0f2f5;
    `}
  `})),d=()=>{const{t}=i(),{styles:e}=n();return r.jsx("div",{className:e.container,children:r.jsx(a,{status:"error",title:t("mcpOAuth.errorTitle",{defaultValue:"Authorization request invalid"}),subTitle:t("mcpOAuth.invalidRequest",{defaultValue:"The authorization request is invalid."})})})};export{d as default};
