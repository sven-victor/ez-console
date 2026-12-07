const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/json-schema-config-form.BLWwpgP_.js","assets/vendor.CCVFu5Q1.js","assets/vite.CnSqVV0U.js","assets/lodash.Bb75kzRV.js","assets/highlight.DHmnecVl.js","assets/vendor.CfZ7kyuK.css","assets/codemirror.d7UL35sf.js","assets/index.B8L8bYRd.js","assets/ai.DIOQh7MB.js","assets/client.Dqh3lLBX.js","assets/base.I2hzzWVK.js","assets/authorization.BEK4uJZX.js","assets/inbox.Cnh9jWeV.js","assets/system.C-NRrtDy.js","assets/oauth.D4bExNqa.js","assets/tasks.CMK0Siz5.js","assets/contexts.DghtI_dP.js","assets/ai-chat-layout.BTZpwodJ.js","assets/ant-design-x.CI1kFATG.js","assets/mermaid.___chhFy.js","assets/highlighter.B4M1Q8to.js","assets/refractor.CA1-049d.js","assets/ant-design-x.C_nN0z_s.css","assets/index.CiFTqlrA.css"])))=>i.map(i=>d[i]);
import{j as n,S as et,u as O,R as ht,N as $t,D as jt,a as pe,b as he,A as tr,r as f,I as nr,U as rr,M as tt,d as ee,P as sn,e as ir,f as sr,L as ve,g as ar,h as an,i as or,k as lr,l as cr,m as on,n as dr,o as ur,T as ae,B as I,p as fr,q as me,s as pr,t as mr,v as ne,w as hr,x as Pe,y as xr,z as Bt,C as Ot,E as gr,F as ye,G as D,H as Z,J as yr,K as De,O as Ut,Q as br,V as wr,W as jr,X as vr,Y as ln,Z as kr,_ as Sr,$ as Cr,a0 as Tr,a1 as Rr,a2 as qe,a3 as cn,a4 as vt,a5 as xt,a6 as Ir,a7 as Ve,a8 as gt,a9 as Er,aa as Fr,ab as Ar,ac as ot,ad as Mr,ae as Lr,af as Ke,ag as Vr,ah as Dr,ai as Pr,aj as dn,ak as Nr,al as zr}from"./vendor.CCVFu5Q1.js";import{u as kt,a as un,b as St,c as _r,d as $r}from"./contexts.DghtI_dP.js";import{g as Br,i as Or,a as Ur,b as Hr,c as Wr,f as qr,d as Kr}from"./base.I2hzzWVK.js";import{a as _}from"./index.B8L8bYRd.js";import{b as lt,A as fn}from"./client.Dqh3lLBX.js";import{f as Xr}from"./lodash.Bb75kzRV.js";import{_ as pn}from"./vite.CnSqVV0U.js";import{X as Jr}from"./ant-design-x.CI1kFATG.js";const Xe=({style:e,size:t="large"})=>n.jsx("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",height:"100vh",width:"100%",...e},children:n.jsx(et,{size:t})}),Ms=({element:e,requiredPermission:t,requiredPermissions:i})=>{const{t:r}=O(),{user:s,loading:o,error:c}=kt(),{hasPermission:l,hasAllPermissions:d}=un();return o?n.jsx(Xe,{}):c?c.code==="E4011"?n.jsx(Xe,{}):n.jsx(ht,{status:"500",title:"500",subTitle:r("login.fetchCurrentUserError",{defaultValue:"Failed to fetch current user: {{error}}",error:(c==null?void 0:c.message)||c})}):s?t&&!l(t)?n.jsx($t,{to:"/forbidden",replace:!0}):i&&!d(i)?n.jsx($t,{to:"/forbidden",replace:!0}):e:(window.location.href=Br("/login?redirect="+encodeURIComponent(window.location.href)),null)},Yr=he(({token:e,css:t})=>({container:t`
      ${t`
        @media screen and (max-width: ${e.screenXS}px) {
          width: 100% !important;
          > * {
            border-radius: 0 !important;
          }
        }
      `}
    > *{
      background-color: ${e.colorBgElevated};
      border-radius: 4px;
      box-shadow: ${e.boxShadowTertiary};
    }
    `,iconStyle:{cursor:"pointer",padding:"12px",display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:18,verticalAlign:"middle","&:hover":{color:e.colorPrimaryTextHover}}})),$e=({overlayClassName:e,overlay:t,hidden:i,children:r,...s})=>{const{styles:o}=Yr();return i?n.jsx(n.Fragment,{}):n.jsx(jt,{popupRender:t,overlayClassName:pe(o.container,e),...s,children:n.jsx("span",{className:o.iconStyle,children:r})})},Gr=()=>n.jsxs("svg",{viewBox:"0 0 24 24",focusable:"false",width:"1em",height:"1em",fill:"currentColor","aria-hidden":"true",children:[n.jsx("path",{d:"M0 0h24v24H0z",fill:"none"}),n.jsx("path",{d:"M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z ",className:"css-c4d79v"})]}),Zr=he(()=>({menuItemStyle:{minWidth:"160px"},menuItemIconStyle:{marginRight:"8px"}})),Qr=[{lang:"en-US",label:"English",icon:"🇺🇸"},{lang:"sv-SE",label:"Svenska",icon:"🇸🇪"},{lang:"ar-AE",label:"العربية",icon:"🇦🇪"},{lang:"de-DE",label:"Deutsch",icon:"🇩🇪"},{lang:"es-ES",label:"Español",icon:"🇪🇸"},{lang:"fr-FR",label:"Français",icon:"🇫🇷"},{lang:"zh-CN",label:"中文",icon:"🇨🇳"}],Ls=({transformLangConfig:e=i=>i,className:t})=>{const{i18n:i}=O(),{styles:r}=Zr(),s=c=>{i.changeLanguage(c)},o={selectedKeys:[i.language],onClick:c=>{s(c.key)},items:e(Qr).map(c=>({key:c.lang,className:r.menuItemStyle,label:n.jsxs(n.Fragment,{children:[n.jsx("span",{role:"img","aria-label":(c==null?void 0:c.label)||"en-US",className:r.menuItemIconStyle,children:(c==null?void 0:c.icon)||"🌐"}),(c==null?void 0:c.label)||"en-US"]})}))};return n.jsx($e,{className:t,menu:o,children:n.jsx(Gr,{})})},ei=he(({css:e})=>({avatarItem:e`
    :hover {
      background: rgba(0, 0, 0, 0.12);
    }
    padding: 5px;
  `})),Ct=e=>Xr(e)&&e.match(/^[-_a-zA-Z0-9]+$/)?lt.endsWith("/")?lt+`files/${e}`:lt+`/files/${e}`:e,Vs=({src:e,fallback:t,...i})=>n.jsx(tr,{src:Ct(e),icon:t,...i}),ti=({onChange:e,shape:t="square"})=>{const[i,r]=f.useState([]),{styles:s}=ei(),[o,c]=f.useState(!1),[l,d]=f.useState(!0),[u,h]=f.useState(0),{run:m,loading:y}=ee(()=>_.base.listFiles({current:u+1,page_size:40,file_type:"avatar",access:"public",search:""}),{manual:!0,onSuccess:({data:v})=>{console.log(v),r([...i,...v]),d(v.length===40),h(u+1)}}),g=()=>{d(!0),h(0),r([])};return n.jsx(sn,{style:{zIndex:1e3},onOpenChange:v=>{c(v),v?m():g()},open:o,content:n.jsx("div",{style:{width:360,height:200},children:n.jsx("div",{id:"iconsScrollableDiv",style:{height:"100%",overflow:"auto"},children:n.jsx(sr,{dataLength:i.length,next:()=>{m()},hasMore:l,loader:n.jsx(or,{avatar:!0,paragraph:{rows:1},active:!0}),endMessage:n.jsx(an,{plain:!0,children:"End"}),scrollableTarget:"iconsScrollableDiv",children:n.jsx(ve,{grid:{gutter:16,column:8},dataSource:i,style:{margin:"0 8px"},loading:y,renderItem:({id:v})=>n.jsx("div",{className:s.avatarItem,onClick:C=>{C.stopPropagation(),e==null||e(v),c(!1),g()},children:n.jsx(ar,{src:Ct(v),placeholder:n.jsx(et,{size:"default"}),preview:!1})})})})})}),placement:"bottom",trigger:"hover",children:n.jsx(ir,{shape:t,style:{width:112,height:112,placeContent:"center"}})})},ni=({value:e,onChange:t,shape:i,...r})=>{const[s,o]=f.useState(void 0),[c,l]=f.useState(!1),[d,u]=f.useState(void 0),h=async m=>{l(!0),u(m.url??m.preview)};return f.useEffect(()=>{o(e?{uid:e,name:e,url:Ct(e)}:void 0)},[e]),n.jsxs(n.Fragment,{children:[n.jsx(nr,{beforeCrop:async m=>{if(m.type==="image/svg+xml"){const y=await _.base.uploadFile({type:"avatar"},m);return y.length>0&&(t==null||t(y[0].id)),!1}return!0},children:n.jsx(rr,{customRequest:async m=>{var g,v;const y=await _.base.uploadFile({type:"avatar",access:"public"},m.file);y.length>0?((g=m.onSuccess)==null||g.call(m,y[0].id),t==null||t(y[0].id)):(v=m.onError)==null||v.call(m,new Error("Upload file failed"))},listType:"picture-card",onPreview:h,maxCount:1,onChange:({file:m})=>{switch(m.status){case"removed":t==null||t(void 0);break;case"done":break;default:o(m);break}},fileList:s?[s]:[],...r,children:s?void 0:n.jsx(ti,{shape:i,onChange:t})})}),n.jsx(tt,{getContainer:".site-layout",open:c,footer:null,onCancel:()=>l(!1),children:n.jsx("img",{style:{width:"100%"},src:d})})]})},Ds=({className:e})=>{const{t}=O("common"),{user:i}=kt(),{currentOrgId:r,setCurrentOrgId:s}=St(),o=(i==null?void 0:i.organizations)||[],c=h=>{s(h),window.location.reload()};if(o.length===0)return null;const l=o.find(h=>h.id===r),d=l?l.name:t("organization.global",{defaultValue:"Global"}),u=[...o.map(h=>({key:h.id,label:n.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[n.jsx("span",{children:h.name}),r===h.id&&n.jsx(lr,{})]}),onClick:()=>c(h.id)}))];return n.jsxs($e,{className:e,menu:{items:u,selectedKeys:r?[r]:[""]},children:[n.jsx(cr,{style:{marginRight:4}}),n.jsx("span",{style:{height:"1em",lineHeight:"1em",marginLeft:"5px"},children:d})]})},ri={pending:"default",running:"processing",success:"success",failed:"error",cancelled:"default"},Ps=({className:e})=>{const{t}=O("task"),i=on(),{user:r}=_r(),{tasksDropdownOpen:s,setTasksDropdownOpen:o,tasks:c,setTasks:l}=St(),{runAsync:d,loading:u}=ee(async()=>_.tasks.listUserTasks({}),{onSuccess:y=>{Or(c,y,(g,v)=>g.id===v.id&&g.status===v.status&&g.progress===v.progress)||l(y)},pollingInterval:s?3e3:6e4,ready:!!r,refreshDeps:[r]});f.useEffect(()=>{s&&d()},[s]);const h=async y=>{const g=await _.base.downloadFile({fileKey:y},{params:{method:"sign"}}),v=`/api/files/${y}?signature=${g.signature}&expires=${g.expires}`;window.open(v,"_blank")},m=()=>n.jsxs("div",{style:{width:520,maxHeight:500,overflow:"auto",padding:8},children:[n.jsx(ve,{size:"small",dataSource:c,loading:u,renderItem:y=>n.jsx(ve.Item,{extra:n.jsx(me,{color:ri[y.status],style:{marginLeft:6},children:t(`status.${y.status}`,{defaultValue:y.status})}),actions:[y.artifact_file_key&&n.jsx(I,{type:"text",size:"small",icon:n.jsx(fr,{}),onClick:()=>h(y.artifact_file_key)})].filter(Boolean),children:n.jsx(ve.Item.Meta,{title:n.jsx("span",{style:{fontSize:13},children:n.jsxs(ae.Text,{ellipsis:{tooltip:!0},children:[t(`type.${y.type}`,{defaultValue:y.type})," ",y.artifact_file_name&&`- ${y.artifact_file_name}`]})}),description:(y.status==="running"||y.status==="pending")&&n.jsx(ur,{percent:y.progress??0,size:"small",style:{marginTop:4}})})},y.id)}),n.jsx("div",{style:{borderTop:"1px solid #f0f0f0",paddingTop:8,marginTop:8,textAlign:"center"},children:n.jsx(I,{type:"link",size:"small",onClick:()=>i("/tasks"),children:t("more",{defaultValue:"More"})})})]});return!c||c.length===0?null:n.jsxs($e,{className:e,overlay:m,placement:"bottomRight",open:s,onOpenChange:o,children:[n.jsx(dr,{style:{marginRight:4}}),n.jsx("span",{style:{height:"1em",lineHeight:"1em",marginLeft:2},children:t("tasks",{defaultValue:"Tasks"})})]})},ii=20,Ns=({className:e})=>{const{t}=O("inbox"),i=on(),{user:r}=kt(),{inboxUnreadCount:s,inboxRevision:o,setInboxUnreadCount:c,bumpInboxRevision:l}=St(),[d,u]=f.useState(!1),{data:h=[],loading:m,run:y}=ee(async()=>(await _.inbox.listInboxMessages({current:1,page_size:ii})).data??[],{ready:!!r,refreshDeps:[r==null?void 0:r.id,o]}),g=async A=>{await _.inbox.markInboxMessageRead({id:A}),l(),y()},v=async()=>{await _.inbox.markAllInboxMessagesRead(),c(0),l(),y()},C=()=>n.jsxs("div",{style:{width:420,maxHeight:500,overflow:"auto",padding:8},children:[n.jsx(ve,{size:"small",dataSource:h,loading:m,locale:{emptyText:t("empty",{defaultValue:"No messages"})},renderItem:A=>{const R=Ur(A);return n.jsx(ve.Item,{style:{cursor:R?"pointer":"default"},onClick:()=>{R&&g(A.id)},children:n.jsx(ve.Item.Meta,{title:n.jsx(ae.Text,{strong:R,ellipsis:{tooltip:!0},children:Wr(t,A)}),description:n.jsxs(ne,{direction:"vertical",size:0,style:{width:"100%"},children:[n.jsx(ae.Text,{type:"secondary",ellipsis:{tooltip:!0},children:Hr(t,A)}),n.jsx(ae.Text,{type:"secondary",style:{fontSize:12},children:A.created_at?new Date(A.created_at).toLocaleString():""})]})})},A.id)}}),n.jsxs("div",{style:{borderTop:"1px solid #f0f0f0",paddingTop:8,marginTop:8,display:"flex",justifyContent:"space-between"},children:[n.jsx(I,{type:"link",size:"small",disabled:s<=0,onClick:()=>void v(),children:t("markAllRead",{defaultValue:"Mark all as read"})}),n.jsx(I,{type:"link",size:"small",onClick:()=>{u(!1),i("/inbox")},children:t("viewAll",{defaultValue:"View all"})})]})]});return n.jsx($e,{className:e,overlay:C,placement:"bottomRight",open:d,onOpenChange:u,children:n.jsx(pr,{count:s,size:"small",overflowCount:99,children:n.jsx(mr,{style:{marginRight:4,height:18,width:18,fontSize:18}})})})},si=he(({token:e,css:t})=>({root:t`
    width: 4px;
    align-self: stretch;
    cursor: col-resize;
    position: relative;
    flex-shrink: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: ${e.controlItemBgHover};
    transition: background-color 0.2s ease;

    &:hover {
      background-color: ${e.controlItemBgActive};
    }
    &:active {
      background-color: ${e.controlItemBgActiveHover};
    }
  `,grip:t`
    width: 2px;
    height: 40px;
    border-radius: 2px;
    background-color: ${e.colorFill};
    opacity: 0.85;
    transition: opacity 0.2s ease, background-color 0.2s ease;
    pointer-events: none;
  `,gripHover:t`
    background-color: ${e.colorBgContainer};
    opacity: 1;
  `,gripDragging:t`
    background-color: ${e.colorTextLightSolid};
    opacity: 1;
  `})),zs=({onResize:e,minWidth:t=300,maxWidth:i=window.innerWidth*.5,rootClassName:r=""})=>{const{styles:s}=si(),[o,c]=f.useState(!1),l=f.useCallback(h=>{h.preventDefault(),c(!0)},[]),d=f.useCallback(h=>{if(!o)return;const m=window.innerWidth-h.clientX,y=Math.max(t,Math.min(i,m));e(y)},[o,t,i,e]),u=f.useCallback(()=>{c(!1)},[]);return f.useEffect(()=>{if(o)return document.addEventListener("mousemove",d),document.addEventListener("mouseup",u),document.body.style.cursor="col-resize",document.body.style.userSelect="none",()=>{document.removeEventListener("mousemove",d),document.removeEventListener("mouseup",u),document.body.style.cursor="",document.body.style.userSelect=""}},[o,d,u]),n.jsx("div",{onMouseDown:l,className:pe(s.root,r),children:n.jsx("div",{className:pe(s.grip)})})},Ee=40,ai=28,oi=6,mn="ai-chat-float-pos",li=he(({token:e,css:t})=>({root:t`
    position: fixed;
    z-index: 1050;
    width: ${Ee}px;
    height: ${Ee}px;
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
  `,dragging:t`
    transition: none;
    cursor: grabbing;
    z-index: 1100;
  `,docked:t`
    &:hover,
    &:focus-visible {
      transform: translate(0, 0) rotate(0deg) !important;
    }
  `,dockLeft:t`
    transform: translateX(calc(-30% - 2px)) rotate(32deg);
  `,dockRight:t`
    transform: translateX(calc(30% + 2px)) rotate(-32deg);
  `,dockTop:t`
    transform: translateY(calc(-40% - 2px)) rotate(180deg);
  `,dockBottom:t`
    transform: translateY(calc(30% + 2px)) rotate(0deg);
  `,body:t`
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: linear-gradient(145deg, ${e.colorPrimaryHover}, ${e.colorPrimary});
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.18), 0 2px 6px rgba(0, 0, 0, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid rgba(255, 255, 255, 0.35);
    overflow: visible;

    &:hover {
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.22), 0 3px 8px rgba(0, 0, 0, 0.12);
    }
  `,robot:t`
    width: 32px;
    height: 32px;
    display: block;
    padding-bottom: 5px;
    overflow: visible;
  `,eye:t`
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
  `}));function oe(e,t,i){return Math.min(Math.max(e,t),i)}function ke(){return Math.max(0,window.innerWidth-Ee)}function Se(){return Math.max(0,window.innerHeight-Ee)}function ct(){const e=ke(),t=Se();return{rx:e>0?oe((e-24)/e,0,1):1,ry:t>0?oe((t-24)/t,0,1):1,edge:null}}function hn(e,t,i){let r=oe(e,0,ke()),s=oe(t,0,Se());return i==="left"&&(r=0),i==="right"&&(r=ke()),i==="top"&&(s=0),i==="bottom"&&(s=Se()),{x:r,y:s,edge:i}}function xn(e){const t=ke(),i=Se();return{rx:t>0?oe(e.x/t,0,1):0,ry:i>0?oe(e.y/i,0,1):0,edge:e.edge}}function Ht(e){return hn(e.rx*ke(),e.ry*Se(),e.edge)}function ci(){try{const e=localStorage.getItem(mn);if(!e)return ct();const t=JSON.parse(e);return typeof t.rx=="number"&&typeof t.ry=="number"?{rx:oe(t.rx,0,1),ry:oe(t.ry,0,1),edge:t.edge??null}:typeof t.x=="number"&&typeof t.y=="number"?xn({x:oe(t.x,0,ke()),y:oe(t.y,0,Se()),edge:t.edge??null}):ct()}catch{return ct()}}function Wt(e){localStorage.setItem(mn,JSON.stringify(e))}function di(e,t){const i=e,r=window.innerWidth-(e+Ee),s=t,o=window.innerHeight-(t+Ee),c=Math.min(i,r,s,o);return c>ai?null:c===i?"left":c===r?"right":c===s?"top":"bottom"}const ui=({className:e,eyeClassName:t})=>n.jsxs("svg",{className:e,viewBox:"0 0 64 64","aria-hidden":!0,children:[n.jsx("circle",{cx:"32",cy:"12",r:"3.2",fill:"rgba(255,255,255,0.9)"}),n.jsx("rect",{x:"30.4",y:"14",width:"3.2",height:"7",rx:"1.4",fill:"rgba(255,255,255,0.85)"}),n.jsx("rect",{x:"10",y:"22",width:"44",height:"34",rx:"14",fill:"rgba(255,255,255,0.95)"}),n.jsx("rect",{x:"16",y:"28",width:"32",height:"18",rx:"9",fill:"rgba(0,0,0,0.12)"}),n.jsx("ellipse",{className:t,cx:"25",cy:"37",rx:"4.2",ry:"5",fill:"#1f2937"}),n.jsx("ellipse",{className:t,cx:"39",cy:"37",rx:"4.2",ry:"5",fill:"#1f2937"}),n.jsx("circle",{cx:"26.2",cy:"35.5",r:"1.2",fill:"#fff"}),n.jsx("circle",{cx:"40.2",cy:"35.5",r:"1.2",fill:"#fff"}),n.jsx("path",{d:"M26 48c2.2 2.4 9.8 2.4 12 0",stroke:"#1f2937",strokeWidth:"2.2",strokeLinecap:"round",fill:"none"}),n.jsx("rect",{x:"4",y:"34",width:"7",height:"10",rx:"3.5",fill:"rgba(255,255,255,0.9)"}),n.jsx("rect",{x:"53",y:"34",width:"7",height:"10",rx:"3.5",fill:"rgba(255,255,255,0.9)"})]}),_s=({icon:e})=>{const{styles:t}=li(),{setVisible:i,visible:r}=$r(),{t:s}=O("common"),o=f.useRef(typeof window>"u"?{rx:1,ry:1,edge:null}:ci()),[c,l]=f.useState(()=>typeof window>"u"?{x:0,y:0,edge:null}:Ht(o.current)),[d,u]=f.useState(!1),h=f.useRef(null),m=f.useRef(c);m.current=c;const y=!d&&c.edge==="left"?t.dockLeft:!d&&c.edge==="right"?t.dockRight:!d&&c.edge==="top"?t.dockTop:!d&&c.edge==="bottom"?t.dockBottom:void 0,g=f.useCallback(j=>{const w=xn(j);o.current=w,Wt(w),l(j)},[]),v=f.useCallback(()=>{h.current||l(Ht(o.current))},[]);f.useEffect(()=>(Wt(o.current),window.addEventListener("resize",v),()=>window.removeEventListener("resize",v)),[v]);const C=j=>{j.button===0&&(j.currentTarget.setPointerCapture(j.pointerId),h.current={pointerId:j.pointerId,startX:j.clientX,startY:j.clientY,originX:m.current.x,originY:m.current.y,moved:!1},u(!0))},A=j=>{const w=h.current;if(!w||w.pointerId!==j.pointerId)return;const T=j.clientX-w.startX,F=j.clientY-w.startY;!w.moved&&Math.hypot(T,F)>oi&&(w.moved=!0),l({x:oe(w.originX+T,0,ke()),y:oe(w.originY+F,0,Se()),edge:null})},R=j=>{const w=h.current;if(!w||w.pointerId!==j.pointerId)return;try{j.currentTarget.releasePointerCapture(j.pointerId)}catch{}const T=!w.moved;if(h.current=null,u(!1),T){i(!0);return}const F=di(m.current.x,m.current.y);g(hn(m.current.x,m.current.y,F))};return r?null:hr.createPortal(n.jsx(Pe,{title:s("ai.openAssistant",{defaultValue:"Open AI Assistant"}),placement:"left",mouseEnterDelay:.4,open:d?!1:void 0,children:n.jsx("button",{type:"button","aria-label":s("ai.openAssistant",{defaultValue:"Open AI Assistant"}),className:pe("ai-chat-float-button",t.root,d&&t.dragging,!d&&c.edge&&t.docked,y),style:{left:c.x,top:c.y},onPointerDown:C,onPointerMove:A,onPointerUp:R,onPointerCancel:R,children:e??n.jsx("span",{className:t.body,children:n.jsx(ui,{className:t.robot,eyeClassName:t.eye})})})}),document.body)},$s=({className:e})=>{const{t}=O("common"),{themeMode:i,setThemeMode:r}=xr();return n.jsx($e,{className:e,menu:{items:[{key:"light",label:n.jsxs("span",{children:[n.jsx(Bt,{})," ",t("light",{defaultValue:"Light Mode"})]})},{key:"dark",label:n.jsxs("span",{children:[n.jsx(Ot,{})," ",t("dark",{defaultValue:"Dark Mode"})]})}],onClick:({key:s})=>{r(s)},selectedKeys:[i]},children:i==="light"?n.jsx(Bt,{}):n.jsx(Ot,{})},"theme-switch")},fi=gr,pi=e=>fi[e],Bs=({iconName:e})=>{if(!e)return null;const t=pi(e);return t?n.jsx(f.Suspense,{fallback:null,children:n.jsx(t,{})}):null},Os=({className:e,onSuccess:t,token:i})=>{const{message:r}=ye.useApp(),{t:s}=O("authorization"),{t:o}=O("common"),[c]=D.useForm(),{run:l,loading:d}=ee(async u=>_.authorization.changePassword(u,i?{headers:{Authorization:`Bearer ${i}`}}:{}),{manual:!0,onSuccess:()=>{r.success(s("user.passwordChanged")),c.resetFields(),t==null||t()},onError:u=>{if(u instanceof fn){const h=u.code??"normal";r.error(s(`user.passwordChangeFailed.${h}`,{error:u.message,defaultValue:"Password change failed: {{error}}"}))}else r.error(s("user.passwordChangeFailed.normal",{error:u.message,defaultValue:"Password change failed: {{error}}"}));console.error("Failed to change password:",u)}});return n.jsxs(D,{form:c,layout:"vertical",onFinish:l,style:{maxWidth:500,margin:"0 auto"},className:pe("profile-password",e),children:[n.jsx(D.Item,{name:"old_password",label:s("user.oldPassword"),rules:[{required:!0,message:s("validation.oldPasswordRequired")}],className:pe("profile-password-item","profile-password-item-old-password"),children:n.jsx(Z.Password,{})}),n.jsx(D.Item,{name:"new_password",label:s("user.newPassword"),rules:[{required:!0,message:s("validation.newPasswordRequired")},{min:8,message:s("validation.passwordMinLength")}],className:pe("profile-password-item","profile-password-item-new-password"),children:n.jsx(Z.Password,{})}),n.jsx(D.Item,{name:"confirm_password",label:s("user.confirmPassword"),className:pe("profile-password-item","profile-password-item-confirm-password"),rules:[{required:!0,message:s("validation.confirmPasswordRequired")},({getFieldValue:u})=>({validator(h,m){return!m||u("new_password")===m?Promise.resolve():Promise.reject(new Error(s("validation.passwordMismatch")))}})],children:n.jsx(Z.Password,{})}),n.jsx(D.Item,{className:pe("profile-password-item","profile-password-item-submit"),children:n.jsx(I,{type:"primary",htmlType:"submit",loading:d,children:o("save")})})]})},mi=({open:e,user:t,onClose:i,onSuccess:r})=>{const{message:s}=ye.useApp(),{t:o}=O("authorization"),{t:c}=O("common"),[l]=D.useForm(),[d,u]=f.useState("edit"),[h,m]=f.useState(""),[y,g]=f.useState(!1),v=(t==null?void 0:t.email_change_requires_verification)===!0;f.useEffect(()=>{e||(u("edit"),m(""),l.resetFields())},[e,l]);const C=w=>{s.error(w instanceof Error?w.message:c("operationFailed"))},A=async()=>{const w=l.getFieldValue("email");g(!0);try{const T=await _.authorization.sendCurrentUserEmailCode({email:w});m(T.token),u("code"),s.success(o("profile.codeSent"))}catch(T){C(T)}finally{g(!1)}},R=async()=>{const w=await l.validateFields();g(!0);try{await _.authorization.confirmCurrentUserEmailChange({email:w.email,token:v?h:"",code:v&&w.code||""}),s.success(o("profile.emailChanged")),r(),i()}catch(T){if((T instanceof fn||T instanceof Error?T.message:"")==="invalid verification code"){m(""),u("edit"),l.setFieldsValue({code:void 0}),C(T);return}C(T)}finally{g(!1)}},j=()=>{l.setFieldsValue({code:void 0}),u("edit")};return n.jsx(tt,{open:e,title:o("profile.changeEmailTitle"),onCancel:i,footer:null,destroyOnClose:!0,children:n.jsxs(D,{form:l,layout:"vertical",children:[n.jsx(D.Item,{name:"email",label:o("profile.newEmail"),rules:[{required:!0,message:o("user.emailRequired")},{type:"email",message:o("user.emailInvalid")}],children:n.jsx(Z,{disabled:v&&d==="code"})}),v&&d==="code"&&n.jsx(D.Item,{name:"code",label:o("profile.verificationCode"),rules:[{required:!0,message:o("profile.verificationCode")}],children:n.jsx(Z,{})}),v&&d==="edit"?n.jsx(I,{type:"primary",loading:y,onClick:()=>l.validateFields(["email"]).then(A),children:o("profile.sendCode")}):n.jsxs(n.Fragment,{children:[v&&n.jsx(I,{style:{marginRight:8},onClick:j,children:o("profile.back")}),n.jsx(I,{type:"primary",loading:y,onClick:R,children:o("profile.confirmChange")})]})]})})},Us=({user:e,onSuccess:t})=>{const{message:i}=ye.useApp(),{t:r}=O("authorization"),{t:s}=O("common"),[o]=D.useForm(),[c,l]=f.useState(!1),[d,u]=f.useState(!1);yr.useEffect(()=>{e&&o.setFieldsValue({username:e.username,email:e.email,full_name:e.full_name,phone:e.phone||"",avatar:e.avatar})},[e,o]);const h=async m=>{try{l(!0),await _.authorization.updateCurrentUser(m),i.success(s("updateSuccess")),t()}catch(y){i.error(s("updateFailed")),console.error("Failed to update user information:",y)}finally{l(!1)}};return n.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center"},children:[n.jsxs("div",{style:{marginBottom:24,textAlign:"center"},children:[n.jsx("h2",{children:(e==null?void 0:e.full_name)||(e==null?void 0:e.username)}),(e==null?void 0:e.roles)&&e.roles.length>0&&n.jsxs("div",{children:[r("user.roles"),": ",e.roles.map(m=>m.name).join(", ")]})]}),n.jsxs(D,{form:o,layout:"vertical",onFinish:h,style:{width:"100%",maxWidth:500},children:[n.jsx(D.Item,{style:{marginBottom:24,textAlign:"center",justifyItems:"center"},name:"avatar",children:n.jsx(ni,{})}),n.jsx(D.Item,{name:"username",label:r("user.username"),children:n.jsx(Z,{disabled:!0})}),n.jsx(D.Item,{label:r("user.email"),children:n.jsxs("div",{style:{display:"flex",gap:8},children:[n.jsx(D.Item,{name:"email",noStyle:!0,rules:[{required:!0,message:r("validation.emailRequired")},{type:"email",message:r("validation.emailInvalid")}],children:n.jsx(Z,{disabled:!0,style:{flex:1}})}),(e==null?void 0:e.source)!=="ldap"&&n.jsx(I,{onClick:()=>u(!0),children:r("profile.changeEmail")})]})}),n.jsx(D.Item,{name:"full_name",label:r("user.fullName"),rules:[{required:!0,message:r("validation.fullNameRequired")}],children:n.jsx(Z,{})}),n.jsx(D.Item,{name:"phone",label:r("user.phone"),children:n.jsx(Z,{})}),n.jsx(D.Item,{children:n.jsx(I,{type:"primary",htmlType:"submit",loading:c,children:s("save")})})]}),n.jsx(mi,{open:d,user:e,onClose:()=>u(!1),onSuccess:t})]})},Hs=({user:e,onSuccess:t})=>{const{message:i}=ye.useApp(),{t:r}=O("authorization"),{t:s}=O("common"),[o,c]=f.useState(0),[l,d]=f.useState(!1),[u,h]=f.useState(!0),[m,y]=f.useState(""),[g,v]=f.useState("totp"),[C,A]=f.useState(!1),[R,j]=f.useState("password"),[w,T]=f.useState(""),[F,Y]=f.useState(""),[k,S]=f.useState(""),[Q,re]=f.useState(""),[E,V]=f.useState(0);f.useEffect(()=>{if(E<=0)return;const M=setTimeout(()=>V(K=>K-1),1e3);return()=>clearTimeout(M)},[E]);const{run:$,data:U={secret:"",qr_code:"",token:void 0}}=ee(()=>_.authorization.enableMfa({mfa_type:g}),{manual:!0,onSuccess:()=>{c(1)},onBefore:()=>{d(!0)},onFinally:()=>{d(!1)}}),fe=async()=>{if(!m){i.warning(r("mfa.enterVerificationCode"));return}const M={code:m,mfa_type:g};"token"in U&&(M.token=U.token);try{d(!0),await _.authorization.verifyAndActivateMfa(M),i.success(r("mfa.enableSuccess")),c(2),t()}catch(K){i.error(r("mfa.verificationFailed")),console.error("Failed to verify MFA:",K)}finally{d(!1)}},B=()=>{A(!1),j("password"),T(""),Y(""),S(""),re(""),V(0)},{runAsync:X,loading:W}=ee(()=>_.authorization.sendDisableMfaCode(),{manual:!0}),de=async()=>{try{const M=await X();re((M==null?void 0:M.token)??""),S(""),V(60),i.success(r("mfa.codeSent",{defaultValue:"Verification code has been sent to your email"}))}catch(M){i.error(M instanceof Error?M.message:s("operationFailed")),console.error("Failed to send disable-MFA code:",M)}},te=async()=>{if(R==="email"){if(!Q){i.warning(r("mfa.sendCodeFirst",{defaultValue:"Please send the verification code first"}));return}if(!k){i.warning(r("mfa.enterVerificationCode"));return}}else if(R==="totp"){if(!F){i.warning(r("mfa.enterVerificationCode"));return}}else if(!w){i.warning(r("mfa.enterPassword",{defaultValue:"Enter your password"}));return}const M={password:"",mfa_code:"",email_code:"",email_token:""};R==="email"?(M.email_code=k,M.email_token=Q):R==="totp"?M.mfa_code=F:M.password=w;try{d(!0),await _.authorization.disableMfa(M),i.success(r("mfa.disableSuccess")),B(),t()}catch(K){i.error(K instanceof Error?K.message:s("operationFailed")),console.error("Failed to disable MFA:",K),R==="email"&&(re(""),S(""),V(0))}finally{d(!1)}},ie=()=>{if(!e)return null;if(e.mfa_enabled)return n.jsx(ht,{status:"success",title:r("mfa.enabled"),subTitle:r("mfa.enabledDescription"),extra:n.jsx(I,{danger:!0,onClick:()=>A(!0),children:r("mfa.disable")})});const M=()=>{var K;switch(o){case 0:return n.jsxs("div",{style:{textAlign:"center",marginTop:20},children:[n.jsx(De,{message:n.jsxs("div",{children:[n.jsx("p",{children:r("mfa.setupInfo")}),n.jsx("p",{children:r(g==="totp"?"mfa.totpDescription":"mfa.emailDescription")})]}),type:"info",showIcon:!0,style:{marginBottom:20}}),n.jsx(I,{type:"primary",onClick:$,loading:l,children:r("mfa.startSetup")})]});case 1:return n.jsxs("div",{style:{textAlign:"center",marginTop:20},children:[n.jsx(De,{message:r("mfa.scanQrCode"),type:"info",showIcon:!0,style:{marginBottom:20,display:g==="totp"?"block":"none"}}),n.jsx("div",{style:{display:g==="totp"?"flex":"none",justifyContent:"center",marginBottom:24},children:n.jsx(vr,{value:U.qr_code??"",size:200})}),n.jsx("div",{style:{marginBottom:16,display:g==="email"?"block":"none"},children:n.jsxs("p",{children:[r("user.email"),": ",n.jsx("strong",{children:e==null?void 0:e.email})]})}),n.jsx("div",{style:{marginBottom:16,display:g==="totp"?"block":"none"},children:n.jsxs("p",{children:[r("mfa.secretKey"),": ",n.jsx("strong",{children:u?"*".repeat(((K=U.secret)==null?void 0:K.length)??0):U.secret}),n.jsx(I,{type:"link",onClick:()=>h(!u),icon:u?n.jsx(ln,{}):n.jsx(kr,{})})]})}),n.jsx("div",{style:{marginBottom:24},children:n.jsx(Z,{placeholder:r("mfa.enterCode"),style:{width:200},maxLength:6,value:m,onChange:Fe=>y(Fe.target.value)})}),n.jsxs(ne,{children:[n.jsx(I,{onClick:()=>c(0),children:s("previous")}),n.jsx(I,{type:"primary",onClick:fe,loading:l,children:s("verify")})]})]});case 2:return n.jsx(ht,{status:"success",title:r("mfa.setupSuccess"),subTitle:r("mfa.setupSuccessDescription"),extra:n.jsx(I,{type:"primary",onClick:()=>c(0),children:s("done")})});default:return null}};return n.jsxs("div",{children:[n.jsxs("div",{style:{display:o===2?"none":"unset"},children:[n.jsx(Ut,{defaultValue:"totp",onChange:K=>{v(K),c(0)},value:g,options:[{value:"totp",icon:n.jsx(br,{}),label:r("mfa.totp",{defaultValue:"TOTP"})},{value:"email",icon:n.jsx(wr,{}),label:r("mfa.email",{defaultValue:"E-Mail"})}]}),n.jsx(an,{})]}),n.jsx(jr,{current:o,items:[{title:r(g==="totp"?"mfa.totpStep1":"mfa.emailStep1"),description:r(g==="totp"?"mfa.totpStep1Description":"mfa.emailStep1Description")},{title:r(g==="totp"?"mfa.totpStep2":"mfa.emailStep2"),description:r(g==="totp"?"mfa.totpStep2Description":"mfa.emailStep2Description")},{title:r(g==="totp"?"mfa.totpStep3":"mfa.emailStep3"),description:r(g==="totp"?"mfa.totpStep3Description":"mfa.emailStep3Description")}],style:{marginBottom:30}}),M()]})};return n.jsxs("div",{style:{padding:8},children:[ie(),n.jsxs(tt,{title:r("mfa.confirmDisable"),open:C,onOk:te,okText:r("mfa.disable"),okButtonProps:{danger:!0,loading:l},onCancel:B,destroyOnHidden:!0,getContainer:".site-layout",children:[n.jsx(De,{message:r("mfa.disableWarning"),type:"warning",showIcon:!0,style:{marginBottom:16}}),n.jsx("p",{children:r("mfa.disableVerifyDescription",{defaultValue:"For security reasons, please verify your identity with your password or a verification code."})}),n.jsx(Ut,{block:!0,value:R,onChange:M=>j(M),options:[{value:"password",label:r("mfa.methodPassword",{defaultValue:"Password"})},...(e==null?void 0:e.mfa_type)==="totp"?[{value:"totp",label:r("mfa.totp",{defaultValue:"TOTP"})}]:[],{value:"email",label:r("mfa.methodEmailCode",{defaultValue:"Email code"})}],style:{marginBottom:16}}),R==="password"&&n.jsx(Z.Password,{placeholder:r("mfa.enterPassword",{defaultValue:"Enter your password"}),autoComplete:"current-password",value:w,onChange:M=>T(M.target.value),onPressEnter:te}),R==="totp"&&n.jsx(Z,{placeholder:r("mfa.enterTotpCode",{defaultValue:"Enter the 6-digit code from your authenticator app"}),maxLength:6,value:F,onChange:M=>Y(M.target.value),onPressEnter:te}),R==="email"&&n.jsxs(ne.Compact,{style:{width:"100%"},children:[n.jsx(Z,{placeholder:r("mfa.enterEmailCode",{defaultValue:"Enter the 6-digit code sent to your email"}),maxLength:6,value:k,onChange:M=>S(M.target.value),onPressEnter:te}),n.jsx(I,{onClick:de,loading:W,disabled:E>0,children:E>0?r("mfa.resendIn",{defaultValue:"Resend ({{seconds}}s)",seconds:E}):r("mfa.sendCode",{defaultValue:"Send code"})})]})]})]})},{Text:dt}=ae,Ws=()=>{const{message:e}=ye.useApp(),{t}=O("authorization"),{t:i}=O("common"),[r,s]=f.useState(null),[o,c]=f.useState(!1),{data:l=[],loading:d,run:u}=ee(()=>_.authorization.getUserSessions({}),{onError:g=>{e.error(t("session.getSessionsFailed",{error:g,defaultValue:"Failed to get session list: {{error}}"}))}}),{run:h}=ee(g=>_.authorization.terminateSession({id:g}),{onSuccess:()=>{e.success(t("session.terminateSuccess",{defaultValue:"Session terminated successfully"})),u()},onError:g=>{e.error(t("session.terminateFailed",{error:g,defaultValue:"Failed to terminate session: {{error}}"}))},onFinally:()=>{s(null)},onBefore:([g])=>{s(g)},manual:!0}),{run:m}=ee(()=>_.authorization.terminateOtherSessions(),{onSuccess:()=>{e.success(t("session.terminateAllSuccess",{defaultValue:"All other sessions terminated successfully"})),u()},onError:g=>{e.error(t("session.terminateAllFailed",{error:g,defaultValue:"Failed to terminate all other sessions: {{error}}"}))},onFinally:()=>{c(!1)},onBefore:()=>{c(!0)},manual:!0}),y=[{title:t("session.device"),dataIndex:"user_agent",key:"device",render:(g,v)=>n.jsxs(ne,{direction:"vertical",size:0,children:[n.jsxs(ne,{children:[n.jsx(Sr,{}),n.jsx(dt,{strong:!0,children:g})]}),n.jsxs(ne,{children:[n.jsx(Cr,{}),n.jsx(dt,{type:"secondary",children:v.location})]})]})},{title:t("session.ipAddress"),dataIndex:"ip_address",key:"ip_address",render:g=>n.jsxs(ne,{children:[n.jsx(Tr,{}),n.jsx("span",{children:g})]})},{title:t("session.lastActive"),dataIndex:"last_active_at",key:"last_active",render:g=>n.jsxs(ne,{children:[n.jsx(Rr,{}),n.jsx("span",{children:new Date(g).toLocaleString()})]})},{title:t("session.status"),key:"status",render:g=>g.is_current?n.jsx(me,{color:"green",children:t("session.current")}):n.jsx(me,{color:"blue",children:t("session.active")})},{title:i("actions"),key:"action",render:g=>g.is_current?n.jsx(dt,{type:"secondary",children:t("session.currentSession")}):n.jsx(qe,{title:t("session.confirmTerminate"),onConfirm:()=>h(g.id),okText:i("confirm"),cancelText:i("cancel"),children:n.jsx(I,{type:"link",danger:!0,loading:r===g.id,children:t("session.terminate")})})}];return n.jsxs(ne,{direction:"vertical",style:{padding:8,width:"100%"},children:[n.jsxs(ne,{direction:"horizontal",style:{float:"right"},children:[l.length>1&&n.jsx(qe,{title:t("session.confirmTerminateAll"),onConfirm:m,okText:i("confirm"),cancelText:i("cancel"),children:n.jsx(I,{danger:!0,loading:o,children:t("session.terminateOthers")})}),n.jsx(I,{onClick:()=>u(),loading:d,children:i("refresh")})]}),!d&&l.length===0?n.jsx(cn,{description:t("session.noSessions")}):n.jsx(vt,{columns:y,dataSource:l,rowKey:"id",loading:d,pagination:!1})]})},{RangePicker:hi}=Er,{Option:Re}=gt,xi=e=>e||"N/A",gi=(e,t)=>e==="success"?n.jsx(me,{color:"success",children:t("statuses.success")}):n.jsx(me,{color:"error",children:t("statuses.failed")}),qs=({userId:e,request:t=r=>e?_.authorization.getUserLogs({id:e,...r}):_.authorization.getCurrentUserLogs(r),columnsFilter:i=r=>r})=>{const{message:r,modal:s}=ye.useApp(),{t:o}=O("authorization"),{t:c}=O("common"),[l,d]=f.useState({current:1,pageSize:10,total:0}),[u,h]=f.useState({}),[m]=D.useForm(),{loading:y,run:g,data:{data:v}={}}=ee(async(w=u,T=1,F=10)=>t({...w,current:T??1,page_size:F??10}),{onError(w){r.error(o("auditLog.fetchFailed",{error:w}))},onSuccess({total:w}){d(T=>({...T,total:w}))}});f.useEffect(()=>{g(u,1,l.pageSize)},[]);const C=w=>{d({...l,current:w.current||1,pageSize:w.pageSize||10}),g({},w.current,w.pageSize)},A=w=>{var T,F,Y,k;d(S=>({...S,current:1})),g({...w,start_time:(F=(T=w.dateRange)==null?void 0:T[0])==null?void 0:F.toISOString(),end_time:(k=(Y=w.dateRange)==null?void 0:Y[1])==null?void 0:k.toISOString()},1,l.pageSize)},R=()=>{m.resetFields(),h({}),d({...l,current:1}),g({},1,l.pageSize)},j=[{title:o("auditLog.timestamp"),dataIndex:"timestamp",key:"timestamp",render:w=>qr(w)},{title:o("auditLog.action"),dataIndex:"action",key:"action",render:(w,T)=>w?o(`action.${w.replace(/:/g,".")}`,{defaultValue:o(`permission.title.${w.replace(/:/g,".")}`,{defaultValue:T.action_name})}):T.action_name??T.action},{title:o("auditLog.user_agent"),dataIndex:"user_agent",key:"user_agent"},{title:o("auditLog.ip"),dataIndex:"ip",key:"ip",render:w=>xi(w)},{title:o("auditLog.status"),dataIndex:"status",key:"status",render:w=>gi(w,o)},{title:o("auditLog.details"),dataIndex:"details",key:"details",render:w=>n.jsx(I,{type:"link",icon:n.jsx(ln,{}),onClick:()=>{s.info({title:o("auditLog.details"),content:JSON.stringify(w)})}})}];return n.jsxs("div",{children:[n.jsx(xt,{style:{marginBottom:16},children:n.jsx(D,{form:m,layout:"horizontal",onFinish:A,initialValues:u,children:n.jsxs(Ir,{gutter:[16,16],children:[n.jsx(Ve,{xxl:6,xl:6,lg:8,sm:12,xs:24,children:n.jsx(D.Item,{name:"search",noStyle:!0,children:n.jsx(Z,{placeholder:o("auditLog.searchPlaceholder")})})}),n.jsx(Ve,{xxl:4,xl:6,lg:8,sm:12,xs:24,children:n.jsx(D.Item,{name:"action",noStyle:!0,children:n.jsxs(gt,{allowClear:!0,placeholder:o("auditLog.selectAction"),style:{width:"100%"},children:[n.jsx(Re,{value:"login",children:o("actions.login")}),n.jsx(Re,{value:"logout",children:o("actions.logout")}),n.jsx(Re,{value:"password_reset",children:o("actions.passwordReset")}),n.jsx(Re,{value:"mfa_change",children:o("actions.mfaChange")})]})})}),n.jsx(Ve,{xxl:3,xl:6,lg:8,sm:12,xs:24,children:n.jsx(D.Item,{name:"status",noStyle:!0,children:n.jsxs(gt,{allowClear:!0,placeholder:o("auditLog.selectStatus"),style:{width:"100%"},children:[n.jsx(Re,{value:"success",children:o("statuses.success")}),n.jsx(Re,{value:"failed",children:o("statuses.failed")})]})})}),n.jsx(Ve,{xxl:6,xl:6,lg:10,md:12,sm:12,xs:24,children:n.jsx(D.Item,{name:"dateRange",noStyle:!0,children:n.jsx(hi,{style:{width:"100%"}})})}),n.jsx(Ve,{xxl:5,xl:24,lg:14,md:24,sm:24,xs:24,style:{textAlign:"right"},children:n.jsxs(ne,{children:[n.jsx(I,{onClick:R,children:c("reset")}),n.jsx(I,{type:"primary",htmlType:"submit",icon:n.jsx(Fr,{}),children:c("search")})]})})]})})}),n.jsx(xt,{children:n.jsx(vt,{rowKey:"id",columns:i(j),dataSource:v,pagination:{...l,showSizeChanger:!0,showTotal:w=>c("totalItems",{total:w})},loading:y,onChange:C,scroll:{x:"max-content"}})})]})},yi=({request:e,tableRef:t,...i},r)=>{const[s,o]=f.useState({current:1,pageSize:10}),[c,l]=f.useState(0),{data:d,loading:u,refresh:h}=ee(async()=>{const m=await e({current:s.current,page_size:s.pageSize});return l(m.total),m.data},{refreshDeps:[s]});return f.useImperativeHandle(r,()=>({reload:()=>{h()}})),n.jsx(vt,{rowKey:"id",loading:u,dataSource:d??[],pagination:{...s,total:c,onChange:(m,y)=>{o({current:m,pageSize:y})}},...i,ref:t})},Ks=({actionRef:e,...t})=>{const[i,r]=f.useState();return f.useEffect(()=>{r(f.forwardRef(yi))},[]),i?n.jsx(i,{...t,ref:e}):null},gn=({permission:e,permissions:t=[],checkAll:i=!1,fallback:r=null,children:s})=>{const{hasPermission:o,hasAnyPermission:c,hasAllPermissions:l,isAdmin:d,loading:u}=un();return u?null:d?n.jsx(n.Fragment,{children:s}):e?o(e)?n.jsx(n.Fragment,{children:s}):n.jsx(n.Fragment,{children:r}):t.length>0?(i?l(t):c(t))?n.jsx(n.Fragment,{children:s}):n.jsx(n.Fragment,{children:r}):n.jsx(n.Fragment,{children:s})},qt=e=>{const[t,i]=f.useState(!1),{permission:r,icon:s,tooltip:o,onClick:c,confirm:l,label:d,...u}=e,h=!!u.disabled,[m,y]=f.useState(!1),g=c?async()=>{i(!0);try{await c()}finally{i(!1),y(!1)}}:void 0;let v=n.jsx(I,{type:"link",size:"small",loading:t,icon:s,onClick:l&&!h?void 0:g,...u,children:d&&n.jsx("span",{style:{position:"inherit",top:"-2px"},children:d})});if(l&&!h){const C=async()=>{l.onConfirm?await l.onConfirm():g&&await g()};v=n.jsx(qe,{title:l.title,description:l.description,onConfirm:C,okText:l.okText,cancelText:l.cancelText,children:v})}return o&&(v=h?n.jsx(Pe,{title:o,open:m,onOpenChange:y,children:n.jsx("span",{style:{display:"inline-block",cursor:"not-allowed"},children:v})}):n.jsx(Pe,{title:o,open:m,onOpenChange:y,children:v})),r&&(v=n.jsx(gn,{permission:r,children:v})),v},Xs=({actions:e,maxVisibleItems:t})=>{const{modal:i}=ye.useApp(),r=e.filter(l=>!l.hidden);if(!t||r.length<=t)return n.jsx(n.Fragment,{children:r.map(({key:l,...d})=>n.jsx(qt,{...d},l))});const s=r.slice(0,t-1),c=r.slice(t-1).map(l=>{const{key:d,label:u,icon:h,permission:m,onClick:y,confirm:g,disabled:v,tooltip:C}=l,R={key:d,label:u,icon:h,disabled:v,onClick:async()=>{g?i.confirm({title:g.title,content:g.description,onOk:g.onConfirm||y,okText:g.okText,cancelText:g.cancelText}):y&&await y()}};return m?{...R,label:n.jsx(gn,{permission:m,children:n.jsx("span",{children:u??C})})}:R});return n.jsxs(n.Fragment,{children:[s.map(({key:l,...d})=>n.jsx(qt,{...d},l)),n.jsx(jt,{menu:{items:c},trigger:["click"],children:n.jsx(I,{type:"text",size:"small",icon:n.jsx(Ar,{})})})]})},{Text:bi}=ae,Js=({kind:e,subjectId:t,readOnly:i})=>{const{message:r}=ye.useApp(),{t:s}=O("authorization"),{t:o}=O("common"),[c]=D.useForm(),l=e==="user"?_.authorization.getUserRateLimit:_.authorization.getServiceAccountRateLimit,d=e==="user"?_.authorization.updateUserRateLimit:_.authorization.updateServiceAccountRateLimit,{data:u,loading:h,refresh:m}=ee(()=>l({id:t}),{ready:!!t,refreshDeps:[t,e],onSuccess:j=>{c.setFieldsValue({rate:j.rate,period:j.period||"1m",burst:j.burst,quota:j.quota,enabled:j.enabled!==!1})}}),{run:y,loading:g}=ee(async j=>d({id:t},{...j,clear:!1,inherited:!1,enabled:j.enabled!==!1}),{manual:!0,onSuccess:()=>{r.success(s("rateLimit.saveSuccess",{defaultValue:"Rate limit override saved"})),m()},onError:j=>{r.error(j.message||s("rateLimit.saveFailed",{defaultValue:"Failed to save override"}))}}),{run:v,loading:C}=ee(async()=>d({id:t},{clear:!0,rate:0,burst:0,quota:0,period:"",quota_period:"",enabled:!1,inherited:!0}),{manual:!0,onSuccess:()=>{r.success(s("rateLimit.resetSuccess",{defaultValue:"Override cleared; type default restored"})),m()},onError:j=>{r.error(j.message)}}),{run:A,loading:R}=ee(async()=>e==="user"?_.authorization.resetUserRateLimit({id:t}):_.authorization.resetServiceAccountRateLimit({id:t}),{manual:!0,onSuccess:()=>{r.success(s("rateLimit.resetCountersSuccess",{defaultValue:"Counters reset"}))},onError:j=>{r.error(j.message)}});return n.jsxs(D,{form:c,layout:"vertical",onFinish:y,disabled:i||h,style:{maxWidth:480,marginTop:16},children:[(u==null?void 0:u.inherited)&&n.jsx(De,{type:"info",showIcon:!0,style:{marginBottom:16},message:s("rateLimit.inherited",{defaultValue:"Using the type default. Save to create a subject-specific override."})}),n.jsx(D.Item,{name:"rate",label:s("rateLimit.rate",{defaultValue:"Rate"}),rules:[{required:!0}],children:n.jsx(ot,{min:1,style:{width:"100%"}})}),n.jsx(D.Item,{name:"period",label:s("rateLimit.period",{defaultValue:"Period"}),extra:s("rateLimit.periodHint",{defaultValue:"Examples: 1s, 1m, 1h"}),children:n.jsx(Z,{placeholder:"1m"})}),n.jsx(D.Item,{name:"burst",label:s("rateLimit.burst",{defaultValue:"Burst"}),children:n.jsx(ot,{min:1,style:{width:"100%"}})}),n.jsx(D.Item,{name:"quota",label:s("rateLimit.quota",{defaultValue:"Daily quota (0 = none)"}),children:n.jsx(ot,{min:0,style:{width:"100%"}})}),n.jsx(D.Item,{name:"enabled",label:s("rateLimit.enabled",{defaultValue:"Enabled"}),valuePropName:"checked",extra:s("rateLimit.enabledHint",{defaultValue:"Off: this override is ignored and the type default applies. Use Reset to default to delete the override."}),children:n.jsx(Mr,{})}),!i&&n.jsxs(ne,{children:[n.jsx(I,{type:"primary",htmlType:"submit",loading:g,children:o("save",{defaultValue:"Save"})}),n.jsx(qe,{title:s("rateLimit.resetCountersConfirm",{defaultValue:"Reset rate-limit and quota counters for this subject? They will be able to send requests immediately."}),onConfirm:()=>A(),children:n.jsx(I,{htmlType:"button",icon:n.jsx(Lr,{}),loading:R,children:s("rateLimit.resetCounters",{defaultValue:"Reset counters"})})}),!(u!=null&&u.inherited)&&n.jsx(I,{onClick:()=>v(),loading:C,children:s("rateLimit.resetToDefault",{defaultValue:"Reset to default"})})]}),(u==null?void 0:u.inherited)&&n.jsx(bi,{type:"secondary",children:s("rateLimit.sourceHint",{defaultValue:"Values shown are inherited."})})]})};function Ys({value:e,onChange:t,disabled:i,hasSavedSecret:r=!1,placeholder:s}){const{t:o}=O("common"),[c,l]=f.useState(!r||e!==void 0);return r&&!c?n.jsxs(ne.Compact,{style:{width:"100%"},children:[n.jsx(Z.Password,{disabled:!0,value:"********",style:{flex:1}}),n.jsx(I,{disabled:i,onClick:()=>{l(!0),t==null||t("")},children:o("changeSecret",{defaultValue:"Change"})})]}):n.jsxs(ne,{direction:"vertical",style:{width:"100%"},size:4,children:[n.jsx(Z.Password,{disabled:i,value:e??"",placeholder:s,autoComplete:"new-password",onChange:d=>t==null?void 0:t(d.target.value)}),r&&n.jsx(ae.Link,{onClick:()=>{l(!1),t==null||t(void 0)},children:o("keepSavedSecret",{defaultValue:"Keep saved secret"})})]})}const wi=f.lazy(()=>pn(()=>import("./json-schema-config-form.BLWwpgP_.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23])).then(e=>({default:e.JsonSchemaConfigForm}))),ji=f.lazy(()=>pn(()=>import("./json-schema-config-form.BLWwpgP_.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23])).then(e=>({default:e.JsonSchemaConfigFormItem})));function Gs(e){return n.jsx(f.Suspense,{fallback:n.jsx(Xe,{style:{minHeight:"200px",height:"calc(100vh - 800px)"}}),children:n.jsx(wi,{...e})})}function Zs(e){return n.jsx(f.Suspense,{fallback:n.jsx(Xe,{style:{minHeight:"200px",height:"calc(100vh - 800px)"}}),children:n.jsx(ji,{...e})})}const{Text:Kt}=ae,vi={debug:"default",info:"processing",warn:"warning",error:"error"},Qs=({taskId:e,poll:t})=>{const{t:i}=O("task"),{data:r=[],loading:s}=ee(()=>e?_.tasks.getTaskLogs({id:e}):Promise.reject(new Error("No task id")),{refreshDeps:[e],ready:!!e,pollingInterval:t?2e3:0});return n.jsx(xt,{title:i("logsTitle",{defaultValue:"Task logs"}),size:"small",style:{marginTop:16},children:s&&!r.length?n.jsx("div",{style:{textAlign:"center",padding:24},children:n.jsx(et,{})}):r.length?n.jsx("pre",{style:{margin:0,padding:12,maxHeight:320,overflow:"auto",fontSize:12,background:"var(--ant-colorFillTertiary)",borderRadius:6,whiteSpace:"pre-wrap",wordBreak:"break-all"},children:r.map(o=>n.jsxs("div",{style:{marginBottom:4},children:[n.jsx(Kt,{type:"secondary",style:{fontSize:11},children:o.created_at}),o.level&&n.jsxs(Kt,{type:vi[o.level],style:{marginLeft:8,fontSize:11},children:["[",o.level,"]"]}),n.jsx("div",{style:{display:"inline",marginLeft:8},children:o.message})]},o.id))}):n.jsx(cn,{description:i("noLogs",{defaultValue:"No logs yet."})})})},ki=he(({token:e,css:t})=>({wrap:t`
    width: 100%;
    min-width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    padding: 10px 12px;
    border: 1px solid ${e.colorBorderSecondary};
    border-radius: ${e.borderRadiusLG}px;
    background: ${e.colorFillAlter};
  `,header:t`
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 6px 8px;
    min-width: 0;
    margin-bottom: 4px;
  `,title:t`
    font-weight: 600;
    line-height: 1.4;
    word-break: break-word;
  `,description:t`
    font-size: 13px;
    line-height: 1.45;
    color: ${e.colorTextSecondary};
    word-break: break-word;
  `,toolName:t`
    font-size: 12px;
    font-weight: 400;
    word-break: break-all;
  `,arguments:t`
    .ant-collapse-header {
      padding-inline: 0 !important;
      padding-block: 4px !important;
    }
    .ant-collapse-content-box {
      padding-inline: 0 !important;
      padding-block: 4px 0 !important;
    }
  `,argsPre:t`
    margin: 0;
    max-height: 160px;
    overflow: auto;
    white-space: pre-wrap;
    word-break: break-word;
    font-size: 12px;
    line-height: 1.45;
  `,actions:t`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  `,action:t`
    height: auto;
    min-height: 32px;
    padding-block: 4px;
    padding-inline: 12px;
    white-space: normal;
    text-align: left;
  `}));function Si(e){const t=e.trim();if(!t)return"";try{return JSON.stringify(JSON.parse(t),null,2)}catch{return t}}function Ci(e){const t=e.description;if(typeof t=="string"&&t.trim())return t.trim();try{const i=JSON.parse(e.arguments||"{}");return typeof i.description=="string"?i.description.trim():""}catch{return""}}function yn(e,t){return e?e.id==="approve"?t("chat.hitlExecute",{defaultValue:e.label||"Execute"}):e.id==="reject"?t("chat.hitlDontExecute",{defaultValue:e.label||"Don't execute"}):e.label:""}function Ti(e,t,i){var s;const r=(s=e.options)==null?void 0:s.find(o=>o.id===t);return yn(r,i)||t||"…"}const ea=({card:e,submitting:t=!1,onSelect:i})=>{var A,R;const{t:r}=O("ai"),{styles:s}=ki(),o=Si(e.arguments||""),[c,l]=f.useState(e.selected_option_id||"");f.useEffect(()=>{l(e.selected_option_id||"")},[e.selected_option_id,e.tool_call_id]);const d=c||e.selected_option_id||"",u=((A=e.title)==null?void 0:A.trim())||e.tool_name,h=!!((R=e.title)!=null&&R.trim()&&e.tool_name&&e.title.trim()!==e.tool_name&&e.tool_name!=="ui_choose"),m=e.kind==="choice"||e.tool_name==="ui_choose",y=Ci(e),g=!m&&!!o,v=e.status==="abandoned"||e.status==="decided";let C;return e.status==="abandoned"?C=n.jsx(ae.Text,{type:"secondary",children:r("chat.hitlAbandoned",{defaultValue:"You continued without choosing."})}):v&&d?C=n.jsx(ae.Text,{children:r("chat.hitlChose",{defaultValue:"You chose {{label}}.",label:Ti(e,d,r)})}):v?C=n.jsx(ae.Text,{children:r("chat.hitlChose",{defaultValue:"You chose {{label}}.",label:"…"})}):C=n.jsx("div",{className:s.actions,children:(e.options??[]).map(j=>{const w=d===j.id;return n.jsx(I,{className:s.action,type:w?"primary":"default",loading:t&&w,disabled:t,onClick:()=>{l(j.id),i==null||i(j.id)},children:n.jsxs(Ke,{vertical:!0,align:"flex-start",children:[n.jsx("span",{children:yn(j,r)}),j.description?n.jsx("span",{style:{fontSize:12,fontWeight:400,opacity:.85},children:j.description}):null]})},j.id)})}),n.jsxs("div",{className:s.wrap,children:[n.jsxs("div",{className:s.header,children:[n.jsx("span",{className:s.title,children:u}),h?n.jsx(ae.Text,{className:s.toolName,type:"secondary",code:!0,children:e.tool_name}):null]}),n.jsxs(Ke,{vertical:!0,gap:8,children:[y?n.jsx("div",{className:s.description,children:y}):null,g?n.jsx(Vr,{className:s.arguments,ghost:!0,size:"small",items:[{key:"arguments",label:r("chat.hitlArguments",{defaultValue:"Arguments"}),children:n.jsx("pre",{className:s.argsPre,children:o})}]}):null,C]})]})};function Ri(e){try{return JSON.stringify(JSON.parse(e),null,2)}catch{return e}}const nt=he(({token:e,css:t})=>({root:t`
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
    width: 100%;
    margin-top: 2px;
  `,rootEnd:t`
    align-items: flex-end;
  `,actions:t`
    display: flex;
    align-items: center;
    gap: 2px;
    width: fit-content;
  `,action:t`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: ${e.colorTextSecondary};
    cursor: pointer;
    &:hover {
      background: ${e.colorPrimaryBg};
      color: ${e.colorText};
    }
  `,chevron:t`
    transform: rotate(0deg);
    transition: transform 0.15s ease;
  `,chevronOpen:t`
    transform: rotate(90deg);
  `,rows:t`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    width: 100%;
    &[hidden] {
      display: none;
    }
  `,run:t`
    width: 100%;
    margin: 0;
    color: ${e.colorTextSecondary};
    font-size: 12px;
  `,summary:t`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    max-width: 100%;
    cursor: pointer;
  `,line:t`
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
    max-width: 100%;
    margin: 0;
  `,name:t`
    flex: 0 0 auto;
    color: ${e.colorTextSecondary};
    font-family: ${e.fontFamilyCode};
    font-size: 11px;
  `,title:t`
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    color: ${e.colorText};
    font-weight: 650;
    font-size: 12px;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,status:t`
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    gap: 6px;
    color: ${e.colorTextSecondary};
    font-size: 11px;
    &::before {
      content: '';
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: ${e.colorPrimary};
    }
  `,statusRunning:t`
    color: ${e.colorPrimary};
    &::before {
      animation: chat-tool-pulse 1s ease-in-out infinite;
    }
    @keyframes chat-tool-pulse {
      50% { opacity: 0.35; }
    }
    @media (prefers-reduced-motion: reduce) {
      &::before { animation: none; }
    }
  `,statusFailed:t`
    color: ${e.colorError};
    &::before {
      background: ${e.colorError};
    }
  `,pre:t`
    margin: 4px 0 0;
    white-space: pre-wrap;
    color: ${e.colorText};
    font-size: 12px;
    font-family: ${e.fontFamilyCode};
  `}));function Ii({open:e}){const{styles:t,cx:i}=nt();return n.jsx("svg",{className:i(t.chevron,e&&t.chevronOpen),width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",children:n.jsx("path",{d:"M6 4.5 10 8 6 11.5",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})})}function Ei(){return n.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",children:[n.jsx("rect",{x:"6",y:"6",width:"7",height:"7",rx:"1.4",fill:"none",stroke:"currentColor",strokeWidth:"1.5"}),n.jsx("path",{d:"M10 6V4.2A1.2 1.2 0 0 0 8.8 3H4.2A1.2 1.2 0 0 0 3 4.2v4.6A1.2 1.2 0 0 0 4.2 10H6",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}function Fi(){return n.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",children:n.jsx("path",{d:"M3.5 8.2 6.4 11 12.5 5",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})})}function Xt({call:e}){var d;const{styles:t,cx:i}=nt(),{t:r}=O("ai"),s=e.status==="running"||e.status==="pending",o=e.status==="failed",c=o?r("chat.toolFailed",{defaultValue:"Failed"}):s?r("chat.toolRunning",{defaultValue:"Running"}):r("chat.toolDone",{defaultValue:"Done"}),l=(d=e.title)==null?void 0:d.trim();return n.jsxs(n.Fragment,{children:[n.jsx("code",{className:t.name,children:e.name}),l?n.jsx("span",{className:t.title,title:l,children:l}):null,n.jsx("span",{className:i(t.status,s&&t.statusRunning,o&&t.statusFailed),children:c})]})}function Ai({call:e}){const{styles:t}=nt(),i=e.status==="running"||e.status==="pending";return e.arguments?n.jsx("section",{className:t.run,"aria-busy":i,children:n.jsxs("details",{className:t.run,children:[n.jsx("summary",{className:t.summary,children:n.jsx(Xt,{call:e})}),n.jsx("pre",{className:t.pre,children:Ri(e.arguments)})]})}):n.jsx("section",{className:t.run,"aria-busy":i,children:n.jsx("p",{className:t.line,children:n.jsx(Xt,{call:e})})})}function ta({text:e,tools:t=[],live:i=!1,align:r="start"}){const{styles:s,cx:o}=nt(),{t:c}=O("ai"),[l,d]=f.useState(i),[u,h]=f.useState(!1),m=u?c("chat.copied",{defaultValue:"Copied"}):c("chat.copyMessage",{defaultValue:"Copy message"}),y=l?c("chat.hideToolCalls",{defaultValue:"Hide tool calls"}):c("chat.showToolCalls",{defaultValue:"Show tool calls"});async function g(){try{await Kr(e),h(!0),window.setTimeout(()=>h(!1),1200)}catch{h(!1)}}return!e&&t.length===0?null:n.jsxs("div",{className:o("chat-message-actions",s.root,r==="end"&&s.rootEnd,l&&t.length>0&&"has-tools"),children:[n.jsxs("div",{className:s.actions,children:[e?n.jsx(Pe,{title:m,placement:"bottom",children:n.jsx("button",{type:"button",className:s.action,"aria-label":m,onClick:()=>void g(),children:u?n.jsx(Fi,{}):n.jsx(Ei,{})})}):null,t.length>0?n.jsx(Pe,{title:y,placement:"bottom",children:n.jsx("button",{type:"button",className:s.action,"aria-expanded":l,"aria-label":y,onClick:()=>d(v=>!v),children:n.jsx(Ii,{open:l})})}):null]}),t.length>0?n.jsx("div",{className:o("chat-tool-log",s.rows),hidden:!l,children:t.map(v=>n.jsx(Ai,{call:v},v.id))}):null]})}const Mi=4,Li=1,Vi=4;function Di(e,t){return bn(e,t,"attachment")}function Pi(e,t){return bn(e,t,"skill")}function bn(e,t,i){let r=!1;const s=[];for(const o of e){if(o.type===i&&o.id===t){r=!0;continue}s.push(o)}return r?Ne(s):e}function na(e,t,i){let r="";for(const s of e)s.type==="text"?r+=s.text:s.type==="skill"&&(r+=i(s.id));return r}function Ni(e,t,i){const r=t<0||t>e.length?e.length:t;return{nodes:e.slice(0,r).concat(i,e.slice(r)),caret:r+i.length}}function ut(e,t,i){let r=0;for(const o of e)o.type==="attachment"&&i.get(o.id)===t&&(r+=1);return r<(t==="image"?Mi:t==="audio"?Li:Vi)}function Ne(e){const t=[];for(const i of e){const r=t[t.length-1];if(i.type==="text"&&(r==null?void 0:r.type)==="text"){t[t.length-1]={type:"text",id:r.id,text:r.text+i.text};continue}t.push(i)}return t}const wn=["image/png","image/jpeg","image/webp","image/gif"],Tt=["audio/wav","audio/mpeg","audio/mp4","audio/webm"],zi=["text/plain","text/markdown","text/csv","text/html","text/css","text/javascript","text/x-python","text/x-go","text/x-java-source","text/x-sh","text/x-yaml","text/yaml","text/xml","application/json","application/javascript","application/xml","application/x-yaml","application/toml"],jn=512*1024,_i=256*1024,$i=8*1024*1024-64*1024,We="skill:",yt="domain:";function ce(){const e=globalThis.crypto;return e&&typeof e.randomUUID=="function"?e.randomUUID():`n-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function ge(e,t){return`${e==="skill"?We:yt}${encodeURIComponent(t)}`}function ze(e){const t=e.startsWith(We)?We:e.startsWith(yt)?yt:"";if(!t)return null;try{return{type:t===We?"skill":"domain",value:decodeURIComponent(e.slice(t.length))}}catch{return null}}function vn(e){let t="";for(const i of e)i.type==="text"&&(t+=i.text);return t}function Jt(e,t){return t.some(i=>i.status==="uploading"||i.status==="error")?!1:vn(e).trim()?!0:t.length>0}function ft(e){return new Map(e.map(t=>[t.id,t.kind]))}function Ie(e){var r;let t=e;(t.length===0||((r=t[0])==null?void 0:r.type)!=="text")&&(t=[{type:"text",id:ce(),text:""},...t]);const i=t[t.length-1];return(!i||i.type!=="text")&&(t=[...t,{type:"text",id:ce(),text:""}]),t}function Bi(e){if(e.length===0)return 0;const t=e[e.length-1];return(t==null?void 0:t.type)==="text"&&t.text===""&&e.length>1?e.length-1:e.length}function bt(e,t){const i=t[t.length-1];if(i){const o=e.findIndex(l=>l.id===i.id),c=o>=0?e[o+1]:void 0;if((c==null?void 0:c.type)==="text")return{id:c.id,offset:0}}const r=[...e].reverse().find(o=>o.type==="text");if((r==null?void 0:r.type)==="text")return{id:r.id,offset:r.text.length};const s=e.find(o=>o.type==="text");return{id:(s==null?void 0:s.type)==="text"?s.id:ce(),offset:0}}function ue(e,t,i){let r=Ne(e);if(i.length===0){const l=Ie(r);return{nodes:l,caret:bt(l,[])}}const s=t?r.findIndex(l=>l.id===t.id&&l.type==="text"):-1;let o=Bi(r);if(t&&s>=0){const l=r[s];if((l==null?void 0:l.type)==="text"){const d=Math.max(0,Math.min(t.offset,l.text.length));if(d>0&&d<l.text.length){const u=ce();r=[...r.slice(0,s),{type:"text",id:l.id,text:l.text.slice(0,d)},{type:"text",id:u,text:l.text.slice(d)},...r.slice(s+1)],o=s+1}else d===0?o=s:o=s+1}}const c=Ie(Ne(Ni(r,o,i).nodes));return{nodes:c,caret:bt(c,i)}}function pt(e,t,i){if(!i){const d=Ie(Ne(e));return{nodes:d,caret:bt(d,[])}}const r=t?e.findIndex(d=>d.id===t.id&&d.type==="text"):-1;if(!t||r<0){const d=Ie(Ne(e)),u=d.length-1,h=d[u];if((h==null?void 0:h.type)==="text"){const m=d.slice(),y={type:"text",id:h.id,text:h.text+i};return m[u]=y,{nodes:m,caret:{id:h.id,offset:y.text.length}}}return ue(d,null,[{type:"text",id:ce(),text:i}])}const s=e[r];if((s==null?void 0:s.type)!=="text")return ue(e,null,[{type:"text",id:ce(),text:i}]);const o=Math.max(0,Math.min(t.offset,s.text.length)),c=e.slice(),l={type:"text",id:s.id,text:s.text.slice(0,o)+i+s.text.slice(o)};return c[r]=l,{nodes:Ie(c),caret:{id:s.id,offset:o+i.length}}}function Yt(e,t,i){const r=e.findIndex(d=>d.id===t.id&&d.type==="text"),s=r>=0?e[r]:void 0;if(!s||s.type!=="text")return ue(e,null,i);const o=s.text.slice(0,t.start),c=s.text.slice(t.end),l=e.map((d,u)=>u===r?{type:"text",id:s.id,text:o+c}:d);return ue(l,{id:s.id,offset:o.length},i)}function Oi(e,t){if(!t)return null;const i=e.findIndex(u=>u.id===t.id&&u.type==="text"),r=i>=0?e[i]:void 0;if(!r||r.type!=="text")return null;const s=Math.max(0,Math.min(t.offset,r.text.length)),o=r.text.slice(0,s),c=/(?:^|\s)@([^\s@]*)$/.exec(o);if(!c)return null;const l=c[1]??"",d=o.length-l.length-1;return d===0&&i>0?null:{id:r.id,start:d,end:s,query:l}}function Ui(e,t){const i=e.findIndex(d=>d.id===t&&d.type!=="text"),r=i>=0?e[i]:void 0;if(!r||r.type==="text")return{nodes:e,caret:null};const s=e[i-1],o=r.type==="attachment"?Di(e,t):Pi(e,t),c=Ie(o);if((s==null?void 0:s.type)==="text")return{nodes:c,caret:{id:s.id,offset:s.text.length}};const l=c.find(d=>d.type==="text");return{nodes:c,caret:(l==null?void 0:l.type)==="text"?{id:l.id,offset:0}:null}}function Hi(e){const t=[];for(const i of e){if(i.type!=="skill")continue;const r=ze(i.id);(r==null?void 0:r.type)==="domain"&&t.push(r.value)}return t}function ra(e,t){const i=Hi(e);if(i.length===t.length&&i.every((o,c)=>o===t[c]))return e;const r=e.filter(o=>{var c;return o.type!=="skill"?!0:((c=ze(o.id))==null?void 0:c.type)!=="domain"}),s=t.map(o=>({type:"skill",id:ge("domain",o)}));return ue(r,null,s).nodes}function ia(e){const t=e.filter(r=>r.type==="skill"),i=[{type:"text",id:ce(),text:""}];return ue(i,null,t).nodes}function Gt(e,t,i){const r=ge(t,i);return e.some(s=>s.type==="skill"&&s.id===r)}function Je(e){return wn.includes(e)}function Ye(e){return Tt.includes(e)}function Ge(e){return zi.includes(e)}const Wi={".wav":"audio/wav",".mp3":"audio/mpeg",".mp4":"audio/mp4",".m4a":"audio/mp4",".webm":"audio/webm"},qi={".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".gif":"image/gif"},_e={".txt":"text/plain",".log":"text/plain",".md":"text/markdown",".markdown":"text/markdown",".csv":"text/csv",".html":"text/html",".htm":"text/html",".css":"text/css",".js":"text/javascript",".mjs":"text/javascript",".cjs":"text/javascript",".ts":"text/plain",".tsx":"text/plain",".jsx":"text/javascript",".json":"application/json",".yaml":"text/yaml",".yml":"text/yaml",".ini":"text/plain",".toml":"application/toml",".xml":"application/xml",".py":"text/x-python",".go":"text/x-go",".java":"text/x-java-source",".sh":"text/x-sh",".bash":"text/x-sh"},Ki=Object.keys(_e).join(",");function Rt(e){var o;let t=((o=(e.type??"").split(";",1)[0])==null?void 0:o.trim().toLowerCase())??"";if((t==="video/webm"||t==="audio/webm")&&(t="audio/webm"),(t==="video/mp4"||t==="audio/mp4")&&(t="audio/mp4"),t==="audio/wave"&&(t="audio/wav"),Je(t)||Ye(t)||Ge(t)||t.startsWith("image/")||t.startsWith("audio/"))return t;const i=(e.name??"").toLowerCase(),r=i.lastIndexOf(".");if(r<0)return t;const s=i.slice(r);return Wi[s]??qi[s]??_e[s]??t}function kn(e){return Je(e)||e.startsWith("image/")?"image":Ye(e)||e.startsWith("audio/")?"audio":Ge(e)||Object.values(_e).includes(e)?"file":null}function Sn(e,t,i,r){const s=Rt(e);return Je(s)||s.startsWith("image/")?r.image_in?Je(s)?e.size>$i?"image-size":ut(t,"image",i)?null:"image-count":"image-type":"image-disabled":Ye(s)||s.startsWith("audio/")?r.audio_in?Ye(s)?e.size>jn?"audio-size":ut(t,"audio",i)?null:"audio-count":"audio-type":"audio-disabled":Ge(s)||Object.values(_e).includes(s)?!Ge(s)&&!Object.values(_e).includes(s)?"file-type":e.size>_i?"file-size":ut(t,"file",i)?null:"file-count":"unsupported"}function Zt(e,t,i,r){let s=t;const o=new Map(i),c=[],l=[];return e.forEach((d,u)=>{const h=Sn(d,s,o,r);if(h){l.includes(h)||l.push(h);return}const m=Rt(d),y=kn(m)??"file",g=`pending-${u}`;s=[...s,{type:"attachment",id:g}],o.set(g,y),c.push(d)}),{accepted:c,reasons:l}}function Xi(e,t){const i=t.trim().toLowerCase();return i?e.filter(r=>r.label.toLowerCase().includes(i)):[...e]}function Ji(e,t,i){const r=[],s=[],o=[];for(const c of e){if(c.type==="text"){c.text&&r.push({type:"text",text:c.text});continue}if(c.type==="attachment"){const u=t.find(h=>h.id===c.id);if(!(u!=null&&u.fileId))continue;r.push({type:u.kind,file_id:u.fileId,mime:u.mime,name:u.name});continue}const l=ze(c.id);if(!l)continue;const d=i(c.id);r.push({type:"skill",skill_type:l.type,id:l.value,name:d}),l.type==="skill"?s.push(l.value):o.push(l.value)}return{parts:r,skillIds:s,domains:o}}async function Yi(){const e=await navigator.mediaDevices.getDisplayMedia({video:!0}),t=document.createElement("video");t.srcObject=e,await t.play();const i=document.createElement("canvas");return i.width=t.videoWidth,i.height=t.videoHeight,i.getContext("2d").drawImage(t,0,0),e.getTracks().forEach(r=>r.stop()),i}function Gi(e,t){const i=document.createElement("canvas");return i.width=t.w,i.height=t.h,i.getContext("2d").drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w,t.h),new Promise((r,s)=>{i.toBlob(o=>o?r(o):s(new Error("Failed to crop screenshot")),"image/png")})}function Zi(e){return e.some(t=>t.type==="text"&&t.text.trim().length>0)}function Ze(e=typeof window<"u"?window:{}){return e.isSecureContext?typeof e.SpeechRecognition=="function"||typeof e.webkitSpeechRecognition=="function":!1}function Cn(e){var t;return((t=e.split(";",1)[0])==null?void 0:t.trim().toLowerCase())??""}function Qi(e){const t=[];return e.speechSupported&&e.transcript.trim()&&t.push("transcribe"),e.audioIn&&e.audioFile&&e.canAcceptAudio&&t.push("send-voice"),t}const es=6e4,ts=24e3,ns=["audio/webm","audio/mp4","audio/wav","audio/mpeg"];function rs(){if(!(typeof MediaRecorder>"u"||typeof MediaRecorder.isTypeSupported!="function"))return ns.find(e=>MediaRecorder.isTypeSupported(e))}function is(e){return e.includes("mp4")?"mp4":e.includes("mpeg")||e.includes("mp3")?"mp3":e.includes("wav")?"wav":"webm"}function ss(){if(typeof window>"u"||!Ze(window))return null;const e=window,t=e.SpeechRecognition||e.webkitSpeechRecognition;return t?new t:null}function as(e,t){if(e.size<1||e.size>jn)return null;const i=Cn(e.type||t);return Tt.includes(i)?new File([e],`voice.${is(i)}`,{type:i}):null}function os({audioIn:e,lang:t,onAutoStop:i}){const[r,s]=f.useState(!1),o=f.useRef(!1),c=f.useRef(null),l=f.useRef(null),d=f.useRef([]),u=f.useRef("audio/webm"),h=f.useRef(null),m=f.useRef(""),y=f.useRef(null),g=f.useRef(null),v=f.useRef(!1),C=f.useRef(i);C.current=i;const A=f.useRef(e);A.current=e;const R=f.useRef(t);R.current=t;const j=typeof window<"u"&&Ze(window),w=()=>{y.current&&(clearTimeout(y.current),y.current=null)},T=()=>{var V,$;(V=h.current)==null||V.abort(),h.current=null;const E=l.current;if(l.current=null,E&&E.state!=="inactive")try{E.stop()}catch{}($=c.current)==null||$.getTracks().forEach(U=>U.stop()),c.current=null},F=f.useCallback(E=>{w(),o.current=!1,s(!1);const V=g.current;return g.current=null,V==null||V(E),E},[]),Y=f.useCallback(async()=>{var U,fe;const E=m.current.trim(),V=l.current;let $=null;V&&V.state!=="inactive"&&($=await new Promise(B=>{V.onstop=()=>{const X=new Blob(d.current,{type:u.current});d.current=[],B(as(X,u.current))};try{V.stop()}catch{B(null)}}));try{(U=h.current)==null||U.stop()}catch{}return h.current=null,(fe=c.current)==null||fe.getTracks().forEach(B=>B.stop()),c.current=null,l.current=null,!E&&!$?{transcript:"",audioFile:null,error:"empty"}:{transcript:E,audioFile:$}},[]),k=f.useRef(!1),S=f.useCallback(async()=>{if(!o.current||k.current)return{transcript:"",audioFile:null,error:"empty"};k.current=!0,v.current=!1;try{const E=await Y();return F(E)}finally{k.current=!1}},[Y,F]),Q=f.useCallback(()=>{v.current=!0,w(),g.current=null,T(),d.current=[],m.current="",o.current=!1,s(!1)},[]),re=f.useCallback(async()=>{var U,fe;if(o.current)return;v.current=!1,m.current="",d.current=[];const E=A.current,V=Ze(window);if(!E&&!V)return;let $=null;if(E){try{$=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{const X={transcript:"",audioFile:null,error:"permission"};(U=C.current)==null||U.call(C,X);return}if(v.current){$.getTracks().forEach(X=>X.stop());return}c.current=$;const B=rs()??"audio/webm";u.current=B;try{const X={audioBitsPerSecond:ts};MediaRecorder.isTypeSupported(B)&&(X.mimeType=B);const W=new MediaRecorder($,X);u.current=Cn(W.mimeType||B),W.ondataavailable=de=>{de.data.size>0&&d.current.push(de.data)},W.start(250),l.current=W}catch{$.getTracks().forEach(W=>W.stop()),c.current=null;const X={transcript:"",audioFile:null,error:"record"};(fe=C.current)==null||fe.call(C,X);return}}if(V){const B=ss();if(B){B.continuous=!0,B.interimResults=!0,B.lang=R.current||"en-US",B.onresult=X=>{var de,te;let W="";for(let ie=0;ie<X.results.length;ie+=1)W+=((te=(de=X.results[ie])==null?void 0:de[0])==null?void 0:te.transcript)??"";m.current=W.trim()},B.onerror=()=>{};try{B.start(),h.current=B}catch{h.current=null}}}o.current=!0,s(!0),w(),y.current=setTimeout(()=>{(async()=>{var B;if(!(!o.current||k.current)){k.current=!0;try{const X=await Y(),W=F(X);(B=C.current)==null||B.call(C,W)}finally{k.current=!1}}})()},es)},[Y,F]);return f.useEffect(()=>()=>{w(),T()},[]),{supportedSpeech:j,recording:r,start:re,stop:S,cancel:Q}}const It="​",ls=he(({token:e,css:t})=>({shell:t`
    width: 100%;
    border: 1px solid ${e.colorBorder};
    border-radius: ${e.borderRadiusLG}px;
    background: ${e.colorBgContainer};
    padding: 8px 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    &:focus-within {
      border-color: ${e.colorPrimary};
    }
  `,drag:t`
    border-color: ${e.colorPrimary};
    background: ${e.colorPrimaryBg};
  `,editorWrap:t`
    position: relative;
  `,placeholder:t`
    position: absolute;
    top: 0;
    left: 0;
    color: ${e.colorTextPlaceholder};
    pointer-events: none;
    line-height: 1.6;
  `,editor:t`
    min-height: 48px;
    outline: none;
    white-space: pre-wrap;
    word-break: break-word;
    line-height: 1.6;
  `,text:t`
    white-space: pre-wrap;
    vertical-align: middle;
  `,chip:t`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin: 0 2px;
    padding: 1px 6px;
    min-height: 22px;
    border-radius: 999px;
    background: ${e.colorFillSecondary};
    vertical-align: middle;
    line-height: 18px;
    box-sizing: border-box;
    user-select: none;
    &[data-kind='audio'],
    &[data-kind='image'] {
      cursor: pointer;
    }
    &[data-status='error'] {
      background: ${e.colorErrorBg};
      color: ${e.colorError};
    }
  `,previewMask:t`
    position: fixed;
    inset: 0;
    z-index: 1100;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background: rgba(0, 0, 0, 0.72);
    cursor: zoom-out;
  `,previewImage:t`
    max-width: min(96vw, 1280px);
    max-height: 92vh;
    object-fit: contain;
    border-radius: 8px;
    box-shadow: ${e.boxShadowSecondary};
    cursor: default;
  `,chipLabel:t`
    display: inline-block;
    line-height: 18px;
    font-size: 13px;
  `,inlineThumb:t`
    width: 16px;
    height: 16px;
    object-fit: cover;
    border-radius: 3px;
    display: block;
    flex: none;
  `,chipButton:t`
    border: 0;
    background: transparent;
    padding: 0 2px;
    cursor: pointer;
    color: inherit;
    line-height: 18px;
    font-size: 13px;
  `,menu:t`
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
    border: 1px solid ${e.colorBorderSecondary};
    border-radius: ${e.borderRadius}px;
    background: ${e.colorBgElevated};
    box-shadow: ${e.boxShadowSecondary};
  `,menuItem:t`
    display: flex;
    align-items: center;
    gap: 6px;
    width: 100%;
    text-align: start;
    border: 0;
    background: transparent;
    border-radius: ${e.borderRadiusSM}px;
    padding: 6px 8px;
    cursor: pointer;
    color: ${e.colorText};
    &[data-active='true'] {
      background: ${e.colorPrimaryBg};
    }
  `,empty:t`
    padding: 6px 8px;
    color: ${e.colorTextSecondary};
  `,micRecording:t`
    color: ${e.colorError} !important;
  `,voicePanel:t`
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 140px;
  `,frame:t`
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
  `,hint:t`
    margin-bottom: 8px;
    color: ${e.colorTextSecondary};
  `}));function cs(e){const t=Array.from(e.files);if(t.length>0)return t;const i=[];for(const r of Array.from(e.items)){if(r.kind!=="file")continue;const s=r.getAsFile();s&&i.push(s)}return i}function ds(e){const t=[],i=[];for(const r of e)r.type.startsWith("image/")?t.push(r):i.push(r);return[...t,...i]}function Qe(e){return e.split(It).join("")}function Et(e){return Qe(e.textContent??"")}function us(e,t){e.textContent=t.length===0?It:t}function je(e){var l;const t=window.getSelection();if(!t||t.rangeCount===0)return null;const i=t.getRangeAt(0);if(!e.contains(i.startContainer))return null;if(i.startContainer===e){const d=e.childNodes[i.startOffset],u=e.childNodes[i.startOffset-1],h=((l=d==null?void 0:d.dataset)==null?void 0:l.nodeType)==="text"?d:u;return!h||h.nodeType!==Node.ELEMENT_NODE||!h.dataset.nodeId||h.dataset.nodeType!=="text"?null:{id:h.dataset.nodeId,offset:h===u?Et(h).length:0}}const r=i.startContainer.nodeType===Node.ELEMENT_NODE?i.startContainer:i.startContainer.parentElement,s=r==null?void 0:r.closest("[data-node-id]");if(!s||!e.contains(s))return null;const o=s.getAttribute("data-node-id");if(!o)return null;if(s.getAttribute("data-node-type")!=="text"){const d=s.nextElementSibling,u=d==null?void 0:d.getAttribute("data-node-id");return(d==null?void 0:d.getAttribute("data-node-type"))==="text"&&u?{id:u,offset:0}:null}const c=i.cloneRange();return c.selectNodeContents(s),c.setEnd(i.startContainer,i.startOffset),{id:o,offset:Qe(c.toString()).length}}function Qt(e,t){const i=e.querySelector(`[data-node-id="${CSS.escape(t.id)}"]`);if(!i)return;const r=window.getSelection();if(!r)return;const s=document.createRange();if(i.getAttribute("data-node-type")==="text"){const o=i.firstChild;if(!o)return;const c=o.textContent??"";let l=0,d=0;for(;d<c.length&&l<t.offset;d+=1)c[d]!==It&&(l+=1);s.setStart(o,d),s.collapse(!0)}else s.setStartAfter(i),s.collapse(!0);r.removeAllRanges(),r.addRange(s)}function fs(e,t){if(e.childNodes.length!==t.length)return!1;for(let i=0;i<t.length;i+=1){const r=e.childNodes[i];if((r==null?void 0:r.nodeType)!==Node.ELEMENT_NODE)return!1;const s=r,o=t[i];if(!o||s.dataset.nodeId!==o.id||s.dataset.nodeType!==o.type||o.type==="text"&&Et(s)!==o.text)return!1}return!0}function ps(e,t){var o;const i=[];let r="";const s=()=>{r&&(i.push({type:"text",id:ce(),text:r}),r="")};for(const c of Array.from(e.childNodes)){if(c.nodeType===Node.TEXT_NODE){r+=Qe(c.textContent??"");continue}if(c.nodeType!==Node.ELEMENT_NODE)continue;const l=c,d=l.dataset.nodeType,u=l.dataset.nodeId;if((d==="attachment"||d==="skill")&&u){s();const h=t.find(m=>m.id===u&&m.type===d);h&&i.push(h);continue}if(d==="text"&&u){s(),i.push({type:"text",id:u,text:Et(l)});continue}r+=Qe(l.innerText??"")}return s(),i.length===0?[{type:"text",id:((o=t.find(c=>c.type==="text"))==null?void 0:o.id)??ce(),text:""}]:i}function en(e){return e.map(t=>`${t.type}:${t.id}`).join("|")}function tn(e,t,i){return JSON.stringify({nodes:e.nodes,attachments:e.attachments.map(r=>({id:r.id,name:r.name,status:r.status,error:r.error??"",kind:r.kind,preview:r.previewUrl??""})),names:t,labelMark:i})}function ms(e,t){if(typeof e=="string"&&e)return e;if(e instanceof Error&&e.message)return e.message;if(e&&typeof e=="object"){const i=e;if(typeof i.err=="string"&&i.err)return i.err;if(typeof i.message=="string"&&i.message)return i.message}return t}function hs(e){return e instanceof DOMException&&(e.name==="NotAllowedError"||e.name==="AbortError"||e.name==="NotFoundError")}function xs(e,t){switch(e){case"image-type":return t("chat.imageTypeRejected",{defaultValue:"Only PNG, JPEG, WebP, and GIF images can be added."});case"audio-type":return t("chat.audioTypeRejected",{defaultValue:"Only WAV, MP3, MP4, and WebM audio can be added."});case"audio-size":return t("chat.audioSizeRejected",{defaultValue:"Audio files must be 512KB or smaller."});case"image-size":return t("chat.imageSizeRejected",{defaultValue:"Images must be 8MB or smaller. Choose a smaller image."});case"image-count":return t("chat.imageCountRejected",{defaultValue:"A message can include at most 4 images."});case"audio-count":return t("chat.audioCountRejected",{defaultValue:"A message can include at most 1 audio file."});case"file-type":return t("chat.textFileTypeRejected",{defaultValue:"Only text and code files such as TXT, Markdown, JSON, YAML, CSV, and source files can be added."});case"file-size":return t("chat.textFileSizeRejected",{defaultValue:"Text files must be 256KB or smaller."});case"file-count":return t("chat.textFileCountRejected",{defaultValue:"A message can include at most 4 text files."});case"image-disabled":return t("chat.imageDisabled",{defaultValue:"This model does not accept images."});case"audio-disabled":return t("chat.audioDisabled",{defaultValue:"This model does not accept audio."});default:return t("chat.fileTypeRejected",{defaultValue:"This file type is not supported. Use a PNG, JPEG, WebP, or GIF image, a WAV, MP3, MP4, or WebM audio file, or a text/code file."})}}const sa=({capabilities:e,skills:t,domains:i,value:r,onChange:s,onSend:o,loading:c,onCancel:l,className:d})=>{const{t:u,i18n:h}=O("ai"),{styles:m}=ls(),y=f.useRef(null),g=f.useRef(null),v=f.useRef(null),C=f.useRef(null),A=f.useRef(null),R=f.useRef(null),j=f.useRef(r),w=f.useRef(""),T=f.useRef(null),F=f.useRef(null),Y=f.useRef(0),k=f.useRef(null),S=f.useRef(null),Q=f.useRef(null),re=f.useRef(!1),E=f.useRef(!0),V=f.useRef(!1);j.current=r;const[$,U]=f.useState(null),[fe,B]=f.useState(!1),[X,W]=f.useState(null),[de,te]=f.useState(null),[ie,M]=f.useState(null),[K,Fe]=f.useState(!1),[En,Fn]=f.useState(!1),[Ae,Me]=f.useState(null),[se,xe]=f.useState(null),rt=a=>{var x;const p=ze(a);return p?p.type==="domain"?p.value:((x=t.find(b=>b.id===p.value))==null?void 0:x.name)??p.value:a},Be=f.useRef(rt);Be.current=rt;const q=f.useMemo(()=>({remove:u("chat.removeAttachment",{defaultValue:"Remove"}),play:u("chat.playAudio",{defaultValue:"Play"}),pause:u("chat.pauseAudio",{defaultValue:"Pause"}),retry:u("chat.retryAttachment",{defaultValue:"Retry"}),uploadFailed:u("chat.attachmentUploadFailed",{defaultValue:"Failed to upload the attachment."}),missingFile:u("chat.attachmentMissing",{defaultValue:"The attachment file is missing."}),screenshotFailed:u("chat.screenshotFailed",{defaultValue:"Could not capture the screen."}),cropFailed:u("chat.screenshotCropFailed",{defaultValue:"Could not crop the screenshot."}),holdToTalk:u("chat.holdToTalk",{defaultValue:"Hold to talk"}),voiceTranscribe:u("chat.voiceTranscribe",{defaultValue:"Transcribe"}),voiceSend:u("chat.voiceSend",{defaultValue:"Send voice"}),voiceCancel:u("chat.voiceCancel",{defaultValue:"Cancel"}),voicePermissionDenied:u("chat.voicePermissionDenied",{defaultValue:"Microphone permission denied."}),voiceRecordFailed:u("chat.voiceRecordFailed",{defaultValue:"Could not record audio."}),voiceEmpty:u("chat.voiceEmpty",{defaultValue:"No speech detected."}),voiceAudioBlocked:u("chat.voiceAudioBlocked",{defaultValue:"Cannot add another audio clip to this message."})}),[u]),Ft=u("chat.inputPlaceholder"),An=!r.nodes.some(a=>a.type!=="text")&&!vn(r.nodes).trim(),Mn=Jt(r.nodes,r.attachments)&&!K,it=Ze(),Ln=!Zi(r.nodes)&&(e.audio_in||it)&&!c&&!K,At=`${q.remove}|${q.play}|${q.pause}|${q.retry}`,st=tn(r,r.nodes.filter(a=>a.type==="skill").map(a=>rt(a.id)),At),Vn=f.useMemo(()=>{const a=[];if(e.image_in){const b=u("chat.uploadImage",{defaultValue:"Upload image"});a.push({key:"upload-image",label:b,display:b,run:"image"})}if(e.audio_in){const b=u("chat.uploadAudio",{defaultValue:"Upload audio"});a.push({key:"upload-audio",label:b,display:b,run:"audio"})}if(e.image_in){const b=u("chat.screenshot",{defaultValue:"Screenshot"});a.push({key:"screenshot",label:b,display:b,run:"screenshot"})}{const b=u("chat.uploadTextFile",{defaultValue:"Insert text file"});a.push({key:"upload-file",label:b,display:b,run:"file"})}const p=u("chat.skill",{defaultValue:"Skill"}),x=u("chat.skillDomain",{defaultValue:"Skill domain"});for(const b of t)a.push({key:ge("skill",b.id),label:b.name,display:n.jsxs(n.Fragment,{children:[n.jsx(me,{children:p}),b.name]}),run:"skill",skillType:"skill",skillValue:b.id});for(const b of i)a.push({key:ge("domain",b),label:b,display:n.jsxs(n.Fragment,{children:[n.jsx(me,{children:x}),b]}),run:"skill",skillType:"domain",skillValue:b});return a},[e.audio_in,e.image_in,i,t,u]),Ce=$?Xi(Vn,$.mention.query):[],Mt=$&&Ce.length>0?Math.min($.active,Ce.length-1):0;f.useEffect(()=>(E.current=!0,()=>{var a;E.current=!1,(a=k.current)==null||a.pause()}),[]),f.useEffect(()=>{S.current=de},[de]),f.useEffect(()=>{if(!ie)return;const a=p=>{p.key==="Escape"&&M(null)};return window.addEventListener("keydown",a),()=>window.removeEventListener("keydown",a)},[ie]),f.useLayoutEffect(()=>{const a=y.current;if(!a)return;if(w.current===st&&a.childNodes.length>0){T.current&&(Qt(a,T.current),T.current=null);return}const p=a===document.activeElement||a.contains(document.activeElement),x=T.current??(p?je(a):null);T.current=null,gs(a,j.current,Be.current,m,q),w.current=st,x&&Qt(a,x)},[q,st,m]),f.useEffect(()=>{const a=y.current;a&&(a.contentEditable=K?"false":"true")},[K]),f.useEffect(()=>{if(!$)return;const a=p=>{var x;(x=g.current)!=null&&x.contains(p.target)||U(null)};return document.addEventListener("mousedown",a),()=>document.removeEventListener("mousedown",a)},[$]);const be=(a,p)=>{T.current=p,w.current="",s(a)},Lt=a=>{const p=y.current,x=Oi(a,p?je(p):null);U(b=>x?b&&b.mention.id===x.id&&b.mention.start===x.start&&b.mention.end===x.end&&b.mention.query===x.query?b:{mention:x,active:0}:null)},Dn=a=>{var p;a&&S.current!==a||((p=k.current)==null||p.pause(),S.current=null,te(null))},Pn=a=>{const p=j.current.attachments.find(x=>x.id===a);!p||p.kind!=="audio"||(Q.current&&(clearTimeout(Q.current),Q.current=null),k.current&&S.current===a&&(k.current.pause(),k.current.currentTime=0),S.current=null,te(null))},Nn=a=>{const p=j.current.attachments.find(x=>x.id===a);!p||p.kind!=="image"||!p.previewUrl||M({src:p.previewUrl,name:p.name})},Vt=a=>{a!=null&&a.previewUrl&&(URL.revokeObjectURL(a.previewUrl),Dn(a.id))},Oe=a=>{if(re.current)return;const p=j.current,x=p.attachments.find(L=>L.id===a);Vt(x);const b=Ui(p.nodes,a);b.nodes!==p.nodes&&(be({nodes:b.nodes,attachments:p.attachments.filter(L=>L.id!==a)},b.caret),U(null))},zn=a=>{var b;const p=j.current.attachments.find(L=>L.id===a);if(!(p!=null&&p.previewUrl)||p.kind!=="audio")return;if(S.current===a&&k.current){k.current.pause(),S.current=null,te(null);return}(b=k.current)==null||b.pause();const x=new Audio(p.previewUrl);k.current=x,S.current=a,te(a),x.onended=()=>{S.current===a&&(S.current=null,te(null))},x.play().catch(()=>{S.current===a&&(S.current=null,te(null))})},_n=a=>{const p=j.current;s({...p,attachments:p.attachments.map(x=>x.id===a?{...x,status:"ready",error:void 0}:x)})},Dt=a=>{W(a.length===0?null:a.map(p=>xs(p,u)).join(" "))},Te=(a,p,x="")=>{const b=j.current,L=p?null:y.current?je(y.current):null,P=Zt(a,b.nodes,ft(b.attachments),e);Dt(P.reasons);let N=b.nodes,z=L;if(x){const J=pt(N,L,x);N=J.nodes,z=J.caret}if(P.accepted.length===0){if(!x)return;be({...b,nodes:N},z),U(null);return}const G=P.accepted.map(J=>{const Ue=Rt(J),He=kn(Ue)??"file";return{id:ce(),kind:He,name:J.name||(He==="image"?"image":He==="audio"?"audio":"file"),mime:Ue,file:J.type===Ue?J:new File([J],J.name,{type:Ue}),previewUrl:He==="file"?void 0:URL.createObjectURL(J),status:"ready"}}),H=G.map(J=>({type:"attachment",id:J.id})),le=p&&!x?Yt(N,p,H):ue(N,z,H);be({nodes:le.nodes,attachments:[...b.attachments,...G]},le.caret),U(null)},$n=(a,p)=>{const x=j.current,b=ge(a,p);if(Gt(x.nodes,a,p)){Oe(b);return}const L=ue(x.nodes,null,[{type:"skill",id:b}]);be({...x,nodes:L.nodes},L.caret)},Bn=(a,p,x)=>{if(Gt(j.current.nodes,p,x)){U(null);return}const b=Yt(j.current.nodes,a,[{type:"skill",id:ge(p,x)}]);be({...j.current,nodes:b.nodes},b.caret),U(null)},On=(a,p)=>{F.current=p;const x=a==="image"?v.current:a==="audio"?C.current:A.current;x&&(x.value="",x.click(),U(null))},Un=async a=>{U(null);try{const p=await Yi();if(!E.current||p.width<1||p.height<1)return;F.current=a,Me({canvas:p,rect:{x:0,y:0,w:p.width,h:p.height}})}catch(p){F.current=null,!hs(p)&&E.current&&W(q.screenshotFailed)}},Hn=async()=>{const a=Ae;if(!a||a.rect.w<1||a.rect.h<1)return;const p=F.current;F.current=null;try{const x=await Gi(a.canvas,a.rect);if(!E.current)return;Me(null);const b=new File([x],"screenshot.png",{type:"image/png"});Te([b],p)}catch{if(!E.current)return;Me(null),W(q.cropFailed)}},Wn=()=>{F.current=null,Me(null)},Pt=f.useCallback(a=>{if(!E.current||V.current)return;if(a.error==="permission"){V.current=!0,W(q.voicePermissionDenied),xe(null);return}if(a.error==="record"){V.current=!0,W(q.voiceRecordFailed),xe(null);return}const p=j.current,x=!!a.audioFile&&!Sn(a.audioFile,p.nodes,ft(p.attachments),e),b=Qi({speechSupported:it,audioIn:e.audio_in,transcript:a.transcript,audioFile:a.audioFile,canAcceptAudio:x});if(b.length===0){V.current=!0,a.audioFile&&e.audio_in&&!x?W(q.voiceAudioBlocked):W(q.voiceEmpty),xe(null);return}V.current=!0,W(null),xe({actions:b,transcript:a.transcript,audioFile:a.audioFile})},[e,q.voiceAudioBlocked,q.voiceEmpty,q.voicePermissionDenied,q.voiceRecordFailed,it]),Le=os({audioIn:e.audio_in,lang:h.language||"en-US",onAutoStop:Pt}),at=async a=>{if(c||re.current)return;const p=a??j.current;if(!Jt(p.nodes,p.attachments))return;U(null),xe(null);const x=p.attachments.filter(P=>!P.fileId);let b=p;const L=(P,N)=>{b={...b,attachments:b.attachments.map(z=>z.id===P?{...z,...N}:z)},E.current&&s(b)};for(const P of x)if(!P.file){L(P.id,{status:"error",error:q.missingFile});return}if(x.length>0){re.current=!0,Fe(!0);for(const P of x)L(P.id,{status:"uploading",error:void 0});for(const P of x)try{const N=await _.ai.uploadChatAttachment({},P.file);if(!(N!=null&&N.id))throw new Error(q.uploadFailed);L(P.id,{fileId:N.id,status:"ready",error:void 0})}catch(N){L(P.id,{status:"error",error:ms(N,q.uploadFailed)}),re.current=!1,E.current&&Fe(!1);return}re.current=!1,E.current&&Fe(!1)}E.current&&(j.current=b,o(Ji(b.nodes,b.attachments,Be.current)))},we=()=>{V.current=!1,xe(null),Le.cancel()},qn=()=>{if(!(se!=null&&se.transcript.trim())){we();return}const a=y.current,p=pt(j.current.nodes,a?je(a):null,se.transcript.trim());be({...j.current,nodes:p.nodes},p.caret),we()},Kn=async()=>{const a=se==null?void 0:se.audioFile;if(!a){we();return}const p=j.current,x=Zt([a],p.nodes,ft(p.attachments),e);if(x.accepted.length===0){Dt(x.reasons),we();return}const b=x.accepted[0],L={id:ce(),kind:"audio",name:b.name||"voice",mime:b.type,file:b,previewUrl:URL.createObjectURL(b),status:"ready"},P=ue(p.nodes,null,[{type:"attachment",id:L.id}]),N={nodes:P.nodes,attachments:[...p.attachments,L]};j.current=N,T.current=P.caret,s(N),V.current=!1,xe(null),await at(N)},Xn=a=>{a.button!==0||c||K||Le.recording||(a.preventDefault(),V.current=!1,xe(null),a.currentTarget.setPointerCapture(a.pointerId),Le.start())},Nt=a=>{a.button===0&&(a.currentTarget.hasPointerCapture(a.pointerId)&&a.currentTarget.releasePointerCapture(a.pointerId),!V.current&&(async()=>{const p=await Le.stop();V.current||Pt(p)})())},Jn=()=>{const a=y.current;if(!a||re.current)return;const p=j.current,x=ps(a,p.nodes),b=z=>z.filter(G=>G.type==="skill").map(G=>Be.current(G.id));if(en(p.nodes)===en(x)&&fs(a,x)){const z={nodes:x,attachments:p.attachments};w.current=tn(z,b(x),At),s(z),Lt(x);return}const L=ue(x,null,[]).nodes;p.attachments.filter(z=>!L.some(G=>G.type==="attachment"&&G.id===z.id)).forEach(Vt);const N={nodes:L,attachments:p.attachments.filter(z=>L.some(G=>G.type==="attachment"&&G.id===z.id))};w.current="",T.current=je(a),s(N),Lt(N.nodes)},Yn=a=>{var G;if(!(((G=y.current)==null?void 0:G.contains(a.target))===!0))return;if(a.key==="Escape"&&se){a.preventDefault(),we();return}if(a.key==="Escape"&&$){a.preventDefault(),U(null);return}if($&&(a.key==="ArrowDown"||a.key==="ArrowUp")){a.preventDefault();const H=Ce.length;if(H===0)return;const le=a.key==="ArrowDown"?1:-1;U(J=>J&&{...J,active:(J.active+le+H)%H});return}if(a.key==="Enter"&&!a.shiftKey){if(a.preventDefault(),$){const H=Ce[Mt];H&&zt(H);return}at();return}if(a.key==="Enter"&&a.shiftKey){a.preventDefault();const H=y.current,le=pt(j.current.nodes,H?je(H):null,`
`);be({...j.current,nodes:le.nodes},le.caret);return}const x=window.getSelection();if(x&&!x.isCollapsed)return;const b=y.current;if(!b)return;const L=je(b);if(!L)return;const P=j.current.nodes,N=P.findIndex(H=>H.id===L.id),z=P[N];if(a.key==="Backspace"&&(z==null?void 0:z.type)==="text"&&L.offset===0){const H=P[N-1];H&&H.type!=="text"&&(a.preventDefault(),Oe(H.id))}if(a.key==="Delete"&&(z==null?void 0:z.type)==="text"&&L.offset===z.text.length){const H=P[N+1];H&&H.type!=="text"&&(a.preventDefault(),Oe(H.id))}},zt=a=>{const p=($==null?void 0:$.mention)??null;if(a.run==="image"||a.run==="audio"||a.run==="file"){On(a.run,p);return}if(a.run==="screenshot"){Un(p);return}a.skillType&&a.skillValue&&p&&Bn(p,a.skillType,a.skillValue)},Gn=a=>{const p=a.clipboardData.getData("text/plain").replace(/\r\n/g,`
`).replace(/\r/g,`
`),x=ds(cs(a.clipboardData));!p&&x.length===0||(a.preventDefault(),Te(x,null,p))},Zn=a=>{var P,N,z,G,H;const p=(N=(P=a.target).closest)==null?void 0:N.call(P,"[data-action]");if(p){const le=(z=p.closest("[data-node-id]"))==null?void 0:z.getAttribute("data-node-id");if(!le)return;const J=p.dataset.action;J==="remove"?Oe(le):J==="retry"&&_n(le);return}const x=(H=(G=a.target).closest)==null?void 0:H.call(G,'[data-node-type="attachment"]');if(!x)return;const b=x.getAttribute("data-node-id"),L=x.getAttribute("data-kind");!b||L!=="audio"||(Q.current&&clearTimeout(Q.current),Q.current=setTimeout(()=>{Q.current=null,zn(b)},220))},Qn=a=>{var L,P,N,z;const p=(P=(L=a.target).closest)==null?void 0:P.call(L,'[data-node-type="attachment"]');if(!p||(z=(N=a.target).closest)!=null&&z.call(N,"[data-action]"))return;const x=p.getAttribute("data-node-id"),b=p.getAttribute("data-kind");if(!(!x||!b)){if(a.preventDefault(),b==="audio"){Pn(x);return}b==="image"&&Nn(x)}},_t=r.nodes.filter(a=>a.type==="skill").length,er=[...t.map(a=>({key:ge("skill",a.id),label:n.jsxs(n.Fragment,{children:[n.jsx(me,{children:u("chat.skill",{defaultValue:"Skill"})}),a.name]})})),...i.map(a=>({key:ge("domain",a),label:n.jsxs(n.Fragment,{children:[n.jsx(me,{children:u("chat.skillDomain",{defaultValue:"Skill domain"})}),a]})}))];return n.jsxs("div",{className:[m.shell,fe?m.drag:"",d??""].filter(Boolean).join(" "),"data-testid":"chat-composer",onDragEnter:a=>{Array.from(a.dataTransfer.types).includes("Files")&&(a.preventDefault(),Y.current+=1,B(!0))},onDragOver:a=>{Array.from(a.dataTransfer.types).includes("Files")&&(a.preventDefault(),a.dataTransfer.dropEffect="copy")},onDragLeave:()=>{Y.current=Math.max(0,Y.current-1),Y.current===0&&B(!1)},onDrop:a=>{a.preventDefault(),Y.current=0,B(!1);const p=Array.from(a.dataTransfer.files);p.length!==0&&Te(p,null)},onPaste:Gn,onKeyDown:Yn,children:[X?n.jsx(De,{type:"warning",showIcon:!0,closable:!0,message:X,onClose:()=>W(null)}):null,n.jsxs("div",{className:m.editorWrap,children:[An?n.jsx("div",{className:m.placeholder,children:Ft}):null,n.jsx("div",{ref:y,className:m.editor,role:"textbox","aria-multiline":"true","aria-label":Ft,contentEditable:!K,suppressContentEditableWarning:!0,onInput:Jn,onMouseDown:a=>{var p,x;(x=(p=a.target).closest)!=null&&x.call(p,"[data-action]")&&a.preventDefault()},onClick:Zn,onDoubleClick:Qn}),$?n.jsx("div",{ref:g,className:m.menu,role:"listbox",children:Ce.length===0?n.jsx("div",{className:m.empty,children:u("chat.mentionEmpty",{defaultValue:"No matches"})}):Ce.map((a,p)=>n.jsx("button",{type:"button",role:"option","data-active":p===Mt,className:m.menuItem,onMouseDown:x=>x.preventDefault(),onMouseEnter:()=>U(x=>x&&{...x,active:p}),onClick:()=>zt(a),children:a.display},a.key))}):null]}),n.jsxs(Ke,{justify:"space-between",align:"center",gap:"small",children:[n.jsx(jt,{open:En,onOpenChange:(a,p)=>{(p.source==="trigger"||a)&&Fn(a)},menu:{selectedKeys:r.nodes.filter(a=>a.type==="skill").map(a=>a.id),onClick:a=>{const p=ze(String(a.key));p&&$n(p.type,p.value)},items:er},children:n.jsxs(I,{type:"text",icon:n.jsx(Dr,{}),children:[u("chat.skill",{defaultValue:"Skills"})," ","(",_t>0?u("chat.skillsSelected",{defaultValue:"{{count}} selected",count:_t}):u("chat.skillsOptional",{defaultValue:"optional"}),")"]})}),n.jsxs(Ke,{align:"center",gap:"small",children:[Ln?n.jsx(sn,{open:!!se,onOpenChange:a=>{a||we()},trigger:[],placement:"topRight",content:se?n.jsxs("div",{className:m.voicePanel,children:[se.actions.includes("transcribe")?n.jsx(I,{type:"text",block:!0,onClick:qn,children:q.voiceTranscribe}):null,se.actions.includes("send-voice")?n.jsx(I,{type:"text",block:!0,onClick:()=>{Kn()},children:q.voiceSend}):null,n.jsx(I,{type:"text",block:!0,onClick:we,children:q.voiceCancel})]}):null,children:n.jsx(I,{ref:R,type:"text",shape:"circle","aria-label":q.holdToTalk,icon:n.jsx(Pr,{}),className:Le.recording?m.micRecording:void 0,disabled:K,onPointerDown:Xn,onPointerUp:Nt,onPointerCancel:Nt,onContextMenu:a=>a.preventDefault()})}):null,c?n.jsx(I,{type:"primary",shape:"circle","aria-label":u("chat.stopGenerating",{defaultValue:"Stop"}),icon:n.jsx(dn,{}),onClick:l}):n.jsx(I,{type:"primary",shape:"circle","aria-label":u("chat.sendMessage",{defaultValue:"Send"}),icon:n.jsx(Nr,{}),disabled:!Mn,loading:K,onClick:()=>{at()}})]})]}),n.jsx("input",{ref:v,type:"file",accept:wn.join(","),multiple:!0,hidden:!0,onChange:a=>{const p=Array.from(a.target.files??[]);a.target.value="";const x=F.current;F.current=null,p.length!==0&&Te(p,x)}}),n.jsx("input",{ref:C,type:"file",accept:[...Tt,"video/webm",".webm",".wav",".mp3",".mp4",".m4a"].join(","),hidden:!0,onChange:a=>{const p=Array.from(a.target.files??[]);a.target.value="";const x=F.current;F.current=null,p.length!==0&&Te(p,x)}}),n.jsx("input",{ref:A,type:"file",accept:Ki,multiple:!0,hidden:!0,onChange:a=>{const p=Array.from(a.target.files??[]);a.target.value="";const x=F.current;F.current=null,p.length!==0&&Te(p,x)}}),ie?n.jsx("div",{className:m.previewMask,role:"dialog","aria-modal":"true","aria-label":ie.name,onClick:()=>M(null),onKeyDown:a=>{a.key==="Escape"&&M(null)},children:n.jsx("img",{className:m.previewImage,src:ie.src,alt:ie.name,onClick:a=>a.stopPropagation()})}):null,n.jsx(tt,{open:Ae!==null,title:u("chat.screenshotCrop",{defaultValue:"Crop screenshot"}),okText:u("chat.screenshotInsert",{defaultValue:"Insert screenshot"}),cancelText:u("chat.screenshotCancel",{defaultValue:"Cancel"}),onOk:()=>{Hn()},onCancel:Wn,destroyOnHidden:!0,width:720,children:Ae?n.jsxs(n.Fragment,{children:[n.jsx("div",{className:m.hint,children:u("chat.screenshotCropHint",{defaultValue:"Drag to choose an area. Insert uses the whole image unless you drag."})}),n.jsx(ys,{canvas:Ae.canvas,rect:Ae.rect,className:m.frame,onChange:a=>Me(p=>p&&{...p,rect:a})})]}):null})]})};function gs(e,t,i,r,s){e.replaceChildren();for(const o of t.nodes){if(o.type==="text"){const l=document.createElement("span");l.className=r.text,l.dataset.nodeId=o.id,l.dataset.nodeType="text",us(l,o.text),e.appendChild(l);continue}const c=document.createElement("span");if(c.className=r.chip,c.contentEditable="false",c.dataset.nodeId=o.id,c.dataset.nodeType=o.type,o.type==="skill")c.append(nn(i(o.id),r.chipLabel)),c.append(mt("remove","×",s.remove,r.chipButton));else{const l=t.attachments.find(d=>d.id===o.id);if(c.dataset.status=(l==null?void 0:l.status)??"ready",c.dataset.kind=(l==null?void 0:l.kind)??"",l!=null&&l.error&&(c.title=l.error),(l==null?void 0:l.kind)==="image"&&l.previewUrl){const d=document.createElement("img");d.className=r.inlineThumb,d.src=l.previewUrl,d.alt=l.name,d.draggable=!1,c.append(d)}c.append(nn((l==null?void 0:l.name)??"",r.chipLabel)),(l==null?void 0:l.status)==="error"&&c.append(mt("retry",s.retry,s.retry,r.chipButton)),c.append(mt("remove","×",s.remove,r.chipButton))}e.appendChild(c)}}function nn(e,t){const i=document.createElement("span");return i.className=t,i.textContent=e,i}function mt(e,t,i,r){const s=document.createElement("button");return s.type="button",s.dataset.action=e,s.className=r,s.textContent=t,s.setAttribute("aria-label",i),s}const ys=({canvas:e,rect:t,className:i,onChange:r})=>{const s=f.useRef(null),o=f.useRef(null);f.useEffect(()=>{const l=s.current;if(l)return e.style.width="100%",e.style.height="auto",e.style.display="block",l.insertBefore(e,l.firstChild),()=>{e.remove()}},[e]);const c=l=>{const d=s.current;if(!d||e.width<1||e.height<1)return null;const u=d.getBoundingClientRect();if(u.width<1||u.height<1)return null;const h=Math.round((l.clientX-u.left)/u.width*e.width),m=Math.round((l.clientY-u.top)/u.height*e.height);return{x:Math.max(0,Math.min(e.width,h)),y:Math.max(0,Math.min(e.height,m))}};return n.jsx("div",{ref:s,className:i,onMouseDown:l=>{const d=c(l);d&&(o.current=d)},onMouseMove:l=>{const d=o.current;if(!d)return;const u=c(l);if(!u)return;const h=Math.abs(u.x-d.x),m=Math.abs(u.y-d.y);h<4&&m<4||r({x:Math.min(d.x,u.x),y:Math.min(d.y,u.y),w:h,h:m})},onMouseUp:()=>{o.current=null},onMouseLeave:()=>{o.current=null},children:n.jsx("div",{style:{position:"absolute",left:`${t.x/e.width*100}%`,top:`${t.y/e.height*100}%`,width:`${t.w/e.width*100}%`,height:`${t.h/e.height*100}%`,outline:"2px solid #1677ff",boxShadow:"0 0 0 9999px rgba(0, 0, 0, 0.45)",pointerEvents:"none",zIndex:1}})})},wt="ez-file:";function bs(){const e={Authorization:`Bearer ${localStorage.getItem("token")||""}`},t=localStorage.getItem("orgID");return t&&(e["X-Scope-OrgID"]=t),e}async function Tn(e){const t=await fetch(`/api/files/${encodeURIComponent(e)}`,{headers:bs()});if(!t.ok)throw new Error("Failed to load file");return t.blob()}const Rn=({fileId:e,alt:t,className:i})=>{const[r,s]=f.useState(null),[o,c]=f.useState(!1);return f.useEffect(()=>{let l=null,d=!1;return c(!1),s(null),(async()=>{try{const u=await Tn(e);if(d)return;l=URL.createObjectURL(u),s(l)}catch{d||c(!0)}})(),()=>{d=!0,l&&URL.revokeObjectURL(l)}},[e]),o?n.jsx("span",{role:"img","aria-label":t||"Image unavailable",children:"Image unavailable"}):r?n.jsx("img",{src:r,alt:t,className:i,style:{maxWidth:"100%",borderRadius:8}}):n.jsx(et,{size:"small"})},aa=e=>{const{src:t,alt:i,className:r}=e;if(typeof t=="string"&&t.startsWith(wt)){const s=t.slice(wt.length);if(s)return n.jsx(Rn,{fileId:s,alt:typeof i=="string"?i:void 0,className:r})}return typeof t=="string"?n.jsx("img",{src:t,alt:typeof i=="string"?i:void 0,className:r,style:{maxWidth:"100%"}}):null},ws={ALLOWED_URI_REGEXP:new RegExp(`^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix|${wt.slice(0,-1)}):|[^a-z]|[a-z+.\\-]+(?:[^a-z+.\\-:]|$))`,"i")},In=he(({token:e,css:t})=>({root:t`
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: flex-end;
    width: 100%;
  `,text:t`
    width: 100%;
    text-align: inherit;
  `,image:t`
    max-width: min(100%, 320px);
    border-radius: 8px;
    overflow: hidden;
  `,audioPlayer:t`
    display: flex;
    align-items: center;
    gap: 8px;
    width: min(100%, 240px);
    min-width: 180px;
    padding: 4px 8px 4px 4px;
    border-radius: 8px;
    background: ${e.colorFillQuaternary};
    border: 1px solid ${e.colorBorderSecondary};
  `,playButton:t`
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 50%;
    cursor: pointer;
    color: ${e.colorTextLightSolid};
    background: ${e.colorPrimary};
    font-size: 11px;
    transition: opacity 0.15s ease;
    &:hover {
      opacity: 0.88;
    }
    &:disabled {
      cursor: wait;
      opacity: 0.65;
    }
  `,audioBody:t`
    flex: 1;
    min-width: 0;
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 3px;
  `,progressTrack:t`
    position: relative;
    width: 100%;
    height: 3px;
    border-radius: 999px;
    background: ${e.colorFillSecondary};
    cursor: pointer;
  `,progressFill:t`
    position: absolute;
    inset: 0 auto 0 0;
    border-radius: inherit;
    background: ${e.colorPrimary};
    pointer-events: none;
  `,timeRow:t`
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 10px;
    line-height: 1;
    color: ${e.colorTextTertiary};
    font-variant-numeric: tabular-nums;
  `,timeCurrent:t`
    flex: none;
  `,timeDuration:t`
    flex: none;
    margin-left: auto;
  `,chip:t`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin: 0 2px;
    padding: 0 8px;
    border-radius: 999px;
    background: ${e.colorFillSecondary};
    font-size: 13px;
    user-select: none;
  `}));function rn(e){if(!Number.isFinite(e)||e<0)return"0:00";const t=Math.floor(e),i=Math.floor(t/60),r=t%60;return`${i}:${r.toString().padStart(2,"0")}`}const js=({part:e,playLabel:t,pauseLabel:i})=>{const{styles:r}=In(),s=f.useRef(null),o=f.useRef(null),c=f.useRef(null),l=f.useRef(0),d=f.useRef(!1),[u,h]=f.useState(!1),[m,y]=f.useState(!1),[g,v]=f.useState(0),[C,A]=f.useState(0),R=f.useCallback(k=>{!Number.isFinite(k)||k<=0||Math.abs(l.current-k)<.01||(l.current=k,A(k))},[]),j=f.useCallback(k=>{if(Number.isFinite(k.duration)&&k.duration>0){R(k.duration);return}if(d.current)return;d.current=!0;const S=()=>{!Number.isFinite(k.duration)||k.duration===1/0||(k.removeEventListener("timeupdate",S),R(k.duration),k.currentTime=0,d.current=!1,v(0))};k.addEventListener("timeupdate",S);try{k.currentTime=1e101}catch{d.current=!1,k.removeEventListener("timeupdate",S)}},[R]),w=f.useCallback(async()=>{if(s.current&&o.current)return s.current;const k=await Tn(e.file_id);o.current=URL.createObjectURL(k);const S=new Audio(o.current);return S.preload="metadata",S.ontimeupdate=()=>{d.current||v(S.currentTime),l.current<=0&&Number.isFinite(S.duration)&&S.duration>0&&R(S.duration)},S.onloadedmetadata=()=>j(S),S.ondurationchange=()=>{Number.isFinite(S.duration)&&S.duration>0&&R(S.duration)},S.onended=()=>{R(Math.max(S.duration||0,S.currentTime,l.current)),h(!1),v(0)},s.current=S,S},[R,e.file_id,j]);f.useEffect(()=>{let k=!1;return(async()=>{try{const S=await w();if(k)return;S.load()}catch{}})(),()=>{var S;k=!0,(S=s.current)==null||S.pause(),o.current&&(URL.revokeObjectURL(o.current),o.current=null),s.current=null}},[w]);const T=f.useCallback(async()=>{if(u&&s.current){s.current.pause(),h(!1);return}y(!0);try{await(await w()).play(),h(!0)}catch{h(!1)}finally{y(!1)}},[w,u]),F=f.useCallback(async k=>{const S=c.current;if(!S||C<=0)return;const Q=S.getBoundingClientRect();if(Q.width<=0)return;const E=Math.min(1,Math.max(0,(k.clientX-Q.left)/Q.width))*C;try{const V=await w();V.currentTime=E,v(E)}catch{}},[C,w]),Y=C>0?Math.min(100,g/C*100):0;return n.jsxs("div",{className:r.audioPlayer,children:[n.jsx("button",{type:"button",className:r.playButton,"aria-label":u?i:t,disabled:m,onClick:()=>void T(),children:u?n.jsx(dn,{}):n.jsx(zr,{})}),n.jsxs("div",{className:r.audioBody,children:[n.jsx("div",{ref:c,className:r.progressTrack,role:"slider","aria-label":e.name,"aria-valuemin":0,"aria-valuemax":Math.floor(C)||0,"aria-valuenow":Math.floor(g),tabIndex:0,onClick:k=>{F(k)},children:n.jsx("div",{className:r.progressFill,style:{width:`${Y}%`}})}),n.jsxs("div",{className:r.timeRow,children:[n.jsx("span",{className:r.timeCurrent,children:rn(g)}),n.jsx("span",{className:r.timeDuration,children:C>0?rn(C):"--:--"})]})]})]})},oa=({parts:e,components:t})=>{const{styles:i}=In(),{t:r}=O("ai"),s=r("chat.playAudio",{defaultValue:"Play"}),o=r("chat.pauseAudio",{defaultValue:"Pause"});return n.jsx("div",{className:i.root,children:e.map((c,l)=>{const d=`${c.type}-${l}`;switch(c.type){case"text":return c.text?n.jsx("div",{className:i.text,children:n.jsx(Jr,{paragraphTag:"div",content:c.text,components:t,config:{breaks:!0},dompurifyConfig:ws})},d):null;case"image":return n.jsx("div",{className:i.image,children:n.jsx(Rn,{fileId:c.file_id,alt:c.name})},d);case"audio":return n.jsx(js,{part:c,playLabel:s,pauseLabel:o},d);case"file":return n.jsx("span",{className:i.chip,title:c.name,children:c.name},d);case"skill":return n.jsx("span",{className:i.chip,children:c.name},d);default:return null}})})};function vs(e){if(!e||typeof e!="object")return null;const t=e;switch(t.type){case"text":return typeof t.text=="string"?{type:"text",text:t.text}:null;case"image":return typeof t.file_id=="string"&&t.file_id?{type:"image",file_id:t.file_id,mime:t.mime??"",name:t.name??"image"}:null;case"audio":return typeof t.file_id=="string"&&t.file_id?{type:"audio",file_id:t.file_id,mime:t.mime??"",name:t.name??"audio"}:null;case"file":return typeof t.file_id=="string"&&t.file_id?{type:"file",file_id:t.file_id,mime:t.mime??"",name:t.name??"file"}:null;case"skill":return typeof t.id=="string"&&t.id&&typeof t.name=="string"?{type:"skill",skill_type:t.skill_type==="domain"?"domain":"skill",id:t.id,name:t.name}:null;default:return null}}function la(e){if(e==null||typeof e!="object")return;const t=e.parts;if(!Array.isArray(t)||t.length===0)return;const i=[];for(const r of t){const s=vs(r);s&&i.push(s)}return i.length>0?i:void 0}function ca(e){return((e==null?void 0:e.length)??0)>0}export{Vs as A,sa as C,Bs as D,aa as E,$e as H,Ns as I,Zs as J,Xe as L,Ds as O,Ms as P,zs as R,Ys as S,Ps as T,qs as U,Ls as a,$s as b,_s as c,Os as d,Us as e,Hs as f,Ws as g,Xs as h,Ks as i,gn as j,Js as k,ni as l,Qr as m,Gs as n,Qs as o,ce as p,ze as q,la as r,ra as s,ia as t,na as u,ws as v,ca as w,oa as x,ta as y,ea as z};
