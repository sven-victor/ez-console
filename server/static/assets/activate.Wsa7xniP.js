import{bc as C,u as E,m as L,r as n,j as e,R as x,ap as R,a as c,T as b,a5 as q,B as w,a4 as d,_ as j,be as y,b as B}from"./vendor.DGdu1418.js";import{a as _}from"./index.Dyq6e_Ma.js";import{A as F}from"./client.BhIKjSh3.js";import{L as z,e as Y,g as G}from"./components.CkpeOlg7.js";import{b as M}from"./contexts.tcpiIyy5.js";import"./vite.CnSqVV0U.js";import"./lodash.Bb75kzRV.js";import"./highlight.DHmnecVl.js";import"./ai.D3-5bdHo.js";import"./authorization.BGjcDxUr.js";import"./base.BpyohuVF.js";import"./inbox.iB_3SLAR.js";import"./mcp.CglD8e-9.js";import"./oauth.DdihvRvC.js";import"./search.B0l4HyC1.js";import"./system.ZyQrekYj.js";import"./tasks.DHrgx69G.js";import"./search_context.CmY9Y8wM.js";import"./nav_index.C0wUhl8H.js";import"./merge.CGh6RPME.js";import"./recent.DusS36Qv.js";import"./registry.BwwbFytE.js";import"./ai-chat-layout.BLIVhZ_0.js";import"./ant-design-x.CyLSKnGq.js";import"./mermaid.Br3dVhQa.js";import"./highlighter.CuVVANBz.js";import"./refractor.CuQZ6Zca.js";const{Title:U}=b,$=B(({css:a,isDarkMode:r})=>({container:a`
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    ${r?a`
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
  `})),xe=({transformLangConfig:a})=>{const{styles:r}=$(),[p]=C(),{t,i18n:f}=E(),S=L(),{siteConfig:s,loading:V,error:l}=M(),[m]=n.useState(p.get("token")),[A,g]=n.useState(!1),[h,u]=n.useState(p.get("token")?null:t("activate.invalidToken",{defaultValue:"Invalid or expired activation link"})),[P,N]=n.useState(!1),[T,k]=n.useState("");n.useEffect(()=>{var i,o;s&&(k(((i=s.name_i18n)==null?void 0:i[f.language])||s.name||""),window.document.title=s.name,(o=document.getElementById("site-icon"))==null||o.setAttribute("href",s.logo||""))},[s,f.language]);const I=async i=>{if(!m){u(t("activate.invalidToken",{defaultValue:"Invalid or expired activation link"}));return}try{g(!0),u(null),await _.authorization.activateUser({token:m,password:i.password}),N(!0)}catch(o){o instanceof F?u(t("activate.error",{defaultValue:"Activation failed: {{error}}",error:o.message})):u(t("activate.error",{defaultValue:"Activation failed"}))}finally{g(!1)}};return V?e.jsx(z,{}):s?e.jsx("div",{className:"activate-page",children:e.jsx("div",{className:c(r.container,"activate-page-container"),children:e.jsxs(R,{className:c(r.card,"activate-page-card"),children:[e.jsx("div",{className:c(r.languageSwitch,"language-switch"),children:e.jsx(Y,{transformLangConfig:a})}),e.jsx("div",{className:c(r.themeSwitch,"theme-switch"),children:e.jsx(G,{})}),e.jsxs("div",{className:c(r.titleArea,"activate-page-title"),children:[e.jsx(U,{level:2,children:T}),e.jsx("p",{children:t("activate.subtitle",{defaultValue:"Activate your account"})})]}),h&&e.jsx(q,{className:c(r.errorAlert,"activate-page-error"),message:h,type:"error",showIcon:!0}),P?e.jsx(x,{status:"success",title:t("activate.success",{defaultValue:"Account activated successfully"}),subTitle:t("activate.successSubtitle",{defaultValue:"Your account has been activated. You can now log in."}),extra:e.jsx(w,{type:"primary",onClick:()=>{S("/login")},children:t("activate.goToLogin",{defaultValue:"Go to Login"})})}):e.jsxs(d,{name:"activate",onFinish:I,size:"large",className:"activate-page-form",children:[e.jsx("div",{style:{marginBottom:16},children:e.jsx(b.Text,{type:"secondary",children:t("activate.description",{defaultValue:"Please set a password to activate your account."})})}),e.jsx(d.Item,{name:"password",rules:[{required:!0,message:t("activate.passwordRequired",{defaultValue:"Password is required"})}],children:e.jsx(j.Password,{prefix:e.jsx(y,{}),placeholder:t("activate.newPassword",{defaultValue:"New Password"}),autoComplete:"new-password"})}),e.jsx(d.Item,{name:"confirm_password",dependencies:["password"],rules:[{required:!0,message:t("activate.confirmPasswordRequired",{defaultValue:"Please confirm your password"})},({getFieldValue:i})=>({validator(o,v){return!v||i("password")===v?Promise.resolve():Promise.reject(new Error(t("activate.passwordMismatch",{defaultValue:"Passwords do not match"})))}})],children:e.jsx(j.Password,{prefix:e.jsx(y,{}),placeholder:t("activate.confirmPassword",{defaultValue:"Confirm Password"}),autoComplete:"new-password"})}),e.jsx(d.Item,{children:e.jsx(w,{type:"primary",htmlType:"submit",loading:A,block:!0,disabled:!m,children:t("activate.activateButton",{defaultValue:"Activate Account"})})})]})]})})}):e.jsx(x,{status:"500",title:"500",subTitle:t("login.fetchSiteConfigError",{defaultValue:"Failed to fetch site config: {{error}}",error:(l==null?void 0:l.message)||l})})};export{xe as default};
