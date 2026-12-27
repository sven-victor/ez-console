const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/json-schema-config-form.DQE9ZfKu.js","assets/vendor.DGdu1418.js","assets/vite.CnSqVV0U.js","assets/lodash.Bb75kzRV.js","assets/highlight.DHmnecVl.js","assets/vendor.CfZ7kyuK.css","assets/codemirror.AwSr2kIP.js","assets/index.Dyq6e_Ma.js","assets/ai.D3-5bdHo.js","assets/client.BhIKjSh3.js","assets/base.BpyohuVF.js","assets/authorization.BGjcDxUr.js","assets/inbox.iB_3SLAR.js","assets/mcp.CglD8e-9.js","assets/oauth.DdihvRvC.js","assets/search.B0l4HyC1.js","assets/system.ZyQrekYj.js","assets/tasks.DHrgx69G.js","assets/contexts.tcpiIyy5.js","assets/search_context.CmY9Y8wM.js","assets/nav_index.C0wUhl8H.js","assets/merge.CGh6RPME.js","assets/recent.DusS36Qv.js","assets/registry.BwwbFytE.js","assets/ai-chat-layout.BLIVhZ_0.js","assets/ant-design-x.CyLSKnGq.js","assets/mermaid.Br3dVhQa.js","assets/highlighter.CuVVANBz.js","assets/refractor.CuQZ6Zca.js","assets/ant-design-x.C_nN0z_s.css","assets/index.CiFTqlrA.css"])))=>i.map(i=>d[i]);
import{j as n,S as ze,u as U,R as Mt,N as un,D as pt,a as F,b as oe,A as Ur,r as p,I as Or,U as Wr,M as Ye,d as ce,P as Nn,e as Hr,f as Kr,L as Ne,g as qr,h as Rn,i as Jr,k as Yr,l as Mn,m as Bt,n as Xr,o as Gr,T as ue,B as V,p as Qr,q as me,s as Zr,t as ei,v as se,w as Xe,x as Lt,y as Et,z as Ln,C as We,E as Ve,F as ti,G as En,H as Fn,J as He,K as Pe,O as Ft,Q as $n,V as ni,W as ri,X as ii,Y as mt,Z as ai,_ as ie,$ as rt,a0 as si,a1 as oi,a2 as li,a3 as ke,a4 as W,a5 as Oe,a6 as $t,a7 as ci,a8 as di,a9 as ui,aa as pi,ab as An,ac as mi,ad as hi,ae as fi,af as xi,ag as gi,ah as yi,ai as Ut,aj as Ot,ak as bi,al as wi,am as ji,an as vi,ao as ki,ap as At,aq as Si,ar as Be,as as Ci,at as Pn,au as Ii,av as Ti,aw as kt,ax as Ni,ay as Ri,az as it,aA as Mi,aB as Li,aC as Ei,aD as Dn,aE as Fi,aF as $i}from"./vendor.DGdu1418.js";import{u as Wt,a as zn,b as Ht,c as Ai,d as Pi}from"./contexts.tcpiIyy5.js";import{g as Di,i as zi,a as Vi,b as _i,f as ht,c as Bi,t as Ui,d as Oi,e as Wi,A as ye,h as Hi,j as Ki,r as qi,k as Ji}from"./base.BpyohuVF.js";import{a as J}from"./index.Dyq6e_Ma.js";import{A as Yi,a as Xi}from"./ai-chat-layout.BLIVhZ_0.js";import{u as Vn,s as Gi}from"./search_context.CmY9Y8wM.js";import{b as St,A as _n}from"./client.BhIKjSh3.js";import{f as Qi}from"./lodash.Bb75kzRV.js";import{_ as Bn}from"./vite.CnSqVV0U.js";import{X as Zi}from"./ant-design-x.CyLSKnGq.js";const at=({style:t,size:e="large"})=>n.jsx("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",height:"100vh",width:"100%",...t},children:n.jsx(ze,{size:e})}),ho=({element:t,requiredPermission:e,requiredPermissions:i})=>{const{t:r}=U(),{user:a,loading:s,error:l}=Wt(),{hasPermission:c,hasAllPermissions:u}=zn();return s?n.jsx(at,{}):l?l.code==="E4011"?n.jsx(at,{}):n.jsx(Mt,{status:"500",title:"500",subTitle:r("login.fetchCurrentUserError",{defaultValue:"Failed to fetch current user: {{error}}",error:(l==null?void 0:l.message)||l})}):a?e&&!c(e)?n.jsx(un,{to:"/forbidden",replace:!0}):i&&!u(i)?n.jsx(un,{to:"/forbidden",replace:!0}):t:(window.location.href=Di("/login?redirect="+encodeURIComponent(window.location.href)),null)},ea=oe(({token:t,css:e})=>({container:e`
      ${e`
        @media screen and (max-width: ${t.screenXS}px) {
          width: 100% !important;
          > * {
            border-radius: 0 !important;
          }
        }
      `}
    > *{
      background-color: ${t.colorBgElevated};
      border-radius: 4px;
      box-shadow: ${t.boxShadowTertiary};
    }
    `,iconStyle:{cursor:"pointer",padding:"12px",display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:18,verticalAlign:"middle","&:hover":{color:t.colorPrimaryTextHover}}})),Ge=({overlayClassName:t,overlay:e,hidden:i,children:r,...a})=>{const{styles:s}=ea();return i?n.jsx(n.Fragment,{}):n.jsx(pt,{popupRender:e,overlayClassName:F(s.container,t),...a,children:n.jsx("span",{className:s.iconStyle,children:r})})},ta=()=>n.jsxs("svg",{viewBox:"0 0 24 24",focusable:"false",width:"1em",height:"1em",fill:"currentColor","aria-hidden":"true",children:[n.jsx("path",{d:"M0 0h24v24H0z",fill:"none"}),n.jsx("path",{d:"M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z ",className:"css-c4d79v"})]}),na=oe(()=>({menuItemStyle:{minWidth:"160px"},menuItemIconStyle:{marginRight:"8px"}})),Un=[{lang:"en-US",label:"English",icon:"🇺🇸"},{lang:"sv-SE",label:"Svenska",icon:"🇸🇪"},{lang:"ar-AE",label:"العربية",icon:"🇦🇪"},{lang:"de-DE",label:"Deutsch",icon:"🇩🇪"},{lang:"es-ES",label:"Español",icon:"🇪🇸"},{lang:"fr-FR",label:"Français",icon:"🇫🇷"},{lang:"zh-CN",label:"中文",icon:"🇨🇳"}],fo=({transformLangConfig:t=i=>i,className:e})=>{const{i18n:i}=U(),{styles:r}=na(),a=l=>{i.changeLanguage(l)},s={selectedKeys:[i.language],onClick:l=>{a(l.key)},items:t(Un).map(l=>({key:l.lang,className:r.menuItemStyle,label:n.jsxs(n.Fragment,{children:[n.jsx("span",{role:"img","aria-label":(l==null?void 0:l.label)||"en-US",className:r.menuItemIconStyle,children:(l==null?void 0:l.icon)||"🌐"}),(l==null?void 0:l.label)||"en-US"]})}))};return n.jsx(Ge,{className:e,menu:s,children:n.jsx(ta,{})})},ra=oe(({css:t})=>({avatarItem:t`
    :hover {
      background: rgba(0, 0, 0, 0.12);
    }
    padding: 5px;
  `})),Kt=t=>Qi(t)&&t.match(/^[-_a-zA-Z0-9]+$/)?St.endsWith("/")?St+`files/${t}`:St+`/files/${t}`:t,pn=({src:t,fallback:e,...i})=>n.jsx(Ur,{src:Kt(t),icon:e,...i}),ia=({onChange:t,shape:e="square"})=>{const[i,r]=p.useState([]),{styles:a}=ra(),[s,l]=p.useState(!1),[c,u]=p.useState(!0),[d,x]=p.useState(0),{run:f,loading:m}=ce(()=>J.base.listFiles({current:d+1,page_size:40,file_type:"avatar",access:"public",search:""}),{manual:!0,onSuccess:({data:g})=>{console.log(g),r([...i,...g]),u(g.length===40),x(d+1)}}),j=()=>{u(!0),x(0),r([])};return n.jsx(Nn,{style:{zIndex:1e3},onOpenChange:g=>{l(g),g?f():j()},open:s,content:n.jsx("div",{style:{width:360,height:200},children:n.jsx("div",{id:"iconsScrollableDiv",style:{height:"100%",overflow:"auto"},children:n.jsx(Kr,{dataLength:i.length,next:()=>{f()},hasMore:c,loader:n.jsx(Jr,{avatar:!0,paragraph:{rows:1},active:!0}),endMessage:n.jsx(Rn,{plain:!0,children:"End"}),scrollableTarget:"iconsScrollableDiv",children:n.jsx(Ne,{grid:{gutter:16,column:8},dataSource:i,style:{margin:"0 8px"},loading:m,renderItem:({id:g})=>n.jsx("div",{className:a.avatarItem,onClick:I=>{I.stopPropagation(),t==null||t(g),l(!1),j()},children:n.jsx(qr,{src:Kt(g),placeholder:n.jsx(ze,{size:"default"}),preview:!1})})})})})}),placement:"bottom",trigger:"hover",children:n.jsx(Hr,{shape:e,style:{width:112,height:112,placeContent:"center"}})})},aa=({value:t,onChange:e,shape:i,...r})=>{const[a,s]=p.useState(void 0),[l,c]=p.useState(!1),[u,d]=p.useState(void 0),x=async f=>{c(!0),d(f.url??f.preview)};return p.useEffect(()=>{s(t?{uid:t,name:t,url:Kt(t)}:void 0)},[t]),n.jsxs(n.Fragment,{children:[n.jsx(Or,{beforeCrop:async f=>{if(f.type==="image/svg+xml"){const m=await J.base.uploadFile({type:"avatar"},f);return m.length>0&&(e==null||e(m[0].id)),!1}return!0},children:n.jsx(Wr,{customRequest:async f=>{var j,g;const m=await J.base.uploadFile({type:"avatar",access:"public"},f.file);m.length>0?((j=f.onSuccess)==null||j.call(f,m[0].id),e==null||e(m[0].id)):(g=f.onError)==null||g.call(f,new Error("Upload file failed"))},listType:"picture-card",onPreview:x,maxCount:1,onChange:({file:f})=>{switch(f.status){case"removed":e==null||e(void 0);break;case"done":break;default:s(f);break}},fileList:a?[a]:[],...r,children:a?void 0:n.jsx(ia,{shape:i,onChange:e})})}),n.jsx(Ye,{getContainer:".site-layout",open:l,footer:null,onCancel:()=>c(!1),children:n.jsx("img",{style:{width:"100%"},src:u})})]})},xo=({className:t,align:e,getPopupContainer:i})=>{const{t:r}=U("common"),{user:a}=Wt(),{currentOrgId:s,setCurrentOrgId:l}=Ht(),c=(a==null?void 0:a.organizations)||[],u=m=>{l(m),window.location.reload()};if(c.length===0)return null;const d=c.find(m=>m.id===s),x=d?d.name:r("organization.global",{defaultValue:"Global"}),f=[...c.map(m=>({key:m.id,label:n.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[n.jsx("span",{children:m.name}),s===m.id&&n.jsx(Yr,{})]}),onClick:()=>u(m.id)}))];return n.jsxs(Ge,{className:t,align:e,getPopupContainer:i,menu:{items:f,selectedKeys:s?[s]:[""]},children:[n.jsx(Mn,{style:{marginRight:4}}),n.jsx("span",{style:{height:"1em",lineHeight:"1em",marginLeft:"5px"},children:x})]})},sa={pending:"default",running:"processing",success:"success",failed:"error",cancelled:"default"},go=({className:t})=>{const{t:e}=U("task"),i=Bt(),{user:r}=Ai(),{tasksDropdownOpen:a,setTasksDropdownOpen:s,tasks:l,setTasks:c}=Ht(),{runAsync:u,loading:d}=ce(async()=>J.tasks.listUserTasks({}),{onSuccess:m=>{zi(l,m,(j,g)=>j.id===g.id&&j.status===g.status&&j.progress===g.progress)||c(m)},pollingInterval:a?3e3:6e4,ready:!!r,refreshDeps:[r]});p.useEffect(()=>{a&&u()},[a]);const x=async m=>{const j=await J.base.downloadFile({fileKey:m},{params:{method:"sign"}}),g=`/api/files/${m}?signature=${j.signature}&expires=${j.expires}`;window.open(g,"_blank")},f=()=>n.jsxs("div",{style:{width:520,maxHeight:500,overflow:"auto",padding:8},children:[n.jsx(Ne,{size:"small",dataSource:l,loading:d,renderItem:m=>n.jsx(Ne.Item,{extra:n.jsx(me,{color:sa[m.status],style:{marginLeft:6},children:e(`status.${m.status}`,{defaultValue:m.status})}),actions:[m.artifact_file_key&&n.jsx(V,{type:"text",size:"small",icon:n.jsx(Qr,{}),onClick:()=>x(m.artifact_file_key)})].filter(Boolean),children:n.jsx(Ne.Item.Meta,{title:n.jsx("span",{style:{fontSize:13},children:n.jsxs(ue.Text,{ellipsis:{tooltip:!0},children:[e(`type.${m.type}`,{defaultValue:m.type})," ",m.artifact_file_name&&`- ${m.artifact_file_name}`]})}),description:(m.status==="running"||m.status==="pending")&&n.jsx(Gr,{percent:m.progress??0,size:"small",style:{marginTop:4}})})},m.id)}),n.jsx("div",{style:{borderTop:"1px solid #f0f0f0",paddingTop:8,marginTop:8,textAlign:"center"},children:n.jsx(V,{type:"link",size:"small",onClick:()=>i("/tasks"),children:e("more",{defaultValue:"More"})})})]});return!l||l.length===0?null:n.jsxs(Ge,{className:t,overlay:f,placement:"bottomRight",open:a,onOpenChange:s,children:[n.jsx(Xr,{style:{marginRight:4}}),n.jsx("span",{style:{height:"1em",lineHeight:"1em",marginLeft:2},children:e("tasks",{defaultValue:"Tasks"})})]})},oa=20,yo=({className:t})=>{const{t:e}=U("inbox"),i=Bt(),{user:r}=Wt(),{inboxUnreadCount:a,inboxRevision:s,setInboxUnreadCount:l,bumpInboxRevision:c}=Ht(),[u,d]=p.useState(!1),{data:x=[],loading:f,run:m}=ce(async()=>(await J.inbox.listInboxMessages({current:1,page_size:oa})).data??[],{ready:!!r,refreshDeps:[r==null?void 0:r.id,s]}),j=async L=>{await J.inbox.markInboxMessageRead({id:L}),c(),m()},g=async()=>{await J.inbox.markAllInboxMessagesRead(),l(0),c(),m()},I=()=>n.jsxs("div",{style:{width:420,maxHeight:500,overflow:"auto",padding:8},children:[n.jsx(Ne,{size:"small",dataSource:x,loading:f,locale:{emptyText:e("empty",{defaultValue:"No messages"})},renderItem:L=>{const w=Vi(L);return n.jsx(Ne.Item,{style:{cursor:w?"pointer":"default"},onClick:()=>{w&&j(L.id)},children:n.jsx(Ne.Item.Meta,{title:n.jsx(ue.Text,{strong:w,ellipsis:{tooltip:!0},children:Bi(e,L)}),description:n.jsxs(se,{direction:"vertical",size:0,style:{width:"100%"},children:[n.jsx(ue.Text,{type:"secondary",ellipsis:{tooltip:!0},children:_i(e,L)}),n.jsx(ue.Text,{type:"secondary",style:{fontSize:12},children:L.created_at?ht(L.created_at):""})]})})},L.id)}}),n.jsxs("div",{style:{borderTop:"1px solid #f0f0f0",paddingTop:8,marginTop:8,display:"flex",justifyContent:"space-between"},children:[n.jsx(V,{type:"link",size:"small",disabled:a<=0,onClick:()=>void g(),children:e("markAllRead",{defaultValue:"Mark all as read"})}),n.jsx(V,{type:"link",size:"small",onClick:()=>{d(!1),i("/inbox")},children:e("viewAll",{defaultValue:"View all"})})]})]});return n.jsx(Ge,{className:t,overlay:I,placement:"bottomRight",open:u,onOpenChange:d,children:n.jsx(Zr,{count:a,size:"small",overflowCount:99,children:n.jsx(ei,{style:{marginRight:4,height:18,width:18,fontSize:18}})})})},bo=({className:t})=>{const{t:e}=U("common"),{themeMode:i,setThemeMode:r}=Xe();return n.jsx(Ge,{className:t,menu:{items:[{key:"light",label:n.jsxs("span",{children:[n.jsx(Lt,{})," ",e("light",{defaultValue:"Light Mode"})]})},{key:"dark",label:n.jsxs("span",{children:[n.jsx(Et,{})," ",e("dark",{defaultValue:"Dark Mode"})]})}],onClick:({key:a})=>{r(a)},selectedKeys:[i]},children:i==="light"?n.jsx(Lt,{}):n.jsx(Et,{})},"theme-switch")},la=oe(({token:t,css:e})=>({root:e`
    width: 4px;
    align-self: stretch;
    cursor: col-resize;
    position: relative;
    flex-shrink: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: ${t.controlItemBgHover};
    transition: background-color 0.2s ease;

    &:hover {
      background-color: ${t.controlItemBgActive};
    }
    &:active {
      background-color: ${t.controlItemBgActiveHover};
    }
  `,grip:e`
    width: 2px;
    height: 40px;
    border-radius: 2px;
    background-color: ${t.colorFill};
    opacity: 0.85;
    transition: opacity 0.2s ease, background-color 0.2s ease;
    pointer-events: none;
  `,gripHover:e`
    background-color: ${t.colorBgContainer};
    opacity: 1;
  `,gripDragging:e`
    background-color: ${t.colorTextLightSolid};
    opacity: 1;
  `})),wo=({onResize:t,minWidth:e=300,maxWidth:i=window.innerWidth*.5,rootClassName:r=""})=>{const{styles:a}=la(),[s,l]=p.useState(!1),c=p.useCallback(x=>{x.preventDefault(),l(!0)},[]),u=p.useCallback(x=>{if(!s)return;const f=window.innerWidth-x.clientX,m=Math.max(e,Math.min(i,f));t(m)},[s,e,i,t]),d=p.useCallback(()=>{l(!1)},[]);return p.useEffect(()=>{if(s)return document.addEventListener("mousemove",u),document.addEventListener("mouseup",d),document.body.style.cursor="col-resize",document.body.style.userSelect="none",()=>{document.removeEventListener("mousemove",u),document.removeEventListener("mouseup",d),document.body.style.cursor="",document.body.style.userSelect=""}},[s,u,d]),n.jsx("div",{onMouseDown:c,className:F(a.root,r),children:n.jsx("div",{className:F(a.grip)})})},De=40,ca=28,da=6,On="ai-chat-float-pos",ua=oe(({token:t,css:e})=>({root:e`
    position: fixed;
    z-index: 1050;
    width: ${De}px;
    height: ${De}px;
    padding: 0;
    margin: 0;
    border: none;
    background: transparent;
    appearance: none;
    -webkit-appearance: none;
    touch-action: none;
    user-select: none;
    cursor: grab;
    transition: transform 0.28s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s ease;

    &:hover,
    &:focus,
    &:active,
    &:focus-visible {
      background: transparent;
      outline: none;
      box-shadow: none;
    }

    &:active {
      cursor: grabbing;
    }
  `,dragging:e`
    transition: none;
    cursor: grabbing;
    z-index: 1100;
  `,docked:e`
    &:hover,
    &:focus-visible {
      transform: translate(0, 0) rotate(0deg) !important;
    }
  `,dockLeft:e`
    transform: translateX(calc(-30% - 2px)) rotate(32deg);
  `,dockRight:e`
    transform: translateX(calc(30% + 2px)) rotate(-32deg);
  `,dockTop:e`
    transform: translateY(calc(-40% - 2px)) rotate(180deg);
  `,dockBottom:e`
    transform: translateY(calc(30% + 2px)) rotate(0deg);
  `,body:e`
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: linear-gradient(145deg, ${t.colorPrimaryHover}, ${t.colorPrimary});
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.18), 0 2px 6px rgba(0, 0, 0, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid rgba(255, 255, 255, 0.35);
    overflow: visible;

    &:hover {
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.22), 0 3px 8px rgba(0, 0, 0, 0.12);
    }
  `,robot:e`
    width: 32px;
    height: 32px;
    display: block;
    padding-bottom: 5px;
    overflow: visible;
  `,eye:e`
    transform-box: fill-box;
    transform-origin: center;
    animation: ai-robot-blink 4.2s infinite;

    &:nth-of-type(2) {
      animation-delay: 0.12s;
    }

    @keyframes ai-robot-blink {
      0%,
      42%,
      48%,
      100% {
        transform: scaleY(1);
      }
      45% {
        transform: scaleY(0.08);
      }
    }
  `}));function he(t,e,i){return Math.min(Math.max(t,e),i)}function Re(){return Math.max(0,window.innerWidth-De)}function Me(){return Math.max(0,window.innerHeight-De)}function Ct(){const t=Re(),e=Me();return{rx:t>0?he((t-24)/t,0,1):1,ry:e>0?he((e-24)/e,0,1):1,edge:null}}function Wn(t,e,i){let r=he(t,0,Re()),a=he(e,0,Me());return i==="left"&&(r=0),i==="right"&&(r=Re()),i==="top"&&(a=0),i==="bottom"&&(a=Me()),{x:r,y:a,edge:i}}function Hn(t){const e=Re(),i=Me();return{rx:e>0?he(t.x/e,0,1):0,ry:i>0?he(t.y/i,0,1):0,edge:t.edge}}function mn(t){return Wn(t.rx*Re(),t.ry*Me(),t.edge)}function pa(){try{const t=localStorage.getItem(On);if(!t)return Ct();const e=JSON.parse(t);return typeof e.rx=="number"&&typeof e.ry=="number"?{rx:he(e.rx,0,1),ry:he(e.ry,0,1),edge:e.edge??null}:typeof e.x=="number"&&typeof e.y=="number"?Hn({x:he(e.x,0,Re()),y:he(e.y,0,Me()),edge:e.edge??null}):Ct()}catch{return Ct()}}function hn(t){localStorage.setItem(On,JSON.stringify(t))}function ma(t,e){const i=t,r=window.innerWidth-(t+De),a=e,s=window.innerHeight-(e+De),l=Math.min(i,r,a,s);return l>ca?null:l===i?"left":l===r?"right":l===a?"top":"bottom"}const ha=({className:t,eyeClassName:e})=>n.jsxs("svg",{className:t,viewBox:"0 0 64 64","aria-hidden":!0,children:[n.jsx("circle",{cx:"32",cy:"12",r:"3.2",fill:"rgba(255,255,255,0.9)"}),n.jsx("rect",{x:"30.4",y:"14",width:"3.2",height:"7",rx:"1.4",fill:"rgba(255,255,255,0.85)"}),n.jsx("rect",{x:"10",y:"22",width:"44",height:"34",rx:"14",fill:"rgba(255,255,255,0.95)"}),n.jsx("rect",{x:"16",y:"28",width:"32",height:"18",rx:"9",fill:"rgba(0,0,0,0.12)"}),n.jsx("ellipse",{className:e,cx:"25",cy:"37",rx:"4.2",ry:"5",fill:"#1f2937"}),n.jsx("ellipse",{className:e,cx:"39",cy:"37",rx:"4.2",ry:"5",fill:"#1f2937"}),n.jsx("circle",{cx:"26.2",cy:"35.5",r:"1.2",fill:"#fff"}),n.jsx("circle",{cx:"40.2",cy:"35.5",r:"1.2",fill:"#fff"}),n.jsx("path",{d:"M26 48c2.2 2.4 9.8 2.4 12 0",stroke:"#1f2937",strokeWidth:"2.2",strokeLinecap:"round",fill:"none"}),n.jsx("rect",{x:"4",y:"34",width:"7",height:"10",rx:"3.5",fill:"rgba(255,255,255,0.9)"}),n.jsx("rect",{x:"53",y:"34",width:"7",height:"10",rx:"3.5",fill:"rgba(255,255,255,0.9)"})]}),jo=({icon:t})=>{const{styles:e}=ua(),{setVisible:i,visible:r}=Pi(),{t:a}=U("common"),s=p.useRef(typeof window>"u"?{rx:1,ry:1,edge:null}:pa()),[l,c]=p.useState(()=>typeof window>"u"?{x:0,y:0,edge:null}:mn(s.current)),[u,d]=p.useState(!1),x=p.useRef(null),f=p.useRef(l);f.current=l;const m=!u&&l.edge==="left"?e.dockLeft:!u&&l.edge==="right"?e.dockRight:!u&&l.edge==="top"?e.dockTop:!u&&l.edge==="bottom"?e.dockBottom:void 0,j=p.useCallback(y=>{const v=Hn(y);s.current=v,hn(v),c(y)},[]),g=p.useCallback(()=>{x.current||c(mn(s.current))},[]);p.useEffect(()=>(hn(s.current),window.addEventListener("resize",g),()=>window.removeEventListener("resize",g)),[g]);const I=y=>{y.button===0&&(y.currentTarget.setPointerCapture(y.pointerId),x.current={pointerId:y.pointerId,startX:y.clientX,startY:y.clientY,originX:f.current.x,originY:f.current.y,moved:!1},d(!0))},L=y=>{const v=x.current;if(!v||v.pointerId!==y.pointerId)return;const M=y.clientX-v.startX,A=y.clientY-v.startY;!v.moved&&Math.hypot(M,A)>da&&(v.moved=!0),c({x:he(v.originX+M,0,Re()),y:he(v.originY+A,0,Me()),edge:null})},w=y=>{const v=x.current;if(!v||v.pointerId!==y.pointerId)return;try{y.currentTarget.releasePointerCapture(y.pointerId)}catch{}const M=!v.moved;if(x.current=null,d(!1),M){i(!0);return}const A=ma(f.current.x,f.current.y);j(Wn(f.current.x,f.current.y,A))};return r?null:Ln.createPortal(n.jsx(We,{title:a("ai.openAssistant",{defaultValue:"Open AI Assistant"}),placement:"left",mouseEnterDelay:.4,open:u?!1:void 0,children:n.jsx("button",{type:"button","aria-label":a("ai.openAssistant",{defaultValue:"Open AI Assistant"}),className:F("ai-chat-float-button",e.root,u&&e.dragging,!u&&l.edge&&e.docked,m),style:{left:l.x,top:l.y},onPointerDown:I,onPointerMove:L,onPointerUp:w,onPointerCancel:w,children:t??n.jsx("span",{className:e.body,children:n.jsx(ha,{className:e.robot,eyeClassName:e.eye})})})}),document.body)},Pt={background:"#001529",text:"rgba(255, 255, 255, 0.85)"};function ft({preset:t,menuStyle:e,isDarkMode:i,siderTheme:r,menuTheme:a}){const s=i?"light":e??(t==="classic"?"dark":"light"),l=r??s;return{sider:l,siderMenu:a??l,header:a??s}}const{Header:fa,Content:xa,Footer:ga}=Ve,Kn=oe(({token:t,css:e})=>({layout:e`
      height: 100vh;
      display: flex;
      flex-direction: row;
      overflow: hidden;
    `,header:e`
      padding: 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background-color: ${t.colorBgContainer};
      border-block-end: 1px solid ${t.colorBorderSecondary};
      overflow: hidden;
    `,footer:e`
      text-align: center;
      padding: 15px 50px;
    `,contentContainer:e`
      padding: 24px;
      background-color: ${t.colorBgContainer};
    `,content:e`
      margin: 0 16px;
      flex: 1 1 auto;
      min-height: 0;
      overflow: auto;
    `,mainLayout:e`
      /* Containing block for in-page drawers. isolation keeps their z-index
         inside this column so they cannot paint over the AI sidebar. */
      position: relative;
      isolation: isolate;
      flex: 1;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
      background-color: ${t.colorBgContainer};
      > .ant-modal-root > .ant-modal-wrap{
        position: absolute;
      }
      > .ant-drawer{
        position: absolute;
      }
    `})),qn=oe(({css:t})=>({headerDark:t`
    && {
      background: ${Pt.background};
      color: ${Pt.text};
      border-block-end-color: transparent;
    }
    /* antd Badge sets its own text color, which hides the icon it wraps. */
    && .ant-badge {
      color: inherit;
    }
  `})),xt=({header:t,headerClassName:e,className:i,content:r,footer:a,contentWrapper:s})=>{const{styles:l}=Kn(),c=s===!1?r:n.jsx("div",{className:F("site-content-container",l.contentContainer,s==null?void 0:s.className),style:s==null?void 0:s.style,children:r});return n.jsxs(Ve,{className:F("site-layout","main-layout",l.mainLayout,i),children:[t!=null&&t!==!1&&n.jsx(fa,{className:F("site-header",l.header,e),children:t}),n.jsx(xa,{className:F("site-content",l.content),children:c}),a!=null&&a!==!1&&n.jsx(ga,{className:F("site-footer",l.footer),children:a})]})},gt=({pageClassName:t,className:e,canUseAIChat:i,aiChatProps:r,children:a})=>{const{styles:s}=Kn();return n.jsxs(Ve,{className:F("main-layout",s.layout,e,{[`page-${t}`]:t}),children:[a,i&&n.jsx(Yi,{icon:r==null?void 0:r.floatButtonIcon}),i&&n.jsx(Xi,{...r})]})},st={onDark:"rgba(255, 255, 255, 0.92)",onLight:"rgba(0, 0, 0, 0.88)"};function Jn(t){return`
    font-family: "JetBrains Mono", SFMono-Regular, Menlo, Consolas, "DejaVu Sans Mono",
      "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", "Source Han Sans SC",
      "WenQuanYi Micro Hei", monospace;
    font-size: ${t}px;
    font-weight: 500;
    word-spacing: -0.25em;
    line-height: 1.5;
    text-box: trim-both cap alphabetic;
    padding-block: 0.4em;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  `}function ya(t,e){return t?n.jsx("img",{src:t,alt:"logo",className:e}):n.jsx(ze,{})}function yt(t){const e=ya(t.siteIconUrl,t.logoClassName);if(typeof t.logoConfig=="function"){const i={collapsed:t.collapsed,siteIconUrl:t.siteIconUrl,siteName:t.siteName,theme:t.theme,layout:t.layout,logo:e};return t.logoConfig(i)}return t.logoConfig!==void 0?t.logoConfig:t.showNameWhenExpanded&&!t.collapsed?n.jsxs("div",{className:t.brandClassName,children:[e,n.jsx("span",{className:t.nameClassName,children:t.siteName})]}):e}const{Sider:ba}=Ve,wa=oe(({token:t,css:e})=>({breadcrumb:e`
      margin-left: 8px;
    `,headerItems:e`
      margin-right: 20px;
    `,searchWrap:e`
      flex: 1;
      display: flex;
      justify-content: center;
      min-width: 0;
      padding: 0 16px;
    `,menuSider:e`
      height: 100%;
      .ant-layout-sider-children{
        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 0;
      }
    `,menuToggleButton:e`
      &&{
        font-size: 16px;
        width: 64px;
        height: 64px;
        border-radius: 0px;
      }
    `,layoutLogo:e`
      padding: 8px;
      border-inline-end: 1px solid rgba(5, 5, 5, 0.06);
      display: flex;
    `,layoutLogoContainer:e`
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    `,layoutLogoBrand:e`
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      min-width: 0;
      padding-inline: 16px;
      box-sizing: border-box;
    `,layoutLogoName:e`
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      ${Jn(t.fontSizeLG+2)}
      color: ${st.onLight};
    `,layoutLogoNameDark:e`
      && {
        color: ${st.onDark};
      }
    `,layoutLogoImage:e`
      height: 32px;
      width: 32px;
      flex-shrink: 0;
    `,menu:e`
      flex: 1 1 0%;
      min-height: 0;
      overflow: auto;
    `})),ja=t=>{const e=t.href||t.path;return e?n.jsx(Pe,{to:e,children:t.title}):n.jsx("span",{children:t.title})},vo=({ctx:t,layoutConfig:e,siderWidth:i=250,menuStyle:r,siteName:a,selectedMenuKeys:s,defaultOpenKeys:l,pageClassName:c,canUseAIChat:u,aiChatProps:d,onSiderCollapse:x})=>{const{isDarkMode:f}=Xe(),{styles:m}=wa(),j=(e==null?void 0:e.siderProps)??{},{className:g,width:I,theme:L,collapsible:w,breakpoint:y="xxl"}=j,v={...j};delete v.className,delete v.width,delete v.theme,delete v.collapsed,delete v.defaultCollapsed,delete v.onCollapse,delete v.collapsible,delete v.breakpoint;const{className:M,theme:A,...Q}=(e==null?void 0:e.menuProps)??{},C=w??!0,N=t.collapsed,X=ft({preset:"classic",menuStyle:r,isDarkMode:f,siderTheme:L,menuTheme:A}),T=e==null?void 0:e.logo,S=e==null?void 0:e.breadcrumb,R=e==null?void 0:e.footer,D=e==null?void 0:e.contentWrapper;let z=null;if(T!==!1){const $=yt({logoConfig:T,collapsed:N,siteIconUrl:t.siteIconUrl,siteName:a,theme:f?"dark":"light",layout:t.preset,logoClassName:m.layoutLogoImage,brandClassName:m.layoutLogoBrand,nameClassName:F(m.layoutLogoName,(f||X.sider==="dark")&&m.layoutLogoNameDark),showNameWhenExpanded:!0});z=n.jsx("div",{className:F("logo",m.layoutLogo),children:n.jsx("div",{className:F("layout-logo-container",m.layoutLogoContainer),children:$})})}const ee=S===!1?null:n.jsx(ti,{className:F("site-breadcrumb",m.breadcrumb,S==null?void 0:S.className),style:S==null?void 0:S.style,itemRender:(S==null?void 0:S.itemRender)??ja,items:t.breadcrumbs}),P=n.jsxs(n.Fragment,{children:[n.jsxs(se,{children:[C&&n.jsx(V,{type:"text",icon:N?n.jsx(En,{}):n.jsx(Fn,{}),onClick:()=>x(!N,"clickTrigger"),className:F("layout-menu-toggle",m.menuToggleButton)}),ee]}),n.jsx("div",{className:m.searchWrap,children:t.search}),n.jsx("div",{className:F("header-items",m.headerItems),children:t.headerItems})]}),O=R!==!1?R===void 0?n.jsxs(n.Fragment,{children:[" ©",new Date().getFullYear()," ",a]}):R:void 0;return n.jsxs(gt,{pageClassName:c,canUseAIChat:u,aiChatProps:d,children:[n.jsxs(ba,{...v,width:I??i,breakpoint:y,collapsible:C,collapsed:N,onCollapse:x,className:F(m.menuSider,"layout-menu-sider",g),theme:X.sider,children:[z,n.jsx(He,{defaultOpenKeys:l,defaultSelectedKeys:["1"],mode:"inline",...Q,className:F("layout-menu",m.menu,M),theme:X.siderMenu,selectedKeys:[s],items:t.menuItems})]}),n.jsx(xt,{header:P,content:t.content,footer:O,contentWrapper:D})]})};function Yn(t){return t.replace(/_/g," ").split(" ").map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(" ")}function va(t,e){return!t.permissions||t.permissions.length===0?!0:t.permissions.some(i=>e(i))}function ka(t,e){return{key:t.path??t.name,name:t.name,path:t.path,icon:t.icon,children:e&&e.length>0?e:void 0}}function Sa(t,e,i){if(t.hideInMenu||!t.name||!va(t,e))return[];if(t.children){const r=i(t.children,e);return r.length===0?t.path?[{key:t.path,name:t.name,path:t.path,icon:t.icon}]:[]:r.length===1&&t.path&&r[0].path===t.path&&r[0].name===t.name&&!r[0].children?[{key:t.path,name:t.name,path:t.path,icon:t.icon}]:[ka(t,r)]}return t.path?[{key:t.path,name:t.name,path:t.path,icon:t.icon}]:[]}function Ca(t,e){return t.flatMap(i=>i.children&&!i.name?i.children:[i]).flatMap(i=>Sa(i,e,Ca))}function Xn(t,e,i){for(const r of e){const a=t(r,{defaultValue:""});if(a)return a}return i}function qt(t,e,i){const r=`menu.${[...e,t.name].join(".")}`,a=e.length>0?[r,`menu.${t.name}`]:[r];return Xn(i,a,Yn(t.name))}function Jt(t,e,i){const r=`menu.${[...e,t.name,t.name].join(".")}`;return Xn(i,[r,`menu.${t.name}`],Yn(t.name))}function Yt(t,e,i){return t.children&&t.children.length>0?{key:t.key,icon:t.icon,label:Jt(t,e,i),children:t.children.map(r=>Yt(r,[...e,t.name],i))}:{key:t.path??t.key,icon:t.icon,label:qt(t,e,i)}}function Ia(t,e){return t.map(i=>Yt(i,[],e))}function Dt(t,e,i){return t.flatMap(r=>r.children&&r.children.length>0?Dt(r.children,[...e,r.name],i):r.path?[{key:r.path,icon:r.icon,label:qt(r,e,i)}]:[])}function ko(t,e){return t.flatMap(i=>i.children&&i.children.length>0?[{key:i.key,icon:i.icon,label:Jt(i,[],e),children:Dt(i.children,[i.name],e)}]:Dt([i],[],e))}function Ta(t,e){return t.map(i=>i&&!("icon"in i&&i.icon)?{...i,icon:e}:i)}function Na(t){return t.flatMap(e=>!e||!("children"in e)||!e.children||!("key"in e)||e.key==null?[]:[String(e.key)])}function So(t,e){return Ia(t,e)}function Ra(t,e){return t.map(i=>({key:i.path??i.name,icon:i.icon,label:i.children&&i.children.length>0?Jt(i,[],e):qt(i,[],e)}))}function Gn(t,e){let i=-1;t.path&&(e===t.path||t.path!=="/"&&e.startsWith(t.path+"/"))&&(i=t.path.length);for(const r of t.children??[])i=Math.max(i,Gn(r,e));return i}function Qn(t,e){let i,r=-1;for(const a of t){const s=Gn(a,e);s>r&&(i=a,r=s)}return r>=0?i:void 0}function Ma(t,e,i){const r=Qn(t,e);return!(r!=null&&r.children)||r.children.length===0?[]:r.children.map(a=>Yt(a,[r.name],i))}function Zn(t){if(t.children&&t.children.length>0)for(const e of t.children){const i=Zn(e);if(i)return i}return t.path}const{Sider:La}=Ve,tt=40,er=4,Ea=oe(({token:t,css:e},{collapsedWidth:i})=>({collapsedPopup:e`
      /* Popups open from the centered item, so pad them out past the sider edge. */
      &&.ant-menu-submenu-popup {
        padding-inline-start: ${(i-tt)/2+er}px;
      }
    `,headerItems:e`
      margin-right: 20px;
      display: flex;
      align-items: center;
      height: 46.08px;
      line-height: 46.08px;
    `,searchWrap:e`
      flex: 1;
      display: flex;
      justify-content: center;
      min-width: 0;
      padding: 0 16px;
    `,compactHeader:e`
      height: 46.08px !important;
      line-height: 46.08px !important;
      background: color-mix(in srgb, ${t.colorBgContainer} 72%, transparent) !important;
      backdrop-filter: blur(16px) saturate(1.4);
      -webkit-backdrop-filter: blur(16px) saturate(1.4);
      border-block-end: 1px solid ${t.colorBorderSecondary};
      .header-item {
        height: 46.08px;
        display: inline-flex;
        align-items: center;
      }
      .header-item > span {
        padding: 6px 8px;
      }
    `,workspaceShell:e`
      background: ${t.colorBgLayout};
      .ai-sidebar-docked {
        height: calc(100% - 16px) !important;
        margin: 8px 8px 8px 0;
        overflow: hidden;
        background: ${t.colorBgContainer};
        border: 1px solid ${t.colorBorderSecondary};
        border-radius: 12px;
      }
    `,workspaceContent:e`
      position: relative;
      height: calc(100% - 16px);
      margin: 8px 8px 8px 0;
      overflow: hidden;
      background: ${t.colorBgContainer};
      border: 1px solid ${t.colorBorderSecondary};
      border-radius: 12px;
      .site-header {
        position: absolute;
        inset-inline: 0;
        top: 0;
        z-index: 3;
      }
      .site-content {
        padding-top: 46.08px;
      }
    `,menuSider:e`
      height: calc(100% - 16px) !important;
      margin: 8px;
      overflow: hidden;
      border: 1px solid transparent;
      border-radius: 12px;
      .ant-layout-sider-children{
        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 0;
        overflow: hidden;
        border-radius: 12px;
      }
    `,siderLight:e`
      background: ${t.colorBgContainer} !important;
      border-color: ${t.colorBorderSecondary};
      color: ${t.colorText};
    `,siderDark:e`
      color: ${Pt.text};
    `,menuToggleButton:e`
      &&{
        font-size: 16px;
        width: 46.08px;
        height: 46.08px;
        border-radius: 0px;
      }
    `,menuPane:e`
      position: relative;
      flex: 1 1 0%;
      min-height: 0;
      display: flex;
      flex-direction: column;
    `,layoutLogo:e`
      padding: 8px;
      display: flex;
    `,layoutLogoContainer:e`
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    `,layoutLogoBrand:e`
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      min-width: 0;
      padding-inline: 8px;
      box-sizing: border-box;
    `,layoutLogoName:e`
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      ${Jn(t.fontSizeLG+2)}
      color: ${st.onLight};
    `,layoutLogoNameDark:e`
      && {
        color: ${st.onDark};
      }
    `,layoutLogoImage:e`
      height: 32px;
      width: 32px;
      flex-shrink: 0;
    `,orgSwitcher:e`
      padding: 4px 12px 8px;
      .org-switcher {
        display: flex;
        align-items: center;
        max-width: 100%;
      }
      .org-switcher > span:not(.anticon) {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    `,orgSwitcherCollapsed:e`
      padding-inline: 0;
      text-align: center;
      /* Hide the organization name; keep the team icon. */
      .org-switcher > span:not(.anticon) {
        display: none;
      }
    `,menu:e`
      flex: 1 1 0%;
      min-height: 0;
      overflow: auto;
      padding: 4px 0 8px;
      border-inline-end: none !important;
      .ant-menu-item,
      .ant-menu-submenu-title {
        margin-inline: 8px !important;
        width: calc(100% - 16px) !important;
        border-radius: ${t.borderRadius}px;
      }
      .ant-menu-submenu-title {
        position: relative;
        font-size: 12px;
        height: 32px;
        line-height: 32px;
        padding-inline-end: 28px !important;
      }
      .ant-menu-sub.ant-menu-inline {
        position: relative;
        background: transparent !important;
      }
      /* A thin bar marks section children apart from first-level items. */
      .ant-menu-sub.ant-menu-inline::before {
        content: '';
        display: block;
        position: absolute;
        z-index: 1;
        inset-block: 4px;
        inset-inline-start: 8px;
        width: 2px;
        border-radius: 1px;
        background: color-mix(in srgb, currentColor 16%, transparent);
      }
      .ant-menu-sub.ant-menu-inline .ant-menu-item {
        padding-inline-start: 24px !important;
      }
    `,menuLight:e`
      background: transparent;
      .ant-menu-submenu-title {
        color: ${t.colorTextSecondary};
      }
    `,menuCollapsed:e`
      && .ant-menu-submenu-title,
      && .ant-menu-item {
        display: flex !important;
        align-items: center;
        justify-content: center;
        width: ${tt}px !important;
        height: ${tt}px !important;
        margin-inline: auto !important;
        padding-inline: 0 !important;
      }
      && .ant-menu-submenu-title .ant-menu-item-icon,
      && .ant-menu-submenu-title .anticon,
      && .ant-menu-item .ant-menu-item-icon,
      && .ant-menu-item .anticon {
        margin-inline: 0 !important;
      }
      && .ant-menu-title-content,
      && .ant-menu-submenu-arrow,
      && .section-chevron {
        display: none !important;
      }
    `,userBar:e`
      margin-top: auto;
      padding: 12px;
      border-block-start: 1px solid color-mix(in srgb, currentColor 7%, transparent);
    `,userBarCollapsed:e`
      padding-inline: 8px;
    `,userMenu:e`
      min-width: 168px;
    `,userTrigger:e`
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      cursor: pointer;
      color: inherit;
      background: transparent;
      border: none;
      padding: 0;
      text-align: start;
    `,userTriggerCollapsed:e`
      justify-content: center;
    `,userName:e`
      flex: 1 1 auto;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    `,userArrow:e`
      flex-shrink: 0;
      font-size: 12px;
      opacity: 0.75;
    `,sectionChevron:e`
      position: absolute;
      inset-inline-end: 16px;
      top: 50%;
      display: inline-block;
      width: 6px;
      height: 6px;
      margin-top: -4px;
      border-inline-end: 1.5px solid currentColor;
      border-block-end: 1.5px solid currentColor;
      transform: rotate(-45deg);
      transition: transform 0.2s;
    `,sectionChevronOpen:e`
      margin-top: -5px;
      transform: rotate(45deg);
    `}));function tr(t){return t.map(e=>e&&("children"in e&&e.children?{...e,children:tr(e.children)}:"key"in e&&typeof e.key=="string"&&e.key.startsWith("/")&&"label"in e?{...e,label:n.jsx(Pe,{to:e.key,children:e.label})}:e))}const Co=({ctx:t,layoutConfig:e,siderWidth:i=250,menuStyle:r,siteName:a,selectedMenuKeys:s,pageClassName:l,canUseAIChat:c,aiChatProps:u,onSiderCollapse:d,user:x,onLogout:f,transformLangConfig:m=j=>j})=>{var Se;const j=Number(((Se=e==null?void 0:e.siderProps)==null?void 0:Se.collapsedWidth)??80),{styles:g,theme:I}=Ea({collapsedWidth:j}),L=(j-tt)/2+er-I.sizePopupArrow/2-I.marginXXS,{themeMode:w,setThemeMode:y,isDarkMode:v}=Xe(),{t:M,i18n:A}=U("common"),Q=(e==null?void 0:e.siderProps)??{},{className:C,width:N,theme:X,collapsible:T,breakpoint:S="xxl"}=Q,R={...Q};delete R.className,delete R.width,delete R.theme,delete R.collapsed,delete R.defaultCollapsed,delete R.onCollapse,delete R.collapsible,delete R.breakpoint;const{className:D,theme:z,...ee}=(e==null?void 0:e.menuProps)??{},P=T??!0,O=ft({preset:"workspace",menuStyle:r,isDarkMode:v,siderTheme:X,menuTheme:z}),$=t.collapsed,ae=p.useMemo(()=>Na(t.menuItems),[t.menuItems]),te=Ta(t.menuItems,n.jsx(ri,{})),le=$?te.map(E=>E&&"children"in E?{...E,popupClassName:g.collapsedPopup}:E):te,_=$&&Ft.isValidElement(t.organizationSwitcher)?Ft.cloneElement(t.organizationSwitcher,{align:{points:["tl","tr"],offset:[5,0],overflow:{adjustX:!0,adjustY:!0}},getPopupContainer:()=>document.body}):t.organizationSwitcher,Y=e==null?void 0:e.logo,fe=e==null?void 0:e.footer,Le=e==null?void 0:e.contentWrapper;let Ee=null;if(Y!==!1){const E=yt({logoConfig:Y,collapsed:$,siteIconUrl:t.siteIconUrl,siteName:a,theme:v?"dark":"light",layout:t.preset,logoClassName:g.layoutLogoImage,brandClassName:g.layoutLogoBrand,nameClassName:F(g.layoutLogoName,(v||O.sider==="dark")&&g.layoutLogoNameDark),showNameWhenExpanded:!0});Ee=n.jsx("div",{className:F("logo",g.layoutLogo),children:n.jsx("div",{className:F("layout-logo-container",g.layoutLogoContainer),children:E})})}const we=n.jsxs(n.Fragment,{children:[n.jsx(se,{children:P&&n.jsx(V,{type:"text",icon:$?n.jsx(En,{}):n.jsx(Fn,{}),onClick:()=>d(!$,"clickTrigger"),className:F("layout-menu-toggle",g.menuToggleButton)})}),n.jsx("div",{className:g.searchWrap,children:t.search}),n.jsx("div",{className:F("header-items",g.headerItems),children:t.headerItems})]}),de=fe!==!1?fe===void 0?n.jsxs(n.Fragment,{children:[" ©",new Date().getFullYear()," ",a]}):fe:void 0,Z=(x==null?void 0:x.full_name)||(x==null?void 0:x.username),pe=[{key:"profile",label:n.jsx(Pe,{to:"/profile",children:M("profile")})},...x!=null&&x.disable_change_password?[]:[{key:"change-password",label:n.jsx(Pe,{to:"/profile#password",children:M("changePassword")})}],{key:"theme",label:M("theme",{defaultValue:"Theme"}),children:[{key:"theme-light",icon:n.jsx(Lt,{}),label:M("light",{defaultValue:"Light Mode"})},{key:"theme-dark",icon:n.jsx(Et,{}),label:M("dark",{defaultValue:"Dark Mode"})}]},{key:"language",label:M("languageLabel",{defaultValue:"Language"}),children:m(Un).map(E=>({key:`lang-${E.lang}`,label:n.jsxs(n.Fragment,{children:[n.jsx("span",{role:"img","aria-label":(E==null?void 0:E.label)||"en-US",style:{marginRight:8},children:(E==null?void 0:E.icon)||"🌐"}),(E==null?void 0:E.label)||"en-US"]})}))},{key:"logout",label:M("logout")}],je=({key:E})=>{if(E==="theme-light"||E==="theme-dark"){y(E==="theme-light"?"light":"dark");return}if(E.startsWith("lang-")){A.changeLanguage(E.slice(5));return}E==="logout"&&f()};return n.jsxs(gt,{pageClassName:l,className:g.workspaceShell,canUseAIChat:c,aiChatProps:u,children:[n.jsxs(La,{...R,width:N??i,breakpoint:S,collapsible:P,collapsed:$,onCollapse:d,trigger:null,className:F(g.menuSider,O.sider==="dark"?g.siderDark:g.siderLight,"layout-menu-sider",C),theme:O.sider,children:[$&&n.jsx("style",{children:`
            .ant-menu-inline-collapsed-tooltip { padding-inline-start: ${L}px; }
            .ant-menu-inline-collapsed-tooltip .ant-tooltip-arrow { margin-inline-start: ${L}px; }
          `}),Ee,t.organizationSwitcher!=null&&n.jsx("div",{className:F(g.orgSwitcher,{[g.orgSwitcherCollapsed]:$}),children:_}),n.jsx("div",{className:g.menuPane,children:n.jsx(He,{defaultSelectedKeys:["1"],defaultOpenKeys:$?[]:ae,mode:"inline",inlineCollapsed:$,expandIcon:({isOpen:E})=>n.jsx("span",{className:F("section-chevron",g.sectionChevron,{[g.sectionChevronOpen]:E})}),...ee,className:F("layout-menu",g.menu,{[g.menuLight]:O.siderMenu==="light",[g.menuCollapsed]:$},D),theme:O.siderMenu,selectedKeys:[s],items:tr(le)},$?"collapsed":"expanded")}),n.jsx("div",{className:F(g.userBar,{[g.userBarCollapsed]:$}),children:n.jsx(pt,{trigger:["click"],align:{points:["bl","br"],offset:[$?13:20,0],overflow:{adjustX:!0,adjustY:!0}},getPopupContainer:()=>document.body,menu:{items:pe,className:g.userMenu,inlineCollapsed:!1,selectedKeys:[w==="dark"?"theme-dark":"theme-light",`lang-${A.language}`],onClick:je},children:n.jsxs("button",{type:"button",className:F(g.userTrigger,{[g.userTriggerCollapsed]:$}),children:[x!=null&&x.avatar?n.jsx(pn,{src:x.avatar,size:"small"}):n.jsx(pn,{icon:n.jsx($n,{}),size:"small"}),!$&&n.jsx("span",{className:g.userName,children:Z}),!$&&n.jsx(ni,{className:g.userArrow})]})})})]}),n.jsx(xt,{className:g.workspaceContent,header:we,headerClassName:g.compactHeader,content:t.content,footer:de,contentWrapper:Le})]})},Fa=oe(({token:t,css:e})=>({headerBar:e`
      display: flex;
      align-items: center;
      width: 100%;
      min-width: 0;
      height: 100%;
    `,headerItems:e`
      margin-right: 20px;
      flex-shrink: 0;
    `,searchWrap:e`
      display: flex;
      justify-content: center;
      min-width: 0;
      padding: 0 12px;
      flex-shrink: 0;
    `,layoutLogo:e`
      padding: 0 16px;
      display: flex;
      align-items: center;
      flex-shrink: 0;
    `,layoutLogoContainer:e`
      display: flex;
      align-items: center;
      justify-content: center;
    `,layoutLogoImage:e`
      height: 32px;
      width: 32px;
    `,menuWrapper:e`
      flex: 1 1 auto;
      min-width: 0;
      height: 100%;
      overflow: hidden;
      display: flex;
      align-items: center;
    `,menu:e`
      flex: 1 1 auto;
      min-width: 0;
      width: 100%;
      height: 100%;
      border-bottom: none !important;
      background: transparent;
      line-height: 64px;
      color: ${t.colorText};
    `}));function nr(t){return t.map(e=>e&&("children"in e&&e.children?{...e,children:nr(e.children)}:"key"in e&&typeof e.key=="string"&&e.key.startsWith("/")&&"label"in e?{...e,label:n.jsx(Pe,{to:e.key,children:e.label})}:e))}const Io=({ctx:t,layoutConfig:e,menuStyle:i,siteName:r,selectedMenuKeys:a,pageClassName:s,canUseAIChat:l,aiChatProps:c})=>{const{isDarkMode:u}=Xe(),{styles:d}=Fa(),{styles:x}=qn(),{className:f,theme:m,...j}=(e==null?void 0:e.menuProps)??{},g=ft({preset:"topnav",menuStyle:i,isDarkMode:u,menuTheme:m}),I=e==null?void 0:e.logo,L=e==null?void 0:e.footer,w=e==null?void 0:e.contentWrapper;let y=null;if(I!==!1){const A=yt({logoConfig:I,collapsed:!1,siteIconUrl:t.siteIconUrl,siteName:r,theme:u?"dark":"light",layout:t.preset,logoClassName:d.layoutLogoImage});y=n.jsx("div",{className:F("logo",d.layoutLogo),children:n.jsx("div",{className:F("layout-logo-container",d.layoutLogoContainer),children:A})})}const v=n.jsxs("div",{className:d.headerBar,children:[y,n.jsx("div",{className:d.menuWrapper,children:n.jsx(He,{defaultSelectedKeys:["1"],mode:"horizontal",...j,className:F("layout-menu",d.menu,f),theme:g.header,selectedKeys:[a],items:nr(t.menuItems)})}),n.jsx("div",{className:d.searchWrap,children:t.search}),n.jsx("div",{className:F("header-items",d.headerItems),children:t.headerItems})]}),M=L!==!1?L===void 0?n.jsxs(n.Fragment,{children:[" ©",new Date().getFullYear()," ",r]}):L:void 0;return n.jsx(gt,{pageClassName:s,canUseAIChat:l,aiChatProps:c,children:n.jsx(xt,{header:v,headerClassName:F({[x.headerDark]:g.header==="dark"}),content:t.content,footer:M,contentWrapper:w})})},{Header:$a,Sider:Aa}=Ve,Pa=oe(({token:t,css:e})=>({mixFrame:e`
      display: flex;
      flex-direction: column;
      flex: 1;
      min-width: 0;
      min-height: 0;
      height: 100%;
    `,mixHeader:e`
      padding: 0;
      display: flex;
      align-items: center;
      flex-shrink: 0;
      overflow: hidden;
      background-color: ${t.colorBgContainer};
      border-block-end: 1px solid ${t.colorBorderSecondary};
    `,mixBody:e`
      display: flex;
      flex-direction: row;
      flex: 1;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
    `,headerBar:e`
      display: flex;
      align-items: center;
      width: 100%;
      min-width: 0;
      height: 100%;
    `,headerItems:e`
      margin-right: 20px;
      flex-shrink: 0;
    `,searchWrap:e`
      display: flex;
      justify-content: center;
      min-width: 0;
      padding: 0 12px;
      flex-shrink: 0;
    `,layoutLogo:e`
      padding: 0 16px;
      display: flex;
      align-items: center;
      flex-shrink: 0;
    `,layoutLogoContainer:e`
      display: flex;
      align-items: center;
      justify-content: center;
    `,layoutLogoImage:e`
      height: 32px;
      width: 32px;
    `,menuWrapper:e`
      flex: 1 1 auto;
      min-width: 0;
      height: 100%;
      overflow: hidden;
      display: flex;
      align-items: center;
    `,headerMenu:e`
      flex: 1 1 auto;
      min-width: 0;
      width: 100%;
      height: 100%;
      border-bottom: none !important;
      background: transparent;
      line-height: 64px;
      color: ${t.colorText};
    `,mixPageColumn:e`
      .site-content {
        margin-inline: 0;
      }
    `,menuSider:e`
      height: 100%;
      .ant-layout-sider-children{
        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 0;
      }
    `,siderLight:e`
      background: ${t.colorBgContainer} !important;
      border-inline-end: 1px solid ${t.colorBorderSecondary};
      .ant-layout-sider-trigger {
        border-inline-end: 1px solid ${t.colorBorderSecondary};
        box-sizing: border-box;
      }
    `,siderMenu:e`
      flex: 1 1 0%;
      min-height: 0;
      overflow: auto;
      border-inline-end: none !important;
    `,siderMenuLight:e`
      background: transparent;
    `}));function rr(t){return t.map(e=>e&&("children"in e&&e.children?{...e,children:rr(e.children)}:"key"in e&&typeof e.key=="string"&&e.key.startsWith("/")&&"label"in e?{...e,label:n.jsx(Pe,{to:e.key,children:e.label})}:e))}function ir(t){return t.flatMap(e=>!e||!("children"in e)||!e.children?[]:[..."key"in e&&e.key!=null?[String(e.key)]:[],...ir(e.children)])}const To=({ctx:t,layoutConfig:e,siderWidth:i=250,menuStyle:r,siteName:a,selectedMenuKeys:s,pageClassName:l,canUseAIChat:c,aiChatProps:u,onSiderCollapse:d,menuRoutes:x})=>{const{isDarkMode:f}=Xe(),{styles:m}=Pa(),{styles:j}=qn(),{t:g}=U(),I=ii(),L=Bt(),w=(e==null?void 0:e.siderProps)??{},{className:y,width:v,theme:M,collapsible:A,breakpoint:Q="xxl"}=w,C={...w};delete C.className,delete C.width,delete C.theme,delete C.collapsed,delete C.defaultCollapsed,delete C.onCollapse,delete C.collapsible,delete C.breakpoint;const{className:N,theme:X,...T}=(e==null?void 0:e.menuProps)??{},S=A??!0,R=ft({preset:"mix",menuStyle:r,isDarkMode:f,siderTheme:M,menuTheme:X}),D=t.collapsed,z=Ra(x,g),ee=Ma(x,I.pathname,g),P=ee.length>0,O=Qn(x,I.pathname),$=O?O.path??O.name:void 0,ae=p.useRef(!1),te=p.useRef(!P);P&&te.current&&(ae.current=!0),te.current=!P,p.useEffect(()=>{ae.current=!1},[P]);const le=(de,Z)=>{if(ae.current&&Z==="responsive"){ae.current=!1,de&&d(de,Z);return}d(de,Z)},_=e==null?void 0:e.logo,Y=e==null?void 0:e.footer,fe=e==null?void 0:e.contentWrapper;let Le=null;if(_!==!1){const de=yt({logoConfig:_,collapsed:P?D:!1,siteIconUrl:t.siteIconUrl,siteName:a,theme:f?"dark":"light",layout:t.preset,logoClassName:m.layoutLogoImage});Le=n.jsx("div",{className:F("logo",m.layoutLogo),children:n.jsx("div",{className:F("layout-logo-container",m.layoutLogoContainer),children:de})})}const Ee=n.jsxs("div",{className:m.headerBar,children:[Le,n.jsx("div",{className:m.menuWrapper,children:n.jsx(He,{defaultSelectedKeys:["1"],mode:"horizontal",...T,className:F("layout-menu",m.headerMenu,N),theme:R.header,selectedKeys:$?[$]:[],items:z,onClick:({key:de})=>{const Z=x.find(je=>(je.path??je.name)===String(de));if(!Z)return;const pe=Zn(Z);pe&&L(pe)}})}),n.jsx("div",{className:m.searchWrap,children:t.search}),n.jsx("div",{className:F("header-items",m.headerItems),children:t.headerItems})]}),we=Y!==!1?Y===void 0?n.jsxs(n.Fragment,{children:[" ©",new Date().getFullYear()," ",a]}):Y:void 0;return n.jsx(gt,{pageClassName:l,canUseAIChat:c,aiChatProps:u,children:n.jsxs("div",{className:m.mixFrame,children:[n.jsx($a,{className:F("site-header",m.mixHeader,{[j.headerDark]:R.header==="dark"}),children:Ee}),n.jsxs("div",{className:m.mixBody,children:[P&&n.jsx(Aa,{...C,width:v??i,breakpoint:Q,collapsible:S,collapsed:D,onCollapse:le,className:F(m.menuSider,{[m.siderLight]:R.sider==="light"},"layout-menu-sider",y),theme:R.sider,children:n.jsx(He,{defaultOpenKeys:ir(ee),defaultSelectedKeys:["1"],mode:"inline",inlineCollapsed:D,...T,className:F("layout-menu",m.siderMenu,{[m.siderMenuLight]:R.siderMenu==="light"},N),theme:R.siderMenu,selectedKeys:[s],items:rr(ee)})}),n.jsx(xt,{className:m.mixPageColumn,content:t.content,footer:we,contentWrapper:fe})]})]})})},Da=["classic","workspace","topnav","mix"];function No(t){return t&&Da.includes(t)?t:"classic"}const za=["navigation","organization","inbox","tasks","user","language","theme"];function Ro(t){return t==="workspace"?["inbox","tasks"]:za}const Va=oe(({token:t,css:e})=>({trigger:e`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-width: 220px;
    max-width: 420px;
    width: 36%;
    height: 32px;
    padding: 0 10px;
    border: 1px solid ${t.colorBorder};
    border-radius: ${t.borderRadius}px;
    background: ${t.colorBgContainer};
    color: ${t.colorTextTertiary};
    cursor: pointer;
    user-select: none;
  `,compact:e`
    min-width: 160px;
    width: 220px;
    max-width: 240px;
  `,placeholder:e`
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    text-align: start;
  `,shortcut:e`
    font-size: 12px;
    color: ${t.colorTextQuaternary};
    border: 1px solid ${t.colorBorderSecondary};
    border-radius: 4px;
    padding: 0 6px;
    line-height: 20px;
  `})),Mo=({compact:t})=>{const{styles:e}=Va(),{t:i}=U("search"),{openPalette:r}=Vn();return n.jsxs("button",{type:"button",className:F("header-search-trigger",e.trigger,t&&e.compact),onClick:r,children:[n.jsx(mt,{}),n.jsx("span",{className:e.placeholder,children:i("placeholder")}),n.jsx("span",{className:e.shortcut,children:Gi()})]})},_a=ai,ar=t=>_a[t],Lo=({iconName:t})=>{if(!t)return null;const e=ar(t);return e?n.jsx(p.Suspense,{fallback:null,children:n.jsx(e,{})}):null},Ba=oe(({token:t,css:e})=>({mask:e`
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
    z-index: 1100;
    display: flex;
    justify-content: center;
    padding-top: 12vh;
  `,panel:e`
    width: min(640px, calc(100vw - 32px));
    max-height: 70vh;
    background: ${t.colorBgElevated};
    border-radius: ${t.borderRadiusLG}px;
    box-shadow: ${t.boxShadowSecondary};
    display: flex;
    flex-direction: column;
    overflow: hidden;
  `,inputWrap:e`
    padding: 12px 12px 8px;
    border-bottom: 1px solid ${t.colorBorderSecondary};
  `,notice:e`
    padding: 8px 16px;
    color: ${t.colorWarning};
    font-size: 12px;
  `,list:e`
    overflow: auto;
    padding: 8px 0;
    flex: 1;
  `,group:e`
    padding: 8px 16px 4px;
    color: ${t.colorTextTertiary};
    font-size: 12px;
  `,row:e`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 16px;
    cursor: pointer;
  `,rowActive:e`
    background: ${t.controlItemBgActive};
  `,icon:e`
    color: ${t.colorTextSecondary};
    font-size: 16px;
  `,body:e`
    flex: 1;
    min-width: 0;
  `,title:e`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,subtitle:e`
    color: ${t.colorTextTertiary};
    font-size: 12px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  `,tags:e`
    display: flex;
    gap: 4px;
    flex-shrink: 0;
  `,footer:e`
    display: flex;
    gap: 16px;
    padding: 8px 16px;
    border-top: 1px solid ${t.colorBorderSecondary};
    color: ${t.colorTextTertiary};
    font-size: 12px;
  `}));function Ua({hit:t}){const e=t.icon?ar(t.icon):void 0;if(e){const i=e;return n.jsx(i,{})}switch(t.icon||t.type){case"user":return n.jsx($n,{});case"role":return n.jsx(Mn,{});case"service_account":return n.jsx(li,{});case"task":return n.jsx(oi,{});case"page":return n.jsx(si,{});default:return n.jsx(mt,{})}}const Eo=()=>{const{styles:t}=Ba(),{t:e}=U("search"),{open:i,query:r,hits:a,activeIndex:s,loading:l,remoteFailed:c,partialFailed:u,closePalette:d,setQuery:x,setActiveIndex:f,moveActive:m,activateHit:j}=Vn(),g=p.useRef(null);p.useEffect(()=>{if(!i)return;const w=window.setTimeout(()=>{var y;return(y=g.current)==null?void 0:y.focus()},0);return()=>window.clearTimeout(w)},[i]),p.useEffect(()=>{if(!i)return;const w=y=>{y.key==="Escape"?(y.preventDefault(),d()):y.key==="ArrowDown"?(y.preventDefault(),m(1)):y.key==="ArrowUp"?(y.preventDefault(),m(-1)):y.key==="Enter"&&(y.preventDefault(),j())};return window.addEventListener("keydown",w),()=>window.removeEventListener("keydown",w)},[i,d,m,j]);const I=p.useMemo(()=>{const w=[],y=new Map;for(const v of a)y.has(v.group)||(y.set(v.group,[]),w.push(v.group)),y.get(v.group).push(v);return w.map(v=>({group:v,hits:y.get(v)}))},[a]);if(!i)return null;let L=-1;return Ln.createPortal(n.jsx("div",{className:t.mask,onClick:d,role:"presentation",children:n.jsxs("div",{className:t.panel,onClick:w=>w.stopPropagation(),role:"dialog","aria-modal":"true",children:[n.jsx("div",{className:t.inputWrap,children:n.jsx(ie,{ref:g,value:r,onChange:w=>x(w.target.value),prefix:n.jsx(mt,{}),placeholder:e("placeholder"),allowClear:!0})}),c&&n.jsx("div",{className:t.notice,children:e("remoteFailed")}),u&&n.jsx("div",{className:t.notice,children:e("partialFailed")}),l&&n.jsx("div",{className:t.notice,children:e("loading")}),n.jsx("div",{className:t.list,children:a.length===0&&!l?n.jsx(rt,{image:rt.PRESENTED_IMAGE_SIMPLE,description:e("empty")}):I.map(({group:w,hits:y})=>n.jsxs("div",{children:[n.jsx("div",{className:t.group,children:e(`group.${w}`,{defaultValue:w})}),y.map(v=>{L+=1;const M=L;return n.jsxs("div",{className:F(t.row,M===s&&t.rowActive),onMouseEnter:()=>f(M),onClick:()=>j(v),children:[n.jsx("span",{className:t.icon,children:n.jsx(Ua,{hit:v})}),n.jsxs("div",{className:t.body,children:[n.jsx("div",{className:t.title,children:v.title}),v.subtitle?n.jsx("div",{className:t.subtitle,children:v.subtitle}):null]}),n.jsx("div",{className:t.tags,children:(v.tags??[]).map(A=>n.jsx(me,{children:e(`tag.${A}`,{defaultValue:A})},A))})]},`${v.provider}:${v.id}`)})]},w))}),n.jsxs("div",{className:t.footer,children:[n.jsxs("span",{children:["↑↓ ",e("hintMove")]}),n.jsxs("span",{children:["Enter ",e("hintOpen")]}),n.jsxs("span",{children:["Esc ",e("hintClose")]})]})]})}),document.body)},Fo=({className:t,onSuccess:e,token:i})=>{const{message:r}=ke.useApp(),{t:a}=U("authorization"),{t:s}=U("common"),[l]=W.useForm(),{run:c,loading:u}=ce(async d=>J.authorization.changePassword(d,i?{headers:{Authorization:`Bearer ${i}`}}:{}),{manual:!0,onSuccess:()=>{r.success(a("user.passwordChanged")),l.resetFields(),e==null||e()},onError:d=>{if(d instanceof _n){const x=d.code??"normal";r.error(a(`user.passwordChangeFailed.${x}`,{error:d.message,defaultValue:"Password change failed: {{error}}"}))}else r.error(a("user.passwordChangeFailed.normal",{error:d.message,defaultValue:"Password change failed: {{error}}"}));console.error("Failed to change password:",d)}});return n.jsxs(W,{form:l,layout:"vertical",onFinish:c,style:{maxWidth:500,margin:"0 auto"},className:F("profile-password",t),children:[n.jsx(W.Item,{name:"old_password",label:a("user.oldPassword"),rules:[{required:!0,message:a("validation.oldPasswordRequired")}],className:F("profile-password-item","profile-password-item-old-password"),children:n.jsx(ie.Password,{})}),n.jsx(W.Item,{name:"new_password",label:a("user.newPassword"),rules:[{required:!0,message:a("validation.newPasswordRequired")},{min:8,message:a("validation.passwordMinLength")}],className:F("profile-password-item","profile-password-item-new-password"),children:n.jsx(ie.Password,{})}),n.jsx(W.Item,{name:"confirm_password",label:a("user.confirmPassword"),className:F("profile-password-item","profile-password-item-confirm-password"),rules:[{required:!0,message:a("validation.confirmPasswordRequired")},({getFieldValue:d})=>({validator(x,f){return!f||d("new_password")===f?Promise.resolve():Promise.reject(new Error(a("validation.passwordMismatch")))}})],children:n.jsx(ie.Password,{})}),n.jsx(W.Item,{className:F("profile-password-item","profile-password-item-submit"),children:n.jsx(V,{type:"primary",htmlType:"submit",loading:u,children:s("save")})})]})},$o=({user:t,onSuccess:e})=>{const{message:i}=ke.useApp(),{t:r}=U("authorization"),{t:a}=U("common"),[s,l]=p.useState(0),[c,u]=p.useState(!1),[d,x]=p.useState(!0),[f,m]=p.useState(""),[j,g]=p.useState("totp"),[I,L]=p.useState(!1),[w,y]=p.useState("password"),[v,M]=p.useState(""),[A,Q]=p.useState(""),[C,N]=p.useState(""),[X,T]=p.useState(""),[S,R]=p.useState(0);p.useEffect(()=>{if(S<=0)return;const _=setTimeout(()=>R(Y=>Y-1),1e3);return()=>clearTimeout(_)},[S]);const{run:D,data:z={secret:"",qr_code:"",token:void 0}}=ce(()=>J.authorization.enableMfa({mfa_type:j}),{manual:!0,onSuccess:()=>{l(1)},onBefore:()=>{u(!0)},onFinally:()=>{u(!1)}}),ee=async()=>{if(!f){i.warning(r("mfa.enterVerificationCode"));return}const _={code:f,mfa_type:j};"token"in z&&(_.token=z.token);try{u(!0),await J.authorization.verifyAndActivateMfa(_),i.success(r("mfa.enableSuccess")),l(2),e()}catch(Y){i.error(r("mfa.verificationFailed")),console.error("Failed to verify MFA:",Y)}finally{u(!1)}},P=()=>{L(!1),y("password"),M(""),Q(""),N(""),T(""),R(0)},{runAsync:O,loading:$}=ce(()=>J.authorization.sendDisableMfaCode(),{manual:!0}),ae=async()=>{try{const _=await O();T((_==null?void 0:_.token)??""),N(""),R(60),i.success(r("mfa.codeSent",{defaultValue:"Verification code has been sent to your email"}))}catch(_){i.error(_ instanceof Error?_.message:a("operationFailed")),console.error("Failed to send disable-MFA code:",_)}},te=async()=>{if(w==="email"){if(!X){i.warning(r("mfa.sendCodeFirst",{defaultValue:"Please send the verification code first"}));return}if(!C){i.warning(r("mfa.enterVerificationCode"));return}}else if(w==="totp"){if(!A){i.warning(r("mfa.enterVerificationCode"));return}}else if(!v){i.warning(r("mfa.enterPassword",{defaultValue:"Enter your password"}));return}const _={password:"",mfa_code:"",email_code:"",email_token:""};w==="email"?(_.email_code=C,_.email_token=X):w==="totp"?_.mfa_code=A:_.password=v;try{u(!0),await J.authorization.disableMfa(_),i.success(r("mfa.disableSuccess")),P(),e()}catch(Y){i.error(Y instanceof Error?Y.message:a("operationFailed")),console.error("Failed to disable MFA:",Y),w==="email"&&(T(""),N(""),R(0))}finally{u(!1)}},le=()=>{if(!t)return null;if(t.mfa_enabled)return n.jsx(Mt,{status:"success",title:r("mfa.enabled"),subTitle:r("mfa.enabledDescription"),extra:n.jsx(V,{danger:!0,onClick:()=>L(!0),children:r("mfa.disable")})});const _=()=>{var Y;switch(s){case 0:return n.jsxs("div",{style:{textAlign:"center",marginTop:20},children:[n.jsx(Oe,{message:n.jsxs("div",{children:[n.jsx("p",{children:r("mfa.setupInfo")}),n.jsx("p",{children:r(j==="totp"?"mfa.totpDescription":"mfa.emailDescription")})]}),type:"info",showIcon:!0,style:{marginBottom:20}}),n.jsx(V,{type:"primary",onClick:D,loading:c,children:r("mfa.startSetup")})]});case 1:return n.jsxs("div",{style:{textAlign:"center",marginTop:20},children:[n.jsx(Oe,{message:r("mfa.scanQrCode"),type:"info",showIcon:!0,style:{marginBottom:20,display:j==="totp"?"block":"none"}}),n.jsx("div",{style:{display:j==="totp"?"flex":"none",justifyContent:"center",marginBottom:24},children:n.jsx(pi,{value:z.qr_code??"",size:200})}),n.jsx("div",{style:{marginBottom:16,display:j==="email"?"block":"none"},children:n.jsxs("p",{children:[r("user.email"),": ",n.jsx("strong",{children:t==null?void 0:t.email})]})}),n.jsx("div",{style:{marginBottom:16,display:j==="totp"?"block":"none"},children:n.jsxs("p",{children:[r("mfa.secretKey"),": ",n.jsx("strong",{children:d?"*".repeat(((Y=z.secret)==null?void 0:Y.length)??0):z.secret}),n.jsx(V,{type:"link",onClick:()=>x(!d),icon:d?n.jsx(An,{}):n.jsx(mi,{})})]})}),n.jsx("div",{style:{marginBottom:24},children:n.jsx(ie,{placeholder:r("mfa.enterCode"),style:{width:200},maxLength:6,value:f,onChange:fe=>m(fe.target.value)})}),n.jsxs(se,{children:[n.jsx(V,{onClick:()=>l(0),children:a("previous")}),n.jsx(V,{type:"primary",onClick:ee,loading:c,children:a("verify")})]})]});case 2:return n.jsx(Mt,{status:"success",title:r("mfa.setupSuccess"),subTitle:r("mfa.setupSuccessDescription"),extra:n.jsx(V,{type:"primary",onClick:()=>l(0),children:a("done")})});default:return null}};return n.jsxs("div",{children:[n.jsxs("div",{style:{display:s===2?"none":"unset"},children:[n.jsx($t,{defaultValue:"totp",onChange:Y=>{g(Y),l(0)},value:j,options:[{value:"totp",icon:n.jsx(ci,{}),label:r("mfa.totp",{defaultValue:"TOTP"})},{value:"email",icon:n.jsx(di,{}),label:r("mfa.email",{defaultValue:"E-Mail"})}]}),n.jsx(Rn,{})]}),n.jsx(ui,{current:s,items:[{title:r(j==="totp"?"mfa.totpStep1":"mfa.emailStep1"),description:r(j==="totp"?"mfa.totpStep1Description":"mfa.emailStep1Description")},{title:r(j==="totp"?"mfa.totpStep2":"mfa.emailStep2"),description:r(j==="totp"?"mfa.totpStep2Description":"mfa.emailStep2Description")},{title:r(j==="totp"?"mfa.totpStep3":"mfa.emailStep3"),description:r(j==="totp"?"mfa.totpStep3Description":"mfa.emailStep3Description")}],style:{marginBottom:30}}),_()]})};return n.jsxs("div",{style:{padding:8},children:[le(),n.jsxs(Ye,{title:r("mfa.confirmDisable"),open:I,onOk:te,okText:r("mfa.disable"),okButtonProps:{danger:!0,loading:c},onCancel:P,destroyOnHidden:!0,getContainer:".site-layout",children:[n.jsx(Oe,{message:r("mfa.disableWarning"),type:"warning",showIcon:!0,style:{marginBottom:16}}),n.jsx("p",{children:r("mfa.disableVerifyDescription",{defaultValue:"For security reasons, please verify your identity with your password or a verification code."})}),n.jsx($t,{block:!0,value:w,onChange:_=>y(_),options:[{value:"password",label:r("mfa.methodPassword",{defaultValue:"Password"})},...(t==null?void 0:t.mfa_type)==="totp"?[{value:"totp",label:r("mfa.totp",{defaultValue:"TOTP"})}]:[],{value:"email",label:r("mfa.methodEmailCode",{defaultValue:"Email code"})}],style:{marginBottom:16}}),w==="password"&&n.jsx(ie.Password,{placeholder:r("mfa.enterPassword",{defaultValue:"Enter your password"}),autoComplete:"current-password",value:v,onChange:_=>M(_.target.value),onPressEnter:te}),w==="totp"&&n.jsx(ie,{placeholder:r("mfa.enterTotpCode",{defaultValue:"Enter the 6-digit code from your authenticator app"}),maxLength:6,value:A,onChange:_=>Q(_.target.value),onPressEnter:te}),w==="email"&&n.jsxs(se.Compact,{style:{width:"100%"},children:[n.jsx(ie,{placeholder:r("mfa.enterEmailCode",{defaultValue:"Enter the 6-digit code sent to your email"}),maxLength:6,value:C,onChange:_=>N(_.target.value),onPressEnter:te}),n.jsx(V,{onClick:ae,loading:$,disabled:S>0,children:S>0?r("mfa.resendIn",{defaultValue:"Resend ({{seconds}}s)",seconds:S}):r("mfa.sendCode",{defaultValue:"Send code"})})]})]})]})},Oa=({open:t,user:e,onClose:i,onSuccess:r})=>{const{message:a}=ke.useApp(),{t:s}=U("authorization"),{t:l}=U("common"),[c]=W.useForm(),[u,d]=p.useState("edit"),[x,f]=p.useState(""),[m,j]=p.useState(!1),g=(e==null?void 0:e.email_change_requires_verification)===!0;p.useEffect(()=>{t||(d("edit"),f(""),c.resetFields())},[t,c]);const I=v=>{a.error(v instanceof Error?v.message:l("operationFailed"))},L=async()=>{const v=c.getFieldValue("email");j(!0);try{const M=await J.authorization.sendCurrentUserEmailCode({email:v});f(M.token),d("code"),a.success(s("profile.codeSent"))}catch(M){I(M)}finally{j(!1)}},w=async()=>{const v=await c.validateFields();j(!0);try{await J.authorization.confirmCurrentUserEmailChange({email:v.email,token:g?x:"",code:g&&v.code||""}),a.success(s("profile.emailChanged")),r(),i()}catch(M){if((M instanceof _n||M instanceof Error?M.message:"")==="invalid verification code"){f(""),d("edit"),c.setFieldsValue({code:void 0}),I(M);return}I(M)}finally{j(!1)}},y=()=>{c.setFieldsValue({code:void 0}),d("edit")};return n.jsx(Ye,{open:t,title:s("profile.changeEmailTitle"),onCancel:i,footer:null,destroyOnClose:!0,children:n.jsxs(W,{form:c,layout:"vertical",children:[n.jsx(W.Item,{name:"email",label:s("profile.newEmail"),rules:[{required:!0,message:s("user.emailRequired")},{type:"email",message:s("user.emailInvalid")}],children:n.jsx(ie,{disabled:g&&u==="code"})}),g&&u==="code"&&n.jsx(W.Item,{name:"code",label:s("profile.verificationCode"),rules:[{required:!0,message:s("profile.verificationCode")}],children:n.jsx(ie,{})}),g&&u==="edit"?n.jsx(V,{type:"primary",loading:m,onClick:()=>c.validateFields(["email"]).then(L),children:s("profile.sendCode")}):n.jsxs(n.Fragment,{children:[g&&n.jsx(V,{style:{marginRight:8},onClick:y,children:s("profile.back")}),n.jsx(V,{type:"primary",loading:m,onClick:w,children:s("profile.confirmChange")})]})]})})},Ao=({user:t,onSuccess:e})=>{const{message:i}=ke.useApp(),{t:r}=U("authorization"),{t:a}=U("common"),[s]=W.useForm(),[l,c]=p.useState(!1),[u,d]=p.useState(!1);Ft.useEffect(()=>{t&&s.setFieldsValue({username:t.username,email:t.email,full_name:t.full_name,phone:t.phone||"",avatar:t.avatar})},[t,s]);const x=async f=>{try{c(!0),await J.authorization.updateCurrentUser(f),i.success(a("updateSuccess")),e()}catch(m){i.error(a("updateFailed")),console.error("Failed to update user information:",m)}finally{c(!1)}};return n.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center"},children:[n.jsxs("div",{style:{marginBottom:24,textAlign:"center"},children:[n.jsx("h2",{children:(t==null?void 0:t.full_name)||(t==null?void 0:t.username)}),(t==null?void 0:t.roles)&&t.roles.length>0&&n.jsxs("div",{children:[r("user.roles"),": ",t.roles.map(f=>f.name).join(", ")]})]}),n.jsxs(W,{form:s,layout:"vertical",onFinish:x,style:{width:"100%",maxWidth:500},children:[n.jsx(W.Item,{style:{marginBottom:24,textAlign:"center",justifyItems:"center"},name:"avatar",children:n.jsx(aa,{})}),n.jsx(W.Item,{name:"username",label:r("user.username"),children:n.jsx(ie,{disabled:!0})}),n.jsx(W.Item,{label:r("user.email"),children:n.jsxs("div",{style:{display:"flex",gap:8},children:[n.jsx(W.Item,{name:"email",noStyle:!0,rules:[{required:!0,message:r("validation.emailRequired")},{type:"email",message:r("validation.emailInvalid")}],children:n.jsx(ie,{disabled:!0,style:{flex:1}})}),(t==null?void 0:t.source)!=="ldap"&&n.jsx(V,{onClick:()=>d(!0),children:r("profile.changeEmail")})]})}),n.jsx(W.Item,{name:"full_name",label:r("user.fullName"),rules:[{required:!0,message:r("validation.fullNameRequired")}],children:n.jsx(ie,{})}),n.jsx(W.Item,{name:"phone",label:r("user.phone"),children:n.jsx(ie,{})}),n.jsx(W.Item,{children:n.jsx(V,{type:"primary",htmlType:"submit",loading:l,children:a("save")})})]}),n.jsx(Oa,{open:u,user:t,onClose:()=>d(!1),onSuccess:e})]})},{Text:Ue}=ue,Po=()=>{const{message:t}=ke.useApp(),{t:e}=U("authorization"),{t:i}=U("common"),[r,a]=p.useState(null),[s,l]=p.useState(!1),[c,u]=p.useState(!1),[d,x]=p.useState(!1),{data:f=[],loading:m,run:j}=ce(()=>J.authorization.getUserSessions({}),{onError:w=>{t.error(e("session.getSessionsFailed",{error:w,defaultValue:"Failed to get session list: {{error}}"}))}}),{run:g}=ce(w=>J.authorization.terminateSession({id:w}),{onSuccess:()=>{t.success(e("session.terminateSuccess",{defaultValue:"Session terminated successfully"})),j()},onError:w=>{t.error(e("session.terminateFailed",{error:w,defaultValue:"Failed to terminate session: {{error}}"}))},onFinally:()=>{a(null)},onBefore:([w])=>{a(w)},manual:!0}),{run:I}=ce(()=>J.authorization.terminateOtherSessions({include_mcp:d}),{onSuccess:()=>{t.success(e("session.terminateAllSuccess",{defaultValue:"All other sessions terminated successfully"})),j()},onError:w=>{t.error(e("session.terminateAllFailed",{error:w,defaultValue:"Failed to terminate all other sessions: {{error}}"}))},onFinally:()=>{l(!1),u(!1),x(!1)},onBefore:()=>{l(!0)},manual:!0}),L=[{title:e("session.type",{defaultValue:"Type"}),dataIndex:"type",key:"type",render:w=>w==="mcp"?n.jsx(me,{color:"purple",children:e("session.typeMCP",{defaultValue:"MCP"})}):n.jsx(me,{children:e("session.typeConsole",{defaultValue:"Console"})})},{title:e("session.device"),dataIndex:"user_agent",key:"device",render:(w,y)=>n.jsxs(se,{direction:"vertical",size:0,children:[n.jsxs(se,{children:[y.type==="mcp"?n.jsx(hi,{}):n.jsx(fi,{}),n.jsx(Ue,{strong:!0,children:y.client_name||w})]}),y.type==="mcp"?n.jsx(Ue,{type:"secondary",children:y.organization_name||y.organization_id}):n.jsxs(se,{children:[n.jsx(xi,{}),n.jsx(Ue,{type:"secondary",children:y.location})]})]})},{title:e("session.ipAddress"),dataIndex:"ip_address",key:"ip_address",render:w=>w?n.jsxs(se,{children:[n.jsx(gi,{}),n.jsx("span",{children:w})]}):n.jsx(Ue,{type:"secondary",children:"-"})},{title:e("session.lastActive"),dataIndex:"last_active_at",key:"last_active",render:w=>n.jsxs(se,{children:[n.jsx(yi,{}),n.jsx("span",{children:ht(w)})]})},{title:e("session.status"),key:"status",render:w=>w.is_current?n.jsx(me,{color:"green",children:e("session.current")}):n.jsx(me,{color:"blue",children:e("session.active")})},{title:i("actions"),key:"action",render:w=>w.is_current?n.jsx(Ue,{type:"secondary",children:e("session.currentSession")}):n.jsx(Ut,{title:e("session.confirmTerminate"),onConfirm:()=>g(w.id),okText:i("confirm"),cancelText:i("cancel"),children:n.jsx(V,{type:"link",danger:!0,loading:r===w.id,children:e("session.terminate")})})}];return n.jsxs(se,{direction:"vertical",style:{padding:8,width:"100%"},children:[n.jsxs(se,{direction:"horizontal",style:{float:"right"},children:[f.length>1&&n.jsx(V,{danger:!0,loading:s,onClick:()=>{x(!1),u(!0)},children:e("session.terminateOthers")}),n.jsx(V,{onClick:()=>j(),loading:m,children:i("refresh")})]}),!m&&f.length===0?n.jsx(rt,{description:e("session.noSessions")}):n.jsx(Ot,{columns:L,dataSource:f,rowKey:"id",loading:m,pagination:!1}),n.jsx(Ye,{title:e("session.terminateOthers"),open:c,onCancel:()=>{u(!1),x(!1)},onOk:()=>I(),confirmLoading:s,okText:i("confirm"),cancelText:i("cancel"),okButtonProps:{danger:!0},children:n.jsxs(se,{direction:"vertical",children:[n.jsx("span",{children:e("session.confirmTerminateAll")}),n.jsx(bi,{checked:d,onChange:w=>x(w.target.checked),children:e("session.includeMCP",{defaultValue:"Also terminate MCP sessions"})})]})})]})};function Wa(t){const{parsed:e,isJSON:i}=Ui(t);return i&&typeof e=="object"&&e!==null?{text:t,value:e}:{text:t}}function Do(t){if(typeof t=="string")return{text:t};const e=JSON.stringify(t,null,2);return typeof t=="object"&&t!==null?{text:e,value:t}:{text:e}}const Ha=({children:t,fallback:e})=>{const[i,r]=p.useState(!1);return p.useEffect(()=>{let a=0;const s=window.requestAnimationFrame(()=>{a=window.requestAnimationFrame(()=>r(!0))});return()=>{window.cancelAnimationFrame(s),window.cancelAnimationFrame(a)}},[]),i?n.jsx(n.Fragment,{children:t}):n.jsx(n.Fragment,{children:e??n.jsx("div",{style:{textAlign:"center",padding:"16px 0"},children:n.jsx(ze,{size:"small"})})})},Ka=({payload:t,maxHeight:e})=>{const[i,r]=p.useState("raw"),a=n.jsx("pre",{style:{background:"var(--ant-color-bg-container)",border:"1px solid var(--ant-color-border)",borderRadius:6,padding:12,maxHeight:e,overflow:"auto",fontSize:12,lineHeight:1.5,whiteSpace:"pre-wrap",wordBreak:"break-all",margin:0},children:t.text});return t.value?n.jsxs("div",{style:{position:"relative"},children:[n.jsx("div",{className:"json-block-mode-toggle",style:{position:"absolute",top:6,right:6,zIndex:2},children:n.jsx($t,{size:"small",value:i,onChange:s=>r(s),options:[{value:"raw",icon:n.jsx(wi,{}),title:"Raw"},{value:"json",icon:n.jsx(ji,{}),title:"JSON"}]})}),i==="json"?n.jsx(Ha,{children:n.jsx(vi,{style:{background:"var(--ant-color-bg-container)",border:"1px solid var(--ant-color-border)",borderRadius:6,padding:12,maxHeight:e,overflow:"auto",whiteSpace:"pre-wrap",wordBreak:"break-all",margin:0},value:t.value})}):a]}):a},qa=({open:t,details:e,onClose:i})=>{const{t:r}=U("authorization"),a=p.useMemo(()=>Wa(Oi(e)),[e]);return n.jsx(ki,{title:r("auditLog.details"),open:t,onClose:i,width:800,destroyOnHidden:!0,getContainer:".site-layout",styles:{body:{paddingRight:0},wrapper:{maxWidth:"100%"}},children:n.jsx("div",{style:{paddingRight:24},children:n.jsx(Ka,{payload:a,maxHeight:"calc(100vh - 160px)"})})})},{RangePicker:Ja}=Ii,{Option:fn}=Pn,Ya=t=>t||"N/A",Xa=(t,e)=>t==="success"?n.jsx(me,{color:"success",children:e("statuses.success")}):n.jsx(me,{color:"error",children:e("statuses.failed")}),zo=({userId:t,request:e=r=>t?J.authorization.getUserLogs({id:t,...r}):J.authorization.getCurrentUserLogs(r),columnsFilter:i=r=>r})=>{const{message:r}=ke.useApp(),{t:a,i18n:s}=U("authorization"),{t:l}=U("common"),[c,u]=p.useState([]),d=p.useMemo(()=>Wi(c,a),[c,a]),[x,f]=p.useState(null),[m,j]=p.useState({current:1,pageSize:10,total:0}),[g,I]=p.useState({}),[L]=W.useForm(),{loading:w,run:y,data:{data:v}={}}=ce(async(T=g,S=1,R=10)=>e({...T,current:S??1,page_size:R??10}),{onError(T){r.error(a("auditLog.fetchFailed",{error:T}))},onSuccess({total:T}){j(S=>({...S,total:T}))}});p.useEffect(()=>{y(g,1,m.pageSize)},[]),p.useEffect(()=>{J.authorization.listPermissions().then(T=>{u(T??[])}).catch(()=>{u([])})},[]);const M=T=>{j({...m,current:T.current||1,pageSize:T.pageSize||10}),y(g,T.current,T.pageSize)},A=T=>{var R,D,z,ee;const S={search:T.search,action:qi(T.action,d),status:T.status,start_time:(D=(R=T.dateRange)==null?void 0:R[0])==null?void 0:D.toISOString(),end_time:(ee=(z=T.dateRange)==null?void 0:z[1])==null?void 0:ee.toISOString()};I(S),j(P=>({...P,current:1})),y(S,1,m.pageSize)},Q=()=>{L.resetFields(),I({}),j({...m,current:1}),y({},1,m.pageSize)},C=[{title:a("auditLog.timestamp"),dataIndex:"timestamp",key:"timestamp",width:ye.timestamp.width,render:T=>ht(T)},{title:a("auditLog.action"),dataIndex:"action",key:"action",onCell:()=>({style:{minWidth:ye.operation.minWidth}}),render:(T,S)=>Hi(S,a,s.language)},{title:a("auditLog.user_agent"),dataIndex:"user_agent",key:"user_agent",width:ye.userAgent.width,ellipsis:ye.userAgent.ellipsis,render:T=>n.jsx(ue.Text,{ellipsis:{tooltip:T||"N/A"},children:T||"N/A"})},{title:a("auditLog.ip"),dataIndex:"ip",key:"ip",width:ye.ip.width,ellipsis:ye.ip.ellipsis,render:T=>Ya(T)},{title:a("auditLog.status"),dataIndex:"status",key:"status",width:ye.status.width,render:T=>Xa(T,a)},{title:a("auditLog.details"),dataIndex:"details",key:"details",width:ye.details.width,render:(T,S)=>n.jsx(V,{type:"link",icon:n.jsx(An,{}),onClick:()=>f(S)})}],N=i(C).map(T=>T.key!=="username"?T:{...T,width:T.width??ye.username.width,ellipsis:T.ellipsis??ye.username.ellipsis,render:T.render??(S=>n.jsx(ue.Text,{ellipsis:{tooltip:S},children:S}))}),X=N.some(T=>T.key==="username");return n.jsxs("div",{children:[n.jsx(At,{style:{marginBottom:16},children:n.jsx(W,{form:L,layout:"horizontal",onFinish:A,initialValues:g,children:n.jsxs(Si,{gutter:[16,16],children:[n.jsx(Be,{xxl:6,xl:6,lg:8,sm:12,xs:24,children:n.jsx(W.Item,{name:"search",noStyle:!0,children:n.jsx(ie,{placeholder:a("auditLog.searchPlaceholder")})})}),n.jsx(Be,{xxl:4,xl:6,lg:8,sm:12,xs:24,children:n.jsx(W.Item,{name:"action",noStyle:!0,children:n.jsx(Ci,{allowClear:!0,options:d,placeholder:a("auditLog.selectAction"),style:{width:"100%"},filterOption:(T,S)=>{const R=T.trim().toLowerCase();if(!R)return!0;const D=String((S==null?void 0:S.value)??"").toLowerCase(),z=String((S==null?void 0:S.label)??"").toLowerCase();return D.includes(R)||z.includes(R)}})})}),n.jsx(Be,{xxl:3,xl:6,lg:8,sm:12,xs:24,children:n.jsx(W.Item,{name:"status",noStyle:!0,children:n.jsxs(Pn,{allowClear:!0,placeholder:a("auditLog.selectStatus"),style:{width:"100%"},children:[n.jsx(fn,{value:"success",children:a("statuses.success")}),n.jsx(fn,{value:"failed",children:a("statuses.failed")})]})})}),n.jsx(Be,{xxl:6,xl:6,lg:10,md:12,sm:12,xs:24,children:n.jsx(W.Item,{name:"dateRange",noStyle:!0,children:n.jsx(Ja,{style:{width:"100%"}})})}),n.jsx(Be,{xxl:5,xl:24,lg:14,md:24,sm:24,xs:24,style:{textAlign:"right"},children:n.jsxs(se,{children:[n.jsx(V,{onClick:Q,children:l("reset")}),n.jsx(V,{type:"primary",htmlType:"submit",icon:n.jsx(mt,{}),children:l("search")})]})})]})})}),n.jsx(At,{children:n.jsx(Ot,{rowKey:"id",columns:N,dataSource:v,tableLayout:"fixed",pagination:{...m,showSizeChanger:!0,showTotal:T=>l("totalItems",{total:T})},loading:w,onChange:M,scroll:{x:Ki(X)}})}),n.jsx(qa,{open:!!x,details:x==null?void 0:x.details,onClose:()=>f(null)})]})},Ga=({request:t,tableRef:e,...i},r)=>{const[a,s]=p.useState({current:1,pageSize:10}),[l,c]=p.useState(0),{data:u,loading:d,refresh:x}=ce(async()=>{const f=await t({current:a.current,page_size:a.pageSize});return c(f.total),f.data},{refreshDeps:[a]});return p.useImperativeHandle(r,()=>({reload:()=>{x()}})),n.jsx(Ot,{rowKey:"id",loading:d,dataSource:u??[],pagination:{...a,total:l,onChange:(f,m)=>{s({current:f,pageSize:m})}},...i,ref:e})},Vo=({actionRef:t,...e})=>{const[i,r]=p.useState();return p.useEffect(()=>{r(p.forwardRef(Ga))},[]),i?n.jsx(i,{...e,ref:t}):null},sr=({permission:t,permissions:e=[],checkAll:i=!1,fallback:r=null,children:a})=>{const{hasPermission:s,hasAnyPermission:l,hasAllPermissions:c,isAdmin:u,loading:d}=zn();return d?null:u?n.jsx(n.Fragment,{children:a}):t?s(t)?n.jsx(n.Fragment,{children:a}):n.jsx(n.Fragment,{children:r}):e.length>0?(i?c(e):l(e))?n.jsx(n.Fragment,{children:a}):n.jsx(n.Fragment,{children:r}):n.jsx(n.Fragment,{children:a})},xn=t=>{const[e,i]=p.useState(!1),{permission:r,icon:a,tooltip:s,onClick:l,confirm:c,label:u,...d}=t,x=!!d.disabled,[f,m]=p.useState(!1),j=l?async()=>{i(!0);try{await l()}finally{i(!1),m(!1)}}:void 0;let g=n.jsx(V,{type:"link",size:"small",loading:e,icon:a,onClick:c&&!x?void 0:j,...d,children:u&&n.jsx("span",{style:{position:"inherit",top:"-2px"},children:u})});if(c&&!x){const I=async()=>{c.onConfirm?await c.onConfirm():j&&await j()};g=n.jsx(Ut,{title:c.title,description:c.description,onConfirm:I,okText:c.okText,cancelText:c.cancelText,children:g})}return s&&(g=x?n.jsx(We,{title:s,open:f,onOpenChange:m,children:n.jsx("span",{style:{display:"inline-block",cursor:"not-allowed"},children:g})}):n.jsx(We,{title:s,open:f,onOpenChange:m,children:g})),r&&(g=n.jsx(sr,{permission:r,children:g})),g},_o=({actions:t,maxVisibleItems:e})=>{const{modal:i}=ke.useApp(),r=t.filter(c=>!c.hidden);if(!e||r.length<=e)return n.jsx(n.Fragment,{children:r.map(({key:c,...u})=>n.jsx(xn,{...u},c))});const a=r.slice(0,e-1),l=r.slice(e-1).map(c=>{const{key:u,label:d,icon:x,permission:f,onClick:m,confirm:j,disabled:g,tooltip:I}=c,w={key:u,label:d,icon:x,disabled:g,onClick:async()=>{j?i.confirm({title:j.title,content:j.description,onOk:j.onConfirm||m,okText:j.okText,cancelText:j.cancelText}):m&&await m()}};return f?{...w,label:n.jsx(sr,{permission:f,children:n.jsx("span",{children:d??I})})}:w});return n.jsxs(n.Fragment,{children:[a.map(({key:c,...u})=>n.jsx(xn,{...u},c)),n.jsx(pt,{menu:{items:l},trigger:["click"],children:n.jsx(V,{type:"text",size:"small",icon:n.jsx(Ti,{})})})]})},{Text:Qa}=ue,Bo=({kind:t,subjectId:e,readOnly:i})=>{const{message:r}=ke.useApp(),{t:a}=U("authorization"),{t:s}=U("common"),[l]=W.useForm(),c=t==="user"?J.authorization.getUserRateLimit:J.authorization.getServiceAccountRateLimit,u=t==="user"?J.authorization.updateUserRateLimit:J.authorization.updateServiceAccountRateLimit,{data:d,loading:x,refresh:f}=ce(()=>c({id:e}),{ready:!!e,refreshDeps:[e,t],onSuccess:y=>{l.setFieldsValue({rate:y.rate,period:y.period||"1m",burst:y.burst,quota:y.quota,enabled:y.enabled!==!1})}}),{run:m,loading:j}=ce(async y=>u({id:e},{...y,clear:!1,inherited:!1,enabled:y.enabled!==!1}),{manual:!0,onSuccess:()=>{r.success(a("rateLimit.saveSuccess",{defaultValue:"Rate limit override saved"})),f()},onError:y=>{r.error(y.message||a("rateLimit.saveFailed",{defaultValue:"Failed to save override"}))}}),{run:g,loading:I}=ce(async()=>u({id:e},{clear:!0,rate:0,burst:0,quota:0,period:"",quota_period:"",enabled:!1,inherited:!0}),{manual:!0,onSuccess:()=>{r.success(a("rateLimit.resetSuccess",{defaultValue:"Override cleared; type default restored"})),f()},onError:y=>{r.error(y.message)}}),{run:L,loading:w}=ce(async()=>t==="user"?J.authorization.resetUserRateLimit({id:e}):J.authorization.resetServiceAccountRateLimit({id:e}),{manual:!0,onSuccess:()=>{r.success(a("rateLimit.resetCountersSuccess",{defaultValue:"Counters reset"}))},onError:y=>{r.error(y.message)}});return n.jsxs(W,{form:l,layout:"vertical",onFinish:m,disabled:i||x,style:{maxWidth:480,marginTop:16},children:[(d==null?void 0:d.inherited)&&n.jsx(Oe,{type:"info",showIcon:!0,style:{marginBottom:16},message:a("rateLimit.inherited",{defaultValue:"Using the type default. Save to create a subject-specific override."})}),n.jsx(W.Item,{name:"rate",label:a("rateLimit.rate",{defaultValue:"Rate"}),rules:[{required:!0}],children:n.jsx(kt,{min:1,style:{width:"100%"}})}),n.jsx(W.Item,{name:"period",label:a("rateLimit.period",{defaultValue:"Period"}),extra:a("rateLimit.periodHint",{defaultValue:"Examples: 1s, 1m, 1h"}),children:n.jsx(ie,{placeholder:"1m"})}),n.jsx(W.Item,{name:"burst",label:a("rateLimit.burst",{defaultValue:"Burst"}),children:n.jsx(kt,{min:1,style:{width:"100%"}})}),n.jsx(W.Item,{name:"quota",label:a("rateLimit.quota",{defaultValue:"Daily quota (0 = none)"}),children:n.jsx(kt,{min:0,style:{width:"100%"}})}),n.jsx(W.Item,{name:"enabled",label:a("rateLimit.enabled",{defaultValue:"Enabled"}),valuePropName:"checked",extra:a("rateLimit.enabledHint",{defaultValue:"Off: this override is ignored and the type default applies. Use Reset to default to delete the override."}),children:n.jsx(Ni,{})}),!i&&n.jsxs(se,{children:[n.jsx(V,{type:"primary",htmlType:"submit",loading:j,children:s("save",{defaultValue:"Save"})}),n.jsx(Ut,{title:a("rateLimit.resetCountersConfirm",{defaultValue:"Reset rate-limit and quota counters for this subject? They will be able to send requests immediately."}),onConfirm:()=>L(),children:n.jsx(V,{htmlType:"button",icon:n.jsx(Ri,{}),loading:w,children:a("rateLimit.resetCounters",{defaultValue:"Reset counters"})})}),!(d!=null&&d.inherited)&&n.jsx(V,{onClick:()=>g(),loading:I,children:a("rateLimit.resetToDefault",{defaultValue:"Reset to default"})})]}),(d==null?void 0:d.inherited)&&n.jsx(Qa,{type:"secondary",children:a("rateLimit.sourceHint",{defaultValue:"Values shown are inherited."})})]})};function Uo({value:t,onChange:e,disabled:i,hasSavedSecret:r=!1,placeholder:a}){const{t:s}=U("common"),[l,c]=p.useState(!r||t!==void 0);return r&&!l?n.jsxs(se.Compact,{style:{width:"100%"},children:[n.jsx(ie.Password,{disabled:!0,value:"********",style:{flex:1}}),n.jsx(V,{disabled:i,onClick:()=>{c(!0),e==null||e("")},children:s("changeSecret",{defaultValue:"Change"})})]}):n.jsxs(se,{direction:"vertical",style:{width:"100%"},size:4,children:[n.jsx(ie.Password,{disabled:i,value:t??"",placeholder:a,autoComplete:"new-password",onChange:u=>e==null?void 0:e(u.target.value)}),r&&n.jsx(ue.Link,{onClick:()=>{c(!1),e==null||e(void 0)},children:s("keepSavedSecret",{defaultValue:"Keep saved secret"})})]})}const Za=p.lazy(()=>Bn(()=>import("./json-schema-config-form.DQE9ZfKu.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30])).then(t=>({default:t.JsonSchemaConfigForm}))),es=p.lazy(()=>Bn(()=>import("./json-schema-config-form.DQE9ZfKu.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30])).then(t=>({default:t.JsonSchemaConfigFormItem})));function Oo(t){return n.jsx(p.Suspense,{fallback:n.jsx(at,{style:{minHeight:"200px",height:"calc(100vh - 800px)"}}),children:n.jsx(Za,{...t})})}function Wo(t){return n.jsx(p.Suspense,{fallback:n.jsx(at,{style:{minHeight:"200px",height:"calc(100vh - 800px)"}}),children:n.jsx(es,{...t})})}const{Text:gn}=ue,ts={debug:"default",info:"processing",warn:"warning",error:"error"},Ho=({taskId:t,poll:e})=>{const{t:i}=U("task"),{data:r=[],loading:a}=ce(()=>t?J.tasks.getTaskLogs({id:t}):Promise.reject(new Error("No task id")),{refreshDeps:[t],ready:!!t,pollingInterval:e?2e3:0});return n.jsx(At,{title:i("logsTitle",{defaultValue:"Task logs"}),size:"small",style:{marginTop:16},children:a&&!r.length?n.jsx("div",{style:{textAlign:"center",padding:24},children:n.jsx(ze,{})}):r.length?n.jsx("pre",{style:{margin:0,padding:12,maxHeight:320,overflow:"auto",fontSize:12,background:"var(--ant-colorFillTertiary)",borderRadius:6,whiteSpace:"pre-wrap",wordBreak:"break-all"},children:r.map(s=>n.jsxs("div",{style:{marginBottom:4},children:[n.jsx(gn,{type:"secondary",style:{fontSize:11},children:s.created_at?ht(s.created_at):""}),s.level&&n.jsxs(gn,{type:ts[s.level],style:{marginLeft:8,fontSize:11},children:["[",s.level,"]"]}),n.jsx("div",{style:{display:"inline",marginLeft:8},children:s.message})]},s.id))}):n.jsx(rt,{description:i("noLogs",{defaultValue:"No logs yet."})})})},ns=oe(({token:t,css:e})=>({wrap:e`
    width: 100%;
    min-width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    padding: 10px 12px;
    border: 1px solid ${t.colorBorderSecondary};
    border-radius: ${t.borderRadiusLG}px;
    background: ${t.colorFillAlter};
  `,header:e`
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 6px 8px;
    min-width: 0;
    margin-bottom: 4px;
  `,title:e`
    font-weight: 600;
    line-height: 1.4;
    word-break: break-word;
  `,description:e`
    font-size: 13px;
    line-height: 1.45;
    color: ${t.colorTextSecondary};
    word-break: break-word;
  `,toolName:e`
    font-size: 12px;
    font-weight: 400;
    word-break: break-all;
  `,arguments:e`
    .ant-collapse-header {
      padding-inline: 0 !important;
      padding-block: 4px !important;
    }
    .ant-collapse-content-box {
      padding-inline: 0 !important;
      padding-block: 4px 0 !important;
    }
  `,argsPre:e`
    margin: 0;
    max-height: 160px;
    overflow: auto;
    white-space: pre-wrap;
    word-break: break-word;
    font-size: 12px;
    line-height: 1.45;
  `,actions:e`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  `,action:e`
    height: auto;
    min-height: 32px;
    padding-block: 4px;
    padding-inline: 12px;
    white-space: normal;
    text-align: left;
  `}));function rs(t){const e=t.trim();if(!e)return"";try{return JSON.stringify(JSON.parse(e),null,2)}catch{return e}}function is(t){const e=t.description;if(typeof e=="string"&&e.trim())return e.trim();try{const i=JSON.parse(t.arguments||"{}");return typeof i.description=="string"?i.description.trim():""}catch{return""}}function or(t,e){return t?t.id==="approve"?e("chat.hitlExecute",{defaultValue:t.label||"Execute"}):t.id==="reject"?e("chat.hitlDontExecute",{defaultValue:t.label||"Don't execute"}):t.label:""}function as(t,e,i){var a;const r=(a=t.options)==null?void 0:a.find(s=>s.id===e);return or(r,i)||e||"…"}const Ko=({card:t,submitting:e=!1,onSelect:i})=>{var L,w;const{t:r}=U("ai"),{styles:a}=ns(),s=rs(t.arguments||""),[l,c]=p.useState(t.selected_option_id||"");p.useEffect(()=>{c(t.selected_option_id||"")},[t.selected_option_id,t.tool_call_id]);const u=l||t.selected_option_id||"",d=((L=t.title)==null?void 0:L.trim())||t.tool_name,x=!!((w=t.title)!=null&&w.trim()&&t.tool_name&&t.title.trim()!==t.tool_name&&t.tool_name!=="ui_choose"),f=t.kind==="choice"||t.tool_name==="ui_choose",m=is(t),j=!f&&!!s,g=t.status==="abandoned"||t.status==="decided";let I;return t.status==="abandoned"?I=n.jsx(ue.Text,{type:"secondary",children:r("chat.hitlAbandoned",{defaultValue:"You continued without choosing."})}):g&&u?I=n.jsx(ue.Text,{children:r("chat.hitlChose",{defaultValue:"You chose {{label}}.",label:as(t,u,r)})}):g?I=n.jsx(ue.Text,{children:r("chat.hitlChose",{defaultValue:"You chose {{label}}.",label:"…"})}):I=n.jsx("div",{className:a.actions,children:(t.options??[]).map(y=>{const v=u===y.id;return n.jsx(V,{className:a.action,type:v?"primary":"default",loading:e&&v,disabled:e,onClick:()=>{c(y.id),i==null||i(y.id)},children:n.jsxs(it,{vertical:!0,align:"flex-start",children:[n.jsx("span",{children:or(y,r)}),y.description?n.jsx("span",{style:{fontSize:12,fontWeight:400,opacity:.85},children:y.description}):null]})},y.id)})}),n.jsxs("div",{className:a.wrap,children:[n.jsxs("div",{className:a.header,children:[n.jsx("span",{className:a.title,children:d}),x?n.jsx(ue.Text,{className:a.toolName,type:"secondary",code:!0,children:t.tool_name}):null]}),n.jsxs(it,{vertical:!0,gap:8,children:[m?n.jsx("div",{className:a.description,children:m}):null,j?n.jsx(Mi,{className:a.arguments,ghost:!0,size:"small",items:[{key:"arguments",label:r("chat.hitlArguments",{defaultValue:"Arguments"}),children:n.jsx("pre",{className:a.argsPre,children:s})}]}):null,I]})]})};function ss(t){try{return JSON.stringify(JSON.parse(t),null,2)}catch{return t}}const bt=oe(({token:t,css:e})=>({root:e`
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
    width: 100%;
    margin-top: 2px;
  `,rootEnd:e`
    align-items: flex-end;
  `,actions:e`
    display: flex;
    align-items: center;
    gap: 2px;
    width: fit-content;
  `,action:e`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: ${t.colorTextSecondary};
    cursor: pointer;
    &:hover {
      background: ${t.colorPrimaryBg};
      color: ${t.colorText};
    }
  `,chevron:e`
    transform: rotate(0deg);
    transition: transform 0.15s ease;
  `,chevronOpen:e`
    transform: rotate(90deg);
  `,rows:e`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    width: 100%;
    &[hidden] {
      display: none;
    }
  `,run:e`
    width: 100%;
    margin: 0;
    color: ${t.colorTextSecondary};
    font-size: 12px;
  `,summary:e`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    max-width: 100%;
    cursor: pointer;
  `,line:e`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    max-width: 100%;
    margin: 0;
  `,name:e`
    flex: 0 0 auto;
    color: ${t.colorTextSecondary};
    font-family: ${t.fontFamilyCode};
    font-size: 11px;
  `,title:e`
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    color: ${t.colorText};
    font-weight: 650;
    font-size: 12px;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,status:e`
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    gap: 6px;
    color: ${t.colorTextSecondary};
    font-size: 11px;
    &::before {
      content: '';
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: ${t.colorPrimary};
    }
  `,statusRunning:e`
    color: ${t.colorPrimary};
    &::before {
      animation: chat-tool-pulse 1s ease-in-out infinite;
    }
    @keyframes chat-tool-pulse {
      50% { opacity: 0.35; }
    }
    @media (prefers-reduced-motion: reduce) {
      &::before { animation: none; }
    }
  `,statusFailed:e`
    color: ${t.colorError};
    &::before {
      background: ${t.colorError};
    }
  `,pre:e`
    margin: 4px 0 0;
    white-space: pre-wrap;
    color: ${t.colorText};
    font-size: 12px;
    font-family: ${t.fontFamilyCode};
  `}));function os({open:t}){const{styles:e,cx:i}=bt();return n.jsx("svg",{className:i(e.chevron,t&&e.chevronOpen),width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",children:n.jsx("path",{d:"M6 4.5 10 8 6 11.5",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})})}function ls(){return n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",children:[n.jsx("rect",{x:"6",y:"6",width:"7",height:"7",rx:"1.4",fill:"none",stroke:"currentColor",strokeWidth:"1.5"}),n.jsx("path",{d:"M10 6V4.2A1.2 1.2 0 0 0 8.8 3H4.2A1.2 1.2 0 0 0 3 4.2v4.6A1.2 1.2 0 0 0 4.2 10H6",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}function cs(){return n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",children:n.jsx("path",{d:"M3.5 8.2 6.4 11 12.5 5",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})})}function yn({call:t}){var u;const{styles:e,cx:i}=bt(),{t:r}=U("ai"),a=t.status==="running"||t.status==="pending",s=t.status==="failed",l=s?r("chat.toolFailed",{defaultValue:"Failed"}):a?r("chat.toolRunning",{defaultValue:"Running"}):r("chat.toolDone",{defaultValue:"Done"}),c=(u=t.title)==null?void 0:u.trim();return n.jsxs(n.Fragment,{children:[n.jsx("code",{className:e.name,children:t.name}),c?n.jsx("span",{className:e.title,title:c,children:c}):null,n.jsx("span",{className:i(e.status,a&&e.statusRunning,s&&e.statusFailed),children:l})]})}function ds({call:t}){const{styles:e}=bt(),i=t.status==="running"||t.status==="pending";return t.arguments?n.jsx("section",{className:e.run,"aria-busy":i,children:n.jsxs("details",{className:e.run,children:[n.jsx("summary",{className:e.summary,children:n.jsx(yn,{call:t})}),n.jsx("pre",{className:e.pre,children:ss(t.arguments)})]})}):n.jsx("section",{className:e.run,"aria-busy":i,children:n.jsx("p",{className:e.line,children:n.jsx(yn,{call:t})})})}function qo({text:t,tools:e=[],live:i=!1,align:r="start"}){const{styles:a,cx:s}=bt(),{t:l}=U("ai"),[c,u]=p.useState(i),[d,x]=p.useState(!1),f=d?l("chat.copied",{defaultValue:"Copied"}):l("chat.copyMessage",{defaultValue:"Copy message"}),m=c?l("chat.hideToolCalls",{defaultValue:"Hide tool calls"}):l("chat.showToolCalls",{defaultValue:"Show tool calls"});async function j(){try{await Ji(t),x(!0),window.setTimeout(()=>x(!1),1200)}catch{x(!1)}}return!t&&e.length===0?null:n.jsxs("div",{className:s("chat-message-actions",a.root,r==="end"&&a.rootEnd,c&&e.length>0&&"has-tools"),children:[n.jsxs("div",{className:a.actions,children:[t?n.jsx(We,{title:f,placement:"bottom",children:n.jsx("button",{type:"button",className:a.action,"aria-label":f,onClick:()=>void j(),children:d?n.jsx(cs,{}):n.jsx(ls,{})})}):null,e.length>0?n.jsx(We,{title:m,placement:"bottom",children:n.jsx("button",{type:"button",className:a.action,"aria-expanded":c,"aria-label":m,onClick:()=>u(g=>!g),children:n.jsx(os,{open:c})})}):null]}),e.length>0?n.jsx("div",{className:s("chat-tool-log",a.rows),hidden:!c,children:e.map(g=>n.jsx(ds,{call:g},g.id))}):null]})}const us=4,ps=1,ms=4;function hs(t,e){return lr(t,e,"attachment")}function fs(t,e){return lr(t,e,"skill")}function lr(t,e,i){let r=!1;const a=[];for(const s of t){if(s.type===i&&s.id===e){r=!0;continue}a.push(s)}return r?Ke(a):t}function Jo(t,e,i){let r="";for(const a of t)a.type==="text"?r+=a.text:a.type==="skill"&&(r+=i(a.id));return r}function xs(t,e,i){const r=e<0||e>t.length?t.length:e;return{nodes:t.slice(0,r).concat(i,t.slice(r)),caret:r+i.length}}function It(t,e,i){let r=0;for(const s of t)s.type==="attachment"&&i.get(s.id)===e&&(r+=1);return r<(e==="image"?us:e==="audio"?ps:ms)}function Ke(t){const e=[];for(const i of t){const r=e[e.length-1];if(i.type==="text"&&(r==null?void 0:r.type)==="text"){e[e.length-1]={type:"text",id:r.id,text:r.text+i.text};continue}e.push(i)}return e}const cr=["image/png","image/jpeg","image/webp","image/gif"],Xt=["audio/wav","audio/mpeg","audio/mp4","audio/webm"],gs=["text/plain","text/markdown","text/csv","text/html","text/css","text/javascript","text/x-python","text/x-go","text/x-java-source","text/x-sh","text/x-yaml","text/yaml","text/xml","application/json","application/javascript","application/xml","application/x-yaml","application/toml"],dr=512*1024,ys=256*1024,bs=8*1024*1024-64*1024,nt="skill:",zt="domain:";function ge(){const t=globalThis.crypto;return t&&typeof t.randomUUID=="function"?t.randomUUID():`n-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function ve(t,e){return`${t==="skill"?nt:zt}${encodeURIComponent(e)}`}function qe(t){const e=t.startsWith(nt)?nt:t.startsWith(zt)?zt:"";if(!e)return null;try{return{type:e===nt?"skill":"domain",value:decodeURIComponent(t.slice(e.length))}}catch{return null}}function ur(t){let e="";for(const i of t)i.type==="text"&&(e+=i.text);return e}function bn(t,e){return e.some(i=>i.status==="uploading"||i.status==="error")?!1:ur(t).trim()?!0:e.length>0}function Tt(t){return new Map(t.map(e=>[e.id,e.kind]))}function Ae(t){var r;let e=t;(e.length===0||((r=e[0])==null?void 0:r.type)!=="text")&&(e=[{type:"text",id:ge(),text:""},...e]);const i=e[e.length-1];return(!i||i.type!=="text")&&(e=[...e,{type:"text",id:ge(),text:""}]),e}function ws(t){if(t.length===0)return 0;const e=t[t.length-1];return(e==null?void 0:e.type)==="text"&&e.text===""&&t.length>1?t.length-1:t.length}function Vt(t,e){const i=e[e.length-1];if(i){const s=t.findIndex(c=>c.id===i.id),l=s>=0?t[s+1]:void 0;if((l==null?void 0:l.type)==="text")return{id:l.id,offset:0}}const r=[...t].reverse().find(s=>s.type==="text");if((r==null?void 0:r.type)==="text")return{id:r.id,offset:r.text.length};const a=t.find(s=>s.type==="text");return{id:(a==null?void 0:a.type)==="text"?a.id:ge(),offset:0}}function be(t,e,i){let r=Ke(t);if(i.length===0){const c=Ae(r);return{nodes:c,caret:Vt(c,[])}}const a=e?r.findIndex(c=>c.id===e.id&&c.type==="text"):-1;let s=ws(r);if(e&&a>=0){const c=r[a];if((c==null?void 0:c.type)==="text"){const u=Math.max(0,Math.min(e.offset,c.text.length));if(u>0&&u<c.text.length){const d=ge();r=[...r.slice(0,a),{type:"text",id:c.id,text:c.text.slice(0,u)},{type:"text",id:d,text:c.text.slice(u)},...r.slice(a+1)],s=a+1}else u===0?s=a:s=a+1}}const l=Ae(Ke(xs(r,s,i).nodes));return{nodes:l,caret:Vt(l,i)}}function Nt(t,e,i){if(!i){const u=Ae(Ke(t));return{nodes:u,caret:Vt(u,[])}}const r=e?t.findIndex(u=>u.id===e.id&&u.type==="text"):-1;if(!e||r<0){const u=Ae(Ke(t)),d=u.length-1,x=u[d];if((x==null?void 0:x.type)==="text"){const f=u.slice(),m={type:"text",id:x.id,text:x.text+i};return f[d]=m,{nodes:f,caret:{id:x.id,offset:m.text.length}}}return be(u,null,[{type:"text",id:ge(),text:i}])}const a=t[r];if((a==null?void 0:a.type)!=="text")return be(t,null,[{type:"text",id:ge(),text:i}]);const s=Math.max(0,Math.min(e.offset,a.text.length)),l=t.slice(),c={type:"text",id:a.id,text:a.text.slice(0,s)+i+a.text.slice(s)};return l[r]=c,{nodes:Ae(l),caret:{id:a.id,offset:s+i.length}}}function wn(t,e,i){const r=t.findIndex(u=>u.id===e.id&&u.type==="text"),a=r>=0?t[r]:void 0;if(!a||a.type!=="text")return be(t,null,i);const s=a.text.slice(0,e.start),l=a.text.slice(e.end),c=t.map((u,d)=>d===r?{type:"text",id:a.id,text:s+l}:u);return be(c,{id:a.id,offset:s.length},i)}function js(t,e){if(!e)return null;const i=t.findIndex(d=>d.id===e.id&&d.type==="text"),r=i>=0?t[i]:void 0;if(!r||r.type!=="text")return null;const a=Math.max(0,Math.min(e.offset,r.text.length)),s=r.text.slice(0,a),l=/(?:^|\s)@([^\s@]*)$/.exec(s);if(!l)return null;const c=l[1]??"",u=s.length-c.length-1;return u===0&&i>0?null:{id:r.id,start:u,end:a,query:c}}function vs(t,e){const i=t.findIndex(u=>u.id===e&&u.type!=="text"),r=i>=0?t[i]:void 0;if(!r||r.type==="text")return{nodes:t,caret:null};const a=t[i-1],s=r.type==="attachment"?hs(t,e):fs(t,e),l=Ae(s);if((a==null?void 0:a.type)==="text")return{nodes:l,caret:{id:a.id,offset:a.text.length}};const c=l.find(u=>u.type==="text");return{nodes:l,caret:(c==null?void 0:c.type)==="text"?{id:c.id,offset:0}:null}}function ks(t){const e=[];for(const i of t){if(i.type!=="skill")continue;const r=qe(i.id);(r==null?void 0:r.type)==="domain"&&e.push(r.value)}return e}function Yo(t,e){const i=ks(t);if(i.length===e.length&&i.every((s,l)=>s===e[l]))return t;const r=t.filter(s=>{var l;return s.type!=="skill"?!0:((l=qe(s.id))==null?void 0:l.type)!=="domain"}),a=e.map(s=>({type:"skill",id:ve("domain",s)}));return be(r,null,a).nodes}function Xo(t){const e=t.filter(r=>r.type==="skill"),i=[{type:"text",id:ge(),text:""}];return be(i,null,e).nodes}function jn(t,e,i){const r=ve(e,i);return t.some(a=>a.type==="skill"&&a.id===r)}function ot(t){return cr.includes(t)}function lt(t){return Xt.includes(t)}function ct(t){return gs.includes(t)}const Ss={".wav":"audio/wav",".mp3":"audio/mpeg",".mp4":"audio/mp4",".m4a":"audio/mp4",".webm":"audio/webm"},Cs={".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".gif":"image/gif"},Je={".txt":"text/plain",".log":"text/plain",".md":"text/markdown",".markdown":"text/markdown",".csv":"text/csv",".html":"text/html",".htm":"text/html",".css":"text/css",".js":"text/javascript",".mjs":"text/javascript",".cjs":"text/javascript",".ts":"text/plain",".tsx":"text/plain",".jsx":"text/javascript",".json":"application/json",".yaml":"text/yaml",".yml":"text/yaml",".ini":"text/plain",".toml":"application/toml",".xml":"application/xml",".py":"text/x-python",".go":"text/x-go",".java":"text/x-java-source",".sh":"text/x-sh",".bash":"text/x-sh"},Is=Object.keys(Je).join(",");function Gt(t){var s;let e=((s=(t.type??"").split(";",1)[0])==null?void 0:s.trim().toLowerCase())??"";if((e==="video/webm"||e==="audio/webm")&&(e="audio/webm"),(e==="video/mp4"||e==="audio/mp4")&&(e="audio/mp4"),e==="audio/wave"&&(e="audio/wav"),ot(e)||lt(e)||ct(e)||e.startsWith("image/")||e.startsWith("audio/"))return e;const i=(t.name??"").toLowerCase(),r=i.lastIndexOf(".");if(r<0)return e;const a=i.slice(r);return Ss[a]??Cs[a]??Je[a]??e}function pr(t){return ot(t)||t.startsWith("image/")?"image":lt(t)||t.startsWith("audio/")?"audio":ct(t)||Object.values(Je).includes(t)?"file":null}function mr(t,e,i,r){const a=Gt(t);return ot(a)||a.startsWith("image/")?r.image_in?ot(a)?t.size>bs?"image-size":It(e,"image",i)?null:"image-count":"image-type":"image-disabled":lt(a)||a.startsWith("audio/")?r.audio_in?lt(a)?t.size>dr?"audio-size":It(e,"audio",i)?null:"audio-count":"audio-type":"audio-disabled":ct(a)||Object.values(Je).includes(a)?!ct(a)&&!Object.values(Je).includes(a)?"file-type":t.size>ys?"file-size":It(e,"file",i)?null:"file-count":"unsupported"}function vn(t,e,i,r){let a=e;const s=new Map(i),l=[],c=[];return t.forEach((u,d)=>{const x=mr(u,a,s,r);if(x){c.includes(x)||c.push(x);return}const f=Gt(u),m=pr(f)??"file",j=`pending-${d}`;a=[...a,{type:"attachment",id:j}],s.set(j,m),l.push(u)}),{accepted:l,reasons:c}}function Ts(t,e){const i=e.trim().toLowerCase();return i?t.filter(r=>r.label.toLowerCase().includes(i)):[...t]}function Ns(t,e,i){const r=[],a=[],s=[];for(const l of t){if(l.type==="text"){l.text&&r.push({type:"text",text:l.text});continue}if(l.type==="attachment"){const d=e.find(x=>x.id===l.id);if(!(d!=null&&d.fileId))continue;r.push({type:d.kind,file_id:d.fileId,mime:d.mime,name:d.name});continue}const c=qe(l.id);if(!c)continue;const u=i(l.id);r.push({type:"skill",skill_type:c.type,id:c.value,name:u}),c.type==="skill"?a.push(c.value):s.push(c.value)}return{parts:r,skillIds:a,domains:s}}async function Rs(){const t=await navigator.mediaDevices.getDisplayMedia({video:!0}),e=document.createElement("video");e.srcObject=t,await e.play();const i=document.createElement("canvas");return i.width=e.videoWidth,i.height=e.videoHeight,i.getContext("2d").drawImage(e,0,0),t.getTracks().forEach(r=>r.stop()),i}function Ms(t,e){const i=document.createElement("canvas");return i.width=e.w,i.height=e.h,i.getContext("2d").drawImage(t,e.x,e.y,e.w,e.h,0,0,e.w,e.h),new Promise((r,a)=>{i.toBlob(s=>s?r(s):a(new Error("Failed to crop screenshot")),"image/png")})}function Ls(t){return t.some(e=>e.type==="text"&&e.text.trim().length>0)}function dt(t=typeof window<"u"?window:{}){return t.isSecureContext?typeof t.SpeechRecognition=="function"||typeof t.webkitSpeechRecognition=="function":!1}function hr(t){var e;return((e=t.split(";",1)[0])==null?void 0:e.trim().toLowerCase())??""}function Es(t){const e=[];return t.speechSupported&&t.transcript.trim()&&e.push("transcribe"),t.audioIn&&t.audioFile&&t.canAcceptAudio&&e.push("send-voice"),e}const Fs=6e4,$s=24e3,As=["audio/webm","audio/mp4","audio/wav","audio/mpeg"];function Ps(){if(!(typeof MediaRecorder>"u"||typeof MediaRecorder.isTypeSupported!="function"))return As.find(t=>MediaRecorder.isTypeSupported(t))}function Ds(t){return t.includes("mp4")?"mp4":t.includes("mpeg")||t.includes("mp3")?"mp3":t.includes("wav")?"wav":"webm"}function zs(){if(typeof window>"u"||!dt(window))return null;const t=window,e=t.SpeechRecognition||t.webkitSpeechRecognition;return e?new e:null}function Vs(t,e){if(t.size<1||t.size>dr)return null;const i=hr(t.type||e);return Xt.includes(i)?new File([t],`voice.${Ds(i)}`,{type:i}):null}function _s({audioIn:t,lang:e,onAutoStop:i}){const[r,a]=p.useState(!1),s=p.useRef(!1),l=p.useRef(null),c=p.useRef(null),u=p.useRef([]),d=p.useRef("audio/webm"),x=p.useRef(null),f=p.useRef(""),m=p.useRef(null),j=p.useRef(null),g=p.useRef(!1),I=p.useRef(i);I.current=i;const L=p.useRef(t);L.current=t;const w=p.useRef(e);w.current=e;const y=typeof window<"u"&&dt(window),v=()=>{m.current&&(clearTimeout(m.current),m.current=null)},M=()=>{var R,D;(R=x.current)==null||R.abort(),x.current=null;const S=c.current;if(c.current=null,S&&S.state!=="inactive")try{S.stop()}catch{}(D=l.current)==null||D.getTracks().forEach(z=>z.stop()),l.current=null},A=p.useCallback(S=>{v(),s.current=!1,a(!1);const R=j.current;return j.current=null,R==null||R(S),S},[]),Q=p.useCallback(async()=>{var z,ee;const S=f.current.trim(),R=c.current;let D=null;R&&R.state!=="inactive"&&(D=await new Promise(P=>{R.onstop=()=>{const O=new Blob(u.current,{type:d.current});u.current=[],P(Vs(O,d.current))};try{R.stop()}catch{P(null)}}));try{(z=x.current)==null||z.stop()}catch{}return x.current=null,(ee=l.current)==null||ee.getTracks().forEach(P=>P.stop()),l.current=null,c.current=null,!S&&!D?{transcript:"",audioFile:null,error:"empty"}:{transcript:S,audioFile:D}},[]),C=p.useRef(!1),N=p.useCallback(async()=>{if(!s.current||C.current)return{transcript:"",audioFile:null,error:"empty"};C.current=!0,g.current=!1;try{const S=await Q();return A(S)}finally{C.current=!1}},[Q,A]),X=p.useCallback(()=>{g.current=!0,v(),j.current=null,M(),u.current=[],f.current="",s.current=!1,a(!1)},[]),T=p.useCallback(async()=>{var z,ee;if(s.current)return;g.current=!1,f.current="",u.current=[];const S=L.current,R=dt(window);if(!S&&!R)return;let D=null;if(S){try{D=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{const O={transcript:"",audioFile:null,error:"permission"};(z=I.current)==null||z.call(I,O);return}if(g.current){D.getTracks().forEach(O=>O.stop());return}l.current=D;const P=Ps()??"audio/webm";d.current=P;try{const O={audioBitsPerSecond:$s};MediaRecorder.isTypeSupported(P)&&(O.mimeType=P);const $=new MediaRecorder(D,O);d.current=hr($.mimeType||P),$.ondataavailable=ae=>{ae.data.size>0&&u.current.push(ae.data)},$.start(250),c.current=$}catch{D.getTracks().forEach($=>$.stop()),l.current=null;const O={transcript:"",audioFile:null,error:"record"};(ee=I.current)==null||ee.call(I,O);return}}if(R){const P=zs();if(P){P.continuous=!0,P.interimResults=!0,P.lang=w.current||"en-US",P.onresult=O=>{var ae,te;let $="";for(let le=0;le<O.results.length;le+=1)$+=((te=(ae=O.results[le])==null?void 0:ae[0])==null?void 0:te.transcript)??"";f.current=$.trim()},P.onerror=()=>{};try{P.start(),x.current=P}catch{x.current=null}}}s.current=!0,a(!0),v(),m.current=setTimeout(()=>{(async()=>{var P;if(!(!s.current||C.current)){C.current=!0;try{const O=await Q(),$=A(O);(P=I.current)==null||P.call(I,$)}finally{C.current=!1}}})()},Fs)},[Q,A]);return p.useEffect(()=>()=>{v(),M()},[]),{supportedSpeech:y,recording:r,start:T,stop:N,cancel:X}}const Qt="​",Bs=oe(({token:t,css:e})=>({shell:e`
    width: 100%;
    border: 1px solid ${t.colorBorder};
    border-radius: ${t.borderRadiusLG}px;
    background: ${t.colorBgContainer};
    padding: 8px 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    &:focus-within {
      border-color: ${t.colorPrimary};
    }
  `,drag:e`
    border-color: ${t.colorPrimary};
    background: ${t.colorPrimaryBg};
  `,editorWrap:e`
    position: relative;
  `,placeholder:e`
    position: absolute;
    top: 0;
    left: 0;
    color: ${t.colorTextPlaceholder};
    pointer-events: none;
    line-height: 1.6;
  `,editor:e`
    min-height: 48px;
    outline: none;
    white-space: pre-wrap;
    word-break: break-word;
    line-height: 1.6;
  `,text:e`
    white-space: pre-wrap;
    vertical-align: middle;
  `,chip:e`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin: 0 2px;
    padding: 1px 6px;
    min-height: 22px;
    border-radius: 999px;
    background: ${t.colorFillSecondary};
    vertical-align: middle;
    line-height: 18px;
    box-sizing: border-box;
    user-select: none;
    &[data-kind='audio'],
    &[data-kind='image'] {
      cursor: pointer;
    }
    &[data-status='error'] {
      background: ${t.colorErrorBg};
      color: ${t.colorError};
    }
  `,previewMask:e`
    position: fixed;
    inset: 0;
    z-index: 1100;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background: rgba(0, 0, 0, 0.72);
    cursor: zoom-out;
  `,previewImage:e`
    max-width: min(96vw, 1280px);
    max-height: 92vh;
    object-fit: contain;
    border-radius: 8px;
    box-shadow: ${t.boxShadowSecondary};
    cursor: default;
  `,chipLabel:e`
    display: inline-block;
    line-height: 18px;
    font-size: 13px;
  `,inlineThumb:e`
    width: 16px;
    height: 16px;
    object-fit: cover;
    border-radius: 3px;
    display: block;
    flex: none;
  `,chipButton:e`
    border: 0;
    background: transparent;
    padding: 0 2px;
    cursor: pointer;
    color: inherit;
    line-height: 18px;
    font-size: 13px;
  `,menu:e`
    position: absolute;
    left: 0;
    right: 0;
    bottom: calc(100% + 4px);
    z-index: 20;
    max-height: 240px;
    overflow: auto;
    margin: 0;
    padding: 4px;
    list-style: none;
    border: 1px solid ${t.colorBorderSecondary};
    border-radius: ${t.borderRadius}px;
    background: ${t.colorBgElevated};
    box-shadow: ${t.boxShadowSecondary};
  `,menuItem:e`
    display: flex;
    align-items: center;
    gap: 6px;
    width: 100%;
    text-align: start;
    border: 0;
    background: transparent;
    border-radius: ${t.borderRadiusSM}px;
    padding: 6px 8px;
    cursor: pointer;
    color: ${t.colorText};
    &[data-active='true'] {
      background: ${t.colorPrimaryBg};
    }
  `,empty:e`
    padding: 6px 8px;
    color: ${t.colorTextSecondary};
  `,micRecording:e`
    color: ${t.colorError} !important;
  `,voicePanel:e`
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 140px;
  `,frame:e`
    position: relative;
    overflow: hidden;
    max-height: 60vh;
    cursor: crosshair;
    canvas {
      display: block;
      width: 100%;
      height: auto;
      max-height: 60vh;
    }
  `,hint:e`
    margin-bottom: 8px;
    color: ${t.colorTextSecondary};
  `}));function Us(t){const e=Array.from(t.files);if(e.length>0)return e;const i=[];for(const r of Array.from(t.items)){if(r.kind!=="file")continue;const a=r.getAsFile();a&&i.push(a)}return i}function Os(t){const e=[],i=[];for(const r of t)r.type.startsWith("image/")?e.push(r):i.push(r);return[...e,...i]}function ut(t){return t.split(Qt).join("")}function Zt(t){return ut(t.textContent??"")}function Ws(t,e){t.textContent=e.length===0?Qt:e}function Te(t){var c;const e=window.getSelection();if(!e||e.rangeCount===0)return null;const i=e.getRangeAt(0);if(!t.contains(i.startContainer))return null;if(i.startContainer===t){const u=t.childNodes[i.startOffset],d=t.childNodes[i.startOffset-1],x=((c=u==null?void 0:u.dataset)==null?void 0:c.nodeType)==="text"?u:d;return!x||x.nodeType!==Node.ELEMENT_NODE||!x.dataset.nodeId||x.dataset.nodeType!=="text"?null:{id:x.dataset.nodeId,offset:x===d?Zt(x).length:0}}const r=i.startContainer.nodeType===Node.ELEMENT_NODE?i.startContainer:i.startContainer.parentElement,a=r==null?void 0:r.closest("[data-node-id]");if(!a||!t.contains(a))return null;const s=a.getAttribute("data-node-id");if(!s)return null;if(a.getAttribute("data-node-type")!=="text"){const u=a.nextElementSibling,d=u==null?void 0:u.getAttribute("data-node-id");return(u==null?void 0:u.getAttribute("data-node-type"))==="text"&&d?{id:d,offset:0}:null}const l=i.cloneRange();return l.selectNodeContents(a),l.setEnd(i.startContainer,i.startOffset),{id:s,offset:ut(l.toString()).length}}function kn(t,e){const i=t.querySelector(`[data-node-id="${CSS.escape(e.id)}"]`);if(!i)return;const r=window.getSelection();if(!r)return;const a=document.createRange();if(i.getAttribute("data-node-type")==="text"){const s=i.firstChild;if(!s)return;const l=s.textContent??"";let c=0,u=0;for(;u<l.length&&c<e.offset;u+=1)l[u]!==Qt&&(c+=1);a.setStart(s,u),a.collapse(!0)}else a.setStartAfter(i),a.collapse(!0);r.removeAllRanges(),r.addRange(a)}function Hs(t,e){if(t.childNodes.length!==e.length)return!1;for(let i=0;i<e.length;i+=1){const r=t.childNodes[i];if((r==null?void 0:r.nodeType)!==Node.ELEMENT_NODE)return!1;const a=r,s=e[i];if(!s||a.dataset.nodeId!==s.id||a.dataset.nodeType!==s.type||s.type==="text"&&Zt(a)!==s.text)return!1}return!0}function Ks(t,e){var s;const i=[];let r="";const a=()=>{r&&(i.push({type:"text",id:ge(),text:r}),r="")};for(const l of Array.from(t.childNodes)){if(l.nodeType===Node.TEXT_NODE){r+=ut(l.textContent??"");continue}if(l.nodeType!==Node.ELEMENT_NODE)continue;const c=l,u=c.dataset.nodeType,d=c.dataset.nodeId;if((u==="attachment"||u==="skill")&&d){a();const x=e.find(f=>f.id===d&&f.type===u);x&&i.push(x);continue}if(u==="text"&&d){a(),i.push({type:"text",id:d,text:Zt(c)});continue}r+=ut(c.innerText??"")}return a(),i.length===0?[{type:"text",id:((s=e.find(l=>l.type==="text"))==null?void 0:s.id)??ge(),text:""}]:i}function Sn(t){return t.map(e=>`${e.type}:${e.id}`).join("|")}function Cn(t,e,i){return JSON.stringify({nodes:t.nodes,attachments:t.attachments.map(r=>({id:r.id,name:r.name,status:r.status,error:r.error??"",kind:r.kind,preview:r.previewUrl??""})),names:e,labelMark:i})}function qs(t,e){if(typeof t=="string"&&t)return t;if(t instanceof Error&&t.message)return t.message;if(t&&typeof t=="object"){const i=t;if(typeof i.err=="string"&&i.err)return i.err;if(typeof i.message=="string"&&i.message)return i.message}return e}function Js(t){return t instanceof DOMException&&(t.name==="NotAllowedError"||t.name==="AbortError"||t.name==="NotFoundError")}function Ys(t,e){switch(t){case"image-type":return e("chat.imageTypeRejected",{defaultValue:"Only PNG, JPEG, WebP, and GIF images can be added."});case"audio-type":return e("chat.audioTypeRejected",{defaultValue:"Only WAV, MP3, MP4, and WebM audio can be added."});case"audio-size":return e("chat.audioSizeRejected",{defaultValue:"Audio files must be 512KB or smaller."});case"image-size":return e("chat.imageSizeRejected",{defaultValue:"Images must be 8MB or smaller. Choose a smaller image."});case"image-count":return e("chat.imageCountRejected",{defaultValue:"A message can include at most 4 images."});case"audio-count":return e("chat.audioCountRejected",{defaultValue:"A message can include at most 1 audio file."});case"file-type":return e("chat.textFileTypeRejected",{defaultValue:"Only text and code files such as TXT, Markdown, JSON, YAML, CSV, and source files can be added."});case"file-size":return e("chat.textFileSizeRejected",{defaultValue:"Text files must be 256KB or smaller."});case"file-count":return e("chat.textFileCountRejected",{defaultValue:"A message can include at most 4 text files."});case"image-disabled":return e("chat.imageDisabled",{defaultValue:"This model does not accept images."});case"audio-disabled":return e("chat.audioDisabled",{defaultValue:"This model does not accept audio."});default:return e("chat.fileTypeRejected",{defaultValue:"This file type is not supported. Use a PNG, JPEG, WebP, or GIF image, a WAV, MP3, MP4, or WebM audio file, or a text/code file."})}}const Go=({capabilities:t,skills:e,domains:i,value:r,onChange:a,onSend:s,loading:l,onCancel:c,className:u})=>{const{t:d,i18n:x}=U("ai"),{styles:f}=Bs(),m=p.useRef(null),j=p.useRef(null),g=p.useRef(null),I=p.useRef(null),L=p.useRef(null),w=p.useRef(null),y=p.useRef(r),v=p.useRef(""),M=p.useRef(null),A=p.useRef(null),Q=p.useRef(0),C=p.useRef(null),N=p.useRef(null),X=p.useRef(null),T=p.useRef(!1),S=p.useRef(!0),R=p.useRef(!1);y.current=r;const[D,z]=p.useState(null),[ee,P]=p.useState(!1),[O,$]=p.useState(null),[ae,te]=p.useState(null),[le,_]=p.useState(null),[Y,fe]=p.useState(!1),[Le,Ee]=p.useState(!1),[we,de]=p.useState(null),[Z,pe]=p.useState(null),je=o=>{var b;const h=qe(o);return h?h.type==="domain"?h.value:((b=e.find(k=>k.id===h.value))==null?void 0:b.name)??h.value:o},Se=p.useRef(je);Se.current=je;const E=p.useMemo(()=>({remove:d("chat.removeAttachment",{defaultValue:"Remove"}),play:d("chat.playAudio",{defaultValue:"Play"}),pause:d("chat.pauseAudio",{defaultValue:"Pause"}),retry:d("chat.retryAttachment",{defaultValue:"Retry"}),uploadFailed:d("chat.attachmentUploadFailed",{defaultValue:"Failed to upload the attachment."}),missingFile:d("chat.attachmentMissing",{defaultValue:"The attachment file is missing."}),screenshotFailed:d("chat.screenshotFailed",{defaultValue:"Could not capture the screen."}),cropFailed:d("chat.screenshotCropFailed",{defaultValue:"Could not crop the screenshot."}),holdToTalk:d("chat.holdToTalk",{defaultValue:"Hold to talk"}),voiceTranscribe:d("chat.voiceTranscribe",{defaultValue:"Transcribe"}),voiceSend:d("chat.voiceSend",{defaultValue:"Send voice"}),voiceCancel:d("chat.voiceCancel",{defaultValue:"Cancel"}),voicePermissionDenied:d("chat.voicePermissionDenied",{defaultValue:"Microphone permission denied."}),voiceRecordFailed:d("chat.voiceRecordFailed",{defaultValue:"Could not record audio."}),voiceEmpty:d("chat.voiceEmpty",{defaultValue:"No speech detected."}),voiceAudioBlocked:d("chat.voiceAudioBlocked",{defaultValue:"Cannot add another audio clip to this message."})}),[d]),en=d("chat.inputPlaceholder"),yr=!r.nodes.some(o=>o.type!=="text")&&!ur(r.nodes).trim(),br=bn(r.nodes,r.attachments)&&!Y,wt=dt(),wr=!Ls(r.nodes)&&(t.audio_in||wt)&&!l&&!Y,tn=`${E.remove}|${E.play}|${E.pause}|${E.retry}`,jt=Cn(r,r.nodes.filter(o=>o.type==="skill").map(o=>je(o.id)),tn),jr=p.useMemo(()=>{const o=[];if(t.image_in){const k=d("chat.uploadImage",{defaultValue:"Upload image"});o.push({key:"upload-image",label:k,display:k,run:"image"})}if(t.audio_in){const k=d("chat.uploadAudio",{defaultValue:"Upload audio"});o.push({key:"upload-audio",label:k,display:k,run:"audio"})}if(t.image_in){const k=d("chat.screenshot",{defaultValue:"Screenshot"});o.push({key:"screenshot",label:k,display:k,run:"screenshot"})}{const k=d("chat.uploadTextFile",{defaultValue:"Insert text file"});o.push({key:"upload-file",label:k,display:k,run:"file"})}const h=d("chat.skill",{defaultValue:"Skill"}),b=d("chat.skillDomain",{defaultValue:"Skill domain"});for(const k of e)o.push({key:ve("skill",k.id),label:k.name,display:n.jsxs(n.Fragment,{children:[n.jsx(me,{children:h}),k.name]}),run:"skill",skillType:"skill",skillValue:k.id});for(const k of i)o.push({key:ve("domain",k),label:k,display:n.jsxs(n.Fragment,{children:[n.jsx(me,{children:b}),k]}),run:"skill",skillType:"domain",skillValue:k});return o},[t.audio_in,t.image_in,i,e,d]),Fe=D?Ts(jr,D.mention.query):[],nn=D&&Fe.length>0?Math.min(D.active,Fe.length-1):0;p.useEffect(()=>(S.current=!0,()=>{var o;S.current=!1,(o=C.current)==null||o.pause()}),[]),p.useEffect(()=>{N.current=ae},[ae]),p.useEffect(()=>{if(!le)return;const o=h=>{h.key==="Escape"&&_(null)};return window.addEventListener("keydown",o),()=>window.removeEventListener("keydown",o)},[le]),p.useLayoutEffect(()=>{const o=m.current;if(!o)return;if(v.current===jt&&o.childNodes.length>0){M.current&&(kn(o,M.current),M.current=null);return}const h=o===document.activeElement||o.contains(document.activeElement),b=M.current??(h?Te(o):null);M.current=null,Xs(o,y.current,Se.current,f,E),v.current=jt,b&&kn(o,b)},[E,jt,f]),p.useEffect(()=>{const o=m.current;o&&(o.contentEditable=Y?"false":"true")},[Y]),p.useEffect(()=>{if(!D)return;const o=h=>{var b;(b=j.current)!=null&&b.contains(h.target)||z(null)};return document.addEventListener("mousedown",o),()=>document.removeEventListener("mousedown",o)},[D]);const Ce=(o,h)=>{M.current=h,v.current="",a(o)},rn=o=>{const h=m.current,b=js(o,h?Te(h):null);z(k=>b?k&&k.mention.id===b.id&&k.mention.start===b.start&&k.mention.end===b.end&&k.mention.query===b.query?k:{mention:b,active:0}:null)},vr=o=>{var h;o&&N.current!==o||((h=C.current)==null||h.pause(),N.current=null,te(null))},kr=o=>{const h=y.current.attachments.find(b=>b.id===o);!h||h.kind!=="audio"||(X.current&&(clearTimeout(X.current),X.current=null),C.current&&N.current===o&&(C.current.pause(),C.current.currentTime=0),N.current=null,te(null))},Sr=o=>{const h=y.current.attachments.find(b=>b.id===o);!h||h.kind!=="image"||!h.previewUrl||_({src:h.previewUrl,name:h.name})},an=o=>{o!=null&&o.previewUrl&&(URL.revokeObjectURL(o.previewUrl),vr(o.id))},Qe=o=>{if(T.current)return;const h=y.current,b=h.attachments.find(B=>B.id===o);an(b);const k=vs(h.nodes,o);k.nodes!==h.nodes&&(Ce({nodes:k.nodes,attachments:h.attachments.filter(B=>B.id!==o)},k.caret),z(null))},Cr=o=>{var k;const h=y.current.attachments.find(B=>B.id===o);if(!(h!=null&&h.previewUrl)||h.kind!=="audio")return;if(N.current===o&&C.current){C.current.pause(),N.current=null,te(null);return}(k=C.current)==null||k.pause();const b=new Audio(h.previewUrl);C.current=b,N.current=o,te(o),b.onended=()=>{N.current===o&&(N.current=null,te(null))},b.play().catch(()=>{N.current===o&&(N.current=null,te(null))})},Ir=o=>{const h=y.current;a({...h,attachments:h.attachments.map(b=>b.id===o?{...b,status:"ready",error:void 0}:b)})},sn=o=>{$(o.length===0?null:o.map(h=>Ys(h,d)).join(" "))},$e=(o,h,b="")=>{const k=y.current,B=h?null:m.current?Te(m.current):null,H=vn(o,k.nodes,Tt(k.attachments),t);sn(H.reasons);let K=k.nodes,q=B;if(b){const ne=Nt(K,B,b);K=ne.nodes,q=ne.caret}if(H.accepted.length===0){if(!b)return;Ce({...k,nodes:K},q),z(null);return}const re=H.accepted.map(ne=>{const Ze=Gt(ne),et=pr(Ze)??"file";return{id:ge(),kind:et,name:ne.name||(et==="image"?"image":et==="audio"?"audio":"file"),mime:Ze,file:ne.type===Ze?ne:new File([ne],ne.name,{type:Ze}),previewUrl:et==="file"?void 0:URL.createObjectURL(ne),status:"ready"}}),G=re.map(ne=>({type:"attachment",id:ne.id})),xe=h&&!b?wn(K,h,G):be(K,q,G);Ce({nodes:xe.nodes,attachments:[...k.attachments,...re]},xe.caret),z(null)},Tr=(o,h)=>{const b=y.current,k=ve(o,h);if(jn(b.nodes,o,h)){Qe(k);return}const B=be(b.nodes,null,[{type:"skill",id:k}]);Ce({...b,nodes:B.nodes},B.caret)},Nr=(o,h,b)=>{if(jn(y.current.nodes,h,b)){z(null);return}const k=wn(y.current.nodes,o,[{type:"skill",id:ve(h,b)}]);Ce({...y.current,nodes:k.nodes},k.caret),z(null)},Rr=(o,h)=>{A.current=h;const b=o==="image"?g.current:o==="audio"?I.current:L.current;b&&(b.value="",b.click(),z(null))},Mr=async o=>{z(null);try{const h=await Rs();if(!S.current||h.width<1||h.height<1)return;A.current=o,de({canvas:h,rect:{x:0,y:0,w:h.width,h:h.height}})}catch(h){A.current=null,!Js(h)&&S.current&&$(E.screenshotFailed)}},Lr=async()=>{const o=we;if(!o||o.rect.w<1||o.rect.h<1)return;const h=A.current;A.current=null;try{const b=await Ms(o.canvas,o.rect);if(!S.current)return;de(null);const k=new File([b],"screenshot.png",{type:"image/png"});$e([k],h)}catch{if(!S.current)return;de(null),$(E.cropFailed)}},Er=()=>{A.current=null,de(null)},on=p.useCallback(o=>{if(!S.current||R.current)return;if(o.error==="permission"){R.current=!0,$(E.voicePermissionDenied),pe(null);return}if(o.error==="record"){R.current=!0,$(E.voiceRecordFailed),pe(null);return}const h=y.current,b=!!o.audioFile&&!mr(o.audioFile,h.nodes,Tt(h.attachments),t),k=Es({speechSupported:wt,audioIn:t.audio_in,transcript:o.transcript,audioFile:o.audioFile,canAcceptAudio:b});if(k.length===0){R.current=!0,o.audioFile&&t.audio_in&&!b?$(E.voiceAudioBlocked):$(E.voiceEmpty),pe(null);return}R.current=!0,$(null),pe({actions:k,transcript:o.transcript,audioFile:o.audioFile})},[t,E.voiceAudioBlocked,E.voiceEmpty,E.voicePermissionDenied,E.voiceRecordFailed,wt]),_e=_s({audioIn:t.audio_in,lang:x.language||"en-US",onAutoStop:on}),vt=async o=>{if(l||T.current)return;const h=o??y.current;if(!bn(h.nodes,h.attachments))return;z(null),pe(null);const b=h.attachments.filter(H=>!H.fileId);let k=h;const B=(H,K)=>{k={...k,attachments:k.attachments.map(q=>q.id===H?{...q,...K}:q)},S.current&&a(k)};for(const H of b)if(!H.file){B(H.id,{status:"error",error:E.missingFile});return}if(b.length>0){T.current=!0,fe(!0);for(const H of b)B(H.id,{status:"uploading",error:void 0});for(const H of b)try{const K=await J.ai.uploadChatAttachment({},H.file);if(!(K!=null&&K.id))throw new Error(E.uploadFailed);B(H.id,{fileId:K.id,status:"ready",error:void 0})}catch(K){B(H.id,{status:"error",error:qs(K,E.uploadFailed)}),T.current=!1,S.current&&fe(!1);return}T.current=!1,S.current&&fe(!1)}S.current&&(y.current=k,s(Ns(k.nodes,k.attachments,Se.current)))},Ie=()=>{R.current=!1,pe(null),_e.cancel()},Fr=()=>{if(!(Z!=null&&Z.transcript.trim())){Ie();return}const o=m.current,h=Nt(y.current.nodes,o?Te(o):null,Z.transcript.trim());Ce({...y.current,nodes:h.nodes},h.caret),Ie()},$r=async()=>{const o=Z==null?void 0:Z.audioFile;if(!o){Ie();return}const h=y.current,b=vn([o],h.nodes,Tt(h.attachments),t);if(b.accepted.length===0){sn(b.reasons),Ie();return}const k=b.accepted[0],B={id:ge(),kind:"audio",name:k.name||"voice",mime:k.type,file:k,previewUrl:URL.createObjectURL(k),status:"ready"},H=be(h.nodes,null,[{type:"attachment",id:B.id}]),K={nodes:H.nodes,attachments:[...h.attachments,B]};y.current=K,M.current=H.caret,a(K),R.current=!1,pe(null),await vt(K)},Ar=o=>{o.button!==0||l||Y||_e.recording||(o.preventDefault(),R.current=!1,pe(null),o.currentTarget.setPointerCapture(o.pointerId),_e.start())},ln=o=>{o.button===0&&(o.currentTarget.hasPointerCapture(o.pointerId)&&o.currentTarget.releasePointerCapture(o.pointerId),!R.current&&(async()=>{const h=await _e.stop();R.current||on(h)})())},Pr=()=>{const o=m.current;if(!o||T.current)return;const h=y.current,b=Ks(o,h.nodes),k=q=>q.filter(re=>re.type==="skill").map(re=>Se.current(re.id));if(Sn(h.nodes)===Sn(b)&&Hs(o,b)){const q={nodes:b,attachments:h.attachments};v.current=Cn(q,k(b),tn),a(q),rn(b);return}const B=be(b,null,[]).nodes;h.attachments.filter(q=>!B.some(re=>re.type==="attachment"&&re.id===q.id)).forEach(an);const K={nodes:B,attachments:h.attachments.filter(q=>B.some(re=>re.type==="attachment"&&re.id===q.id))};v.current="",M.current=Te(o),a(K),rn(K.nodes)},Dr=o=>{var re;if(!(((re=m.current)==null?void 0:re.contains(o.target))===!0))return;if(o.key==="Escape"&&Z){o.preventDefault(),Ie();return}if(o.key==="Escape"&&D){o.preventDefault(),z(null);return}if(D&&(o.key==="ArrowDown"||o.key==="ArrowUp")){o.preventDefault();const G=Fe.length;if(G===0)return;const xe=o.key==="ArrowDown"?1:-1;z(ne=>ne&&{...ne,active:(ne.active+xe+G)%G});return}if(o.key==="Enter"&&!o.shiftKey){if(o.preventDefault(),D){const G=Fe[nn];G&&cn(G);return}vt();return}if(o.key==="Enter"&&o.shiftKey){o.preventDefault();const G=m.current,xe=Nt(y.current.nodes,G?Te(G):null,`
`);Ce({...y.current,nodes:xe.nodes},xe.caret);return}const b=window.getSelection();if(b&&!b.isCollapsed)return;const k=m.current;if(!k)return;const B=Te(k);if(!B)return;const H=y.current.nodes,K=H.findIndex(G=>G.id===B.id),q=H[K];if(o.key==="Backspace"&&(q==null?void 0:q.type)==="text"&&B.offset===0){const G=H[K-1];G&&G.type!=="text"&&(o.preventDefault(),Qe(G.id))}if(o.key==="Delete"&&(q==null?void 0:q.type)==="text"&&B.offset===q.text.length){const G=H[K+1];G&&G.type!=="text"&&(o.preventDefault(),Qe(G.id))}},cn=o=>{const h=(D==null?void 0:D.mention)??null;if(o.run==="image"||o.run==="audio"||o.run==="file"){Rr(o.run,h);return}if(o.run==="screenshot"){Mr(h);return}o.skillType&&o.skillValue&&h&&Nr(h,o.skillType,o.skillValue)},zr=o=>{const h=o.clipboardData.getData("text/plain").replace(/\r\n/g,`
`).replace(/\r/g,`
`),b=Os(Us(o.clipboardData));!h&&b.length===0||(o.preventDefault(),$e(b,null,h))},Vr=o=>{var H,K,q,re,G;const h=(K=(H=o.target).closest)==null?void 0:K.call(H,"[data-action]");if(h){const xe=(q=h.closest("[data-node-id]"))==null?void 0:q.getAttribute("data-node-id");if(!xe)return;const ne=h.dataset.action;ne==="remove"?Qe(xe):ne==="retry"&&Ir(xe);return}const b=(G=(re=o.target).closest)==null?void 0:G.call(re,'[data-node-type="attachment"]');if(!b)return;const k=b.getAttribute("data-node-id"),B=b.getAttribute("data-kind");!k||B!=="audio"||(X.current&&clearTimeout(X.current),X.current=setTimeout(()=>{X.current=null,Cr(k)},220))},_r=o=>{var B,H,K,q;const h=(H=(B=o.target).closest)==null?void 0:H.call(B,'[data-node-type="attachment"]');if(!h||(q=(K=o.target).closest)!=null&&q.call(K,"[data-action]"))return;const b=h.getAttribute("data-node-id"),k=h.getAttribute("data-kind");if(!(!b||!k)){if(o.preventDefault(),k==="audio"){kr(b);return}k==="image"&&Sr(b)}},dn=r.nodes.filter(o=>o.type==="skill").length,Br=[...e.map(o=>({key:ve("skill",o.id),label:n.jsxs(n.Fragment,{children:[n.jsx(me,{children:d("chat.skill",{defaultValue:"Skill"})}),o.name]})})),...i.map(o=>({key:ve("domain",o),label:n.jsxs(n.Fragment,{children:[n.jsx(me,{children:d("chat.skillDomain",{defaultValue:"Skill domain"})}),o]})}))];return n.jsxs("div",{className:[f.shell,ee?f.drag:"",u??""].filter(Boolean).join(" "),"data-testid":"chat-composer",onDragEnter:o=>{Array.from(o.dataTransfer.types).includes("Files")&&(o.preventDefault(),Q.current+=1,P(!0))},onDragOver:o=>{Array.from(o.dataTransfer.types).includes("Files")&&(o.preventDefault(),o.dataTransfer.dropEffect="copy")},onDragLeave:()=>{Q.current=Math.max(0,Q.current-1),Q.current===0&&P(!1)},onDrop:o=>{o.preventDefault(),Q.current=0,P(!1);const h=Array.from(o.dataTransfer.files);h.length!==0&&$e(h,null)},onPaste:zr,onKeyDown:Dr,children:[O?n.jsx(Oe,{type:"warning",showIcon:!0,closable:!0,message:O,onClose:()=>$(null)}):null,n.jsxs("div",{className:f.editorWrap,children:[yr?n.jsx("div",{className:f.placeholder,children:en}):null,n.jsx("div",{ref:m,className:f.editor,role:"textbox","aria-multiline":"true","aria-label":en,contentEditable:!Y,suppressContentEditableWarning:!0,onInput:Pr,onMouseDown:o=>{var h,b;(b=(h=o.target).closest)!=null&&b.call(h,"[data-action]")&&o.preventDefault()},onClick:Vr,onDoubleClick:_r}),D?n.jsx("div",{ref:j,className:f.menu,role:"listbox",children:Fe.length===0?n.jsx("div",{className:f.empty,children:d("chat.mentionEmpty",{defaultValue:"No matches"})}):Fe.map((o,h)=>n.jsx("button",{type:"button",role:"option","data-active":h===nn,className:f.menuItem,onMouseDown:b=>b.preventDefault(),onMouseEnter:()=>z(b=>b&&{...b,active:h}),onClick:()=>cn(o),children:o.display},o.key))}):null]}),n.jsxs(it,{justify:"space-between",align:"center",gap:"small",children:[n.jsx(pt,{open:Le,onOpenChange:(o,h)=>{(h.source==="trigger"||o)&&Ee(o)},menu:{selectedKeys:r.nodes.filter(o=>o.type==="skill").map(o=>o.id),onClick:o=>{const h=qe(String(o.key));h&&Tr(h.type,h.value)},items:Br},children:n.jsxs(V,{type:"text",icon:n.jsx(Li,{}),children:[d("chat.skill",{defaultValue:"Skills"})," ","(",dn>0?d("chat.skillsSelected",{defaultValue:"{{count}} selected",count:dn}):d("chat.skillsOptional",{defaultValue:"optional"}),")"]})}),n.jsxs(it,{align:"center",gap:"small",children:[wr?n.jsx(Nn,{open:!!Z,onOpenChange:o=>{o||Ie()},trigger:[],placement:"topRight",content:Z?n.jsxs("div",{className:f.voicePanel,children:[Z.actions.includes("transcribe")?n.jsx(V,{type:"text",block:!0,onClick:Fr,children:E.voiceTranscribe}):null,Z.actions.includes("send-voice")?n.jsx(V,{type:"text",block:!0,onClick:()=>{$r()},children:E.voiceSend}):null,n.jsx(V,{type:"text",block:!0,onClick:Ie,children:E.voiceCancel})]}):null,children:n.jsx(V,{ref:w,type:"text",shape:"circle","aria-label":E.holdToTalk,icon:n.jsx(Ei,{}),className:_e.recording?f.micRecording:void 0,disabled:Y,onPointerDown:Ar,onPointerUp:ln,onPointerCancel:ln,onContextMenu:o=>o.preventDefault()})}):null,l?n.jsx(V,{type:"primary",shape:"circle","aria-label":d("chat.stopGenerating",{defaultValue:"Stop"}),icon:n.jsx(Dn,{}),onClick:c}):n.jsx(V,{type:"primary",shape:"circle","aria-label":d("chat.sendMessage",{defaultValue:"Send"}),icon:n.jsx(Fi,{}),disabled:!br,loading:Y,onClick:()=>{vt()}})]})]}),n.jsx("input",{ref:g,type:"file",accept:cr.join(","),multiple:!0,hidden:!0,onChange:o=>{const h=Array.from(o.target.files??[]);o.target.value="";const b=A.current;A.current=null,h.length!==0&&$e(h,b)}}),n.jsx("input",{ref:I,type:"file",accept:[...Xt,"video/webm",".webm",".wav",".mp3",".mp4",".m4a"].join(","),hidden:!0,onChange:o=>{const h=Array.from(o.target.files??[]);o.target.value="";const b=A.current;A.current=null,h.length!==0&&$e(h,b)}}),n.jsx("input",{ref:L,type:"file",accept:Is,multiple:!0,hidden:!0,onChange:o=>{const h=Array.from(o.target.files??[]);o.target.value="";const b=A.current;A.current=null,h.length!==0&&$e(h,b)}}),le?n.jsx("div",{className:f.previewMask,role:"dialog","aria-modal":"true","aria-label":le.name,onClick:()=>_(null),onKeyDown:o=>{o.key==="Escape"&&_(null)},children:n.jsx("img",{className:f.previewImage,src:le.src,alt:le.name,onClick:o=>o.stopPropagation()})}):null,n.jsx(Ye,{open:we!==null,title:d("chat.screenshotCrop",{defaultValue:"Crop screenshot"}),okText:d("chat.screenshotInsert",{defaultValue:"Insert screenshot"}),cancelText:d("chat.screenshotCancel",{defaultValue:"Cancel"}),onOk:()=>{Lr()},onCancel:Er,destroyOnHidden:!0,width:720,children:we?n.jsxs(n.Fragment,{children:[n.jsx("div",{className:f.hint,children:d("chat.screenshotCropHint",{defaultValue:"Drag to choose an area. Insert uses the whole image unless you drag."})}),n.jsx(Gs,{canvas:we.canvas,rect:we.rect,className:f.frame,onChange:o=>de(h=>h&&{...h,rect:o})})]}):null})]})};function Xs(t,e,i,r,a){t.replaceChildren();for(const s of e.nodes){if(s.type==="text"){const c=document.createElement("span");c.className=r.text,c.dataset.nodeId=s.id,c.dataset.nodeType="text",Ws(c,s.text),t.appendChild(c);continue}const l=document.createElement("span");if(l.className=r.chip,l.contentEditable="false",l.dataset.nodeId=s.id,l.dataset.nodeType=s.type,s.type==="skill")l.append(In(i(s.id),r.chipLabel)),l.append(Rt("remove","×",a.remove,r.chipButton));else{const c=e.attachments.find(u=>u.id===s.id);if(l.dataset.status=(c==null?void 0:c.status)??"ready",l.dataset.kind=(c==null?void 0:c.kind)??"",c!=null&&c.error&&(l.title=c.error),(c==null?void 0:c.kind)==="image"&&c.previewUrl){const u=document.createElement("img");u.className=r.inlineThumb,u.src=c.previewUrl,u.alt=c.name,u.draggable=!1,l.append(u)}l.append(In((c==null?void 0:c.name)??"",r.chipLabel)),(c==null?void 0:c.status)==="error"&&l.append(Rt("retry",a.retry,a.retry,r.chipButton)),l.append(Rt("remove","×",a.remove,r.chipButton))}t.appendChild(l)}}function In(t,e){const i=document.createElement("span");return i.className=e,i.textContent=t,i}function Rt(t,e,i,r){const a=document.createElement("button");return a.type="button",a.dataset.action=t,a.className=r,a.textContent=e,a.setAttribute("aria-label",i),a}const Gs=({canvas:t,rect:e,className:i,onChange:r})=>{const a=p.useRef(null),s=p.useRef(null);p.useEffect(()=>{const c=a.current;if(c)return t.style.width="100%",t.style.height="auto",t.style.display="block",c.insertBefore(t,c.firstChild),()=>{t.remove()}},[t]);const l=c=>{const u=a.current;if(!u||t.width<1||t.height<1)return null;const d=u.getBoundingClientRect();if(d.width<1||d.height<1)return null;const x=Math.round((c.clientX-d.left)/d.width*t.width),f=Math.round((c.clientY-d.top)/d.height*t.height);return{x:Math.max(0,Math.min(t.width,x)),y:Math.max(0,Math.min(t.height,f))}};return n.jsx("div",{ref:a,className:i,onMouseDown:c=>{const u=l(c);u&&(s.current=u)},onMouseMove:c=>{const u=s.current;if(!u)return;const d=l(c);if(!d)return;const x=Math.abs(d.x-u.x),f=Math.abs(d.y-u.y);x<4&&f<4||r({x:Math.min(u.x,d.x),y:Math.min(u.y,d.y),w:x,h:f})},onMouseUp:()=>{s.current=null},onMouseLeave:()=>{s.current=null},children:n.jsx("div",{style:{position:"absolute",left:`${e.x/t.width*100}%`,top:`${e.y/t.height*100}%`,width:`${e.w/t.width*100}%`,height:`${e.h/t.height*100}%`,outline:"2px solid #1677ff",boxShadow:"0 0 0 9999px rgba(0, 0, 0, 0.45)",pointerEvents:"none",zIndex:1}})})},_t="ez-file:";function Qs(){const t={Authorization:`Bearer ${localStorage.getItem("token")||""}`},e=localStorage.getItem("orgID");return e&&(t["X-Scope-OrgID"]=e),t}async function fr(t){const e=await fetch(`/api/files/${encodeURIComponent(t)}`,{headers:Qs()});if(!e.ok)throw new Error("Failed to load file");return e.blob()}const xr=({fileId:t,alt:e,className:i})=>{const[r,a]=p.useState(null),[s,l]=p.useState(!1);return p.useEffect(()=>{let c=null,u=!1;return l(!1),a(null),(async()=>{try{const d=await fr(t);if(u)return;c=URL.createObjectURL(d),a(c)}catch{u||l(!0)}})(),()=>{u=!0,c&&URL.revokeObjectURL(c)}},[t]),s?n.jsx("span",{role:"img","aria-label":e||"Image unavailable",children:"Image unavailable"}):r?n.jsx("img",{src:r,alt:e,className:i,style:{maxWidth:"100%",borderRadius:8}}):n.jsx(ze,{size:"small"})},Qo=t=>{const{src:e,alt:i,className:r}=t;if(typeof e=="string"&&e.startsWith(_t)){const a=e.slice(_t.length);if(a)return n.jsx(xr,{fileId:a,alt:typeof i=="string"?i:void 0,className:r})}return typeof e=="string"?n.jsx("img",{src:e,alt:typeof i=="string"?i:void 0,className:r,style:{maxWidth:"100%"}}):null},Zs={ALLOWED_URI_REGEXP:new RegExp(`^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix|${_t.slice(0,-1)}):|[^a-z]|[a-z+.\\-]+(?:[^a-z+.\\-:]|$))`,"i")},gr=oe(({token:t,css:e})=>({root:e`
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: flex-end;
    width: 100%;
  `,text:e`
    width: 100%;
    text-align: inherit;
  `,image:e`
    max-width: min(100%, 320px);
    border-radius: 8px;
    overflow: hidden;
  `,audioPlayer:e`
    display: flex;
    align-items: center;
    gap: 8px;
    width: min(100%, 240px);
    min-width: 180px;
    padding: 4px 8px 4px 4px;
    border-radius: 8px;
    background: ${t.colorFillQuaternary};
    border: 1px solid ${t.colorBorderSecondary};
  `,playButton:e`
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 50%;
    cursor: pointer;
    color: ${t.colorTextLightSolid};
    background: ${t.colorPrimary};
    font-size: 11px;
    transition: opacity 0.15s ease;
    &:hover {
      opacity: 0.88;
    }
    &:disabled {
      cursor: wait;
      opacity: 0.65;
    }
  `,audioBody:e`
    flex: 1;
    min-width: 0;
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 3px;
  `,progressTrack:e`
    position: relative;
    width: 100%;
    height: 3px;
    border-radius: 999px;
    background: ${t.colorFillSecondary};
    cursor: pointer;
  `,progressFill:e`
    position: absolute;
    inset: 0 auto 0 0;
    border-radius: inherit;
    background: ${t.colorPrimary};
    pointer-events: none;
  `,timeRow:e`
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 10px;
    line-height: 1;
    color: ${t.colorTextTertiary};
    font-variant-numeric: tabular-nums;
  `,timeCurrent:e`
    flex: none;
  `,timeDuration:e`
    flex: none;
    margin-left: auto;
  `,chip:e`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin: 0 2px;
    padding: 0 8px;
    border-radius: 999px;
    background: ${t.colorFillSecondary};
    font-size: 13px;
    user-select: none;
  `}));function Tn(t){if(!Number.isFinite(t)||t<0)return"0:00";const e=Math.floor(t),i=Math.floor(e/60),r=e%60;return`${i}:${r.toString().padStart(2,"0")}`}const eo=({part:t,playLabel:e,pauseLabel:i})=>{const{styles:r}=gr(),a=p.useRef(null),s=p.useRef(null),l=p.useRef(null),c=p.useRef(0),u=p.useRef(!1),[d,x]=p.useState(!1),[f,m]=p.useState(!1),[j,g]=p.useState(0),[I,L]=p.useState(0),w=p.useCallback(C=>{!Number.isFinite(C)||C<=0||Math.abs(c.current-C)<.01||(c.current=C,L(C))},[]),y=p.useCallback(C=>{if(Number.isFinite(C.duration)&&C.duration>0){w(C.duration);return}if(u.current)return;u.current=!0;const N=()=>{!Number.isFinite(C.duration)||C.duration===1/0||(C.removeEventListener("timeupdate",N),w(C.duration),C.currentTime=0,u.current=!1,g(0))};C.addEventListener("timeupdate",N);try{C.currentTime=1e101}catch{u.current=!1,C.removeEventListener("timeupdate",N)}},[w]),v=p.useCallback(async()=>{if(a.current&&s.current)return a.current;const C=await fr(t.file_id);s.current=URL.createObjectURL(C);const N=new Audio(s.current);return N.preload="metadata",N.ontimeupdate=()=>{u.current||g(N.currentTime),c.current<=0&&Number.isFinite(N.duration)&&N.duration>0&&w(N.duration)},N.onloadedmetadata=()=>y(N),N.ondurationchange=()=>{Number.isFinite(N.duration)&&N.duration>0&&w(N.duration)},N.onended=()=>{w(Math.max(N.duration||0,N.currentTime,c.current)),x(!1),g(0)},a.current=N,N},[w,t.file_id,y]);p.useEffect(()=>{let C=!1;return(async()=>{try{const N=await v();if(C)return;N.load()}catch{}})(),()=>{var N;C=!0,(N=a.current)==null||N.pause(),s.current&&(URL.revokeObjectURL(s.current),s.current=null),a.current=null}},[v]);const M=p.useCallback(async()=>{if(d&&a.current){a.current.pause(),x(!1);return}m(!0);try{await(await v()).play(),x(!0)}catch{x(!1)}finally{m(!1)}},[v,d]),A=p.useCallback(async C=>{const N=l.current;if(!N||I<=0)return;const X=N.getBoundingClientRect();if(X.width<=0)return;const S=Math.min(1,Math.max(0,(C.clientX-X.left)/X.width))*I;try{const R=await v();R.currentTime=S,g(S)}catch{}},[I,v]),Q=I>0?Math.min(100,j/I*100):0;return n.jsxs("div",{className:r.audioPlayer,children:[n.jsx("button",{type:"button",className:r.playButton,"aria-label":d?i:e,disabled:f,onClick:()=>void M(),children:d?n.jsx(Dn,{}):n.jsx($i,{})}),n.jsxs("div",{className:r.audioBody,children:[n.jsx("div",{ref:l,className:r.progressTrack,role:"slider","aria-label":t.name,"aria-valuemin":0,"aria-valuemax":Math.floor(I)||0,"aria-valuenow":Math.floor(j),tabIndex:0,onClick:C=>{A(C)},children:n.jsx("div",{className:r.progressFill,style:{width:`${Q}%`}})}),n.jsxs("div",{className:r.timeRow,children:[n.jsx("span",{className:r.timeCurrent,children:Tn(j)}),n.jsx("span",{className:r.timeDuration,children:I>0?Tn(I):"--:--"})]})]})]})},Zo=({parts:t,components:e})=>{const{styles:i}=gr(),{t:r}=U("ai"),a=r("chat.playAudio",{defaultValue:"Play"}),s=r("chat.pauseAudio",{defaultValue:"Pause"});return n.jsx("div",{className:i.root,children:t.map((l,c)=>{const u=`${l.type}-${c}`;switch(l.type){case"text":return l.text?n.jsx("div",{className:i.text,children:n.jsx(Zi,{paragraphTag:"div",content:l.text,components:e,config:{breaks:!0},dompurifyConfig:Zs})},u):null;case"image":return n.jsx("div",{className:i.image,children:n.jsx(xr,{fileId:l.file_id,alt:l.name})},u);case"audio":return n.jsx(eo,{part:l,playLabel:a,pauseLabel:s},u);case"file":return n.jsx("span",{className:i.chip,title:l.name,children:l.name},u);case"skill":return n.jsx("span",{className:i.chip,children:l.name},u);default:return null}})})};function to(t){if(!t||typeof t!="object")return null;const e=t;switch(e.type){case"text":return typeof e.text=="string"?{type:"text",text:e.text}:null;case"image":return typeof e.file_id=="string"&&e.file_id?{type:"image",file_id:e.file_id,mime:e.mime??"",name:e.name??"image"}:null;case"audio":return typeof e.file_id=="string"&&e.file_id?{type:"audio",file_id:e.file_id,mime:e.mime??"",name:e.name??"audio"}:null;case"file":return typeof e.file_id=="string"&&e.file_id?{type:"file",file_id:e.file_id,mime:e.mime??"",name:e.name??"file"}:null;case"skill":return typeof e.id=="string"&&e.id&&typeof e.name=="string"?{type:"skill",skill_type:e.skill_type==="domain"?"domain":"skill",id:e.id,name:e.name}:null;default:return null}}function el(t){if(t==null||typeof t!="object")return;const e=t.parts;if(!Array.isArray(e)||e.length===0)return;const i=[];for(const r of e){const a=to(r);a&&i.push(a)}return i.length>0?i:void 0}function tl(t){return((t==null?void 0:t.length)??0)>0}export{Zo as $,pn as A,Oo as B,vo as C,Lo as D,Ho as E,Yo as F,ge as G,Ge as H,yo as I,Wo as J,qe as K,at as L,To as M,el as N,xo as O,ho as P,Xo as Q,wo as R,Eo as S,Io as T,zo as U,Go as V,Co as W,Jo as X,Qo as Y,Zs as Z,tl as _,ko as a,qo as a0,Ko as a1,Ia as b,So as c,go as d,fo as e,Ca as f,bo as g,Ro as h,Mo as i,jo as j,Fo as k,$o as l,Ao as m,Po as n,_o as o,Vo as p,sr as q,No as r,Bo as s,aa as t,Uo as u,Un as v,Ha as w,Do as x,Ka as y,Wa as z};
