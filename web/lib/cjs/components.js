"use strict";const n=require("./vendor.js"),pe=require("react-router-dom"),fe=require("./contexts.js"),X=require("./base.js"),o=require("antd"),W=require("react-i18next"),z=require("@ant-design/icons"),m=require("react"),J=require("./index.js"),le=require("ahooks"),se=require("antd-style"),P=require("classnames"),ir=require("react-dom"),Bt=require("./ai-chat-layout.js"),Be=require("./client.js"),or=require("antd-img-crop"),ar=require("react-infinite-scroll-component"),lr=require("lodash-es"),cr=require("@uiw/react-json-view"),ur=require("@ant-design/x-markdown");function dr(t){const e=Object.create(null,{[Symbol.toStringTag]:{value:"Module"}});if(t){for(const s in t)if(s!=="default"){const r=Object.getOwnPropertyDescriptor(t,s);Object.defineProperty(e,s,r.get?r:{enumerable:!0,get:()=>t[s]})}}return e.default=t,Object.freeze(e)}const pr=dr(z),ze=({style:t,size:e="large"})=>n.jsxRuntimeExports.jsx("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",height:"100vh",width:"100%",...t},children:n.jsxRuntimeExports.jsx(o.Spin,{size:e})}),mr=({element:t,requiredPermission:e,requiredPermissions:s})=>{const{t:r}=W.useTranslation(),{user:i,loading:a,error:c}=fe.useAuth(),{hasPermission:u,hasAllPermissions:d}=fe.usePermission();return a?n.jsxRuntimeExports.jsx(ze,{}):c?c.code==="E4011"?n.jsxRuntimeExports.jsx(ze,{}):n.jsxRuntimeExports.jsx(o.Result,{status:"500",title:"500",subTitle:r("login.fetchCurrentUserError",{defaultValue:"Failed to fetch current user: {{error}}",error:(c==null?void 0:c.message)||c})}):i?e&&!u(e)?n.jsxRuntimeExports.jsx(pe.Navigate,{to:"/forbidden",replace:!0}):s&&!d(s)?n.jsxRuntimeExports.jsx(pe.Navigate,{to:"/forbidden",replace:!0}):t:(window.location.href=X.getURL("/login?redirect="+encodeURIComponent(window.location.href)),null)},xr=se.createStyles(({token:t,css:e})=>({container:e`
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
    `,iconStyle:{cursor:"pointer",padding:"12px",display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:18,verticalAlign:"middle","&:hover":{color:t.colorPrimaryTextHover}}})),Ae=({overlayClassName:t,overlay:e,hidden:s,children:r,...i})=>{const{styles:a}=xr();return s?n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{}):n.jsxRuntimeExports.jsx(o.Dropdown,{popupRender:e,overlayClassName:P(a.container,t),...i,children:n.jsxRuntimeExports.jsx("span",{className:a.iconStyle,children:r})})},hr=()=>n.jsxRuntimeExports.jsxs("svg",{viewBox:"0 0 24 24",focusable:"false",width:"1em",height:"1em",fill:"currentColor","aria-hidden":"true",children:[n.jsxRuntimeExports.jsx("path",{d:"M0 0h24v24H0z",fill:"none"}),n.jsxRuntimeExports.jsx("path",{d:"M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z ",className:"css-c4d79v"})]}),fr=se.createStyles(()=>({menuItemStyle:{minWidth:"160px"},menuItemIconStyle:{marginRight:"8px"}})),gt=[{lang:"en-US",label:"English",icon:"🇺🇸"},{lang:"sv-SE",label:"Svenska",icon:"🇸🇪"},{lang:"ar-AE",label:"العربية",icon:"🇦🇪"},{lang:"de-DE",label:"Deutsch",icon:"🇩🇪"},{lang:"es-ES",label:"Español",icon:"🇪🇸"},{lang:"fr-FR",label:"Français",icon:"🇫🇷"},{lang:"zh-CN",label:"中文",icon:"🇨🇳"}],gr=({transformLangConfig:t=s=>s,className:e})=>{const{i18n:s}=W.useTranslation(),{styles:r}=fr(),i=c=>{s.changeLanguage(c)},a={selectedKeys:[s.language],onClick:c=>{i(c.key)},items:t(gt).map(c=>({key:c.lang,className:r.menuItemStyle,label:n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsx("span",{role:"img","aria-label":(c==null?void 0:c.label)||"en-US",className:r.menuItemIconStyle,children:(c==null?void 0:c.icon)||"🌐"}),(c==null?void 0:c.label)||"en-US"]})}))};return n.jsxRuntimeExports.jsx(Ae,{className:e,menu:a,children:n.jsxRuntimeExports.jsx(hr,{})})},jr=se.createStyles(({css:t})=>({avatarItem:t`
    :hover {
      background: rgba(0, 0, 0, 0.12);
    }
    padding: 5px;
  `})),jt=t=>lr.isString(t)&&t.match(/^[-_a-zA-Z0-9]+$/)?Be.baseURL.endsWith("/")?Be.baseURL+`files/${t}`:Be.baseURL+`/files/${t}`:t,dt=({src:t,fallback:e,...s})=>n.jsxRuntimeExports.jsx(o.Avatar,{src:jt(t),icon:e,...s}),yr=({onChange:t,shape:e="square"})=>{const[s,r]=m.useState([]),{styles:i}=jr(),[a,c]=m.useState(!1),[u,d]=m.useState(!0),[p,g]=m.useState(0),{run:f,loading:x}=le.useRequest(()=>J.api.base.listFiles({current:p+1,page_size:40,file_type:"avatar",access:"public",search:""}),{manual:!0,onSuccess:({data:j})=>{console.log(j),r([...s,...j]),d(j.length===40),g(p+1)}}),E=()=>{d(!0),g(0),r([])};return n.jsxRuntimeExports.jsx(o.Popover,{style:{zIndex:1e3},onOpenChange:j=>{c(j),j?f():E()},open:a,content:n.jsxRuntimeExports.jsx("div",{style:{width:360,height:200},children:n.jsxRuntimeExports.jsx("div",{id:"iconsScrollableDiv",style:{height:"100%",overflow:"auto"},children:n.jsxRuntimeExports.jsx(ar,{dataLength:s.length,next:()=>{f()},hasMore:u,loader:n.jsxRuntimeExports.jsx(o.Skeleton,{avatar:!0,paragraph:{rows:1},active:!0}),endMessage:n.jsxRuntimeExports.jsx(o.Divider,{plain:!0,children:"End"}),scrollableTarget:"iconsScrollableDiv",children:n.jsxRuntimeExports.jsx(o.List,{grid:{gutter:16,column:8},dataSource:s,style:{margin:"0 8px"},loading:x,renderItem:({id:j})=>n.jsxRuntimeExports.jsx("div",{className:i.avatarItem,onClick:C=>{C.stopPropagation(),t==null||t(j),c(!1),E()},children:n.jsxRuntimeExports.jsx(o.Image,{src:jt(j),placeholder:n.jsxRuntimeExports.jsx(o.Spin,{size:"default"}),preview:!1})})})})})}),placement:"bottom",trigger:"hover",children:n.jsxRuntimeExports.jsx(z.UploadOutlined,{shape:e,style:{width:112,height:112,placeContent:"center"}})})},Qt=({value:t,onChange:e,shape:s,...r})=>{const[i,a]=m.useState(void 0),[c,u]=m.useState(!1),[d,p]=m.useState(void 0),g=async f=>{u(!0),p(f.url??f.preview)};return m.useEffect(()=>{a(t?{uid:t,name:t,url:jt(t)}:void 0)},[t]),n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsx(or,{beforeCrop:async f=>{if(f.type==="image/svg+xml"){const x=await J.api.base.uploadFile({type:"avatar"},f);return x.length>0&&(e==null||e(x[0].id)),!1}return!0},children:n.jsxRuntimeExports.jsx(o.Upload,{customRequest:async f=>{var E,j;const x=await J.api.base.uploadFile({type:"avatar",access:"public"},f.file);x.length>0?((E=f.onSuccess)==null||E.call(f,x[0].id),e==null||e(x[0].id)):(j=f.onError)==null||j.call(f,new Error("Upload file failed"))},listType:"picture-card",onPreview:g,maxCount:1,onChange:({file:f})=>{switch(f.status){case"removed":e==null||e(void 0);break;case"done":break;default:a(f);break}},fileList:i?[i]:[],...r,children:i?void 0:n.jsxRuntimeExports.jsx(yr,{shape:s,onChange:e})})}),n.jsxRuntimeExports.jsx(o.Modal,{getContainer:".site-layout",open:c,footer:null,onCancel:()=>u(!1),children:n.jsxRuntimeExports.jsx("img",{style:{width:"100%"},src:d})})]})},Rr=({className:t,align:e,getPopupContainer:s})=>{const{t:r}=W.useTranslation("common"),{user:i}=fe.useAuth(),{currentOrgId:a,setCurrentOrgId:c}=fe.useSite(),u=(i==null?void 0:i.organizations)||[],d=x=>{c(x),window.location.reload()};if(u.length===0)return null;const p=u.find(x=>x.id===a),g=p?p.name:r("organization.global",{defaultValue:"Global"}),f=[...u.map(x=>({key:x.id,label:n.jsxRuntimeExports.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[n.jsxRuntimeExports.jsx("span",{children:x.name}),a===x.id&&n.jsxRuntimeExports.jsx(z.CheckOutlined,{})]}),onClick:()=>d(x.id)}))];return n.jsxRuntimeExports.jsxs(Ae,{className:t,align:e,getPopupContainer:s,menu:{items:f,selectedKeys:a?[a]:[""]},children:[n.jsxRuntimeExports.jsx(z.TeamOutlined,{style:{marginRight:4}}),n.jsxRuntimeExports.jsx("span",{style:{height:"1em",lineHeight:"1em",marginLeft:"5px"},children:g})]})},Er={pending:"default",running:"processing",success:"success",failed:"error",cancelled:"default"},br=({className:t})=>{const{t:e}=W.useTranslation("task"),s=pe.useNavigate(),{user:r}=fe.useAuth$1(),{tasksDropdownOpen:i,setTasksDropdownOpen:a,tasks:c,setTasks:u}=fe.useSite(),{runAsync:d,loading:p}=le.useRequest(async()=>J.api.tasks.listUserTasks({}),{onSuccess:x=>{X.isUnorderedEqual(c,x,(E,j)=>E.id===j.id&&E.status===j.status&&E.progress===j.progress)||u(x)},pollingInterval:i?3e3:6e4,ready:!!r,refreshDeps:[r]});m.useEffect(()=>{i&&d()},[i]);const g=async x=>{const E=await J.api.base.downloadFile({fileKey:x},{params:{method:"sign"}}),j=`/api/files/${x}?signature=${E.signature}&expires=${E.expires}`;window.open(j,"_blank")},f=()=>n.jsxRuntimeExports.jsxs("div",{style:{width:520,maxHeight:500,overflow:"auto",padding:8},children:[n.jsxRuntimeExports.jsx(o.List,{size:"small",dataSource:c,loading:p,renderItem:x=>n.jsxRuntimeExports.jsx(o.List.Item,{extra:n.jsxRuntimeExports.jsx(o.Tag,{color:Er[x.status],style:{marginLeft:6},children:e(`status.${x.status}`,{defaultValue:x.status})}),actions:[x.artifact_file_key&&n.jsxRuntimeExports.jsx(o.Button,{type:"text",size:"small",icon:n.jsxRuntimeExports.jsx(z.DownloadOutlined,{}),onClick:()=>g(x.artifact_file_key)})].filter(Boolean),children:n.jsxRuntimeExports.jsx(o.List.Item.Meta,{title:n.jsxRuntimeExports.jsx("span",{style:{fontSize:13},children:n.jsxRuntimeExports.jsxs(o.Typography.Text,{ellipsis:{tooltip:!0},children:[e(`type.${x.type}`,{defaultValue:x.type})," ",x.artifact_file_name&&`- ${x.artifact_file_name}`]})}),description:(x.status==="running"||x.status==="pending")&&n.jsxRuntimeExports.jsx(o.Progress,{percent:x.progress??0,size:"small",style:{marginTop:4}})})},x.id)}),n.jsxRuntimeExports.jsx("div",{style:{borderTop:"1px solid #f0f0f0",paddingTop:8,marginTop:8,textAlign:"center"},children:n.jsxRuntimeExports.jsx(o.Button,{type:"link",size:"small",onClick:()=>s("/tasks"),children:e("more",{defaultValue:"More"})})})]});return!c||c.length===0?null:n.jsxRuntimeExports.jsxs(Ae,{className:t,overlay:f,placement:"bottomRight",open:i,onOpenChange:a,children:[n.jsxRuntimeExports.jsx(z.UnorderedListOutlined,{style:{marginRight:4}}),n.jsxRuntimeExports.jsx("span",{style:{height:"1em",lineHeight:"1em",marginLeft:2},children:e("tasks",{defaultValue:"Tasks"})})]})},wr=20,vr=({className:t})=>{const{t:e}=W.useTranslation("inbox"),s=pe.useNavigate(),{user:r}=fe.useAuth(),{inboxUnreadCount:i,inboxRevision:a,setInboxUnreadCount:c,bumpInboxRevision:u}=fe.useSite(),[d,p]=m.useState(!1),{data:g=[],loading:f,run:x}=le.useRequest(async()=>(await J.api.inbox.listInboxMessages({current:1,page_size:wr})).data??[],{ready:!!r,refreshDeps:[r==null?void 0:r.id,a]}),E=async F=>{await J.api.inbox.markInboxMessageRead({id:F}),u(),x()},j=async()=>{await J.api.inbox.markAllInboxMessagesRead(),c(0),u(),x()},C=()=>n.jsxRuntimeExports.jsxs("div",{style:{width:420,maxHeight:500,overflow:"auto",padding:8},children:[n.jsxRuntimeExports.jsx(o.List,{size:"small",dataSource:g,loading:f,locale:{emptyText:e("empty",{defaultValue:"No messages"})},renderItem:F=>{const w=X.isInboxUnread(F);return n.jsxRuntimeExports.jsx(o.List.Item,{style:{cursor:w?"pointer":"default"},onClick:()=>{w&&E(F.id)},children:n.jsxRuntimeExports.jsx(o.List.Item.Meta,{title:n.jsxRuntimeExports.jsx(o.Typography.Text,{strong:w,ellipsis:{tooltip:!0},children:X.inboxMessageTitle(e,F)}),description:n.jsxRuntimeExports.jsxs(o.Space,{direction:"vertical",size:0,style:{width:"100%"},children:[n.jsxRuntimeExports.jsx(o.Typography.Text,{type:"secondary",ellipsis:{tooltip:!0},children:X.inboxMessageDescription(e,F)}),n.jsxRuntimeExports.jsx(o.Typography.Text,{type:"secondary",style:{fontSize:12},children:F.created_at?X.formatDate(F.created_at):""})]})})},F.id)}}),n.jsxRuntimeExports.jsxs("div",{style:{borderTop:"1px solid #f0f0f0",paddingTop:8,marginTop:8,display:"flex",justifyContent:"space-between"},children:[n.jsxRuntimeExports.jsx(o.Button,{type:"link",size:"small",disabled:i<=0,onClick:()=>void j(),children:e("markAllRead",{defaultValue:"Mark all as read"})}),n.jsxRuntimeExports.jsx(o.Button,{type:"link",size:"small",onClick:()=>{p(!1),s("/inbox")},children:e("viewAll",{defaultValue:"View all"})})]})]});return n.jsxRuntimeExports.jsx(Ae,{className:t,overlay:C,placement:"bottomRight",open:d,onOpenChange:p,children:n.jsxRuntimeExports.jsx(o.Badge,{count:i,size:"small",overflowCount:99,children:n.jsxRuntimeExports.jsx(z.BellOutlined,{style:{marginRight:4,height:18,width:18,fontSize:18}})})})},kr=({className:t})=>{const{t:e}=W.useTranslation("common"),{themeMode:s,setThemeMode:r}=se.useThemeMode();return n.jsxRuntimeExports.jsx(Ae,{className:t,menu:{items:[{key:"light",label:n.jsxRuntimeExports.jsxs("span",{children:[n.jsxRuntimeExports.jsx(z.SunOutlined,{})," ",e("light",{defaultValue:"Light Mode"})]})},{key:"dark",label:n.jsxRuntimeExports.jsxs("span",{children:[n.jsxRuntimeExports.jsx(z.MoonOutlined,{})," ",e("dark",{defaultValue:"Dark Mode"})]})}],onClick:({key:i})=>{r(i)},selectedKeys:[s]},children:s==="light"?n.jsxRuntimeExports.jsx(z.SunOutlined,{}):n.jsxRuntimeExports.jsx(z.MoonOutlined,{})},"theme-switch")},Sr=se.createStyles(({token:t,css:e})=>({root:e`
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
  `})),Tr=({onResize:t,minWidth:e=300,maxWidth:s=window.innerWidth*.5,rootClassName:r=""})=>{const{styles:i}=Sr(),[a,c]=m.useState(!1),u=m.useCallback(g=>{g.preventDefault(),c(!0)},[]),d=m.useCallback(g=>{if(!a)return;const f=window.innerWidth-g.clientX,x=Math.max(e,Math.min(s,f));t(x)},[a,e,s,t]),p=m.useCallback(()=>{c(!1)},[]);return m.useEffect(()=>{if(a)return document.addEventListener("mousemove",d),document.addEventListener("mouseup",p),document.body.style.cursor="col-resize",document.body.style.userSelect="none",()=>{document.removeEventListener("mousemove",d),document.removeEventListener("mouseup",p),document.body.style.cursor="",document.body.style.userSelect=""}},[a,d,p]),n.jsxRuntimeExports.jsx("div",{onMouseDown:u,className:P(i.root,r),children:n.jsxRuntimeExports.jsx("div",{className:P(i.grip)})})},Ne=40,Cr=28,Ir=6,en="ai-chat-float-pos",Lr=se.createStyles(({token:t,css:e})=>({root:e`
    position: fixed;
    z-index: 1050;
    width: ${Ne}px;
    height: ${Ne}px;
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
  `}));function de(t,e,s){return Math.min(Math.max(t,e),s)}function ke(){return Math.max(0,window.innerWidth-Ne)}function Se(){return Math.max(0,window.innerHeight-Ne)}function ot(){const t=ke(),e=Se();return{rx:t>0?de((t-24)/t,0,1):1,ry:e>0?de((e-24)/e,0,1):1,edge:null}}function tn(t,e,s){let r=de(t,0,ke()),i=de(e,0,Se());return s==="left"&&(r=0),s==="right"&&(r=ke()),s==="top"&&(i=0),s==="bottom"&&(i=Se()),{x:r,y:i,edge:s}}function nn(t){const e=ke(),s=Se();return{rx:e>0?de(t.x/e,0,1):0,ry:s>0?de(t.y/s,0,1):0,edge:t.edge}}function zt(t){return tn(t.rx*ke(),t.ry*Se(),t.edge)}function Mr(){try{const t=localStorage.getItem(en);if(!t)return ot();const e=JSON.parse(t);return typeof e.rx=="number"&&typeof e.ry=="number"?{rx:de(e.rx,0,1),ry:de(e.ry,0,1),edge:e.edge??null}:typeof e.x=="number"&&typeof e.y=="number"?nn({x:de(e.x,0,ke()),y:de(e.y,0,Se()),edge:e.edge??null}):ot()}catch{return ot()}}function Vt(t){localStorage.setItem(en,JSON.stringify(t))}function Nr(t,e){const s=t,r=window.innerWidth-(t+Ne),i=e,a=window.innerHeight-(e+Ne),c=Math.min(s,r,i,a);return c>Cr?null:c===s?"left":c===r?"right":c===i?"top":"bottom"}const Fr=({className:t,eyeClassName:e})=>n.jsxRuntimeExports.jsxs("svg",{className:t,viewBox:"0 0 64 64","aria-hidden":!0,children:[n.jsxRuntimeExports.jsx("circle",{cx:"32",cy:"12",r:"3.2",fill:"rgba(255,255,255,0.9)"}),n.jsxRuntimeExports.jsx("rect",{x:"30.4",y:"14",width:"3.2",height:"7",rx:"1.4",fill:"rgba(255,255,255,0.85)"}),n.jsxRuntimeExports.jsx("rect",{x:"10",y:"22",width:"44",height:"34",rx:"14",fill:"rgba(255,255,255,0.95)"}),n.jsxRuntimeExports.jsx("rect",{x:"16",y:"28",width:"32",height:"18",rx:"9",fill:"rgba(0,0,0,0.12)"}),n.jsxRuntimeExports.jsx("ellipse",{className:e,cx:"25",cy:"37",rx:"4.2",ry:"5",fill:"#1f2937"}),n.jsxRuntimeExports.jsx("ellipse",{className:e,cx:"39",cy:"37",rx:"4.2",ry:"5",fill:"#1f2937"}),n.jsxRuntimeExports.jsx("circle",{cx:"26.2",cy:"35.5",r:"1.2",fill:"#fff"}),n.jsxRuntimeExports.jsx("circle",{cx:"40.2",cy:"35.5",r:"1.2",fill:"#fff"}),n.jsxRuntimeExports.jsx("path",{d:"M26 48c2.2 2.4 9.8 2.4 12 0",stroke:"#1f2937",strokeWidth:"2.2",strokeLinecap:"round",fill:"none"}),n.jsxRuntimeExports.jsx("rect",{x:"4",y:"34",width:"7",height:"10",rx:"3.5",fill:"rgba(255,255,255,0.9)"}),n.jsxRuntimeExports.jsx("rect",{x:"53",y:"34",width:"7",height:"10",rx:"3.5",fill:"rgba(255,255,255,0.9)"})]}),Ar=({icon:t})=>{const{styles:e}=Lr(),{setVisible:s,visible:r}=fe.useAI(),{t:i}=W.useTranslation("common"),a=m.useRef(typeof window>"u"?{rx:1,ry:1,edge:null}:Mr()),[c,u]=m.useState(()=>typeof window>"u"?{x:0,y:0,edge:null}:zt(a.current)),[d,p]=m.useState(!1),g=m.useRef(null),f=m.useRef(c);f.current=c;const x=!d&&c.edge==="left"?e.dockLeft:!d&&c.edge==="right"?e.dockRight:!d&&c.edge==="top"?e.dockTop:!d&&c.edge==="bottom"?e.dockBottom:void 0,E=m.useCallback(R=>{const k=nn(R);a.current=k,Vt(k),u(R)},[]),j=m.useCallback(()=>{g.current||u(zt(a.current))},[]);m.useEffect(()=>(Vt(a.current),window.addEventListener("resize",j),()=>window.removeEventListener("resize",j)),[j]);const C=R=>{R.button===0&&(R.currentTarget.setPointerCapture(R.pointerId),g.current={pointerId:R.pointerId,startX:R.clientX,startY:R.clientY,originX:f.current.x,originY:f.current.y,moved:!1},p(!0))},F=R=>{const k=g.current;if(!k||k.pointerId!==R.pointerId)return;const N=R.clientX-k.startX,V=R.clientY-k.startY;!k.moved&&Math.hypot(N,V)>Ir&&(k.moved=!0),u({x:de(k.originX+N,0,ke()),y:de(k.originY+V,0,Se()),edge:null})},w=R=>{const k=g.current;if(!k||k.pointerId!==R.pointerId)return;try{R.currentTarget.releasePointerCapture(R.pointerId)}catch{}const N=!k.moved;if(g.current=null,p(!1),N){s(!0);return}const V=Nr(f.current.x,f.current.y);E(tn(f.current.x,f.current.y,V))};return r?null:ir.createPortal(n.jsxRuntimeExports.jsx(o.Tooltip,{title:i("ai.openAssistant",{defaultValue:"Open AI Assistant"}),placement:"left",mouseEnterDelay:.4,open:d?!1:void 0,children:n.jsxRuntimeExports.jsx("button",{type:"button","aria-label":i("ai.openAssistant",{defaultValue:"Open AI Assistant"}),className:P("ai-chat-float-button",e.root,d&&e.dragging,!d&&c.edge&&e.docked,x),style:{left:c.x,top:c.y},onPointerDown:C,onPointerMove:F,onPointerUp:w,onPointerCancel:w,children:t??n.jsxRuntimeExports.jsx("span",{className:e.body,children:n.jsxRuntimeExports.jsx(Fr,{className:e.robot,eyeClassName:e.eye})})})}),document.body)},pt={background:"#001529",text:"rgba(255, 255, 255, 0.85)"};function Ze({preset:t,menuStyle:e,isDarkMode:s,siderTheme:r,menuTheme:i}){const a=s?"light":e??(t==="classic"?"dark":"light"),c=r??a;return{sider:c,siderMenu:i??c,header:i??a}}const{Header:Pr,Content:Dr,Footer:Br}=o.Layout,rn=se.createStyles(({token:t,css:e})=>({layout:e`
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
    `})),sn=se.createStyles(({css:t})=>({headerDark:t`
    && {
      background: ${pt.background};
      color: ${pt.text};
      border-block-end-color: transparent;
    }
    /* antd Badge sets its own text color, which hides the icon it wraps. */
    && .ant-badge {
      color: inherit;
    }
  `})),Qe=({header:t,headerClassName:e,className:s,content:r,footer:i,contentWrapper:a})=>{const{styles:c}=rn(),u=a===!1?r:n.jsxRuntimeExports.jsx("div",{className:P("site-content-container",c.contentContainer,a==null?void 0:a.className),style:a==null?void 0:a.style,children:r});return n.jsxRuntimeExports.jsxs(o.Layout,{className:P("site-layout","main-layout",c.mainLayout,s),children:[t!=null&&t!==!1&&n.jsxRuntimeExports.jsx(Pr,{className:P("site-header",c.header,e),children:t}),n.jsxRuntimeExports.jsx(Dr,{className:P("site-content",c.content),children:u}),i!=null&&i!==!1&&n.jsxRuntimeExports.jsx(Br,{className:P("site-footer",c.footer),children:i})]})},et=({pageClassName:t,className:e,canUseAIChat:s,aiChatProps:r,children:i})=>{const{styles:a}=rn();return n.jsxRuntimeExports.jsxs(o.Layout,{className:P("main-layout",a.layout,e,{[`page-${t}`]:t}),children:[i,s&&n.jsxRuntimeExports.jsx(Bt.AIChatButton,{icon:r==null?void 0:r.floatButtonIcon}),s&&n.jsxRuntimeExports.jsx(Bt.AIChatLayout,{...r})]})},We={onDark:"rgba(255, 255, 255, 0.92)",onLight:"rgba(0, 0, 0, 0.88)"};function on(t){return`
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
  `}function zr(t,e){return t?n.jsxRuntimeExports.jsx("img",{src:t,alt:"logo",className:e}):n.jsxRuntimeExports.jsx(o.Spin,{})}function tt(t){const e=zr(t.siteIconUrl,t.logoClassName);if(typeof t.logoConfig=="function"){const s={collapsed:t.collapsed,siteIconUrl:t.siteIconUrl,siteName:t.siteName,theme:t.theme,layout:t.layout,logo:e};return t.logoConfig(s)}return t.logoConfig!==void 0?t.logoConfig:t.showNameWhenExpanded&&!t.collapsed?n.jsxRuntimeExports.jsxs("div",{className:t.brandClassName,children:[e,n.jsxRuntimeExports.jsx("span",{className:t.nameClassName,children:t.siteName})]}):e}const{Sider:Vr}=o.Layout,$r=se.createStyles(({token:t,css:e})=>({breadcrumb:e`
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
      ${on(t.fontSizeLG+2)}
      color: ${We.onLight};
    `,layoutLogoNameDark:e`
      && {
        color: ${We.onDark};
      }
    `,layoutLogoImage:e`
      height: 32px;
      width: 32px;
      flex-shrink: 0;
    `,menu:e`
      flex: 1 1 0%;
      min-height: 0;
      overflow: auto;
    `})),_r=t=>{const e=t.href||t.path;return e?n.jsxRuntimeExports.jsx(pe.Link,{to:e,children:t.title}):n.jsxRuntimeExports.jsx("span",{children:t.title})},Or=({ctx:t,layoutConfig:e,siderWidth:s=250,menuStyle:r,siteName:i,selectedMenuKeys:a,defaultOpenKeys:c,pageClassName:u,canUseAIChat:d,aiChatProps:p,onSiderCollapse:g})=>{const{isDarkMode:f}=se.useThemeMode(),{styles:x}=$r(),E=(e==null?void 0:e.siderProps)??{},{className:j,width:C,theme:F,collapsible:w,breakpoint:R="xxl"}=E,k={...E};delete k.className,delete k.width,delete k.theme,delete k.collapsed,delete k.defaultCollapsed,delete k.onCollapse,delete k.collapsible,delete k.breakpoint;const{className:N,theme:V,...Q}=(e==null?void 0:e.menuProps)??{},S=w??!0,I=t.collapsed,G=Ze({preset:"classic",menuStyle:r,isDarkMode:f,siderTheme:F,menuTheme:V}),T=e==null?void 0:e.logo,v=e==null?void 0:e.breadcrumb,L=e==null?void 0:e.footer,B=e==null?void 0:e.contentWrapper;let $=null;if(T!==!1){const A=tt({logoConfig:T,collapsed:I,siteIconUrl:t.siteIconUrl,siteName:i,theme:f?"dark":"light",layout:t.preset,logoClassName:x.layoutLogoImage,brandClassName:x.layoutLogoBrand,nameClassName:P(x.layoutLogoName,(f||G.sider==="dark")&&x.layoutLogoNameDark),showNameWhenExpanded:!0});$=n.jsxRuntimeExports.jsx("div",{className:P("logo",x.layoutLogo),children:n.jsxRuntimeExports.jsx("div",{className:P("layout-logo-container",x.layoutLogoContainer),children:A})})}const te=v===!1?null:n.jsxRuntimeExports.jsx(o.Breadcrumb,{className:P("site-breadcrumb",x.breadcrumb,v==null?void 0:v.className),style:v==null?void 0:v.style,itemRender:(v==null?void 0:v.itemRender)??_r,items:t.breadcrumbs}),D=n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsxs(o.Space,{children:[S&&n.jsxRuntimeExports.jsx(o.Button,{type:"text",icon:I?n.jsxRuntimeExports.jsx(z.MenuUnfoldOutlined,{}):n.jsxRuntimeExports.jsx(z.MenuFoldOutlined,{}),onClick:()=>g(!I,"clickTrigger"),className:P("layout-menu-toggle",x.menuToggleButton)}),te]}),n.jsxRuntimeExports.jsx("div",{className:P("header-items",x.headerItems),children:t.headerItems})]}),U=L!==!1?L===void 0?n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[" ©",new Date().getFullYear()," ",i]}):L:void 0;return n.jsxRuntimeExports.jsxs(et,{pageClassName:u,canUseAIChat:d,aiChatProps:p,children:[n.jsxRuntimeExports.jsxs(Vr,{...k,width:C??s,breakpoint:R,collapsible:S,collapsed:I,onCollapse:g,className:P(x.menuSider,"layout-menu-sider",j),theme:G.sider,children:[$,n.jsxRuntimeExports.jsx(o.Menu,{defaultOpenKeys:c,defaultSelectedKeys:["1"],mode:"inline",...Q,className:P("layout-menu",x.menu,N),theme:G.siderMenu,selectedKeys:[a],items:t.menuItems})]}),n.jsxRuntimeExports.jsx(Qe,{header:D,content:t.content,footer:U,contentWrapper:B})]})};function an(t){return t.replace(/_/g," ").split(" ").map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(" ")}function Ur(t,e){return!t.permissions||t.permissions.length===0?!0:t.permissions.some(s=>e(s))}function qr(t,e){return{key:t.path??t.name,name:t.name,path:t.path,icon:t.icon,children:e&&e.length>0?e:void 0}}function Hr(t,e,s){if(t.hideInMenu||!t.name||!Ur(t,e))return[];if(t.children){const r=s(t.children,e);return r.length===0?t.path?[{key:t.path,name:t.name,path:t.path,icon:t.icon}]:[]:r.length===1&&t.path&&r[0].path===t.path&&r[0].name===t.name&&!r[0].children?[{key:t.path,name:t.name,path:t.path,icon:t.icon}]:[qr(t,r)]}return t.path?[{key:t.path,name:t.name,path:t.path,icon:t.icon}]:[]}function ln(t,e){return t.flatMap(s=>s.children&&!s.name?s.children:[s]).flatMap(s=>Hr(s,e,ln))}function cn(t,e,s){for(const r of e){const i=t(r,{defaultValue:""});if(i)return i}return s}function yt(t,e,s){const r=`menu.${[...e,t.name].join(".")}`,i=e.length>0?[r,`menu.${t.name}`]:[r];return cn(s,i,an(t.name))}function Rt(t,e,s){const r=`menu.${[...e,t.name,t.name].join(".")}`;return cn(s,[r,`menu.${t.name}`],an(t.name))}function Et(t,e,s){return t.children&&t.children.length>0?{key:t.key,icon:t.icon,label:Rt(t,e,s),children:t.children.map(r=>Et(r,[...e,t.name],s))}:{key:t.path??t.key,icon:t.icon,label:yt(t,e,s)}}function un(t,e){return t.map(s=>Et(s,[],e))}function mt(t,e,s){return t.flatMap(r=>r.children&&r.children.length>0?mt(r.children,[...e,r.name],s):r.path?[{key:r.path,icon:r.icon,label:yt(r,e,s)}]:[])}function Wr(t,e){return t.flatMap(s=>s.children&&s.children.length>0?[{key:s.key,icon:s.icon,label:Rt(s,[],e),children:mt(s.children,[s.name],e)}]:mt([s],[],e))}function Kr(t,e){return t.map(s=>s&&!("icon"in s&&s.icon)?{...s,icon:e}:s)}function Jr(t){return t.flatMap(e=>!e||!("children"in e)||!e.children||!("key"in e)||e.key==null?[]:[String(e.key)])}function Yr(t,e){return un(t,e)}function Gr(t,e){return t.map(s=>({key:s.path??s.name,icon:s.icon,label:s.children&&s.children.length>0?Rt(s,[],e):yt(s,[],e)}))}function dn(t,e){let s=-1;t.path&&(e===t.path||t.path!=="/"&&e.startsWith(t.path+"/"))&&(s=t.path.length);for(const r of t.children??[])s=Math.max(s,dn(r,e));return s}function pn(t,e){let s,r=-1;for(const i of t){const a=dn(i,e);a>r&&(s=i,r=a)}return r>=0?s:void 0}function Xr(t,e,s){const r=pn(t,e);return!(r!=null&&r.children)||r.children.length===0?[]:r.children.map(i=>Et(i,[r.name],s))}function mn(t){if(t.children&&t.children.length>0)for(const e of t.children){const s=mn(e);if(s)return s}return t.path}const{Sider:Zr}=o.Layout,qe=40,xn=4,Qr=se.createStyles(({token:t,css:e},{collapsedWidth:s})=>({collapsedPopup:e`
      /* Popups open from the centered item, so pad them out past the sider edge. */
      &&.ant-menu-submenu-popup {
        padding-inline-start: ${(s-qe)/2+xn}px;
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
      color: ${pt.text};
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
      ${on(t.fontSizeLG+2)}
      color: ${We.onLight};
    `,layoutLogoNameDark:e`
      && {
        color: ${We.onDark};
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
        width: ${qe}px !important;
        height: ${qe}px !important;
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
    `}));function hn(t){return t.map(e=>e&&("children"in e&&e.children?{...e,children:hn(e.children)}:"key"in e&&typeof e.key=="string"&&e.key.startsWith("/")&&"label"in e?{...e,label:n.jsxRuntimeExports.jsx(pe.Link,{to:e.key,children:e.label})}:e))}const es=({ctx:t,layoutConfig:e,siderWidth:s=250,menuStyle:r,siteName:i,selectedMenuKeys:a,pageClassName:c,canUseAIChat:u,aiChatProps:d,onSiderCollapse:p,user:g,onLogout:f,transformLangConfig:x=E=>E})=>{var Ee;const E=Number(((Ee=e==null?void 0:e.siderProps)==null?void 0:Ee.collapsedWidth)??80),{styles:j,theme:C}=Qr({collapsedWidth:E}),F=(E-qe)/2+xn-C.sizePopupArrow/2-C.marginXXS,{themeMode:w,setThemeMode:R,isDarkMode:k}=se.useThemeMode(),{t:N,i18n:V}=W.useTranslation("common"),Q=(e==null?void 0:e.siderProps)??{},{className:S,width:I,theme:G,collapsible:T,breakpoint:v="xxl"}=Q,L={...Q};delete L.className,delete L.width,delete L.theme,delete L.collapsed,delete L.defaultCollapsed,delete L.onCollapse,delete L.collapsible,delete L.breakpoint;const{className:B,theme:$,...te}=(e==null?void 0:e.menuProps)??{},D=T??!0,U=Ze({preset:"workspace",menuStyle:r,isDarkMode:k,siderTheme:G,menuTheme:$}),A=t.collapsed,oe=m.useMemo(()=>Jr(t.menuItems),[t.menuItems]),ne=Kr(t.menuItems,n.jsxRuntimeExports.jsx(z.AppstoreOutlined,{})),ae=A?ne.map(M=>M&&"children"in M?{...M,popupClassName:j.collapsedPopup}:M):ne,_=A&&m.isValidElement(t.organizationSwitcher)?m.cloneElement(t.organizationSwitcher,{align:{points:["tl","tr"],offset:[5,0],overflow:{adjustX:!0,adjustY:!0}},getPopupContainer:()=>document.body}):t.organizationSwitcher,Y=e==null?void 0:e.logo,xe=e==null?void 0:e.footer,Te=e==null?void 0:e.contentWrapper;let Ce=null;if(Y!==!1){const M=tt({logoConfig:Y,collapsed:A,siteIconUrl:t.siteIconUrl,siteName:i,theme:k?"dark":"light",layout:t.preset,logoClassName:j.layoutLogoImage,brandClassName:j.layoutLogoBrand,nameClassName:P(j.layoutLogoName,(k||U.sider==="dark")&&j.layoutLogoNameDark),showNameWhenExpanded:!0});Ce=n.jsxRuntimeExports.jsx("div",{className:P("logo",j.layoutLogo),children:n.jsxRuntimeExports.jsx("div",{className:P("layout-logo-container",j.layoutLogoContainer),children:M})})}const je=n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsx(o.Space,{children:D&&n.jsxRuntimeExports.jsx(o.Button,{type:"text",icon:A?n.jsxRuntimeExports.jsx(z.MenuUnfoldOutlined,{}):n.jsxRuntimeExports.jsx(z.MenuFoldOutlined,{}),onClick:()=>p(!A,"clickTrigger"),className:P("layout-menu-toggle",j.menuToggleButton)})}),n.jsxRuntimeExports.jsx("div",{className:P("header-items",j.headerItems),children:t.headerItems})]}),ce=xe!==!1?xe===void 0?n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[" ©",new Date().getFullYear()," ",i]}):xe:void 0,ee=(g==null?void 0:g.full_name)||(g==null?void 0:g.username),ue=[{key:"profile",label:n.jsxRuntimeExports.jsx(pe.Link,{to:"/profile",children:N("profile")})},...g!=null&&g.disable_change_password?[]:[{key:"change-password",label:n.jsxRuntimeExports.jsx(pe.Link,{to:"/profile#password",children:N("changePassword")})}],{key:"theme",label:N("theme",{defaultValue:"Theme"}),children:[{key:"theme-light",icon:n.jsxRuntimeExports.jsx(z.SunOutlined,{}),label:N("light",{defaultValue:"Light Mode"})},{key:"theme-dark",icon:n.jsxRuntimeExports.jsx(z.MoonOutlined,{}),label:N("dark",{defaultValue:"Dark Mode"})}]},{key:"language",label:N("languageLabel",{defaultValue:"Language"}),children:x(gt).map(M=>({key:`lang-${M.lang}`,label:n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsx("span",{role:"img","aria-label":(M==null?void 0:M.label)||"en-US",style:{marginRight:8},children:(M==null?void 0:M.icon)||"🌐"}),(M==null?void 0:M.label)||"en-US"]})}))},{key:"logout",label:N("logout")}],ye=({key:M})=>{if(M==="theme-light"||M==="theme-dark"){R(M==="theme-light"?"light":"dark");return}if(M.startsWith("lang-")){V.changeLanguage(M.slice(5));return}M==="logout"&&f()};return n.jsxRuntimeExports.jsxs(et,{pageClassName:c,className:j.workspaceShell,canUseAIChat:u,aiChatProps:d,children:[n.jsxRuntimeExports.jsxs(Zr,{...L,width:I??s,breakpoint:v,collapsible:D,collapsed:A,onCollapse:p,trigger:null,className:P(j.menuSider,U.sider==="dark"?j.siderDark:j.siderLight,"layout-menu-sider",S),theme:U.sider,children:[A&&n.jsxRuntimeExports.jsx("style",{children:`
            .ant-menu-inline-collapsed-tooltip { padding-inline-start: ${F}px; }
            .ant-menu-inline-collapsed-tooltip .ant-tooltip-arrow { margin-inline-start: ${F}px; }
          `}),Ce,t.organizationSwitcher!=null&&n.jsxRuntimeExports.jsx("div",{className:P(j.orgSwitcher,{[j.orgSwitcherCollapsed]:A}),children:_}),n.jsxRuntimeExports.jsx("div",{className:j.menuPane,children:n.jsxRuntimeExports.jsx(o.Menu,{defaultSelectedKeys:["1"],defaultOpenKeys:A?[]:oe,mode:"inline",inlineCollapsed:A,expandIcon:({isOpen:M})=>n.jsxRuntimeExports.jsx("span",{className:P("section-chevron",j.sectionChevron,{[j.sectionChevronOpen]:M})}),...te,className:P("layout-menu",j.menu,{[j.menuLight]:U.siderMenu==="light",[j.menuCollapsed]:A},B),theme:U.siderMenu,selectedKeys:[a],items:hn(ae)},A?"collapsed":"expanded")}),n.jsxRuntimeExports.jsx("div",{className:P(j.userBar,{[j.userBarCollapsed]:A}),children:n.jsxRuntimeExports.jsx(o.Dropdown,{trigger:["click"],align:{points:["bl","br"],offset:[A?13:20,0],overflow:{adjustX:!0,adjustY:!0}},getPopupContainer:()=>document.body,menu:{items:ue,className:j.userMenu,inlineCollapsed:!1,selectedKeys:[w==="dark"?"theme-dark":"theme-light",`lang-${V.language}`],onClick:ye},children:n.jsxRuntimeExports.jsxs("button",{type:"button",className:P(j.userTrigger,{[j.userTriggerCollapsed]:A}),children:[g!=null&&g.avatar?n.jsxRuntimeExports.jsx(dt,{src:g.avatar,size:"small"}):n.jsxRuntimeExports.jsx(dt,{icon:n.jsxRuntimeExports.jsx(z.UserOutlined,{}),size:"small"}),!A&&n.jsxRuntimeExports.jsx("span",{className:j.userName,children:ee}),!A&&n.jsxRuntimeExports.jsx(z.RightOutlined,{className:j.userArrow})]})})})]}),n.jsxRuntimeExports.jsx(Qe,{className:j.workspaceContent,header:je,headerClassName:j.compactHeader,content:t.content,footer:ce,contentWrapper:Te})]})},ts=se.createStyles(({token:t,css:e})=>({headerBar:e`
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
    `}));function fn(t){return t.map(e=>e&&("children"in e&&e.children?{...e,children:fn(e.children)}:"key"in e&&typeof e.key=="string"&&e.key.startsWith("/")&&"label"in e?{...e,label:n.jsxRuntimeExports.jsx(pe.Link,{to:e.key,children:e.label})}:e))}const ns=({ctx:t,layoutConfig:e,menuStyle:s,siteName:r,selectedMenuKeys:i,pageClassName:a,canUseAIChat:c,aiChatProps:u})=>{const{isDarkMode:d}=se.useThemeMode(),{styles:p}=ts(),{styles:g}=sn(),{className:f,theme:x,...E}=(e==null?void 0:e.menuProps)??{},j=Ze({preset:"topnav",menuStyle:s,isDarkMode:d,menuTheme:x}),C=e==null?void 0:e.logo,F=e==null?void 0:e.footer,w=e==null?void 0:e.contentWrapper;let R=null;if(C!==!1){const V=tt({logoConfig:C,collapsed:!1,siteIconUrl:t.siteIconUrl,siteName:r,theme:d?"dark":"light",layout:t.preset,logoClassName:p.layoutLogoImage});R=n.jsxRuntimeExports.jsx("div",{className:P("logo",p.layoutLogo),children:n.jsxRuntimeExports.jsx("div",{className:P("layout-logo-container",p.layoutLogoContainer),children:V})})}const k=n.jsxRuntimeExports.jsxs("div",{className:p.headerBar,children:[R,n.jsxRuntimeExports.jsx("div",{className:p.menuWrapper,children:n.jsxRuntimeExports.jsx(o.Menu,{defaultSelectedKeys:["1"],mode:"horizontal",...E,className:P("layout-menu",p.menu,f),theme:j.header,selectedKeys:[i],items:fn(t.menuItems)})}),n.jsxRuntimeExports.jsx("div",{className:P("header-items",p.headerItems),children:t.headerItems})]}),N=F!==!1?F===void 0?n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[" ©",new Date().getFullYear()," ",r]}):F:void 0;return n.jsxRuntimeExports.jsx(et,{pageClassName:a,canUseAIChat:c,aiChatProps:u,children:n.jsxRuntimeExports.jsx(Qe,{header:k,headerClassName:P({[g.headerDark]:j.header==="dark"}),content:t.content,footer:N,contentWrapper:w})})},{Header:rs,Sider:ss}=o.Layout,is=se.createStyles(({token:t,css:e})=>({mixFrame:e`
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
    `}));function gn(t){return t.map(e=>e&&("children"in e&&e.children?{...e,children:gn(e.children)}:"key"in e&&typeof e.key=="string"&&e.key.startsWith("/")&&"label"in e?{...e,label:n.jsxRuntimeExports.jsx(pe.Link,{to:e.key,children:e.label})}:e))}function jn(t){return t.flatMap(e=>!e||!("children"in e)||!e.children?[]:[..."key"in e&&e.key!=null?[String(e.key)]:[],...jn(e.children)])}const os=({ctx:t,layoutConfig:e,siderWidth:s=250,menuStyle:r,siteName:i,selectedMenuKeys:a,pageClassName:c,canUseAIChat:u,aiChatProps:d,onSiderCollapse:p,menuRoutes:g})=>{const{isDarkMode:f}=se.useThemeMode(),{styles:x}=is(),{styles:E}=sn(),{t:j}=W.useTranslation(),C=pe.useLocation(),F=pe.useNavigate(),w=(e==null?void 0:e.siderProps)??{},{className:R,width:k,theme:N,collapsible:V,breakpoint:Q="xxl"}=w,S={...w};delete S.className,delete S.width,delete S.theme,delete S.collapsed,delete S.defaultCollapsed,delete S.onCollapse,delete S.collapsible,delete S.breakpoint;const{className:I,theme:G,...T}=(e==null?void 0:e.menuProps)??{},v=V??!0,L=Ze({preset:"mix",menuStyle:r,isDarkMode:f,siderTheme:N,menuTheme:G}),B=t.collapsed,$=Gr(g,j),te=Xr(g,C.pathname,j),D=te.length>0,U=pn(g,C.pathname),A=U?U.path??U.name:void 0,oe=m.useRef(!1),ne=m.useRef(!D);D&&ne.current&&(oe.current=!0),ne.current=!D,m.useEffect(()=>{oe.current=!1},[D]);const ae=(ce,ee)=>{if(oe.current&&ee==="responsive"){oe.current=!1,ce&&p(ce,ee);return}p(ce,ee)},_=e==null?void 0:e.logo,Y=e==null?void 0:e.footer,xe=e==null?void 0:e.contentWrapper;let Te=null;if(_!==!1){const ce=tt({logoConfig:_,collapsed:D?B:!1,siteIconUrl:t.siteIconUrl,siteName:i,theme:f?"dark":"light",layout:t.preset,logoClassName:x.layoutLogoImage});Te=n.jsxRuntimeExports.jsx("div",{className:P("logo",x.layoutLogo),children:n.jsxRuntimeExports.jsx("div",{className:P("layout-logo-container",x.layoutLogoContainer),children:ce})})}const Ce=n.jsxRuntimeExports.jsxs("div",{className:x.headerBar,children:[Te,n.jsxRuntimeExports.jsx("div",{className:x.menuWrapper,children:n.jsxRuntimeExports.jsx(o.Menu,{defaultSelectedKeys:["1"],mode:"horizontal",...T,className:P("layout-menu",x.headerMenu,I),theme:L.header,selectedKeys:A?[A]:[],items:$,onClick:({key:ce})=>{const ee=g.find(ye=>(ye.path??ye.name)===String(ce));if(!ee)return;const ue=mn(ee);ue&&F(ue)}})}),n.jsxRuntimeExports.jsx("div",{className:P("header-items",x.headerItems),children:t.headerItems})]}),je=Y!==!1?Y===void 0?n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[" ©",new Date().getFullYear()," ",i]}):Y:void 0;return n.jsxRuntimeExports.jsx(et,{pageClassName:c,canUseAIChat:u,aiChatProps:d,children:n.jsxRuntimeExports.jsxs("div",{className:x.mixFrame,children:[n.jsxRuntimeExports.jsx(rs,{className:P("site-header",x.mixHeader,{[E.headerDark]:L.header==="dark"}),children:Ce}),n.jsxRuntimeExports.jsxs("div",{className:x.mixBody,children:[D&&n.jsxRuntimeExports.jsx(ss,{...S,width:k??s,breakpoint:Q,collapsible:v,collapsed:B,onCollapse:ae,className:P(x.menuSider,{[x.siderLight]:L.sider==="light"},"layout-menu-sider",R),theme:L.sider,children:n.jsxRuntimeExports.jsx(o.Menu,{defaultOpenKeys:jn(te),defaultSelectedKeys:["1"],mode:"inline",inlineCollapsed:B,...T,className:P("layout-menu",x.siderMenu,{[x.siderMenuLight]:L.siderMenu==="light"},I),theme:L.siderMenu,selectedKeys:[a],items:gn(te)})}),n.jsxRuntimeExports.jsx(Qe,{className:x.mixPageColumn,content:t.content,footer:je,contentWrapper:xe})]})]})})},as=["classic","workspace","topnav","mix"];function ls(t){return t&&as.includes(t)?t:"classic"}const cs=["navigation","organization","inbox","tasks","user","language","theme"];function us(t){return t==="workspace"?["inbox","tasks"]:cs}const bt=({permission:t,permissions:e=[],checkAll:s=!1,fallback:r=null,children:i})=>{const{hasPermission:a,hasAnyPermission:c,hasAllPermissions:u,isAdmin:d,loading:p}=fe.usePermission();return p?null:d?n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:i}):t?a(t)?n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:i}):n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:r}):e.length>0?(s?u(e):c(e))?n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:i}):n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:r}):n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:i})},ds=({fallback:t=null,children:e})=>{const{isAdmin:s,loading:r}=fe.usePermission();return r?null:s?n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:e}):n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:t})},$t=t=>{const[e,s]=m.useState(!1),{permission:r,icon:i,tooltip:a,onClick:c,confirm:u,label:d,...p}=t,g=!!p.disabled,[f,x]=m.useState(!1),E=c?async()=>{s(!0);try{await c()}finally{s(!1),x(!1)}}:void 0;let j=n.jsxRuntimeExports.jsx(o.Button,{type:"link",size:"small",loading:e,icon:i,onClick:u&&!g?void 0:E,...p,children:d&&n.jsxRuntimeExports.jsx("span",{style:{position:"inherit",top:"-2px"},children:d})});if(u&&!g){const C=async()=>{u.onConfirm?await u.onConfirm():E&&await E()};j=n.jsxRuntimeExports.jsx(o.Popconfirm,{title:u.title,description:u.description,onConfirm:C,okText:u.okText,cancelText:u.cancelText,children:j})}return a&&(j=g?n.jsxRuntimeExports.jsx(o.Tooltip,{title:a,open:f,onOpenChange:x,children:n.jsxRuntimeExports.jsx("span",{style:{display:"inline-block",cursor:"not-allowed"},children:j})}):n.jsxRuntimeExports.jsx(o.Tooltip,{title:a,open:f,onOpenChange:x,children:j})),r&&(j=n.jsxRuntimeExports.jsx(bt,{permission:r,children:j})),j},ps=({actions:t,maxVisibleItems:e})=>{const{modal:s}=o.App.useApp(),r=t.filter(u=>!u.hidden);if(!e||r.length<=e)return n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:r.map(({key:u,...d})=>n.jsxRuntimeExports.jsx($t,{...d},u))});const i=r.slice(0,e-1),c=r.slice(e-1).map(u=>{const{key:d,label:p,icon:g,permission:f,onClick:x,confirm:E,disabled:j,tooltip:C}=u,w={key:d,label:p,icon:g,disabled:j,onClick:async()=>{E?s.confirm({title:E.title,content:E.description,onOk:E.onConfirm||x,okText:E.okText,cancelText:E.cancelText}):x&&await x()}};return f?{...w,label:n.jsxRuntimeExports.jsx(bt,{permission:f,children:n.jsxRuntimeExports.jsx("span",{children:p??C})})}:w});return n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[i.map(({key:u,...d})=>n.jsxRuntimeExports.jsx($t,{...d},u)),n.jsxRuntimeExports.jsx(o.Dropdown,{menu:{items:c},trigger:["click"],children:n.jsxRuntimeExports.jsx(o.Button,{type:"text",size:"small",icon:n.jsxRuntimeExports.jsx(z.MoreOutlined,{})})})]})},ms=pr,yn=t=>ms[t],xs=({iconName:t})=>{if(!t)return null;const e=yn(t);return e?n.jsxRuntimeExports.jsx(m.Suspense,{fallback:null,children:n.jsxRuntimeExports.jsx(e,{})}):null},hs=({onChange:t})=>{const[e,s]=m.useState(""),[r,i]=m.useState("");return n.jsxRuntimeExports.jsxs(o.Space.Compact,{children:[n.jsxRuntimeExports.jsx(o.Input,{style:{width:"calc(100% - 80px)"},value:e,onChange:a=>s(a.target.value)}),n.jsxRuntimeExports.jsx(o.Input,{style:{width:"40px"},readOnly:!0,value:"=",tabIndex:-1}),n.jsxRuntimeExports.jsx(o.Input,{style:{width:"calc(100% - 80px)"},value:r,onChange:a=>i(a.target.value)}),n.jsxRuntimeExports.jsx(o.Button,{type:"primary",icon:n.jsxRuntimeExports.jsx(z.PlusOutlined,{}),onClick:()=>{t(e,r)}})]})},fs=({request:t,tableRef:e,...s},r)=>{const[i,a]=m.useState({current:1,pageSize:10}),[c,u]=m.useState(0),{data:d,loading:p,refresh:g}=le.useRequest(async()=>{const f=await t({current:i.current,page_size:i.pageSize});return u(f.total),f.data},{refreshDeps:[i]});return m.useImperativeHandle(r,()=>({reload:()=>{g()}})),n.jsxRuntimeExports.jsx(o.Table,{rowKey:"id",loading:p,dataSource:d??[],pagination:{...i,total:c,onChange:(f,x)=>{a({current:f,pageSize:x})}},...s,ref:e})},gs=({actionRef:t,...e})=>{const[s,r]=m.useState();return m.useEffect(()=>{r(m.forwardRef(fs))},[]),s?n.jsxRuntimeExports.jsx(s,{...e,ref:t}):null},js=m.lazy(()=>Promise.resolve().then(()=>require("./json-schema-config-form.js")).then(t=>({default:t.JsonSchemaConfigForm}))),ys=m.lazy(()=>Promise.resolve().then(()=>require("./json-schema-config-form.js")).then(t=>({default:t.JsonSchemaConfigFormItem})));function Rs(t){return n.jsxRuntimeExports.jsx(m.Suspense,{fallback:n.jsxRuntimeExports.jsx(ze,{style:{minHeight:"200px",height:"calc(100vh - 800px)"}}),children:n.jsxRuntimeExports.jsx(js,{...t})})}function Es(t){return n.jsxRuntimeExports.jsx(m.Suspense,{fallback:n.jsxRuntimeExports.jsx(ze,{style:{minHeight:"200px",height:"calc(100vh - 800px)"}}),children:n.jsxRuntimeExports.jsx(ys,{...t})})}const bs=({className:t,onSuccess:e,token:s})=>{const{message:r}=o.App.useApp(),{t:i}=W.useTranslation("authorization"),{t:a}=W.useTranslation("common"),[c]=o.Form.useForm(),{run:u,loading:d}=le.useRequest(async p=>J.api.authorization.changePassword(p,s?{headers:{Authorization:`Bearer ${s}`}}:{}),{manual:!0,onSuccess:()=>{r.success(i("user.passwordChanged")),c.resetFields(),e==null||e()},onError:p=>{if(p instanceof Be.ApiError){const g=p.code??"normal";r.error(i(`user.passwordChangeFailed.${g}`,{error:p.message,defaultValue:"Password change failed: {{error}}"}))}else r.error(i("user.passwordChangeFailed.normal",{error:p.message,defaultValue:"Password change failed: {{error}}"}));console.error("Failed to change password:",p)}});return n.jsxRuntimeExports.jsxs(o.Form,{form:c,layout:"vertical",onFinish:u,style:{maxWidth:500,margin:"0 auto"},className:P("profile-password",t),children:[n.jsxRuntimeExports.jsx(o.Form.Item,{name:"old_password",label:i("user.oldPassword"),rules:[{required:!0,message:i("validation.oldPasswordRequired")}],className:P("profile-password-item","profile-password-item-old-password"),children:n.jsxRuntimeExports.jsx(o.Input.Password,{})}),n.jsxRuntimeExports.jsx(o.Form.Item,{name:"new_password",label:i("user.newPassword"),rules:[{required:!0,message:i("validation.newPasswordRequired")},{min:8,message:i("validation.passwordMinLength")}],className:P("profile-password-item","profile-password-item-new-password"),children:n.jsxRuntimeExports.jsx(o.Input.Password,{})}),n.jsxRuntimeExports.jsx(o.Form.Item,{name:"confirm_password",label:i("user.confirmPassword"),className:P("profile-password-item","profile-password-item-confirm-password"),rules:[{required:!0,message:i("validation.confirmPasswordRequired")},({getFieldValue:p})=>({validator(g,f){return!f||p("new_password")===f?Promise.resolve():Promise.reject(new Error(i("validation.passwordMismatch")))}})],children:n.jsxRuntimeExports.jsx(o.Input.Password,{})}),n.jsxRuntimeExports.jsx(o.Form.Item,{className:P("profile-password-item","profile-password-item-submit"),children:n.jsxRuntimeExports.jsx(o.Button,{type:"primary",htmlType:"submit",loading:d,children:a("save")})})]})},ws=({user:t,onSuccess:e})=>{const{message:s}=o.App.useApp(),{t:r}=W.useTranslation("authorization"),{t:i}=W.useTranslation("common"),[a,c]=m.useState(0),[u,d]=m.useState(!1),[p,g]=m.useState(!0),[f,x]=m.useState(""),[E,j]=m.useState("totp"),[C,F]=m.useState(!1),[w,R]=m.useState("password"),[k,N]=m.useState(""),[V,Q]=m.useState(""),[S,I]=m.useState(""),[G,T]=m.useState(""),[v,L]=m.useState(0);m.useEffect(()=>{if(v<=0)return;const _=setTimeout(()=>L(Y=>Y-1),1e3);return()=>clearTimeout(_)},[v]);const{run:B,data:$={secret:"",qr_code:"",token:void 0}}=le.useRequest(()=>J.api.authorization.enableMfa({mfa_type:E}),{manual:!0,onSuccess:()=>{c(1)},onBefore:()=>{d(!0)},onFinally:()=>{d(!1)}}),te=async()=>{if(!f){s.warning(r("mfa.enterVerificationCode"));return}const _={code:f,mfa_type:E};"token"in $&&(_.token=$.token);try{d(!0),await J.api.authorization.verifyAndActivateMfa(_),s.success(r("mfa.enableSuccess")),c(2),e()}catch(Y){s.error(r("mfa.verificationFailed")),console.error("Failed to verify MFA:",Y)}finally{d(!1)}},D=()=>{F(!1),R("password"),N(""),Q(""),I(""),T(""),L(0)},{runAsync:U,loading:A}=le.useRequest(()=>J.api.authorization.sendDisableMfaCode(),{manual:!0}),oe=async()=>{try{const _=await U();T((_==null?void 0:_.token)??""),I(""),L(60),s.success(r("mfa.codeSent",{defaultValue:"Verification code has been sent to your email"}))}catch(_){s.error(_ instanceof Error?_.message:i("operationFailed")),console.error("Failed to send disable-MFA code:",_)}},ne=async()=>{if(w==="email"){if(!G){s.warning(r("mfa.sendCodeFirst",{defaultValue:"Please send the verification code first"}));return}if(!S){s.warning(r("mfa.enterVerificationCode"));return}}else if(w==="totp"){if(!V){s.warning(r("mfa.enterVerificationCode"));return}}else if(!k){s.warning(r("mfa.enterPassword",{defaultValue:"Enter your password"}));return}const _={password:"",mfa_code:"",email_code:"",email_token:""};w==="email"?(_.email_code=S,_.email_token=G):w==="totp"?_.mfa_code=V:_.password=k;try{d(!0),await J.api.authorization.disableMfa(_),s.success(r("mfa.disableSuccess")),D(),e()}catch(Y){s.error(Y instanceof Error?Y.message:i("operationFailed")),console.error("Failed to disable MFA:",Y),w==="email"&&(T(""),I(""),L(0))}finally{d(!1)}},ae=()=>{if(!t)return null;if(t.mfa_enabled)return n.jsxRuntimeExports.jsx(o.Result,{status:"success",title:r("mfa.enabled"),subTitle:r("mfa.enabledDescription"),extra:n.jsxRuntimeExports.jsx(o.Button,{danger:!0,onClick:()=>F(!0),children:r("mfa.disable")})});const _=()=>{var Y;switch(a){case 0:return n.jsxRuntimeExports.jsxs("div",{style:{textAlign:"center",marginTop:20},children:[n.jsxRuntimeExports.jsx(o.Alert,{message:n.jsxRuntimeExports.jsxs("div",{children:[n.jsxRuntimeExports.jsx("p",{children:r("mfa.setupInfo")}),n.jsxRuntimeExports.jsx("p",{children:r(E==="totp"?"mfa.totpDescription":"mfa.emailDescription")})]}),type:"info",showIcon:!0,style:{marginBottom:20}}),n.jsxRuntimeExports.jsx(o.Button,{type:"primary",onClick:B,loading:u,children:r("mfa.startSetup")})]});case 1:return n.jsxRuntimeExports.jsxs("div",{style:{textAlign:"center",marginTop:20},children:[n.jsxRuntimeExports.jsx(o.Alert,{message:r("mfa.scanQrCode"),type:"info",showIcon:!0,style:{marginBottom:20,display:E==="totp"?"block":"none"}}),n.jsxRuntimeExports.jsx("div",{style:{display:E==="totp"?"flex":"none",justifyContent:"center",marginBottom:24},children:n.jsxRuntimeExports.jsx(o.QRCode,{value:$.qr_code??"",size:200})}),n.jsxRuntimeExports.jsx("div",{style:{marginBottom:16,display:E==="email"?"block":"none"},children:n.jsxRuntimeExports.jsxs("p",{children:[r("user.email"),": ",n.jsxRuntimeExports.jsx("strong",{children:t==null?void 0:t.email})]})}),n.jsxRuntimeExports.jsx("div",{style:{marginBottom:16,display:E==="totp"?"block":"none"},children:n.jsxRuntimeExports.jsxs("p",{children:[r("mfa.secretKey"),": ",n.jsxRuntimeExports.jsx("strong",{children:p?"*".repeat(((Y=$.secret)==null?void 0:Y.length)??0):$.secret}),n.jsxRuntimeExports.jsx(o.Button,{type:"link",onClick:()=>g(!p),icon:p?n.jsxRuntimeExports.jsx(z.EyeOutlined,{}):n.jsxRuntimeExports.jsx(z.EyeInvisibleOutlined,{})})]})}),n.jsxRuntimeExports.jsx("div",{style:{marginBottom:24},children:n.jsxRuntimeExports.jsx(o.Input,{placeholder:r("mfa.enterCode"),style:{width:200},maxLength:6,value:f,onChange:xe=>x(xe.target.value)})}),n.jsxRuntimeExports.jsxs(o.Space,{children:[n.jsxRuntimeExports.jsx(o.Button,{onClick:()=>c(0),children:i("previous")}),n.jsxRuntimeExports.jsx(o.Button,{type:"primary",onClick:te,loading:u,children:i("verify")})]})]});case 2:return n.jsxRuntimeExports.jsx(o.Result,{status:"success",title:r("mfa.setupSuccess"),subTitle:r("mfa.setupSuccessDescription"),extra:n.jsxRuntimeExports.jsx(o.Button,{type:"primary",onClick:()=>c(0),children:i("done")})});default:return null}};return n.jsxRuntimeExports.jsxs("div",{children:[n.jsxRuntimeExports.jsxs("div",{style:{display:a===2?"none":"unset"},children:[n.jsxRuntimeExports.jsx(o.Segmented,{defaultValue:"totp",onChange:Y=>{j(Y),c(0)},value:E,options:[{value:"totp",icon:n.jsxRuntimeExports.jsx(z.ClockCircleFilled,{}),label:r("mfa.totp",{defaultValue:"TOTP"})},{value:"email",icon:n.jsxRuntimeExports.jsx(z.MailOutlined,{}),label:r("mfa.email",{defaultValue:"E-Mail"})}]}),n.jsxRuntimeExports.jsx(o.Divider,{})]}),n.jsxRuntimeExports.jsx(o.Steps,{current:a,items:[{title:r(E==="totp"?"mfa.totpStep1":"mfa.emailStep1"),description:r(E==="totp"?"mfa.totpStep1Description":"mfa.emailStep1Description")},{title:r(E==="totp"?"mfa.totpStep2":"mfa.emailStep2"),description:r(E==="totp"?"mfa.totpStep2Description":"mfa.emailStep2Description")},{title:r(E==="totp"?"mfa.totpStep3":"mfa.emailStep3"),description:r(E==="totp"?"mfa.totpStep3Description":"mfa.emailStep3Description")}],style:{marginBottom:30}}),_()]})};return n.jsxRuntimeExports.jsxs("div",{style:{padding:8},children:[ae(),n.jsxRuntimeExports.jsxs(o.Modal,{title:r("mfa.confirmDisable"),open:C,onOk:ne,okText:r("mfa.disable"),okButtonProps:{danger:!0,loading:u},onCancel:D,destroyOnHidden:!0,getContainer:".site-layout",children:[n.jsxRuntimeExports.jsx(o.Alert,{message:r("mfa.disableWarning"),type:"warning",showIcon:!0,style:{marginBottom:16}}),n.jsxRuntimeExports.jsx("p",{children:r("mfa.disableVerifyDescription",{defaultValue:"For security reasons, please verify your identity with your password or a verification code."})}),n.jsxRuntimeExports.jsx(o.Segmented,{block:!0,value:w,onChange:_=>R(_),options:[{value:"password",label:r("mfa.methodPassword",{defaultValue:"Password"})},...(t==null?void 0:t.mfa_type)==="totp"?[{value:"totp",label:r("mfa.totp",{defaultValue:"TOTP"})}]:[],{value:"email",label:r("mfa.methodEmailCode",{defaultValue:"Email code"})}],style:{marginBottom:16}}),w==="password"&&n.jsxRuntimeExports.jsx(o.Input.Password,{placeholder:r("mfa.enterPassword",{defaultValue:"Enter your password"}),autoComplete:"current-password",value:k,onChange:_=>N(_.target.value),onPressEnter:ne}),w==="totp"&&n.jsxRuntimeExports.jsx(o.Input,{placeholder:r("mfa.enterTotpCode",{defaultValue:"Enter the 6-digit code from your authenticator app"}),maxLength:6,value:V,onChange:_=>Q(_.target.value),onPressEnter:ne}),w==="email"&&n.jsxRuntimeExports.jsxs(o.Space.Compact,{style:{width:"100%"},children:[n.jsxRuntimeExports.jsx(o.Input,{placeholder:r("mfa.enterEmailCode",{defaultValue:"Enter the 6-digit code sent to your email"}),maxLength:6,value:S,onChange:_=>I(_.target.value),onPressEnter:ne}),n.jsxRuntimeExports.jsx(o.Button,{onClick:oe,loading:A,disabled:v>0,children:v>0?r("mfa.resendIn",{defaultValue:"Resend ({{seconds}}s)",seconds:v}):r("mfa.sendCode",{defaultValue:"Send code"})})]})]})]})},vs=({open:t,user:e,onClose:s,onSuccess:r})=>{const{message:i}=o.App.useApp(),{t:a}=W.useTranslation("authorization"),{t:c}=W.useTranslation("common"),[u]=o.Form.useForm(),[d,p]=m.useState("edit"),[g,f]=m.useState(""),[x,E]=m.useState(!1),j=(e==null?void 0:e.email_change_requires_verification)===!0;m.useEffect(()=>{t||(p("edit"),f(""),u.resetFields())},[t,u]);const C=k=>{i.error(k instanceof Error?k.message:c("operationFailed"))},F=async()=>{const k=u.getFieldValue("email");E(!0);try{const N=await J.api.authorization.sendCurrentUserEmailCode({email:k});f(N.token),p("code"),i.success(a("profile.codeSent"))}catch(N){C(N)}finally{E(!1)}},w=async()=>{const k=await u.validateFields();E(!0);try{await J.api.authorization.confirmCurrentUserEmailChange({email:k.email,token:j?g:"",code:j&&k.code||""}),i.success(a("profile.emailChanged")),r(),s()}catch(N){if((N instanceof Be.ApiError||N instanceof Error?N.message:"")==="invalid verification code"){f(""),p("edit"),u.setFieldsValue({code:void 0}),C(N);return}C(N)}finally{E(!1)}},R=()=>{u.setFieldsValue({code:void 0}),p("edit")};return n.jsxRuntimeExports.jsx(o.Modal,{open:t,title:a("profile.changeEmailTitle"),onCancel:s,footer:null,destroyOnClose:!0,children:n.jsxRuntimeExports.jsxs(o.Form,{form:u,layout:"vertical",children:[n.jsxRuntimeExports.jsx(o.Form.Item,{name:"email",label:a("profile.newEmail"),rules:[{required:!0,message:a("user.emailRequired")},{type:"email",message:a("user.emailInvalid")}],children:n.jsxRuntimeExports.jsx(o.Input,{disabled:j&&d==="code"})}),j&&d==="code"&&n.jsxRuntimeExports.jsx(o.Form.Item,{name:"code",label:a("profile.verificationCode"),rules:[{required:!0,message:a("profile.verificationCode")}],children:n.jsxRuntimeExports.jsx(o.Input,{})}),j&&d==="edit"?n.jsxRuntimeExports.jsx(o.Button,{type:"primary",loading:x,onClick:()=>u.validateFields(["email"]).then(F),children:a("profile.sendCode")}):n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[j&&n.jsxRuntimeExports.jsx(o.Button,{style:{marginRight:8},onClick:R,children:a("profile.back")}),n.jsxRuntimeExports.jsx(o.Button,{type:"primary",loading:x,onClick:w,children:a("profile.confirmChange")})]})]})})},ks=({user:t,onSuccess:e})=>{const{message:s}=o.App.useApp(),{t:r}=W.useTranslation("authorization"),{t:i}=W.useTranslation("common"),[a]=o.Form.useForm(),[c,u]=m.useState(!1),[d,p]=m.useState(!1);m.useEffect(()=>{t&&a.setFieldsValue({username:t.username,email:t.email,full_name:t.full_name,phone:t.phone||"",avatar:t.avatar})},[t,a]);const g=async f=>{try{u(!0),await J.api.authorization.updateCurrentUser(f),s.success(i("updateSuccess")),e()}catch(x){s.error(i("updateFailed")),console.error("Failed to update user information:",x)}finally{u(!1)}};return n.jsxRuntimeExports.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center"},children:[n.jsxRuntimeExports.jsxs("div",{style:{marginBottom:24,textAlign:"center"},children:[n.jsxRuntimeExports.jsx("h2",{children:(t==null?void 0:t.full_name)||(t==null?void 0:t.username)}),(t==null?void 0:t.roles)&&t.roles.length>0&&n.jsxRuntimeExports.jsxs("div",{children:[r("user.roles"),": ",t.roles.map(f=>f.name).join(", ")]})]}),n.jsxRuntimeExports.jsxs(o.Form,{form:a,layout:"vertical",onFinish:g,style:{width:"100%",maxWidth:500},children:[n.jsxRuntimeExports.jsx(o.Form.Item,{style:{marginBottom:24,textAlign:"center",justifyItems:"center"},name:"avatar",children:n.jsxRuntimeExports.jsx(Qt,{})}),n.jsxRuntimeExports.jsx(o.Form.Item,{name:"username",label:r("user.username"),children:n.jsxRuntimeExports.jsx(o.Input,{disabled:!0})}),n.jsxRuntimeExports.jsx(o.Form.Item,{label:r("user.email"),children:n.jsxRuntimeExports.jsxs("div",{style:{display:"flex",gap:8},children:[n.jsxRuntimeExports.jsx(o.Form.Item,{name:"email",noStyle:!0,rules:[{required:!0,message:r("validation.emailRequired")},{type:"email",message:r("validation.emailInvalid")}],children:n.jsxRuntimeExports.jsx(o.Input,{disabled:!0,style:{flex:1}})}),(t==null?void 0:t.source)!=="ldap"&&n.jsxRuntimeExports.jsx(o.Button,{onClick:()=>p(!0),children:r("profile.changeEmail")})]})}),n.jsxRuntimeExports.jsx(o.Form.Item,{name:"full_name",label:r("user.fullName"),rules:[{required:!0,message:r("validation.fullNameRequired")}],children:n.jsxRuntimeExports.jsx(o.Input,{})}),n.jsxRuntimeExports.jsx(o.Form.Item,{name:"phone",label:r("user.phone"),children:n.jsxRuntimeExports.jsx(o.Input,{})}),n.jsxRuntimeExports.jsx(o.Form.Item,{children:n.jsxRuntimeExports.jsx(o.Button,{type:"primary",htmlType:"submit",loading:c,children:i("save")})})]}),n.jsxRuntimeExports.jsx(vs,{open:d,user:t,onClose:()=>p(!1),onSuccess:e})]})},{Text:De}=o.Typography,Ss=()=>{const{message:t}=o.App.useApp(),{t:e}=W.useTranslation("authorization"),{t:s}=W.useTranslation("common"),[r,i]=m.useState(null),[a,c]=m.useState(!1),[u,d]=m.useState(!1),[p,g]=m.useState(!1),{data:f=[],loading:x,run:E}=le.useRequest(()=>J.api.authorization.getUserSessions({}),{onError:w=>{t.error(e("session.getSessionsFailed",{error:w,defaultValue:"Failed to get session list: {{error}}"}))}}),{run:j}=le.useRequest(w=>J.api.authorization.terminateSession({id:w}),{onSuccess:()=>{t.success(e("session.terminateSuccess",{defaultValue:"Session terminated successfully"})),E()},onError:w=>{t.error(e("session.terminateFailed",{error:w,defaultValue:"Failed to terminate session: {{error}}"}))},onFinally:()=>{i(null)},onBefore:([w])=>{i(w)},manual:!0}),{run:C}=le.useRequest(()=>J.api.authorization.terminateOtherSessions({include_mcp:p}),{onSuccess:()=>{t.success(e("session.terminateAllSuccess",{defaultValue:"All other sessions terminated successfully"})),E()},onError:w=>{t.error(e("session.terminateAllFailed",{error:w,defaultValue:"Failed to terminate all other sessions: {{error}}"}))},onFinally:()=>{c(!1),d(!1),g(!1)},onBefore:()=>{c(!0)},manual:!0}),F=[{title:e("session.type",{defaultValue:"Type"}),dataIndex:"type",key:"type",render:w=>w==="mcp"?n.jsxRuntimeExports.jsx(o.Tag,{color:"purple",children:e("session.typeMCP",{defaultValue:"MCP"})}):n.jsxRuntimeExports.jsx(o.Tag,{children:e("session.typeConsole",{defaultValue:"Console"})})},{title:e("session.device"),dataIndex:"user_agent",key:"device",render:(w,R)=>n.jsxRuntimeExports.jsxs(o.Space,{direction:"vertical",size:0,children:[n.jsxRuntimeExports.jsxs(o.Space,{children:[R.type==="mcp"?n.jsxRuntimeExports.jsx(z.ApiOutlined,{}):n.jsxRuntimeExports.jsx(z.LaptopOutlined,{}),n.jsxRuntimeExports.jsx(De,{strong:!0,children:R.client_name||w})]}),R.type==="mcp"?n.jsxRuntimeExports.jsx(De,{type:"secondary",children:R.organization_name||R.organization_id}):n.jsxRuntimeExports.jsxs(o.Space,{children:[n.jsxRuntimeExports.jsx(z.EnvironmentOutlined,{}),n.jsxRuntimeExports.jsx(De,{type:"secondary",children:R.location})]})]})},{title:e("session.ipAddress"),dataIndex:"ip_address",key:"ip_address",render:w=>w?n.jsxRuntimeExports.jsxs(o.Space,{children:[n.jsxRuntimeExports.jsx(z.GlobalOutlined,{}),n.jsxRuntimeExports.jsx("span",{children:w})]}):n.jsxRuntimeExports.jsx(De,{type:"secondary",children:"-"})},{title:e("session.lastActive"),dataIndex:"last_active_at",key:"last_active",render:w=>n.jsxRuntimeExports.jsxs(o.Space,{children:[n.jsxRuntimeExports.jsx(z.ClockCircleOutlined,{}),n.jsxRuntimeExports.jsx("span",{children:X.formatDate(w)})]})},{title:e("session.status"),key:"status",render:w=>w.is_current?n.jsxRuntimeExports.jsx(o.Tag,{color:"green",children:e("session.current")}):n.jsxRuntimeExports.jsx(o.Tag,{color:"blue",children:e("session.active")})},{title:s("actions"),key:"action",render:w=>w.is_current?n.jsxRuntimeExports.jsx(De,{type:"secondary",children:e("session.currentSession")}):n.jsxRuntimeExports.jsx(o.Popconfirm,{title:e("session.confirmTerminate"),onConfirm:()=>j(w.id),okText:s("confirm"),cancelText:s("cancel"),children:n.jsxRuntimeExports.jsx(o.Button,{type:"link",danger:!0,loading:r===w.id,children:e("session.terminate")})})}];return n.jsxRuntimeExports.jsxs(o.Space,{direction:"vertical",style:{padding:8,width:"100%"},children:[n.jsxRuntimeExports.jsxs(o.Space,{direction:"horizontal",style:{float:"right"},children:[f.length>1&&n.jsxRuntimeExports.jsx(o.Button,{danger:!0,loading:a,onClick:()=>{g(!1),d(!0)},children:e("session.terminateOthers")}),n.jsxRuntimeExports.jsx(o.Button,{onClick:()=>E(),loading:x,children:s("refresh")})]}),!x&&f.length===0?n.jsxRuntimeExports.jsx(o.Empty,{description:e("session.noSessions")}):n.jsxRuntimeExports.jsx(o.Table,{columns:F,dataSource:f,rowKey:"id",loading:x,pagination:!1}),n.jsxRuntimeExports.jsx(o.Modal,{title:e("session.terminateOthers"),open:u,onCancel:()=>{d(!1),g(!1)},onOk:()=>C(),confirmLoading:a,okText:s("confirm"),cancelText:s("cancel"),okButtonProps:{danger:!0},children:n.jsxRuntimeExports.jsxs(o.Space,{direction:"vertical",children:[n.jsxRuntimeExports.jsx("span",{children:e("session.confirmTerminateAll")}),n.jsxRuntimeExports.jsx(o.Checkbox,{checked:p,onChange:w=>g(w.target.checked),children:e("session.includeMCP",{defaultValue:"Also terminate MCP sessions"})})]})})]})};function Rn(t){const{parsed:e,isJSON:s}=X.tryParseJSON(t);return s&&typeof e=="object"&&e!==null?{text:t,value:e}:{text:t}}function Ts(t){if(typeof t=="string")return{text:t};const e=JSON.stringify(t,null,2);return typeof t=="object"&&t!==null?{text:e,value:t}:{text:e}}const En=({children:t,fallback:e})=>{const[s,r]=m.useState(!1);return m.useEffect(()=>{let i=0;const a=window.requestAnimationFrame(()=>{i=window.requestAnimationFrame(()=>r(!0))});return()=>{window.cancelAnimationFrame(a),window.cancelAnimationFrame(i)}},[]),s?n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:t}):n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:e??n.jsxRuntimeExports.jsx("div",{style:{textAlign:"center",padding:"16px 0"},children:n.jsxRuntimeExports.jsx(o.Spin,{size:"small"})})})},bn=({payload:t,maxHeight:e})=>{const[s,r]=m.useState("raw"),i=n.jsxRuntimeExports.jsx("pre",{style:{background:"var(--ant-color-bg-container)",border:"1px solid var(--ant-color-border)",borderRadius:6,padding:12,maxHeight:e,overflow:"auto",fontSize:12,lineHeight:1.5,whiteSpace:"pre-wrap",wordBreak:"break-all",margin:0},children:t.text});return t.value?n.jsxRuntimeExports.jsxs("div",{style:{position:"relative"},children:[n.jsxRuntimeExports.jsx("div",{className:"json-block-mode-toggle",style:{position:"absolute",top:6,right:6,zIndex:2},children:n.jsxRuntimeExports.jsx(o.Segmented,{size:"small",value:s,onChange:a=>r(a),options:[{value:"raw",icon:n.jsxRuntimeExports.jsx(z.AlignLeftOutlined,{}),title:"Raw"},{value:"json",icon:n.jsxRuntimeExports.jsx(z.CodeOutlined,{}),title:"JSON"}]})}),s==="json"?n.jsxRuntimeExports.jsx(En,{children:n.jsxRuntimeExports.jsx(cr,{style:{background:"var(--ant-color-bg-container)",border:"1px solid var(--ant-color-border)",borderRadius:6,padding:12,maxHeight:e,overflow:"auto",whiteSpace:"pre-wrap",wordBreak:"break-all",margin:0},value:t.value})}):i]}):i},Cs=({open:t,details:e,onClose:s})=>{const{t:r}=W.useTranslation("authorization"),i=m.useMemo(()=>Rn(X.formatAuditDetailsJson(e)),[e]);return n.jsxRuntimeExports.jsx(o.Drawer,{title:r("auditLog.details"),open:t,onClose:s,width:800,destroyOnHidden:!0,getContainer:".site-layout",styles:{body:{paddingRight:0},wrapper:{maxWidth:"100%"}},children:n.jsxRuntimeExports.jsx("div",{style:{paddingRight:24},children:n.jsxRuntimeExports.jsx(bn,{payload:i,maxHeight:"calc(100vh - 160px)"})})})},{RangePicker:Is}=o.DatePicker,{Option:_t}=o.Select,Ls=t=>t||"N/A",Ms=(t,e)=>t==="success"?n.jsxRuntimeExports.jsx(o.Tag,{color:"success",children:e("statuses.success")}):n.jsxRuntimeExports.jsx(o.Tag,{color:"error",children:e("statuses.failed")}),Ns=({userId:t,request:e=r=>t?J.api.authorization.getUserLogs({id:t,...r}):J.api.authorization.getCurrentUserLogs(r),columnsFilter:s=r=>r})=>{const{message:r}=o.App.useApp(),{t:i,i18n:a}=W.useTranslation("authorization"),{t:c}=W.useTranslation("common"),[u,d]=m.useState([]),p=m.useMemo(()=>X.buildAuditActionOptions(u,i),[u,i]),[g,f]=m.useState(null),[x,E]=m.useState({current:1,pageSize:10,total:0}),[j,C]=m.useState({}),[F]=o.Form.useForm(),{loading:w,run:R,data:{data:k}={}}=le.useRequest(async(T=j,v=1,L=10)=>e({...T,current:v??1,page_size:L??10}),{onError(T){r.error(i("auditLog.fetchFailed",{error:T}))},onSuccess({total:T}){E(v=>({...v,total:T}))}});m.useEffect(()=>{R(j,1,x.pageSize)},[]),m.useEffect(()=>{J.api.authorization.listPermissions().then(T=>{d(T??[])}).catch(()=>{d([])})},[]);const N=T=>{E({...x,current:T.current||1,pageSize:T.pageSize||10}),R(j,T.current,T.pageSize)},V=T=>{var L,B,$,te;const v={search:T.search,action:X.resolveAuditActionFilter(T.action,p),status:T.status,start_time:(B=(L=T.dateRange)==null?void 0:L[0])==null?void 0:B.toISOString(),end_time:(te=($=T.dateRange)==null?void 0:$[1])==null?void 0:te.toISOString()};C(v),E(D=>({...D,current:1})),R(v,1,x.pageSize)},Q=()=>{F.resetFields(),C({}),E({...x,current:1}),R({},1,x.pageSize)},S=[{title:i("auditLog.timestamp"),dataIndex:"timestamp",key:"timestamp",width:X.AUDIT_TABLE_COLUMNS.timestamp.width,render:T=>X.formatDate(T)},{title:i("auditLog.action"),dataIndex:"action",key:"action",onCell:()=>({style:{minWidth:X.AUDIT_TABLE_COLUMNS.operation.minWidth}}),render:(T,v)=>X.formatAuditOperation(v,i,a.language)},{title:i("auditLog.user_agent"),dataIndex:"user_agent",key:"user_agent",width:X.AUDIT_TABLE_COLUMNS.userAgent.width,ellipsis:X.AUDIT_TABLE_COLUMNS.userAgent.ellipsis,render:T=>n.jsxRuntimeExports.jsx(o.Typography.Text,{ellipsis:{tooltip:T||"N/A"},children:T||"N/A"})},{title:i("auditLog.ip"),dataIndex:"ip",key:"ip",width:X.AUDIT_TABLE_COLUMNS.ip.width,ellipsis:X.AUDIT_TABLE_COLUMNS.ip.ellipsis,render:T=>Ls(T)},{title:i("auditLog.status"),dataIndex:"status",key:"status",width:X.AUDIT_TABLE_COLUMNS.status.width,render:T=>Ms(T,i)},{title:i("auditLog.details"),dataIndex:"details",key:"details",width:X.AUDIT_TABLE_COLUMNS.details.width,render:(T,v)=>n.jsxRuntimeExports.jsx(o.Button,{type:"link",icon:n.jsxRuntimeExports.jsx(z.EyeOutlined,{}),onClick:()=>f(v)})}],I=s(S).map(T=>T.key!=="username"?T:{...T,width:T.width??X.AUDIT_TABLE_COLUMNS.username.width,ellipsis:T.ellipsis??X.AUDIT_TABLE_COLUMNS.username.ellipsis,render:T.render??(v=>n.jsxRuntimeExports.jsx(o.Typography.Text,{ellipsis:{tooltip:v},children:v}))}),G=I.some(T=>T.key==="username");return n.jsxRuntimeExports.jsxs("div",{children:[n.jsxRuntimeExports.jsx(o.Card,{style:{marginBottom:16},children:n.jsxRuntimeExports.jsx(o.Form,{form:F,layout:"horizontal",onFinish:V,initialValues:j,children:n.jsxRuntimeExports.jsxs(o.Row,{gutter:[16,16],children:[n.jsxRuntimeExports.jsx(o.Col,{xxl:6,xl:6,lg:8,sm:12,xs:24,children:n.jsxRuntimeExports.jsx(o.Form.Item,{name:"search",noStyle:!0,children:n.jsxRuntimeExports.jsx(o.Input,{placeholder:i("auditLog.searchPlaceholder")})})}),n.jsxRuntimeExports.jsx(o.Col,{xxl:4,xl:6,lg:8,sm:12,xs:24,children:n.jsxRuntimeExports.jsx(o.Form.Item,{name:"action",noStyle:!0,children:n.jsxRuntimeExports.jsx(o.AutoComplete,{allowClear:!0,options:p,placeholder:i("auditLog.selectAction"),style:{width:"100%"},filterOption:(T,v)=>{const L=T.trim().toLowerCase();if(!L)return!0;const B=String((v==null?void 0:v.value)??"").toLowerCase(),$=String((v==null?void 0:v.label)??"").toLowerCase();return B.includes(L)||$.includes(L)}})})}),n.jsxRuntimeExports.jsx(o.Col,{xxl:3,xl:6,lg:8,sm:12,xs:24,children:n.jsxRuntimeExports.jsx(o.Form.Item,{name:"status",noStyle:!0,children:n.jsxRuntimeExports.jsxs(o.Select,{allowClear:!0,placeholder:i("auditLog.selectStatus"),style:{width:"100%"},children:[n.jsxRuntimeExports.jsx(_t,{value:"success",children:i("statuses.success")}),n.jsxRuntimeExports.jsx(_t,{value:"failed",children:i("statuses.failed")})]})})}),n.jsxRuntimeExports.jsx(o.Col,{xxl:6,xl:6,lg:10,md:12,sm:12,xs:24,children:n.jsxRuntimeExports.jsx(o.Form.Item,{name:"dateRange",noStyle:!0,children:n.jsxRuntimeExports.jsx(Is,{style:{width:"100%"}})})}),n.jsxRuntimeExports.jsx(o.Col,{xxl:5,xl:24,lg:14,md:24,sm:24,xs:24,style:{textAlign:"right"},children:n.jsxRuntimeExports.jsxs(o.Space,{children:[n.jsxRuntimeExports.jsx(o.Button,{onClick:Q,children:c("reset")}),n.jsxRuntimeExports.jsx(o.Button,{type:"primary",htmlType:"submit",icon:n.jsxRuntimeExports.jsx(z.SearchOutlined,{}),children:c("search")})]})})]})})}),n.jsxRuntimeExports.jsx(o.Card,{children:n.jsxRuntimeExports.jsx(o.Table,{rowKey:"id",columns:I,dataSource:k,tableLayout:"fixed",pagination:{...x,showSizeChanger:!0,showTotal:T=>c("totalItems",{total:T})},loading:w,onChange:N,scroll:{x:X.auditTableScrollX(G)}})}),n.jsxRuntimeExports.jsx(Cs,{open:!!g,details:g==null?void 0:g.details,onClose:()=>f(null)})]})},{Text:Fs}=o.Typography,As=({kind:t,subjectId:e,readOnly:s})=>{const{message:r}=o.App.useApp(),{t:i}=W.useTranslation("authorization"),{t:a}=W.useTranslation("common"),[c]=o.Form.useForm(),u=t==="user"?J.api.authorization.getUserRateLimit:J.api.authorization.getServiceAccountRateLimit,d=t==="user"?J.api.authorization.updateUserRateLimit:J.api.authorization.updateServiceAccountRateLimit,{data:p,loading:g,refresh:f}=le.useRequest(()=>u({id:e}),{ready:!!e,refreshDeps:[e,t],onSuccess:R=>{c.setFieldsValue({rate:R.rate,period:R.period||"1m",burst:R.burst,quota:R.quota,enabled:R.enabled!==!1})}}),{run:x,loading:E}=le.useRequest(async R=>d({id:e},{...R,clear:!1,inherited:!1,enabled:R.enabled!==!1}),{manual:!0,onSuccess:()=>{r.success(i("rateLimit.saveSuccess",{defaultValue:"Rate limit override saved"})),f()},onError:R=>{r.error(R.message||i("rateLimit.saveFailed",{defaultValue:"Failed to save override"}))}}),{run:j,loading:C}=le.useRequest(async()=>d({id:e},{clear:!0,rate:0,burst:0,quota:0,period:"",quota_period:"",enabled:!1,inherited:!0}),{manual:!0,onSuccess:()=>{r.success(i("rateLimit.resetSuccess",{defaultValue:"Override cleared; type default restored"})),f()},onError:R=>{r.error(R.message)}}),{run:F,loading:w}=le.useRequest(async()=>t==="user"?J.api.authorization.resetUserRateLimit({id:e}):J.api.authorization.resetServiceAccountRateLimit({id:e}),{manual:!0,onSuccess:()=>{r.success(i("rateLimit.resetCountersSuccess",{defaultValue:"Counters reset"}))},onError:R=>{r.error(R.message)}});return n.jsxRuntimeExports.jsxs(o.Form,{form:c,layout:"vertical",onFinish:x,disabled:s||g,style:{maxWidth:480,marginTop:16},children:[(p==null?void 0:p.inherited)&&n.jsxRuntimeExports.jsx(o.Alert,{type:"info",showIcon:!0,style:{marginBottom:16},message:i("rateLimit.inherited",{defaultValue:"Using the type default. Save to create a subject-specific override."})}),n.jsxRuntimeExports.jsx(o.Form.Item,{name:"rate",label:i("rateLimit.rate",{defaultValue:"Rate"}),rules:[{required:!0}],children:n.jsxRuntimeExports.jsx(o.InputNumber,{min:1,style:{width:"100%"}})}),n.jsxRuntimeExports.jsx(o.Form.Item,{name:"period",label:i("rateLimit.period",{defaultValue:"Period"}),extra:i("rateLimit.periodHint",{defaultValue:"Examples: 1s, 1m, 1h"}),children:n.jsxRuntimeExports.jsx(o.Input,{placeholder:"1m"})}),n.jsxRuntimeExports.jsx(o.Form.Item,{name:"burst",label:i("rateLimit.burst",{defaultValue:"Burst"}),children:n.jsxRuntimeExports.jsx(o.InputNumber,{min:1,style:{width:"100%"}})}),n.jsxRuntimeExports.jsx(o.Form.Item,{name:"quota",label:i("rateLimit.quota",{defaultValue:"Daily quota (0 = none)"}),children:n.jsxRuntimeExports.jsx(o.InputNumber,{min:0,style:{width:"100%"}})}),n.jsxRuntimeExports.jsx(o.Form.Item,{name:"enabled",label:i("rateLimit.enabled",{defaultValue:"Enabled"}),valuePropName:"checked",extra:i("rateLimit.enabledHint",{defaultValue:"Off: this override is ignored and the type default applies. Use Reset to default to delete the override."}),children:n.jsxRuntimeExports.jsx(o.Switch,{})}),!s&&n.jsxRuntimeExports.jsxs(o.Space,{children:[n.jsxRuntimeExports.jsx(o.Button,{type:"primary",htmlType:"submit",loading:E,children:a("save",{defaultValue:"Save"})}),n.jsxRuntimeExports.jsx(o.Popconfirm,{title:i("rateLimit.resetCountersConfirm",{defaultValue:"Reset rate-limit and quota counters for this subject? They will be able to send requests immediately."}),onConfirm:()=>F(),children:n.jsxRuntimeExports.jsx(o.Button,{htmlType:"button",icon:n.jsxRuntimeExports.jsx(z.UndoOutlined,{}),loading:w,children:i("rateLimit.resetCounters",{defaultValue:"Reset counters"})})}),!(p!=null&&p.inherited)&&n.jsxRuntimeExports.jsx(o.Button,{onClick:()=>j(),loading:C,children:i("rateLimit.resetToDefault",{defaultValue:"Reset to default"})})]}),(p==null?void 0:p.inherited)&&n.jsxRuntimeExports.jsx(Fs,{type:"secondary",children:i("rateLimit.sourceHint",{defaultValue:"Values shown are inherited."})})]})};function Ps({value:t,onChange:e,disabled:s,hasSavedSecret:r=!1,placeholder:i}){const{t:a}=W.useTranslation("common"),[c,u]=m.useState(!r||t!==void 0);return r&&!c?n.jsxRuntimeExports.jsxs(o.Space.Compact,{style:{width:"100%"},children:[n.jsxRuntimeExports.jsx(o.Input.Password,{disabled:!0,value:"********",style:{flex:1}}),n.jsxRuntimeExports.jsx(o.Button,{disabled:s,onClick:()=>{u(!0),e==null||e("")},children:a("changeSecret",{defaultValue:"Change"})})]}):n.jsxRuntimeExports.jsxs(o.Space,{direction:"vertical",style:{width:"100%"},size:4,children:[n.jsxRuntimeExports.jsx(o.Input.Password,{disabled:s,value:t??"",placeholder:i,autoComplete:"new-password",onChange:d=>e==null?void 0:e(d.target.value)}),r&&n.jsxRuntimeExports.jsx(o.Typography.Link,{onClick:()=>{u(!1),e==null||e(void 0)},children:a("keepSavedSecret",{defaultValue:"Keep saved secret"})})]})}const{Text:Ot}=o.Typography,Ds={debug:"default",info:"processing",warn:"warning",error:"error"},Bs=({taskId:t,poll:e})=>{const{t:s}=W.useTranslation("task"),{data:r=[],loading:i}=le.useRequest(()=>t?J.api.tasks.getTaskLogs({id:t}):Promise.reject(new Error("No task id")),{refreshDeps:[t],ready:!!t,pollingInterval:e?2e3:0});return n.jsxRuntimeExports.jsx(o.Card,{title:s("logsTitle",{defaultValue:"Task logs"}),size:"small",style:{marginTop:16},children:i&&!r.length?n.jsxRuntimeExports.jsx("div",{style:{textAlign:"center",padding:24},children:n.jsxRuntimeExports.jsx(o.Spin,{})}):r.length?n.jsxRuntimeExports.jsx("pre",{style:{margin:0,padding:12,maxHeight:320,overflow:"auto",fontSize:12,background:"var(--ant-colorFillTertiary)",borderRadius:6,whiteSpace:"pre-wrap",wordBreak:"break-all"},children:r.map(a=>n.jsxRuntimeExports.jsxs("div",{style:{marginBottom:4},children:[n.jsxRuntimeExports.jsx(Ot,{type:"secondary",style:{fontSize:11},children:a.created_at?X.formatDate(a.created_at):""}),a.level&&n.jsxRuntimeExports.jsxs(Ot,{type:Ds[a.level],style:{marginLeft:8,fontSize:11},children:["[",a.level,"]"]}),n.jsxRuntimeExports.jsx("div",{style:{display:"inline",marginLeft:8},children:a.message})]},a.id))}):n.jsxRuntimeExports.jsx(o.Empty,{description:s("noLogs",{defaultValue:"No logs yet."})})})},zs=se.createStyles(({token:t,css:e})=>({wrap:e`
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
  `}));function Vs(t){const e=t.trim();if(!e)return"";try{return JSON.stringify(JSON.parse(e),null,2)}catch{return e}}function $s(t){const e=t.description;if(typeof e=="string"&&e.trim())return e.trim();try{const s=JSON.parse(t.arguments||"{}");return typeof s.description=="string"?s.description.trim():""}catch{return""}}function wn(t,e){return t?t.id==="approve"?e("chat.hitlExecute",{defaultValue:t.label||"Execute"}):t.id==="reject"?e("chat.hitlDontExecute",{defaultValue:t.label||"Don't execute"}):t.label:""}function _s(t,e,s){var i;const r=(i=t.options)==null?void 0:i.find(a=>a.id===e);return wn(r,s)||e||"…"}const Os=({card:t,submitting:e=!1,onSelect:s})=>{var F,w;const{t:r}=W.useTranslation("ai"),{styles:i}=zs(),a=Vs(t.arguments||""),[c,u]=m.useState(t.selected_option_id||"");m.useEffect(()=>{u(t.selected_option_id||"")},[t.selected_option_id,t.tool_call_id]);const d=c||t.selected_option_id||"",p=((F=t.title)==null?void 0:F.trim())||t.tool_name,g=!!((w=t.title)!=null&&w.trim()&&t.tool_name&&t.title.trim()!==t.tool_name&&t.tool_name!=="ui_choose"),f=t.kind==="choice"||t.tool_name==="ui_choose",x=$s(t),E=!f&&!!a,j=t.status==="abandoned"||t.status==="decided";let C;return t.status==="abandoned"?C=n.jsxRuntimeExports.jsx(o.Typography.Text,{type:"secondary",children:r("chat.hitlAbandoned",{defaultValue:"You continued without choosing."})}):j&&d?C=n.jsxRuntimeExports.jsx(o.Typography.Text,{children:r("chat.hitlChose",{defaultValue:"You chose {{label}}.",label:_s(t,d,r)})}):j?C=n.jsxRuntimeExports.jsx(o.Typography.Text,{children:r("chat.hitlChose",{defaultValue:"You chose {{label}}.",label:"…"})}):C=n.jsxRuntimeExports.jsx("div",{className:i.actions,children:(t.options??[]).map(R=>{const k=d===R.id;return n.jsxRuntimeExports.jsx(o.Button,{className:i.action,type:k?"primary":"default",loading:e&&k,disabled:e,onClick:()=>{u(R.id),s==null||s(R.id)},children:n.jsxRuntimeExports.jsxs(o.Flex,{vertical:!0,align:"flex-start",children:[n.jsxRuntimeExports.jsx("span",{children:wn(R,r)}),R.description?n.jsxRuntimeExports.jsx("span",{style:{fontSize:12,fontWeight:400,opacity:.85},children:R.description}):null]})},R.id)})}),n.jsxRuntimeExports.jsxs("div",{className:i.wrap,children:[n.jsxRuntimeExports.jsxs("div",{className:i.header,children:[n.jsxRuntimeExports.jsx("span",{className:i.title,children:p}),g?n.jsxRuntimeExports.jsx(o.Typography.Text,{className:i.toolName,type:"secondary",code:!0,children:t.tool_name}):null]}),n.jsxRuntimeExports.jsxs(o.Flex,{vertical:!0,gap:8,children:[x?n.jsxRuntimeExports.jsx("div",{className:i.description,children:x}):null,E?n.jsxRuntimeExports.jsx(o.Collapse,{className:i.arguments,ghost:!0,size:"small",items:[{key:"arguments",label:r("chat.hitlArguments",{defaultValue:"Arguments"}),children:n.jsxRuntimeExports.jsx("pre",{className:i.argsPre,children:a})}]}):null,C]})]})};function Us(t){try{return JSON.stringify(JSON.parse(t),null,2)}catch{return t}}const nt=se.createStyles(({token:t,css:e})=>({root:e`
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
  `}));function qs({open:t}){const{styles:e,cx:s}=nt();return n.jsxRuntimeExports.jsx("svg",{className:s(e.chevron,t&&e.chevronOpen),width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",children:n.jsxRuntimeExports.jsx("path",{d:"M6 4.5 10 8 6 11.5",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})})}function Hs(){return n.jsxRuntimeExports.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",children:[n.jsxRuntimeExports.jsx("rect",{x:"6",y:"6",width:"7",height:"7",rx:"1.4",fill:"none",stroke:"currentColor",strokeWidth:"1.5"}),n.jsxRuntimeExports.jsx("path",{d:"M10 6V4.2A1.2 1.2 0 0 0 8.8 3H4.2A1.2 1.2 0 0 0 3 4.2v4.6A1.2 1.2 0 0 0 4.2 10H6",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}function Ws(){return n.jsxRuntimeExports.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",children:n.jsxRuntimeExports.jsx("path",{d:"M3.5 8.2 6.4 11 12.5 5",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})})}function Ut({call:t}){var d;const{styles:e,cx:s}=nt(),{t:r}=W.useTranslation("ai"),i=t.status==="running"||t.status==="pending",a=t.status==="failed",c=a?r("chat.toolFailed",{defaultValue:"Failed"}):i?r("chat.toolRunning",{defaultValue:"Running"}):r("chat.toolDone",{defaultValue:"Done"}),u=(d=t.title)==null?void 0:d.trim();return n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsx("code",{className:e.name,children:t.name}),u?n.jsxRuntimeExports.jsx("span",{className:e.title,title:u,children:u}):null,n.jsxRuntimeExports.jsx("span",{className:s(e.status,i&&e.statusRunning,a&&e.statusFailed),children:c})]})}function Ks({call:t}){const{styles:e}=nt(),s=t.status==="running"||t.status==="pending";return t.arguments?n.jsxRuntimeExports.jsx("section",{className:e.run,"aria-busy":s,children:n.jsxRuntimeExports.jsxs("details",{className:e.run,children:[n.jsxRuntimeExports.jsx("summary",{className:e.summary,children:n.jsxRuntimeExports.jsx(Ut,{call:t})}),n.jsxRuntimeExports.jsx("pre",{className:e.pre,children:Us(t.arguments)})]})}):n.jsxRuntimeExports.jsx("section",{className:e.run,"aria-busy":s,children:n.jsxRuntimeExports.jsx("p",{className:e.line,children:n.jsxRuntimeExports.jsx(Ut,{call:t})})})}function Js({text:t,tools:e=[],live:s=!1,align:r="start"}){const{styles:i,cx:a}=nt(),{t:c}=W.useTranslation("ai"),[u,d]=m.useState(s),[p,g]=m.useState(!1),f=p?c("chat.copied",{defaultValue:"Copied"}):c("chat.copyMessage",{defaultValue:"Copy message"}),x=u?c("chat.hideToolCalls",{defaultValue:"Hide tool calls"}):c("chat.showToolCalls",{defaultValue:"Show tool calls"});async function E(){try{await X.copyText(t),g(!0),window.setTimeout(()=>g(!1),1200)}catch{g(!1)}}return!t&&e.length===0?null:n.jsxRuntimeExports.jsxs("div",{className:a("chat-message-actions",i.root,r==="end"&&i.rootEnd,u&&e.length>0&&"has-tools"),children:[n.jsxRuntimeExports.jsxs("div",{className:i.actions,children:[t?n.jsxRuntimeExports.jsx(o.Tooltip,{title:f,placement:"bottom",children:n.jsxRuntimeExports.jsx("button",{type:"button",className:i.action,"aria-label":f,onClick:()=>void E(),children:p?n.jsxRuntimeExports.jsx(Ws,{}):n.jsxRuntimeExports.jsx(Hs,{})})}):null,e.length>0?n.jsxRuntimeExports.jsx(o.Tooltip,{title:x,placement:"bottom",children:n.jsxRuntimeExports.jsx("button",{type:"button",className:i.action,"aria-expanded":u,"aria-label":x,onClick:()=>d(j=>!j),children:n.jsxRuntimeExports.jsx(qs,{open:u})})}):null]}),e.length>0?n.jsxRuntimeExports.jsx("div",{className:a("chat-tool-log",i.rows),hidden:!u,children:e.map(j=>n.jsxRuntimeExports.jsx(Ks,{call:j},j.id))}):null]})}const Ys=4,Gs=1,Xs=4;function Zs(t,e){return vn(t,e,"attachment")}function Qs(t,e){return vn(t,e,"skill")}function vn(t,e,s){let r=!1;const i=[];for(const a of t){if(a.type===s&&a.id===e){r=!0;continue}i.push(a)}return r?Ve(i):t}function ei(t,e,s){let r="";for(const i of t)i.type==="text"?r+=i.text:i.type==="skill"&&(r+=s(i.id));return r}function ti(t,e,s){const r=e<0||e>t.length?t.length:e;return{nodes:t.slice(0,r).concat(s,t.slice(r)),caret:r+s.length}}function at(t,e,s){let r=0;for(const a of t)a.type==="attachment"&&s.get(a.id)===e&&(r+=1);return r<(e==="image"?Ys:e==="audio"?Gs:Xs)}function Ve(t){const e=[];for(const s of t){const r=e[e.length-1];if(s.type==="text"&&(r==null?void 0:r.type)==="text"){e[e.length-1]={type:"text",id:r.id,text:r.text+s.text};continue}e.push(s)}return e}const kn=["image/png","image/jpeg","image/webp","image/gif"],wt=["audio/wav","audio/mpeg","audio/mp4","audio/webm"],ni=["text/plain","text/markdown","text/csv","text/html","text/css","text/javascript","text/x-python","text/x-go","text/x-java-source","text/x-sh","text/x-yaml","text/yaml","text/xml","application/json","application/javascript","application/xml","application/x-yaml","application/toml"],Sn=512*1024,ri=256*1024,si=8*1024*1024-64*1024,He="skill:",xt="domain:";function me(){const t=globalThis.crypto;return t&&typeof t.randomUUID=="function"?t.randomUUID():`n-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function Re(t,e){return`${t==="skill"?He:xt}${encodeURIComponent(e)}`}function Fe(t){const e=t.startsWith(He)?He:t.startsWith(xt)?xt:"";if(!e)return null;try{return{type:e===He?"skill":"domain",value:decodeURIComponent(t.slice(e.length))}}catch{return null}}function Tn(t){let e="";for(const s of t)s.type==="text"&&(e+=s.text);return e}function qt(t,e){return e.some(s=>s.status==="uploading"||s.status==="error")?!1:Tn(t).trim()?!0:e.length>0}function lt(t){return new Map(t.map(e=>[e.id,e.kind]))}function Me(t){var r;let e=t;(e.length===0||((r=e[0])==null?void 0:r.type)!=="text")&&(e=[{type:"text",id:me(),text:""},...e]);const s=e[e.length-1];return(!s||s.type!=="text")&&(e=[...e,{type:"text",id:me(),text:""}]),e}function ii(t){if(t.length===0)return 0;const e=t[t.length-1];return(e==null?void 0:e.type)==="text"&&e.text===""&&t.length>1?t.length-1:t.length}function ht(t,e){const s=e[e.length-1];if(s){const a=t.findIndex(u=>u.id===s.id),c=a>=0?t[a+1]:void 0;if((c==null?void 0:c.type)==="text")return{id:c.id,offset:0}}const r=[...t].reverse().find(a=>a.type==="text");if((r==null?void 0:r.type)==="text")return{id:r.id,offset:r.text.length};const i=t.find(a=>a.type==="text");return{id:(i==null?void 0:i.type)==="text"?i.id:me(),offset:0}}function ge(t,e,s){let r=Ve(t);if(s.length===0){const u=Me(r);return{nodes:u,caret:ht(u,[])}}const i=e?r.findIndex(u=>u.id===e.id&&u.type==="text"):-1;let a=ii(r);if(e&&i>=0){const u=r[i];if((u==null?void 0:u.type)==="text"){const d=Math.max(0,Math.min(e.offset,u.text.length));if(d>0&&d<u.text.length){const p=me();r=[...r.slice(0,i),{type:"text",id:u.id,text:u.text.slice(0,d)},{type:"text",id:p,text:u.text.slice(d)},...r.slice(i+1)],a=i+1}else d===0?a=i:a=i+1}}const c=Me(Ve(ti(r,a,s).nodes));return{nodes:c,caret:ht(c,s)}}function ct(t,e,s){if(!s){const d=Me(Ve(t));return{nodes:d,caret:ht(d,[])}}const r=e?t.findIndex(d=>d.id===e.id&&d.type==="text"):-1;if(!e||r<0){const d=Me(Ve(t)),p=d.length-1,g=d[p];if((g==null?void 0:g.type)==="text"){const f=d.slice(),x={type:"text",id:g.id,text:g.text+s};return f[p]=x,{nodes:f,caret:{id:g.id,offset:x.text.length}}}return ge(d,null,[{type:"text",id:me(),text:s}])}const i=t[r];if((i==null?void 0:i.type)!=="text")return ge(t,null,[{type:"text",id:me(),text:s}]);const a=Math.max(0,Math.min(e.offset,i.text.length)),c=t.slice(),u={type:"text",id:i.id,text:i.text.slice(0,a)+s+i.text.slice(a)};return c[r]=u,{nodes:Me(c),caret:{id:i.id,offset:a+s.length}}}function Ht(t,e,s){const r=t.findIndex(d=>d.id===e.id&&d.type==="text"),i=r>=0?t[r]:void 0;if(!i||i.type!=="text")return ge(t,null,s);const a=i.text.slice(0,e.start),c=i.text.slice(e.end),u=t.map((d,p)=>p===r?{type:"text",id:i.id,text:a+c}:d);return ge(u,{id:i.id,offset:a.length},s)}function oi(t,e){if(!e)return null;const s=t.findIndex(p=>p.id===e.id&&p.type==="text"),r=s>=0?t[s]:void 0;if(!r||r.type!=="text")return null;const i=Math.max(0,Math.min(e.offset,r.text.length)),a=r.text.slice(0,i),c=/(?:^|\s)@([^\s@]*)$/.exec(a);if(!c)return null;const u=c[1]??"",d=a.length-u.length-1;return d===0&&s>0?null:{id:r.id,start:d,end:i,query:u}}function ai(t,e){const s=t.findIndex(d=>d.id===e&&d.type!=="text"),r=s>=0?t[s]:void 0;if(!r||r.type==="text")return{nodes:t,caret:null};const i=t[s-1],a=r.type==="attachment"?Zs(t,e):Qs(t,e),c=Me(a);if((i==null?void 0:i.type)==="text")return{nodes:c,caret:{id:i.id,offset:i.text.length}};const u=c.find(d=>d.type==="text");return{nodes:c,caret:(u==null?void 0:u.type)==="text"?{id:u.id,offset:0}:null}}function li(t){const e=[];for(const s of t){if(s.type!=="skill")continue;const r=Fe(s.id);(r==null?void 0:r.type)==="domain"&&e.push(r.value)}return e}function ci(t,e){const s=li(t);if(s.length===e.length&&s.every((a,c)=>a===e[c]))return t;const r=t.filter(a=>{var c;return a.type!=="skill"?!0:((c=Fe(a.id))==null?void 0:c.type)!=="domain"}),i=e.map(a=>({type:"skill",id:Re("domain",a)}));return ge(r,null,i).nodes}function ui(t){const e=t.filter(r=>r.type==="skill"),s=[{type:"text",id:me(),text:""}];return ge(s,null,e).nodes}function Wt(t,e,s){const r=Re(e,s);return t.some(i=>i.type==="skill"&&i.id===r)}function Ke(t){return kn.includes(t)}function Je(t){return wt.includes(t)}function Ye(t){return ni.includes(t)}const di={".wav":"audio/wav",".mp3":"audio/mpeg",".mp4":"audio/mp4",".m4a":"audio/mp4",".webm":"audio/webm"},pi={".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".gif":"image/gif"},$e={".txt":"text/plain",".log":"text/plain",".md":"text/markdown",".markdown":"text/markdown",".csv":"text/csv",".html":"text/html",".htm":"text/html",".css":"text/css",".js":"text/javascript",".mjs":"text/javascript",".cjs":"text/javascript",".ts":"text/plain",".tsx":"text/plain",".jsx":"text/javascript",".json":"application/json",".yaml":"text/yaml",".yml":"text/yaml",".ini":"text/plain",".toml":"application/toml",".xml":"application/xml",".py":"text/x-python",".go":"text/x-go",".java":"text/x-java-source",".sh":"text/x-sh",".bash":"text/x-sh"},mi=Object.keys($e).join(",");function vt(t){var a;let e=((a=(t.type??"").split(";",1)[0])==null?void 0:a.trim().toLowerCase())??"";if((e==="video/webm"||e==="audio/webm")&&(e="audio/webm"),(e==="video/mp4"||e==="audio/mp4")&&(e="audio/mp4"),e==="audio/wave"&&(e="audio/wav"),Ke(e)||Je(e)||Ye(e)||e.startsWith("image/")||e.startsWith("audio/"))return e;const s=(t.name??"").toLowerCase(),r=s.lastIndexOf(".");if(r<0)return e;const i=s.slice(r);return di[i]??pi[i]??$e[i]??e}function Cn(t){return Ke(t)||t.startsWith("image/")?"image":Je(t)||t.startsWith("audio/")?"audio":Ye(t)||Object.values($e).includes(t)?"file":null}function In(t,e,s,r){const i=vt(t);return Ke(i)||i.startsWith("image/")?r.image_in?Ke(i)?t.size>si?"image-size":at(e,"image",s)?null:"image-count":"image-type":"image-disabled":Je(i)||i.startsWith("audio/")?r.audio_in?Je(i)?t.size>Sn?"audio-size":at(e,"audio",s)?null:"audio-count":"audio-type":"audio-disabled":Ye(i)||Object.values($e).includes(i)?!Ye(i)&&!Object.values($e).includes(i)?"file-type":t.size>ri?"file-size":at(e,"file",s)?null:"file-count":"unsupported"}function Kt(t,e,s,r){let i=e;const a=new Map(s),c=[],u=[];return t.forEach((d,p)=>{const g=In(d,i,a,r);if(g){u.includes(g)||u.push(g);return}const f=vt(d),x=Cn(f)??"file",E=`pending-${p}`;i=[...i,{type:"attachment",id:E}],a.set(E,x),c.push(d)}),{accepted:c,reasons:u}}function xi(t,e){const s=e.trim().toLowerCase();return s?t.filter(r=>r.label.toLowerCase().includes(s)):[...t]}function hi(t,e,s){const r=[],i=[],a=[];for(const c of t){if(c.type==="text"){c.text&&r.push({type:"text",text:c.text});continue}if(c.type==="attachment"){const p=e.find(g=>g.id===c.id);if(!(p!=null&&p.fileId))continue;r.push({type:p.kind,file_id:p.fileId,mime:p.mime,name:p.name});continue}const u=Fe(c.id);if(!u)continue;const d=s(c.id);r.push({type:"skill",skill_type:u.type,id:u.value,name:d}),u.type==="skill"?i.push(u.value):a.push(u.value)}return{parts:r,skillIds:i,domains:a}}async function fi(){const t=await navigator.mediaDevices.getDisplayMedia({video:!0}),e=document.createElement("video");e.srcObject=t,await e.play();const s=document.createElement("canvas");return s.width=e.videoWidth,s.height=e.videoHeight,s.getContext("2d").drawImage(e,0,0),t.getTracks().forEach(r=>r.stop()),s}function gi(t,e){const s=document.createElement("canvas");return s.width=e.w,s.height=e.h,s.getContext("2d").drawImage(t,e.x,e.y,e.w,e.h,0,0,e.w,e.h),new Promise((r,i)=>{s.toBlob(a=>a?r(a):i(new Error("Failed to crop screenshot")),"image/png")})}function ji(t){return t.some(e=>e.type==="text"&&e.text.trim().length>0)}function Ge(t=typeof window<"u"?window:{}){return t.isSecureContext?typeof t.SpeechRecognition=="function"||typeof t.webkitSpeechRecognition=="function":!1}function Ln(t){var e;return((e=t.split(";",1)[0])==null?void 0:e.trim().toLowerCase())??""}function yi(t){const e=[];return t.speechSupported&&t.transcript.trim()&&e.push("transcribe"),t.audioIn&&t.audioFile&&t.canAcceptAudio&&e.push("send-voice"),e}const Ri=6e4,Ei=24e3,bi=["audio/webm","audio/mp4","audio/wav","audio/mpeg"];function wi(){if(!(typeof MediaRecorder>"u"||typeof MediaRecorder.isTypeSupported!="function"))return bi.find(t=>MediaRecorder.isTypeSupported(t))}function vi(t){return t.includes("mp4")?"mp4":t.includes("mpeg")||t.includes("mp3")?"mp3":t.includes("wav")?"wav":"webm"}function ki(){if(typeof window>"u"||!Ge(window))return null;const t=window,e=t.SpeechRecognition||t.webkitSpeechRecognition;return e?new e:null}function Si(t,e){if(t.size<1||t.size>Sn)return null;const s=Ln(t.type||e);return wt.includes(s)?new File([t],`voice.${vi(s)}`,{type:s}):null}function Ti({audioIn:t,lang:e,onAutoStop:s}){const[r,i]=m.useState(!1),a=m.useRef(!1),c=m.useRef(null),u=m.useRef(null),d=m.useRef([]),p=m.useRef("audio/webm"),g=m.useRef(null),f=m.useRef(""),x=m.useRef(null),E=m.useRef(null),j=m.useRef(!1),C=m.useRef(s);C.current=s;const F=m.useRef(t);F.current=t;const w=m.useRef(e);w.current=e;const R=typeof window<"u"&&Ge(window),k=()=>{x.current&&(clearTimeout(x.current),x.current=null)},N=()=>{var L,B;(L=g.current)==null||L.abort(),g.current=null;const v=u.current;if(u.current=null,v&&v.state!=="inactive")try{v.stop()}catch{}(B=c.current)==null||B.getTracks().forEach($=>$.stop()),c.current=null},V=m.useCallback(v=>{k(),a.current=!1,i(!1);const L=E.current;return E.current=null,L==null||L(v),v},[]),Q=m.useCallback(async()=>{var $,te;const v=f.current.trim(),L=u.current;let B=null;L&&L.state!=="inactive"&&(B=await new Promise(D=>{L.onstop=()=>{const U=new Blob(d.current,{type:p.current});d.current=[],D(Si(U,p.current))};try{L.stop()}catch{D(null)}}));try{($=g.current)==null||$.stop()}catch{}return g.current=null,(te=c.current)==null||te.getTracks().forEach(D=>D.stop()),c.current=null,u.current=null,!v&&!B?{transcript:"",audioFile:null,error:"empty"}:{transcript:v,audioFile:B}},[]),S=m.useRef(!1),I=m.useCallback(async()=>{if(!a.current||S.current)return{transcript:"",audioFile:null,error:"empty"};S.current=!0,j.current=!1;try{const v=await Q();return V(v)}finally{S.current=!1}},[Q,V]),G=m.useCallback(()=>{j.current=!0,k(),E.current=null,N(),d.current=[],f.current="",a.current=!1,i(!1)},[]),T=m.useCallback(async()=>{var $,te;if(a.current)return;j.current=!1,f.current="",d.current=[];const v=F.current,L=Ge(window);if(!v&&!L)return;let B=null;if(v){try{B=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{const U={transcript:"",audioFile:null,error:"permission"};($=C.current)==null||$.call(C,U);return}if(j.current){B.getTracks().forEach(U=>U.stop());return}c.current=B;const D=wi()??"audio/webm";p.current=D;try{const U={audioBitsPerSecond:Ei};MediaRecorder.isTypeSupported(D)&&(U.mimeType=D);const A=new MediaRecorder(B,U);p.current=Ln(A.mimeType||D),A.ondataavailable=oe=>{oe.data.size>0&&d.current.push(oe.data)},A.start(250),u.current=A}catch{B.getTracks().forEach(A=>A.stop()),c.current=null;const U={transcript:"",audioFile:null,error:"record"};(te=C.current)==null||te.call(C,U);return}}if(L){const D=ki();if(D){D.continuous=!0,D.interimResults=!0,D.lang=w.current||"en-US",D.onresult=U=>{var oe,ne;let A="";for(let ae=0;ae<U.results.length;ae+=1)A+=((ne=(oe=U.results[ae])==null?void 0:oe[0])==null?void 0:ne.transcript)??"";f.current=A.trim()},D.onerror=()=>{};try{D.start(),g.current=D}catch{g.current=null}}}a.current=!0,i(!0),k(),x.current=setTimeout(()=>{(async()=>{var D;if(!(!a.current||S.current)){S.current=!0;try{const U=await Q(),A=V(U);(D=C.current)==null||D.call(C,A)}finally{S.current=!1}}})()},Ri)},[Q,V]);return m.useEffect(()=>()=>{k(),N()},[]),{supportedSpeech:R,recording:r,start:T,stop:I,cancel:G}}const kt="​",Ci=se.createStyles(({token:t,css:e})=>({shell:e`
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
  `}));function Ii(t){const e=Array.from(t.files);if(e.length>0)return e;const s=[];for(const r of Array.from(t.items)){if(r.kind!=="file")continue;const i=r.getAsFile();i&&s.push(i)}return s}function Li(t){const e=[],s=[];for(const r of t)r.type.startsWith("image/")?e.push(r):s.push(r);return[...e,...s]}function Xe(t){return t.split(kt).join("")}function St(t){return Xe(t.textContent??"")}function Mi(t,e){t.textContent=e.length===0?kt:e}function ve(t){var u;const e=window.getSelection();if(!e||e.rangeCount===0)return null;const s=e.getRangeAt(0);if(!t.contains(s.startContainer))return null;if(s.startContainer===t){const d=t.childNodes[s.startOffset],p=t.childNodes[s.startOffset-1],g=((u=d==null?void 0:d.dataset)==null?void 0:u.nodeType)==="text"?d:p;return!g||g.nodeType!==Node.ELEMENT_NODE||!g.dataset.nodeId||g.dataset.nodeType!=="text"?null:{id:g.dataset.nodeId,offset:g===p?St(g).length:0}}const r=s.startContainer.nodeType===Node.ELEMENT_NODE?s.startContainer:s.startContainer.parentElement,i=r==null?void 0:r.closest("[data-node-id]");if(!i||!t.contains(i))return null;const a=i.getAttribute("data-node-id");if(!a)return null;if(i.getAttribute("data-node-type")!=="text"){const d=i.nextElementSibling,p=d==null?void 0:d.getAttribute("data-node-id");return(d==null?void 0:d.getAttribute("data-node-type"))==="text"&&p?{id:p,offset:0}:null}const c=s.cloneRange();return c.selectNodeContents(i),c.setEnd(s.startContainer,s.startOffset),{id:a,offset:Xe(c.toString()).length}}function Jt(t,e){const s=t.querySelector(`[data-node-id="${CSS.escape(e.id)}"]`);if(!s)return;const r=window.getSelection();if(!r)return;const i=document.createRange();if(s.getAttribute("data-node-type")==="text"){const a=s.firstChild;if(!a)return;const c=a.textContent??"";let u=0,d=0;for(;d<c.length&&u<e.offset;d+=1)c[d]!==kt&&(u+=1);i.setStart(a,d),i.collapse(!0)}else i.setStartAfter(s),i.collapse(!0);r.removeAllRanges(),r.addRange(i)}function Ni(t,e){if(t.childNodes.length!==e.length)return!1;for(let s=0;s<e.length;s+=1){const r=t.childNodes[s];if((r==null?void 0:r.nodeType)!==Node.ELEMENT_NODE)return!1;const i=r,a=e[s];if(!a||i.dataset.nodeId!==a.id||i.dataset.nodeType!==a.type||a.type==="text"&&St(i)!==a.text)return!1}return!0}function Fi(t,e){var a;const s=[];let r="";const i=()=>{r&&(s.push({type:"text",id:me(),text:r}),r="")};for(const c of Array.from(t.childNodes)){if(c.nodeType===Node.TEXT_NODE){r+=Xe(c.textContent??"");continue}if(c.nodeType!==Node.ELEMENT_NODE)continue;const u=c,d=u.dataset.nodeType,p=u.dataset.nodeId;if((d==="attachment"||d==="skill")&&p){i();const g=e.find(f=>f.id===p&&f.type===d);g&&s.push(g);continue}if(d==="text"&&p){i(),s.push({type:"text",id:p,text:St(u)});continue}r+=Xe(u.innerText??"")}return i(),s.length===0?[{type:"text",id:((a=e.find(c=>c.type==="text"))==null?void 0:a.id)??me(),text:""}]:s}function Yt(t){return t.map(e=>`${e.type}:${e.id}`).join("|")}function Gt(t,e,s){return JSON.stringify({nodes:t.nodes,attachments:t.attachments.map(r=>({id:r.id,name:r.name,status:r.status,error:r.error??"",kind:r.kind,preview:r.previewUrl??""})),names:e,labelMark:s})}function Ai(t,e){if(typeof t=="string"&&t)return t;if(t instanceof Error&&t.message)return t.message;if(t&&typeof t=="object"){const s=t;if(typeof s.err=="string"&&s.err)return s.err;if(typeof s.message=="string"&&s.message)return s.message}return e}function Pi(t){return t instanceof DOMException&&(t.name==="NotAllowedError"||t.name==="AbortError"||t.name==="NotFoundError")}function Di(t,e){switch(t){case"image-type":return e("chat.imageTypeRejected",{defaultValue:"Only PNG, JPEG, WebP, and GIF images can be added."});case"audio-type":return e("chat.audioTypeRejected",{defaultValue:"Only WAV, MP3, MP4, and WebM audio can be added."});case"audio-size":return e("chat.audioSizeRejected",{defaultValue:"Audio files must be 512KB or smaller."});case"image-size":return e("chat.imageSizeRejected",{defaultValue:"Images must be 8MB or smaller. Choose a smaller image."});case"image-count":return e("chat.imageCountRejected",{defaultValue:"A message can include at most 4 images."});case"audio-count":return e("chat.audioCountRejected",{defaultValue:"A message can include at most 1 audio file."});case"file-type":return e("chat.textFileTypeRejected",{defaultValue:"Only text and code files such as TXT, Markdown, JSON, YAML, CSV, and source files can be added."});case"file-size":return e("chat.textFileSizeRejected",{defaultValue:"Text files must be 256KB or smaller."});case"file-count":return e("chat.textFileCountRejected",{defaultValue:"A message can include at most 4 text files."});case"image-disabled":return e("chat.imageDisabled",{defaultValue:"This model does not accept images."});case"audio-disabled":return e("chat.audioDisabled",{defaultValue:"This model does not accept audio."});default:return e("chat.fileTypeRejected",{defaultValue:"This file type is not supported. Use a PNG, JPEG, WebP, or GIF image, a WAV, MP3, MP4, or WebM audio file, or a text/code file."})}}const Bi=({capabilities:t,skills:e,domains:s,value:r,onChange:i,onSend:a,loading:c,onCancel:u,className:d})=>{const{t:p,i18n:g}=W.useTranslation("ai"),{styles:f}=Ci(),x=m.useRef(null),E=m.useRef(null),j=m.useRef(null),C=m.useRef(null),F=m.useRef(null),w=m.useRef(null),R=m.useRef(r),k=m.useRef(""),N=m.useRef(null),V=m.useRef(null),Q=m.useRef(0),S=m.useRef(null),I=m.useRef(null),G=m.useRef(null),T=m.useRef(!1),v=m.useRef(!0),L=m.useRef(!1);R.current=r;const[B,$]=m.useState(null),[te,D]=m.useState(!1),[U,A]=m.useState(null),[oe,ne]=m.useState(null),[ae,_]=m.useState(null),[Y,xe]=m.useState(!1),[Te,Ce]=m.useState(!1),[je,ce]=m.useState(null),[ee,ue]=m.useState(null),ye=l=>{var y;const h=Fe(l);return h?h.type==="domain"?h.value:((y=e.find(b=>b.id===h.value))==null?void 0:y.name)??h.value:l},Ee=m.useRef(ye);Ee.current=ye;const M=m.useMemo(()=>({remove:p("chat.removeAttachment",{defaultValue:"Remove"}),play:p("chat.playAudio",{defaultValue:"Play"}),pause:p("chat.pauseAudio",{defaultValue:"Pause"}),retry:p("chat.retryAttachment",{defaultValue:"Retry"}),uploadFailed:p("chat.attachmentUploadFailed",{defaultValue:"Failed to upload the attachment."}),missingFile:p("chat.attachmentMissing",{defaultValue:"The attachment file is missing."}),screenshotFailed:p("chat.screenshotFailed",{defaultValue:"Could not capture the screen."}),cropFailed:p("chat.screenshotCropFailed",{defaultValue:"Could not crop the screenshot."}),holdToTalk:p("chat.holdToTalk",{defaultValue:"Hold to talk"}),voiceTranscribe:p("chat.voiceTranscribe",{defaultValue:"Transcribe"}),voiceSend:p("chat.voiceSend",{defaultValue:"Send voice"}),voiceCancel:p("chat.voiceCancel",{defaultValue:"Cancel"}),voicePermissionDenied:p("chat.voicePermissionDenied",{defaultValue:"Microphone permission denied."}),voiceRecordFailed:p("chat.voiceRecordFailed",{defaultValue:"Could not record audio."}),voiceEmpty:p("chat.voiceEmpty",{defaultValue:"No speech detected."}),voiceAudioBlocked:p("chat.voiceAudioBlocked",{defaultValue:"Cannot add another audio clip to this message."})}),[p]),Tt=p("chat.inputPlaceholder"),Pn=!r.nodes.some(l=>l.type!=="text")&&!Tn(r.nodes).trim(),Dn=qt(r.nodes,r.attachments)&&!Y,rt=Ge(),Bn=!ji(r.nodes)&&(t.audio_in||rt)&&!c&&!Y,Ct=`${M.remove}|${M.play}|${M.pause}|${M.retry}`,st=Gt(r,r.nodes.filter(l=>l.type==="skill").map(l=>ye(l.id)),Ct),zn=m.useMemo(()=>{const l=[];if(t.image_in){const b=p("chat.uploadImage",{defaultValue:"Upload image"});l.push({key:"upload-image",label:b,display:b,run:"image"})}if(t.audio_in){const b=p("chat.uploadAudio",{defaultValue:"Upload audio"});l.push({key:"upload-audio",label:b,display:b,run:"audio"})}if(t.image_in){const b=p("chat.screenshot",{defaultValue:"Screenshot"});l.push({key:"screenshot",label:b,display:b,run:"screenshot"})}{const b=p("chat.uploadTextFile",{defaultValue:"Insert text file"});l.push({key:"upload-file",label:b,display:b,run:"file"})}const h=p("chat.skill",{defaultValue:"Skill"}),y=p("chat.skillDomain",{defaultValue:"Skill domain"});for(const b of e)l.push({key:Re("skill",b.id),label:b.name,display:n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsx(o.Tag,{children:h}),b.name]}),run:"skill",skillType:"skill",skillValue:b.id});for(const b of s)l.push({key:Re("domain",b),label:b,display:n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsx(o.Tag,{children:y}),b]}),run:"skill",skillType:"domain",skillValue:b});return l},[t.audio_in,t.image_in,s,e,p]),Ie=B?xi(zn,B.mention.query):[],It=B&&Ie.length>0?Math.min(B.active,Ie.length-1):0;m.useEffect(()=>(v.current=!0,()=>{var l;v.current=!1,(l=S.current)==null||l.pause()}),[]),m.useEffect(()=>{I.current=oe},[oe]),m.useEffect(()=>{if(!ae)return;const l=h=>{h.key==="Escape"&&_(null)};return window.addEventListener("keydown",l),()=>window.removeEventListener("keydown",l)},[ae]),m.useLayoutEffect(()=>{const l=x.current;if(!l)return;if(k.current===st&&l.childNodes.length>0){N.current&&(Jt(l,N.current),N.current=null);return}const h=l===document.activeElement||l.contains(document.activeElement),y=N.current??(h?ve(l):null);N.current=null,zi(l,R.current,Ee.current,f,M),k.current=st,y&&Jt(l,y)},[M,st,f]),m.useEffect(()=>{const l=x.current;l&&(l.contentEditable=Y?"false":"true")},[Y]),m.useEffect(()=>{if(!B)return;const l=h=>{var y;(y=E.current)!=null&&y.contains(h.target)||$(null)};return document.addEventListener("mousedown",l),()=>document.removeEventListener("mousedown",l)},[B]);const be=(l,h)=>{N.current=h,k.current="",i(l)},Lt=l=>{const h=x.current,y=oi(l,h?ve(h):null);$(b=>y?b&&b.mention.id===y.id&&b.mention.start===y.start&&b.mention.end===y.end&&b.mention.query===y.query?b:{mention:y,active:0}:null)},Vn=l=>{var h;l&&I.current!==l||((h=S.current)==null||h.pause(),I.current=null,ne(null))},$n=l=>{const h=R.current.attachments.find(y=>y.id===l);!h||h.kind!=="audio"||(G.current&&(clearTimeout(G.current),G.current=null),S.current&&I.current===l&&(S.current.pause(),S.current.currentTime=0),I.current=null,ne(null))},_n=l=>{const h=R.current.attachments.find(y=>y.id===l);!h||h.kind!=="image"||!h.previewUrl||_({src:h.previewUrl,name:h.name})},Mt=l=>{l!=null&&l.previewUrl&&(URL.revokeObjectURL(l.previewUrl),Vn(l.id))},_e=l=>{if(T.current)return;const h=R.current,y=h.attachments.find(O=>O.id===l);Mt(y);const b=ai(h.nodes,l);b.nodes!==h.nodes&&(be({nodes:b.nodes,attachments:h.attachments.filter(O=>O.id!==l)},b.caret),$(null))},On=l=>{var b;const h=R.current.attachments.find(O=>O.id===l);if(!(h!=null&&h.previewUrl)||h.kind!=="audio")return;if(I.current===l&&S.current){S.current.pause(),I.current=null,ne(null);return}(b=S.current)==null||b.pause();const y=new Audio(h.previewUrl);S.current=y,I.current=l,ne(l),y.onended=()=>{I.current===l&&(I.current=null,ne(null))},y.play().catch(()=>{I.current===l&&(I.current=null,ne(null))})},Un=l=>{const h=R.current;i({...h,attachments:h.attachments.map(y=>y.id===l?{...y,status:"ready",error:void 0}:y)})},Nt=l=>{A(l.length===0?null:l.map(h=>Di(h,p)).join(" "))},Le=(l,h,y="")=>{const b=R.current,O=h?null:x.current?ve(x.current):null,q=Kt(l,b.nodes,lt(b.attachments),t);Nt(q.reasons);let H=b.nodes,K=O;if(y){const re=ct(H,O,y);H=re.nodes,K=re.caret}if(q.accepted.length===0){if(!y)return;be({...b,nodes:H},K),$(null);return}const ie=q.accepted.map(re=>{const Oe=vt(re),Ue=Cn(Oe)??"file";return{id:me(),kind:Ue,name:re.name||(Ue==="image"?"image":Ue==="audio"?"audio":"file"),mime:Oe,file:re.type===Oe?re:new File([re],re.name,{type:Oe}),previewUrl:Ue==="file"?void 0:URL.createObjectURL(re),status:"ready"}}),Z=ie.map(re=>({type:"attachment",id:re.id})),he=h&&!y?Ht(H,h,Z):ge(H,K,Z);be({nodes:he.nodes,attachments:[...b.attachments,...ie]},he.caret),$(null)},qn=(l,h)=>{const y=R.current,b=Re(l,h);if(Wt(y.nodes,l,h)){_e(b);return}const O=ge(y.nodes,null,[{type:"skill",id:b}]);be({...y,nodes:O.nodes},O.caret)},Hn=(l,h,y)=>{if(Wt(R.current.nodes,h,y)){$(null);return}const b=Ht(R.current.nodes,l,[{type:"skill",id:Re(h,y)}]);be({...R.current,nodes:b.nodes},b.caret),$(null)},Wn=(l,h)=>{V.current=h;const y=l==="image"?j.current:l==="audio"?C.current:F.current;y&&(y.value="",y.click(),$(null))},Kn=async l=>{$(null);try{const h=await fi();if(!v.current||h.width<1||h.height<1)return;V.current=l,ce({canvas:h,rect:{x:0,y:0,w:h.width,h:h.height}})}catch(h){V.current=null,!Pi(h)&&v.current&&A(M.screenshotFailed)}},Jn=async()=>{const l=je;if(!l||l.rect.w<1||l.rect.h<1)return;const h=V.current;V.current=null;try{const y=await gi(l.canvas,l.rect);if(!v.current)return;ce(null);const b=new File([y],"screenshot.png",{type:"image/png"});Le([b],h)}catch{if(!v.current)return;ce(null),A(M.cropFailed)}},Yn=()=>{V.current=null,ce(null)},Ft=m.useCallback(l=>{if(!v.current||L.current)return;if(l.error==="permission"){L.current=!0,A(M.voicePermissionDenied),ue(null);return}if(l.error==="record"){L.current=!0,A(M.voiceRecordFailed),ue(null);return}const h=R.current,y=!!l.audioFile&&!In(l.audioFile,h.nodes,lt(h.attachments),t),b=yi({speechSupported:rt,audioIn:t.audio_in,transcript:l.transcript,audioFile:l.audioFile,canAcceptAudio:y});if(b.length===0){L.current=!0,l.audioFile&&t.audio_in&&!y?A(M.voiceAudioBlocked):A(M.voiceEmpty),ue(null);return}L.current=!0,A(null),ue({actions:b,transcript:l.transcript,audioFile:l.audioFile})},[t,M.voiceAudioBlocked,M.voiceEmpty,M.voicePermissionDenied,M.voiceRecordFailed,rt]),Pe=Ti({audioIn:t.audio_in,lang:g.language||"en-US",onAutoStop:Ft}),it=async l=>{if(c||T.current)return;const h=l??R.current;if(!qt(h.nodes,h.attachments))return;$(null),ue(null);const y=h.attachments.filter(q=>!q.fileId);let b=h;const O=(q,H)=>{b={...b,attachments:b.attachments.map(K=>K.id===q?{...K,...H}:K)},v.current&&i(b)};for(const q of y)if(!q.file){O(q.id,{status:"error",error:M.missingFile});return}if(y.length>0){T.current=!0,xe(!0);for(const q of y)O(q.id,{status:"uploading",error:void 0});for(const q of y)try{const H=await J.api.ai.uploadChatAttachment({},q.file);if(!(H!=null&&H.id))throw new Error(M.uploadFailed);O(q.id,{fileId:H.id,status:"ready",error:void 0})}catch(H){O(q.id,{status:"error",error:Ai(H,M.uploadFailed)}),T.current=!1,v.current&&xe(!1);return}T.current=!1,v.current&&xe(!1)}v.current&&(R.current=b,a(hi(b.nodes,b.attachments,Ee.current)))},we=()=>{L.current=!1,ue(null),Pe.cancel()},Gn=()=>{if(!(ee!=null&&ee.transcript.trim())){we();return}const l=x.current,h=ct(R.current.nodes,l?ve(l):null,ee.transcript.trim());be({...R.current,nodes:h.nodes},h.caret),we()},Xn=async()=>{const l=ee==null?void 0:ee.audioFile;if(!l){we();return}const h=R.current,y=Kt([l],h.nodes,lt(h.attachments),t);if(y.accepted.length===0){Nt(y.reasons),we();return}const b=y.accepted[0],O={id:me(),kind:"audio",name:b.name||"voice",mime:b.type,file:b,previewUrl:URL.createObjectURL(b),status:"ready"},q=ge(h.nodes,null,[{type:"attachment",id:O.id}]),H={nodes:q.nodes,attachments:[...h.attachments,O]};R.current=H,N.current=q.caret,i(H),L.current=!1,ue(null),await it(H)},Zn=l=>{l.button!==0||c||Y||Pe.recording||(l.preventDefault(),L.current=!1,ue(null),l.currentTarget.setPointerCapture(l.pointerId),Pe.start())},At=l=>{l.button===0&&(l.currentTarget.hasPointerCapture(l.pointerId)&&l.currentTarget.releasePointerCapture(l.pointerId),!L.current&&(async()=>{const h=await Pe.stop();L.current||Ft(h)})())},Qn=()=>{const l=x.current;if(!l||T.current)return;const h=R.current,y=Fi(l,h.nodes),b=K=>K.filter(ie=>ie.type==="skill").map(ie=>Ee.current(ie.id));if(Yt(h.nodes)===Yt(y)&&Ni(l,y)){const K={nodes:y,attachments:h.attachments};k.current=Gt(K,b(y),Ct),i(K),Lt(y);return}const O=ge(y,null,[]).nodes;h.attachments.filter(K=>!O.some(ie=>ie.type==="attachment"&&ie.id===K.id)).forEach(Mt);const H={nodes:O,attachments:h.attachments.filter(K=>O.some(ie=>ie.type==="attachment"&&ie.id===K.id))};k.current="",N.current=ve(l),i(H),Lt(H.nodes)},er=l=>{var ie;if(!(((ie=x.current)==null?void 0:ie.contains(l.target))===!0))return;if(l.key==="Escape"&&ee){l.preventDefault(),we();return}if(l.key==="Escape"&&B){l.preventDefault(),$(null);return}if(B&&(l.key==="ArrowDown"||l.key==="ArrowUp")){l.preventDefault();const Z=Ie.length;if(Z===0)return;const he=l.key==="ArrowDown"?1:-1;$(re=>re&&{...re,active:(re.active+he+Z)%Z});return}if(l.key==="Enter"&&!l.shiftKey){if(l.preventDefault(),B){const Z=Ie[It];Z&&Pt(Z);return}it();return}if(l.key==="Enter"&&l.shiftKey){l.preventDefault();const Z=x.current,he=ct(R.current.nodes,Z?ve(Z):null,`
`);be({...R.current,nodes:he.nodes},he.caret);return}const y=window.getSelection();if(y&&!y.isCollapsed)return;const b=x.current;if(!b)return;const O=ve(b);if(!O)return;const q=R.current.nodes,H=q.findIndex(Z=>Z.id===O.id),K=q[H];if(l.key==="Backspace"&&(K==null?void 0:K.type)==="text"&&O.offset===0){const Z=q[H-1];Z&&Z.type!=="text"&&(l.preventDefault(),_e(Z.id))}if(l.key==="Delete"&&(K==null?void 0:K.type)==="text"&&O.offset===K.text.length){const Z=q[H+1];Z&&Z.type!=="text"&&(l.preventDefault(),_e(Z.id))}},Pt=l=>{const h=(B==null?void 0:B.mention)??null;if(l.run==="image"||l.run==="audio"||l.run==="file"){Wn(l.run,h);return}if(l.run==="screenshot"){Kn(h);return}l.skillType&&l.skillValue&&h&&Hn(h,l.skillType,l.skillValue)},tr=l=>{const h=l.clipboardData.getData("text/plain").replace(/\r\n/g,`
`).replace(/\r/g,`
`),y=Li(Ii(l.clipboardData));!h&&y.length===0||(l.preventDefault(),Le(y,null,h))},nr=l=>{var q,H,K,ie,Z;const h=(H=(q=l.target).closest)==null?void 0:H.call(q,"[data-action]");if(h){const he=(K=h.closest("[data-node-id]"))==null?void 0:K.getAttribute("data-node-id");if(!he)return;const re=h.dataset.action;re==="remove"?_e(he):re==="retry"&&Un(he);return}const y=(Z=(ie=l.target).closest)==null?void 0:Z.call(ie,'[data-node-type="attachment"]');if(!y)return;const b=y.getAttribute("data-node-id"),O=y.getAttribute("data-kind");!b||O!=="audio"||(G.current&&clearTimeout(G.current),G.current=setTimeout(()=>{G.current=null,On(b)},220))},rr=l=>{var O,q,H,K;const h=(q=(O=l.target).closest)==null?void 0:q.call(O,'[data-node-type="attachment"]');if(!h||(K=(H=l.target).closest)!=null&&K.call(H,"[data-action]"))return;const y=h.getAttribute("data-node-id"),b=h.getAttribute("data-kind");if(!(!y||!b)){if(l.preventDefault(),b==="audio"){$n(y);return}b==="image"&&_n(y)}},Dt=r.nodes.filter(l=>l.type==="skill").length,sr=[...e.map(l=>({key:Re("skill",l.id),label:n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsx(o.Tag,{children:p("chat.skill",{defaultValue:"Skill"})}),l.name]})})),...s.map(l=>({key:Re("domain",l),label:n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsx(o.Tag,{children:p("chat.skillDomain",{defaultValue:"Skill domain"})}),l]})}))];return n.jsxRuntimeExports.jsxs("div",{className:[f.shell,te?f.drag:"",d??""].filter(Boolean).join(" "),"data-testid":"chat-composer",onDragEnter:l=>{Array.from(l.dataTransfer.types).includes("Files")&&(l.preventDefault(),Q.current+=1,D(!0))},onDragOver:l=>{Array.from(l.dataTransfer.types).includes("Files")&&(l.preventDefault(),l.dataTransfer.dropEffect="copy")},onDragLeave:()=>{Q.current=Math.max(0,Q.current-1),Q.current===0&&D(!1)},onDrop:l=>{l.preventDefault(),Q.current=0,D(!1);const h=Array.from(l.dataTransfer.files);h.length!==0&&Le(h,null)},onPaste:tr,onKeyDown:er,children:[U?n.jsxRuntimeExports.jsx(o.Alert,{type:"warning",showIcon:!0,closable:!0,message:U,onClose:()=>A(null)}):null,n.jsxRuntimeExports.jsxs("div",{className:f.editorWrap,children:[Pn?n.jsxRuntimeExports.jsx("div",{className:f.placeholder,children:Tt}):null,n.jsxRuntimeExports.jsx("div",{ref:x,className:f.editor,role:"textbox","aria-multiline":"true","aria-label":Tt,contentEditable:!Y,suppressContentEditableWarning:!0,onInput:Qn,onMouseDown:l=>{var h,y;(y=(h=l.target).closest)!=null&&y.call(h,"[data-action]")&&l.preventDefault()},onClick:nr,onDoubleClick:rr}),B?n.jsxRuntimeExports.jsx("div",{ref:E,className:f.menu,role:"listbox",children:Ie.length===0?n.jsxRuntimeExports.jsx("div",{className:f.empty,children:p("chat.mentionEmpty",{defaultValue:"No matches"})}):Ie.map((l,h)=>n.jsxRuntimeExports.jsx("button",{type:"button",role:"option","data-active":h===It,className:f.menuItem,onMouseDown:y=>y.preventDefault(),onMouseEnter:()=>$(y=>y&&{...y,active:h}),onClick:()=>Pt(l),children:l.display},l.key))}):null]}),n.jsxRuntimeExports.jsxs(o.Flex,{justify:"space-between",align:"center",gap:"small",children:[n.jsxRuntimeExports.jsx(o.Dropdown,{open:Te,onOpenChange:(l,h)=>{(h.source==="trigger"||l)&&Ce(l)},menu:{selectedKeys:r.nodes.filter(l=>l.type==="skill").map(l=>l.id),onClick:l=>{const h=Fe(String(l.key));h&&qn(h.type,h.value)},items:sr},children:n.jsxRuntimeExports.jsxs(o.Button,{type:"text",icon:n.jsxRuntimeExports.jsx(n.LuBookOpenText,{}),children:[p("chat.skill",{defaultValue:"Skills"})," ","(",Dt>0?p("chat.skillsSelected",{defaultValue:"{{count}} selected",count:Dt}):p("chat.skillsOptional",{defaultValue:"optional"}),")"]})}),n.jsxRuntimeExports.jsxs(o.Flex,{align:"center",gap:"small",children:[Bn?n.jsxRuntimeExports.jsx(o.Popover,{open:!!ee,onOpenChange:l=>{l||we()},trigger:[],placement:"topRight",content:ee?n.jsxRuntimeExports.jsxs("div",{className:f.voicePanel,children:[ee.actions.includes("transcribe")?n.jsxRuntimeExports.jsx(o.Button,{type:"text",block:!0,onClick:Gn,children:M.voiceTranscribe}):null,ee.actions.includes("send-voice")?n.jsxRuntimeExports.jsx(o.Button,{type:"text",block:!0,onClick:()=>{Xn()},children:M.voiceSend}):null,n.jsxRuntimeExports.jsx(o.Button,{type:"text",block:!0,onClick:we,children:M.voiceCancel})]}):null,children:n.jsxRuntimeExports.jsx(o.Button,{ref:w,type:"text",shape:"circle","aria-label":M.holdToTalk,icon:n.jsxRuntimeExports.jsx(z.AudioOutlined,{}),className:Pe.recording?f.micRecording:void 0,disabled:Y,onPointerDown:Zn,onPointerUp:At,onPointerCancel:At,onContextMenu:l=>l.preventDefault()})}):null,c?n.jsxRuntimeExports.jsx(o.Button,{type:"primary",shape:"circle","aria-label":p("chat.stopGenerating",{defaultValue:"Stop"}),icon:n.jsxRuntimeExports.jsx(z.PauseOutlined,{}),onClick:u}):n.jsxRuntimeExports.jsx(o.Button,{type:"primary",shape:"circle","aria-label":p("chat.sendMessage",{defaultValue:"Send"}),icon:n.jsxRuntimeExports.jsx(z.ArrowUpOutlined,{}),disabled:!Dn,loading:Y,onClick:()=>{it()}})]})]}),n.jsxRuntimeExports.jsx("input",{ref:j,type:"file",accept:kn.join(","),multiple:!0,hidden:!0,onChange:l=>{const h=Array.from(l.target.files??[]);l.target.value="";const y=V.current;V.current=null,h.length!==0&&Le(h,y)}}),n.jsxRuntimeExports.jsx("input",{ref:C,type:"file",accept:[...wt,"video/webm",".webm",".wav",".mp3",".mp4",".m4a"].join(","),hidden:!0,onChange:l=>{const h=Array.from(l.target.files??[]);l.target.value="";const y=V.current;V.current=null,h.length!==0&&Le(h,y)}}),n.jsxRuntimeExports.jsx("input",{ref:F,type:"file",accept:mi,multiple:!0,hidden:!0,onChange:l=>{const h=Array.from(l.target.files??[]);l.target.value="";const y=V.current;V.current=null,h.length!==0&&Le(h,y)}}),ae?n.jsxRuntimeExports.jsx("div",{className:f.previewMask,role:"dialog","aria-modal":"true","aria-label":ae.name,onClick:()=>_(null),onKeyDown:l=>{l.key==="Escape"&&_(null)},children:n.jsxRuntimeExports.jsx("img",{className:f.previewImage,src:ae.src,alt:ae.name,onClick:l=>l.stopPropagation()})}):null,n.jsxRuntimeExports.jsx(o.Modal,{open:je!==null,title:p("chat.screenshotCrop",{defaultValue:"Crop screenshot"}),okText:p("chat.screenshotInsert",{defaultValue:"Insert screenshot"}),cancelText:p("chat.screenshotCancel",{defaultValue:"Cancel"}),onOk:()=>{Jn()},onCancel:Yn,destroyOnHidden:!0,width:720,children:je?n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsx("div",{className:f.hint,children:p("chat.screenshotCropHint",{defaultValue:"Drag to choose an area. Insert uses the whole image unless you drag."})}),n.jsxRuntimeExports.jsx(Vi,{canvas:je.canvas,rect:je.rect,className:f.frame,onChange:l=>ce(h=>h&&{...h,rect:l})})]}):null})]})};function zi(t,e,s,r,i){t.replaceChildren();for(const a of e.nodes){if(a.type==="text"){const u=document.createElement("span");u.className=r.text,u.dataset.nodeId=a.id,u.dataset.nodeType="text",Mi(u,a.text),t.appendChild(u);continue}const c=document.createElement("span");if(c.className=r.chip,c.contentEditable="false",c.dataset.nodeId=a.id,c.dataset.nodeType=a.type,a.type==="skill")c.append(Xt(s(a.id),r.chipLabel)),c.append(ut("remove","×",i.remove,r.chipButton));else{const u=e.attachments.find(d=>d.id===a.id);if(c.dataset.status=(u==null?void 0:u.status)??"ready",c.dataset.kind=(u==null?void 0:u.kind)??"",u!=null&&u.error&&(c.title=u.error),(u==null?void 0:u.kind)==="image"&&u.previewUrl){const d=document.createElement("img");d.className=r.inlineThumb,d.src=u.previewUrl,d.alt=u.name,d.draggable=!1,c.append(d)}c.append(Xt((u==null?void 0:u.name)??"",r.chipLabel)),(u==null?void 0:u.status)==="error"&&c.append(ut("retry",i.retry,i.retry,r.chipButton)),c.append(ut("remove","×",i.remove,r.chipButton))}t.appendChild(c)}}function Xt(t,e){const s=document.createElement("span");return s.className=e,s.textContent=t,s}function ut(t,e,s,r){const i=document.createElement("button");return i.type="button",i.dataset.action=t,i.className=r,i.textContent=e,i.setAttribute("aria-label",s),i}const Vi=({canvas:t,rect:e,className:s,onChange:r})=>{const i=m.useRef(null),a=m.useRef(null);m.useEffect(()=>{const u=i.current;if(u)return t.style.width="100%",t.style.height="auto",t.style.display="block",u.insertBefore(t,u.firstChild),()=>{t.remove()}},[t]);const c=u=>{const d=i.current;if(!d||t.width<1||t.height<1)return null;const p=d.getBoundingClientRect();if(p.width<1||p.height<1)return null;const g=Math.round((u.clientX-p.left)/p.width*t.width),f=Math.round((u.clientY-p.top)/p.height*t.height);return{x:Math.max(0,Math.min(t.width,g)),y:Math.max(0,Math.min(t.height,f))}};return n.jsxRuntimeExports.jsx("div",{ref:i,className:s,onMouseDown:u=>{const d=c(u);d&&(a.current=d)},onMouseMove:u=>{const d=a.current;if(!d)return;const p=c(u);if(!p)return;const g=Math.abs(p.x-d.x),f=Math.abs(p.y-d.y);g<4&&f<4||r({x:Math.min(d.x,p.x),y:Math.min(d.y,p.y),w:g,h:f})},onMouseUp:()=>{a.current=null},onMouseLeave:()=>{a.current=null},children:n.jsxRuntimeExports.jsx("div",{style:{position:"absolute",left:`${e.x/t.width*100}%`,top:`${e.y/t.height*100}%`,width:`${e.w/t.width*100}%`,height:`${e.h/t.height*100}%`,outline:"2px solid #1677ff",boxShadow:"0 0 0 9999px rgba(0, 0, 0, 0.45)",pointerEvents:"none",zIndex:1}})})},ft="ez-file:";function $i(){const t={Authorization:`Bearer ${localStorage.getItem("token")||""}`},e=localStorage.getItem("orgID");return e&&(t["X-Scope-OrgID"]=e),t}async function Mn(t){const e=await fetch(`/api/files/${encodeURIComponent(t)}`,{headers:$i()});if(!e.ok)throw new Error("Failed to load file");return e.blob()}const Nn=({fileId:t,alt:e,className:s})=>{const[r,i]=m.useState(null),[a,c]=m.useState(!1);return m.useEffect(()=>{let u=null,d=!1;return c(!1),i(null),(async()=>{try{const p=await Mn(t);if(d)return;u=URL.createObjectURL(p),i(u)}catch{d||c(!0)}})(),()=>{d=!0,u&&URL.revokeObjectURL(u)}},[t]),a?n.jsxRuntimeExports.jsx("span",{role:"img","aria-label":e||"Image unavailable",children:"Image unavailable"}):r?n.jsxRuntimeExports.jsx("img",{src:r,alt:e,className:s,style:{maxWidth:"100%",borderRadius:8}}):n.jsxRuntimeExports.jsx(o.Spin,{size:"small"})},_i=t=>{const{src:e,alt:s,className:r}=t;if(typeof e=="string"&&e.startsWith(ft)){const i=e.slice(ft.length);if(i)return n.jsxRuntimeExports.jsx(Nn,{fileId:i,alt:typeof s=="string"?s:void 0,className:r})}return typeof e=="string"?n.jsxRuntimeExports.jsx("img",{src:e,alt:typeof s=="string"?s:void 0,className:r,style:{maxWidth:"100%"}}):null},Fn={ALLOWED_URI_REGEXP:new RegExp(`^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix|${ft.slice(0,-1)}):|[^a-z]|[a-z+.\\-]+(?:[^a-z+.\\-:]|$))`,"i")},An=se.createStyles(({token:t,css:e})=>({root:e`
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
  `}));function Zt(t){if(!Number.isFinite(t)||t<0)return"0:00";const e=Math.floor(t),s=Math.floor(e/60),r=e%60;return`${s}:${r.toString().padStart(2,"0")}`}const Oi=({part:t,playLabel:e,pauseLabel:s})=>{const{styles:r}=An(),i=m.useRef(null),a=m.useRef(null),c=m.useRef(null),u=m.useRef(0),d=m.useRef(!1),[p,g]=m.useState(!1),[f,x]=m.useState(!1),[E,j]=m.useState(0),[C,F]=m.useState(0),w=m.useCallback(S=>{!Number.isFinite(S)||S<=0||Math.abs(u.current-S)<.01||(u.current=S,F(S))},[]),R=m.useCallback(S=>{if(Number.isFinite(S.duration)&&S.duration>0){w(S.duration);return}if(d.current)return;d.current=!0;const I=()=>{!Number.isFinite(S.duration)||S.duration===1/0||(S.removeEventListener("timeupdate",I),w(S.duration),S.currentTime=0,d.current=!1,j(0))};S.addEventListener("timeupdate",I);try{S.currentTime=1e101}catch{d.current=!1,S.removeEventListener("timeupdate",I)}},[w]),k=m.useCallback(async()=>{if(i.current&&a.current)return i.current;const S=await Mn(t.file_id);a.current=URL.createObjectURL(S);const I=new Audio(a.current);return I.preload="metadata",I.ontimeupdate=()=>{d.current||j(I.currentTime),u.current<=0&&Number.isFinite(I.duration)&&I.duration>0&&w(I.duration)},I.onloadedmetadata=()=>R(I),I.ondurationchange=()=>{Number.isFinite(I.duration)&&I.duration>0&&w(I.duration)},I.onended=()=>{w(Math.max(I.duration||0,I.currentTime,u.current)),g(!1),j(0)},i.current=I,I},[w,t.file_id,R]);m.useEffect(()=>{let S=!1;return(async()=>{try{const I=await k();if(S)return;I.load()}catch{}})(),()=>{var I;S=!0,(I=i.current)==null||I.pause(),a.current&&(URL.revokeObjectURL(a.current),a.current=null),i.current=null}},[k]);const N=m.useCallback(async()=>{if(p&&i.current){i.current.pause(),g(!1);return}x(!0);try{await(await k()).play(),g(!0)}catch{g(!1)}finally{x(!1)}},[k,p]),V=m.useCallback(async S=>{const I=c.current;if(!I||C<=0)return;const G=I.getBoundingClientRect();if(G.width<=0)return;const v=Math.min(1,Math.max(0,(S.clientX-G.left)/G.width))*C;try{const L=await k();L.currentTime=v,j(v)}catch{}},[C,k]),Q=C>0?Math.min(100,E/C*100):0;return n.jsxRuntimeExports.jsxs("div",{className:r.audioPlayer,children:[n.jsxRuntimeExports.jsx("button",{type:"button",className:r.playButton,"aria-label":p?s:e,disabled:f,onClick:()=>void N(),children:p?n.jsxRuntimeExports.jsx(z.PauseOutlined,{}):n.jsxRuntimeExports.jsx(z.CaretRightOutlined,{})}),n.jsxRuntimeExports.jsxs("div",{className:r.audioBody,children:[n.jsxRuntimeExports.jsx("div",{ref:c,className:r.progressTrack,role:"slider","aria-label":t.name,"aria-valuemin":0,"aria-valuemax":Math.floor(C)||0,"aria-valuenow":Math.floor(E),tabIndex:0,onClick:S=>{V(S)},children:n.jsxRuntimeExports.jsx("div",{className:r.progressFill,style:{width:`${Q}%`}})}),n.jsxRuntimeExports.jsxs("div",{className:r.timeRow,children:[n.jsxRuntimeExports.jsx("span",{className:r.timeCurrent,children:Zt(E)}),n.jsxRuntimeExports.jsx("span",{className:r.timeDuration,children:C>0?Zt(C):"--:--"})]})]})]})},Ui=({parts:t,components:e})=>{const{styles:s}=An(),{t:r}=W.useTranslation("ai"),i=r("chat.playAudio",{defaultValue:"Play"}),a=r("chat.pauseAudio",{defaultValue:"Pause"});return n.jsxRuntimeExports.jsx("div",{className:s.root,children:t.map((c,u)=>{const d=`${c.type}-${u}`;switch(c.type){case"text":return c.text?n.jsxRuntimeExports.jsx("div",{className:s.text,children:n.jsxRuntimeExports.jsx(ur.XMarkdown,{paragraphTag:"div",content:c.text,components:e,config:{breaks:!0},dompurifyConfig:Fn})},d):null;case"image":return n.jsxRuntimeExports.jsx("div",{className:s.image,children:n.jsxRuntimeExports.jsx(Nn,{fileId:c.file_id,alt:c.name})},d);case"audio":return n.jsxRuntimeExports.jsx(Oi,{part:c,playLabel:i,pauseLabel:a},d);case"file":return n.jsxRuntimeExports.jsx("span",{className:s.chip,title:c.name,children:c.name},d);case"skill":return n.jsxRuntimeExports.jsx("span",{className:s.chip,children:c.name},d);default:return null}})})};function qi(t){if(!t||typeof t!="object")return null;const e=t;switch(e.type){case"text":return typeof e.text=="string"?{type:"text",text:e.text}:null;case"image":return typeof e.file_id=="string"&&e.file_id?{type:"image",file_id:e.file_id,mime:e.mime??"",name:e.name??"image"}:null;case"audio":return typeof e.file_id=="string"&&e.file_id?{type:"audio",file_id:e.file_id,mime:e.mime??"",name:e.name??"audio"}:null;case"file":return typeof e.file_id=="string"&&e.file_id?{type:"file",file_id:e.file_id,mime:e.mime??"",name:e.name??"file"}:null;case"skill":return typeof e.id=="string"&&e.id&&typeof e.name=="string"?{type:"skill",skill_type:e.skill_type==="domain"?"domain":"skill",id:e.id,name:e.name}:null;default:return null}}function Hi(t){if(t==null||typeof t!="object")return;const e=t.parts;if(!Array.isArray(e)||e.length===0)return;const s=[];for(const r of e){const i=qi(r);i&&s.push(i)}return s.length>0?s:void 0}function Wi(t){return((t==null?void 0:t.length)??0)>0}exports.AIChatFloatButton=Ar;exports.Actions=ps;exports.AdminGuard=ds;exports.AllLangUIConfig=gt;exports.Avatar=dt;exports.AvatarUpload=Qt;exports.ChatComposer=Bi;exports.ChatMessageActions=Js;exports.ChatPartBody=Ui;exports.ClassicLayout=Or;exports.DeferredRender=En;exports.DynamicIcon=xs;exports.EzFileImage=_i;exports.HITLCard=Os;exports.HeaderDropdown=Ae;exports.InboxDropdown=vr;exports.JsonBlock=bn;exports.JsonSchemaConfigForm=Rs;exports.JsonSchemaConfigFormItem=Es;exports.LabelCreater=hs;exports.LanguageSwitch=gr;exports.Loading=ze;exports.MixLayout=os;exports.OrganizationSwitcher=Rr;exports.PermissionGuard=bt;exports.PrivateRoute=mr;exports.ProfileBasic=ks;exports.ProfileMFA=ws;exports.ProfilePassword=bs;exports.ProfileSessions=Ss;exports.RateLimitOverrideForm=As;exports.ResizeDivider=Tr;exports.SavedSecretInput=Ps;exports.Table=gs;exports.TaskListDropdown=br;exports.TaskLogViewer=Bs;exports.ThemeSwitch=kr;exports.TopnavLayout=ns;exports.UserAuditLogs=Ns;exports.WorkspaceLayout=es;exports.buildClassicMenuItems=un;exports.buildTopnavMenuItems=Yr;exports.buildWorkspaceMenuItems=Wr;exports.clearSentDraft=ui;exports.deriveContent=ei;exports.ezFileDomPurifyConfig=Fn;exports.filterVisibleMenuRoutes=ln;exports.getIconByName=yn;exports.headerActionKeys=us;exports.newId=me;exports.parseSkillNodeId=Fe;exports.partsFromMetadata=Hi;exports.rawValueToPayload=Ts;exports.resolveLayoutPreset=ls;exports.setDomainChips=ci;exports.toJsonPayload=Rn;exports.userBubbleHasParts=Wi;
