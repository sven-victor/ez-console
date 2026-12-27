const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/json-schema-config-form.BJAWeKhs.js","assets/vendor.JAAaUPVJ.js","assets/vite.CnSqVV0U.js","assets/lodash.Bb75kzRV.js","assets/highlight.DHmnecVl.js","assets/vendor.CfZ7kyuK.css","assets/codemirror.Da9zOtoz.js","assets/index.PJsHudmU.js","assets/ai.Ccbz8gXZ.js","assets/client.B_-yKp17.js","assets/base.CMp38q_F.js","assets/authorization.6T83GVbZ.js","assets/inbox.s5hazDyd.js","assets/mcp.CJZgS1mr.js","assets/oauth.DH4bDBo8.js","assets/system.BiA69fRr.js","assets/tasks.EHt5wOpZ.js","assets/contexts.DJB2_9Gv.js","assets/ai-chat-layout.B2gXphnI.js","assets/ant-design-x.DstHRRXA.js","assets/mermaid.DZ7wGgUE.js","assets/highlighter.Cxc3q81-.js","assets/refractor.C58rGr2X.js","assets/ant-design-x.C_nN0z_s.css","assets/index.CiFTqlrA.css"])))=>i.map(i=>d[i]);
import{j as n,S as ze,u as K,R as Rt,N as cn,D as ut,a as A,b as de,A as $r,r as p,I as Dr,U as zr,M as Ye,d as le,P as In,e as Vr,f as _r,L as Re,g as Br,h as Tn,i as Ur,k as Or,l as Hr,m as Vt,n as Wr,o as Kr,T as ue,B as V,p as qr,q as xe,s as Jr,t as Yr,v as ae,w as Xe,x as Nt,y as Mt,z as Xr,C as He,E as Ve,F as Gr,G as Rn,H as Nn,J as We,K as $e,O as Lt,Q as Zr,V as Qr,W as ei,X as ti,Y as ni,Z as ke,_ as O,$ as se,a0 as Oe,a1 as Et,a2 as ri,a3 as ii,a4 as ai,a5 as si,a6 as Mn,a7 as oi,a8 as li,a9 as ci,aa as di,ab as ui,ac as pi,ad as _t,ae as Ln,af as Bt,ag as mi,ah as fi,ai as hi,aj as xi,ak as gi,al as Ft,am as yi,an as Be,ao as bi,ap as En,aq as wi,ar as ji,as as vi,at as jt,au as ki,av as Si,aw as rt,ax as Ci,ay as Ii,az as Ti,aA as Fn,aB as Ri,aC as Ni}from"./vendor.JAAaUPVJ.js";import{u as Ut,a as An,b as Ot,c as Mi,d as Li}from"./contexts.DJB2_9Gv.js";import{g as Ei,i as Fi,a as Ai,b as Pi,f as pt,c as $i,t as Di,d as zi,e as Vi,A as ye,h as _i,j as Bi,r as Ui,k as Oi}from"./base.CMp38q_F.js";import{a as J}from"./index.PJsHudmU.js";import{A as Hi,a as Wi}from"./ai-chat-layout.B2gXphnI.js";import{b as vt,A as Pn}from"./client.B_-yKp17.js";import{f as Ki}from"./lodash.Bb75kzRV.js";import{_ as $n}from"./vite.CnSqVV0U.js";import{X as qi}from"./ant-design-x.DstHRRXA.js";const it=({style:t,size:e="large"})=>n.jsx("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",height:"100vh",width:"100%",...t},children:n.jsx(ze,{size:e})}),io=({element:t,requiredPermission:e,requiredPermissions:i})=>{const{t:r}=K(),{user:a,loading:s,error:l}=Ut(),{hasPermission:c,hasAllPermissions:d}=An();return s?n.jsx(it,{}):l?l.code==="E4011"?n.jsx(it,{}):n.jsx(Rt,{status:"500",title:"500",subTitle:r("login.fetchCurrentUserError",{defaultValue:"Failed to fetch current user: {{error}}",error:(l==null?void 0:l.message)||l})}):a?e&&!c(e)?n.jsx(cn,{to:"/forbidden",replace:!0}):i&&!d(i)?n.jsx(cn,{to:"/forbidden",replace:!0}):t:(window.location.href=Ei("/login?redirect="+encodeURIComponent(window.location.href)),null)},Ji=de(({token:t,css:e})=>({container:e`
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
    `,iconStyle:{cursor:"pointer",padding:"12px",display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:18,verticalAlign:"middle","&:hover":{color:t.colorPrimaryTextHover}}})),Ge=({overlayClassName:t,overlay:e,hidden:i,children:r,...a})=>{const{styles:s}=Ji();return i?n.jsx(n.Fragment,{}):n.jsx(ut,{popupRender:e,overlayClassName:A(s.container,t),...a,children:n.jsx("span",{className:s.iconStyle,children:r})})},Yi=()=>n.jsxs("svg",{viewBox:"0 0 24 24",focusable:"false",width:"1em",height:"1em",fill:"currentColor","aria-hidden":"true",children:[n.jsx("path",{d:"M0 0h24v24H0z",fill:"none"}),n.jsx("path",{d:"M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z ",className:"css-c4d79v"})]}),Xi=de(()=>({menuItemStyle:{minWidth:"160px"},menuItemIconStyle:{marginRight:"8px"}})),Dn=[{lang:"en-US",label:"English",icon:"🇺🇸"},{lang:"sv-SE",label:"Svenska",icon:"🇸🇪"},{lang:"ar-AE",label:"العربية",icon:"🇦🇪"},{lang:"de-DE",label:"Deutsch",icon:"🇩🇪"},{lang:"es-ES",label:"Español",icon:"🇪🇸"},{lang:"fr-FR",label:"Français",icon:"🇫🇷"},{lang:"zh-CN",label:"中文",icon:"🇨🇳"}],ao=({transformLangConfig:t=i=>i,className:e})=>{const{i18n:i}=K(),{styles:r}=Xi(),a=l=>{i.changeLanguage(l)},s={selectedKeys:[i.language],onClick:l=>{a(l.key)},items:t(Dn).map(l=>({key:l.lang,className:r.menuItemStyle,label:n.jsxs(n.Fragment,{children:[n.jsx("span",{role:"img","aria-label":(l==null?void 0:l.label)||"en-US",className:r.menuItemIconStyle,children:(l==null?void 0:l.icon)||"🌐"}),(l==null?void 0:l.label)||"en-US"]})}))};return n.jsx(Ge,{className:e,menu:s,children:n.jsx(Yi,{})})},Gi=de(({css:t})=>({avatarItem:t`
    :hover {
      background: rgba(0, 0, 0, 0.12);
    }
    padding: 5px;
  `})),Ht=t=>Ki(t)&&t.match(/^[-_a-zA-Z0-9]+$/)?vt.endsWith("/")?vt+`files/${t}`:vt+`/files/${t}`:t,dn=({src:t,fallback:e,...i})=>n.jsx($r,{src:Ht(t),icon:e,...i}),Zi=({onChange:t,shape:e="square"})=>{const[i,r]=p.useState([]),{styles:a}=Gi(),[s,l]=p.useState(!1),[c,d]=p.useState(!0),[u,x]=p.useState(0),{run:h,loading:m}=le(()=>J.base.listFiles({current:u+1,page_size:40,file_type:"avatar",access:"public",search:""}),{manual:!0,onSuccess:({data:g})=>{console.log(g),r([...i,...g]),d(g.length===40),x(u+1)}}),w=()=>{d(!0),x(0),r([])};return n.jsx(In,{style:{zIndex:1e3},onOpenChange:g=>{l(g),g?h():w()},open:s,content:n.jsx("div",{style:{width:360,height:200},children:n.jsx("div",{id:"iconsScrollableDiv",style:{height:"100%",overflow:"auto"},children:n.jsx(_r,{dataLength:i.length,next:()=>{h()},hasMore:c,loader:n.jsx(Ur,{avatar:!0,paragraph:{rows:1},active:!0}),endMessage:n.jsx(Tn,{plain:!0,children:"End"}),scrollableTarget:"iconsScrollableDiv",children:n.jsx(Re,{grid:{gutter:16,column:8},dataSource:i,style:{margin:"0 8px"},loading:m,renderItem:({id:g})=>n.jsx("div",{className:a.avatarItem,onClick:T=>{T.stopPropagation(),t==null||t(g),l(!1),w()},children:n.jsx(Br,{src:Ht(g),placeholder:n.jsx(ze,{size:"default"}),preview:!1})})})})})}),placement:"bottom",trigger:"hover",children:n.jsx(Vr,{shape:e,style:{width:112,height:112,placeContent:"center"}})})},Qi=({value:t,onChange:e,shape:i,...r})=>{const[a,s]=p.useState(void 0),[l,c]=p.useState(!1),[d,u]=p.useState(void 0),x=async h=>{c(!0),u(h.url??h.preview)};return p.useEffect(()=>{s(t?{uid:t,name:t,url:Ht(t)}:void 0)},[t]),n.jsxs(n.Fragment,{children:[n.jsx(Dr,{beforeCrop:async h=>{if(h.type==="image/svg+xml"){const m=await J.base.uploadFile({type:"avatar"},h);return m.length>0&&(e==null||e(m[0].id)),!1}return!0},children:n.jsx(zr,{customRequest:async h=>{var w,g;const m=await J.base.uploadFile({type:"avatar",access:"public"},h.file);m.length>0?((w=h.onSuccess)==null||w.call(h,m[0].id),e==null||e(m[0].id)):(g=h.onError)==null||g.call(h,new Error("Upload file failed"))},listType:"picture-card",onPreview:x,maxCount:1,onChange:({file:h})=>{switch(h.status){case"removed":e==null||e(void 0);break;case"done":break;default:s(h);break}},fileList:a?[a]:[],...r,children:a?void 0:n.jsx(Zi,{shape:i,onChange:e})})}),n.jsx(Ye,{getContainer:".site-layout",open:l,footer:null,onCancel:()=>c(!1),children:n.jsx("img",{style:{width:"100%"},src:d})})]})},so=({className:t,align:e,getPopupContainer:i})=>{const{t:r}=K("common"),{user:a}=Ut(),{currentOrgId:s,setCurrentOrgId:l}=Ot(),c=(a==null?void 0:a.organizations)||[],d=m=>{l(m),window.location.reload()};if(c.length===0)return null;const u=c.find(m=>m.id===s),x=u?u.name:r("organization.global",{defaultValue:"Global"}),h=[...c.map(m=>({key:m.id,label:n.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[n.jsx("span",{children:m.name}),s===m.id&&n.jsx(Or,{})]}),onClick:()=>d(m.id)}))];return n.jsxs(Ge,{className:t,align:e,getPopupContainer:i,menu:{items:h,selectedKeys:s?[s]:[""]},children:[n.jsx(Hr,{style:{marginRight:4}}),n.jsx("span",{style:{height:"1em",lineHeight:"1em",marginLeft:"5px"},children:x})]})},ea={pending:"default",running:"processing",success:"success",failed:"error",cancelled:"default"},oo=({className:t})=>{const{t:e}=K("task"),i=Vt(),{user:r}=Mi(),{tasksDropdownOpen:a,setTasksDropdownOpen:s,tasks:l,setTasks:c}=Ot(),{runAsync:d,loading:u}=le(async()=>J.tasks.listUserTasks({}),{onSuccess:m=>{Fi(l,m,(w,g)=>w.id===g.id&&w.status===g.status&&w.progress===g.progress)||c(m)},pollingInterval:a?3e3:6e4,ready:!!r,refreshDeps:[r]});p.useEffect(()=>{a&&d()},[a]);const x=async m=>{const w=await J.base.downloadFile({fileKey:m},{params:{method:"sign"}}),g=`/api/files/${m}?signature=${w.signature}&expires=${w.expires}`;window.open(g,"_blank")},h=()=>n.jsxs("div",{style:{width:520,maxHeight:500,overflow:"auto",padding:8},children:[n.jsx(Re,{size:"small",dataSource:l,loading:u,renderItem:m=>n.jsx(Re.Item,{extra:n.jsx(xe,{color:ea[m.status],style:{marginLeft:6},children:e(`status.${m.status}`,{defaultValue:m.status})}),actions:[m.artifact_file_key&&n.jsx(V,{type:"text",size:"small",icon:n.jsx(qr,{}),onClick:()=>x(m.artifact_file_key)})].filter(Boolean),children:n.jsx(Re.Item.Meta,{title:n.jsx("span",{style:{fontSize:13},children:n.jsxs(ue.Text,{ellipsis:{tooltip:!0},children:[e(`type.${m.type}`,{defaultValue:m.type})," ",m.artifact_file_name&&`- ${m.artifact_file_name}`]})}),description:(m.status==="running"||m.status==="pending")&&n.jsx(Kr,{percent:m.progress??0,size:"small",style:{marginTop:4}})})},m.id)}),n.jsx("div",{style:{borderTop:"1px solid #f0f0f0",paddingTop:8,marginTop:8,textAlign:"center"},children:n.jsx(V,{type:"link",size:"small",onClick:()=>i("/tasks"),children:e("more",{defaultValue:"More"})})})]});return!l||l.length===0?null:n.jsxs(Ge,{className:t,overlay:h,placement:"bottomRight",open:a,onOpenChange:s,children:[n.jsx(Wr,{style:{marginRight:4}}),n.jsx("span",{style:{height:"1em",lineHeight:"1em",marginLeft:2},children:e("tasks",{defaultValue:"Tasks"})})]})},ta=20,lo=({className:t})=>{const{t:e}=K("inbox"),i=Vt(),{user:r}=Ut(),{inboxUnreadCount:a,inboxRevision:s,setInboxUnreadCount:l,bumpInboxRevision:c}=Ot(),[d,u]=p.useState(!1),{data:x=[],loading:h,run:m}=le(async()=>(await J.inbox.listInboxMessages({current:1,page_size:ta})).data??[],{ready:!!r,refreshDeps:[r==null?void 0:r.id,s]}),w=async E=>{await J.inbox.markInboxMessageRead({id:E}),c(),m()},g=async()=>{await J.inbox.markAllInboxMessagesRead(),l(0),c(),m()},T=()=>n.jsxs("div",{style:{width:420,maxHeight:500,overflow:"auto",padding:8},children:[n.jsx(Re,{size:"small",dataSource:x,loading:h,locale:{emptyText:e("empty",{defaultValue:"No messages"})},renderItem:E=>{const v=Ai(E);return n.jsx(Re.Item,{style:{cursor:v?"pointer":"default"},onClick:()=>{v&&w(E.id)},children:n.jsx(Re.Item.Meta,{title:n.jsx(ue.Text,{strong:v,ellipsis:{tooltip:!0},children:$i(e,E)}),description:n.jsxs(ae,{direction:"vertical",size:0,style:{width:"100%"},children:[n.jsx(ue.Text,{type:"secondary",ellipsis:{tooltip:!0},children:Pi(e,E)}),n.jsx(ue.Text,{type:"secondary",style:{fontSize:12},children:E.created_at?pt(E.created_at):""})]})})},E.id)}}),n.jsxs("div",{style:{borderTop:"1px solid #f0f0f0",paddingTop:8,marginTop:8,display:"flex",justifyContent:"space-between"},children:[n.jsx(V,{type:"link",size:"small",disabled:a<=0,onClick:()=>void g(),children:e("markAllRead",{defaultValue:"Mark all as read"})}),n.jsx(V,{type:"link",size:"small",onClick:()=>{u(!1),i("/inbox")},children:e("viewAll",{defaultValue:"View all"})})]})]});return n.jsx(Ge,{className:t,overlay:T,placement:"bottomRight",open:d,onOpenChange:u,children:n.jsx(Jr,{count:a,size:"small",overflowCount:99,children:n.jsx(Yr,{style:{marginRight:4,height:18,width:18,fontSize:18}})})})},co=({className:t})=>{const{t:e}=K("common"),{themeMode:i,setThemeMode:r}=Xe();return n.jsx(Ge,{className:t,menu:{items:[{key:"light",label:n.jsxs("span",{children:[n.jsx(Nt,{})," ",e("light",{defaultValue:"Light Mode"})]})},{key:"dark",label:n.jsxs("span",{children:[n.jsx(Mt,{})," ",e("dark",{defaultValue:"Dark Mode"})]})}],onClick:({key:a})=>{r(a)},selectedKeys:[i]},children:i==="light"?n.jsx(Nt,{}):n.jsx(Mt,{})},"theme-switch")},na=de(({token:t,css:e})=>({root:e`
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
  `})),uo=({onResize:t,minWidth:e=300,maxWidth:i=window.innerWidth*.5,rootClassName:r=""})=>{const{styles:a}=na(),[s,l]=p.useState(!1),c=p.useCallback(x=>{x.preventDefault(),l(!0)},[]),d=p.useCallback(x=>{if(!s)return;const h=window.innerWidth-x.clientX,m=Math.max(e,Math.min(i,h));t(m)},[s,e,i,t]),u=p.useCallback(()=>{l(!1)},[]);return p.useEffect(()=>{if(s)return document.addEventListener("mousemove",d),document.addEventListener("mouseup",u),document.body.style.cursor="col-resize",document.body.style.userSelect="none",()=>{document.removeEventListener("mousemove",d),document.removeEventListener("mouseup",u),document.body.style.cursor="",document.body.style.userSelect=""}},[s,d,u]),n.jsx("div",{onMouseDown:c,className:A(a.root,r),children:n.jsx("div",{className:A(a.grip)})})},De=40,ra=28,ia=6,zn="ai-chat-float-pos",aa=de(({token:t,css:e})=>({root:e`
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
  `}));function me(t,e,i){return Math.min(Math.max(t,e),i)}function Ne(){return Math.max(0,window.innerWidth-De)}function Me(){return Math.max(0,window.innerHeight-De)}function kt(){const t=Ne(),e=Me();return{rx:t>0?me((t-24)/t,0,1):1,ry:e>0?me((e-24)/e,0,1):1,edge:null}}function Vn(t,e,i){let r=me(t,0,Ne()),a=me(e,0,Me());return i==="left"&&(r=0),i==="right"&&(r=Ne()),i==="top"&&(a=0),i==="bottom"&&(a=Me()),{x:r,y:a,edge:i}}function _n(t){const e=Ne(),i=Me();return{rx:e>0?me(t.x/e,0,1):0,ry:i>0?me(t.y/i,0,1):0,edge:t.edge}}function un(t){return Vn(t.rx*Ne(),t.ry*Me(),t.edge)}function sa(){try{const t=localStorage.getItem(zn);if(!t)return kt();const e=JSON.parse(t);return typeof e.rx=="number"&&typeof e.ry=="number"?{rx:me(e.rx,0,1),ry:me(e.ry,0,1),edge:e.edge??null}:typeof e.x=="number"&&typeof e.y=="number"?_n({x:me(e.x,0,Ne()),y:me(e.y,0,Me()),edge:e.edge??null}):kt()}catch{return kt()}}function pn(t){localStorage.setItem(zn,JSON.stringify(t))}function oa(t,e){const i=t,r=window.innerWidth-(t+De),a=e,s=window.innerHeight-(e+De),l=Math.min(i,r,a,s);return l>ra?null:l===i?"left":l===r?"right":l===a?"top":"bottom"}const la=({className:t,eyeClassName:e})=>n.jsxs("svg",{className:t,viewBox:"0 0 64 64","aria-hidden":!0,children:[n.jsx("circle",{cx:"32",cy:"12",r:"3.2",fill:"rgba(255,255,255,0.9)"}),n.jsx("rect",{x:"30.4",y:"14",width:"3.2",height:"7",rx:"1.4",fill:"rgba(255,255,255,0.85)"}),n.jsx("rect",{x:"10",y:"22",width:"44",height:"34",rx:"14",fill:"rgba(255,255,255,0.95)"}),n.jsx("rect",{x:"16",y:"28",width:"32",height:"18",rx:"9",fill:"rgba(0,0,0,0.12)"}),n.jsx("ellipse",{className:e,cx:"25",cy:"37",rx:"4.2",ry:"5",fill:"#1f2937"}),n.jsx("ellipse",{className:e,cx:"39",cy:"37",rx:"4.2",ry:"5",fill:"#1f2937"}),n.jsx("circle",{cx:"26.2",cy:"35.5",r:"1.2",fill:"#fff"}),n.jsx("circle",{cx:"40.2",cy:"35.5",r:"1.2",fill:"#fff"}),n.jsx("path",{d:"M26 48c2.2 2.4 9.8 2.4 12 0",stroke:"#1f2937",strokeWidth:"2.2",strokeLinecap:"round",fill:"none"}),n.jsx("rect",{x:"4",y:"34",width:"7",height:"10",rx:"3.5",fill:"rgba(255,255,255,0.9)"}),n.jsx("rect",{x:"53",y:"34",width:"7",height:"10",rx:"3.5",fill:"rgba(255,255,255,0.9)"})]}),po=({icon:t})=>{const{styles:e}=aa(),{setVisible:i,visible:r}=Li(),{t:a}=K("common"),s=p.useRef(typeof window>"u"?{rx:1,ry:1,edge:null}:sa()),[l,c]=p.useState(()=>typeof window>"u"?{x:0,y:0,edge:null}:un(s.current)),[d,u]=p.useState(!1),x=p.useRef(null),h=p.useRef(l);h.current=l;const m=!d&&l.edge==="left"?e.dockLeft:!d&&l.edge==="right"?e.dockRight:!d&&l.edge==="top"?e.dockTop:!d&&l.edge==="bottom"?e.dockBottom:void 0,w=p.useCallback(b=>{const S=_n(b);s.current=S,pn(S),c(b)},[]),g=p.useCallback(()=>{x.current||c(un(s.current))},[]);p.useEffect(()=>(pn(s.current),window.addEventListener("resize",g),()=>window.removeEventListener("resize",g)),[g]);const T=b=>{b.button===0&&(b.currentTarget.setPointerCapture(b.pointerId),x.current={pointerId:b.pointerId,startX:b.clientX,startY:b.clientY,originX:h.current.x,originY:h.current.y,moved:!1},u(!0))},E=b=>{const S=x.current;if(!S||S.pointerId!==b.pointerId)return;const L=b.clientX-S.startX,D=b.clientY-S.startY;!S.moved&&Math.hypot(L,D)>ia&&(S.moved=!0),c({x:me(S.originX+L,0,Ne()),y:me(S.originY+D,0,Me()),edge:null})},v=b=>{const S=x.current;if(!S||S.pointerId!==b.pointerId)return;try{b.currentTarget.releasePointerCapture(b.pointerId)}catch{}const L=!S.moved;if(x.current=null,u(!1),L){i(!0);return}const D=oa(h.current.x,h.current.y);w(Vn(h.current.x,h.current.y,D))};return r?null:Xr.createPortal(n.jsx(He,{title:a("ai.openAssistant",{defaultValue:"Open AI Assistant"}),placement:"left",mouseEnterDelay:.4,open:d?!1:void 0,children:n.jsx("button",{type:"button","aria-label":a("ai.openAssistant",{defaultValue:"Open AI Assistant"}),className:A("ai-chat-float-button",e.root,d&&e.dragging,!d&&l.edge&&e.docked,m),style:{left:l.x,top:l.y},onPointerDown:T,onPointerMove:E,onPointerUp:v,onPointerCancel:v,children:t??n.jsx("span",{className:e.body,children:n.jsx(la,{className:e.robot,eyeClassName:e.eye})})})}),document.body)},At={background:"#001529",text:"rgba(255, 255, 255, 0.85)"};function mt({preset:t,menuStyle:e,isDarkMode:i,siderTheme:r,menuTheme:a}){const s=i?"light":e??(t==="classic"?"dark":"light"),l=r??s;return{sider:l,siderMenu:a??l,header:a??s}}const{Header:ca,Content:da,Footer:ua}=Ve,Bn=de(({token:t,css:e})=>({layout:e`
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
    `})),Un=de(({css:t})=>({headerDark:t`
    && {
      background: ${At.background};
      color: ${At.text};
      border-block-end-color: transparent;
    }
    /* antd Badge sets its own text color, which hides the icon it wraps. */
    && .ant-badge {
      color: inherit;
    }
  `})),ft=({header:t,headerClassName:e,className:i,content:r,footer:a,contentWrapper:s})=>{const{styles:l}=Bn(),c=s===!1?r:n.jsx("div",{className:A("site-content-container",l.contentContainer,s==null?void 0:s.className),style:s==null?void 0:s.style,children:r});return n.jsxs(Ve,{className:A("site-layout","main-layout",l.mainLayout,i),children:[t!=null&&t!==!1&&n.jsx(ca,{className:A("site-header",l.header,e),children:t}),n.jsx(da,{className:A("site-content",l.content),children:c}),a!=null&&a!==!1&&n.jsx(ua,{className:A("site-footer",l.footer),children:a})]})},ht=({pageClassName:t,className:e,canUseAIChat:i,aiChatProps:r,children:a})=>{const{styles:s}=Bn();return n.jsxs(Ve,{className:A("main-layout",s.layout,e,{[`page-${t}`]:t}),children:[a,i&&n.jsx(Hi,{icon:r==null?void 0:r.floatButtonIcon}),i&&n.jsx(Wi,{...r})]})},at={onDark:"rgba(255, 255, 255, 0.92)",onLight:"rgba(0, 0, 0, 0.88)"};function On(t){return`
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
  `}function pa(t,e){return t?n.jsx("img",{src:t,alt:"logo",className:e}):n.jsx(ze,{})}function xt(t){const e=pa(t.siteIconUrl,t.logoClassName);if(typeof t.logoConfig=="function"){const i={collapsed:t.collapsed,siteIconUrl:t.siteIconUrl,siteName:t.siteName,theme:t.theme,layout:t.layout,logo:e};return t.logoConfig(i)}return t.logoConfig!==void 0?t.logoConfig:t.showNameWhenExpanded&&!t.collapsed?n.jsxs("div",{className:t.brandClassName,children:[e,n.jsx("span",{className:t.nameClassName,children:t.siteName})]}):e}const{Sider:ma}=Ve,fa=de(({token:t,css:e})=>({breadcrumb:e`
      margin-left: 8px;
    `,headerItems:e`
      margin-right: 20px;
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
      ${On(t.fontSizeLG+2)}
      color: ${at.onLight};
    `,layoutLogoNameDark:e`
      && {
        color: ${at.onDark};
      }
    `,layoutLogoImage:e`
      height: 32px;
      width: 32px;
      flex-shrink: 0;
    `,menu:e`
      flex: 1 1 0%;
      min-height: 0;
      overflow: auto;
    `})),ha=t=>{const e=t.href||t.path;return e?n.jsx($e,{to:e,children:t.title}):n.jsx("span",{children:t.title})},mo=({ctx:t,layoutConfig:e,siderWidth:i=250,menuStyle:r,siteName:a,selectedMenuKeys:s,defaultOpenKeys:l,pageClassName:c,canUseAIChat:d,aiChatProps:u,onSiderCollapse:x})=>{const{isDarkMode:h}=Xe(),{styles:m}=fa(),w=(e==null?void 0:e.siderProps)??{},{className:g,width:T,theme:E,collapsible:v,breakpoint:b="xxl"}=w,S={...w};delete S.className,delete S.width,delete S.theme,delete S.collapsed,delete S.defaultCollapsed,delete S.onCollapse,delete S.collapsible,delete S.breakpoint;const{className:L,theme:D,...Z}=(e==null?void 0:e.menuProps)??{},C=v??!0,R=t.collapsed,X=mt({preset:"classic",menuStyle:r,isDarkMode:h,siderTheme:E,menuTheme:D}),I=e==null?void 0:e.logo,k=e==null?void 0:e.breadcrumb,N=e==null?void 0:e.footer,$=e==null?void 0:e.contentWrapper;let z=null;if(I!==!1){const F=xt({logoConfig:I,collapsed:R,siteIconUrl:t.siteIconUrl,siteName:a,theme:h?"dark":"light",layout:t.preset,logoClassName:m.layoutLogoImage,brandClassName:m.layoutLogoBrand,nameClassName:A(m.layoutLogoName,(h||X.sider==="dark")&&m.layoutLogoNameDark),showNameWhenExpanded:!0});z=n.jsx("div",{className:A("logo",m.layoutLogo),children:n.jsx("div",{className:A("layout-logo-container",m.layoutLogoContainer),children:F})})}const ee=k===!1?null:n.jsx(Gr,{className:A("site-breadcrumb",m.breadcrumb,k==null?void 0:k.className),style:k==null?void 0:k.style,itemRender:(k==null?void 0:k.itemRender)??ha,items:t.breadcrumbs}),P=n.jsxs(n.Fragment,{children:[n.jsxs(ae,{children:[C&&n.jsx(V,{type:"text",icon:R?n.jsx(Rn,{}):n.jsx(Nn,{}),onClick:()=>x(!R,"clickTrigger"),className:A("layout-menu-toggle",m.menuToggleButton)}),ee]}),n.jsx("div",{className:A("header-items",m.headerItems),children:t.headerItems})]}),U=N!==!1?N===void 0?n.jsxs(n.Fragment,{children:[" ©",new Date().getFullYear()," ",a]}):N:void 0;return n.jsxs(ht,{pageClassName:c,canUseAIChat:d,aiChatProps:u,children:[n.jsxs(ma,{...S,width:T??i,breakpoint:b,collapsible:C,collapsed:R,onCollapse:x,className:A(m.menuSider,"layout-menu-sider",g),theme:X.sider,children:[z,n.jsx(We,{defaultOpenKeys:l,defaultSelectedKeys:["1"],mode:"inline",...Z,className:A("layout-menu",m.menu,L),theme:X.siderMenu,selectedKeys:[s],items:t.menuItems})]}),n.jsx(ft,{header:P,content:t.content,footer:U,contentWrapper:$})]})};function Hn(t){return t.replace(/_/g," ").split(" ").map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(" ")}function xa(t,e){return!t.permissions||t.permissions.length===0?!0:t.permissions.some(i=>e(i))}function ga(t,e){return{key:t.path??t.name,name:t.name,path:t.path,icon:t.icon,children:e&&e.length>0?e:void 0}}function ya(t,e,i){if(t.hideInMenu||!t.name||!xa(t,e))return[];if(t.children){const r=i(t.children,e);return r.length===0?t.path?[{key:t.path,name:t.name,path:t.path,icon:t.icon}]:[]:r.length===1&&t.path&&r[0].path===t.path&&r[0].name===t.name&&!r[0].children?[{key:t.path,name:t.name,path:t.path,icon:t.icon}]:[ga(t,r)]}return t.path?[{key:t.path,name:t.name,path:t.path,icon:t.icon}]:[]}function ba(t,e){return t.flatMap(i=>i.children&&!i.name?i.children:[i]).flatMap(i=>ya(i,e,ba))}function Wn(t,e,i){for(const r of e){const a=t(r,{defaultValue:""});if(a)return a}return i}function Wt(t,e,i){const r=`menu.${[...e,t.name].join(".")}`,a=e.length>0?[r,`menu.${t.name}`]:[r];return Wn(i,a,Hn(t.name))}function Kt(t,e,i){const r=`menu.${[...e,t.name,t.name].join(".")}`;return Wn(i,[r,`menu.${t.name}`],Hn(t.name))}function qt(t,e,i){return t.children&&t.children.length>0?{key:t.key,icon:t.icon,label:Kt(t,e,i),children:t.children.map(r=>qt(r,[...e,t.name],i))}:{key:t.path??t.key,icon:t.icon,label:Wt(t,e,i)}}function wa(t,e){return t.map(i=>qt(i,[],e))}function Pt(t,e,i){return t.flatMap(r=>r.children&&r.children.length>0?Pt(r.children,[...e,r.name],i):r.path?[{key:r.path,icon:r.icon,label:Wt(r,e,i)}]:[])}function fo(t,e){return t.flatMap(i=>i.children&&i.children.length>0?[{key:i.key,icon:i.icon,label:Kt(i,[],e),children:Pt(i.children,[i.name],e)}]:Pt([i],[],e))}function ja(t,e){return t.map(i=>i&&!("icon"in i&&i.icon)?{...i,icon:e}:i)}function va(t){return t.flatMap(e=>!e||!("children"in e)||!e.children||!("key"in e)||e.key==null?[]:[String(e.key)])}function ho(t,e){return wa(t,e)}function ka(t,e){return t.map(i=>({key:i.path??i.name,icon:i.icon,label:i.children&&i.children.length>0?Kt(i,[],e):Wt(i,[],e)}))}function Kn(t,e){let i=-1;t.path&&(e===t.path||t.path!=="/"&&e.startsWith(t.path+"/"))&&(i=t.path.length);for(const r of t.children??[])i=Math.max(i,Kn(r,e));return i}function qn(t,e){let i,r=-1;for(const a of t){const s=Kn(a,e);s>r&&(i=a,r=s)}return r>=0?i:void 0}function Sa(t,e,i){const r=qn(t,e);return!(r!=null&&r.children)||r.children.length===0?[]:r.children.map(a=>qt(a,[r.name],i))}function Jn(t){if(t.children&&t.children.length>0)for(const e of t.children){const i=Jn(e);if(i)return i}return t.path}const{Sider:Ca}=Ve,tt=40,Yn=4,Ia=de(({token:t,css:e},{collapsedWidth:i})=>({collapsedPopup:e`
      /* Popups open from the centered item, so pad them out past the sider edge. */
      &&.ant-menu-submenu-popup {
        padding-inline-start: ${(i-tt)/2+Yn}px;
      }
    `,headerItems:e`
      margin-right: 20px;
      display: flex;
      align-items: center;
      height: 46.08px;
      line-height: 46.08px;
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
      color: ${At.text};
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
      ${On(t.fontSizeLG+2)}
      color: ${at.onLight};
    `,layoutLogoNameDark:e`
      && {
        color: ${at.onDark};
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
    `}));function Xn(t){return t.map(e=>e&&("children"in e&&e.children?{...e,children:Xn(e.children)}:"key"in e&&typeof e.key=="string"&&e.key.startsWith("/")&&"label"in e?{...e,label:n.jsx($e,{to:e.key,children:e.label})}:e))}const xo=({ctx:t,layoutConfig:e,siderWidth:i=250,menuStyle:r,siteName:a,selectedMenuKeys:s,pageClassName:l,canUseAIChat:c,aiChatProps:d,onSiderCollapse:u,user:x,onLogout:h,transformLangConfig:m=w=>w})=>{var Se;const w=Number(((Se=e==null?void 0:e.siderProps)==null?void 0:Se.collapsedWidth)??80),{styles:g,theme:T}=Ia({collapsedWidth:w}),E=(w-tt)/2+Yn-T.sizePopupArrow/2-T.marginXXS,{themeMode:v,setThemeMode:b,isDarkMode:S}=Xe(),{t:L,i18n:D}=K("common"),Z=(e==null?void 0:e.siderProps)??{},{className:C,width:R,theme:X,collapsible:I,breakpoint:k="xxl"}=Z,N={...Z};delete N.className,delete N.width,delete N.theme,delete N.collapsed,delete N.defaultCollapsed,delete N.onCollapse,delete N.collapsible,delete N.breakpoint;const{className:$,theme:z,...ee}=(e==null?void 0:e.menuProps)??{},P=I??!0,U=mt({preset:"workspace",menuStyle:r,isDarkMode:S,siderTheme:X,menuTheme:z}),F=t.collapsed,ie=p.useMemo(()=>va(t.menuItems),[t.menuItems]),te=ja(t.menuItems,n.jsx(ei,{})),oe=F?te.map(M=>M&&"children"in M?{...M,popupClassName:g.collapsedPopup}:M):te,_=F&&Lt.isValidElement(t.organizationSwitcher)?Lt.cloneElement(t.organizationSwitcher,{align:{points:["tl","tr"],offset:[5,0],overflow:{adjustX:!0,adjustY:!0}},getPopupContainer:()=>document.body}):t.organizationSwitcher,Y=e==null?void 0:e.logo,fe=e==null?void 0:e.footer,Le=e==null?void 0:e.contentWrapper;let Ee=null;if(Y!==!1){const M=xt({logoConfig:Y,collapsed:F,siteIconUrl:t.siteIconUrl,siteName:a,theme:S?"dark":"light",layout:t.preset,logoClassName:g.layoutLogoImage,brandClassName:g.layoutLogoBrand,nameClassName:A(g.layoutLogoName,(S||U.sider==="dark")&&g.layoutLogoNameDark),showNameWhenExpanded:!0});Ee=n.jsx("div",{className:A("logo",g.layoutLogo),children:n.jsx("div",{className:A("layout-logo-container",g.layoutLogoContainer),children:M})})}const we=n.jsxs(n.Fragment,{children:[n.jsx(ae,{children:P&&n.jsx(V,{type:"text",icon:F?n.jsx(Rn,{}):n.jsx(Nn,{}),onClick:()=>u(!F,"clickTrigger"),className:A("layout-menu-toggle",g.menuToggleButton)})}),n.jsx("div",{className:A("header-items",g.headerItems),children:t.headerItems})]}),ce=fe!==!1?fe===void 0?n.jsxs(n.Fragment,{children:[" ©",new Date().getFullYear()," ",a]}):fe:void 0,Q=(x==null?void 0:x.full_name)||(x==null?void 0:x.username),pe=[{key:"profile",label:n.jsx($e,{to:"/profile",children:L("profile")})},...x!=null&&x.disable_change_password?[]:[{key:"change-password",label:n.jsx($e,{to:"/profile#password",children:L("changePassword")})}],{key:"theme",label:L("theme",{defaultValue:"Theme"}),children:[{key:"theme-light",icon:n.jsx(Nt,{}),label:L("light",{defaultValue:"Light Mode"})},{key:"theme-dark",icon:n.jsx(Mt,{}),label:L("dark",{defaultValue:"Dark Mode"})}]},{key:"language",label:L("languageLabel",{defaultValue:"Language"}),children:m(Dn).map(M=>({key:`lang-${M.lang}`,label:n.jsxs(n.Fragment,{children:[n.jsx("span",{role:"img","aria-label":(M==null?void 0:M.label)||"en-US",style:{marginRight:8},children:(M==null?void 0:M.icon)||"🌐"}),(M==null?void 0:M.label)||"en-US"]})}))},{key:"logout",label:L("logout")}],je=({key:M})=>{if(M==="theme-light"||M==="theme-dark"){b(M==="theme-light"?"light":"dark");return}if(M.startsWith("lang-")){D.changeLanguage(M.slice(5));return}M==="logout"&&h()};return n.jsxs(ht,{pageClassName:l,className:g.workspaceShell,canUseAIChat:c,aiChatProps:d,children:[n.jsxs(Ca,{...N,width:R??i,breakpoint:k,collapsible:P,collapsed:F,onCollapse:u,trigger:null,className:A(g.menuSider,U.sider==="dark"?g.siderDark:g.siderLight,"layout-menu-sider",C),theme:U.sider,children:[F&&n.jsx("style",{children:`
            .ant-menu-inline-collapsed-tooltip { padding-inline-start: ${E}px; }
            .ant-menu-inline-collapsed-tooltip .ant-tooltip-arrow { margin-inline-start: ${E}px; }
          `}),Ee,t.organizationSwitcher!=null&&n.jsx("div",{className:A(g.orgSwitcher,{[g.orgSwitcherCollapsed]:F}),children:_}),n.jsx("div",{className:g.menuPane,children:n.jsx(We,{defaultSelectedKeys:["1"],defaultOpenKeys:F?[]:ie,mode:"inline",inlineCollapsed:F,expandIcon:({isOpen:M})=>n.jsx("span",{className:A("section-chevron",g.sectionChevron,{[g.sectionChevronOpen]:M})}),...ee,className:A("layout-menu",g.menu,{[g.menuLight]:U.siderMenu==="light",[g.menuCollapsed]:F},$),theme:U.siderMenu,selectedKeys:[s],items:Xn(oe)},F?"collapsed":"expanded")}),n.jsx("div",{className:A(g.userBar,{[g.userBarCollapsed]:F}),children:n.jsx(ut,{trigger:["click"],align:{points:["bl","br"],offset:[F?13:20,0],overflow:{adjustX:!0,adjustY:!0}},getPopupContainer:()=>document.body,menu:{items:pe,className:g.userMenu,inlineCollapsed:!1,selectedKeys:[v==="dark"?"theme-dark":"theme-light",`lang-${D.language}`],onClick:je},children:n.jsxs("button",{type:"button",className:A(g.userTrigger,{[g.userTriggerCollapsed]:F}),children:[x!=null&&x.avatar?n.jsx(dn,{src:x.avatar,size:"small"}):n.jsx(dn,{icon:n.jsx(Zr,{}),size:"small"}),!F&&n.jsx("span",{className:g.userName,children:Q}),!F&&n.jsx(Qr,{className:g.userArrow})]})})})]}),n.jsx(ft,{className:g.workspaceContent,header:we,headerClassName:g.compactHeader,content:t.content,footer:ce,contentWrapper:Le})]})},Ta=de(({token:t,css:e})=>({headerBar:e`
      display: flex;
      align-items: center;
      width: 100%;
      min-width: 0;
      height: 100%;
    `,headerItems:e`
      margin-right: 20px;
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
    `}));function Gn(t){return t.map(e=>e&&("children"in e&&e.children?{...e,children:Gn(e.children)}:"key"in e&&typeof e.key=="string"&&e.key.startsWith("/")&&"label"in e?{...e,label:n.jsx($e,{to:e.key,children:e.label})}:e))}const go=({ctx:t,layoutConfig:e,menuStyle:i,siteName:r,selectedMenuKeys:a,pageClassName:s,canUseAIChat:l,aiChatProps:c})=>{const{isDarkMode:d}=Xe(),{styles:u}=Ta(),{styles:x}=Un(),{className:h,theme:m,...w}=(e==null?void 0:e.menuProps)??{},g=mt({preset:"topnav",menuStyle:i,isDarkMode:d,menuTheme:m}),T=e==null?void 0:e.logo,E=e==null?void 0:e.footer,v=e==null?void 0:e.contentWrapper;let b=null;if(T!==!1){const D=xt({logoConfig:T,collapsed:!1,siteIconUrl:t.siteIconUrl,siteName:r,theme:d?"dark":"light",layout:t.preset,logoClassName:u.layoutLogoImage});b=n.jsx("div",{className:A("logo",u.layoutLogo),children:n.jsx("div",{className:A("layout-logo-container",u.layoutLogoContainer),children:D})})}const S=n.jsxs("div",{className:u.headerBar,children:[b,n.jsx("div",{className:u.menuWrapper,children:n.jsx(We,{defaultSelectedKeys:["1"],mode:"horizontal",...w,className:A("layout-menu",u.menu,h),theme:g.header,selectedKeys:[a],items:Gn(t.menuItems)})}),n.jsx("div",{className:A("header-items",u.headerItems),children:t.headerItems})]}),L=E!==!1?E===void 0?n.jsxs(n.Fragment,{children:[" ©",new Date().getFullYear()," ",r]}):E:void 0;return n.jsx(ht,{pageClassName:s,canUseAIChat:l,aiChatProps:c,children:n.jsx(ft,{header:S,headerClassName:A({[x.headerDark]:g.header==="dark"}),content:t.content,footer:L,contentWrapper:v})})},{Header:Ra,Sider:Na}=Ve,Ma=de(({token:t,css:e})=>({mixFrame:e`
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
    `}));function Zn(t){return t.map(e=>e&&("children"in e&&e.children?{...e,children:Zn(e.children)}:"key"in e&&typeof e.key=="string"&&e.key.startsWith("/")&&"label"in e?{...e,label:n.jsx($e,{to:e.key,children:e.label})}:e))}function Qn(t){return t.flatMap(e=>!e||!("children"in e)||!e.children?[]:[..."key"in e&&e.key!=null?[String(e.key)]:[],...Qn(e.children)])}const yo=({ctx:t,layoutConfig:e,siderWidth:i=250,menuStyle:r,siteName:a,selectedMenuKeys:s,pageClassName:l,canUseAIChat:c,aiChatProps:d,onSiderCollapse:u,menuRoutes:x})=>{const{isDarkMode:h}=Xe(),{styles:m}=Ma(),{styles:w}=Un(),{t:g}=K(),T=ti(),E=Vt(),v=(e==null?void 0:e.siderProps)??{},{className:b,width:S,theme:L,collapsible:D,breakpoint:Z="xxl"}=v,C={...v};delete C.className,delete C.width,delete C.theme,delete C.collapsed,delete C.defaultCollapsed,delete C.onCollapse,delete C.collapsible,delete C.breakpoint;const{className:R,theme:X,...I}=(e==null?void 0:e.menuProps)??{},k=D??!0,N=mt({preset:"mix",menuStyle:r,isDarkMode:h,siderTheme:L,menuTheme:X}),$=t.collapsed,z=ka(x,g),ee=Sa(x,T.pathname,g),P=ee.length>0,U=qn(x,T.pathname),F=U?U.path??U.name:void 0,ie=p.useRef(!1),te=p.useRef(!P);P&&te.current&&(ie.current=!0),te.current=!P,p.useEffect(()=>{ie.current=!1},[P]);const oe=(ce,Q)=>{if(ie.current&&Q==="responsive"){ie.current=!1,ce&&u(ce,Q);return}u(ce,Q)},_=e==null?void 0:e.logo,Y=e==null?void 0:e.footer,fe=e==null?void 0:e.contentWrapper;let Le=null;if(_!==!1){const ce=xt({logoConfig:_,collapsed:P?$:!1,siteIconUrl:t.siteIconUrl,siteName:a,theme:h?"dark":"light",layout:t.preset,logoClassName:m.layoutLogoImage});Le=n.jsx("div",{className:A("logo",m.layoutLogo),children:n.jsx("div",{className:A("layout-logo-container",m.layoutLogoContainer),children:ce})})}const Ee=n.jsxs("div",{className:m.headerBar,children:[Le,n.jsx("div",{className:m.menuWrapper,children:n.jsx(We,{defaultSelectedKeys:["1"],mode:"horizontal",...I,className:A("layout-menu",m.headerMenu,R),theme:N.header,selectedKeys:F?[F]:[],items:z,onClick:({key:ce})=>{const Q=x.find(je=>(je.path??je.name)===String(ce));if(!Q)return;const pe=Jn(Q);pe&&E(pe)}})}),n.jsx("div",{className:A("header-items",m.headerItems),children:t.headerItems})]}),we=Y!==!1?Y===void 0?n.jsxs(n.Fragment,{children:[" ©",new Date().getFullYear()," ",a]}):Y:void 0;return n.jsx(ht,{pageClassName:l,canUseAIChat:c,aiChatProps:d,children:n.jsxs("div",{className:m.mixFrame,children:[n.jsx(Ra,{className:A("site-header",m.mixHeader,{[w.headerDark]:N.header==="dark"}),children:Ee}),n.jsxs("div",{className:m.mixBody,children:[P&&n.jsx(Na,{...C,width:S??i,breakpoint:Z,collapsible:k,collapsed:$,onCollapse:oe,className:A(m.menuSider,{[m.siderLight]:N.sider==="light"},"layout-menu-sider",b),theme:N.sider,children:n.jsx(We,{defaultOpenKeys:Qn(ee),defaultSelectedKeys:["1"],mode:"inline",inlineCollapsed:$,...I,className:A("layout-menu",m.siderMenu,{[m.siderMenuLight]:N.siderMenu==="light"},R),theme:N.siderMenu,selectedKeys:[s],items:Zn(ee)})}),n.jsx(ft,{className:m.mixPageColumn,content:t.content,footer:we,contentWrapper:fe})]})]})})},La=["classic","workspace","topnav","mix"];function bo(t){return t&&La.includes(t)?t:"classic"}const Ea=["navigation","organization","inbox","tasks","user","language","theme"];function wo(t){return t==="workspace"?["inbox","tasks"]:Ea}const Fa=ni,Aa=t=>Fa[t],jo=({iconName:t})=>{if(!t)return null;const e=Aa(t);return e?n.jsx(p.Suspense,{fallback:null,children:n.jsx(e,{})}):null},vo=({className:t,onSuccess:e,token:i})=>{const{message:r}=ke.useApp(),{t:a}=K("authorization"),{t:s}=K("common"),[l]=O.useForm(),{run:c,loading:d}=le(async u=>J.authorization.changePassword(u,i?{headers:{Authorization:`Bearer ${i}`}}:{}),{manual:!0,onSuccess:()=>{r.success(a("user.passwordChanged")),l.resetFields(),e==null||e()},onError:u=>{if(u instanceof Pn){const x=u.code??"normal";r.error(a(`user.passwordChangeFailed.${x}`,{error:u.message,defaultValue:"Password change failed: {{error}}"}))}else r.error(a("user.passwordChangeFailed.normal",{error:u.message,defaultValue:"Password change failed: {{error}}"}));console.error("Failed to change password:",u)}});return n.jsxs(O,{form:l,layout:"vertical",onFinish:c,style:{maxWidth:500,margin:"0 auto"},className:A("profile-password",t),children:[n.jsx(O.Item,{name:"old_password",label:a("user.oldPassword"),rules:[{required:!0,message:a("validation.oldPasswordRequired")}],className:A("profile-password-item","profile-password-item-old-password"),children:n.jsx(se.Password,{})}),n.jsx(O.Item,{name:"new_password",label:a("user.newPassword"),rules:[{required:!0,message:a("validation.newPasswordRequired")},{min:8,message:a("validation.passwordMinLength")}],className:A("profile-password-item","profile-password-item-new-password"),children:n.jsx(se.Password,{})}),n.jsx(O.Item,{name:"confirm_password",label:a("user.confirmPassword"),className:A("profile-password-item","profile-password-item-confirm-password"),rules:[{required:!0,message:a("validation.confirmPasswordRequired")},({getFieldValue:u})=>({validator(x,h){return!h||u("new_password")===h?Promise.resolve():Promise.reject(new Error(a("validation.passwordMismatch")))}})],children:n.jsx(se.Password,{})}),n.jsx(O.Item,{className:A("profile-password-item","profile-password-item-submit"),children:n.jsx(V,{type:"primary",htmlType:"submit",loading:d,children:s("save")})})]})},ko=({user:t,onSuccess:e})=>{const{message:i}=ke.useApp(),{t:r}=K("authorization"),{t:a}=K("common"),[s,l]=p.useState(0),[c,d]=p.useState(!1),[u,x]=p.useState(!0),[h,m]=p.useState(""),[w,g]=p.useState("totp"),[T,E]=p.useState(!1),[v,b]=p.useState("password"),[S,L]=p.useState(""),[D,Z]=p.useState(""),[C,R]=p.useState(""),[X,I]=p.useState(""),[k,N]=p.useState(0);p.useEffect(()=>{if(k<=0)return;const _=setTimeout(()=>N(Y=>Y-1),1e3);return()=>clearTimeout(_)},[k]);const{run:$,data:z={secret:"",qr_code:"",token:void 0}}=le(()=>J.authorization.enableMfa({mfa_type:w}),{manual:!0,onSuccess:()=>{l(1)},onBefore:()=>{d(!0)},onFinally:()=>{d(!1)}}),ee=async()=>{if(!h){i.warning(r("mfa.enterVerificationCode"));return}const _={code:h,mfa_type:w};"token"in z&&(_.token=z.token);try{d(!0),await J.authorization.verifyAndActivateMfa(_),i.success(r("mfa.enableSuccess")),l(2),e()}catch(Y){i.error(r("mfa.verificationFailed")),console.error("Failed to verify MFA:",Y)}finally{d(!1)}},P=()=>{E(!1),b("password"),L(""),Z(""),R(""),I(""),N(0)},{runAsync:U,loading:F}=le(()=>J.authorization.sendDisableMfaCode(),{manual:!0}),ie=async()=>{try{const _=await U();I((_==null?void 0:_.token)??""),R(""),N(60),i.success(r("mfa.codeSent",{defaultValue:"Verification code has been sent to your email"}))}catch(_){i.error(_ instanceof Error?_.message:a("operationFailed")),console.error("Failed to send disable-MFA code:",_)}},te=async()=>{if(v==="email"){if(!X){i.warning(r("mfa.sendCodeFirst",{defaultValue:"Please send the verification code first"}));return}if(!C){i.warning(r("mfa.enterVerificationCode"));return}}else if(v==="totp"){if(!D){i.warning(r("mfa.enterVerificationCode"));return}}else if(!S){i.warning(r("mfa.enterPassword",{defaultValue:"Enter your password"}));return}const _={password:"",mfa_code:"",email_code:"",email_token:""};v==="email"?(_.email_code=C,_.email_token=X):v==="totp"?_.mfa_code=D:_.password=S;try{d(!0),await J.authorization.disableMfa(_),i.success(r("mfa.disableSuccess")),P(),e()}catch(Y){i.error(Y instanceof Error?Y.message:a("operationFailed")),console.error("Failed to disable MFA:",Y),v==="email"&&(I(""),R(""),N(0))}finally{d(!1)}},oe=()=>{if(!t)return null;if(t.mfa_enabled)return n.jsx(Rt,{status:"success",title:r("mfa.enabled"),subTitle:r("mfa.enabledDescription"),extra:n.jsx(V,{danger:!0,onClick:()=>E(!0),children:r("mfa.disable")})});const _=()=>{var Y;switch(s){case 0:return n.jsxs("div",{style:{textAlign:"center",marginTop:20},children:[n.jsx(Oe,{message:n.jsxs("div",{children:[n.jsx("p",{children:r("mfa.setupInfo")}),n.jsx("p",{children:r(w==="totp"?"mfa.totpDescription":"mfa.emailDescription")})]}),type:"info",showIcon:!0,style:{marginBottom:20}}),n.jsx(V,{type:"primary",onClick:$,loading:c,children:r("mfa.startSetup")})]});case 1:return n.jsxs("div",{style:{textAlign:"center",marginTop:20},children:[n.jsx(Oe,{message:r("mfa.scanQrCode"),type:"info",showIcon:!0,style:{marginBottom:20,display:w==="totp"?"block":"none"}}),n.jsx("div",{style:{display:w==="totp"?"flex":"none",justifyContent:"center",marginBottom:24},children:n.jsx(si,{value:z.qr_code??"",size:200})}),n.jsx("div",{style:{marginBottom:16,display:w==="email"?"block":"none"},children:n.jsxs("p",{children:[r("user.email"),": ",n.jsx("strong",{children:t==null?void 0:t.email})]})}),n.jsx("div",{style:{marginBottom:16,display:w==="totp"?"block":"none"},children:n.jsxs("p",{children:[r("mfa.secretKey"),": ",n.jsx("strong",{children:u?"*".repeat(((Y=z.secret)==null?void 0:Y.length)??0):z.secret}),n.jsx(V,{type:"link",onClick:()=>x(!u),icon:u?n.jsx(Mn,{}):n.jsx(oi,{})})]})}),n.jsx("div",{style:{marginBottom:24},children:n.jsx(se,{placeholder:r("mfa.enterCode"),style:{width:200},maxLength:6,value:h,onChange:fe=>m(fe.target.value)})}),n.jsxs(ae,{children:[n.jsx(V,{onClick:()=>l(0),children:a("previous")}),n.jsx(V,{type:"primary",onClick:ee,loading:c,children:a("verify")})]})]});case 2:return n.jsx(Rt,{status:"success",title:r("mfa.setupSuccess"),subTitle:r("mfa.setupSuccessDescription"),extra:n.jsx(V,{type:"primary",onClick:()=>l(0),children:a("done")})});default:return null}};return n.jsxs("div",{children:[n.jsxs("div",{style:{display:s===2?"none":"unset"},children:[n.jsx(Et,{defaultValue:"totp",onChange:Y=>{g(Y),l(0)},value:w,options:[{value:"totp",icon:n.jsx(ri,{}),label:r("mfa.totp",{defaultValue:"TOTP"})},{value:"email",icon:n.jsx(ii,{}),label:r("mfa.email",{defaultValue:"E-Mail"})}]}),n.jsx(Tn,{})]}),n.jsx(ai,{current:s,items:[{title:r(w==="totp"?"mfa.totpStep1":"mfa.emailStep1"),description:r(w==="totp"?"mfa.totpStep1Description":"mfa.emailStep1Description")},{title:r(w==="totp"?"mfa.totpStep2":"mfa.emailStep2"),description:r(w==="totp"?"mfa.totpStep2Description":"mfa.emailStep2Description")},{title:r(w==="totp"?"mfa.totpStep3":"mfa.emailStep3"),description:r(w==="totp"?"mfa.totpStep3Description":"mfa.emailStep3Description")}],style:{marginBottom:30}}),_()]})};return n.jsxs("div",{style:{padding:8},children:[oe(),n.jsxs(Ye,{title:r("mfa.confirmDisable"),open:T,onOk:te,okText:r("mfa.disable"),okButtonProps:{danger:!0,loading:c},onCancel:P,destroyOnHidden:!0,getContainer:".site-layout",children:[n.jsx(Oe,{message:r("mfa.disableWarning"),type:"warning",showIcon:!0,style:{marginBottom:16}}),n.jsx("p",{children:r("mfa.disableVerifyDescription",{defaultValue:"For security reasons, please verify your identity with your password or a verification code."})}),n.jsx(Et,{block:!0,value:v,onChange:_=>b(_),options:[{value:"password",label:r("mfa.methodPassword",{defaultValue:"Password"})},...(t==null?void 0:t.mfa_type)==="totp"?[{value:"totp",label:r("mfa.totp",{defaultValue:"TOTP"})}]:[],{value:"email",label:r("mfa.methodEmailCode",{defaultValue:"Email code"})}],style:{marginBottom:16}}),v==="password"&&n.jsx(se.Password,{placeholder:r("mfa.enterPassword",{defaultValue:"Enter your password"}),autoComplete:"current-password",value:S,onChange:_=>L(_.target.value),onPressEnter:te}),v==="totp"&&n.jsx(se,{placeholder:r("mfa.enterTotpCode",{defaultValue:"Enter the 6-digit code from your authenticator app"}),maxLength:6,value:D,onChange:_=>Z(_.target.value),onPressEnter:te}),v==="email"&&n.jsxs(ae.Compact,{style:{width:"100%"},children:[n.jsx(se,{placeholder:r("mfa.enterEmailCode",{defaultValue:"Enter the 6-digit code sent to your email"}),maxLength:6,value:C,onChange:_=>R(_.target.value),onPressEnter:te}),n.jsx(V,{onClick:ie,loading:F,disabled:k>0,children:k>0?r("mfa.resendIn",{defaultValue:"Resend ({{seconds}}s)",seconds:k}):r("mfa.sendCode",{defaultValue:"Send code"})})]})]})]})},Pa=({open:t,user:e,onClose:i,onSuccess:r})=>{const{message:a}=ke.useApp(),{t:s}=K("authorization"),{t:l}=K("common"),[c]=O.useForm(),[d,u]=p.useState("edit"),[x,h]=p.useState(""),[m,w]=p.useState(!1),g=(e==null?void 0:e.email_change_requires_verification)===!0;p.useEffect(()=>{t||(u("edit"),h(""),c.resetFields())},[t,c]);const T=S=>{a.error(S instanceof Error?S.message:l("operationFailed"))},E=async()=>{const S=c.getFieldValue("email");w(!0);try{const L=await J.authorization.sendCurrentUserEmailCode({email:S});h(L.token),u("code"),a.success(s("profile.codeSent"))}catch(L){T(L)}finally{w(!1)}},v=async()=>{const S=await c.validateFields();w(!0);try{await J.authorization.confirmCurrentUserEmailChange({email:S.email,token:g?x:"",code:g&&S.code||""}),a.success(s("profile.emailChanged")),r(),i()}catch(L){if((L instanceof Pn||L instanceof Error?L.message:"")==="invalid verification code"){h(""),u("edit"),c.setFieldsValue({code:void 0}),T(L);return}T(L)}finally{w(!1)}},b=()=>{c.setFieldsValue({code:void 0}),u("edit")};return n.jsx(Ye,{open:t,title:s("profile.changeEmailTitle"),onCancel:i,footer:null,destroyOnClose:!0,children:n.jsxs(O,{form:c,layout:"vertical",children:[n.jsx(O.Item,{name:"email",label:s("profile.newEmail"),rules:[{required:!0,message:s("user.emailRequired")},{type:"email",message:s("user.emailInvalid")}],children:n.jsx(se,{disabled:g&&d==="code"})}),g&&d==="code"&&n.jsx(O.Item,{name:"code",label:s("profile.verificationCode"),rules:[{required:!0,message:s("profile.verificationCode")}],children:n.jsx(se,{})}),g&&d==="edit"?n.jsx(V,{type:"primary",loading:m,onClick:()=>c.validateFields(["email"]).then(E),children:s("profile.sendCode")}):n.jsxs(n.Fragment,{children:[g&&n.jsx(V,{style:{marginRight:8},onClick:b,children:s("profile.back")}),n.jsx(V,{type:"primary",loading:m,onClick:v,children:s("profile.confirmChange")})]})]})})},So=({user:t,onSuccess:e})=>{const{message:i}=ke.useApp(),{t:r}=K("authorization"),{t:a}=K("common"),[s]=O.useForm(),[l,c]=p.useState(!1),[d,u]=p.useState(!1);Lt.useEffect(()=>{t&&s.setFieldsValue({username:t.username,email:t.email,full_name:t.full_name,phone:t.phone||"",avatar:t.avatar})},[t,s]);const x=async h=>{try{c(!0),await J.authorization.updateCurrentUser(h),i.success(a("updateSuccess")),e()}catch(m){i.error(a("updateFailed")),console.error("Failed to update user information:",m)}finally{c(!1)}};return n.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center"},children:[n.jsxs("div",{style:{marginBottom:24,textAlign:"center"},children:[n.jsx("h2",{children:(t==null?void 0:t.full_name)||(t==null?void 0:t.username)}),(t==null?void 0:t.roles)&&t.roles.length>0&&n.jsxs("div",{children:[r("user.roles"),": ",t.roles.map(h=>h.name).join(", ")]})]}),n.jsxs(O,{form:s,layout:"vertical",onFinish:x,style:{width:"100%",maxWidth:500},children:[n.jsx(O.Item,{style:{marginBottom:24,textAlign:"center",justifyItems:"center"},name:"avatar",children:n.jsx(Qi,{})}),n.jsx(O.Item,{name:"username",label:r("user.username"),children:n.jsx(se,{disabled:!0})}),n.jsx(O.Item,{label:r("user.email"),children:n.jsxs("div",{style:{display:"flex",gap:8},children:[n.jsx(O.Item,{name:"email",noStyle:!0,rules:[{required:!0,message:r("validation.emailRequired")},{type:"email",message:r("validation.emailInvalid")}],children:n.jsx(se,{disabled:!0,style:{flex:1}})}),(t==null?void 0:t.source)!=="ldap"&&n.jsx(V,{onClick:()=>u(!0),children:r("profile.changeEmail")})]})}),n.jsx(O.Item,{name:"full_name",label:r("user.fullName"),rules:[{required:!0,message:r("validation.fullNameRequired")}],children:n.jsx(se,{})}),n.jsx(O.Item,{name:"phone",label:r("user.phone"),children:n.jsx(se,{})}),n.jsx(O.Item,{children:n.jsx(V,{type:"primary",htmlType:"submit",loading:l,children:a("save")})})]}),n.jsx(Pa,{open:d,user:t,onClose:()=>u(!1),onSuccess:e})]})},{Text:Ue}=ue,Co=()=>{const{message:t}=ke.useApp(),{t:e}=K("authorization"),{t:i}=K("common"),[r,a]=p.useState(null),[s,l]=p.useState(!1),[c,d]=p.useState(!1),[u,x]=p.useState(!1),{data:h=[],loading:m,run:w}=le(()=>J.authorization.getUserSessions({}),{onError:v=>{t.error(e("session.getSessionsFailed",{error:v,defaultValue:"Failed to get session list: {{error}}"}))}}),{run:g}=le(v=>J.authorization.terminateSession({id:v}),{onSuccess:()=>{t.success(e("session.terminateSuccess",{defaultValue:"Session terminated successfully"})),w()},onError:v=>{t.error(e("session.terminateFailed",{error:v,defaultValue:"Failed to terminate session: {{error}}"}))},onFinally:()=>{a(null)},onBefore:([v])=>{a(v)},manual:!0}),{run:T}=le(()=>J.authorization.terminateOtherSessions({include_mcp:u}),{onSuccess:()=>{t.success(e("session.terminateAllSuccess",{defaultValue:"All other sessions terminated successfully"})),w()},onError:v=>{t.error(e("session.terminateAllFailed",{error:v,defaultValue:"Failed to terminate all other sessions: {{error}}"}))},onFinally:()=>{l(!1),d(!1),x(!1)},onBefore:()=>{l(!0)},manual:!0}),E=[{title:e("session.type",{defaultValue:"Type"}),dataIndex:"type",key:"type",render:v=>v==="mcp"?n.jsx(xe,{color:"purple",children:e("session.typeMCP",{defaultValue:"MCP"})}):n.jsx(xe,{children:e("session.typeConsole",{defaultValue:"Console"})})},{title:e("session.device"),dataIndex:"user_agent",key:"device",render:(v,b)=>n.jsxs(ae,{direction:"vertical",size:0,children:[n.jsxs(ae,{children:[b.type==="mcp"?n.jsx(li,{}):n.jsx(ci,{}),n.jsx(Ue,{strong:!0,children:b.client_name||v})]}),b.type==="mcp"?n.jsx(Ue,{type:"secondary",children:b.organization_name||b.organization_id}):n.jsxs(ae,{children:[n.jsx(di,{}),n.jsx(Ue,{type:"secondary",children:b.location})]})]})},{title:e("session.ipAddress"),dataIndex:"ip_address",key:"ip_address",render:v=>v?n.jsxs(ae,{children:[n.jsx(ui,{}),n.jsx("span",{children:v})]}):n.jsx(Ue,{type:"secondary",children:"-"})},{title:e("session.lastActive"),dataIndex:"last_active_at",key:"last_active",render:v=>n.jsxs(ae,{children:[n.jsx(pi,{}),n.jsx("span",{children:pt(v)})]})},{title:e("session.status"),key:"status",render:v=>v.is_current?n.jsx(xe,{color:"green",children:e("session.current")}):n.jsx(xe,{color:"blue",children:e("session.active")})},{title:i("actions"),key:"action",render:v=>v.is_current?n.jsx(Ue,{type:"secondary",children:e("session.currentSession")}):n.jsx(_t,{title:e("session.confirmTerminate"),onConfirm:()=>g(v.id),okText:i("confirm"),cancelText:i("cancel"),children:n.jsx(V,{type:"link",danger:!0,loading:r===v.id,children:e("session.terminate")})})}];return n.jsxs(ae,{direction:"vertical",style:{padding:8,width:"100%"},children:[n.jsxs(ae,{direction:"horizontal",style:{float:"right"},children:[h.length>1&&n.jsx(V,{danger:!0,loading:s,onClick:()=>{x(!1),d(!0)},children:e("session.terminateOthers")}),n.jsx(V,{onClick:()=>w(),loading:m,children:i("refresh")})]}),!m&&h.length===0?n.jsx(Ln,{description:e("session.noSessions")}):n.jsx(Bt,{columns:E,dataSource:h,rowKey:"id",loading:m,pagination:!1}),n.jsx(Ye,{title:e("session.terminateOthers"),open:c,onCancel:()=>{d(!1),x(!1)},onOk:()=>T(),confirmLoading:s,okText:i("confirm"),cancelText:i("cancel"),okButtonProps:{danger:!0},children:n.jsxs(ae,{direction:"vertical",children:[n.jsx("span",{children:e("session.confirmTerminateAll")}),n.jsx(mi,{checked:u,onChange:v=>x(v.target.checked),children:e("session.includeMCP",{defaultValue:"Also terminate MCP sessions"})})]})})]})};function $a(t){const{parsed:e,isJSON:i}=Di(t);return i&&typeof e=="object"&&e!==null?{text:t,value:e}:{text:t}}function Io(t){if(typeof t=="string")return{text:t};const e=JSON.stringify(t,null,2);return typeof t=="object"&&t!==null?{text:e,value:t}:{text:e}}const Da=({children:t,fallback:e})=>{const[i,r]=p.useState(!1);return p.useEffect(()=>{let a=0;const s=window.requestAnimationFrame(()=>{a=window.requestAnimationFrame(()=>r(!0))});return()=>{window.cancelAnimationFrame(s),window.cancelAnimationFrame(a)}},[]),i?n.jsx(n.Fragment,{children:t}):n.jsx(n.Fragment,{children:e??n.jsx("div",{style:{textAlign:"center",padding:"16px 0"},children:n.jsx(ze,{size:"small"})})})},za=({payload:t,maxHeight:e})=>{const[i,r]=p.useState("raw"),a=n.jsx("pre",{style:{background:"var(--ant-color-bg-container)",border:"1px solid var(--ant-color-border)",borderRadius:6,padding:12,maxHeight:e,overflow:"auto",fontSize:12,lineHeight:1.5,whiteSpace:"pre-wrap",wordBreak:"break-all",margin:0},children:t.text});return t.value?n.jsxs("div",{style:{position:"relative"},children:[n.jsx("div",{className:"json-block-mode-toggle",style:{position:"absolute",top:6,right:6,zIndex:2},children:n.jsx(Et,{size:"small",value:i,onChange:s=>r(s),options:[{value:"raw",icon:n.jsx(fi,{}),title:"Raw"},{value:"json",icon:n.jsx(hi,{}),title:"JSON"}]})}),i==="json"?n.jsx(Da,{children:n.jsx(xi,{style:{background:"var(--ant-color-bg-container)",border:"1px solid var(--ant-color-border)",borderRadius:6,padding:12,maxHeight:e,overflow:"auto",whiteSpace:"pre-wrap",wordBreak:"break-all",margin:0},value:t.value})}):a]}):a},Va=({open:t,details:e,onClose:i})=>{const{t:r}=K("authorization"),a=p.useMemo(()=>$a(zi(e)),[e]);return n.jsx(gi,{title:r("auditLog.details"),open:t,onClose:i,width:800,destroyOnHidden:!0,getContainer:".site-layout",styles:{body:{paddingRight:0},wrapper:{maxWidth:"100%"}},children:n.jsx("div",{style:{paddingRight:24},children:n.jsx(za,{payload:a,maxHeight:"calc(100vh - 160px)"})})})},{RangePicker:_a}=wi,{Option:mn}=En,Ba=t=>t||"N/A",Ua=(t,e)=>t==="success"?n.jsx(xe,{color:"success",children:e("statuses.success")}):n.jsx(xe,{color:"error",children:e("statuses.failed")}),To=({userId:t,request:e=r=>t?J.authorization.getUserLogs({id:t,...r}):J.authorization.getCurrentUserLogs(r),columnsFilter:i=r=>r})=>{const{message:r}=ke.useApp(),{t:a,i18n:s}=K("authorization"),{t:l}=K("common"),[c,d]=p.useState([]),u=p.useMemo(()=>Vi(c,a),[c,a]),[x,h]=p.useState(null),[m,w]=p.useState({current:1,pageSize:10,total:0}),[g,T]=p.useState({}),[E]=O.useForm(),{loading:v,run:b,data:{data:S}={}}=le(async(I=g,k=1,N=10)=>e({...I,current:k??1,page_size:N??10}),{onError(I){r.error(a("auditLog.fetchFailed",{error:I}))},onSuccess({total:I}){w(k=>({...k,total:I}))}});p.useEffect(()=>{b(g,1,m.pageSize)},[]),p.useEffect(()=>{J.authorization.listPermissions().then(I=>{d(I??[])}).catch(()=>{d([])})},[]);const L=I=>{w({...m,current:I.current||1,pageSize:I.pageSize||10}),b(g,I.current,I.pageSize)},D=I=>{var N,$,z,ee;const k={search:I.search,action:Ui(I.action,u),status:I.status,start_time:($=(N=I.dateRange)==null?void 0:N[0])==null?void 0:$.toISOString(),end_time:(ee=(z=I.dateRange)==null?void 0:z[1])==null?void 0:ee.toISOString()};T(k),w(P=>({...P,current:1})),b(k,1,m.pageSize)},Z=()=>{E.resetFields(),T({}),w({...m,current:1}),b({},1,m.pageSize)},C=[{title:a("auditLog.timestamp"),dataIndex:"timestamp",key:"timestamp",width:ye.timestamp.width,render:I=>pt(I)},{title:a("auditLog.action"),dataIndex:"action",key:"action",onCell:()=>({style:{minWidth:ye.operation.minWidth}}),render:(I,k)=>_i(k,a,s.language)},{title:a("auditLog.user_agent"),dataIndex:"user_agent",key:"user_agent",width:ye.userAgent.width,ellipsis:ye.userAgent.ellipsis,render:I=>n.jsx(ue.Text,{ellipsis:{tooltip:I||"N/A"},children:I||"N/A"})},{title:a("auditLog.ip"),dataIndex:"ip",key:"ip",width:ye.ip.width,ellipsis:ye.ip.ellipsis,render:I=>Ba(I)},{title:a("auditLog.status"),dataIndex:"status",key:"status",width:ye.status.width,render:I=>Ua(I,a)},{title:a("auditLog.details"),dataIndex:"details",key:"details",width:ye.details.width,render:(I,k)=>n.jsx(V,{type:"link",icon:n.jsx(Mn,{}),onClick:()=>h(k)})}],R=i(C).map(I=>I.key!=="username"?I:{...I,width:I.width??ye.username.width,ellipsis:I.ellipsis??ye.username.ellipsis,render:I.render??(k=>n.jsx(ue.Text,{ellipsis:{tooltip:k},children:k}))}),X=R.some(I=>I.key==="username");return n.jsxs("div",{children:[n.jsx(Ft,{style:{marginBottom:16},children:n.jsx(O,{form:E,layout:"horizontal",onFinish:D,initialValues:g,children:n.jsxs(yi,{gutter:[16,16],children:[n.jsx(Be,{xxl:6,xl:6,lg:8,sm:12,xs:24,children:n.jsx(O.Item,{name:"search",noStyle:!0,children:n.jsx(se,{placeholder:a("auditLog.searchPlaceholder")})})}),n.jsx(Be,{xxl:4,xl:6,lg:8,sm:12,xs:24,children:n.jsx(O.Item,{name:"action",noStyle:!0,children:n.jsx(bi,{allowClear:!0,options:u,placeholder:a("auditLog.selectAction"),style:{width:"100%"},filterOption:(I,k)=>{const N=I.trim().toLowerCase();if(!N)return!0;const $=String((k==null?void 0:k.value)??"").toLowerCase(),z=String((k==null?void 0:k.label)??"").toLowerCase();return $.includes(N)||z.includes(N)}})})}),n.jsx(Be,{xxl:3,xl:6,lg:8,sm:12,xs:24,children:n.jsx(O.Item,{name:"status",noStyle:!0,children:n.jsxs(En,{allowClear:!0,placeholder:a("auditLog.selectStatus"),style:{width:"100%"},children:[n.jsx(mn,{value:"success",children:a("statuses.success")}),n.jsx(mn,{value:"failed",children:a("statuses.failed")})]})})}),n.jsx(Be,{xxl:6,xl:6,lg:10,md:12,sm:12,xs:24,children:n.jsx(O.Item,{name:"dateRange",noStyle:!0,children:n.jsx(_a,{style:{width:"100%"}})})}),n.jsx(Be,{xxl:5,xl:24,lg:14,md:24,sm:24,xs:24,style:{textAlign:"right"},children:n.jsxs(ae,{children:[n.jsx(V,{onClick:Z,children:l("reset")}),n.jsx(V,{type:"primary",htmlType:"submit",icon:n.jsx(ji,{}),children:l("search")})]})})]})})}),n.jsx(Ft,{children:n.jsx(Bt,{rowKey:"id",columns:R,dataSource:S,tableLayout:"fixed",pagination:{...m,showSizeChanger:!0,showTotal:I=>l("totalItems",{total:I})},loading:v,onChange:L,scroll:{x:Bi(X)}})}),n.jsx(Va,{open:!!x,details:x==null?void 0:x.details,onClose:()=>h(null)})]})},Oa=({request:t,tableRef:e,...i},r)=>{const[a,s]=p.useState({current:1,pageSize:10}),[l,c]=p.useState(0),{data:d,loading:u,refresh:x}=le(async()=>{const h=await t({current:a.current,page_size:a.pageSize});return c(h.total),h.data},{refreshDeps:[a]});return p.useImperativeHandle(r,()=>({reload:()=>{x()}})),n.jsx(Bt,{rowKey:"id",loading:u,dataSource:d??[],pagination:{...a,total:l,onChange:(h,m)=>{s({current:h,pageSize:m})}},...i,ref:e})},Ro=({actionRef:t,...e})=>{const[i,r]=p.useState();return p.useEffect(()=>{r(p.forwardRef(Oa))},[]),i?n.jsx(i,{...e,ref:t}):null},er=({permission:t,permissions:e=[],checkAll:i=!1,fallback:r=null,children:a})=>{const{hasPermission:s,hasAnyPermission:l,hasAllPermissions:c,isAdmin:d,loading:u}=An();return u?null:d?n.jsx(n.Fragment,{children:a}):t?s(t)?n.jsx(n.Fragment,{children:a}):n.jsx(n.Fragment,{children:r}):e.length>0?(i?c(e):l(e))?n.jsx(n.Fragment,{children:a}):n.jsx(n.Fragment,{children:r}):n.jsx(n.Fragment,{children:a})},fn=t=>{const[e,i]=p.useState(!1),{permission:r,icon:a,tooltip:s,onClick:l,confirm:c,label:d,...u}=t,x=!!u.disabled,[h,m]=p.useState(!1),w=l?async()=>{i(!0);try{await l()}finally{i(!1),m(!1)}}:void 0;let g=n.jsx(V,{type:"link",size:"small",loading:e,icon:a,onClick:c&&!x?void 0:w,...u,children:d&&n.jsx("span",{style:{position:"inherit",top:"-2px"},children:d})});if(c&&!x){const T=async()=>{c.onConfirm?await c.onConfirm():w&&await w()};g=n.jsx(_t,{title:c.title,description:c.description,onConfirm:T,okText:c.okText,cancelText:c.cancelText,children:g})}return s&&(g=x?n.jsx(He,{title:s,open:h,onOpenChange:m,children:n.jsx("span",{style:{display:"inline-block",cursor:"not-allowed"},children:g})}):n.jsx(He,{title:s,open:h,onOpenChange:m,children:g})),r&&(g=n.jsx(er,{permission:r,children:g})),g},No=({actions:t,maxVisibleItems:e})=>{const{modal:i}=ke.useApp(),r=t.filter(c=>!c.hidden);if(!e||r.length<=e)return n.jsx(n.Fragment,{children:r.map(({key:c,...d})=>n.jsx(fn,{...d},c))});const a=r.slice(0,e-1),l=r.slice(e-1).map(c=>{const{key:d,label:u,icon:x,permission:h,onClick:m,confirm:w,disabled:g,tooltip:T}=c,v={key:d,label:u,icon:x,disabled:g,onClick:async()=>{w?i.confirm({title:w.title,content:w.description,onOk:w.onConfirm||m,okText:w.okText,cancelText:w.cancelText}):m&&await m()}};return h?{...v,label:n.jsx(er,{permission:h,children:n.jsx("span",{children:u??T})})}:v});return n.jsxs(n.Fragment,{children:[a.map(({key:c,...d})=>n.jsx(fn,{...d},c)),n.jsx(ut,{menu:{items:l},trigger:["click"],children:n.jsx(V,{type:"text",size:"small",icon:n.jsx(vi,{})})})]})},{Text:Ha}=ue,Mo=({kind:t,subjectId:e,readOnly:i})=>{const{message:r}=ke.useApp(),{t:a}=K("authorization"),{t:s}=K("common"),[l]=O.useForm(),c=t==="user"?J.authorization.getUserRateLimit:J.authorization.getServiceAccountRateLimit,d=t==="user"?J.authorization.updateUserRateLimit:J.authorization.updateServiceAccountRateLimit,{data:u,loading:x,refresh:h}=le(()=>c({id:e}),{ready:!!e,refreshDeps:[e,t],onSuccess:b=>{l.setFieldsValue({rate:b.rate,period:b.period||"1m",burst:b.burst,quota:b.quota,enabled:b.enabled!==!1})}}),{run:m,loading:w}=le(async b=>d({id:e},{...b,clear:!1,inherited:!1,enabled:b.enabled!==!1}),{manual:!0,onSuccess:()=>{r.success(a("rateLimit.saveSuccess",{defaultValue:"Rate limit override saved"})),h()},onError:b=>{r.error(b.message||a("rateLimit.saveFailed",{defaultValue:"Failed to save override"}))}}),{run:g,loading:T}=le(async()=>d({id:e},{clear:!0,rate:0,burst:0,quota:0,period:"",quota_period:"",enabled:!1,inherited:!0}),{manual:!0,onSuccess:()=>{r.success(a("rateLimit.resetSuccess",{defaultValue:"Override cleared; type default restored"})),h()},onError:b=>{r.error(b.message)}}),{run:E,loading:v}=le(async()=>t==="user"?J.authorization.resetUserRateLimit({id:e}):J.authorization.resetServiceAccountRateLimit({id:e}),{manual:!0,onSuccess:()=>{r.success(a("rateLimit.resetCountersSuccess",{defaultValue:"Counters reset"}))},onError:b=>{r.error(b.message)}});return n.jsxs(O,{form:l,layout:"vertical",onFinish:m,disabled:i||x,style:{maxWidth:480,marginTop:16},children:[(u==null?void 0:u.inherited)&&n.jsx(Oe,{type:"info",showIcon:!0,style:{marginBottom:16},message:a("rateLimit.inherited",{defaultValue:"Using the type default. Save to create a subject-specific override."})}),n.jsx(O.Item,{name:"rate",label:a("rateLimit.rate",{defaultValue:"Rate"}),rules:[{required:!0}],children:n.jsx(jt,{min:1,style:{width:"100%"}})}),n.jsx(O.Item,{name:"period",label:a("rateLimit.period",{defaultValue:"Period"}),extra:a("rateLimit.periodHint",{defaultValue:"Examples: 1s, 1m, 1h"}),children:n.jsx(se,{placeholder:"1m"})}),n.jsx(O.Item,{name:"burst",label:a("rateLimit.burst",{defaultValue:"Burst"}),children:n.jsx(jt,{min:1,style:{width:"100%"}})}),n.jsx(O.Item,{name:"quota",label:a("rateLimit.quota",{defaultValue:"Daily quota (0 = none)"}),children:n.jsx(jt,{min:0,style:{width:"100%"}})}),n.jsx(O.Item,{name:"enabled",label:a("rateLimit.enabled",{defaultValue:"Enabled"}),valuePropName:"checked",extra:a("rateLimit.enabledHint",{defaultValue:"Off: this override is ignored and the type default applies. Use Reset to default to delete the override."}),children:n.jsx(ki,{})}),!i&&n.jsxs(ae,{children:[n.jsx(V,{type:"primary",htmlType:"submit",loading:w,children:s("save",{defaultValue:"Save"})}),n.jsx(_t,{title:a("rateLimit.resetCountersConfirm",{defaultValue:"Reset rate-limit and quota counters for this subject? They will be able to send requests immediately."}),onConfirm:()=>E(),children:n.jsx(V,{htmlType:"button",icon:n.jsx(Si,{}),loading:v,children:a("rateLimit.resetCounters",{defaultValue:"Reset counters"})})}),!(u!=null&&u.inherited)&&n.jsx(V,{onClick:()=>g(),loading:T,children:a("rateLimit.resetToDefault",{defaultValue:"Reset to default"})})]}),(u==null?void 0:u.inherited)&&n.jsx(Ha,{type:"secondary",children:a("rateLimit.sourceHint",{defaultValue:"Values shown are inherited."})})]})};function Lo({value:t,onChange:e,disabled:i,hasSavedSecret:r=!1,placeholder:a}){const{t:s}=K("common"),[l,c]=p.useState(!r||t!==void 0);return r&&!l?n.jsxs(ae.Compact,{style:{width:"100%"},children:[n.jsx(se.Password,{disabled:!0,value:"********",style:{flex:1}}),n.jsx(V,{disabled:i,onClick:()=>{c(!0),e==null||e("")},children:s("changeSecret",{defaultValue:"Change"})})]}):n.jsxs(ae,{direction:"vertical",style:{width:"100%"},size:4,children:[n.jsx(se.Password,{disabled:i,value:t??"",placeholder:a,autoComplete:"new-password",onChange:d=>e==null?void 0:e(d.target.value)}),r&&n.jsx(ue.Link,{onClick:()=>{c(!1),e==null||e(void 0)},children:s("keepSavedSecret",{defaultValue:"Keep saved secret"})})]})}const Wa=p.lazy(()=>$n(()=>import("./json-schema-config-form.BJAWeKhs.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24])).then(t=>({default:t.JsonSchemaConfigForm}))),Ka=p.lazy(()=>$n(()=>import("./json-schema-config-form.BJAWeKhs.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24])).then(t=>({default:t.JsonSchemaConfigFormItem})));function Eo(t){return n.jsx(p.Suspense,{fallback:n.jsx(it,{style:{minHeight:"200px",height:"calc(100vh - 800px)"}}),children:n.jsx(Wa,{...t})})}function Fo(t){return n.jsx(p.Suspense,{fallback:n.jsx(it,{style:{minHeight:"200px",height:"calc(100vh - 800px)"}}),children:n.jsx(Ka,{...t})})}const{Text:hn}=ue,qa={debug:"default",info:"processing",warn:"warning",error:"error"},Ao=({taskId:t,poll:e})=>{const{t:i}=K("task"),{data:r=[],loading:a}=le(()=>t?J.tasks.getTaskLogs({id:t}):Promise.reject(new Error("No task id")),{refreshDeps:[t],ready:!!t,pollingInterval:e?2e3:0});return n.jsx(Ft,{title:i("logsTitle",{defaultValue:"Task logs"}),size:"small",style:{marginTop:16},children:a&&!r.length?n.jsx("div",{style:{textAlign:"center",padding:24},children:n.jsx(ze,{})}):r.length?n.jsx("pre",{style:{margin:0,padding:12,maxHeight:320,overflow:"auto",fontSize:12,background:"var(--ant-colorFillTertiary)",borderRadius:6,whiteSpace:"pre-wrap",wordBreak:"break-all"},children:r.map(s=>n.jsxs("div",{style:{marginBottom:4},children:[n.jsx(hn,{type:"secondary",style:{fontSize:11},children:s.created_at?pt(s.created_at):""}),s.level&&n.jsxs(hn,{type:qa[s.level],style:{marginLeft:8,fontSize:11},children:["[",s.level,"]"]}),n.jsx("div",{style:{display:"inline",marginLeft:8},children:s.message})]},s.id))}):n.jsx(Ln,{description:i("noLogs",{defaultValue:"No logs yet."})})})},Ja=de(({token:t,css:e})=>({wrap:e`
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
  `}));function Ya(t){const e=t.trim();if(!e)return"";try{return JSON.stringify(JSON.parse(e),null,2)}catch{return e}}function Xa(t){const e=t.description;if(typeof e=="string"&&e.trim())return e.trim();try{const i=JSON.parse(t.arguments||"{}");return typeof i.description=="string"?i.description.trim():""}catch{return""}}function tr(t,e){return t?t.id==="approve"?e("chat.hitlExecute",{defaultValue:t.label||"Execute"}):t.id==="reject"?e("chat.hitlDontExecute",{defaultValue:t.label||"Don't execute"}):t.label:""}function Ga(t,e,i){var a;const r=(a=t.options)==null?void 0:a.find(s=>s.id===e);return tr(r,i)||e||"…"}const Po=({card:t,submitting:e=!1,onSelect:i})=>{var E,v;const{t:r}=K("ai"),{styles:a}=Ja(),s=Ya(t.arguments||""),[l,c]=p.useState(t.selected_option_id||"");p.useEffect(()=>{c(t.selected_option_id||"")},[t.selected_option_id,t.tool_call_id]);const d=l||t.selected_option_id||"",u=((E=t.title)==null?void 0:E.trim())||t.tool_name,x=!!((v=t.title)!=null&&v.trim()&&t.tool_name&&t.title.trim()!==t.tool_name&&t.tool_name!=="ui_choose"),h=t.kind==="choice"||t.tool_name==="ui_choose",m=Xa(t),w=!h&&!!s,g=t.status==="abandoned"||t.status==="decided";let T;return t.status==="abandoned"?T=n.jsx(ue.Text,{type:"secondary",children:r("chat.hitlAbandoned",{defaultValue:"You continued without choosing."})}):g&&d?T=n.jsx(ue.Text,{children:r("chat.hitlChose",{defaultValue:"You chose {{label}}.",label:Ga(t,d,r)})}):g?T=n.jsx(ue.Text,{children:r("chat.hitlChose",{defaultValue:"You chose {{label}}.",label:"…"})}):T=n.jsx("div",{className:a.actions,children:(t.options??[]).map(b=>{const S=d===b.id;return n.jsx(V,{className:a.action,type:S?"primary":"default",loading:e&&S,disabled:e,onClick:()=>{c(b.id),i==null||i(b.id)},children:n.jsxs(rt,{vertical:!0,align:"flex-start",children:[n.jsx("span",{children:tr(b,r)}),b.description?n.jsx("span",{style:{fontSize:12,fontWeight:400,opacity:.85},children:b.description}):null]})},b.id)})}),n.jsxs("div",{className:a.wrap,children:[n.jsxs("div",{className:a.header,children:[n.jsx("span",{className:a.title,children:u}),x?n.jsx(ue.Text,{className:a.toolName,type:"secondary",code:!0,children:t.tool_name}):null]}),n.jsxs(rt,{vertical:!0,gap:8,children:[m?n.jsx("div",{className:a.description,children:m}):null,w?n.jsx(Ci,{className:a.arguments,ghost:!0,size:"small",items:[{key:"arguments",label:r("chat.hitlArguments",{defaultValue:"Arguments"}),children:n.jsx("pre",{className:a.argsPre,children:s})}]}):null,T]})]})};function Za(t){try{return JSON.stringify(JSON.parse(t),null,2)}catch{return t}}const gt=de(({token:t,css:e})=>({root:e`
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
  `}));function Qa({open:t}){const{styles:e,cx:i}=gt();return n.jsx("svg",{className:i(e.chevron,t&&e.chevronOpen),width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",children:n.jsx("path",{d:"M6 4.5 10 8 6 11.5",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})})}function es(){return n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",children:[n.jsx("rect",{x:"6",y:"6",width:"7",height:"7",rx:"1.4",fill:"none",stroke:"currentColor",strokeWidth:"1.5"}),n.jsx("path",{d:"M10 6V4.2A1.2 1.2 0 0 0 8.8 3H4.2A1.2 1.2 0 0 0 3 4.2v4.6A1.2 1.2 0 0 0 4.2 10H6",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}function ts(){return n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",children:n.jsx("path",{d:"M3.5 8.2 6.4 11 12.5 5",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})})}function xn({call:t}){var d;const{styles:e,cx:i}=gt(),{t:r}=K("ai"),a=t.status==="running"||t.status==="pending",s=t.status==="failed",l=s?r("chat.toolFailed",{defaultValue:"Failed"}):a?r("chat.toolRunning",{defaultValue:"Running"}):r("chat.toolDone",{defaultValue:"Done"}),c=(d=t.title)==null?void 0:d.trim();return n.jsxs(n.Fragment,{children:[n.jsx("code",{className:e.name,children:t.name}),c?n.jsx("span",{className:e.title,title:c,children:c}):null,n.jsx("span",{className:i(e.status,a&&e.statusRunning,s&&e.statusFailed),children:l})]})}function ns({call:t}){const{styles:e}=gt(),i=t.status==="running"||t.status==="pending";return t.arguments?n.jsx("section",{className:e.run,"aria-busy":i,children:n.jsxs("details",{className:e.run,children:[n.jsx("summary",{className:e.summary,children:n.jsx(xn,{call:t})}),n.jsx("pre",{className:e.pre,children:Za(t.arguments)})]})}):n.jsx("section",{className:e.run,"aria-busy":i,children:n.jsx("p",{className:e.line,children:n.jsx(xn,{call:t})})})}function $o({text:t,tools:e=[],live:i=!1,align:r="start"}){const{styles:a,cx:s}=gt(),{t:l}=K("ai"),[c,d]=p.useState(i),[u,x]=p.useState(!1),h=u?l("chat.copied",{defaultValue:"Copied"}):l("chat.copyMessage",{defaultValue:"Copy message"}),m=c?l("chat.hideToolCalls",{defaultValue:"Hide tool calls"}):l("chat.showToolCalls",{defaultValue:"Show tool calls"});async function w(){try{await Oi(t),x(!0),window.setTimeout(()=>x(!1),1200)}catch{x(!1)}}return!t&&e.length===0?null:n.jsxs("div",{className:s("chat-message-actions",a.root,r==="end"&&a.rootEnd,c&&e.length>0&&"has-tools"),children:[n.jsxs("div",{className:a.actions,children:[t?n.jsx(He,{title:h,placement:"bottom",children:n.jsx("button",{type:"button",className:a.action,"aria-label":h,onClick:()=>void w(),children:u?n.jsx(ts,{}):n.jsx(es,{})})}):null,e.length>0?n.jsx(He,{title:m,placement:"bottom",children:n.jsx("button",{type:"button",className:a.action,"aria-expanded":c,"aria-label":m,onClick:()=>d(g=>!g),children:n.jsx(Qa,{open:c})})}):null]}),e.length>0?n.jsx("div",{className:s("chat-tool-log",a.rows),hidden:!c,children:e.map(g=>n.jsx(ns,{call:g},g.id))}):null]})}const rs=4,is=1,as=4;function ss(t,e){return nr(t,e,"attachment")}function os(t,e){return nr(t,e,"skill")}function nr(t,e,i){let r=!1;const a=[];for(const s of t){if(s.type===i&&s.id===e){r=!0;continue}a.push(s)}return r?Ke(a):t}function Do(t,e,i){let r="";for(const a of t)a.type==="text"?r+=a.text:a.type==="skill"&&(r+=i(a.id));return r}function ls(t,e,i){const r=e<0||e>t.length?t.length:e;return{nodes:t.slice(0,r).concat(i,t.slice(r)),caret:r+i.length}}function St(t,e,i){let r=0;for(const s of t)s.type==="attachment"&&i.get(s.id)===e&&(r+=1);return r<(e==="image"?rs:e==="audio"?is:as)}function Ke(t){const e=[];for(const i of t){const r=e[e.length-1];if(i.type==="text"&&(r==null?void 0:r.type)==="text"){e[e.length-1]={type:"text",id:r.id,text:r.text+i.text};continue}e.push(i)}return e}const rr=["image/png","image/jpeg","image/webp","image/gif"],Jt=["audio/wav","audio/mpeg","audio/mp4","audio/webm"],cs=["text/plain","text/markdown","text/csv","text/html","text/css","text/javascript","text/x-python","text/x-go","text/x-java-source","text/x-sh","text/x-yaml","text/yaml","text/xml","application/json","application/javascript","application/xml","application/x-yaml","application/toml"],ir=512*1024,ds=256*1024,us=8*1024*1024-64*1024,nt="skill:",$t="domain:";function ge(){const t=globalThis.crypto;return t&&typeof t.randomUUID=="function"?t.randomUUID():`n-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function ve(t,e){return`${t==="skill"?nt:$t}${encodeURIComponent(e)}`}function qe(t){const e=t.startsWith(nt)?nt:t.startsWith($t)?$t:"";if(!e)return null;try{return{type:e===nt?"skill":"domain",value:decodeURIComponent(t.slice(e.length))}}catch{return null}}function ar(t){let e="";for(const i of t)i.type==="text"&&(e+=i.text);return e}function gn(t,e){return e.some(i=>i.status==="uploading"||i.status==="error")?!1:ar(t).trim()?!0:e.length>0}function Ct(t){return new Map(t.map(e=>[e.id,e.kind]))}function Pe(t){var r;let e=t;(e.length===0||((r=e[0])==null?void 0:r.type)!=="text")&&(e=[{type:"text",id:ge(),text:""},...e]);const i=e[e.length-1];return(!i||i.type!=="text")&&(e=[...e,{type:"text",id:ge(),text:""}]),e}function ps(t){if(t.length===0)return 0;const e=t[t.length-1];return(e==null?void 0:e.type)==="text"&&e.text===""&&t.length>1?t.length-1:t.length}function Dt(t,e){const i=e[e.length-1];if(i){const s=t.findIndex(c=>c.id===i.id),l=s>=0?t[s+1]:void 0;if((l==null?void 0:l.type)==="text")return{id:l.id,offset:0}}const r=[...t].reverse().find(s=>s.type==="text");if((r==null?void 0:r.type)==="text")return{id:r.id,offset:r.text.length};const a=t.find(s=>s.type==="text");return{id:(a==null?void 0:a.type)==="text"?a.id:ge(),offset:0}}function be(t,e,i){let r=Ke(t);if(i.length===0){const c=Pe(r);return{nodes:c,caret:Dt(c,[])}}const a=e?r.findIndex(c=>c.id===e.id&&c.type==="text"):-1;let s=ps(r);if(e&&a>=0){const c=r[a];if((c==null?void 0:c.type)==="text"){const d=Math.max(0,Math.min(e.offset,c.text.length));if(d>0&&d<c.text.length){const u=ge();r=[...r.slice(0,a),{type:"text",id:c.id,text:c.text.slice(0,d)},{type:"text",id:u,text:c.text.slice(d)},...r.slice(a+1)],s=a+1}else d===0?s=a:s=a+1}}const l=Pe(Ke(ls(r,s,i).nodes));return{nodes:l,caret:Dt(l,i)}}function It(t,e,i){if(!i){const d=Pe(Ke(t));return{nodes:d,caret:Dt(d,[])}}const r=e?t.findIndex(d=>d.id===e.id&&d.type==="text"):-1;if(!e||r<0){const d=Pe(Ke(t)),u=d.length-1,x=d[u];if((x==null?void 0:x.type)==="text"){const h=d.slice(),m={type:"text",id:x.id,text:x.text+i};return h[u]=m,{nodes:h,caret:{id:x.id,offset:m.text.length}}}return be(d,null,[{type:"text",id:ge(),text:i}])}const a=t[r];if((a==null?void 0:a.type)!=="text")return be(t,null,[{type:"text",id:ge(),text:i}]);const s=Math.max(0,Math.min(e.offset,a.text.length)),l=t.slice(),c={type:"text",id:a.id,text:a.text.slice(0,s)+i+a.text.slice(s)};return l[r]=c,{nodes:Pe(l),caret:{id:a.id,offset:s+i.length}}}function yn(t,e,i){const r=t.findIndex(d=>d.id===e.id&&d.type==="text"),a=r>=0?t[r]:void 0;if(!a||a.type!=="text")return be(t,null,i);const s=a.text.slice(0,e.start),l=a.text.slice(e.end),c=t.map((d,u)=>u===r?{type:"text",id:a.id,text:s+l}:d);return be(c,{id:a.id,offset:s.length},i)}function ms(t,e){if(!e)return null;const i=t.findIndex(u=>u.id===e.id&&u.type==="text"),r=i>=0?t[i]:void 0;if(!r||r.type!=="text")return null;const a=Math.max(0,Math.min(e.offset,r.text.length)),s=r.text.slice(0,a),l=/(?:^|\s)@([^\s@]*)$/.exec(s);if(!l)return null;const c=l[1]??"",d=s.length-c.length-1;return d===0&&i>0?null:{id:r.id,start:d,end:a,query:c}}function fs(t,e){const i=t.findIndex(d=>d.id===e&&d.type!=="text"),r=i>=0?t[i]:void 0;if(!r||r.type==="text")return{nodes:t,caret:null};const a=t[i-1],s=r.type==="attachment"?ss(t,e):os(t,e),l=Pe(s);if((a==null?void 0:a.type)==="text")return{nodes:l,caret:{id:a.id,offset:a.text.length}};const c=l.find(d=>d.type==="text");return{nodes:l,caret:(c==null?void 0:c.type)==="text"?{id:c.id,offset:0}:null}}function hs(t){const e=[];for(const i of t){if(i.type!=="skill")continue;const r=qe(i.id);(r==null?void 0:r.type)==="domain"&&e.push(r.value)}return e}function zo(t,e){const i=hs(t);if(i.length===e.length&&i.every((s,l)=>s===e[l]))return t;const r=t.filter(s=>{var l;return s.type!=="skill"?!0:((l=qe(s.id))==null?void 0:l.type)!=="domain"}),a=e.map(s=>({type:"skill",id:ve("domain",s)}));return be(r,null,a).nodes}function Vo(t){const e=t.filter(r=>r.type==="skill"),i=[{type:"text",id:ge(),text:""}];return be(i,null,e).nodes}function bn(t,e,i){const r=ve(e,i);return t.some(a=>a.type==="skill"&&a.id===r)}function st(t){return rr.includes(t)}function ot(t){return Jt.includes(t)}function lt(t){return cs.includes(t)}const xs={".wav":"audio/wav",".mp3":"audio/mpeg",".mp4":"audio/mp4",".m4a":"audio/mp4",".webm":"audio/webm"},gs={".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".gif":"image/gif"},Je={".txt":"text/plain",".log":"text/plain",".md":"text/markdown",".markdown":"text/markdown",".csv":"text/csv",".html":"text/html",".htm":"text/html",".css":"text/css",".js":"text/javascript",".mjs":"text/javascript",".cjs":"text/javascript",".ts":"text/plain",".tsx":"text/plain",".jsx":"text/javascript",".json":"application/json",".yaml":"text/yaml",".yml":"text/yaml",".ini":"text/plain",".toml":"application/toml",".xml":"application/xml",".py":"text/x-python",".go":"text/x-go",".java":"text/x-java-source",".sh":"text/x-sh",".bash":"text/x-sh"},ys=Object.keys(Je).join(",");function Yt(t){var s;let e=((s=(t.type??"").split(";",1)[0])==null?void 0:s.trim().toLowerCase())??"";if((e==="video/webm"||e==="audio/webm")&&(e="audio/webm"),(e==="video/mp4"||e==="audio/mp4")&&(e="audio/mp4"),e==="audio/wave"&&(e="audio/wav"),st(e)||ot(e)||lt(e)||e.startsWith("image/")||e.startsWith("audio/"))return e;const i=(t.name??"").toLowerCase(),r=i.lastIndexOf(".");if(r<0)return e;const a=i.slice(r);return xs[a]??gs[a]??Je[a]??e}function sr(t){return st(t)||t.startsWith("image/")?"image":ot(t)||t.startsWith("audio/")?"audio":lt(t)||Object.values(Je).includes(t)?"file":null}function or(t,e,i,r){const a=Yt(t);return st(a)||a.startsWith("image/")?r.image_in?st(a)?t.size>us?"image-size":St(e,"image",i)?null:"image-count":"image-type":"image-disabled":ot(a)||a.startsWith("audio/")?r.audio_in?ot(a)?t.size>ir?"audio-size":St(e,"audio",i)?null:"audio-count":"audio-type":"audio-disabled":lt(a)||Object.values(Je).includes(a)?!lt(a)&&!Object.values(Je).includes(a)?"file-type":t.size>ds?"file-size":St(e,"file",i)?null:"file-count":"unsupported"}function wn(t,e,i,r){let a=e;const s=new Map(i),l=[],c=[];return t.forEach((d,u)=>{const x=or(d,a,s,r);if(x){c.includes(x)||c.push(x);return}const h=Yt(d),m=sr(h)??"file",w=`pending-${u}`;a=[...a,{type:"attachment",id:w}],s.set(w,m),l.push(d)}),{accepted:l,reasons:c}}function bs(t,e){const i=e.trim().toLowerCase();return i?t.filter(r=>r.label.toLowerCase().includes(i)):[...t]}function ws(t,e,i){const r=[],a=[],s=[];for(const l of t){if(l.type==="text"){l.text&&r.push({type:"text",text:l.text});continue}if(l.type==="attachment"){const u=e.find(x=>x.id===l.id);if(!(u!=null&&u.fileId))continue;r.push({type:u.kind,file_id:u.fileId,mime:u.mime,name:u.name});continue}const c=qe(l.id);if(!c)continue;const d=i(l.id);r.push({type:"skill",skill_type:c.type,id:c.value,name:d}),c.type==="skill"?a.push(c.value):s.push(c.value)}return{parts:r,skillIds:a,domains:s}}async function js(){const t=await navigator.mediaDevices.getDisplayMedia({video:!0}),e=document.createElement("video");e.srcObject=t,await e.play();const i=document.createElement("canvas");return i.width=e.videoWidth,i.height=e.videoHeight,i.getContext("2d").drawImage(e,0,0),t.getTracks().forEach(r=>r.stop()),i}function vs(t,e){const i=document.createElement("canvas");return i.width=e.w,i.height=e.h,i.getContext("2d").drawImage(t,e.x,e.y,e.w,e.h,0,0,e.w,e.h),new Promise((r,a)=>{i.toBlob(s=>s?r(s):a(new Error("Failed to crop screenshot")),"image/png")})}function ks(t){return t.some(e=>e.type==="text"&&e.text.trim().length>0)}function ct(t=typeof window<"u"?window:{}){return t.isSecureContext?typeof t.SpeechRecognition=="function"||typeof t.webkitSpeechRecognition=="function":!1}function lr(t){var e;return((e=t.split(";",1)[0])==null?void 0:e.trim().toLowerCase())??""}function Ss(t){const e=[];return t.speechSupported&&t.transcript.trim()&&e.push("transcribe"),t.audioIn&&t.audioFile&&t.canAcceptAudio&&e.push("send-voice"),e}const Cs=6e4,Is=24e3,Ts=["audio/webm","audio/mp4","audio/wav","audio/mpeg"];function Rs(){if(!(typeof MediaRecorder>"u"||typeof MediaRecorder.isTypeSupported!="function"))return Ts.find(t=>MediaRecorder.isTypeSupported(t))}function Ns(t){return t.includes("mp4")?"mp4":t.includes("mpeg")||t.includes("mp3")?"mp3":t.includes("wav")?"wav":"webm"}function Ms(){if(typeof window>"u"||!ct(window))return null;const t=window,e=t.SpeechRecognition||t.webkitSpeechRecognition;return e?new e:null}function Ls(t,e){if(t.size<1||t.size>ir)return null;const i=lr(t.type||e);return Jt.includes(i)?new File([t],`voice.${Ns(i)}`,{type:i}):null}function Es({audioIn:t,lang:e,onAutoStop:i}){const[r,a]=p.useState(!1),s=p.useRef(!1),l=p.useRef(null),c=p.useRef(null),d=p.useRef([]),u=p.useRef("audio/webm"),x=p.useRef(null),h=p.useRef(""),m=p.useRef(null),w=p.useRef(null),g=p.useRef(!1),T=p.useRef(i);T.current=i;const E=p.useRef(t);E.current=t;const v=p.useRef(e);v.current=e;const b=typeof window<"u"&&ct(window),S=()=>{m.current&&(clearTimeout(m.current),m.current=null)},L=()=>{var N,$;(N=x.current)==null||N.abort(),x.current=null;const k=c.current;if(c.current=null,k&&k.state!=="inactive")try{k.stop()}catch{}($=l.current)==null||$.getTracks().forEach(z=>z.stop()),l.current=null},D=p.useCallback(k=>{S(),s.current=!1,a(!1);const N=w.current;return w.current=null,N==null||N(k),k},[]),Z=p.useCallback(async()=>{var z,ee;const k=h.current.trim(),N=c.current;let $=null;N&&N.state!=="inactive"&&($=await new Promise(P=>{N.onstop=()=>{const U=new Blob(d.current,{type:u.current});d.current=[],P(Ls(U,u.current))};try{N.stop()}catch{P(null)}}));try{(z=x.current)==null||z.stop()}catch{}return x.current=null,(ee=l.current)==null||ee.getTracks().forEach(P=>P.stop()),l.current=null,c.current=null,!k&&!$?{transcript:"",audioFile:null,error:"empty"}:{transcript:k,audioFile:$}},[]),C=p.useRef(!1),R=p.useCallback(async()=>{if(!s.current||C.current)return{transcript:"",audioFile:null,error:"empty"};C.current=!0,g.current=!1;try{const k=await Z();return D(k)}finally{C.current=!1}},[Z,D]),X=p.useCallback(()=>{g.current=!0,S(),w.current=null,L(),d.current=[],h.current="",s.current=!1,a(!1)},[]),I=p.useCallback(async()=>{var z,ee;if(s.current)return;g.current=!1,h.current="",d.current=[];const k=E.current,N=ct(window);if(!k&&!N)return;let $=null;if(k){try{$=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{const U={transcript:"",audioFile:null,error:"permission"};(z=T.current)==null||z.call(T,U);return}if(g.current){$.getTracks().forEach(U=>U.stop());return}l.current=$;const P=Rs()??"audio/webm";u.current=P;try{const U={audioBitsPerSecond:Is};MediaRecorder.isTypeSupported(P)&&(U.mimeType=P);const F=new MediaRecorder($,U);u.current=lr(F.mimeType||P),F.ondataavailable=ie=>{ie.data.size>0&&d.current.push(ie.data)},F.start(250),c.current=F}catch{$.getTracks().forEach(F=>F.stop()),l.current=null;const U={transcript:"",audioFile:null,error:"record"};(ee=T.current)==null||ee.call(T,U);return}}if(N){const P=Ms();if(P){P.continuous=!0,P.interimResults=!0,P.lang=v.current||"en-US",P.onresult=U=>{var ie,te;let F="";for(let oe=0;oe<U.results.length;oe+=1)F+=((te=(ie=U.results[oe])==null?void 0:ie[0])==null?void 0:te.transcript)??"";h.current=F.trim()},P.onerror=()=>{};try{P.start(),x.current=P}catch{x.current=null}}}s.current=!0,a(!0),S(),m.current=setTimeout(()=>{(async()=>{var P;if(!(!s.current||C.current)){C.current=!0;try{const U=await Z(),F=D(U);(P=T.current)==null||P.call(T,F)}finally{C.current=!1}}})()},Cs)},[Z,D]);return p.useEffect(()=>()=>{S(),L()},[]),{supportedSpeech:b,recording:r,start:I,stop:R,cancel:X}}const Xt="​",Fs=de(({token:t,css:e})=>({shell:e`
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
  `}));function As(t){const e=Array.from(t.files);if(e.length>0)return e;const i=[];for(const r of Array.from(t.items)){if(r.kind!=="file")continue;const a=r.getAsFile();a&&i.push(a)}return i}function Ps(t){const e=[],i=[];for(const r of t)r.type.startsWith("image/")?e.push(r):i.push(r);return[...e,...i]}function dt(t){return t.split(Xt).join("")}function Gt(t){return dt(t.textContent??"")}function $s(t,e){t.textContent=e.length===0?Xt:e}function Te(t){var c;const e=window.getSelection();if(!e||e.rangeCount===0)return null;const i=e.getRangeAt(0);if(!t.contains(i.startContainer))return null;if(i.startContainer===t){const d=t.childNodes[i.startOffset],u=t.childNodes[i.startOffset-1],x=((c=d==null?void 0:d.dataset)==null?void 0:c.nodeType)==="text"?d:u;return!x||x.nodeType!==Node.ELEMENT_NODE||!x.dataset.nodeId||x.dataset.nodeType!=="text"?null:{id:x.dataset.nodeId,offset:x===u?Gt(x).length:0}}const r=i.startContainer.nodeType===Node.ELEMENT_NODE?i.startContainer:i.startContainer.parentElement,a=r==null?void 0:r.closest("[data-node-id]");if(!a||!t.contains(a))return null;const s=a.getAttribute("data-node-id");if(!s)return null;if(a.getAttribute("data-node-type")!=="text"){const d=a.nextElementSibling,u=d==null?void 0:d.getAttribute("data-node-id");return(d==null?void 0:d.getAttribute("data-node-type"))==="text"&&u?{id:u,offset:0}:null}const l=i.cloneRange();return l.selectNodeContents(a),l.setEnd(i.startContainer,i.startOffset),{id:s,offset:dt(l.toString()).length}}function jn(t,e){const i=t.querySelector(`[data-node-id="${CSS.escape(e.id)}"]`);if(!i)return;const r=window.getSelection();if(!r)return;const a=document.createRange();if(i.getAttribute("data-node-type")==="text"){const s=i.firstChild;if(!s)return;const l=s.textContent??"";let c=0,d=0;for(;d<l.length&&c<e.offset;d+=1)l[d]!==Xt&&(c+=1);a.setStart(s,d),a.collapse(!0)}else a.setStartAfter(i),a.collapse(!0);r.removeAllRanges(),r.addRange(a)}function Ds(t,e){if(t.childNodes.length!==e.length)return!1;for(let i=0;i<e.length;i+=1){const r=t.childNodes[i];if((r==null?void 0:r.nodeType)!==Node.ELEMENT_NODE)return!1;const a=r,s=e[i];if(!s||a.dataset.nodeId!==s.id||a.dataset.nodeType!==s.type||s.type==="text"&&Gt(a)!==s.text)return!1}return!0}function zs(t,e){var s;const i=[];let r="";const a=()=>{r&&(i.push({type:"text",id:ge(),text:r}),r="")};for(const l of Array.from(t.childNodes)){if(l.nodeType===Node.TEXT_NODE){r+=dt(l.textContent??"");continue}if(l.nodeType!==Node.ELEMENT_NODE)continue;const c=l,d=c.dataset.nodeType,u=c.dataset.nodeId;if((d==="attachment"||d==="skill")&&u){a();const x=e.find(h=>h.id===u&&h.type===d);x&&i.push(x);continue}if(d==="text"&&u){a(),i.push({type:"text",id:u,text:Gt(c)});continue}r+=dt(c.innerText??"")}return a(),i.length===0?[{type:"text",id:((s=e.find(l=>l.type==="text"))==null?void 0:s.id)??ge(),text:""}]:i}function vn(t){return t.map(e=>`${e.type}:${e.id}`).join("|")}function kn(t,e,i){return JSON.stringify({nodes:t.nodes,attachments:t.attachments.map(r=>({id:r.id,name:r.name,status:r.status,error:r.error??"",kind:r.kind,preview:r.previewUrl??""})),names:e,labelMark:i})}function Vs(t,e){if(typeof t=="string"&&t)return t;if(t instanceof Error&&t.message)return t.message;if(t&&typeof t=="object"){const i=t;if(typeof i.err=="string"&&i.err)return i.err;if(typeof i.message=="string"&&i.message)return i.message}return e}function _s(t){return t instanceof DOMException&&(t.name==="NotAllowedError"||t.name==="AbortError"||t.name==="NotFoundError")}function Bs(t,e){switch(t){case"image-type":return e("chat.imageTypeRejected",{defaultValue:"Only PNG, JPEG, WebP, and GIF images can be added."});case"audio-type":return e("chat.audioTypeRejected",{defaultValue:"Only WAV, MP3, MP4, and WebM audio can be added."});case"audio-size":return e("chat.audioSizeRejected",{defaultValue:"Audio files must be 512KB or smaller."});case"image-size":return e("chat.imageSizeRejected",{defaultValue:"Images must be 8MB or smaller. Choose a smaller image."});case"image-count":return e("chat.imageCountRejected",{defaultValue:"A message can include at most 4 images."});case"audio-count":return e("chat.audioCountRejected",{defaultValue:"A message can include at most 1 audio file."});case"file-type":return e("chat.textFileTypeRejected",{defaultValue:"Only text and code files such as TXT, Markdown, JSON, YAML, CSV, and source files can be added."});case"file-size":return e("chat.textFileSizeRejected",{defaultValue:"Text files must be 256KB or smaller."});case"file-count":return e("chat.textFileCountRejected",{defaultValue:"A message can include at most 4 text files."});case"image-disabled":return e("chat.imageDisabled",{defaultValue:"This model does not accept images."});case"audio-disabled":return e("chat.audioDisabled",{defaultValue:"This model does not accept audio."});default:return e("chat.fileTypeRejected",{defaultValue:"This file type is not supported. Use a PNG, JPEG, WebP, or GIF image, a WAV, MP3, MP4, or WebM audio file, or a text/code file."})}}const _o=({capabilities:t,skills:e,domains:i,value:r,onChange:a,onSend:s,loading:l,onCancel:c,className:d})=>{const{t:u,i18n:x}=K("ai"),{styles:h}=Fs(),m=p.useRef(null),w=p.useRef(null),g=p.useRef(null),T=p.useRef(null),E=p.useRef(null),v=p.useRef(null),b=p.useRef(r),S=p.useRef(""),L=p.useRef(null),D=p.useRef(null),Z=p.useRef(0),C=p.useRef(null),R=p.useRef(null),X=p.useRef(null),I=p.useRef(!1),k=p.useRef(!0),N=p.useRef(!1);b.current=r;const[$,z]=p.useState(null),[ee,P]=p.useState(!1),[U,F]=p.useState(null),[ie,te]=p.useState(null),[oe,_]=p.useState(null),[Y,fe]=p.useState(!1),[Le,Ee]=p.useState(!1),[we,ce]=p.useState(null),[Q,pe]=p.useState(null),je=o=>{var y;const f=qe(o);return f?f.type==="domain"?f.value:((y=e.find(j=>j.id===f.value))==null?void 0:y.name)??f.value:o},Se=p.useRef(je);Se.current=je;const M=p.useMemo(()=>({remove:u("chat.removeAttachment",{defaultValue:"Remove"}),play:u("chat.playAudio",{defaultValue:"Play"}),pause:u("chat.pauseAudio",{defaultValue:"Pause"}),retry:u("chat.retryAttachment",{defaultValue:"Retry"}),uploadFailed:u("chat.attachmentUploadFailed",{defaultValue:"Failed to upload the attachment."}),missingFile:u("chat.attachmentMissing",{defaultValue:"The attachment file is missing."}),screenshotFailed:u("chat.screenshotFailed",{defaultValue:"Could not capture the screen."}),cropFailed:u("chat.screenshotCropFailed",{defaultValue:"Could not crop the screenshot."}),holdToTalk:u("chat.holdToTalk",{defaultValue:"Hold to talk"}),voiceTranscribe:u("chat.voiceTranscribe",{defaultValue:"Transcribe"}),voiceSend:u("chat.voiceSend",{defaultValue:"Send voice"}),voiceCancel:u("chat.voiceCancel",{defaultValue:"Cancel"}),voicePermissionDenied:u("chat.voicePermissionDenied",{defaultValue:"Microphone permission denied."}),voiceRecordFailed:u("chat.voiceRecordFailed",{defaultValue:"Could not record audio."}),voiceEmpty:u("chat.voiceEmpty",{defaultValue:"No speech detected."}),voiceAudioBlocked:u("chat.voiceAudioBlocked",{defaultValue:"Cannot add another audio clip to this message."})}),[u]),Zt=u("chat.inputPlaceholder"),pr=!r.nodes.some(o=>o.type!=="text")&&!ar(r.nodes).trim(),mr=gn(r.nodes,r.attachments)&&!Y,yt=ct(),fr=!ks(r.nodes)&&(t.audio_in||yt)&&!l&&!Y,Qt=`${M.remove}|${M.play}|${M.pause}|${M.retry}`,bt=kn(r,r.nodes.filter(o=>o.type==="skill").map(o=>je(o.id)),Qt),hr=p.useMemo(()=>{const o=[];if(t.image_in){const j=u("chat.uploadImage",{defaultValue:"Upload image"});o.push({key:"upload-image",label:j,display:j,run:"image"})}if(t.audio_in){const j=u("chat.uploadAudio",{defaultValue:"Upload audio"});o.push({key:"upload-audio",label:j,display:j,run:"audio"})}if(t.image_in){const j=u("chat.screenshot",{defaultValue:"Screenshot"});o.push({key:"screenshot",label:j,display:j,run:"screenshot"})}{const j=u("chat.uploadTextFile",{defaultValue:"Insert text file"});o.push({key:"upload-file",label:j,display:j,run:"file"})}const f=u("chat.skill",{defaultValue:"Skill"}),y=u("chat.skillDomain",{defaultValue:"Skill domain"});for(const j of e)o.push({key:ve("skill",j.id),label:j.name,display:n.jsxs(n.Fragment,{children:[n.jsx(xe,{children:f}),j.name]}),run:"skill",skillType:"skill",skillValue:j.id});for(const j of i)o.push({key:ve("domain",j),label:j,display:n.jsxs(n.Fragment,{children:[n.jsx(xe,{children:y}),j]}),run:"skill",skillType:"domain",skillValue:j});return o},[t.audio_in,t.image_in,i,e,u]),Fe=$?bs(hr,$.mention.query):[],en=$&&Fe.length>0?Math.min($.active,Fe.length-1):0;p.useEffect(()=>(k.current=!0,()=>{var o;k.current=!1,(o=C.current)==null||o.pause()}),[]),p.useEffect(()=>{R.current=ie},[ie]),p.useEffect(()=>{if(!oe)return;const o=f=>{f.key==="Escape"&&_(null)};return window.addEventListener("keydown",o),()=>window.removeEventListener("keydown",o)},[oe]),p.useLayoutEffect(()=>{const o=m.current;if(!o)return;if(S.current===bt&&o.childNodes.length>0){L.current&&(jn(o,L.current),L.current=null);return}const f=o===document.activeElement||o.contains(document.activeElement),y=L.current??(f?Te(o):null);L.current=null,Us(o,b.current,Se.current,h,M),S.current=bt,y&&jn(o,y)},[M,bt,h]),p.useEffect(()=>{const o=m.current;o&&(o.contentEditable=Y?"false":"true")},[Y]),p.useEffect(()=>{if(!$)return;const o=f=>{var y;(y=w.current)!=null&&y.contains(f.target)||z(null)};return document.addEventListener("mousedown",o),()=>document.removeEventListener("mousedown",o)},[$]);const Ce=(o,f)=>{L.current=f,S.current="",a(o)},tn=o=>{const f=m.current,y=ms(o,f?Te(f):null);z(j=>y?j&&j.mention.id===y.id&&j.mention.start===y.start&&j.mention.end===y.end&&j.mention.query===y.query?j:{mention:y,active:0}:null)},xr=o=>{var f;o&&R.current!==o||((f=C.current)==null||f.pause(),R.current=null,te(null))},gr=o=>{const f=b.current.attachments.find(y=>y.id===o);!f||f.kind!=="audio"||(X.current&&(clearTimeout(X.current),X.current=null),C.current&&R.current===o&&(C.current.pause(),C.current.currentTime=0),R.current=null,te(null))},yr=o=>{const f=b.current.attachments.find(y=>y.id===o);!f||f.kind!=="image"||!f.previewUrl||_({src:f.previewUrl,name:f.name})},nn=o=>{o!=null&&o.previewUrl&&(URL.revokeObjectURL(o.previewUrl),xr(o.id))},Ze=o=>{if(I.current)return;const f=b.current,y=f.attachments.find(B=>B.id===o);nn(y);const j=fs(f.nodes,o);j.nodes!==f.nodes&&(Ce({nodes:j.nodes,attachments:f.attachments.filter(B=>B.id!==o)},j.caret),z(null))},br=o=>{var j;const f=b.current.attachments.find(B=>B.id===o);if(!(f!=null&&f.previewUrl)||f.kind!=="audio")return;if(R.current===o&&C.current){C.current.pause(),R.current=null,te(null);return}(j=C.current)==null||j.pause();const y=new Audio(f.previewUrl);C.current=y,R.current=o,te(o),y.onended=()=>{R.current===o&&(R.current=null,te(null))},y.play().catch(()=>{R.current===o&&(R.current=null,te(null))})},wr=o=>{const f=b.current;a({...f,attachments:f.attachments.map(y=>y.id===o?{...y,status:"ready",error:void 0}:y)})},rn=o=>{F(o.length===0?null:o.map(f=>Bs(f,u)).join(" "))},Ae=(o,f,y="")=>{const j=b.current,B=f?null:m.current?Te(m.current):null,H=wn(o,j.nodes,Ct(j.attachments),t);rn(H.reasons);let W=j.nodes,q=B;if(y){const ne=It(W,B,y);W=ne.nodes,q=ne.caret}if(H.accepted.length===0){if(!y)return;Ce({...j,nodes:W},q),z(null);return}const re=H.accepted.map(ne=>{const Qe=Yt(ne),et=sr(Qe)??"file";return{id:ge(),kind:et,name:ne.name||(et==="image"?"image":et==="audio"?"audio":"file"),mime:Qe,file:ne.type===Qe?ne:new File([ne],ne.name,{type:Qe}),previewUrl:et==="file"?void 0:URL.createObjectURL(ne),status:"ready"}}),G=re.map(ne=>({type:"attachment",id:ne.id})),he=f&&!y?yn(W,f,G):be(W,q,G);Ce({nodes:he.nodes,attachments:[...j.attachments,...re]},he.caret),z(null)},jr=(o,f)=>{const y=b.current,j=ve(o,f);if(bn(y.nodes,o,f)){Ze(j);return}const B=be(y.nodes,null,[{type:"skill",id:j}]);Ce({...y,nodes:B.nodes},B.caret)},vr=(o,f,y)=>{if(bn(b.current.nodes,f,y)){z(null);return}const j=yn(b.current.nodes,o,[{type:"skill",id:ve(f,y)}]);Ce({...b.current,nodes:j.nodes},j.caret),z(null)},kr=(o,f)=>{D.current=f;const y=o==="image"?g.current:o==="audio"?T.current:E.current;y&&(y.value="",y.click(),z(null))},Sr=async o=>{z(null);try{const f=await js();if(!k.current||f.width<1||f.height<1)return;D.current=o,ce({canvas:f,rect:{x:0,y:0,w:f.width,h:f.height}})}catch(f){D.current=null,!_s(f)&&k.current&&F(M.screenshotFailed)}},Cr=async()=>{const o=we;if(!o||o.rect.w<1||o.rect.h<1)return;const f=D.current;D.current=null;try{const y=await vs(o.canvas,o.rect);if(!k.current)return;ce(null);const j=new File([y],"screenshot.png",{type:"image/png"});Ae([j],f)}catch{if(!k.current)return;ce(null),F(M.cropFailed)}},Ir=()=>{D.current=null,ce(null)},an=p.useCallback(o=>{if(!k.current||N.current)return;if(o.error==="permission"){N.current=!0,F(M.voicePermissionDenied),pe(null);return}if(o.error==="record"){N.current=!0,F(M.voiceRecordFailed),pe(null);return}const f=b.current,y=!!o.audioFile&&!or(o.audioFile,f.nodes,Ct(f.attachments),t),j=Ss({speechSupported:yt,audioIn:t.audio_in,transcript:o.transcript,audioFile:o.audioFile,canAcceptAudio:y});if(j.length===0){N.current=!0,o.audioFile&&t.audio_in&&!y?F(M.voiceAudioBlocked):F(M.voiceEmpty),pe(null);return}N.current=!0,F(null),pe({actions:j,transcript:o.transcript,audioFile:o.audioFile})},[t,M.voiceAudioBlocked,M.voiceEmpty,M.voicePermissionDenied,M.voiceRecordFailed,yt]),_e=Es({audioIn:t.audio_in,lang:x.language||"en-US",onAutoStop:an}),wt=async o=>{if(l||I.current)return;const f=o??b.current;if(!gn(f.nodes,f.attachments))return;z(null),pe(null);const y=f.attachments.filter(H=>!H.fileId);let j=f;const B=(H,W)=>{j={...j,attachments:j.attachments.map(q=>q.id===H?{...q,...W}:q)},k.current&&a(j)};for(const H of y)if(!H.file){B(H.id,{status:"error",error:M.missingFile});return}if(y.length>0){I.current=!0,fe(!0);for(const H of y)B(H.id,{status:"uploading",error:void 0});for(const H of y)try{const W=await J.ai.uploadChatAttachment({},H.file);if(!(W!=null&&W.id))throw new Error(M.uploadFailed);B(H.id,{fileId:W.id,status:"ready",error:void 0})}catch(W){B(H.id,{status:"error",error:Vs(W,M.uploadFailed)}),I.current=!1,k.current&&fe(!1);return}I.current=!1,k.current&&fe(!1)}k.current&&(b.current=j,s(ws(j.nodes,j.attachments,Se.current)))},Ie=()=>{N.current=!1,pe(null),_e.cancel()},Tr=()=>{if(!(Q!=null&&Q.transcript.trim())){Ie();return}const o=m.current,f=It(b.current.nodes,o?Te(o):null,Q.transcript.trim());Ce({...b.current,nodes:f.nodes},f.caret),Ie()},Rr=async()=>{const o=Q==null?void 0:Q.audioFile;if(!o){Ie();return}const f=b.current,y=wn([o],f.nodes,Ct(f.attachments),t);if(y.accepted.length===0){rn(y.reasons),Ie();return}const j=y.accepted[0],B={id:ge(),kind:"audio",name:j.name||"voice",mime:j.type,file:j,previewUrl:URL.createObjectURL(j),status:"ready"},H=be(f.nodes,null,[{type:"attachment",id:B.id}]),W={nodes:H.nodes,attachments:[...f.attachments,B]};b.current=W,L.current=H.caret,a(W),N.current=!1,pe(null),await wt(W)},Nr=o=>{o.button!==0||l||Y||_e.recording||(o.preventDefault(),N.current=!1,pe(null),o.currentTarget.setPointerCapture(o.pointerId),_e.start())},sn=o=>{o.button===0&&(o.currentTarget.hasPointerCapture(o.pointerId)&&o.currentTarget.releasePointerCapture(o.pointerId),!N.current&&(async()=>{const f=await _e.stop();N.current||an(f)})())},Mr=()=>{const o=m.current;if(!o||I.current)return;const f=b.current,y=zs(o,f.nodes),j=q=>q.filter(re=>re.type==="skill").map(re=>Se.current(re.id));if(vn(f.nodes)===vn(y)&&Ds(o,y)){const q={nodes:y,attachments:f.attachments};S.current=kn(q,j(y),Qt),a(q),tn(y);return}const B=be(y,null,[]).nodes;f.attachments.filter(q=>!B.some(re=>re.type==="attachment"&&re.id===q.id)).forEach(nn);const W={nodes:B,attachments:f.attachments.filter(q=>B.some(re=>re.type==="attachment"&&re.id===q.id))};S.current="",L.current=Te(o),a(W),tn(W.nodes)},Lr=o=>{var re;if(!(((re=m.current)==null?void 0:re.contains(o.target))===!0))return;if(o.key==="Escape"&&Q){o.preventDefault(),Ie();return}if(o.key==="Escape"&&$){o.preventDefault(),z(null);return}if($&&(o.key==="ArrowDown"||o.key==="ArrowUp")){o.preventDefault();const G=Fe.length;if(G===0)return;const he=o.key==="ArrowDown"?1:-1;z(ne=>ne&&{...ne,active:(ne.active+he+G)%G});return}if(o.key==="Enter"&&!o.shiftKey){if(o.preventDefault(),$){const G=Fe[en];G&&on(G);return}wt();return}if(o.key==="Enter"&&o.shiftKey){o.preventDefault();const G=m.current,he=It(b.current.nodes,G?Te(G):null,`
`);Ce({...b.current,nodes:he.nodes},he.caret);return}const y=window.getSelection();if(y&&!y.isCollapsed)return;const j=m.current;if(!j)return;const B=Te(j);if(!B)return;const H=b.current.nodes,W=H.findIndex(G=>G.id===B.id),q=H[W];if(o.key==="Backspace"&&(q==null?void 0:q.type)==="text"&&B.offset===0){const G=H[W-1];G&&G.type!=="text"&&(o.preventDefault(),Ze(G.id))}if(o.key==="Delete"&&(q==null?void 0:q.type)==="text"&&B.offset===q.text.length){const G=H[W+1];G&&G.type!=="text"&&(o.preventDefault(),Ze(G.id))}},on=o=>{const f=($==null?void 0:$.mention)??null;if(o.run==="image"||o.run==="audio"||o.run==="file"){kr(o.run,f);return}if(o.run==="screenshot"){Sr(f);return}o.skillType&&o.skillValue&&f&&vr(f,o.skillType,o.skillValue)},Er=o=>{const f=o.clipboardData.getData("text/plain").replace(/\r\n/g,`
`).replace(/\r/g,`
`),y=Ps(As(o.clipboardData));!f&&y.length===0||(o.preventDefault(),Ae(y,null,f))},Fr=o=>{var H,W,q,re,G;const f=(W=(H=o.target).closest)==null?void 0:W.call(H,"[data-action]");if(f){const he=(q=f.closest("[data-node-id]"))==null?void 0:q.getAttribute("data-node-id");if(!he)return;const ne=f.dataset.action;ne==="remove"?Ze(he):ne==="retry"&&wr(he);return}const y=(G=(re=o.target).closest)==null?void 0:G.call(re,'[data-node-type="attachment"]');if(!y)return;const j=y.getAttribute("data-node-id"),B=y.getAttribute("data-kind");!j||B!=="audio"||(X.current&&clearTimeout(X.current),X.current=setTimeout(()=>{X.current=null,br(j)},220))},Ar=o=>{var B,H,W,q;const f=(H=(B=o.target).closest)==null?void 0:H.call(B,'[data-node-type="attachment"]');if(!f||(q=(W=o.target).closest)!=null&&q.call(W,"[data-action]"))return;const y=f.getAttribute("data-node-id"),j=f.getAttribute("data-kind");if(!(!y||!j)){if(o.preventDefault(),j==="audio"){gr(y);return}j==="image"&&yr(y)}},ln=r.nodes.filter(o=>o.type==="skill").length,Pr=[...e.map(o=>({key:ve("skill",o.id),label:n.jsxs(n.Fragment,{children:[n.jsx(xe,{children:u("chat.skill",{defaultValue:"Skill"})}),o.name]})})),...i.map(o=>({key:ve("domain",o),label:n.jsxs(n.Fragment,{children:[n.jsx(xe,{children:u("chat.skillDomain",{defaultValue:"Skill domain"})}),o]})}))];return n.jsxs("div",{className:[h.shell,ee?h.drag:"",d??""].filter(Boolean).join(" "),"data-testid":"chat-composer",onDragEnter:o=>{Array.from(o.dataTransfer.types).includes("Files")&&(o.preventDefault(),Z.current+=1,P(!0))},onDragOver:o=>{Array.from(o.dataTransfer.types).includes("Files")&&(o.preventDefault(),o.dataTransfer.dropEffect="copy")},onDragLeave:()=>{Z.current=Math.max(0,Z.current-1),Z.current===0&&P(!1)},onDrop:o=>{o.preventDefault(),Z.current=0,P(!1);const f=Array.from(o.dataTransfer.files);f.length!==0&&Ae(f,null)},onPaste:Er,onKeyDown:Lr,children:[U?n.jsx(Oe,{type:"warning",showIcon:!0,closable:!0,message:U,onClose:()=>F(null)}):null,n.jsxs("div",{className:h.editorWrap,children:[pr?n.jsx("div",{className:h.placeholder,children:Zt}):null,n.jsx("div",{ref:m,className:h.editor,role:"textbox","aria-multiline":"true","aria-label":Zt,contentEditable:!Y,suppressContentEditableWarning:!0,onInput:Mr,onMouseDown:o=>{var f,y;(y=(f=o.target).closest)!=null&&y.call(f,"[data-action]")&&o.preventDefault()},onClick:Fr,onDoubleClick:Ar}),$?n.jsx("div",{ref:w,className:h.menu,role:"listbox",children:Fe.length===0?n.jsx("div",{className:h.empty,children:u("chat.mentionEmpty",{defaultValue:"No matches"})}):Fe.map((o,f)=>n.jsx("button",{type:"button",role:"option","data-active":f===en,className:h.menuItem,onMouseDown:y=>y.preventDefault(),onMouseEnter:()=>z(y=>y&&{...y,active:f}),onClick:()=>on(o),children:o.display},o.key))}):null]}),n.jsxs(rt,{justify:"space-between",align:"center",gap:"small",children:[n.jsx(ut,{open:Le,onOpenChange:(o,f)=>{(f.source==="trigger"||o)&&Ee(o)},menu:{selectedKeys:r.nodes.filter(o=>o.type==="skill").map(o=>o.id),onClick:o=>{const f=qe(String(o.key));f&&jr(f.type,f.value)},items:Pr},children:n.jsxs(V,{type:"text",icon:n.jsx(Ii,{}),children:[u("chat.skill",{defaultValue:"Skills"})," ","(",ln>0?u("chat.skillsSelected",{defaultValue:"{{count}} selected",count:ln}):u("chat.skillsOptional",{defaultValue:"optional"}),")"]})}),n.jsxs(rt,{align:"center",gap:"small",children:[fr?n.jsx(In,{open:!!Q,onOpenChange:o=>{o||Ie()},trigger:[],placement:"topRight",content:Q?n.jsxs("div",{className:h.voicePanel,children:[Q.actions.includes("transcribe")?n.jsx(V,{type:"text",block:!0,onClick:Tr,children:M.voiceTranscribe}):null,Q.actions.includes("send-voice")?n.jsx(V,{type:"text",block:!0,onClick:()=>{Rr()},children:M.voiceSend}):null,n.jsx(V,{type:"text",block:!0,onClick:Ie,children:M.voiceCancel})]}):null,children:n.jsx(V,{ref:v,type:"text",shape:"circle","aria-label":M.holdToTalk,icon:n.jsx(Ti,{}),className:_e.recording?h.micRecording:void 0,disabled:Y,onPointerDown:Nr,onPointerUp:sn,onPointerCancel:sn,onContextMenu:o=>o.preventDefault()})}):null,l?n.jsx(V,{type:"primary",shape:"circle","aria-label":u("chat.stopGenerating",{defaultValue:"Stop"}),icon:n.jsx(Fn,{}),onClick:c}):n.jsx(V,{type:"primary",shape:"circle","aria-label":u("chat.sendMessage",{defaultValue:"Send"}),icon:n.jsx(Ri,{}),disabled:!mr,loading:Y,onClick:()=>{wt()}})]})]}),n.jsx("input",{ref:g,type:"file",accept:rr.join(","),multiple:!0,hidden:!0,onChange:o=>{const f=Array.from(o.target.files??[]);o.target.value="";const y=D.current;D.current=null,f.length!==0&&Ae(f,y)}}),n.jsx("input",{ref:T,type:"file",accept:[...Jt,"video/webm",".webm",".wav",".mp3",".mp4",".m4a"].join(","),hidden:!0,onChange:o=>{const f=Array.from(o.target.files??[]);o.target.value="";const y=D.current;D.current=null,f.length!==0&&Ae(f,y)}}),n.jsx("input",{ref:E,type:"file",accept:ys,multiple:!0,hidden:!0,onChange:o=>{const f=Array.from(o.target.files??[]);o.target.value="";const y=D.current;D.current=null,f.length!==0&&Ae(f,y)}}),oe?n.jsx("div",{className:h.previewMask,role:"dialog","aria-modal":"true","aria-label":oe.name,onClick:()=>_(null),onKeyDown:o=>{o.key==="Escape"&&_(null)},children:n.jsx("img",{className:h.previewImage,src:oe.src,alt:oe.name,onClick:o=>o.stopPropagation()})}):null,n.jsx(Ye,{open:we!==null,title:u("chat.screenshotCrop",{defaultValue:"Crop screenshot"}),okText:u("chat.screenshotInsert",{defaultValue:"Insert screenshot"}),cancelText:u("chat.screenshotCancel",{defaultValue:"Cancel"}),onOk:()=>{Cr()},onCancel:Ir,destroyOnHidden:!0,width:720,children:we?n.jsxs(n.Fragment,{children:[n.jsx("div",{className:h.hint,children:u("chat.screenshotCropHint",{defaultValue:"Drag to choose an area. Insert uses the whole image unless you drag."})}),n.jsx(Os,{canvas:we.canvas,rect:we.rect,className:h.frame,onChange:o=>ce(f=>f&&{...f,rect:o})})]}):null})]})};function Us(t,e,i,r,a){t.replaceChildren();for(const s of e.nodes){if(s.type==="text"){const c=document.createElement("span");c.className=r.text,c.dataset.nodeId=s.id,c.dataset.nodeType="text",$s(c,s.text),t.appendChild(c);continue}const l=document.createElement("span");if(l.className=r.chip,l.contentEditable="false",l.dataset.nodeId=s.id,l.dataset.nodeType=s.type,s.type==="skill")l.append(Sn(i(s.id),r.chipLabel)),l.append(Tt("remove","×",a.remove,r.chipButton));else{const c=e.attachments.find(d=>d.id===s.id);if(l.dataset.status=(c==null?void 0:c.status)??"ready",l.dataset.kind=(c==null?void 0:c.kind)??"",c!=null&&c.error&&(l.title=c.error),(c==null?void 0:c.kind)==="image"&&c.previewUrl){const d=document.createElement("img");d.className=r.inlineThumb,d.src=c.previewUrl,d.alt=c.name,d.draggable=!1,l.append(d)}l.append(Sn((c==null?void 0:c.name)??"",r.chipLabel)),(c==null?void 0:c.status)==="error"&&l.append(Tt("retry",a.retry,a.retry,r.chipButton)),l.append(Tt("remove","×",a.remove,r.chipButton))}t.appendChild(l)}}function Sn(t,e){const i=document.createElement("span");return i.className=e,i.textContent=t,i}function Tt(t,e,i,r){const a=document.createElement("button");return a.type="button",a.dataset.action=t,a.className=r,a.textContent=e,a.setAttribute("aria-label",i),a}const Os=({canvas:t,rect:e,className:i,onChange:r})=>{const a=p.useRef(null),s=p.useRef(null);p.useEffect(()=>{const c=a.current;if(c)return t.style.width="100%",t.style.height="auto",t.style.display="block",c.insertBefore(t,c.firstChild),()=>{t.remove()}},[t]);const l=c=>{const d=a.current;if(!d||t.width<1||t.height<1)return null;const u=d.getBoundingClientRect();if(u.width<1||u.height<1)return null;const x=Math.round((c.clientX-u.left)/u.width*t.width),h=Math.round((c.clientY-u.top)/u.height*t.height);return{x:Math.max(0,Math.min(t.width,x)),y:Math.max(0,Math.min(t.height,h))}};return n.jsx("div",{ref:a,className:i,onMouseDown:c=>{const d=l(c);d&&(s.current=d)},onMouseMove:c=>{const d=s.current;if(!d)return;const u=l(c);if(!u)return;const x=Math.abs(u.x-d.x),h=Math.abs(u.y-d.y);x<4&&h<4||r({x:Math.min(d.x,u.x),y:Math.min(d.y,u.y),w:x,h})},onMouseUp:()=>{s.current=null},onMouseLeave:()=>{s.current=null},children:n.jsx("div",{style:{position:"absolute",left:`${e.x/t.width*100}%`,top:`${e.y/t.height*100}%`,width:`${e.w/t.width*100}%`,height:`${e.h/t.height*100}%`,outline:"2px solid #1677ff",boxShadow:"0 0 0 9999px rgba(0, 0, 0, 0.45)",pointerEvents:"none",zIndex:1}})})},zt="ez-file:";function Hs(){const t={Authorization:`Bearer ${localStorage.getItem("token")||""}`},e=localStorage.getItem("orgID");return e&&(t["X-Scope-OrgID"]=e),t}async function cr(t){const e=await fetch(`/api/files/${encodeURIComponent(t)}`,{headers:Hs()});if(!e.ok)throw new Error("Failed to load file");return e.blob()}const dr=({fileId:t,alt:e,className:i})=>{const[r,a]=p.useState(null),[s,l]=p.useState(!1);return p.useEffect(()=>{let c=null,d=!1;return l(!1),a(null),(async()=>{try{const u=await cr(t);if(d)return;c=URL.createObjectURL(u),a(c)}catch{d||l(!0)}})(),()=>{d=!0,c&&URL.revokeObjectURL(c)}},[t]),s?n.jsx("span",{role:"img","aria-label":e||"Image unavailable",children:"Image unavailable"}):r?n.jsx("img",{src:r,alt:e,className:i,style:{maxWidth:"100%",borderRadius:8}}):n.jsx(ze,{size:"small"})},Bo=t=>{const{src:e,alt:i,className:r}=t;if(typeof e=="string"&&e.startsWith(zt)){const a=e.slice(zt.length);if(a)return n.jsx(dr,{fileId:a,alt:typeof i=="string"?i:void 0,className:r})}return typeof e=="string"?n.jsx("img",{src:e,alt:typeof i=="string"?i:void 0,className:r,style:{maxWidth:"100%"}}):null},Ws={ALLOWED_URI_REGEXP:new RegExp(`^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix|${zt.slice(0,-1)}):|[^a-z]|[a-z+.\\-]+(?:[^a-z+.\\-:]|$))`,"i")},ur=de(({token:t,css:e})=>({root:e`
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
  `}));function Cn(t){if(!Number.isFinite(t)||t<0)return"0:00";const e=Math.floor(t),i=Math.floor(e/60),r=e%60;return`${i}:${r.toString().padStart(2,"0")}`}const Ks=({part:t,playLabel:e,pauseLabel:i})=>{const{styles:r}=ur(),a=p.useRef(null),s=p.useRef(null),l=p.useRef(null),c=p.useRef(0),d=p.useRef(!1),[u,x]=p.useState(!1),[h,m]=p.useState(!1),[w,g]=p.useState(0),[T,E]=p.useState(0),v=p.useCallback(C=>{!Number.isFinite(C)||C<=0||Math.abs(c.current-C)<.01||(c.current=C,E(C))},[]),b=p.useCallback(C=>{if(Number.isFinite(C.duration)&&C.duration>0){v(C.duration);return}if(d.current)return;d.current=!0;const R=()=>{!Number.isFinite(C.duration)||C.duration===1/0||(C.removeEventListener("timeupdate",R),v(C.duration),C.currentTime=0,d.current=!1,g(0))};C.addEventListener("timeupdate",R);try{C.currentTime=1e101}catch{d.current=!1,C.removeEventListener("timeupdate",R)}},[v]),S=p.useCallback(async()=>{if(a.current&&s.current)return a.current;const C=await cr(t.file_id);s.current=URL.createObjectURL(C);const R=new Audio(s.current);return R.preload="metadata",R.ontimeupdate=()=>{d.current||g(R.currentTime),c.current<=0&&Number.isFinite(R.duration)&&R.duration>0&&v(R.duration)},R.onloadedmetadata=()=>b(R),R.ondurationchange=()=>{Number.isFinite(R.duration)&&R.duration>0&&v(R.duration)},R.onended=()=>{v(Math.max(R.duration||0,R.currentTime,c.current)),x(!1),g(0)},a.current=R,R},[v,t.file_id,b]);p.useEffect(()=>{let C=!1;return(async()=>{try{const R=await S();if(C)return;R.load()}catch{}})(),()=>{var R;C=!0,(R=a.current)==null||R.pause(),s.current&&(URL.revokeObjectURL(s.current),s.current=null),a.current=null}},[S]);const L=p.useCallback(async()=>{if(u&&a.current){a.current.pause(),x(!1);return}m(!0);try{await(await S()).play(),x(!0)}catch{x(!1)}finally{m(!1)}},[S,u]),D=p.useCallback(async C=>{const R=l.current;if(!R||T<=0)return;const X=R.getBoundingClientRect();if(X.width<=0)return;const k=Math.min(1,Math.max(0,(C.clientX-X.left)/X.width))*T;try{const N=await S();N.currentTime=k,g(k)}catch{}},[T,S]),Z=T>0?Math.min(100,w/T*100):0;return n.jsxs("div",{className:r.audioPlayer,children:[n.jsx("button",{type:"button",className:r.playButton,"aria-label":u?i:e,disabled:h,onClick:()=>void L(),children:u?n.jsx(Fn,{}):n.jsx(Ni,{})}),n.jsxs("div",{className:r.audioBody,children:[n.jsx("div",{ref:l,className:r.progressTrack,role:"slider","aria-label":t.name,"aria-valuemin":0,"aria-valuemax":Math.floor(T)||0,"aria-valuenow":Math.floor(w),tabIndex:0,onClick:C=>{D(C)},children:n.jsx("div",{className:r.progressFill,style:{width:`${Z}%`}})}),n.jsxs("div",{className:r.timeRow,children:[n.jsx("span",{className:r.timeCurrent,children:Cn(w)}),n.jsx("span",{className:r.timeDuration,children:T>0?Cn(T):"--:--"})]})]})]})},Uo=({parts:t,components:e})=>{const{styles:i}=ur(),{t:r}=K("ai"),a=r("chat.playAudio",{defaultValue:"Play"}),s=r("chat.pauseAudio",{defaultValue:"Pause"});return n.jsx("div",{className:i.root,children:t.map((l,c)=>{const d=`${l.type}-${c}`;switch(l.type){case"text":return l.text?n.jsx("div",{className:i.text,children:n.jsx(qi,{paragraphTag:"div",content:l.text,components:e,config:{breaks:!0},dompurifyConfig:Ws})},d):null;case"image":return n.jsx("div",{className:i.image,children:n.jsx(dr,{fileId:l.file_id,alt:l.name})},d);case"audio":return n.jsx(Ks,{part:l,playLabel:a,pauseLabel:s},d);case"file":return n.jsx("span",{className:i.chip,title:l.name,children:l.name},d);case"skill":return n.jsx("span",{className:i.chip,children:l.name},d);default:return null}})})};function qs(t){if(!t||typeof t!="object")return null;const e=t;switch(e.type){case"text":return typeof e.text=="string"?{type:"text",text:e.text}:null;case"image":return typeof e.file_id=="string"&&e.file_id?{type:"image",file_id:e.file_id,mime:e.mime??"",name:e.name??"image"}:null;case"audio":return typeof e.file_id=="string"&&e.file_id?{type:"audio",file_id:e.file_id,mime:e.mime??"",name:e.name??"audio"}:null;case"file":return typeof e.file_id=="string"&&e.file_id?{type:"file",file_id:e.file_id,mime:e.mime??"",name:e.name??"file"}:null;case"skill":return typeof e.id=="string"&&e.id&&typeof e.name=="string"?{type:"skill",skill_type:e.skill_type==="domain"?"domain":"skill",id:e.id,name:e.name}:null;default:return null}}function Oo(t){if(t==null||typeof t!="object")return;const e=t.parts;if(!Array.isArray(e)||e.length===0)return;const i=[];for(const r of e){const a=qs(r);a&&i.push(a)}return i.length>0?i:void 0}function Ho(t){return((t==null?void 0:t.length)??0)>0}export{Po as $,dn as A,zo as B,mo as C,jo as D,ge as E,qe as F,Oo as G,Ge as H,lo as I,Fo as J,Vo as K,it as L,yo as M,_o as N,so as O,io as P,Do as Q,uo as R,Lo as S,go as T,To as U,Bo as V,xo as W,Ws as X,Ho as Y,Uo as Z,$o as _,fo as a,wa as b,ho as c,oo as d,ao as e,ba as f,co as g,wo as h,po as i,vo as j,ko as k,So as l,Co as m,No as n,Ro as o,er as p,Mo as q,bo as r,Qi as s,Dn as t,Da as u,Io as v,za as w,$a as x,Eo as y,Ao as z};
