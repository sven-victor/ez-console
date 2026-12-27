import{b9 as C,u as E,m as L,r as n,j as e,R as x,al as R,a as c,T as b,a0 as q,B as w,_ as d,$ as j,bb as y,b as B}from"./vendor.JAAaUPVJ.js";import{a as _}from"./index.PJsHudmU.js";import{A as F}from"./client.B_-yKp17.js";import{L as z,e as Y,g as $}from"./components.DJvYyNE6.js";import{b as G}from"./contexts.DJB2_9Gv.js";import"./vite.CnSqVV0U.js";import"./lodash.Bb75kzRV.js";import"./highlight.DHmnecVl.js";import"./ai.Ccbz8gXZ.js";import"./authorization.6T83GVbZ.js";import"./base.CMp38q_F.js";import"./inbox.s5hazDyd.js";import"./mcp.CJZgS1mr.js";import"./oauth.DH4bDBo8.js";import"./system.BiA69fRr.js";import"./tasks.EHt5wOpZ.js";import"./ai-chat-layout.B2gXphnI.js";import"./ant-design-x.DstHRRXA.js";import"./mermaid.DZ7wGgUE.js";import"./highlighter.Cxc3q81-.js";import"./refractor.C58rGr2X.js";const{Title:M}=b,U=B(({css:a,isDarkMode:s})=>({container:a`
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    ${s?a`
      background: #424242;
    `:a`
      background: #f0f2f5;
    `}
  `,card:a`
    width: 400px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  `,languageSwitch:a`
    position: absolute;
    top: 0;
    right: 30px;
  `,themeSwitch:a`
    position: absolute;
    top: 0;
    right: 0;
  `,titleArea:a`
    text-align: center;
    margin-bottom: 20px;
  `,errorAlert:a`
    margin-bottom: 20px;
  `})),me=({transformLangConfig:a})=>{const{styles:s}=U(),[p]=C(),{t,i18n:f}=E(),S=L(),{siteConfig:r,loading:V,error:l}=G(),[m]=n.useState(p.get("token")),[A,g]=n.useState(!1),[h,u]=n.useState(p.get("token")?null:t("activate.invalidToken",{defaultValue:"Invalid or expired activation link"})),[P,N]=n.useState(!1),[T,k]=n.useState("");n.useEffect(()=>{var i,o;r&&(k(((i=r.name_i18n)==null?void 0:i[f.language])||r.name||""),window.document.title=r.name,(o=document.getElementById("site-icon"))==null||o.setAttribute("href",r.logo||""))},[r,f.language]);const I=async i=>{if(!m){u(t("activate.invalidToken",{defaultValue:"Invalid or expired activation link"}));return}try{g(!0),u(null),await _.authorization.activateUser({token:m,password:i.password}),N(!0)}catch(o){o instanceof F?u(t("activate.error",{defaultValue:"Activation failed: {{error}}",error:o.message})):u(t("activate.error",{defaultValue:"Activation failed"}))}finally{g(!1)}};return V?e.jsx(z,{}):r?e.jsx("div",{className:"activate-page",children:e.jsx("div",{className:c(s.container,"activate-page-container"),children:e.jsxs(R,{className:c(s.card,"activate-page-card"),children:[e.jsx("div",{className:c(s.languageSwitch,"language-switch"),children:e.jsx(Y,{transformLangConfig:a})}),e.jsx("div",{className:c(s.themeSwitch,"theme-switch"),children:e.jsx($,{})}),e.jsxs("div",{className:c(s.titleArea,"activate-page-title"),children:[e.jsx(M,{level:2,children:T}),e.jsx("p",{children:t("activate.subtitle",{defaultValue:"Activate your account"})})]}),h&&e.jsx(q,{className:c(s.errorAlert,"activate-page-error"),message:h,type:"error",showIcon:!0}),P?e.jsx(x,{status:"success",title:t("activate.success",{defaultValue:"Account activated successfully"}),subTitle:t("activate.successSubtitle",{defaultValue:"Your account has been activated. You can now log in."}),extra:e.jsx(w,{type:"primary",onClick:()=>{S("/login")},children:t("activate.goToLogin",{defaultValue:"Go to Login"})})}):e.jsxs(d,{name:"activate",onFinish:I,size:"large",className:"activate-page-form",children:[e.jsx("div",{style:{marginBottom:16},children:e.jsx(b.Text,{type:"secondary",children:t("activate.description",{defaultValue:"Please set a password to activate your account."})})}),e.jsx(d.Item,{name:"password",rules:[{required:!0,message:t("activate.passwordRequired",{defaultValue:"Password is required"})}],children:e.jsx(j.Password,{prefix:e.jsx(y,{}),placeholder:t("activate.newPassword",{defaultValue:"New Password"}),autoComplete:"new-password"})}),e.jsx(d.Item,{name:"confirm_password",dependencies:["password"],rules:[{required:!0,message:t("activate.confirmPasswordRequired",{defaultValue:"Please confirm your password"})},({getFieldValue:i})=>({validator(o,v){return!v||i("password")===v?Promise.resolve():Promise.reject(new Error(t("activate.passwordMismatch",{defaultValue:"Passwords do not match"})))}})],children:e.jsx(j.Password,{prefix:e.jsx(y,{}),placeholder:t("activate.confirmPassword",{defaultValue:"Confirm Password"}),autoComplete:"new-password"})}),e.jsx(d.Item,{children:e.jsx(w,{type:"primary",htmlType:"submit",loading:A,block:!0,disabled:!m,children:t("activate.activateButton",{defaultValue:"Activate Account"})})})]})]})})}):e.jsx(x,{status:"500",title:"500",subTitle:t("login.fetchSiteConfigError",{defaultValue:"Failed to fetch site config: {{error}}",error:(l==null?void 0:l.message)||l})})};export{me as default};
