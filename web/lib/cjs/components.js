"use strict";const n=require("./vendor.js"),pe=require("react-router-dom"),fe=require("./contexts.js"),X=require("./base.js"),o=require("antd"),U=require("react-i18next"),A=require("@ant-design/icons"),x=require("react"),J=require("./index.js"),le=require("ahooks"),ee=require("antd-style"),P=require("classnames"),tn=require("react-dom"),$t=require("./ai-chat-layout.js"),dt=require("./search_context.js"),Be=require("./client.js"),ar=require("antd-img-crop"),lr=require("react-infinite-scroll-component"),cr=require("lodash-es"),ur=require("@uiw/react-json-view"),dr=require("@ant-design/x-markdown");function pr(t){const e=Object.create(null,{[Symbol.toStringTag]:{value:"Module"}});if(t){for(const s in t)if(s!=="default"){const r=Object.getOwnPropertyDescriptor(t,s);Object.defineProperty(e,s,r.get?r:{enumerable:!0,get:()=>t[s]})}}return e.default=t,Object.freeze(e)}const xr=pr(A),ze=({style:t,size:e="large"})=>n.jsxRuntimeExports.jsx("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",height:"100vh",width:"100%",...t},children:n.jsxRuntimeExports.jsx(o.Spin,{size:e})}),mr=({element:t,requiredPermission:e,requiredPermissions:s})=>{const{t:r}=U.useTranslation(),{user:i,loading:a,error:c}=fe.useAuth(),{hasPermission:u,hasAllPermissions:p}=fe.usePermission();return a?n.jsxRuntimeExports.jsx(ze,{}):c?c.code==="E4011"?n.jsxRuntimeExports.jsx(ze,{}):n.jsxRuntimeExports.jsx(o.Result,{status:"500",title:"500",subTitle:r("login.fetchCurrentUserError",{defaultValue:"Failed to fetch current user: {{error}}",error:(c==null?void 0:c.message)||c})}):i?e&&!u(e)?n.jsxRuntimeExports.jsx(pe.Navigate,{to:"/forbidden",replace:!0}):s&&!p(s)?n.jsxRuntimeExports.jsx(pe.Navigate,{to:"/forbidden",replace:!0}):t:(window.location.href=X.getURL("/login?redirect="+encodeURIComponent(window.location.href)),null)},hr=ee.createStyles(({token:t,css:e})=>({container:e`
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
    `,iconStyle:{cursor:"pointer",padding:"12px",display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:18,verticalAlign:"middle","&:hover":{color:t.colorPrimaryTextHover}}})),Ae=({overlayClassName:t,overlay:e,hidden:s,children:r,...i})=>{const{styles:a}=hr();return s?n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{}):n.jsxRuntimeExports.jsx(o.Dropdown,{popupRender:e,overlayClassName:P(a.container,t),...i,children:n.jsxRuntimeExports.jsx("span",{className:a.iconStyle,children:r})})},fr=()=>n.jsxRuntimeExports.jsxs("svg",{viewBox:"0 0 24 24",focusable:"false",width:"1em",height:"1em",fill:"currentColor","aria-hidden":"true",children:[n.jsxRuntimeExports.jsx("path",{d:"M0 0h24v24H0z",fill:"none"}),n.jsxRuntimeExports.jsx("path",{d:"M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z ",className:"css-c4d79v"})]}),gr=ee.createStyles(()=>({menuItemStyle:{minWidth:"160px"},menuItemIconStyle:{marginRight:"8px"}})),jt=[{lang:"en-US",label:"English",icon:"🇺🇸"},{lang:"sv-SE",label:"Svenska",icon:"🇸🇪"},{lang:"ar-AE",label:"العربية",icon:"🇦🇪"},{lang:"de-DE",label:"Deutsch",icon:"🇩🇪"},{lang:"es-ES",label:"Español",icon:"🇪🇸"},{lang:"fr-FR",label:"Français",icon:"🇫🇷"},{lang:"zh-CN",label:"中文",icon:"🇨🇳"}],jr=({transformLangConfig:t=s=>s,className:e})=>{const{i18n:s}=U.useTranslation(),{styles:r}=gr(),i=c=>{s.changeLanguage(c)},a={selectedKeys:[s.language],onClick:c=>{i(c.key)},items:t(jt).map(c=>({key:c.lang,className:r.menuItemStyle,label:n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsx("span",{role:"img","aria-label":(c==null?void 0:c.label)||"en-US",className:r.menuItemIconStyle,children:(c==null?void 0:c.icon)||"🌐"}),(c==null?void 0:c.label)||"en-US"]})}))};return n.jsxRuntimeExports.jsx(Ae,{className:e,menu:a,children:n.jsxRuntimeExports.jsx(fr,{})})},yr=ee.createStyles(({css:t})=>({avatarItem:t`
    :hover {
      background: rgba(0, 0, 0, 0.12);
    }
    padding: 5px;
  `})),yt=t=>cr.isString(t)&&t.match(/^[-_a-zA-Z0-9]+$/)?Be.baseURL.endsWith("/")?Be.baseURL+`files/${t}`:Be.baseURL+`/files/${t}`:t,pt=({src:t,fallback:e,...s})=>n.jsxRuntimeExports.jsx(o.Avatar,{src:yt(t),icon:e,...s}),Rr=({onChange:t,shape:e="square"})=>{const[s,r]=x.useState([]),{styles:i}=yr(),[a,c]=x.useState(!1),[u,p]=x.useState(!0),[d,g]=x.useState(0),{run:f,loading:m}=le.useRequest(()=>J.api.base.listFiles({current:d+1,page_size:40,file_type:"avatar",access:"public",search:""}),{manual:!0,onSuccess:({data:j})=>{console.log(j),r([...s,...j]),p(j.length===40),g(d+1)}}),b=()=>{p(!0),g(0),r([])};return n.jsxRuntimeExports.jsx(o.Popover,{style:{zIndex:1e3},onOpenChange:j=>{c(j),j?f():b()},open:a,content:n.jsxRuntimeExports.jsx("div",{style:{width:360,height:200},children:n.jsxRuntimeExports.jsx("div",{id:"iconsScrollableDiv",style:{height:"100%",overflow:"auto"},children:n.jsxRuntimeExports.jsx(lr,{dataLength:s.length,next:()=>{f()},hasMore:u,loader:n.jsxRuntimeExports.jsx(o.Skeleton,{avatar:!0,paragraph:{rows:1},active:!0}),endMessage:n.jsxRuntimeExports.jsx(o.Divider,{plain:!0,children:"End"}),scrollableTarget:"iconsScrollableDiv",children:n.jsxRuntimeExports.jsx(o.List,{grid:{gutter:16,column:8},dataSource:s,style:{margin:"0 8px"},loading:m,renderItem:({id:j})=>n.jsxRuntimeExports.jsx("div",{className:i.avatarItem,onClick:T=>{T.stopPropagation(),t==null||t(j),c(!1),b()},children:n.jsxRuntimeExports.jsx(o.Image,{src:yt(j),placeholder:n.jsxRuntimeExports.jsx(o.Spin,{size:"default"}),preview:!1})})})})})}),placement:"bottom",trigger:"hover",children:n.jsxRuntimeExports.jsx(A.UploadOutlined,{shape:e,style:{width:112,height:112,placeContent:"center"}})})},nn=({value:t,onChange:e,shape:s,...r})=>{const[i,a]=x.useState(void 0),[c,u]=x.useState(!1),[p,d]=x.useState(void 0),g=async f=>{u(!0),d(f.url??f.preview)};return x.useEffect(()=>{a(t?{uid:t,name:t,url:yt(t)}:void 0)},[t]),n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsx(ar,{beforeCrop:async f=>{if(f.type==="image/svg+xml"){const m=await J.api.base.uploadFile({type:"avatar"},f);return m.length>0&&(e==null||e(m[0].id)),!1}return!0},children:n.jsxRuntimeExports.jsx(o.Upload,{customRequest:async f=>{var b,j;const m=await J.api.base.uploadFile({type:"avatar",access:"public"},f.file);m.length>0?((b=f.onSuccess)==null||b.call(f,m[0].id),e==null||e(m[0].id)):(j=f.onError)==null||j.call(f,new Error("Upload file failed"))},listType:"picture-card",onPreview:g,maxCount:1,onChange:({file:f})=>{switch(f.status){case"removed":e==null||e(void 0);break;case"done":break;default:a(f);break}},fileList:i?[i]:[],...r,children:i?void 0:n.jsxRuntimeExports.jsx(Rr,{shape:s,onChange:e})})}),n.jsxRuntimeExports.jsx(o.Modal,{getContainer:".site-layout",open:c,footer:null,onCancel:()=>u(!1),children:n.jsxRuntimeExports.jsx("img",{style:{width:"100%"},src:p})})]})},Er=({className:t,align:e,getPopupContainer:s})=>{const{t:r}=U.useTranslation("common"),{user:i}=fe.useAuth(),{currentOrgId:a,setCurrentOrgId:c}=fe.useSite(),u=(i==null?void 0:i.organizations)||[],p=m=>{c(m),window.location.reload()};if(u.length===0)return null;const d=u.find(m=>m.id===a),g=d?d.name:r("organization.global",{defaultValue:"Global"}),f=[...u.map(m=>({key:m.id,label:n.jsxRuntimeExports.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[n.jsxRuntimeExports.jsx("span",{children:m.name}),a===m.id&&n.jsxRuntimeExports.jsx(A.CheckOutlined,{})]}),onClick:()=>p(m.id)}))];return n.jsxRuntimeExports.jsxs(Ae,{className:t,align:e,getPopupContainer:s,menu:{items:f,selectedKeys:a?[a]:[""]},children:[n.jsxRuntimeExports.jsx(A.TeamOutlined,{style:{marginRight:4}}),n.jsxRuntimeExports.jsx("span",{style:{height:"1em",lineHeight:"1em",marginLeft:"5px"},children:g})]})},br={pending:"default",running:"processing",success:"success",failed:"error",cancelled:"default"},wr=({className:t})=>{const{t:e}=U.useTranslation("task"),s=pe.useNavigate(),{user:r}=fe.useAuth$1(),{tasksDropdownOpen:i,setTasksDropdownOpen:a,tasks:c,setTasks:u}=fe.useSite(),{runAsync:p,loading:d}=le.useRequest(async()=>J.api.tasks.listUserTasks({}),{onSuccess:m=>{X.isUnorderedEqual(c,m,(b,j)=>b.id===j.id&&b.status===j.status&&b.progress===j.progress)||u(m)},pollingInterval:i?3e3:6e4,ready:!!r,refreshDeps:[r]});x.useEffect(()=>{i&&p()},[i]);const g=async m=>{const b=await J.api.base.downloadFile({fileKey:m},{params:{method:"sign"}}),j=`/api/files/${m}?signature=${b.signature}&expires=${b.expires}`;window.open(j,"_blank")},f=()=>n.jsxRuntimeExports.jsxs("div",{style:{width:520,maxHeight:500,overflow:"auto",padding:8},children:[n.jsxRuntimeExports.jsx(o.List,{size:"small",dataSource:c,loading:d,renderItem:m=>n.jsxRuntimeExports.jsx(o.List.Item,{extra:n.jsxRuntimeExports.jsx(o.Tag,{color:br[m.status],style:{marginLeft:6},children:e(`status.${m.status}`,{defaultValue:m.status})}),actions:[m.artifact_file_key&&n.jsxRuntimeExports.jsx(o.Button,{type:"text",size:"small",icon:n.jsxRuntimeExports.jsx(A.DownloadOutlined,{}),onClick:()=>g(m.artifact_file_key)})].filter(Boolean),children:n.jsxRuntimeExports.jsx(o.List.Item.Meta,{title:n.jsxRuntimeExports.jsx("span",{style:{fontSize:13},children:n.jsxRuntimeExports.jsxs(o.Typography.Text,{ellipsis:{tooltip:!0},children:[e(`type.${m.type}`,{defaultValue:m.type})," ",m.artifact_file_name&&`- ${m.artifact_file_name}`]})}),description:(m.status==="running"||m.status==="pending")&&n.jsxRuntimeExports.jsx(o.Progress,{percent:m.progress??0,size:"small",style:{marginTop:4}})})},m.id)}),n.jsxRuntimeExports.jsx("div",{style:{borderTop:"1px solid #f0f0f0",paddingTop:8,marginTop:8,textAlign:"center"},children:n.jsxRuntimeExports.jsx(o.Button,{type:"link",size:"small",onClick:()=>s("/tasks"),children:e("more",{defaultValue:"More"})})})]});return!c||c.length===0?null:n.jsxRuntimeExports.jsxs(Ae,{className:t,overlay:f,placement:"bottomRight",open:i,onOpenChange:a,children:[n.jsxRuntimeExports.jsx(A.UnorderedListOutlined,{style:{marginRight:4}}),n.jsxRuntimeExports.jsx("span",{style:{height:"1em",lineHeight:"1em",marginLeft:2},children:e("tasks",{defaultValue:"Tasks"})})]})},vr=20,kr=({className:t})=>{const{t:e}=U.useTranslation("inbox"),s=pe.useNavigate(),{user:r}=fe.useAuth(),{inboxUnreadCount:i,inboxRevision:a,setInboxUnreadCount:c,bumpInboxRevision:u}=fe.useSite(),[p,d]=x.useState(!1),{data:g=[],loading:f,run:m}=le.useRequest(async()=>(await J.api.inbox.listInboxMessages({current:1,page_size:vr})).data??[],{ready:!!r,refreshDeps:[r==null?void 0:r.id,a]}),b=async M=>{await J.api.inbox.markInboxMessageRead({id:M}),u(),m()},j=async()=>{await J.api.inbox.markAllInboxMessagesRead(),c(0),u(),m()},T=()=>n.jsxRuntimeExports.jsxs("div",{style:{width:420,maxHeight:500,overflow:"auto",padding:8},children:[n.jsxRuntimeExports.jsx(o.List,{size:"small",dataSource:g,loading:f,locale:{emptyText:e("empty",{defaultValue:"No messages"})},renderItem:M=>{const E=X.isInboxUnread(M);return n.jsxRuntimeExports.jsx(o.List.Item,{style:{cursor:E?"pointer":"default"},onClick:()=>{E&&b(M.id)},children:n.jsxRuntimeExports.jsx(o.List.Item.Meta,{title:n.jsxRuntimeExports.jsx(o.Typography.Text,{strong:E,ellipsis:{tooltip:!0},children:X.inboxMessageTitle(e,M)}),description:n.jsxRuntimeExports.jsxs(o.Space,{direction:"vertical",size:0,style:{width:"100%"},children:[n.jsxRuntimeExports.jsx(o.Typography.Text,{type:"secondary",ellipsis:{tooltip:!0},children:X.inboxMessageDescription(e,M)}),n.jsxRuntimeExports.jsx(o.Typography.Text,{type:"secondary",style:{fontSize:12},children:M.created_at?X.formatDate(M.created_at):""})]})})},M.id)}}),n.jsxRuntimeExports.jsxs("div",{style:{borderTop:"1px solid #f0f0f0",paddingTop:8,marginTop:8,display:"flex",justifyContent:"space-between"},children:[n.jsxRuntimeExports.jsx(o.Button,{type:"link",size:"small",disabled:i<=0,onClick:()=>void j(),children:e("markAllRead",{defaultValue:"Mark all as read"})}),n.jsxRuntimeExports.jsx(o.Button,{type:"link",size:"small",onClick:()=>{d(!1),s("/inbox")},children:e("viewAll",{defaultValue:"View all"})})]})]});return n.jsxRuntimeExports.jsx(Ae,{className:t,overlay:T,placement:"bottomRight",open:p,onOpenChange:d,children:n.jsxRuntimeExports.jsx(o.Badge,{count:i,size:"small",overflowCount:99,children:n.jsxRuntimeExports.jsx(A.BellOutlined,{style:{marginRight:4,height:18,width:18,fontSize:18}})})})},Sr=({className:t})=>{const{t:e}=U.useTranslation("common"),{themeMode:s,setThemeMode:r}=ee.useThemeMode();return n.jsxRuntimeExports.jsx(Ae,{className:t,menu:{items:[{key:"light",label:n.jsxRuntimeExports.jsxs("span",{children:[n.jsxRuntimeExports.jsx(A.SunOutlined,{})," ",e("light",{defaultValue:"Light Mode"})]})},{key:"dark",label:n.jsxRuntimeExports.jsxs("span",{children:[n.jsxRuntimeExports.jsx(A.MoonOutlined,{})," ",e("dark",{defaultValue:"Dark Mode"})]})}],onClick:({key:i})=>{r(i)},selectedKeys:[s]},children:s==="light"?n.jsxRuntimeExports.jsx(A.SunOutlined,{}):n.jsxRuntimeExports.jsx(A.MoonOutlined,{})},"theme-switch")},Tr=ee.createStyles(({token:t,css:e})=>({root:e`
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
  `})),Cr=({onResize:t,minWidth:e=300,maxWidth:s=window.innerWidth*.5,rootClassName:r=""})=>{const{styles:i}=Tr(),[a,c]=x.useState(!1),u=x.useCallback(g=>{g.preventDefault(),c(!0)},[]),p=x.useCallback(g=>{if(!a)return;const f=window.innerWidth-g.clientX,m=Math.max(e,Math.min(s,f));t(m)},[a,e,s,t]),d=x.useCallback(()=>{c(!1)},[]);return x.useEffect(()=>{if(a)return document.addEventListener("mousemove",p),document.addEventListener("mouseup",d),document.body.style.cursor="col-resize",document.body.style.userSelect="none",()=>{document.removeEventListener("mousemove",p),document.removeEventListener("mouseup",d),document.body.style.cursor="",document.body.style.userSelect=""}},[a,p,d]),n.jsxRuntimeExports.jsx("div",{onMouseDown:u,className:P(i.root,r),children:n.jsxRuntimeExports.jsx("div",{className:P(i.grip)})})},Me=40,Ir=28,Lr=6,rn="ai-chat-float-pos",Nr=ee.createStyles(({token:t,css:e})=>({root:e`
    position: fixed;
    z-index: 1050;
    width: ${Me}px;
    height: ${Me}px;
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
  `}));function de(t,e,s){return Math.min(Math.max(t,e),s)}function ke(){return Math.max(0,window.innerWidth-Me)}function Se(){return Math.max(0,window.innerHeight-Me)}function ot(){const t=ke(),e=Se();return{rx:t>0?de((t-24)/t,0,1):1,ry:e>0?de((e-24)/e,0,1):1,edge:null}}function sn(t,e,s){let r=de(t,0,ke()),i=de(e,0,Se());return s==="left"&&(r=0),s==="right"&&(r=ke()),s==="top"&&(i=0),s==="bottom"&&(i=Se()),{x:r,y:i,edge:s}}function on(t){const e=ke(),s=Se();return{rx:e>0?de(t.x/e,0,1):0,ry:s>0?de(t.y/s,0,1):0,edge:t.edge}}function Vt(t){return sn(t.rx*ke(),t.ry*Se(),t.edge)}function Mr(){try{const t=localStorage.getItem(rn);if(!t)return ot();const e=JSON.parse(t);return typeof e.rx=="number"&&typeof e.ry=="number"?{rx:de(e.rx,0,1),ry:de(e.ry,0,1),edge:e.edge??null}:typeof e.x=="number"&&typeof e.y=="number"?on({x:de(e.x,0,ke()),y:de(e.y,0,Se()),edge:e.edge??null}):ot()}catch{return ot()}}function _t(t){localStorage.setItem(rn,JSON.stringify(t))}function Fr(t,e){const s=t,r=window.innerWidth-(t+Me),i=e,a=window.innerHeight-(e+Me),c=Math.min(s,r,i,a);return c>Ir?null:c===s?"left":c===r?"right":c===i?"top":"bottom"}const Ar=({className:t,eyeClassName:e})=>n.jsxRuntimeExports.jsxs("svg",{className:t,viewBox:"0 0 64 64","aria-hidden":!0,children:[n.jsxRuntimeExports.jsx("circle",{cx:"32",cy:"12",r:"3.2",fill:"rgba(255,255,255,0.9)"}),n.jsxRuntimeExports.jsx("rect",{x:"30.4",y:"14",width:"3.2",height:"7",rx:"1.4",fill:"rgba(255,255,255,0.85)"}),n.jsxRuntimeExports.jsx("rect",{x:"10",y:"22",width:"44",height:"34",rx:"14",fill:"rgba(255,255,255,0.95)"}),n.jsxRuntimeExports.jsx("rect",{x:"16",y:"28",width:"32",height:"18",rx:"9",fill:"rgba(0,0,0,0.12)"}),n.jsxRuntimeExports.jsx("ellipse",{className:e,cx:"25",cy:"37",rx:"4.2",ry:"5",fill:"#1f2937"}),n.jsxRuntimeExports.jsx("ellipse",{className:e,cx:"39",cy:"37",rx:"4.2",ry:"5",fill:"#1f2937"}),n.jsxRuntimeExports.jsx("circle",{cx:"26.2",cy:"35.5",r:"1.2",fill:"#fff"}),n.jsxRuntimeExports.jsx("circle",{cx:"40.2",cy:"35.5",r:"1.2",fill:"#fff"}),n.jsxRuntimeExports.jsx("path",{d:"M26 48c2.2 2.4 9.8 2.4 12 0",stroke:"#1f2937",strokeWidth:"2.2",strokeLinecap:"round",fill:"none"}),n.jsxRuntimeExports.jsx("rect",{x:"4",y:"34",width:"7",height:"10",rx:"3.5",fill:"rgba(255,255,255,0.9)"}),n.jsxRuntimeExports.jsx("rect",{x:"53",y:"34",width:"7",height:"10",rx:"3.5",fill:"rgba(255,255,255,0.9)"})]}),Pr=({icon:t})=>{const{styles:e}=Nr(),{setVisible:s,visible:r}=fe.useAI(),{t:i}=U.useTranslation("common"),a=x.useRef(typeof window>"u"?{rx:1,ry:1,edge:null}:Mr()),[c,u]=x.useState(()=>typeof window>"u"?{x:0,y:0,edge:null}:Vt(a.current)),[p,d]=x.useState(!1),g=x.useRef(null),f=x.useRef(c);f.current=c;const m=!p&&c.edge==="left"?e.dockLeft:!p&&c.edge==="right"?e.dockRight:!p&&c.edge==="top"?e.dockTop:!p&&c.edge==="bottom"?e.dockBottom:void 0,b=x.useCallback(y=>{const w=on(y);a.current=w,_t(w),u(y)},[]),j=x.useCallback(()=>{g.current||u(Vt(a.current))},[]);x.useEffect(()=>(_t(a.current),window.addEventListener("resize",j),()=>window.removeEventListener("resize",j)),[j]);const T=y=>{y.button===0&&(y.currentTarget.setPointerCapture(y.pointerId),g.current={pointerId:y.pointerId,startX:y.clientX,startY:y.clientY,originX:f.current.x,originY:f.current.y,moved:!1},d(!0))},M=y=>{const w=g.current;if(!w||w.pointerId!==y.pointerId)return;const N=y.clientX-w.startX,B=y.clientY-w.startY;!w.moved&&Math.hypot(N,B)>Lr&&(w.moved=!0),u({x:de(w.originX+N,0,ke()),y:de(w.originY+B,0,Se()),edge:null})},E=y=>{const w=g.current;if(!w||w.pointerId!==y.pointerId)return;try{y.currentTarget.releasePointerCapture(y.pointerId)}catch{}const N=!w.moved;if(g.current=null,d(!1),N){s(!0);return}const B=Fr(f.current.x,f.current.y);b(sn(f.current.x,f.current.y,B))};return r?null:tn.createPortal(n.jsxRuntimeExports.jsx(o.Tooltip,{title:i("ai.openAssistant",{defaultValue:"Open AI Assistant"}),placement:"left",mouseEnterDelay:.4,open:p?!1:void 0,children:n.jsxRuntimeExports.jsx("button",{type:"button","aria-label":i("ai.openAssistant",{defaultValue:"Open AI Assistant"}),className:P("ai-chat-float-button",e.root,p&&e.dragging,!p&&c.edge&&e.docked,m),style:{left:c.x,top:c.y},onPointerDown:T,onPointerMove:M,onPointerUp:E,onPointerCancel:E,children:t??n.jsxRuntimeExports.jsx("span",{className:e.body,children:n.jsxRuntimeExports.jsx(Ar,{className:e.robot,eyeClassName:e.eye})})})}),document.body)},xt={background:"#001529",text:"rgba(255, 255, 255, 0.85)"};function Qe({preset:t,menuStyle:e,isDarkMode:s,siderTheme:r,menuTheme:i}){const a=s?"light":e??(t==="classic"?"dark":"light"),c=r??a;return{sider:c,siderMenu:i??c,header:i??a}}const{Header:Dr,Content:Br,Footer:zr}=o.Layout,an=ee.createStyles(({token:t,css:e})=>({layout:e`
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
    `})),ln=ee.createStyles(({css:t})=>({headerDark:t`
    && {
      background: ${xt.background};
      color: ${xt.text};
      border-block-end-color: transparent;
    }
    /* antd Badge sets its own text color, which hides the icon it wraps. */
    && .ant-badge {
      color: inherit;
    }
  `})),Ze=({header:t,headerClassName:e,className:s,content:r,footer:i,contentWrapper:a})=>{const{styles:c}=an(),u=a===!1?r:n.jsxRuntimeExports.jsx("div",{className:P("site-content-container",c.contentContainer,a==null?void 0:a.className),style:a==null?void 0:a.style,children:r});return n.jsxRuntimeExports.jsxs(o.Layout,{className:P("site-layout","main-layout",c.mainLayout,s),children:[t!=null&&t!==!1&&n.jsxRuntimeExports.jsx(Dr,{className:P("site-header",c.header,e),children:t}),n.jsxRuntimeExports.jsx(Br,{className:P("site-content",c.content),children:u}),i!=null&&i!==!1&&n.jsxRuntimeExports.jsx(zr,{className:P("site-footer",c.footer),children:i})]})},et=({pageClassName:t,className:e,canUseAIChat:s,aiChatProps:r,children:i})=>{const{styles:a}=an();return n.jsxRuntimeExports.jsxs(o.Layout,{className:P("main-layout",a.layout,e,{[`page-${t}`]:t}),children:[i,s&&n.jsxRuntimeExports.jsx($t.AIChatButton,{icon:r==null?void 0:r.floatButtonIcon}),s&&n.jsxRuntimeExports.jsx($t.AIChatLayout,{...r})]})},He={onDark:"rgba(255, 255, 255, 0.92)",onLight:"rgba(0, 0, 0, 0.88)"};function cn(t){return`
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
  `}function $r(t,e){return t?n.jsxRuntimeExports.jsx("img",{src:t,alt:"logo",className:e}):n.jsxRuntimeExports.jsx(o.Spin,{})}function tt(t){const e=$r(t.siteIconUrl,t.logoClassName);if(typeof t.logoConfig=="function"){const s={collapsed:t.collapsed,siteIconUrl:t.siteIconUrl,siteName:t.siteName,theme:t.theme,layout:t.layout,logo:e};return t.logoConfig(s)}return t.logoConfig!==void 0?t.logoConfig:t.showNameWhenExpanded&&!t.collapsed?n.jsxRuntimeExports.jsxs("div",{className:t.brandClassName,children:[e,n.jsxRuntimeExports.jsx("span",{className:t.nameClassName,children:t.siteName})]}):e}const{Sider:Vr}=o.Layout,_r=ee.createStyles(({token:t,css:e})=>({breadcrumb:e`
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
      ${cn(t.fontSizeLG+2)}
      color: ${He.onLight};
    `,layoutLogoNameDark:e`
      && {
        color: ${He.onDark};
      }
    `,layoutLogoImage:e`
      height: 32px;
      width: 32px;
      flex-shrink: 0;
    `,menu:e`
      flex: 1 1 0%;
      min-height: 0;
      overflow: auto;
    `})),Or=t=>{const e=t.href||t.path;return e?n.jsxRuntimeExports.jsx(pe.Link,{to:e,children:t.title}):n.jsxRuntimeExports.jsx("span",{children:t.title})},Ur=({ctx:t,layoutConfig:e,siderWidth:s=250,menuStyle:r,siteName:i,selectedMenuKeys:a,defaultOpenKeys:c,pageClassName:u,canUseAIChat:p,aiChatProps:d,onSiderCollapse:g})=>{const{isDarkMode:f}=ee.useThemeMode(),{styles:m}=_r(),b=(e==null?void 0:e.siderProps)??{},{className:j,width:T,theme:M,collapsible:E,breakpoint:y="xxl"}=b,w={...b};delete w.className,delete w.width,delete w.theme,delete w.collapsed,delete w.defaultCollapsed,delete w.onCollapse,delete w.collapsible,delete w.breakpoint;const{className:N,theme:B,...Z}=(e==null?void 0:e.menuProps)??{},S=E??!0,I=t.collapsed,Y=Qe({preset:"classic",menuStyle:r,isDarkMode:f,siderTheme:M,menuTheme:B}),C=e==null?void 0:e.logo,k=e==null?void 0:e.breadcrumb,L=e==null?void 0:e.footer,$=e==null?void 0:e.contentWrapper;let V=null;if(C!==!1){const D=tt({logoConfig:C,collapsed:I,siteIconUrl:t.siteIconUrl,siteName:i,theme:f?"dark":"light",layout:t.preset,logoClassName:m.layoutLogoImage,brandClassName:m.layoutLogoBrand,nameClassName:P(m.layoutLogoName,(f||Y.sider==="dark")&&m.layoutLogoNameDark),showNameWhenExpanded:!0});V=n.jsxRuntimeExports.jsx("div",{className:P("logo",m.layoutLogo),children:n.jsxRuntimeExports.jsx("div",{className:P("layout-logo-container",m.layoutLogoContainer),children:D})})}const ne=k===!1?null:n.jsxRuntimeExports.jsx(o.Breadcrumb,{className:P("site-breadcrumb",m.breadcrumb,k==null?void 0:k.className),style:k==null?void 0:k.style,itemRender:(k==null?void 0:k.itemRender)??Or,items:t.breadcrumbs}),z=n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsxs(o.Space,{children:[S&&n.jsxRuntimeExports.jsx(o.Button,{type:"text",icon:I?n.jsxRuntimeExports.jsx(A.MenuUnfoldOutlined,{}):n.jsxRuntimeExports.jsx(A.MenuFoldOutlined,{}),onClick:()=>g(!I,"clickTrigger"),className:P("layout-menu-toggle",m.menuToggleButton)}),ne]}),n.jsxRuntimeExports.jsx("div",{className:m.searchWrap,children:t.search}),n.jsxRuntimeExports.jsx("div",{className:P("header-items",m.headerItems),children:t.headerItems})]}),q=L!==!1?L===void 0?n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[" ©",new Date().getFullYear()," ",i]}):L:void 0;return n.jsxRuntimeExports.jsxs(et,{pageClassName:u,canUseAIChat:p,aiChatProps:d,children:[n.jsxRuntimeExports.jsxs(Vr,{...w,width:T??s,breakpoint:y,collapsible:S,collapsed:I,onCollapse:g,className:P(m.menuSider,"layout-menu-sider",j),theme:Y.sider,children:[V,n.jsxRuntimeExports.jsx(o.Menu,{defaultOpenKeys:c,defaultSelectedKeys:["1"],mode:"inline",...Z,className:P("layout-menu",m.menu,N),theme:Y.siderMenu,selectedKeys:[a],items:t.menuItems})]}),n.jsxRuntimeExports.jsx(Ze,{header:z,content:t.content,footer:q,contentWrapper:$})]})};function un(t){return t.replace(/_/g," ").split(" ").map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(" ")}function qr(t,e){return!t.permissions||t.permissions.length===0?!0:t.permissions.some(s=>e(s))}function Wr(t,e){return{key:t.path??t.name,name:t.name,path:t.path,icon:t.icon,children:e&&e.length>0?e:void 0}}function Hr(t,e,s){if(t.hideInMenu||!t.name||!qr(t,e))return[];if(t.children){const r=s(t.children,e);return r.length===0?t.path?[{key:t.path,name:t.name,path:t.path,icon:t.icon}]:[]:r.length===1&&t.path&&r[0].path===t.path&&r[0].name===t.name&&!r[0].children?[{key:t.path,name:t.name,path:t.path,icon:t.icon}]:[Wr(t,r)]}return t.path?[{key:t.path,name:t.name,path:t.path,icon:t.icon}]:[]}function dn(t,e){return t.flatMap(s=>s.children&&!s.name?s.children:[s]).flatMap(s=>Hr(s,e,dn))}function pn(t,e,s){for(const r of e){const i=t(r,{defaultValue:""});if(i)return i}return s}function Rt(t,e,s){const r=`menu.${[...e,t.name].join(".")}`,i=e.length>0?[r,`menu.${t.name}`]:[r];return pn(s,i,un(t.name))}function Et(t,e,s){const r=`menu.${[...e,t.name,t.name].join(".")}`;return pn(s,[r,`menu.${t.name}`],un(t.name))}function bt(t,e,s){return t.children&&t.children.length>0?{key:t.key,icon:t.icon,label:Et(t,e,s),children:t.children.map(r=>bt(r,[...e,t.name],s))}:{key:t.path??t.key,icon:t.icon,label:Rt(t,e,s)}}function xn(t,e){return t.map(s=>bt(s,[],e))}function mt(t,e,s){return t.flatMap(r=>r.children&&r.children.length>0?mt(r.children,[...e,r.name],s):r.path?[{key:r.path,icon:r.icon,label:Rt(r,e,s)}]:[])}function Kr(t,e){return t.flatMap(s=>s.children&&s.children.length>0?[{key:s.key,icon:s.icon,label:Et(s,[],e),children:mt(s.children,[s.name],e)}]:mt([s],[],e))}function Jr(t,e){return t.map(s=>s&&!("icon"in s&&s.icon)?{...s,icon:e}:s)}function Gr(t){return t.flatMap(e=>!e||!("children"in e)||!e.children||!("key"in e)||e.key==null?[]:[String(e.key)])}function Yr(t,e){return xn(t,e)}function Xr(t,e){return t.map(s=>({key:s.path??s.name,icon:s.icon,label:s.children&&s.children.length>0?Et(s,[],e):Rt(s,[],e)}))}function mn(t,e){let s=-1;t.path&&(e===t.path||t.path!=="/"&&e.startsWith(t.path+"/"))&&(s=t.path.length);for(const r of t.children??[])s=Math.max(s,mn(r,e));return s}function hn(t,e){let s,r=-1;for(const i of t){const a=mn(i,e);a>r&&(s=i,r=a)}return r>=0?s:void 0}function Qr(t,e,s){const r=hn(t,e);return!(r!=null&&r.children)||r.children.length===0?[]:r.children.map(i=>bt(i,[r.name],s))}function fn(t){if(t.children&&t.children.length>0)for(const e of t.children){const s=fn(e);if(s)return s}return t.path}const{Sider:Zr}=o.Layout,qe=40,gn=4,es=ee.createStyles(({token:t,css:e},{collapsedWidth:s})=>({collapsedPopup:e`
      /* Popups open from the centered item, so pad them out past the sider edge. */
      &&.ant-menu-submenu-popup {
        padding-inline-start: ${(s-qe)/2+gn}px;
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
      color: ${xt.text};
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
      ${cn(t.fontSizeLG+2)}
      color: ${He.onLight};
    `,layoutLogoNameDark:e`
      && {
        color: ${He.onDark};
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
    `}));function jn(t){return t.map(e=>e&&("children"in e&&e.children?{...e,children:jn(e.children)}:"key"in e&&typeof e.key=="string"&&e.key.startsWith("/")&&"label"in e?{...e,label:n.jsxRuntimeExports.jsx(pe.Link,{to:e.key,children:e.label})}:e))}const ts=({ctx:t,layoutConfig:e,siderWidth:s=250,menuStyle:r,siteName:i,selectedMenuKeys:a,pageClassName:c,canUseAIChat:u,aiChatProps:p,onSiderCollapse:d,user:g,onLogout:f,transformLangConfig:m=b=>b})=>{var Ee;const b=Number(((Ee=e==null?void 0:e.siderProps)==null?void 0:Ee.collapsedWidth)??80),{styles:j,theme:T}=es({collapsedWidth:b}),M=(b-qe)/2+gn-T.sizePopupArrow/2-T.marginXXS,{themeMode:E,setThemeMode:y,isDarkMode:w}=ee.useThemeMode(),{t:N,i18n:B}=U.useTranslation("common"),Z=(e==null?void 0:e.siderProps)??{},{className:S,width:I,theme:Y,collapsible:C,breakpoint:k="xxl"}=Z,L={...Z};delete L.className,delete L.width,delete L.theme,delete L.collapsed,delete L.defaultCollapsed,delete L.onCollapse,delete L.collapsible,delete L.breakpoint;const{className:$,theme:V,...ne}=(e==null?void 0:e.menuProps)??{},z=C??!0,q=Qe({preset:"workspace",menuStyle:r,isDarkMode:w,siderTheme:Y,menuTheme:V}),D=t.collapsed,oe=x.useMemo(()=>Gr(t.menuItems),[t.menuItems]),re=Jr(t.menuItems,n.jsxRuntimeExports.jsx(A.AppstoreOutlined,{})),ae=D?re.map(F=>F&&"children"in F?{...F,popupClassName:j.collapsedPopup}:F):re,_=D&&x.isValidElement(t.organizationSwitcher)?x.cloneElement(t.organizationSwitcher,{align:{points:["tl","tr"],offset:[5,0],overflow:{adjustX:!0,adjustY:!0}},getPopupContainer:()=>document.body}):t.organizationSwitcher,G=e==null?void 0:e.logo,me=e==null?void 0:e.footer,Te=e==null?void 0:e.contentWrapper;let Ce=null;if(G!==!1){const F=tt({logoConfig:G,collapsed:D,siteIconUrl:t.siteIconUrl,siteName:i,theme:w?"dark":"light",layout:t.preset,logoClassName:j.layoutLogoImage,brandClassName:j.layoutLogoBrand,nameClassName:P(j.layoutLogoName,(w||q.sider==="dark")&&j.layoutLogoNameDark),showNameWhenExpanded:!0});Ce=n.jsxRuntimeExports.jsx("div",{className:P("logo",j.layoutLogo),children:n.jsxRuntimeExports.jsx("div",{className:P("layout-logo-container",j.layoutLogoContainer),children:F})})}const je=n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsx(o.Space,{children:z&&n.jsxRuntimeExports.jsx(o.Button,{type:"text",icon:D?n.jsxRuntimeExports.jsx(A.MenuUnfoldOutlined,{}):n.jsxRuntimeExports.jsx(A.MenuFoldOutlined,{}),onClick:()=>d(!D,"clickTrigger"),className:P("layout-menu-toggle",j.menuToggleButton)})}),n.jsxRuntimeExports.jsx("div",{className:j.searchWrap,children:t.search}),n.jsxRuntimeExports.jsx("div",{className:P("header-items",j.headerItems),children:t.headerItems})]}),ce=me!==!1?me===void 0?n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[" ©",new Date().getFullYear()," ",i]}):me:void 0,te=(g==null?void 0:g.full_name)||(g==null?void 0:g.username),ue=[{key:"profile",label:n.jsxRuntimeExports.jsx(pe.Link,{to:"/profile",children:N("profile")})},...g!=null&&g.disable_change_password?[]:[{key:"change-password",label:n.jsxRuntimeExports.jsx(pe.Link,{to:"/profile#password",children:N("changePassword")})}],{key:"theme",label:N("theme",{defaultValue:"Theme"}),children:[{key:"theme-light",icon:n.jsxRuntimeExports.jsx(A.SunOutlined,{}),label:N("light",{defaultValue:"Light Mode"})},{key:"theme-dark",icon:n.jsxRuntimeExports.jsx(A.MoonOutlined,{}),label:N("dark",{defaultValue:"Dark Mode"})}]},{key:"language",label:N("languageLabel",{defaultValue:"Language"}),children:m(jt).map(F=>({key:`lang-${F.lang}`,label:n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsx("span",{role:"img","aria-label":(F==null?void 0:F.label)||"en-US",style:{marginRight:8},children:(F==null?void 0:F.icon)||"🌐"}),(F==null?void 0:F.label)||"en-US"]})}))},{key:"logout",label:N("logout")}],ye=({key:F})=>{if(F==="theme-light"||F==="theme-dark"){y(F==="theme-light"?"light":"dark");return}if(F.startsWith("lang-")){B.changeLanguage(F.slice(5));return}F==="logout"&&f()};return n.jsxRuntimeExports.jsxs(et,{pageClassName:c,className:j.workspaceShell,canUseAIChat:u,aiChatProps:p,children:[n.jsxRuntimeExports.jsxs(Zr,{...L,width:I??s,breakpoint:k,collapsible:z,collapsed:D,onCollapse:d,trigger:null,className:P(j.menuSider,q.sider==="dark"?j.siderDark:j.siderLight,"layout-menu-sider",S),theme:q.sider,children:[D&&n.jsxRuntimeExports.jsx("style",{children:`
            .ant-menu-inline-collapsed-tooltip { padding-inline-start: ${M}px; }
            .ant-menu-inline-collapsed-tooltip .ant-tooltip-arrow { margin-inline-start: ${M}px; }
          `}),Ce,t.organizationSwitcher!=null&&n.jsxRuntimeExports.jsx("div",{className:P(j.orgSwitcher,{[j.orgSwitcherCollapsed]:D}),children:_}),n.jsxRuntimeExports.jsx("div",{className:j.menuPane,children:n.jsxRuntimeExports.jsx(o.Menu,{defaultSelectedKeys:["1"],defaultOpenKeys:D?[]:oe,mode:"inline",inlineCollapsed:D,expandIcon:({isOpen:F})=>n.jsxRuntimeExports.jsx("span",{className:P("section-chevron",j.sectionChevron,{[j.sectionChevronOpen]:F})}),...ne,className:P("layout-menu",j.menu,{[j.menuLight]:q.siderMenu==="light",[j.menuCollapsed]:D},$),theme:q.siderMenu,selectedKeys:[a],items:jn(ae)},D?"collapsed":"expanded")}),n.jsxRuntimeExports.jsx("div",{className:P(j.userBar,{[j.userBarCollapsed]:D}),children:n.jsxRuntimeExports.jsx(o.Dropdown,{trigger:["click"],align:{points:["bl","br"],offset:[D?13:20,0],overflow:{adjustX:!0,adjustY:!0}},getPopupContainer:()=>document.body,menu:{items:ue,className:j.userMenu,inlineCollapsed:!1,selectedKeys:[E==="dark"?"theme-dark":"theme-light",`lang-${B.language}`],onClick:ye},children:n.jsxRuntimeExports.jsxs("button",{type:"button",className:P(j.userTrigger,{[j.userTriggerCollapsed]:D}),children:[g!=null&&g.avatar?n.jsxRuntimeExports.jsx(pt,{src:g.avatar,size:"small"}):n.jsxRuntimeExports.jsx(pt,{icon:n.jsxRuntimeExports.jsx(A.UserOutlined,{}),size:"small"}),!D&&n.jsxRuntimeExports.jsx("span",{className:j.userName,children:te}),!D&&n.jsxRuntimeExports.jsx(A.RightOutlined,{className:j.userArrow})]})})})]}),n.jsxRuntimeExports.jsx(Ze,{className:j.workspaceContent,header:je,headerClassName:j.compactHeader,content:t.content,footer:ce,contentWrapper:Te})]})},ns=ee.createStyles(({token:t,css:e})=>({headerBar:e`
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
    `}));function yn(t){return t.map(e=>e&&("children"in e&&e.children?{...e,children:yn(e.children)}:"key"in e&&typeof e.key=="string"&&e.key.startsWith("/")&&"label"in e?{...e,label:n.jsxRuntimeExports.jsx(pe.Link,{to:e.key,children:e.label})}:e))}const rs=({ctx:t,layoutConfig:e,menuStyle:s,siteName:r,selectedMenuKeys:i,pageClassName:a,canUseAIChat:c,aiChatProps:u})=>{const{isDarkMode:p}=ee.useThemeMode(),{styles:d}=ns(),{styles:g}=ln(),{className:f,theme:m,...b}=(e==null?void 0:e.menuProps)??{},j=Qe({preset:"topnav",menuStyle:s,isDarkMode:p,menuTheme:m}),T=e==null?void 0:e.logo,M=e==null?void 0:e.footer,E=e==null?void 0:e.contentWrapper;let y=null;if(T!==!1){const B=tt({logoConfig:T,collapsed:!1,siteIconUrl:t.siteIconUrl,siteName:r,theme:p?"dark":"light",layout:t.preset,logoClassName:d.layoutLogoImage});y=n.jsxRuntimeExports.jsx("div",{className:P("logo",d.layoutLogo),children:n.jsxRuntimeExports.jsx("div",{className:P("layout-logo-container",d.layoutLogoContainer),children:B})})}const w=n.jsxRuntimeExports.jsxs("div",{className:d.headerBar,children:[y,n.jsxRuntimeExports.jsx("div",{className:d.menuWrapper,children:n.jsxRuntimeExports.jsx(o.Menu,{defaultSelectedKeys:["1"],mode:"horizontal",...b,className:P("layout-menu",d.menu,f),theme:j.header,selectedKeys:[i],items:yn(t.menuItems)})}),n.jsxRuntimeExports.jsx("div",{className:d.searchWrap,children:t.search}),n.jsxRuntimeExports.jsx("div",{className:P("header-items",d.headerItems),children:t.headerItems})]}),N=M!==!1?M===void 0?n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[" ©",new Date().getFullYear()," ",r]}):M:void 0;return n.jsxRuntimeExports.jsx(et,{pageClassName:a,canUseAIChat:c,aiChatProps:u,children:n.jsxRuntimeExports.jsx(Ze,{header:w,headerClassName:P({[g.headerDark]:j.header==="dark"}),content:t.content,footer:N,contentWrapper:E})})},{Header:ss,Sider:is}=o.Layout,os=ee.createStyles(({token:t,css:e})=>({mixFrame:e`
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
    `}));function Rn(t){return t.map(e=>e&&("children"in e&&e.children?{...e,children:Rn(e.children)}:"key"in e&&typeof e.key=="string"&&e.key.startsWith("/")&&"label"in e?{...e,label:n.jsxRuntimeExports.jsx(pe.Link,{to:e.key,children:e.label})}:e))}function En(t){return t.flatMap(e=>!e||!("children"in e)||!e.children?[]:[..."key"in e&&e.key!=null?[String(e.key)]:[],...En(e.children)])}const as=({ctx:t,layoutConfig:e,siderWidth:s=250,menuStyle:r,siteName:i,selectedMenuKeys:a,pageClassName:c,canUseAIChat:u,aiChatProps:p,onSiderCollapse:d,menuRoutes:g})=>{const{isDarkMode:f}=ee.useThemeMode(),{styles:m}=os(),{styles:b}=ln(),{t:j}=U.useTranslation(),T=pe.useLocation(),M=pe.useNavigate(),E=(e==null?void 0:e.siderProps)??{},{className:y,width:w,theme:N,collapsible:B,breakpoint:Z="xxl"}=E,S={...E};delete S.className,delete S.width,delete S.theme,delete S.collapsed,delete S.defaultCollapsed,delete S.onCollapse,delete S.collapsible,delete S.breakpoint;const{className:I,theme:Y,...C}=(e==null?void 0:e.menuProps)??{},k=B??!0,L=Qe({preset:"mix",menuStyle:r,isDarkMode:f,siderTheme:N,menuTheme:Y}),$=t.collapsed,V=Xr(g,j),ne=Qr(g,T.pathname,j),z=ne.length>0,q=hn(g,T.pathname),D=q?q.path??q.name:void 0,oe=x.useRef(!1),re=x.useRef(!z);z&&re.current&&(oe.current=!0),re.current=!z,x.useEffect(()=>{oe.current=!1},[z]);const ae=(ce,te)=>{if(oe.current&&te==="responsive"){oe.current=!1,ce&&d(ce,te);return}d(ce,te)},_=e==null?void 0:e.logo,G=e==null?void 0:e.footer,me=e==null?void 0:e.contentWrapper;let Te=null;if(_!==!1){const ce=tt({logoConfig:_,collapsed:z?$:!1,siteIconUrl:t.siteIconUrl,siteName:i,theme:f?"dark":"light",layout:t.preset,logoClassName:m.layoutLogoImage});Te=n.jsxRuntimeExports.jsx("div",{className:P("logo",m.layoutLogo),children:n.jsxRuntimeExports.jsx("div",{className:P("layout-logo-container",m.layoutLogoContainer),children:ce})})}const Ce=n.jsxRuntimeExports.jsxs("div",{className:m.headerBar,children:[Te,n.jsxRuntimeExports.jsx("div",{className:m.menuWrapper,children:n.jsxRuntimeExports.jsx(o.Menu,{defaultSelectedKeys:["1"],mode:"horizontal",...C,className:P("layout-menu",m.headerMenu,I),theme:L.header,selectedKeys:D?[D]:[],items:V,onClick:({key:ce})=>{const te=g.find(ye=>(ye.path??ye.name)===String(ce));if(!te)return;const ue=fn(te);ue&&M(ue)}})}),n.jsxRuntimeExports.jsx("div",{className:m.searchWrap,children:t.search}),n.jsxRuntimeExports.jsx("div",{className:P("header-items",m.headerItems),children:t.headerItems})]}),je=G!==!1?G===void 0?n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[" ©",new Date().getFullYear()," ",i]}):G:void 0;return n.jsxRuntimeExports.jsx(et,{pageClassName:c,canUseAIChat:u,aiChatProps:p,children:n.jsxRuntimeExports.jsxs("div",{className:m.mixFrame,children:[n.jsxRuntimeExports.jsx(ss,{className:P("site-header",m.mixHeader,{[b.headerDark]:L.header==="dark"}),children:Ce}),n.jsxRuntimeExports.jsxs("div",{className:m.mixBody,children:[z&&n.jsxRuntimeExports.jsx(is,{...S,width:w??s,breakpoint:Z,collapsible:k,collapsed:$,onCollapse:ae,className:P(m.menuSider,{[m.siderLight]:L.sider==="light"},"layout-menu-sider",y),theme:L.sider,children:n.jsxRuntimeExports.jsx(o.Menu,{defaultOpenKeys:En(ne),defaultSelectedKeys:["1"],mode:"inline",inlineCollapsed:$,...C,className:P("layout-menu",m.siderMenu,{[m.siderMenuLight]:L.siderMenu==="light"},I),theme:L.siderMenu,selectedKeys:[a],items:Rn(ne)})}),n.jsxRuntimeExports.jsx(Ze,{className:m.mixPageColumn,content:t.content,footer:je,contentWrapper:me})]})]})})},ls=["classic","workspace","topnav","mix"];function cs(t){return t&&ls.includes(t)?t:"classic"}const us=["navigation","organization","inbox","tasks","user","language","theme"];function ds(t){return t==="workspace"?["inbox","tasks"]:us}const ps=ee.createStyles(({token:t,css:e})=>({trigger:e`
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
  `})),xs=({compact:t})=>{const{styles:e}=ps(),{t:s}=U.useTranslation("search"),{openPalette:r}=dt.useSearch();return n.jsxRuntimeExports.jsxs("button",{type:"button",className:P("header-search-trigger",e.trigger,t&&e.compact),onClick:r,children:[n.jsxRuntimeExports.jsx(A.SearchOutlined,{}),n.jsxRuntimeExports.jsx("span",{className:e.placeholder,children:s("placeholder")}),n.jsxRuntimeExports.jsx("span",{className:e.shortcut,children:dt.shortcutLabel()})]})},ms=xr,wt=t=>ms[t],hs=({iconName:t})=>{if(!t)return null;const e=wt(t);return e?n.jsxRuntimeExports.jsx(x.Suspense,{fallback:null,children:n.jsxRuntimeExports.jsx(e,{})}):null},fs=ee.createStyles(({token:t,css:e})=>({mask:e`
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
  `}));function gs({hit:t}){const e=t.icon?wt(t.icon):void 0;if(e){const s=e;return n.jsxRuntimeExports.jsx(s,{})}switch(t.icon||t.type){case"user":return n.jsxRuntimeExports.jsx(A.UserOutlined,{});case"role":return n.jsxRuntimeExports.jsx(A.TeamOutlined,{});case"service_account":return n.jsxRuntimeExports.jsx(A.RobotOutlined,{});case"task":return n.jsxRuntimeExports.jsx(A.ScheduleOutlined,{});case"page":return n.jsxRuntimeExports.jsx(A.FileOutlined,{});default:return n.jsxRuntimeExports.jsx(A.SearchOutlined,{})}}const js=()=>{const{styles:t}=fs(),{t:e}=U.useTranslation("search"),{open:s,query:r,hits:i,activeIndex:a,loading:c,remoteFailed:u,partialFailed:p,closePalette:d,setQuery:g,setActiveIndex:f,moveActive:m,activateHit:b}=dt.useSearch(),j=x.useRef(null);x.useEffect(()=>{if(!s)return;const E=window.setTimeout(()=>{var y;return(y=j.current)==null?void 0:y.focus()},0);return()=>window.clearTimeout(E)},[s]),x.useEffect(()=>{if(!s)return;const E=y=>{y.key==="Escape"?(y.preventDefault(),d()):y.key==="ArrowDown"?(y.preventDefault(),m(1)):y.key==="ArrowUp"?(y.preventDefault(),m(-1)):y.key==="Enter"&&(y.preventDefault(),b())};return window.addEventListener("keydown",E),()=>window.removeEventListener("keydown",E)},[s,d,m,b]);const T=x.useMemo(()=>{const E=[],y=new Map;for(const w of i)y.has(w.group)||(y.set(w.group,[]),E.push(w.group)),y.get(w.group).push(w);return E.map(w=>({group:w,hits:y.get(w)}))},[i]);if(!s)return null;let M=-1;return tn.createPortal(n.jsxRuntimeExports.jsx("div",{className:t.mask,onClick:d,role:"presentation",children:n.jsxRuntimeExports.jsxs("div",{className:t.panel,onClick:E=>E.stopPropagation(),role:"dialog","aria-modal":"true",children:[n.jsxRuntimeExports.jsx("div",{className:t.inputWrap,children:n.jsxRuntimeExports.jsx(o.Input,{ref:j,value:r,onChange:E=>g(E.target.value),prefix:n.jsxRuntimeExports.jsx(A.SearchOutlined,{}),placeholder:e("placeholder"),allowClear:!0})}),u&&n.jsxRuntimeExports.jsx("div",{className:t.notice,children:e("remoteFailed")}),p&&n.jsxRuntimeExports.jsx("div",{className:t.notice,children:e("partialFailed")}),c&&n.jsxRuntimeExports.jsx("div",{className:t.notice,children:e("loading")}),n.jsxRuntimeExports.jsx("div",{className:t.list,children:i.length===0&&!c?n.jsxRuntimeExports.jsx(o.Empty,{image:o.Empty.PRESENTED_IMAGE_SIMPLE,description:e("empty")}):T.map(({group:E,hits:y})=>n.jsxRuntimeExports.jsxs("div",{children:[n.jsxRuntimeExports.jsx("div",{className:t.group,children:e(`group.${E}`,{defaultValue:E})}),y.map(w=>{M+=1;const N=M;return n.jsxRuntimeExports.jsxs("div",{className:P(t.row,N===a&&t.rowActive),onMouseEnter:()=>f(N),onClick:()=>b(w),children:[n.jsxRuntimeExports.jsx("span",{className:t.icon,children:n.jsxRuntimeExports.jsx(gs,{hit:w})}),n.jsxRuntimeExports.jsxs("div",{className:t.body,children:[n.jsxRuntimeExports.jsx("div",{className:t.title,children:w.title}),w.subtitle?n.jsxRuntimeExports.jsx("div",{className:t.subtitle,children:w.subtitle}):null]}),n.jsxRuntimeExports.jsx("div",{className:t.tags,children:(w.tags??[]).map(B=>n.jsxRuntimeExports.jsx(o.Tag,{children:e(`tag.${B}`,{defaultValue:B})},B))})]},`${w.provider}:${w.id}`)})]},E))}),n.jsxRuntimeExports.jsxs("div",{className:t.footer,children:[n.jsxRuntimeExports.jsxs("span",{children:["↑↓ ",e("hintMove")]}),n.jsxRuntimeExports.jsxs("span",{children:["Enter ",e("hintOpen")]}),n.jsxRuntimeExports.jsxs("span",{children:["Esc ",e("hintClose")]})]})]})}),document.body)},vt=({permission:t,permissions:e=[],checkAll:s=!1,fallback:r=null,children:i})=>{const{hasPermission:a,hasAnyPermission:c,hasAllPermissions:u,isAdmin:p,loading:d}=fe.usePermission();return d?null:p?n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:i}):t?a(t)?n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:i}):n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:r}):e.length>0?(s?u(e):c(e))?n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:i}):n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:r}):n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:i})},ys=({fallback:t=null,children:e})=>{const{isAdmin:s,loading:r}=fe.usePermission();return r?null:s?n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:e}):n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:t})},Ot=t=>{const[e,s]=x.useState(!1),{permission:r,icon:i,tooltip:a,onClick:c,confirm:u,label:p,...d}=t,g=!!d.disabled,[f,m]=x.useState(!1),b=c?async()=>{s(!0);try{await c()}finally{s(!1),m(!1)}}:void 0;let j=n.jsxRuntimeExports.jsx(o.Button,{type:"link",size:"small",loading:e,icon:i,onClick:u&&!g?void 0:b,...d,children:p&&n.jsxRuntimeExports.jsx("span",{style:{position:"inherit",top:"-2px"},children:p})});if(u&&!g){const T=async()=>{u.onConfirm?await u.onConfirm():b&&await b()};j=n.jsxRuntimeExports.jsx(o.Popconfirm,{title:u.title,description:u.description,onConfirm:T,okText:u.okText,cancelText:u.cancelText,children:j})}return a&&(j=g?n.jsxRuntimeExports.jsx(o.Tooltip,{title:a,open:f,onOpenChange:m,children:n.jsxRuntimeExports.jsx("span",{style:{display:"inline-block",cursor:"not-allowed"},children:j})}):n.jsxRuntimeExports.jsx(o.Tooltip,{title:a,open:f,onOpenChange:m,children:j})),r&&(j=n.jsxRuntimeExports.jsx(vt,{permission:r,children:j})),j},Rs=({actions:t,maxVisibleItems:e})=>{const{modal:s}=o.App.useApp(),r=t.filter(u=>!u.hidden);if(!e||r.length<=e)return n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:r.map(({key:u,...p})=>n.jsxRuntimeExports.jsx(Ot,{...p},u))});const i=r.slice(0,e-1),c=r.slice(e-1).map(u=>{const{key:p,label:d,icon:g,permission:f,onClick:m,confirm:b,disabled:j,tooltip:T}=u,E={key:p,label:d,icon:g,disabled:j,onClick:async()=>{b?s.confirm({title:b.title,content:b.description,onOk:b.onConfirm||m,okText:b.okText,cancelText:b.cancelText}):m&&await m()}};return f?{...E,label:n.jsxRuntimeExports.jsx(vt,{permission:f,children:n.jsxRuntimeExports.jsx("span",{children:d??T})})}:E});return n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[i.map(({key:u,...p})=>n.jsxRuntimeExports.jsx(Ot,{...p},u)),n.jsxRuntimeExports.jsx(o.Dropdown,{menu:{items:c},trigger:["click"],children:n.jsxRuntimeExports.jsx(o.Button,{type:"text",size:"small",icon:n.jsxRuntimeExports.jsx(A.MoreOutlined,{})})})]})},Es=({onChange:t})=>{const[e,s]=x.useState(""),[r,i]=x.useState("");return n.jsxRuntimeExports.jsxs(o.Space.Compact,{children:[n.jsxRuntimeExports.jsx(o.Input,{style:{width:"calc(100% - 80px)"},value:e,onChange:a=>s(a.target.value)}),n.jsxRuntimeExports.jsx(o.Input,{style:{width:"40px"},readOnly:!0,value:"=",tabIndex:-1}),n.jsxRuntimeExports.jsx(o.Input,{style:{width:"calc(100% - 80px)"},value:r,onChange:a=>i(a.target.value)}),n.jsxRuntimeExports.jsx(o.Button,{type:"primary",icon:n.jsxRuntimeExports.jsx(A.PlusOutlined,{}),onClick:()=>{t(e,r)}})]})},bs=({request:t,tableRef:e,...s},r)=>{const[i,a]=x.useState({current:1,pageSize:10}),[c,u]=x.useState(0),{data:p,loading:d,refresh:g}=le.useRequest(async()=>{const f=await t({current:i.current,page_size:i.pageSize});return u(f.total),f.data},{refreshDeps:[i]});return x.useImperativeHandle(r,()=>({reload:()=>{g()}})),n.jsxRuntimeExports.jsx(o.Table,{rowKey:"id",loading:d,dataSource:p??[],pagination:{...i,total:c,onChange:(f,m)=>{a({current:f,pageSize:m})}},...s,ref:e})},ws=({actionRef:t,...e})=>{const[s,r]=x.useState();return x.useEffect(()=>{r(x.forwardRef(bs))},[]),s?n.jsxRuntimeExports.jsx(s,{...e,ref:t}):null},vs=x.lazy(()=>Promise.resolve().then(()=>require("./json-schema-config-form.js")).then(t=>({default:t.JsonSchemaConfigForm}))),ks=x.lazy(()=>Promise.resolve().then(()=>require("./json-schema-config-form.js")).then(t=>({default:t.JsonSchemaConfigFormItem})));function Ss(t){return n.jsxRuntimeExports.jsx(x.Suspense,{fallback:n.jsxRuntimeExports.jsx(ze,{style:{minHeight:"200px",height:"calc(100vh - 800px)"}}),children:n.jsxRuntimeExports.jsx(vs,{...t})})}function Ts(t){return n.jsxRuntimeExports.jsx(x.Suspense,{fallback:n.jsxRuntimeExports.jsx(ze,{style:{minHeight:"200px",height:"calc(100vh - 800px)"}}),children:n.jsxRuntimeExports.jsx(ks,{...t})})}const Cs=({className:t,onSuccess:e,token:s})=>{const{message:r}=o.App.useApp(),{t:i}=U.useTranslation("authorization"),{t:a}=U.useTranslation("common"),[c]=o.Form.useForm(),{run:u,loading:p}=le.useRequest(async d=>J.api.authorization.changePassword(d,s?{headers:{Authorization:`Bearer ${s}`}}:{}),{manual:!0,onSuccess:()=>{r.success(i("user.passwordChanged")),c.resetFields(),e==null||e()},onError:d=>{if(d instanceof Be.ApiError){const g=d.code??"normal";r.error(i(`user.passwordChangeFailed.${g}`,{error:d.message,defaultValue:"Password change failed: {{error}}"}))}else r.error(i("user.passwordChangeFailed.normal",{error:d.message,defaultValue:"Password change failed: {{error}}"}));console.error("Failed to change password:",d)}});return n.jsxRuntimeExports.jsxs(o.Form,{form:c,layout:"vertical",onFinish:u,style:{maxWidth:500,margin:"0 auto"},className:P("profile-password",t),children:[n.jsxRuntimeExports.jsx(o.Form.Item,{name:"old_password",label:i("user.oldPassword"),rules:[{required:!0,message:i("validation.oldPasswordRequired")}],className:P("profile-password-item","profile-password-item-old-password"),children:n.jsxRuntimeExports.jsx(o.Input.Password,{})}),n.jsxRuntimeExports.jsx(o.Form.Item,{name:"new_password",label:i("user.newPassword"),rules:[{required:!0,message:i("validation.newPasswordRequired")},{min:8,message:i("validation.passwordMinLength")}],className:P("profile-password-item","profile-password-item-new-password"),children:n.jsxRuntimeExports.jsx(o.Input.Password,{})}),n.jsxRuntimeExports.jsx(o.Form.Item,{name:"confirm_password",label:i("user.confirmPassword"),className:P("profile-password-item","profile-password-item-confirm-password"),rules:[{required:!0,message:i("validation.confirmPasswordRequired")},({getFieldValue:d})=>({validator(g,f){return!f||d("new_password")===f?Promise.resolve():Promise.reject(new Error(i("validation.passwordMismatch")))}})],children:n.jsxRuntimeExports.jsx(o.Input.Password,{})}),n.jsxRuntimeExports.jsx(o.Form.Item,{className:P("profile-password-item","profile-password-item-submit"),children:n.jsxRuntimeExports.jsx(o.Button,{type:"primary",htmlType:"submit",loading:p,children:a("save")})})]})},Is=({user:t,onSuccess:e})=>{const{message:s}=o.App.useApp(),{t:r}=U.useTranslation("authorization"),{t:i}=U.useTranslation("common"),[a,c]=x.useState(0),[u,p]=x.useState(!1),[d,g]=x.useState(!0),[f,m]=x.useState(""),[b,j]=x.useState("totp"),[T,M]=x.useState(!1),[E,y]=x.useState("password"),[w,N]=x.useState(""),[B,Z]=x.useState(""),[S,I]=x.useState(""),[Y,C]=x.useState(""),[k,L]=x.useState(0);x.useEffect(()=>{if(k<=0)return;const _=setTimeout(()=>L(G=>G-1),1e3);return()=>clearTimeout(_)},[k]);const{run:$,data:V={secret:"",qr_code:"",token:void 0}}=le.useRequest(()=>J.api.authorization.enableMfa({mfa_type:b}),{manual:!0,onSuccess:()=>{c(1)},onBefore:()=>{p(!0)},onFinally:()=>{p(!1)}}),ne=async()=>{if(!f){s.warning(r("mfa.enterVerificationCode"));return}const _={code:f,mfa_type:b};"token"in V&&(_.token=V.token);try{p(!0),await J.api.authorization.verifyAndActivateMfa(_),s.success(r("mfa.enableSuccess")),c(2),e()}catch(G){s.error(r("mfa.verificationFailed")),console.error("Failed to verify MFA:",G)}finally{p(!1)}},z=()=>{M(!1),y("password"),N(""),Z(""),I(""),C(""),L(0)},{runAsync:q,loading:D}=le.useRequest(()=>J.api.authorization.sendDisableMfaCode(),{manual:!0}),oe=async()=>{try{const _=await q();C((_==null?void 0:_.token)??""),I(""),L(60),s.success(r("mfa.codeSent",{defaultValue:"Verification code has been sent to your email"}))}catch(_){s.error(_ instanceof Error?_.message:i("operationFailed")),console.error("Failed to send disable-MFA code:",_)}},re=async()=>{if(E==="email"){if(!Y){s.warning(r("mfa.sendCodeFirst",{defaultValue:"Please send the verification code first"}));return}if(!S){s.warning(r("mfa.enterVerificationCode"));return}}else if(E==="totp"){if(!B){s.warning(r("mfa.enterVerificationCode"));return}}else if(!w){s.warning(r("mfa.enterPassword",{defaultValue:"Enter your password"}));return}const _={password:"",mfa_code:"",email_code:"",email_token:""};E==="email"?(_.email_code=S,_.email_token=Y):E==="totp"?_.mfa_code=B:_.password=w;try{p(!0),await J.api.authorization.disableMfa(_),s.success(r("mfa.disableSuccess")),z(),e()}catch(G){s.error(G instanceof Error?G.message:i("operationFailed")),console.error("Failed to disable MFA:",G),E==="email"&&(C(""),I(""),L(0))}finally{p(!1)}},ae=()=>{if(!t)return null;if(t.mfa_enabled)return n.jsxRuntimeExports.jsx(o.Result,{status:"success",title:r("mfa.enabled"),subTitle:r("mfa.enabledDescription"),extra:n.jsxRuntimeExports.jsx(o.Button,{danger:!0,onClick:()=>M(!0),children:r("mfa.disable")})});const _=()=>{var G;switch(a){case 0:return n.jsxRuntimeExports.jsxs("div",{style:{textAlign:"center",marginTop:20},children:[n.jsxRuntimeExports.jsx(o.Alert,{message:n.jsxRuntimeExports.jsxs("div",{children:[n.jsxRuntimeExports.jsx("p",{children:r("mfa.setupInfo")}),n.jsxRuntimeExports.jsx("p",{children:r(b==="totp"?"mfa.totpDescription":"mfa.emailDescription")})]}),type:"info",showIcon:!0,style:{marginBottom:20}}),n.jsxRuntimeExports.jsx(o.Button,{type:"primary",onClick:$,loading:u,children:r("mfa.startSetup")})]});case 1:return n.jsxRuntimeExports.jsxs("div",{style:{textAlign:"center",marginTop:20},children:[n.jsxRuntimeExports.jsx(o.Alert,{message:r("mfa.scanQrCode"),type:"info",showIcon:!0,style:{marginBottom:20,display:b==="totp"?"block":"none"}}),n.jsxRuntimeExports.jsx("div",{style:{display:b==="totp"?"flex":"none",justifyContent:"center",marginBottom:24},children:n.jsxRuntimeExports.jsx(o.QRCode,{value:V.qr_code??"",size:200})}),n.jsxRuntimeExports.jsx("div",{style:{marginBottom:16,display:b==="email"?"block":"none"},children:n.jsxRuntimeExports.jsxs("p",{children:[r("user.email"),": ",n.jsxRuntimeExports.jsx("strong",{children:t==null?void 0:t.email})]})}),n.jsxRuntimeExports.jsx("div",{style:{marginBottom:16,display:b==="totp"?"block":"none"},children:n.jsxRuntimeExports.jsxs("p",{children:[r("mfa.secretKey"),": ",n.jsxRuntimeExports.jsx("strong",{children:d?"*".repeat(((G=V.secret)==null?void 0:G.length)??0):V.secret}),n.jsxRuntimeExports.jsx(o.Button,{type:"link",onClick:()=>g(!d),icon:d?n.jsxRuntimeExports.jsx(A.EyeOutlined,{}):n.jsxRuntimeExports.jsx(A.EyeInvisibleOutlined,{})})]})}),n.jsxRuntimeExports.jsx("div",{style:{marginBottom:24},children:n.jsxRuntimeExports.jsx(o.Input,{placeholder:r("mfa.enterCode"),style:{width:200},maxLength:6,value:f,onChange:me=>m(me.target.value)})}),n.jsxRuntimeExports.jsxs(o.Space,{children:[n.jsxRuntimeExports.jsx(o.Button,{onClick:()=>c(0),children:i("previous")}),n.jsxRuntimeExports.jsx(o.Button,{type:"primary",onClick:ne,loading:u,children:i("verify")})]})]});case 2:return n.jsxRuntimeExports.jsx(o.Result,{status:"success",title:r("mfa.setupSuccess"),subTitle:r("mfa.setupSuccessDescription"),extra:n.jsxRuntimeExports.jsx(o.Button,{type:"primary",onClick:()=>c(0),children:i("done")})});default:return null}};return n.jsxRuntimeExports.jsxs("div",{children:[n.jsxRuntimeExports.jsxs("div",{style:{display:a===2?"none":"unset"},children:[n.jsxRuntimeExports.jsx(o.Segmented,{defaultValue:"totp",onChange:G=>{j(G),c(0)},value:b,options:[{value:"totp",icon:n.jsxRuntimeExports.jsx(A.ClockCircleFilled,{}),label:r("mfa.totp",{defaultValue:"TOTP"})},{value:"email",icon:n.jsxRuntimeExports.jsx(A.MailOutlined,{}),label:r("mfa.email",{defaultValue:"E-Mail"})}]}),n.jsxRuntimeExports.jsx(o.Divider,{})]}),n.jsxRuntimeExports.jsx(o.Steps,{current:a,items:[{title:r(b==="totp"?"mfa.totpStep1":"mfa.emailStep1"),description:r(b==="totp"?"mfa.totpStep1Description":"mfa.emailStep1Description")},{title:r(b==="totp"?"mfa.totpStep2":"mfa.emailStep2"),description:r(b==="totp"?"mfa.totpStep2Description":"mfa.emailStep2Description")},{title:r(b==="totp"?"mfa.totpStep3":"mfa.emailStep3"),description:r(b==="totp"?"mfa.totpStep3Description":"mfa.emailStep3Description")}],style:{marginBottom:30}}),_()]})};return n.jsxRuntimeExports.jsxs("div",{style:{padding:8},children:[ae(),n.jsxRuntimeExports.jsxs(o.Modal,{title:r("mfa.confirmDisable"),open:T,onOk:re,okText:r("mfa.disable"),okButtonProps:{danger:!0,loading:u},onCancel:z,destroyOnHidden:!0,getContainer:".site-layout",children:[n.jsxRuntimeExports.jsx(o.Alert,{message:r("mfa.disableWarning"),type:"warning",showIcon:!0,style:{marginBottom:16}}),n.jsxRuntimeExports.jsx("p",{children:r("mfa.disableVerifyDescription",{defaultValue:"For security reasons, please verify your identity with your password or a verification code."})}),n.jsxRuntimeExports.jsx(o.Segmented,{block:!0,value:E,onChange:_=>y(_),options:[{value:"password",label:r("mfa.methodPassword",{defaultValue:"Password"})},...(t==null?void 0:t.mfa_type)==="totp"?[{value:"totp",label:r("mfa.totp",{defaultValue:"TOTP"})}]:[],{value:"email",label:r("mfa.methodEmailCode",{defaultValue:"Email code"})}],style:{marginBottom:16}}),E==="password"&&n.jsxRuntimeExports.jsx(o.Input.Password,{placeholder:r("mfa.enterPassword",{defaultValue:"Enter your password"}),autoComplete:"current-password",value:w,onChange:_=>N(_.target.value),onPressEnter:re}),E==="totp"&&n.jsxRuntimeExports.jsx(o.Input,{placeholder:r("mfa.enterTotpCode",{defaultValue:"Enter the 6-digit code from your authenticator app"}),maxLength:6,value:B,onChange:_=>Z(_.target.value),onPressEnter:re}),E==="email"&&n.jsxRuntimeExports.jsxs(o.Space.Compact,{style:{width:"100%"},children:[n.jsxRuntimeExports.jsx(o.Input,{placeholder:r("mfa.enterEmailCode",{defaultValue:"Enter the 6-digit code sent to your email"}),maxLength:6,value:S,onChange:_=>I(_.target.value),onPressEnter:re}),n.jsxRuntimeExports.jsx(o.Button,{onClick:oe,loading:D,disabled:k>0,children:k>0?r("mfa.resendIn",{defaultValue:"Resend ({{seconds}}s)",seconds:k}):r("mfa.sendCode",{defaultValue:"Send code"})})]})]})]})},Ls=({open:t,user:e,onClose:s,onSuccess:r})=>{const{message:i}=o.App.useApp(),{t:a}=U.useTranslation("authorization"),{t:c}=U.useTranslation("common"),[u]=o.Form.useForm(),[p,d]=x.useState("edit"),[g,f]=x.useState(""),[m,b]=x.useState(!1),j=(e==null?void 0:e.email_change_requires_verification)===!0;x.useEffect(()=>{t||(d("edit"),f(""),u.resetFields())},[t,u]);const T=w=>{i.error(w instanceof Error?w.message:c("operationFailed"))},M=async()=>{const w=u.getFieldValue("email");b(!0);try{const N=await J.api.authorization.sendCurrentUserEmailCode({email:w});f(N.token),d("code"),i.success(a("profile.codeSent"))}catch(N){T(N)}finally{b(!1)}},E=async()=>{const w=await u.validateFields();b(!0);try{await J.api.authorization.confirmCurrentUserEmailChange({email:w.email,token:j?g:"",code:j&&w.code||""}),i.success(a("profile.emailChanged")),r(),s()}catch(N){if((N instanceof Be.ApiError||N instanceof Error?N.message:"")==="invalid verification code"){f(""),d("edit"),u.setFieldsValue({code:void 0}),T(N);return}T(N)}finally{b(!1)}},y=()=>{u.setFieldsValue({code:void 0}),d("edit")};return n.jsxRuntimeExports.jsx(o.Modal,{open:t,title:a("profile.changeEmailTitle"),onCancel:s,footer:null,destroyOnClose:!0,children:n.jsxRuntimeExports.jsxs(o.Form,{form:u,layout:"vertical",children:[n.jsxRuntimeExports.jsx(o.Form.Item,{name:"email",label:a("profile.newEmail"),rules:[{required:!0,message:a("user.emailRequired")},{type:"email",message:a("user.emailInvalid")}],children:n.jsxRuntimeExports.jsx(o.Input,{disabled:j&&p==="code"})}),j&&p==="code"&&n.jsxRuntimeExports.jsx(o.Form.Item,{name:"code",label:a("profile.verificationCode"),rules:[{required:!0,message:a("profile.verificationCode")}],children:n.jsxRuntimeExports.jsx(o.Input,{})}),j&&p==="edit"?n.jsxRuntimeExports.jsx(o.Button,{type:"primary",loading:m,onClick:()=>u.validateFields(["email"]).then(M),children:a("profile.sendCode")}):n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[j&&n.jsxRuntimeExports.jsx(o.Button,{style:{marginRight:8},onClick:y,children:a("profile.back")}),n.jsxRuntimeExports.jsx(o.Button,{type:"primary",loading:m,onClick:E,children:a("profile.confirmChange")})]})]})})},Ns=({user:t,onSuccess:e})=>{const{message:s}=o.App.useApp(),{t:r}=U.useTranslation("authorization"),{t:i}=U.useTranslation("common"),[a]=o.Form.useForm(),[c,u]=x.useState(!1),[p,d]=x.useState(!1);x.useEffect(()=>{t&&a.setFieldsValue({username:t.username,email:t.email,full_name:t.full_name,phone:t.phone||"",avatar:t.avatar})},[t,a]);const g=async f=>{try{u(!0),await J.api.authorization.updateCurrentUser(f),s.success(i("updateSuccess")),e()}catch(m){s.error(i("updateFailed")),console.error("Failed to update user information:",m)}finally{u(!1)}};return n.jsxRuntimeExports.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center"},children:[n.jsxRuntimeExports.jsxs("div",{style:{marginBottom:24,textAlign:"center"},children:[n.jsxRuntimeExports.jsx("h2",{children:(t==null?void 0:t.full_name)||(t==null?void 0:t.username)}),(t==null?void 0:t.roles)&&t.roles.length>0&&n.jsxRuntimeExports.jsxs("div",{children:[r("user.roles"),": ",t.roles.map(f=>f.name).join(", ")]})]}),n.jsxRuntimeExports.jsxs(o.Form,{form:a,layout:"vertical",onFinish:g,style:{width:"100%",maxWidth:500},children:[n.jsxRuntimeExports.jsx(o.Form.Item,{style:{marginBottom:24,textAlign:"center",justifyItems:"center"},name:"avatar",children:n.jsxRuntimeExports.jsx(nn,{})}),n.jsxRuntimeExports.jsx(o.Form.Item,{name:"username",label:r("user.username"),children:n.jsxRuntimeExports.jsx(o.Input,{disabled:!0})}),n.jsxRuntimeExports.jsx(o.Form.Item,{label:r("user.email"),children:n.jsxRuntimeExports.jsxs("div",{style:{display:"flex",gap:8},children:[n.jsxRuntimeExports.jsx(o.Form.Item,{name:"email",noStyle:!0,rules:[{required:!0,message:r("validation.emailRequired")},{type:"email",message:r("validation.emailInvalid")}],children:n.jsxRuntimeExports.jsx(o.Input,{disabled:!0,style:{flex:1}})}),(t==null?void 0:t.source)!=="ldap"&&n.jsxRuntimeExports.jsx(o.Button,{onClick:()=>d(!0),children:r("profile.changeEmail")})]})}),n.jsxRuntimeExports.jsx(o.Form.Item,{name:"full_name",label:r("user.fullName"),rules:[{required:!0,message:r("validation.fullNameRequired")}],children:n.jsxRuntimeExports.jsx(o.Input,{})}),n.jsxRuntimeExports.jsx(o.Form.Item,{name:"phone",label:r("user.phone"),children:n.jsxRuntimeExports.jsx(o.Input,{})}),n.jsxRuntimeExports.jsx(o.Form.Item,{children:n.jsxRuntimeExports.jsx(o.Button,{type:"primary",htmlType:"submit",loading:c,children:i("save")})})]}),n.jsxRuntimeExports.jsx(Ls,{open:p,user:t,onClose:()=>d(!1),onSuccess:e})]})},{Text:De}=o.Typography,Ms=()=>{const{message:t}=o.App.useApp(),{t:e}=U.useTranslation("authorization"),{t:s}=U.useTranslation("common"),[r,i]=x.useState(null),[a,c]=x.useState(!1),[u,p]=x.useState(!1),[d,g]=x.useState(!1),{data:f=[],loading:m,run:b}=le.useRequest(()=>J.api.authorization.getUserSessions({}),{onError:E=>{t.error(e("session.getSessionsFailed",{error:E,defaultValue:"Failed to get session list: {{error}}"}))}}),{run:j}=le.useRequest(E=>J.api.authorization.terminateSession({id:E}),{onSuccess:()=>{t.success(e("session.terminateSuccess",{defaultValue:"Session terminated successfully"})),b()},onError:E=>{t.error(e("session.terminateFailed",{error:E,defaultValue:"Failed to terminate session: {{error}}"}))},onFinally:()=>{i(null)},onBefore:([E])=>{i(E)},manual:!0}),{run:T}=le.useRequest(()=>J.api.authorization.terminateOtherSessions({include_mcp:d}),{onSuccess:()=>{t.success(e("session.terminateAllSuccess",{defaultValue:"All other sessions terminated successfully"})),b()},onError:E=>{t.error(e("session.terminateAllFailed",{error:E,defaultValue:"Failed to terminate all other sessions: {{error}}"}))},onFinally:()=>{c(!1),p(!1),g(!1)},onBefore:()=>{c(!0)},manual:!0}),M=[{title:e("session.type",{defaultValue:"Type"}),dataIndex:"type",key:"type",render:E=>E==="mcp"?n.jsxRuntimeExports.jsx(o.Tag,{color:"purple",children:e("session.typeMCP",{defaultValue:"MCP"})}):n.jsxRuntimeExports.jsx(o.Tag,{children:e("session.typeConsole",{defaultValue:"Console"})})},{title:e("session.device"),dataIndex:"user_agent",key:"device",render:(E,y)=>n.jsxRuntimeExports.jsxs(o.Space,{direction:"vertical",size:0,children:[n.jsxRuntimeExports.jsxs(o.Space,{children:[y.type==="mcp"?n.jsxRuntimeExports.jsx(A.ApiOutlined,{}):n.jsxRuntimeExports.jsx(A.LaptopOutlined,{}),n.jsxRuntimeExports.jsx(De,{strong:!0,children:y.client_name||E})]}),y.type==="mcp"?n.jsxRuntimeExports.jsx(De,{type:"secondary",children:y.organization_name||y.organization_id}):n.jsxRuntimeExports.jsxs(o.Space,{children:[n.jsxRuntimeExports.jsx(A.EnvironmentOutlined,{}),n.jsxRuntimeExports.jsx(De,{type:"secondary",children:y.location})]})]})},{title:e("session.ipAddress"),dataIndex:"ip_address",key:"ip_address",render:E=>E?n.jsxRuntimeExports.jsxs(o.Space,{children:[n.jsxRuntimeExports.jsx(A.GlobalOutlined,{}),n.jsxRuntimeExports.jsx("span",{children:E})]}):n.jsxRuntimeExports.jsx(De,{type:"secondary",children:"-"})},{title:e("session.lastActive"),dataIndex:"last_active_at",key:"last_active",render:E=>n.jsxRuntimeExports.jsxs(o.Space,{children:[n.jsxRuntimeExports.jsx(A.ClockCircleOutlined,{}),n.jsxRuntimeExports.jsx("span",{children:X.formatDate(E)})]})},{title:e("session.status"),key:"status",render:E=>E.is_current?n.jsxRuntimeExports.jsx(o.Tag,{color:"green",children:e("session.current")}):n.jsxRuntimeExports.jsx(o.Tag,{color:"blue",children:e("session.active")})},{title:s("actions"),key:"action",render:E=>E.is_current?n.jsxRuntimeExports.jsx(De,{type:"secondary",children:e("session.currentSession")}):n.jsxRuntimeExports.jsx(o.Popconfirm,{title:e("session.confirmTerminate"),onConfirm:()=>j(E.id),okText:s("confirm"),cancelText:s("cancel"),children:n.jsxRuntimeExports.jsx(o.Button,{type:"link",danger:!0,loading:r===E.id,children:e("session.terminate")})})}];return n.jsxRuntimeExports.jsxs(o.Space,{direction:"vertical",style:{padding:8,width:"100%"},children:[n.jsxRuntimeExports.jsxs(o.Space,{direction:"horizontal",style:{float:"right"},children:[f.length>1&&n.jsxRuntimeExports.jsx(o.Button,{danger:!0,loading:a,onClick:()=>{g(!1),p(!0)},children:e("session.terminateOthers")}),n.jsxRuntimeExports.jsx(o.Button,{onClick:()=>b(),loading:m,children:s("refresh")})]}),!m&&f.length===0?n.jsxRuntimeExports.jsx(o.Empty,{description:e("session.noSessions")}):n.jsxRuntimeExports.jsx(o.Table,{columns:M,dataSource:f,rowKey:"id",loading:m,pagination:!1}),n.jsxRuntimeExports.jsx(o.Modal,{title:e("session.terminateOthers"),open:u,onCancel:()=>{p(!1),g(!1)},onOk:()=>T(),confirmLoading:a,okText:s("confirm"),cancelText:s("cancel"),okButtonProps:{danger:!0},children:n.jsxRuntimeExports.jsxs(o.Space,{direction:"vertical",children:[n.jsxRuntimeExports.jsx("span",{children:e("session.confirmTerminateAll")}),n.jsxRuntimeExports.jsx(o.Checkbox,{checked:d,onChange:E=>g(E.target.checked),children:e("session.includeMCP",{defaultValue:"Also terminate MCP sessions"})})]})})]})};function bn(t){const{parsed:e,isJSON:s}=X.tryParseJSON(t);return s&&typeof e=="object"&&e!==null?{text:t,value:e}:{text:t}}function Fs(t){if(typeof t=="string")return{text:t};const e=JSON.stringify(t,null,2);return typeof t=="object"&&t!==null?{text:e,value:t}:{text:e}}const wn=({children:t,fallback:e})=>{const[s,r]=x.useState(!1);return x.useEffect(()=>{let i=0;const a=window.requestAnimationFrame(()=>{i=window.requestAnimationFrame(()=>r(!0))});return()=>{window.cancelAnimationFrame(a),window.cancelAnimationFrame(i)}},[]),s?n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:t}):n.jsxRuntimeExports.jsx(n.jsxRuntimeExports.Fragment,{children:e??n.jsxRuntimeExports.jsx("div",{style:{textAlign:"center",padding:"16px 0"},children:n.jsxRuntimeExports.jsx(o.Spin,{size:"small"})})})},vn=({payload:t,maxHeight:e})=>{const[s,r]=x.useState("raw"),i=n.jsxRuntimeExports.jsx("pre",{style:{background:"var(--ant-color-bg-container)",border:"1px solid var(--ant-color-border)",borderRadius:6,padding:12,maxHeight:e,overflow:"auto",fontSize:12,lineHeight:1.5,whiteSpace:"pre-wrap",wordBreak:"break-all",margin:0},children:t.text});return t.value?n.jsxRuntimeExports.jsxs("div",{style:{position:"relative"},children:[n.jsxRuntimeExports.jsx("div",{className:"json-block-mode-toggle",style:{position:"absolute",top:6,right:6,zIndex:2},children:n.jsxRuntimeExports.jsx(o.Segmented,{size:"small",value:s,onChange:a=>r(a),options:[{value:"raw",icon:n.jsxRuntimeExports.jsx(A.AlignLeftOutlined,{}),title:"Raw"},{value:"json",icon:n.jsxRuntimeExports.jsx(A.CodeOutlined,{}),title:"JSON"}]})}),s==="json"?n.jsxRuntimeExports.jsx(wn,{children:n.jsxRuntimeExports.jsx(ur,{style:{background:"var(--ant-color-bg-container)",border:"1px solid var(--ant-color-border)",borderRadius:6,padding:12,maxHeight:e,overflow:"auto",whiteSpace:"pre-wrap",wordBreak:"break-all",margin:0},value:t.value})}):i]}):i},As=({open:t,details:e,onClose:s})=>{const{t:r}=U.useTranslation("authorization"),i=x.useMemo(()=>bn(X.formatAuditDetailsJson(e)),[e]);return n.jsxRuntimeExports.jsx(o.Drawer,{title:r("auditLog.details"),open:t,onClose:s,width:800,destroyOnHidden:!0,getContainer:".site-layout",styles:{body:{paddingRight:0},wrapper:{maxWidth:"100%"}},children:n.jsxRuntimeExports.jsx("div",{style:{paddingRight:24},children:n.jsxRuntimeExports.jsx(vn,{payload:i,maxHeight:"calc(100vh - 160px)"})})})},{RangePicker:Ps}=o.DatePicker,{Option:Ut}=o.Select,Ds=t=>t||"N/A",Bs=(t,e)=>t==="success"?n.jsxRuntimeExports.jsx(o.Tag,{color:"success",children:e("statuses.success")}):n.jsxRuntimeExports.jsx(o.Tag,{color:"error",children:e("statuses.failed")}),zs=({userId:t,request:e=r=>t?J.api.authorization.getUserLogs({id:t,...r}):J.api.authorization.getCurrentUserLogs(r),columnsFilter:s=r=>r})=>{const{message:r}=o.App.useApp(),{t:i,i18n:a}=U.useTranslation("authorization"),{t:c}=U.useTranslation("common"),[u,p]=x.useState([]),d=x.useMemo(()=>X.buildAuditActionOptions(u,i),[u,i]),[g,f]=x.useState(null),[m,b]=x.useState({current:1,pageSize:10,total:0}),[j,T]=x.useState({}),[M]=o.Form.useForm(),{loading:E,run:y,data:{data:w}={}}=le.useRequest(async(C=j,k=1,L=10)=>e({...C,current:k??1,page_size:L??10}),{onError(C){r.error(i("auditLog.fetchFailed",{error:C}))},onSuccess({total:C}){b(k=>({...k,total:C}))}});x.useEffect(()=>{y(j,1,m.pageSize)},[]),x.useEffect(()=>{J.api.authorization.listPermissions().then(C=>{p(C??[])}).catch(()=>{p([])})},[]);const N=C=>{b({...m,current:C.current||1,pageSize:C.pageSize||10}),y(j,C.current,C.pageSize)},B=C=>{var L,$,V,ne;const k={search:C.search,action:X.resolveAuditActionFilter(C.action,d),status:C.status,start_time:($=(L=C.dateRange)==null?void 0:L[0])==null?void 0:$.toISOString(),end_time:(ne=(V=C.dateRange)==null?void 0:V[1])==null?void 0:ne.toISOString()};T(k),b(z=>({...z,current:1})),y(k,1,m.pageSize)},Z=()=>{M.resetFields(),T({}),b({...m,current:1}),y({},1,m.pageSize)},S=[{title:i("auditLog.timestamp"),dataIndex:"timestamp",key:"timestamp",width:X.AUDIT_TABLE_COLUMNS.timestamp.width,render:C=>X.formatDate(C)},{title:i("auditLog.action"),dataIndex:"action",key:"action",onCell:()=>({style:{minWidth:X.AUDIT_TABLE_COLUMNS.operation.minWidth}}),render:(C,k)=>X.formatAuditOperation(k,i,a.language)},{title:i("auditLog.user_agent"),dataIndex:"user_agent",key:"user_agent",width:X.AUDIT_TABLE_COLUMNS.userAgent.width,ellipsis:X.AUDIT_TABLE_COLUMNS.userAgent.ellipsis,render:C=>n.jsxRuntimeExports.jsx(o.Typography.Text,{ellipsis:{tooltip:C||"N/A"},children:C||"N/A"})},{title:i("auditLog.ip"),dataIndex:"ip",key:"ip",width:X.AUDIT_TABLE_COLUMNS.ip.width,ellipsis:X.AUDIT_TABLE_COLUMNS.ip.ellipsis,render:C=>Ds(C)},{title:i("auditLog.status"),dataIndex:"status",key:"status",width:X.AUDIT_TABLE_COLUMNS.status.width,render:C=>Bs(C,i)},{title:i("auditLog.details"),dataIndex:"details",key:"details",width:X.AUDIT_TABLE_COLUMNS.details.width,render:(C,k)=>n.jsxRuntimeExports.jsx(o.Button,{type:"link",icon:n.jsxRuntimeExports.jsx(A.EyeOutlined,{}),onClick:()=>f(k)})}],I=s(S).map(C=>C.key!=="username"?C:{...C,width:C.width??X.AUDIT_TABLE_COLUMNS.username.width,ellipsis:C.ellipsis??X.AUDIT_TABLE_COLUMNS.username.ellipsis,render:C.render??(k=>n.jsxRuntimeExports.jsx(o.Typography.Text,{ellipsis:{tooltip:k},children:k}))}),Y=I.some(C=>C.key==="username");return n.jsxRuntimeExports.jsxs("div",{children:[n.jsxRuntimeExports.jsx(o.Card,{style:{marginBottom:16},children:n.jsxRuntimeExports.jsx(o.Form,{form:M,layout:"horizontal",onFinish:B,initialValues:j,children:n.jsxRuntimeExports.jsxs(o.Row,{gutter:[16,16],children:[n.jsxRuntimeExports.jsx(o.Col,{xxl:6,xl:6,lg:8,sm:12,xs:24,children:n.jsxRuntimeExports.jsx(o.Form.Item,{name:"search",noStyle:!0,children:n.jsxRuntimeExports.jsx(o.Input,{placeholder:i("auditLog.searchPlaceholder")})})}),n.jsxRuntimeExports.jsx(o.Col,{xxl:4,xl:6,lg:8,sm:12,xs:24,children:n.jsxRuntimeExports.jsx(o.Form.Item,{name:"action",noStyle:!0,children:n.jsxRuntimeExports.jsx(o.AutoComplete,{allowClear:!0,options:d,placeholder:i("auditLog.selectAction"),style:{width:"100%"},filterOption:(C,k)=>{const L=C.trim().toLowerCase();if(!L)return!0;const $=String((k==null?void 0:k.value)??"").toLowerCase(),V=String((k==null?void 0:k.label)??"").toLowerCase();return $.includes(L)||V.includes(L)}})})}),n.jsxRuntimeExports.jsx(o.Col,{xxl:3,xl:6,lg:8,sm:12,xs:24,children:n.jsxRuntimeExports.jsx(o.Form.Item,{name:"status",noStyle:!0,children:n.jsxRuntimeExports.jsxs(o.Select,{allowClear:!0,placeholder:i("auditLog.selectStatus"),style:{width:"100%"},children:[n.jsxRuntimeExports.jsx(Ut,{value:"success",children:i("statuses.success")}),n.jsxRuntimeExports.jsx(Ut,{value:"failed",children:i("statuses.failed")})]})})}),n.jsxRuntimeExports.jsx(o.Col,{xxl:6,xl:6,lg:10,md:12,sm:12,xs:24,children:n.jsxRuntimeExports.jsx(o.Form.Item,{name:"dateRange",noStyle:!0,children:n.jsxRuntimeExports.jsx(Ps,{style:{width:"100%"}})})}),n.jsxRuntimeExports.jsx(o.Col,{xxl:5,xl:24,lg:14,md:24,sm:24,xs:24,style:{textAlign:"right"},children:n.jsxRuntimeExports.jsxs(o.Space,{children:[n.jsxRuntimeExports.jsx(o.Button,{onClick:Z,children:c("reset")}),n.jsxRuntimeExports.jsx(o.Button,{type:"primary",htmlType:"submit",icon:n.jsxRuntimeExports.jsx(A.SearchOutlined,{}),children:c("search")})]})})]})})}),n.jsxRuntimeExports.jsx(o.Card,{children:n.jsxRuntimeExports.jsx(o.Table,{rowKey:"id",columns:I,dataSource:w,tableLayout:"fixed",pagination:{...m,showSizeChanger:!0,showTotal:C=>c("totalItems",{total:C})},loading:E,onChange:N,scroll:{x:X.auditTableScrollX(Y)}})}),n.jsxRuntimeExports.jsx(As,{open:!!g,details:g==null?void 0:g.details,onClose:()=>f(null)})]})},{Text:$s}=o.Typography,Vs=({kind:t,subjectId:e,readOnly:s})=>{const{message:r}=o.App.useApp(),{t:i}=U.useTranslation("authorization"),{t:a}=U.useTranslation("common"),[c]=o.Form.useForm(),u=t==="user"?J.api.authorization.getUserRateLimit:J.api.authorization.getServiceAccountRateLimit,p=t==="user"?J.api.authorization.updateUserRateLimit:J.api.authorization.updateServiceAccountRateLimit,{data:d,loading:g,refresh:f}=le.useRequest(()=>u({id:e}),{ready:!!e,refreshDeps:[e,t],onSuccess:y=>{c.setFieldsValue({rate:y.rate,period:y.period||"1m",burst:y.burst,quota:y.quota,enabled:y.enabled!==!1})}}),{run:m,loading:b}=le.useRequest(async y=>p({id:e},{...y,clear:!1,inherited:!1,enabled:y.enabled!==!1}),{manual:!0,onSuccess:()=>{r.success(i("rateLimit.saveSuccess",{defaultValue:"Rate limit override saved"})),f()},onError:y=>{r.error(y.message||i("rateLimit.saveFailed",{defaultValue:"Failed to save override"}))}}),{run:j,loading:T}=le.useRequest(async()=>p({id:e},{clear:!0,rate:0,burst:0,quota:0,period:"",quota_period:"",enabled:!1,inherited:!0}),{manual:!0,onSuccess:()=>{r.success(i("rateLimit.resetSuccess",{defaultValue:"Override cleared; type default restored"})),f()},onError:y=>{r.error(y.message)}}),{run:M,loading:E}=le.useRequest(async()=>t==="user"?J.api.authorization.resetUserRateLimit({id:e}):J.api.authorization.resetServiceAccountRateLimit({id:e}),{manual:!0,onSuccess:()=>{r.success(i("rateLimit.resetCountersSuccess",{defaultValue:"Counters reset"}))},onError:y=>{r.error(y.message)}});return n.jsxRuntimeExports.jsxs(o.Form,{form:c,layout:"vertical",onFinish:m,disabled:s||g,style:{maxWidth:480,marginTop:16},children:[(d==null?void 0:d.inherited)&&n.jsxRuntimeExports.jsx(o.Alert,{type:"info",showIcon:!0,style:{marginBottom:16},message:i("rateLimit.inherited",{defaultValue:"Using the type default. Save to create a subject-specific override."})}),n.jsxRuntimeExports.jsx(o.Form.Item,{name:"rate",label:i("rateLimit.rate",{defaultValue:"Rate"}),rules:[{required:!0}],children:n.jsxRuntimeExports.jsx(o.InputNumber,{min:1,style:{width:"100%"}})}),n.jsxRuntimeExports.jsx(o.Form.Item,{name:"period",label:i("rateLimit.period",{defaultValue:"Period"}),extra:i("rateLimit.periodHint",{defaultValue:"Examples: 1s, 1m, 1h"}),children:n.jsxRuntimeExports.jsx(o.Input,{placeholder:"1m"})}),n.jsxRuntimeExports.jsx(o.Form.Item,{name:"burst",label:i("rateLimit.burst",{defaultValue:"Burst"}),children:n.jsxRuntimeExports.jsx(o.InputNumber,{min:1,style:{width:"100%"}})}),n.jsxRuntimeExports.jsx(o.Form.Item,{name:"quota",label:i("rateLimit.quota",{defaultValue:"Daily quota (0 = none)"}),children:n.jsxRuntimeExports.jsx(o.InputNumber,{min:0,style:{width:"100%"}})}),n.jsxRuntimeExports.jsx(o.Form.Item,{name:"enabled",label:i("rateLimit.enabled",{defaultValue:"Enabled"}),valuePropName:"checked",extra:i("rateLimit.enabledHint",{defaultValue:"Off: this override is ignored and the type default applies. Use Reset to default to delete the override."}),children:n.jsxRuntimeExports.jsx(o.Switch,{})}),!s&&n.jsxRuntimeExports.jsxs(o.Space,{children:[n.jsxRuntimeExports.jsx(o.Button,{type:"primary",htmlType:"submit",loading:b,children:a("save",{defaultValue:"Save"})}),n.jsxRuntimeExports.jsx(o.Popconfirm,{title:i("rateLimit.resetCountersConfirm",{defaultValue:"Reset rate-limit and quota counters for this subject? They will be able to send requests immediately."}),onConfirm:()=>M(),children:n.jsxRuntimeExports.jsx(o.Button,{htmlType:"button",icon:n.jsxRuntimeExports.jsx(A.UndoOutlined,{}),loading:E,children:i("rateLimit.resetCounters",{defaultValue:"Reset counters"})})}),!(d!=null&&d.inherited)&&n.jsxRuntimeExports.jsx(o.Button,{onClick:()=>j(),loading:T,children:i("rateLimit.resetToDefault",{defaultValue:"Reset to default"})})]}),(d==null?void 0:d.inherited)&&n.jsxRuntimeExports.jsx($s,{type:"secondary",children:i("rateLimit.sourceHint",{defaultValue:"Values shown are inherited."})})]})};function _s({value:t,onChange:e,disabled:s,hasSavedSecret:r=!1,placeholder:i}){const{t:a}=U.useTranslation("common"),[c,u]=x.useState(!r||t!==void 0);return r&&!c?n.jsxRuntimeExports.jsxs(o.Space.Compact,{style:{width:"100%"},children:[n.jsxRuntimeExports.jsx(o.Input.Password,{disabled:!0,value:"********",style:{flex:1}}),n.jsxRuntimeExports.jsx(o.Button,{disabled:s,onClick:()=>{u(!0),e==null||e("")},children:a("changeSecret",{defaultValue:"Change"})})]}):n.jsxRuntimeExports.jsxs(o.Space,{direction:"vertical",style:{width:"100%"},size:4,children:[n.jsxRuntimeExports.jsx(o.Input.Password,{disabled:s,value:t??"",placeholder:i,autoComplete:"new-password",onChange:p=>e==null?void 0:e(p.target.value)}),r&&n.jsxRuntimeExports.jsx(o.Typography.Link,{onClick:()=>{u(!1),e==null||e(void 0)},children:a("keepSavedSecret",{defaultValue:"Keep saved secret"})})]})}const{Text:qt}=o.Typography,Os={debug:"default",info:"processing",warn:"warning",error:"error"},Us=({taskId:t,poll:e})=>{const{t:s}=U.useTranslation("task"),{data:r=[],loading:i}=le.useRequest(()=>t?J.api.tasks.getTaskLogs({id:t}):Promise.reject(new Error("No task id")),{refreshDeps:[t],ready:!!t,pollingInterval:e?2e3:0});return n.jsxRuntimeExports.jsx(o.Card,{title:s("logsTitle",{defaultValue:"Task logs"}),size:"small",style:{marginTop:16},children:i&&!r.length?n.jsxRuntimeExports.jsx("div",{style:{textAlign:"center",padding:24},children:n.jsxRuntimeExports.jsx(o.Spin,{})}):r.length?n.jsxRuntimeExports.jsx("pre",{style:{margin:0,padding:12,maxHeight:320,overflow:"auto",fontSize:12,background:"var(--ant-colorFillTertiary)",borderRadius:6,whiteSpace:"pre-wrap",wordBreak:"break-all"},children:r.map(a=>n.jsxRuntimeExports.jsxs("div",{style:{marginBottom:4},children:[n.jsxRuntimeExports.jsx(qt,{type:"secondary",style:{fontSize:11},children:a.created_at?X.formatDate(a.created_at):""}),a.level&&n.jsxRuntimeExports.jsxs(qt,{type:Os[a.level],style:{marginLeft:8,fontSize:11},children:["[",a.level,"]"]}),n.jsxRuntimeExports.jsx("div",{style:{display:"inline",marginLeft:8},children:a.message})]},a.id))}):n.jsxRuntimeExports.jsx(o.Empty,{description:s("noLogs",{defaultValue:"No logs yet."})})})},qs=ee.createStyles(({token:t,css:e})=>({wrap:e`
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
  `}));function Ws(t){const e=t.trim();if(!e)return"";try{return JSON.stringify(JSON.parse(e),null,2)}catch{return e}}function Hs(t){const e=t.description;if(typeof e=="string"&&e.trim())return e.trim();try{const s=JSON.parse(t.arguments||"{}");return typeof s.description=="string"?s.description.trim():""}catch{return""}}function kn(t,e){return t?t.id==="approve"?e("chat.hitlExecute",{defaultValue:t.label||"Execute"}):t.id==="reject"?e("chat.hitlDontExecute",{defaultValue:t.label||"Don't execute"}):t.label:""}function Ks(t,e,s){var i;const r=(i=t.options)==null?void 0:i.find(a=>a.id===e);return kn(r,s)||e||"…"}const Js=({card:t,submitting:e=!1,onSelect:s})=>{var M,E;const{t:r}=U.useTranslation("ai"),{styles:i}=qs(),a=Ws(t.arguments||""),[c,u]=x.useState(t.selected_option_id||"");x.useEffect(()=>{u(t.selected_option_id||"")},[t.selected_option_id,t.tool_call_id]);const p=c||t.selected_option_id||"",d=((M=t.title)==null?void 0:M.trim())||t.tool_name,g=!!((E=t.title)!=null&&E.trim()&&t.tool_name&&t.title.trim()!==t.tool_name&&t.tool_name!=="ui_choose"),f=t.kind==="choice"||t.tool_name==="ui_choose",m=Hs(t),b=!f&&!!a,j=t.status==="abandoned"||t.status==="decided";let T;return t.status==="abandoned"?T=n.jsxRuntimeExports.jsx(o.Typography.Text,{type:"secondary",children:r("chat.hitlAbandoned",{defaultValue:"You continued without choosing."})}):j&&p?T=n.jsxRuntimeExports.jsx(o.Typography.Text,{children:r("chat.hitlChose",{defaultValue:"You chose {{label}}.",label:Ks(t,p,r)})}):j?T=n.jsxRuntimeExports.jsx(o.Typography.Text,{children:r("chat.hitlChose",{defaultValue:"You chose {{label}}.",label:"…"})}):T=n.jsxRuntimeExports.jsx("div",{className:i.actions,children:(t.options??[]).map(y=>{const w=p===y.id;return n.jsxRuntimeExports.jsx(o.Button,{className:i.action,type:w?"primary":"default",loading:e&&w,disabled:e,onClick:()=>{u(y.id),s==null||s(y.id)},children:n.jsxRuntimeExports.jsxs(o.Flex,{vertical:!0,align:"flex-start",children:[n.jsxRuntimeExports.jsx("span",{children:kn(y,r)}),y.description?n.jsxRuntimeExports.jsx("span",{style:{fontSize:12,fontWeight:400,opacity:.85},children:y.description}):null]})},y.id)})}),n.jsxRuntimeExports.jsxs("div",{className:i.wrap,children:[n.jsxRuntimeExports.jsxs("div",{className:i.header,children:[n.jsxRuntimeExports.jsx("span",{className:i.title,children:d}),g?n.jsxRuntimeExports.jsx(o.Typography.Text,{className:i.toolName,type:"secondary",code:!0,children:t.tool_name}):null]}),n.jsxRuntimeExports.jsxs(o.Flex,{vertical:!0,gap:8,children:[m?n.jsxRuntimeExports.jsx("div",{className:i.description,children:m}):null,b?n.jsxRuntimeExports.jsx(o.Collapse,{className:i.arguments,ghost:!0,size:"small",items:[{key:"arguments",label:r("chat.hitlArguments",{defaultValue:"Arguments"}),children:n.jsxRuntimeExports.jsx("pre",{className:i.argsPre,children:a})}]}):null,T]})]})};function Gs(t){try{return JSON.stringify(JSON.parse(t),null,2)}catch{return t}}const nt=ee.createStyles(({token:t,css:e})=>({root:e`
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
  `}));function Ys({open:t}){const{styles:e,cx:s}=nt();return n.jsxRuntimeExports.jsx("svg",{className:s(e.chevron,t&&e.chevronOpen),width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",children:n.jsxRuntimeExports.jsx("path",{d:"M6 4.5 10 8 6 11.5",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})})}function Xs(){return n.jsxRuntimeExports.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",children:[n.jsxRuntimeExports.jsx("rect",{x:"6",y:"6",width:"7",height:"7",rx:"1.4",fill:"none",stroke:"currentColor",strokeWidth:"1.5"}),n.jsxRuntimeExports.jsx("path",{d:"M10 6V4.2A1.2 1.2 0 0 0 8.8 3H4.2A1.2 1.2 0 0 0 3 4.2v4.6A1.2 1.2 0 0 0 4.2 10H6",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}function Qs(){return n.jsxRuntimeExports.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",children:n.jsxRuntimeExports.jsx("path",{d:"M3.5 8.2 6.4 11 12.5 5",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})})}function Wt({call:t}){var p;const{styles:e,cx:s}=nt(),{t:r}=U.useTranslation("ai"),i=t.status==="running"||t.status==="pending",a=t.status==="failed",c=a?r("chat.toolFailed",{defaultValue:"Failed"}):i?r("chat.toolRunning",{defaultValue:"Running"}):r("chat.toolDone",{defaultValue:"Done"}),u=(p=t.title)==null?void 0:p.trim();return n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsx("code",{className:e.name,children:t.name}),u?n.jsxRuntimeExports.jsx("span",{className:e.title,title:u,children:u}):null,n.jsxRuntimeExports.jsx("span",{className:s(e.status,i&&e.statusRunning,a&&e.statusFailed),children:c})]})}function Zs({call:t}){const{styles:e}=nt(),s=t.status==="running"||t.status==="pending";return t.arguments?n.jsxRuntimeExports.jsx("section",{className:e.run,"aria-busy":s,children:n.jsxRuntimeExports.jsxs("details",{className:e.run,children:[n.jsxRuntimeExports.jsx("summary",{className:e.summary,children:n.jsxRuntimeExports.jsx(Wt,{call:t})}),n.jsxRuntimeExports.jsx("pre",{className:e.pre,children:Gs(t.arguments)})]})}):n.jsxRuntimeExports.jsx("section",{className:e.run,"aria-busy":s,children:n.jsxRuntimeExports.jsx("p",{className:e.line,children:n.jsxRuntimeExports.jsx(Wt,{call:t})})})}function ei({text:t,tools:e=[],live:s=!1,align:r="start"}){const{styles:i,cx:a}=nt(),{t:c}=U.useTranslation("ai"),[u,p]=x.useState(s),[d,g]=x.useState(!1),f=d?c("chat.copied",{defaultValue:"Copied"}):c("chat.copyMessage",{defaultValue:"Copy message"}),m=u?c("chat.hideToolCalls",{defaultValue:"Hide tool calls"}):c("chat.showToolCalls",{defaultValue:"Show tool calls"});async function b(){try{await X.copyText(t),g(!0),window.setTimeout(()=>g(!1),1200)}catch{g(!1)}}return!t&&e.length===0?null:n.jsxRuntimeExports.jsxs("div",{className:a("chat-message-actions",i.root,r==="end"&&i.rootEnd,u&&e.length>0&&"has-tools"),children:[n.jsxRuntimeExports.jsxs("div",{className:i.actions,children:[t?n.jsxRuntimeExports.jsx(o.Tooltip,{title:f,placement:"bottom",children:n.jsxRuntimeExports.jsx("button",{type:"button",className:i.action,"aria-label":f,onClick:()=>void b(),children:d?n.jsxRuntimeExports.jsx(Qs,{}):n.jsxRuntimeExports.jsx(Xs,{})})}):null,e.length>0?n.jsxRuntimeExports.jsx(o.Tooltip,{title:m,placement:"bottom",children:n.jsxRuntimeExports.jsx("button",{type:"button",className:i.action,"aria-expanded":u,"aria-label":m,onClick:()=>p(j=>!j),children:n.jsxRuntimeExports.jsx(Ys,{open:u})})}):null]}),e.length>0?n.jsxRuntimeExports.jsx("div",{className:a("chat-tool-log",i.rows),hidden:!u,children:e.map(j=>n.jsxRuntimeExports.jsx(Zs,{call:j},j.id))}):null]})}const ti=4,ni=1,ri=4;function si(t,e){return Sn(t,e,"attachment")}function ii(t,e){return Sn(t,e,"skill")}function Sn(t,e,s){let r=!1;const i=[];for(const a of t){if(a.type===s&&a.id===e){r=!0;continue}i.push(a)}return r?$e(i):t}function oi(t,e,s){let r="";for(const i of t)i.type==="text"?r+=i.text:i.type==="skill"&&(r+=s(i.id));return r}function ai(t,e,s){const r=e<0||e>t.length?t.length:e;return{nodes:t.slice(0,r).concat(s,t.slice(r)),caret:r+s.length}}function at(t,e,s){let r=0;for(const a of t)a.type==="attachment"&&s.get(a.id)===e&&(r+=1);return r<(e==="image"?ti:e==="audio"?ni:ri)}function $e(t){const e=[];for(const s of t){const r=e[e.length-1];if(s.type==="text"&&(r==null?void 0:r.type)==="text"){e[e.length-1]={type:"text",id:r.id,text:r.text+s.text};continue}e.push(s)}return e}const Tn=["image/png","image/jpeg","image/webp","image/gif"],kt=["audio/wav","audio/mpeg","audio/mp4","audio/webm"],li=["text/plain","text/markdown","text/csv","text/html","text/css","text/javascript","text/x-python","text/x-go","text/x-java-source","text/x-sh","text/x-yaml","text/yaml","text/xml","application/json","application/javascript","application/xml","application/x-yaml","application/toml"],Cn=512*1024,ci=256*1024,ui=8*1024*1024-64*1024,We="skill:",ht="domain:";function xe(){const t=globalThis.crypto;return t&&typeof t.randomUUID=="function"?t.randomUUID():`n-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function Re(t,e){return`${t==="skill"?We:ht}${encodeURIComponent(e)}`}function Fe(t){const e=t.startsWith(We)?We:t.startsWith(ht)?ht:"";if(!e)return null;try{return{type:e===We?"skill":"domain",value:decodeURIComponent(t.slice(e.length))}}catch{return null}}function In(t){let e="";for(const s of t)s.type==="text"&&(e+=s.text);return e}function Ht(t,e){return e.some(s=>s.status==="uploading"||s.status==="error")?!1:In(t).trim()?!0:e.length>0}function lt(t){return new Map(t.map(e=>[e.id,e.kind]))}function Ne(t){var r;let e=t;(e.length===0||((r=e[0])==null?void 0:r.type)!=="text")&&(e=[{type:"text",id:xe(),text:""},...e]);const s=e[e.length-1];return(!s||s.type!=="text")&&(e=[...e,{type:"text",id:xe(),text:""}]),e}function di(t){if(t.length===0)return 0;const e=t[t.length-1];return(e==null?void 0:e.type)==="text"&&e.text===""&&t.length>1?t.length-1:t.length}function ft(t,e){const s=e[e.length-1];if(s){const a=t.findIndex(u=>u.id===s.id),c=a>=0?t[a+1]:void 0;if((c==null?void 0:c.type)==="text")return{id:c.id,offset:0}}const r=[...t].reverse().find(a=>a.type==="text");if((r==null?void 0:r.type)==="text")return{id:r.id,offset:r.text.length};const i=t.find(a=>a.type==="text");return{id:(i==null?void 0:i.type)==="text"?i.id:xe(),offset:0}}function ge(t,e,s){let r=$e(t);if(s.length===0){const u=Ne(r);return{nodes:u,caret:ft(u,[])}}const i=e?r.findIndex(u=>u.id===e.id&&u.type==="text"):-1;let a=di(r);if(e&&i>=0){const u=r[i];if((u==null?void 0:u.type)==="text"){const p=Math.max(0,Math.min(e.offset,u.text.length));if(p>0&&p<u.text.length){const d=xe();r=[...r.slice(0,i),{type:"text",id:u.id,text:u.text.slice(0,p)},{type:"text",id:d,text:u.text.slice(p)},...r.slice(i+1)],a=i+1}else p===0?a=i:a=i+1}}const c=Ne($e(ai(r,a,s).nodes));return{nodes:c,caret:ft(c,s)}}function ct(t,e,s){if(!s){const p=Ne($e(t));return{nodes:p,caret:ft(p,[])}}const r=e?t.findIndex(p=>p.id===e.id&&p.type==="text"):-1;if(!e||r<0){const p=Ne($e(t)),d=p.length-1,g=p[d];if((g==null?void 0:g.type)==="text"){const f=p.slice(),m={type:"text",id:g.id,text:g.text+s};return f[d]=m,{nodes:f,caret:{id:g.id,offset:m.text.length}}}return ge(p,null,[{type:"text",id:xe(),text:s}])}const i=t[r];if((i==null?void 0:i.type)!=="text")return ge(t,null,[{type:"text",id:xe(),text:s}]);const a=Math.max(0,Math.min(e.offset,i.text.length)),c=t.slice(),u={type:"text",id:i.id,text:i.text.slice(0,a)+s+i.text.slice(a)};return c[r]=u,{nodes:Ne(c),caret:{id:i.id,offset:a+s.length}}}function Kt(t,e,s){const r=t.findIndex(p=>p.id===e.id&&p.type==="text"),i=r>=0?t[r]:void 0;if(!i||i.type!=="text")return ge(t,null,s);const a=i.text.slice(0,e.start),c=i.text.slice(e.end),u=t.map((p,d)=>d===r?{type:"text",id:i.id,text:a+c}:p);return ge(u,{id:i.id,offset:a.length},s)}function pi(t,e){if(!e)return null;const s=t.findIndex(d=>d.id===e.id&&d.type==="text"),r=s>=0?t[s]:void 0;if(!r||r.type!=="text")return null;const i=Math.max(0,Math.min(e.offset,r.text.length)),a=r.text.slice(0,i),c=/(?:^|\s)@([^\s@]*)$/.exec(a);if(!c)return null;const u=c[1]??"",p=a.length-u.length-1;return p===0&&s>0?null:{id:r.id,start:p,end:i,query:u}}function xi(t,e){const s=t.findIndex(p=>p.id===e&&p.type!=="text"),r=s>=0?t[s]:void 0;if(!r||r.type==="text")return{nodes:t,caret:null};const i=t[s-1],a=r.type==="attachment"?si(t,e):ii(t,e),c=Ne(a);if((i==null?void 0:i.type)==="text")return{nodes:c,caret:{id:i.id,offset:i.text.length}};const u=c.find(p=>p.type==="text");return{nodes:c,caret:(u==null?void 0:u.type)==="text"?{id:u.id,offset:0}:null}}function mi(t){const e=[];for(const s of t){if(s.type!=="skill")continue;const r=Fe(s.id);(r==null?void 0:r.type)==="domain"&&e.push(r.value)}return e}function hi(t,e){const s=mi(t);if(s.length===e.length&&s.every((a,c)=>a===e[c]))return t;const r=t.filter(a=>{var c;return a.type!=="skill"?!0:((c=Fe(a.id))==null?void 0:c.type)!=="domain"}),i=e.map(a=>({type:"skill",id:Re("domain",a)}));return ge(r,null,i).nodes}function fi(t){const e=t.filter(r=>r.type==="skill"),s=[{type:"text",id:xe(),text:""}];return ge(s,null,e).nodes}function Jt(t,e,s){const r=Re(e,s);return t.some(i=>i.type==="skill"&&i.id===r)}function Ke(t){return Tn.includes(t)}function Je(t){return kt.includes(t)}function Ge(t){return li.includes(t)}const gi={".wav":"audio/wav",".mp3":"audio/mpeg",".mp4":"audio/mp4",".m4a":"audio/mp4",".webm":"audio/webm"},ji={".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".gif":"image/gif"},Ve={".txt":"text/plain",".log":"text/plain",".md":"text/markdown",".markdown":"text/markdown",".csv":"text/csv",".html":"text/html",".htm":"text/html",".css":"text/css",".js":"text/javascript",".mjs":"text/javascript",".cjs":"text/javascript",".ts":"text/plain",".tsx":"text/plain",".jsx":"text/javascript",".json":"application/json",".yaml":"text/yaml",".yml":"text/yaml",".ini":"text/plain",".toml":"application/toml",".xml":"application/xml",".py":"text/x-python",".go":"text/x-go",".java":"text/x-java-source",".sh":"text/x-sh",".bash":"text/x-sh"},yi=Object.keys(Ve).join(",");function St(t){var a;let e=((a=(t.type??"").split(";",1)[0])==null?void 0:a.trim().toLowerCase())??"";if((e==="video/webm"||e==="audio/webm")&&(e="audio/webm"),(e==="video/mp4"||e==="audio/mp4")&&(e="audio/mp4"),e==="audio/wave"&&(e="audio/wav"),Ke(e)||Je(e)||Ge(e)||e.startsWith("image/")||e.startsWith("audio/"))return e;const s=(t.name??"").toLowerCase(),r=s.lastIndexOf(".");if(r<0)return e;const i=s.slice(r);return gi[i]??ji[i]??Ve[i]??e}function Ln(t){return Ke(t)||t.startsWith("image/")?"image":Je(t)||t.startsWith("audio/")?"audio":Ge(t)||Object.values(Ve).includes(t)?"file":null}function Nn(t,e,s,r){const i=St(t);return Ke(i)||i.startsWith("image/")?r.image_in?Ke(i)?t.size>ui?"image-size":at(e,"image",s)?null:"image-count":"image-type":"image-disabled":Je(i)||i.startsWith("audio/")?r.audio_in?Je(i)?t.size>Cn?"audio-size":at(e,"audio",s)?null:"audio-count":"audio-type":"audio-disabled":Ge(i)||Object.values(Ve).includes(i)?!Ge(i)&&!Object.values(Ve).includes(i)?"file-type":t.size>ci?"file-size":at(e,"file",s)?null:"file-count":"unsupported"}function Gt(t,e,s,r){let i=e;const a=new Map(s),c=[],u=[];return t.forEach((p,d)=>{const g=Nn(p,i,a,r);if(g){u.includes(g)||u.push(g);return}const f=St(p),m=Ln(f)??"file",b=`pending-${d}`;i=[...i,{type:"attachment",id:b}],a.set(b,m),c.push(p)}),{accepted:c,reasons:u}}function Ri(t,e){const s=e.trim().toLowerCase();return s?t.filter(r=>r.label.toLowerCase().includes(s)):[...t]}function Ei(t,e,s){const r=[],i=[],a=[];for(const c of t){if(c.type==="text"){c.text&&r.push({type:"text",text:c.text});continue}if(c.type==="attachment"){const d=e.find(g=>g.id===c.id);if(!(d!=null&&d.fileId))continue;r.push({type:d.kind,file_id:d.fileId,mime:d.mime,name:d.name});continue}const u=Fe(c.id);if(!u)continue;const p=s(c.id);r.push({type:"skill",skill_type:u.type,id:u.value,name:p}),u.type==="skill"?i.push(u.value):a.push(u.value)}return{parts:r,skillIds:i,domains:a}}async function bi(){const t=await navigator.mediaDevices.getDisplayMedia({video:!0}),e=document.createElement("video");e.srcObject=t,await e.play();const s=document.createElement("canvas");return s.width=e.videoWidth,s.height=e.videoHeight,s.getContext("2d").drawImage(e,0,0),t.getTracks().forEach(r=>r.stop()),s}function wi(t,e){const s=document.createElement("canvas");return s.width=e.w,s.height=e.h,s.getContext("2d").drawImage(t,e.x,e.y,e.w,e.h,0,0,e.w,e.h),new Promise((r,i)=>{s.toBlob(a=>a?r(a):i(new Error("Failed to crop screenshot")),"image/png")})}function vi(t){return t.some(e=>e.type==="text"&&e.text.trim().length>0)}function Ye(t=typeof window<"u"?window:{}){return t.isSecureContext?typeof t.SpeechRecognition=="function"||typeof t.webkitSpeechRecognition=="function":!1}function Mn(t){var e;return((e=t.split(";",1)[0])==null?void 0:e.trim().toLowerCase())??""}function ki(t){const e=[];return t.speechSupported&&t.transcript.trim()&&e.push("transcribe"),t.audioIn&&t.audioFile&&t.canAcceptAudio&&e.push("send-voice"),e}const Si=6e4,Ti=24e3,Ci=["audio/webm","audio/mp4","audio/wav","audio/mpeg"];function Ii(){if(!(typeof MediaRecorder>"u"||typeof MediaRecorder.isTypeSupported!="function"))return Ci.find(t=>MediaRecorder.isTypeSupported(t))}function Li(t){return t.includes("mp4")?"mp4":t.includes("mpeg")||t.includes("mp3")?"mp3":t.includes("wav")?"wav":"webm"}function Ni(){if(typeof window>"u"||!Ye(window))return null;const t=window,e=t.SpeechRecognition||t.webkitSpeechRecognition;return e?new e:null}function Mi(t,e){if(t.size<1||t.size>Cn)return null;const s=Mn(t.type||e);return kt.includes(s)?new File([t],`voice.${Li(s)}`,{type:s}):null}function Fi({audioIn:t,lang:e,onAutoStop:s}){const[r,i]=x.useState(!1),a=x.useRef(!1),c=x.useRef(null),u=x.useRef(null),p=x.useRef([]),d=x.useRef("audio/webm"),g=x.useRef(null),f=x.useRef(""),m=x.useRef(null),b=x.useRef(null),j=x.useRef(!1),T=x.useRef(s);T.current=s;const M=x.useRef(t);M.current=t;const E=x.useRef(e);E.current=e;const y=typeof window<"u"&&Ye(window),w=()=>{m.current&&(clearTimeout(m.current),m.current=null)},N=()=>{var L,$;(L=g.current)==null||L.abort(),g.current=null;const k=u.current;if(u.current=null,k&&k.state!=="inactive")try{k.stop()}catch{}($=c.current)==null||$.getTracks().forEach(V=>V.stop()),c.current=null},B=x.useCallback(k=>{w(),a.current=!1,i(!1);const L=b.current;return b.current=null,L==null||L(k),k},[]),Z=x.useCallback(async()=>{var V,ne;const k=f.current.trim(),L=u.current;let $=null;L&&L.state!=="inactive"&&($=await new Promise(z=>{L.onstop=()=>{const q=new Blob(p.current,{type:d.current});p.current=[],z(Mi(q,d.current))};try{L.stop()}catch{z(null)}}));try{(V=g.current)==null||V.stop()}catch{}return g.current=null,(ne=c.current)==null||ne.getTracks().forEach(z=>z.stop()),c.current=null,u.current=null,!k&&!$?{transcript:"",audioFile:null,error:"empty"}:{transcript:k,audioFile:$}},[]),S=x.useRef(!1),I=x.useCallback(async()=>{if(!a.current||S.current)return{transcript:"",audioFile:null,error:"empty"};S.current=!0,j.current=!1;try{const k=await Z();return B(k)}finally{S.current=!1}},[Z,B]),Y=x.useCallback(()=>{j.current=!0,w(),b.current=null,N(),p.current=[],f.current="",a.current=!1,i(!1)},[]),C=x.useCallback(async()=>{var V,ne;if(a.current)return;j.current=!1,f.current="",p.current=[];const k=M.current,L=Ye(window);if(!k&&!L)return;let $=null;if(k){try{$=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{const q={transcript:"",audioFile:null,error:"permission"};(V=T.current)==null||V.call(T,q);return}if(j.current){$.getTracks().forEach(q=>q.stop());return}c.current=$;const z=Ii()??"audio/webm";d.current=z;try{const q={audioBitsPerSecond:Ti};MediaRecorder.isTypeSupported(z)&&(q.mimeType=z);const D=new MediaRecorder($,q);d.current=Mn(D.mimeType||z),D.ondataavailable=oe=>{oe.data.size>0&&p.current.push(oe.data)},D.start(250),u.current=D}catch{$.getTracks().forEach(D=>D.stop()),c.current=null;const q={transcript:"",audioFile:null,error:"record"};(ne=T.current)==null||ne.call(T,q);return}}if(L){const z=Ni();if(z){z.continuous=!0,z.interimResults=!0,z.lang=E.current||"en-US",z.onresult=q=>{var oe,re;let D="";for(let ae=0;ae<q.results.length;ae+=1)D+=((re=(oe=q.results[ae])==null?void 0:oe[0])==null?void 0:re.transcript)??"";f.current=D.trim()},z.onerror=()=>{};try{z.start(),g.current=z}catch{g.current=null}}}a.current=!0,i(!0),w(),m.current=setTimeout(()=>{(async()=>{var z;if(!(!a.current||S.current)){S.current=!0;try{const q=await Z(),D=B(q);(z=T.current)==null||z.call(T,D)}finally{S.current=!1}}})()},Si)},[Z,B]);return x.useEffect(()=>()=>{w(),N()},[]),{supportedSpeech:y,recording:r,start:C,stop:I,cancel:Y}}const Tt="​",Ai=ee.createStyles(({token:t,css:e})=>({shell:e`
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
  `}));function Pi(t){const e=Array.from(t.files);if(e.length>0)return e;const s=[];for(const r of Array.from(t.items)){if(r.kind!=="file")continue;const i=r.getAsFile();i&&s.push(i)}return s}function Di(t){const e=[],s=[];for(const r of t)r.type.startsWith("image/")?e.push(r):s.push(r);return[...e,...s]}function Xe(t){return t.split(Tt).join("")}function Ct(t){return Xe(t.textContent??"")}function Bi(t,e){t.textContent=e.length===0?Tt:e}function ve(t){var u;const e=window.getSelection();if(!e||e.rangeCount===0)return null;const s=e.getRangeAt(0);if(!t.contains(s.startContainer))return null;if(s.startContainer===t){const p=t.childNodes[s.startOffset],d=t.childNodes[s.startOffset-1],g=((u=p==null?void 0:p.dataset)==null?void 0:u.nodeType)==="text"?p:d;return!g||g.nodeType!==Node.ELEMENT_NODE||!g.dataset.nodeId||g.dataset.nodeType!=="text"?null:{id:g.dataset.nodeId,offset:g===d?Ct(g).length:0}}const r=s.startContainer.nodeType===Node.ELEMENT_NODE?s.startContainer:s.startContainer.parentElement,i=r==null?void 0:r.closest("[data-node-id]");if(!i||!t.contains(i))return null;const a=i.getAttribute("data-node-id");if(!a)return null;if(i.getAttribute("data-node-type")!=="text"){const p=i.nextElementSibling,d=p==null?void 0:p.getAttribute("data-node-id");return(p==null?void 0:p.getAttribute("data-node-type"))==="text"&&d?{id:d,offset:0}:null}const c=s.cloneRange();return c.selectNodeContents(i),c.setEnd(s.startContainer,s.startOffset),{id:a,offset:Xe(c.toString()).length}}function Yt(t,e){const s=t.querySelector(`[data-node-id="${CSS.escape(e.id)}"]`);if(!s)return;const r=window.getSelection();if(!r)return;const i=document.createRange();if(s.getAttribute("data-node-type")==="text"){const a=s.firstChild;if(!a)return;const c=a.textContent??"";let u=0,p=0;for(;p<c.length&&u<e.offset;p+=1)c[p]!==Tt&&(u+=1);i.setStart(a,p),i.collapse(!0)}else i.setStartAfter(s),i.collapse(!0);r.removeAllRanges(),r.addRange(i)}function zi(t,e){if(t.childNodes.length!==e.length)return!1;for(let s=0;s<e.length;s+=1){const r=t.childNodes[s];if((r==null?void 0:r.nodeType)!==Node.ELEMENT_NODE)return!1;const i=r,a=e[s];if(!a||i.dataset.nodeId!==a.id||i.dataset.nodeType!==a.type||a.type==="text"&&Ct(i)!==a.text)return!1}return!0}function $i(t,e){var a;const s=[];let r="";const i=()=>{r&&(s.push({type:"text",id:xe(),text:r}),r="")};for(const c of Array.from(t.childNodes)){if(c.nodeType===Node.TEXT_NODE){r+=Xe(c.textContent??"");continue}if(c.nodeType!==Node.ELEMENT_NODE)continue;const u=c,p=u.dataset.nodeType,d=u.dataset.nodeId;if((p==="attachment"||p==="skill")&&d){i();const g=e.find(f=>f.id===d&&f.type===p);g&&s.push(g);continue}if(p==="text"&&d){i(),s.push({type:"text",id:d,text:Ct(u)});continue}r+=Xe(u.innerText??"")}return i(),s.length===0?[{type:"text",id:((a=e.find(c=>c.type==="text"))==null?void 0:a.id)??xe(),text:""}]:s}function Xt(t){return t.map(e=>`${e.type}:${e.id}`).join("|")}function Qt(t,e,s){return JSON.stringify({nodes:t.nodes,attachments:t.attachments.map(r=>({id:r.id,name:r.name,status:r.status,error:r.error??"",kind:r.kind,preview:r.previewUrl??""})),names:e,labelMark:s})}function Vi(t,e){if(typeof t=="string"&&t)return t;if(t instanceof Error&&t.message)return t.message;if(t&&typeof t=="object"){const s=t;if(typeof s.err=="string"&&s.err)return s.err;if(typeof s.message=="string"&&s.message)return s.message}return e}function _i(t){return t instanceof DOMException&&(t.name==="NotAllowedError"||t.name==="AbortError"||t.name==="NotFoundError")}function Oi(t,e){switch(t){case"image-type":return e("chat.imageTypeRejected",{defaultValue:"Only PNG, JPEG, WebP, and GIF images can be added."});case"audio-type":return e("chat.audioTypeRejected",{defaultValue:"Only WAV, MP3, MP4, and WebM audio can be added."});case"audio-size":return e("chat.audioSizeRejected",{defaultValue:"Audio files must be 512KB or smaller."});case"image-size":return e("chat.imageSizeRejected",{defaultValue:"Images must be 8MB or smaller. Choose a smaller image."});case"image-count":return e("chat.imageCountRejected",{defaultValue:"A message can include at most 4 images."});case"audio-count":return e("chat.audioCountRejected",{defaultValue:"A message can include at most 1 audio file."});case"file-type":return e("chat.textFileTypeRejected",{defaultValue:"Only text and code files such as TXT, Markdown, JSON, YAML, CSV, and source files can be added."});case"file-size":return e("chat.textFileSizeRejected",{defaultValue:"Text files must be 256KB or smaller."});case"file-count":return e("chat.textFileCountRejected",{defaultValue:"A message can include at most 4 text files."});case"image-disabled":return e("chat.imageDisabled",{defaultValue:"This model does not accept images."});case"audio-disabled":return e("chat.audioDisabled",{defaultValue:"This model does not accept audio."});default:return e("chat.fileTypeRejected",{defaultValue:"This file type is not supported. Use a PNG, JPEG, WebP, or GIF image, a WAV, MP3, MP4, or WebM audio file, or a text/code file."})}}const Ui=({capabilities:t,skills:e,domains:s,value:r,onChange:i,onSend:a,loading:c,onCancel:u,className:p})=>{const{t:d,i18n:g}=U.useTranslation("ai"),{styles:f}=Ai(),m=x.useRef(null),b=x.useRef(null),j=x.useRef(null),T=x.useRef(null),M=x.useRef(null),E=x.useRef(null),y=x.useRef(r),w=x.useRef(""),N=x.useRef(null),B=x.useRef(null),Z=x.useRef(0),S=x.useRef(null),I=x.useRef(null),Y=x.useRef(null),C=x.useRef(!1),k=x.useRef(!0),L=x.useRef(!1);y.current=r;const[$,V]=x.useState(null),[ne,z]=x.useState(!1),[q,D]=x.useState(null),[oe,re]=x.useState(null),[ae,_]=x.useState(null),[G,me]=x.useState(!1),[Te,Ce]=x.useState(!1),[je,ce]=x.useState(null),[te,ue]=x.useState(null),ye=l=>{var R;const h=Fe(l);return h?h.type==="domain"?h.value:((R=e.find(v=>v.id===h.value))==null?void 0:R.name)??h.value:l},Ee=x.useRef(ye);Ee.current=ye;const F=x.useMemo(()=>({remove:d("chat.removeAttachment",{defaultValue:"Remove"}),play:d("chat.playAudio",{defaultValue:"Play"}),pause:d("chat.pauseAudio",{defaultValue:"Pause"}),retry:d("chat.retryAttachment",{defaultValue:"Retry"}),uploadFailed:d("chat.attachmentUploadFailed",{defaultValue:"Failed to upload the attachment."}),missingFile:d("chat.attachmentMissing",{defaultValue:"The attachment file is missing."}),screenshotFailed:d("chat.screenshotFailed",{defaultValue:"Could not capture the screen."}),cropFailed:d("chat.screenshotCropFailed",{defaultValue:"Could not crop the screenshot."}),holdToTalk:d("chat.holdToTalk",{defaultValue:"Hold to talk"}),voiceTranscribe:d("chat.voiceTranscribe",{defaultValue:"Transcribe"}),voiceSend:d("chat.voiceSend",{defaultValue:"Send voice"}),voiceCancel:d("chat.voiceCancel",{defaultValue:"Cancel"}),voicePermissionDenied:d("chat.voicePermissionDenied",{defaultValue:"Microphone permission denied."}),voiceRecordFailed:d("chat.voiceRecordFailed",{defaultValue:"Could not record audio."}),voiceEmpty:d("chat.voiceEmpty",{defaultValue:"No speech detected."}),voiceAudioBlocked:d("chat.voiceAudioBlocked",{defaultValue:"Cannot add another audio clip to this message."})}),[d]),It=d("chat.inputPlaceholder"),Bn=!r.nodes.some(l=>l.type!=="text")&&!In(r.nodes).trim(),zn=Ht(r.nodes,r.attachments)&&!G,rt=Ye(),$n=!vi(r.nodes)&&(t.audio_in||rt)&&!c&&!G,Lt=`${F.remove}|${F.play}|${F.pause}|${F.retry}`,st=Qt(r,r.nodes.filter(l=>l.type==="skill").map(l=>ye(l.id)),Lt),Vn=x.useMemo(()=>{const l=[];if(t.image_in){const v=d("chat.uploadImage",{defaultValue:"Upload image"});l.push({key:"upload-image",label:v,display:v,run:"image"})}if(t.audio_in){const v=d("chat.uploadAudio",{defaultValue:"Upload audio"});l.push({key:"upload-audio",label:v,display:v,run:"audio"})}if(t.image_in){const v=d("chat.screenshot",{defaultValue:"Screenshot"});l.push({key:"screenshot",label:v,display:v,run:"screenshot"})}{const v=d("chat.uploadTextFile",{defaultValue:"Insert text file"});l.push({key:"upload-file",label:v,display:v,run:"file"})}const h=d("chat.skill",{defaultValue:"Skill"}),R=d("chat.skillDomain",{defaultValue:"Skill domain"});for(const v of e)l.push({key:Re("skill",v.id),label:v.name,display:n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsx(o.Tag,{children:h}),v.name]}),run:"skill",skillType:"skill",skillValue:v.id});for(const v of s)l.push({key:Re("domain",v),label:v,display:n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsx(o.Tag,{children:R}),v]}),run:"skill",skillType:"domain",skillValue:v});return l},[t.audio_in,t.image_in,s,e,d]),Ie=$?Ri(Vn,$.mention.query):[],Nt=$&&Ie.length>0?Math.min($.active,Ie.length-1):0;x.useEffect(()=>(k.current=!0,()=>{var l;k.current=!1,(l=S.current)==null||l.pause()}),[]),x.useEffect(()=>{I.current=oe},[oe]),x.useEffect(()=>{if(!ae)return;const l=h=>{h.key==="Escape"&&_(null)};return window.addEventListener("keydown",l),()=>window.removeEventListener("keydown",l)},[ae]),x.useLayoutEffect(()=>{const l=m.current;if(!l)return;if(w.current===st&&l.childNodes.length>0){N.current&&(Yt(l,N.current),N.current=null);return}const h=l===document.activeElement||l.contains(document.activeElement),R=N.current??(h?ve(l):null);N.current=null,qi(l,y.current,Ee.current,f,F),w.current=st,R&&Yt(l,R)},[F,st,f]),x.useEffect(()=>{const l=m.current;l&&(l.contentEditable=G?"false":"true")},[G]),x.useEffect(()=>{if(!$)return;const l=h=>{var R;(R=b.current)!=null&&R.contains(h.target)||V(null)};return document.addEventListener("mousedown",l),()=>document.removeEventListener("mousedown",l)},[$]);const be=(l,h)=>{N.current=h,w.current="",i(l)},Mt=l=>{const h=m.current,R=pi(l,h?ve(h):null);V(v=>R?v&&v.mention.id===R.id&&v.mention.start===R.start&&v.mention.end===R.end&&v.mention.query===R.query?v:{mention:R,active:0}:null)},_n=l=>{var h;l&&I.current!==l||((h=S.current)==null||h.pause(),I.current=null,re(null))},On=l=>{const h=y.current.attachments.find(R=>R.id===l);!h||h.kind!=="audio"||(Y.current&&(clearTimeout(Y.current),Y.current=null),S.current&&I.current===l&&(S.current.pause(),S.current.currentTime=0),I.current=null,re(null))},Un=l=>{const h=y.current.attachments.find(R=>R.id===l);!h||h.kind!=="image"||!h.previewUrl||_({src:h.previewUrl,name:h.name})},Ft=l=>{l!=null&&l.previewUrl&&(URL.revokeObjectURL(l.previewUrl),_n(l.id))},_e=l=>{if(C.current)return;const h=y.current,R=h.attachments.find(O=>O.id===l);Ft(R);const v=xi(h.nodes,l);v.nodes!==h.nodes&&(be({nodes:v.nodes,attachments:h.attachments.filter(O=>O.id!==l)},v.caret),V(null))},qn=l=>{var v;const h=y.current.attachments.find(O=>O.id===l);if(!(h!=null&&h.previewUrl)||h.kind!=="audio")return;if(I.current===l&&S.current){S.current.pause(),I.current=null,re(null);return}(v=S.current)==null||v.pause();const R=new Audio(h.previewUrl);S.current=R,I.current=l,re(l),R.onended=()=>{I.current===l&&(I.current=null,re(null))},R.play().catch(()=>{I.current===l&&(I.current=null,re(null))})},Wn=l=>{const h=y.current;i({...h,attachments:h.attachments.map(R=>R.id===l?{...R,status:"ready",error:void 0}:R)})},At=l=>{D(l.length===0?null:l.map(h=>Oi(h,d)).join(" "))},Le=(l,h,R="")=>{const v=y.current,O=h?null:m.current?ve(m.current):null,W=Gt(l,v.nodes,lt(v.attachments),t);At(W.reasons);let H=v.nodes,K=O;if(R){const se=ct(H,O,R);H=se.nodes,K=se.caret}if(W.accepted.length===0){if(!R)return;be({...v,nodes:H},K),V(null);return}const ie=W.accepted.map(se=>{const Oe=St(se),Ue=Ln(Oe)??"file";return{id:xe(),kind:Ue,name:se.name||(Ue==="image"?"image":Ue==="audio"?"audio":"file"),mime:Oe,file:se.type===Oe?se:new File([se],se.name,{type:Oe}),previewUrl:Ue==="file"?void 0:URL.createObjectURL(se),status:"ready"}}),Q=ie.map(se=>({type:"attachment",id:se.id})),he=h&&!R?Kt(H,h,Q):ge(H,K,Q);be({nodes:he.nodes,attachments:[...v.attachments,...ie]},he.caret),V(null)},Hn=(l,h)=>{const R=y.current,v=Re(l,h);if(Jt(R.nodes,l,h)){_e(v);return}const O=ge(R.nodes,null,[{type:"skill",id:v}]);be({...R,nodes:O.nodes},O.caret)},Kn=(l,h,R)=>{if(Jt(y.current.nodes,h,R)){V(null);return}const v=Kt(y.current.nodes,l,[{type:"skill",id:Re(h,R)}]);be({...y.current,nodes:v.nodes},v.caret),V(null)},Jn=(l,h)=>{B.current=h;const R=l==="image"?j.current:l==="audio"?T.current:M.current;R&&(R.value="",R.click(),V(null))},Gn=async l=>{V(null);try{const h=await bi();if(!k.current||h.width<1||h.height<1)return;B.current=l,ce({canvas:h,rect:{x:0,y:0,w:h.width,h:h.height}})}catch(h){B.current=null,!_i(h)&&k.current&&D(F.screenshotFailed)}},Yn=async()=>{const l=je;if(!l||l.rect.w<1||l.rect.h<1)return;const h=B.current;B.current=null;try{const R=await wi(l.canvas,l.rect);if(!k.current)return;ce(null);const v=new File([R],"screenshot.png",{type:"image/png"});Le([v],h)}catch{if(!k.current)return;ce(null),D(F.cropFailed)}},Xn=()=>{B.current=null,ce(null)},Pt=x.useCallback(l=>{if(!k.current||L.current)return;if(l.error==="permission"){L.current=!0,D(F.voicePermissionDenied),ue(null);return}if(l.error==="record"){L.current=!0,D(F.voiceRecordFailed),ue(null);return}const h=y.current,R=!!l.audioFile&&!Nn(l.audioFile,h.nodes,lt(h.attachments),t),v=ki({speechSupported:rt,audioIn:t.audio_in,transcript:l.transcript,audioFile:l.audioFile,canAcceptAudio:R});if(v.length===0){L.current=!0,l.audioFile&&t.audio_in&&!R?D(F.voiceAudioBlocked):D(F.voiceEmpty),ue(null);return}L.current=!0,D(null),ue({actions:v,transcript:l.transcript,audioFile:l.audioFile})},[t,F.voiceAudioBlocked,F.voiceEmpty,F.voicePermissionDenied,F.voiceRecordFailed,rt]),Pe=Fi({audioIn:t.audio_in,lang:g.language||"en-US",onAutoStop:Pt}),it=async l=>{if(c||C.current)return;const h=l??y.current;if(!Ht(h.nodes,h.attachments))return;V(null),ue(null);const R=h.attachments.filter(W=>!W.fileId);let v=h;const O=(W,H)=>{v={...v,attachments:v.attachments.map(K=>K.id===W?{...K,...H}:K)},k.current&&i(v)};for(const W of R)if(!W.file){O(W.id,{status:"error",error:F.missingFile});return}if(R.length>0){C.current=!0,me(!0);for(const W of R)O(W.id,{status:"uploading",error:void 0});for(const W of R)try{const H=await J.api.ai.uploadChatAttachment({},W.file);if(!(H!=null&&H.id))throw new Error(F.uploadFailed);O(W.id,{fileId:H.id,status:"ready",error:void 0})}catch(H){O(W.id,{status:"error",error:Vi(H,F.uploadFailed)}),C.current=!1,k.current&&me(!1);return}C.current=!1,k.current&&me(!1)}k.current&&(y.current=v,a(Ei(v.nodes,v.attachments,Ee.current)))},we=()=>{L.current=!1,ue(null),Pe.cancel()},Qn=()=>{if(!(te!=null&&te.transcript.trim())){we();return}const l=m.current,h=ct(y.current.nodes,l?ve(l):null,te.transcript.trim());be({...y.current,nodes:h.nodes},h.caret),we()},Zn=async()=>{const l=te==null?void 0:te.audioFile;if(!l){we();return}const h=y.current,R=Gt([l],h.nodes,lt(h.attachments),t);if(R.accepted.length===0){At(R.reasons),we();return}const v=R.accepted[0],O={id:xe(),kind:"audio",name:v.name||"voice",mime:v.type,file:v,previewUrl:URL.createObjectURL(v),status:"ready"},W=ge(h.nodes,null,[{type:"attachment",id:O.id}]),H={nodes:W.nodes,attachments:[...h.attachments,O]};y.current=H,N.current=W.caret,i(H),L.current=!1,ue(null),await it(H)},er=l=>{l.button!==0||c||G||Pe.recording||(l.preventDefault(),L.current=!1,ue(null),l.currentTarget.setPointerCapture(l.pointerId),Pe.start())},Dt=l=>{l.button===0&&(l.currentTarget.hasPointerCapture(l.pointerId)&&l.currentTarget.releasePointerCapture(l.pointerId),!L.current&&(async()=>{const h=await Pe.stop();L.current||Pt(h)})())},tr=()=>{const l=m.current;if(!l||C.current)return;const h=y.current,R=$i(l,h.nodes),v=K=>K.filter(ie=>ie.type==="skill").map(ie=>Ee.current(ie.id));if(Xt(h.nodes)===Xt(R)&&zi(l,R)){const K={nodes:R,attachments:h.attachments};w.current=Qt(K,v(R),Lt),i(K),Mt(R);return}const O=ge(R,null,[]).nodes;h.attachments.filter(K=>!O.some(ie=>ie.type==="attachment"&&ie.id===K.id)).forEach(Ft);const H={nodes:O,attachments:h.attachments.filter(K=>O.some(ie=>ie.type==="attachment"&&ie.id===K.id))};w.current="",N.current=ve(l),i(H),Mt(H.nodes)},nr=l=>{var ie;if(!(((ie=m.current)==null?void 0:ie.contains(l.target))===!0))return;if(l.key==="Escape"&&te){l.preventDefault(),we();return}if(l.key==="Escape"&&$){l.preventDefault(),V(null);return}if($&&(l.key==="ArrowDown"||l.key==="ArrowUp")){l.preventDefault();const Q=Ie.length;if(Q===0)return;const he=l.key==="ArrowDown"?1:-1;V(se=>se&&{...se,active:(se.active+he+Q)%Q});return}if(l.key==="Enter"&&!l.shiftKey){if(l.preventDefault(),$){const Q=Ie[Nt];Q&&Bt(Q);return}it();return}if(l.key==="Enter"&&l.shiftKey){l.preventDefault();const Q=m.current,he=ct(y.current.nodes,Q?ve(Q):null,`
`);be({...y.current,nodes:he.nodes},he.caret);return}const R=window.getSelection();if(R&&!R.isCollapsed)return;const v=m.current;if(!v)return;const O=ve(v);if(!O)return;const W=y.current.nodes,H=W.findIndex(Q=>Q.id===O.id),K=W[H];if(l.key==="Backspace"&&(K==null?void 0:K.type)==="text"&&O.offset===0){const Q=W[H-1];Q&&Q.type!=="text"&&(l.preventDefault(),_e(Q.id))}if(l.key==="Delete"&&(K==null?void 0:K.type)==="text"&&O.offset===K.text.length){const Q=W[H+1];Q&&Q.type!=="text"&&(l.preventDefault(),_e(Q.id))}},Bt=l=>{const h=($==null?void 0:$.mention)??null;if(l.run==="image"||l.run==="audio"||l.run==="file"){Jn(l.run,h);return}if(l.run==="screenshot"){Gn(h);return}l.skillType&&l.skillValue&&h&&Kn(h,l.skillType,l.skillValue)},rr=l=>{const h=l.clipboardData.getData("text/plain").replace(/\r\n/g,`
`).replace(/\r/g,`
`),R=Di(Pi(l.clipboardData));!h&&R.length===0||(l.preventDefault(),Le(R,null,h))},sr=l=>{var W,H,K,ie,Q;const h=(H=(W=l.target).closest)==null?void 0:H.call(W,"[data-action]");if(h){const he=(K=h.closest("[data-node-id]"))==null?void 0:K.getAttribute("data-node-id");if(!he)return;const se=h.dataset.action;se==="remove"?_e(he):se==="retry"&&Wn(he);return}const R=(Q=(ie=l.target).closest)==null?void 0:Q.call(ie,'[data-node-type="attachment"]');if(!R)return;const v=R.getAttribute("data-node-id"),O=R.getAttribute("data-kind");!v||O!=="audio"||(Y.current&&clearTimeout(Y.current),Y.current=setTimeout(()=>{Y.current=null,qn(v)},220))},ir=l=>{var O,W,H,K;const h=(W=(O=l.target).closest)==null?void 0:W.call(O,'[data-node-type="attachment"]');if(!h||(K=(H=l.target).closest)!=null&&K.call(H,"[data-action]"))return;const R=h.getAttribute("data-node-id"),v=h.getAttribute("data-kind");if(!(!R||!v)){if(l.preventDefault(),v==="audio"){On(R);return}v==="image"&&Un(R)}},zt=r.nodes.filter(l=>l.type==="skill").length,or=[...e.map(l=>({key:Re("skill",l.id),label:n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsx(o.Tag,{children:d("chat.skill",{defaultValue:"Skill"})}),l.name]})})),...s.map(l=>({key:Re("domain",l),label:n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsx(o.Tag,{children:d("chat.skillDomain",{defaultValue:"Skill domain"})}),l]})}))];return n.jsxRuntimeExports.jsxs("div",{className:[f.shell,ne?f.drag:"",p??""].filter(Boolean).join(" "),"data-testid":"chat-composer",onDragEnter:l=>{Array.from(l.dataTransfer.types).includes("Files")&&(l.preventDefault(),Z.current+=1,z(!0))},onDragOver:l=>{Array.from(l.dataTransfer.types).includes("Files")&&(l.preventDefault(),l.dataTransfer.dropEffect="copy")},onDragLeave:()=>{Z.current=Math.max(0,Z.current-1),Z.current===0&&z(!1)},onDrop:l=>{l.preventDefault(),Z.current=0,z(!1);const h=Array.from(l.dataTransfer.files);h.length!==0&&Le(h,null)},onPaste:rr,onKeyDown:nr,children:[q?n.jsxRuntimeExports.jsx(o.Alert,{type:"warning",showIcon:!0,closable:!0,message:q,onClose:()=>D(null)}):null,n.jsxRuntimeExports.jsxs("div",{className:f.editorWrap,children:[Bn?n.jsxRuntimeExports.jsx("div",{className:f.placeholder,children:It}):null,n.jsxRuntimeExports.jsx("div",{ref:m,className:f.editor,role:"textbox","aria-multiline":"true","aria-label":It,contentEditable:!G,suppressContentEditableWarning:!0,onInput:tr,onMouseDown:l=>{var h,R;(R=(h=l.target).closest)!=null&&R.call(h,"[data-action]")&&l.preventDefault()},onClick:sr,onDoubleClick:ir}),$?n.jsxRuntimeExports.jsx("div",{ref:b,className:f.menu,role:"listbox",children:Ie.length===0?n.jsxRuntimeExports.jsx("div",{className:f.empty,children:d("chat.mentionEmpty",{defaultValue:"No matches"})}):Ie.map((l,h)=>n.jsxRuntimeExports.jsx("button",{type:"button",role:"option","data-active":h===Nt,className:f.menuItem,onMouseDown:R=>R.preventDefault(),onMouseEnter:()=>V(R=>R&&{...R,active:h}),onClick:()=>Bt(l),children:l.display},l.key))}):null]}),n.jsxRuntimeExports.jsxs(o.Flex,{justify:"space-between",align:"center",gap:"small",children:[n.jsxRuntimeExports.jsx(o.Dropdown,{open:Te,onOpenChange:(l,h)=>{(h.source==="trigger"||l)&&Ce(l)},menu:{selectedKeys:r.nodes.filter(l=>l.type==="skill").map(l=>l.id),onClick:l=>{const h=Fe(String(l.key));h&&Hn(h.type,h.value)},items:or},children:n.jsxRuntimeExports.jsxs(o.Button,{type:"text",icon:n.jsxRuntimeExports.jsx(n.LuBookOpenText,{}),children:[d("chat.skill",{defaultValue:"Skills"})," ","(",zt>0?d("chat.skillsSelected",{defaultValue:"{{count}} selected",count:zt}):d("chat.skillsOptional",{defaultValue:"optional"}),")"]})}),n.jsxRuntimeExports.jsxs(o.Flex,{align:"center",gap:"small",children:[$n?n.jsxRuntimeExports.jsx(o.Popover,{open:!!te,onOpenChange:l=>{l||we()},trigger:[],placement:"topRight",content:te?n.jsxRuntimeExports.jsxs("div",{className:f.voicePanel,children:[te.actions.includes("transcribe")?n.jsxRuntimeExports.jsx(o.Button,{type:"text",block:!0,onClick:Qn,children:F.voiceTranscribe}):null,te.actions.includes("send-voice")?n.jsxRuntimeExports.jsx(o.Button,{type:"text",block:!0,onClick:()=>{Zn()},children:F.voiceSend}):null,n.jsxRuntimeExports.jsx(o.Button,{type:"text",block:!0,onClick:we,children:F.voiceCancel})]}):null,children:n.jsxRuntimeExports.jsx(o.Button,{ref:E,type:"text",shape:"circle","aria-label":F.holdToTalk,icon:n.jsxRuntimeExports.jsx(A.AudioOutlined,{}),className:Pe.recording?f.micRecording:void 0,disabled:G,onPointerDown:er,onPointerUp:Dt,onPointerCancel:Dt,onContextMenu:l=>l.preventDefault()})}):null,c?n.jsxRuntimeExports.jsx(o.Button,{type:"primary",shape:"circle","aria-label":d("chat.stopGenerating",{defaultValue:"Stop"}),icon:n.jsxRuntimeExports.jsx(A.PauseOutlined,{}),onClick:u}):n.jsxRuntimeExports.jsx(o.Button,{type:"primary",shape:"circle","aria-label":d("chat.sendMessage",{defaultValue:"Send"}),icon:n.jsxRuntimeExports.jsx(A.ArrowUpOutlined,{}),disabled:!zn,loading:G,onClick:()=>{it()}})]})]}),n.jsxRuntimeExports.jsx("input",{ref:j,type:"file",accept:Tn.join(","),multiple:!0,hidden:!0,onChange:l=>{const h=Array.from(l.target.files??[]);l.target.value="";const R=B.current;B.current=null,h.length!==0&&Le(h,R)}}),n.jsxRuntimeExports.jsx("input",{ref:T,type:"file",accept:[...kt,"video/webm",".webm",".wav",".mp3",".mp4",".m4a"].join(","),hidden:!0,onChange:l=>{const h=Array.from(l.target.files??[]);l.target.value="";const R=B.current;B.current=null,h.length!==0&&Le(h,R)}}),n.jsxRuntimeExports.jsx("input",{ref:M,type:"file",accept:yi,multiple:!0,hidden:!0,onChange:l=>{const h=Array.from(l.target.files??[]);l.target.value="";const R=B.current;B.current=null,h.length!==0&&Le(h,R)}}),ae?n.jsxRuntimeExports.jsx("div",{className:f.previewMask,role:"dialog","aria-modal":"true","aria-label":ae.name,onClick:()=>_(null),onKeyDown:l=>{l.key==="Escape"&&_(null)},children:n.jsxRuntimeExports.jsx("img",{className:f.previewImage,src:ae.src,alt:ae.name,onClick:l=>l.stopPropagation()})}):null,n.jsxRuntimeExports.jsx(o.Modal,{open:je!==null,title:d("chat.screenshotCrop",{defaultValue:"Crop screenshot"}),okText:d("chat.screenshotInsert",{defaultValue:"Insert screenshot"}),cancelText:d("chat.screenshotCancel",{defaultValue:"Cancel"}),onOk:()=>{Yn()},onCancel:Xn,destroyOnHidden:!0,width:720,children:je?n.jsxRuntimeExports.jsxs(n.jsxRuntimeExports.Fragment,{children:[n.jsxRuntimeExports.jsx("div",{className:f.hint,children:d("chat.screenshotCropHint",{defaultValue:"Drag to choose an area. Insert uses the whole image unless you drag."})}),n.jsxRuntimeExports.jsx(Wi,{canvas:je.canvas,rect:je.rect,className:f.frame,onChange:l=>ce(h=>h&&{...h,rect:l})})]}):null})]})};function qi(t,e,s,r,i){t.replaceChildren();for(const a of e.nodes){if(a.type==="text"){const u=document.createElement("span");u.className=r.text,u.dataset.nodeId=a.id,u.dataset.nodeType="text",Bi(u,a.text),t.appendChild(u);continue}const c=document.createElement("span");if(c.className=r.chip,c.contentEditable="false",c.dataset.nodeId=a.id,c.dataset.nodeType=a.type,a.type==="skill")c.append(Zt(s(a.id),r.chipLabel)),c.append(ut("remove","×",i.remove,r.chipButton));else{const u=e.attachments.find(p=>p.id===a.id);if(c.dataset.status=(u==null?void 0:u.status)??"ready",c.dataset.kind=(u==null?void 0:u.kind)??"",u!=null&&u.error&&(c.title=u.error),(u==null?void 0:u.kind)==="image"&&u.previewUrl){const p=document.createElement("img");p.className=r.inlineThumb,p.src=u.previewUrl,p.alt=u.name,p.draggable=!1,c.append(p)}c.append(Zt((u==null?void 0:u.name)??"",r.chipLabel)),(u==null?void 0:u.status)==="error"&&c.append(ut("retry",i.retry,i.retry,r.chipButton)),c.append(ut("remove","×",i.remove,r.chipButton))}t.appendChild(c)}}function Zt(t,e){const s=document.createElement("span");return s.className=e,s.textContent=t,s}function ut(t,e,s,r){const i=document.createElement("button");return i.type="button",i.dataset.action=t,i.className=r,i.textContent=e,i.setAttribute("aria-label",s),i}const Wi=({canvas:t,rect:e,className:s,onChange:r})=>{const i=x.useRef(null),a=x.useRef(null);x.useEffect(()=>{const u=i.current;if(u)return t.style.width="100%",t.style.height="auto",t.style.display="block",u.insertBefore(t,u.firstChild),()=>{t.remove()}},[t]);const c=u=>{const p=i.current;if(!p||t.width<1||t.height<1)return null;const d=p.getBoundingClientRect();if(d.width<1||d.height<1)return null;const g=Math.round((u.clientX-d.left)/d.width*t.width),f=Math.round((u.clientY-d.top)/d.height*t.height);return{x:Math.max(0,Math.min(t.width,g)),y:Math.max(0,Math.min(t.height,f))}};return n.jsxRuntimeExports.jsx("div",{ref:i,className:s,onMouseDown:u=>{const p=c(u);p&&(a.current=p)},onMouseMove:u=>{const p=a.current;if(!p)return;const d=c(u);if(!d)return;const g=Math.abs(d.x-p.x),f=Math.abs(d.y-p.y);g<4&&f<4||r({x:Math.min(p.x,d.x),y:Math.min(p.y,d.y),w:g,h:f})},onMouseUp:()=>{a.current=null},onMouseLeave:()=>{a.current=null},children:n.jsxRuntimeExports.jsx("div",{style:{position:"absolute",left:`${e.x/t.width*100}%`,top:`${e.y/t.height*100}%`,width:`${e.w/t.width*100}%`,height:`${e.h/t.height*100}%`,outline:"2px solid #1677ff",boxShadow:"0 0 0 9999px rgba(0, 0, 0, 0.45)",pointerEvents:"none",zIndex:1}})})},gt="ez-file:";function Hi(){const t={Authorization:`Bearer ${localStorage.getItem("token")||""}`},e=localStorage.getItem("orgID");return e&&(t["X-Scope-OrgID"]=e),t}async function Fn(t){const e=await fetch(`/api/files/${encodeURIComponent(t)}`,{headers:Hi()});if(!e.ok)throw new Error("Failed to load file");return e.blob()}const An=({fileId:t,alt:e,className:s})=>{const[r,i]=x.useState(null),[a,c]=x.useState(!1);return x.useEffect(()=>{let u=null,p=!1;return c(!1),i(null),(async()=>{try{const d=await Fn(t);if(p)return;u=URL.createObjectURL(d),i(u)}catch{p||c(!0)}})(),()=>{p=!0,u&&URL.revokeObjectURL(u)}},[t]),a?n.jsxRuntimeExports.jsx("span",{role:"img","aria-label":e||"Image unavailable",children:"Image unavailable"}):r?n.jsxRuntimeExports.jsx("img",{src:r,alt:e,className:s,style:{maxWidth:"100%",borderRadius:8}}):n.jsxRuntimeExports.jsx(o.Spin,{size:"small"})},Ki=t=>{const{src:e,alt:s,className:r}=t;if(typeof e=="string"&&e.startsWith(gt)){const i=e.slice(gt.length);if(i)return n.jsxRuntimeExports.jsx(An,{fileId:i,alt:typeof s=="string"?s:void 0,className:r})}return typeof e=="string"?n.jsxRuntimeExports.jsx("img",{src:e,alt:typeof s=="string"?s:void 0,className:r,style:{maxWidth:"100%"}}):null},Pn={ALLOWED_URI_REGEXP:new RegExp(`^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix|${gt.slice(0,-1)}):|[^a-z]|[a-z+.\\-]+(?:[^a-z+.\\-:]|$))`,"i")},Dn=ee.createStyles(({token:t,css:e})=>({root:e`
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
  `}));function en(t){if(!Number.isFinite(t)||t<0)return"0:00";const e=Math.floor(t),s=Math.floor(e/60),r=e%60;return`${s}:${r.toString().padStart(2,"0")}`}const Ji=({part:t,playLabel:e,pauseLabel:s})=>{const{styles:r}=Dn(),i=x.useRef(null),a=x.useRef(null),c=x.useRef(null),u=x.useRef(0),p=x.useRef(!1),[d,g]=x.useState(!1),[f,m]=x.useState(!1),[b,j]=x.useState(0),[T,M]=x.useState(0),E=x.useCallback(S=>{!Number.isFinite(S)||S<=0||Math.abs(u.current-S)<.01||(u.current=S,M(S))},[]),y=x.useCallback(S=>{if(Number.isFinite(S.duration)&&S.duration>0){E(S.duration);return}if(p.current)return;p.current=!0;const I=()=>{!Number.isFinite(S.duration)||S.duration===1/0||(S.removeEventListener("timeupdate",I),E(S.duration),S.currentTime=0,p.current=!1,j(0))};S.addEventListener("timeupdate",I);try{S.currentTime=1e101}catch{p.current=!1,S.removeEventListener("timeupdate",I)}},[E]),w=x.useCallback(async()=>{if(i.current&&a.current)return i.current;const S=await Fn(t.file_id);a.current=URL.createObjectURL(S);const I=new Audio(a.current);return I.preload="metadata",I.ontimeupdate=()=>{p.current||j(I.currentTime),u.current<=0&&Number.isFinite(I.duration)&&I.duration>0&&E(I.duration)},I.onloadedmetadata=()=>y(I),I.ondurationchange=()=>{Number.isFinite(I.duration)&&I.duration>0&&E(I.duration)},I.onended=()=>{E(Math.max(I.duration||0,I.currentTime,u.current)),g(!1),j(0)},i.current=I,I},[E,t.file_id,y]);x.useEffect(()=>{let S=!1;return(async()=>{try{const I=await w();if(S)return;I.load()}catch{}})(),()=>{var I;S=!0,(I=i.current)==null||I.pause(),a.current&&(URL.revokeObjectURL(a.current),a.current=null),i.current=null}},[w]);const N=x.useCallback(async()=>{if(d&&i.current){i.current.pause(),g(!1);return}m(!0);try{await(await w()).play(),g(!0)}catch{g(!1)}finally{m(!1)}},[w,d]),B=x.useCallback(async S=>{const I=c.current;if(!I||T<=0)return;const Y=I.getBoundingClientRect();if(Y.width<=0)return;const k=Math.min(1,Math.max(0,(S.clientX-Y.left)/Y.width))*T;try{const L=await w();L.currentTime=k,j(k)}catch{}},[T,w]),Z=T>0?Math.min(100,b/T*100):0;return n.jsxRuntimeExports.jsxs("div",{className:r.audioPlayer,children:[n.jsxRuntimeExports.jsx("button",{type:"button",className:r.playButton,"aria-label":d?s:e,disabled:f,onClick:()=>void N(),children:d?n.jsxRuntimeExports.jsx(A.PauseOutlined,{}):n.jsxRuntimeExports.jsx(A.CaretRightOutlined,{})}),n.jsxRuntimeExports.jsxs("div",{className:r.audioBody,children:[n.jsxRuntimeExports.jsx("div",{ref:c,className:r.progressTrack,role:"slider","aria-label":t.name,"aria-valuemin":0,"aria-valuemax":Math.floor(T)||0,"aria-valuenow":Math.floor(b),tabIndex:0,onClick:S=>{B(S)},children:n.jsxRuntimeExports.jsx("div",{className:r.progressFill,style:{width:`${Z}%`}})}),n.jsxRuntimeExports.jsxs("div",{className:r.timeRow,children:[n.jsxRuntimeExports.jsx("span",{className:r.timeCurrent,children:en(b)}),n.jsxRuntimeExports.jsx("span",{className:r.timeDuration,children:T>0?en(T):"--:--"})]})]})]})},Gi=({parts:t,components:e})=>{const{styles:s}=Dn(),{t:r}=U.useTranslation("ai"),i=r("chat.playAudio",{defaultValue:"Play"}),a=r("chat.pauseAudio",{defaultValue:"Pause"});return n.jsxRuntimeExports.jsx("div",{className:s.root,children:t.map((c,u)=>{const p=`${c.type}-${u}`;switch(c.type){case"text":return c.text?n.jsxRuntimeExports.jsx("div",{className:s.text,children:n.jsxRuntimeExports.jsx(dr.XMarkdown,{paragraphTag:"div",content:c.text,components:e,config:{breaks:!0},dompurifyConfig:Pn})},p):null;case"image":return n.jsxRuntimeExports.jsx("div",{className:s.image,children:n.jsxRuntimeExports.jsx(An,{fileId:c.file_id,alt:c.name})},p);case"audio":return n.jsxRuntimeExports.jsx(Ji,{part:c,playLabel:i,pauseLabel:a},p);case"file":return n.jsxRuntimeExports.jsx("span",{className:s.chip,title:c.name,children:c.name},p);case"skill":return n.jsxRuntimeExports.jsx("span",{className:s.chip,children:c.name},p);default:return null}})})};function Yi(t){if(!t||typeof t!="object")return null;const e=t;switch(e.type){case"text":return typeof e.text=="string"?{type:"text",text:e.text}:null;case"image":return typeof e.file_id=="string"&&e.file_id?{type:"image",file_id:e.file_id,mime:e.mime??"",name:e.name??"image"}:null;case"audio":return typeof e.file_id=="string"&&e.file_id?{type:"audio",file_id:e.file_id,mime:e.mime??"",name:e.name??"audio"}:null;case"file":return typeof e.file_id=="string"&&e.file_id?{type:"file",file_id:e.file_id,mime:e.mime??"",name:e.name??"file"}:null;case"skill":return typeof e.id=="string"&&e.id&&typeof e.name=="string"?{type:"skill",skill_type:e.skill_type==="domain"?"domain":"skill",id:e.id,name:e.name}:null;default:return null}}function Xi(t){if(t==null||typeof t!="object")return;const e=t.parts;if(!Array.isArray(e)||e.length===0)return;const s=[];for(const r of e){const i=Yi(r);i&&s.push(i)}return s.length>0?s:void 0}function Qi(t){return((t==null?void 0:t.length)??0)>0}exports.AIChatFloatButton=Pr;exports.Actions=Rs;exports.AdminGuard=ys;exports.AllLangUIConfig=jt;exports.Avatar=pt;exports.AvatarUpload=nn;exports.ChatComposer=Ui;exports.ChatMessageActions=ei;exports.ChatPartBody=Gi;exports.ClassicLayout=Ur;exports.DeferredRender=wn;exports.DynamicIcon=hs;exports.EzFileImage=Ki;exports.HITLCard=Js;exports.HeaderDropdown=Ae;exports.InboxDropdown=kr;exports.JsonBlock=vn;exports.JsonSchemaConfigForm=Ss;exports.JsonSchemaConfigFormItem=Ts;exports.LabelCreater=Es;exports.LanguageSwitch=jr;exports.Loading=ze;exports.MixLayout=as;exports.OrganizationSwitcher=Er;exports.PermissionGuard=vt;exports.PrivateRoute=mr;exports.ProfileBasic=Ns;exports.ProfileMFA=Is;exports.ProfilePassword=Cs;exports.ProfileSessions=Ms;exports.RateLimitOverrideForm=Vs;exports.ResizeDivider=Cr;exports.SavedSecretInput=_s;exports.SearchPalette=js;exports.SearchTrigger=xs;exports.Table=ws;exports.TaskListDropdown=wr;exports.TaskLogViewer=Us;exports.ThemeSwitch=Sr;exports.TopnavLayout=rs;exports.UserAuditLogs=zs;exports.WorkspaceLayout=ts;exports.buildClassicMenuItems=xn;exports.buildTopnavMenuItems=Yr;exports.buildWorkspaceMenuItems=Kr;exports.clearSentDraft=fi;exports.deriveContent=oi;exports.ezFileDomPurifyConfig=Pn;exports.filterVisibleMenuRoutes=dn;exports.getIconByName=wt;exports.headerActionKeys=ds;exports.newId=xe;exports.parseSkillNodeId=Fe;exports.partsFromMetadata=Xi;exports.rawValueToPayload=Fs;exports.resolveLayoutPreset=cs;exports.setDomainChips=hi;exports.toJsonPayload=bn;exports.userBubbleHasParts=Qi;
