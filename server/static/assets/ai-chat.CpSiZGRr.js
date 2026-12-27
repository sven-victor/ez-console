var Dt=Object.defineProperty;var Ht=(r,s,u)=>s in r?Dt(r,s,{enumerable:!0,configurable:!0,writable:!0,value:u}):r[s]=u;var xe=(r,s,u)=>Ht(r,typeof s!="symbol"?s+"":s,u);import{u as Ze,r as m,a3 as $t,d as X,j as p,B as Ce,bt as et,S as pe,bi as Pt,bm as zt,v as tt,a as nt,bu as Nt,C as He,ew as Bt,ex as qt,ey as Kt,D as Vt,c2 as Ot,ez as Ut,b as Xt,b_ as $e,O as Wt,az as st,w as Gt}from"./vendor.DGdu1418.js";import{a as q}from"./index.Dyq6e_Ma.js";import{d as Jt,b as Yt,n as Qt}from"./contexts.tcpiIyy5.js";import{F as Pe,G as Zt,K as ot,N as en,Q as tn,V as nn,X as sn,Y as on,Z as at,_ as rt,$ as an,a0 as rn,a1 as ln}from"./components.CkpeOlg7.js";import{u as cn,a as un,C as dn,b as fn,c as mn,X as it,F as pn,A as gn,M as hn,d as bn}from"./ant-design-x.CyLSKnGq.js";import{a as yn,o as _n}from"./highlighter.CuVVANBz.js";import"./vite.CnSqVV0U.js";import"./lodash.Bb75kzRV.js";import"./highlight.DHmnecVl.js";import"./ai.D3-5bdHo.js";import"./client.BhIKjSh3.js";import"./base.BpyohuVF.js";import"./authorization.BGjcDxUr.js";import"./inbox.iB_3SLAR.js";import"./mcp.CglD8e-9.js";import"./oauth.DdihvRvC.js";import"./search.B0l4HyC1.js";import"./system.ZyQrekYj.js";import"./tasks.DHrgx69G.js";import"./search_context.CmY9Y8wM.js";import"./nav_index.C0wUhl8H.js";import"./merge.CGh6RPME.js";import"./recent.DusS36Qv.js";import"./registry.BwwbFytE.js";import"./ai-chat-layout.BLIVhZ_0.js";import"./mermaid.Br3dVhQa.js";import"./refractor.CuQZ6Zca.js";const ft=Xt(({token:r,css:s})=>({layoutSelector:s`
      flex: none;
    `,layoutSelectorDraggable:s`
      cursor: grab;
      touch-action: none;
    `,siderLayout:s`
      width: 100%;
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      background: ${r.colorBgContainer};
      font-family: AlibabaPuHuiTi, ${r.fontFamily}, sans-serif;
    `,classicLayout:s`
      width: 100%;
      max-width: 100%;
      min-width: 0;
      height: 70vh;
      display: flex;
      overflow: hidden;
      background: ${r.colorBgContainer};
      font-family: AlibabaPuHuiTi, ${r.fontFamily}, sans-serif;
    `,sider:s`
      background: ${r.colorBgLayout}80;
      width: 280px;
      height: 100%;
      display: flex;
      flex-direction: column;
      padding: 0 12px;
      box-sizing: border-box;
    `,logo:s`
      display: flex;
      align-items: center;
      justify-content: start;
      padding: 0 24px;
      box-sizing: border-box;
      gap: 8px;
      margin: 24px 0;

      span {
        font-weight: bold;
        color: ${r.colorText};
        font-size: 16px;
      }
    `,addBtn:s`
      background: #1677ff0f;
      border: 1px solid #1677ff34;
      height: 40px;
    `,conversationsSpin:s`
      height: 100%;
      overflow-y: auto;
    `,conversations:s`
      flex: 1;
      overflow-y: auto;
      margin-top: 12px;
      padding: 0;

      .ant-conversations-list {
        padding-inline-start: 0;
      }
    `,siderFooter:s`
      border-top: 1px solid ${r.colorBorderSecondary};
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    `,chat:s`
      height: 100%;
      flex: 1 1 auto;
      width: auto;
      min-width: 0;
      overflow: hidden;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      padding-block: ${r.paddingSM}px ${r.paddingLG}px;
      gap: 16px;
    `,chatPrompt:s`
      .ant-prompts-label {
        color: #000000e0 !important;
      }
      .ant-prompts-desc {
        color: #000000a6 !important;
        width: 100%;
      }
      .ant-prompts-icon {
        color: #000000a6 !important;
      }
    `,chatList:s`
      flex: 1;
      min-width: 0;
      overflow: auto;
      .ant-spin-nested-loading{
        height: 100%;
        .ant-spin-container{
          height: 100%;
        }
      }
      .ant-bubble-list{
        .ant-bubble {
          max-width: 100%;
        }
        .ant-bubble-body,
        .ant-bubble-content {
          max-width: 100%;
          min-width: 0;
        }
        .ant-bubble-content {
          overflow-x: auto;
        }
        .ant-bubble-content .x-markdown,
        .ant-bubble-content .ant-codeHighlighter,
        .ant-bubble-content .ant-mermaid,
        .ant-bubble-content pre {
          max-width: 100%;
          min-width: 0;
        }
        .ant-bubble-content .ant-codeHighlighter-code,
        .ant-bubble-content pre,
        .ant-bubble-content .ant-codeHighlighter pre {
          overflow-x: auto;
        }
        .ant-bubble.ant-bubble-start{
          padding-inline-end: 10%;
        }
        /* Live SSE bubbles shrink to text. Stretch the body when HITL cards are in the footer. */
        .ant-bubble.ant-bubble-start:has(.hitl-card-stack) .ant-bubble-body {
          width: 100%;
          max-width: 100%;
        }
        .ant-bubble.ant-bubble-start .ant-bubble-footer:has(.hitl-card-stack),
        .ant-bubble.ant-bubble-start:has(.chat-message-actions.has-tools) .ant-bubble-body,
        .ant-bubble.ant-bubble-start .ant-bubble-footer:has(.chat-message-actions.has-tools) {
          width: 100%;
          max-width: 100%;
        }
        .ant-bubble-end .ant-bubble-footer {
          display: flex;
          justify-content: flex-end;
        }
        .ant-bubble .ant-bubble-footer {
          margin-block-start: 0;
        }
        .ant-bubble{
          padding-block: 8px;
        }
      }
      .ant-bubble-content > .x-markdown > pre{
        margin-top: 16px;
        margin-bottom: 11px;
        code{
          padding: 0px;
        }
      }
      .ant-bubble-end{
        .ant-bubble-content{
          background-color: rgb(22 119 255 / 15%);
        }
      }
      .ant-bubble-list-autoscroll{
        flex-direction: column-reverse;
      }
      .ant-bubble-content-updating {
        background-image: linear-gradient(90deg, #ff6b23 0%, #af3cb8 31%, #53b6ff 89%);
        background-size: 200% 2px;
        background-repeat: no-repeat;
        background-position: 0% 100%;
        animation: loading-line 2s linear infinite;
      }

      @keyframes loading-line {
        from {
          background-position: 0% 100%;
        }
        to {
          background-position: 100% 100%;
        }
      }
    `,loadingMessage:s`
      background-image: linear-gradient(90deg, #ff6b23 0%, #af3cb8 31%, #53b6ff 89%);
      background-size: 100% 2px;
      background-repeat: no-repeat;
      background-position: bottom;
    `,placeholder:s`
      padding-top: 32px;
    `,skillsSelect:s`
      width: 100%;
      max-width: min(95%, 700px);
      margin: 0 20px;
    `,sender:s`
      width: 100%;
      max-width: min(90%, 700px);
      margin: 0 auto;
    `,speechButton:s`
      font-size: 18px;
      color: ${r.colorText} !important;
    `,senderPrompt:s`
      width: 100%;
      max-width: 700px;
      margin: 0 auto;
      color: ${r.colorText};
    `}));function xn(r){if(r==null||typeof r!="object")return;const s=r;if(typeof s.tool_call_id!="string"||s.tool_call_id===""||s.kind!=="approval"&&s.kind!=="choice"||s.status!=="pending"&&s.status!=="decided"&&s.status!=="abandoned"||typeof s.title!="string"||typeof s.tool_name!="string"||!Array.isArray(s.options))return;const u=[];for(const i of s.options){if(i==null||typeof i!="object")continue;const c=i;typeof c.id!="string"||typeof c.label!="string"||u.push({id:c.id,label:c.label,description:typeof c.description=="string"?c.description:"",primary:c.primary===!0})}let o="";if(typeof s.arguments=="string")o=s.arguments;else if(s.arguments!=null)try{o=JSON.stringify(s.arguments)}catch{o=""}return{tool_call_id:s.tool_call_id,kind:s.kind,title:s.title,tool_name:s.tool_name,arguments:o,description:"",options:u,status:s.status,selected_option_id:typeof s.selected_option_id=="string"?s.selected_option_id:""}}function lt(r){const s=r;if(s==null||typeof s!="object")return;const u=s.hitl_cards;if(!Array.isArray(u))return;const o=[];for(const i of u){const c=xn(i);c&&o.push(c)}return o.length>0?o:void 0}function mt(r){return!!(r!=null&&r.some(s=>s.status==="pending"))}function ke(r){return(r??[]).filter(s=>s.status==="pending")}function Cn(r,s){var i;if(!mt(s))return;const u=new Set(s.map(c=>c.tool_call_id)),o=[];for(const c of r??[]){const g=(i=c==null?void 0:c.function)==null?void 0:i.name;!(c!=null&&c.id)||!g||!g.startsWith("ui_")||g==="ui_choose"||u.has(c.id)||o.push({id:c.id,name:g,arguments:typeof c.function.arguments=="string"?c.function.arguments:"",hitlFromHistory:!0})}return o.length>0?o:void 0}function pt(r){return!!r&&(r==="ui_choose"||r.startsWith("ui_"))}function gt(r){return!!r&&r.kind==="approval"&&r.status==="decided"&&r.selected_option_id==="approve"}function ct(r,s){const u=new Set(s),o=[];for(const i of r??[])!u.has(i.tool_call_id)||!gt(i)||!i.tool_name||o.push({id:i.tool_call_id,name:i.tool_name,arguments:i.arguments||"",status:"completed"});return o}function vn(r,s){var i,c;const u=new Map((s??[]).map(g=>[g.tool_call_id,g])),o=[];for(const g of r??[]){const S=(i=g==null?void 0:g.function)==null?void 0:i.name;if(!(g!=null&&g.id)||!S||pt(S))continue;const K=u.get(g.id);K&&!gt(K)||o.push({id:g.id,name:S,arguments:typeof((c=g.function)==null?void 0:c.arguments)=="string"?g.function.arguments:"",status:"completed",title:g.title||void 0})}return o}function wn(r){var u,o;const s=[];for(const i of r??[]){const c=(u=i==null?void 0:i.function)==null?void 0:u.name;if(!(i!=null&&i.id)||!c||pt(c))continue;const g=i.status==="pending"||i.status==="running"||i.status==="failed"||i.status==="completed"?i.status:"running";s.push({id:i.id,name:c,arguments:typeof((o=i.function)==null?void 0:o.arguments)=="string"?i.function.arguments:"",status:g,title:i.title||void 0})}return s}function we(r,s){const u=[...r??[]];for(const o of s){const i=u.findIndex(c=>c.id===o.id);i>=0?u[i]={...u[i],...o,arguments:o.arguments||u[i].arguments,title:o.title||u[i].title}:u.push(o)}return u}function kn(r,s){if(!(r!=null&&r.length)||!(s!=null&&s.length))return r;const u=new Set(s.map(i=>i.tool_call_id)),o=r.filter(i=>!u.has(i.id));return o.length>0?o:void 0}function Sn(r){return{nodes:r.nodes.map(s=>({...s})),attachments:r.attachments.map(s=>({...s}))}}function ut(r){if(r)for(const s of r.attachments)s.previewUrl&&URL.revokeObjectURL(s.previewUrl)}let me=!1;const ht={onChunk:r=>{}};function In(r,s,u){r(s,o=>{var i;return{message:{...o.message,hitlCards:(i=o.message.hitlCards)==null?void 0:i.map(c=>u.includes(c.tool_call_id)&&c.status!=="abandoned"?{...c,status:"pending",selected_option_id:""}:c)}}})}class bt extends Error{constructor(u,o,i){super(u);xe(this,"buffer");xe(this,"code");this.buffer=o,this.code=i}}function jn(r){if(r==null||typeof r!="object")return!1;const s=r;if(s.name==="AbortError")return!0;const u=typeof s.message=="string"?s.message:"";return/aborted/i.test(u)||/BodyStreamBuffer/i.test(u)}class Rn extends gn{constructor(){super(...arguments);xe(this,"conversationKey","")}transformParams(u,o){if(typeof u!="object")throw new Error("requestParams must be an object");return{...(o==null?void 0:o.params)||{},...u||{}}}transformLocalMessage({content:u,parts:o}){return{content:u??"",role:"user",...o&&o.length>0?{parts:o}:{}}}transformMessage(u){const{originMessage:o,chunk:i,status:c}=u||{};if(!i)return{...o,content:(o==null?void 0:o.content)||"",role:"assistant",status:c};c==="updating"&&ht.onChunk(this.conversationKey);let g;try{g=JSON.parse(i.data)}catch{return{...o,content:(o==null?void 0:o.content)||"",role:"assistant",status:c}}const S=g.message_id===(o==null?void 0:o.messageId)?`${(o==null?void 0:o.content)||""}${g.content||""}`:g.content||"";switch(g.event_type){case"tool_call":return{...o,content:S,role:"assistant",messageId:g.message_id,toolCalls:me?we(o==null?void 0:o.toolCalls,wn(g.tool_calls)):o==null?void 0:o.toolCalls,status:c};case"content":return{...o,content:S,role:"assistant",messageId:g.message_id,status:c};case"error":return{...o,content:S,role:"assistant",error:g.content,messageId:g.message_id,status:c};case"client_tool_pending":return{...o,content:S||"",role:"assistant",pendingClientToolCalls:g.client_tool_calls,messageId:g.message_id,status:c};case"hitl_pending":return{...o,content:S||"",role:"assistant",pendingClientToolCalls:g.client_tool_calls,hitlCards:g.hitl_cards,toolCalls:kn(o==null?void 0:o.toolCalls,g.hitl_cards),messageId:g.message_id,status:c};default:return{...o,content:S||(o==null?void 0:o.content)||"",role:"assistant",messageId:g.message_id||(o==null?void 0:o.messageId),status:c}}}}const dt=new Map,Tn=r=>{let s=dt.get(r);return s||(s=new Rn({request:mn(`/api/ai/chat/sessions/${r}`,{manual:!0,middlewares:{onRequest:async(u,o)=>{const i=localStorage.getItem("orgID"),{sessionId:c}=o.params??{},g={...o.headers,"Accept-Language":localStorage.getItem("i18nextLng")||"en-US",Authorization:`Bearer ${localStorage.getItem("token")}`,...i?{"X-Scope-OrgID":i}:{}};return[c?`/api/ai/chat/sessions/${c}`:u,{...o,headers:g}]},onResponse:async u=>{if(u.ok)return u;let o=`Fetch failed with status ${u.status}`,i;try{const c=await u.clone().json();typeof c.err=="string"&&c.err&&(o=c.err),typeof c.code=="string"&&(i=c.code)}catch{}throw i==="E4001"?new bt(o,[],i):new Error(o)}}})}),dt.set(r,s)),s.conversationKey=r,s},An=r=>{var g;const{className:s,children:u}=r,o=((g=s==null?void 0:s.match(/language-(\w+)/))==null?void 0:g[1])||"",{isDarkMode:i}=Gt(),c=i?yn:_n;return typeof u!="string"?null:o==="mermaid"?p.jsx(hn,{children:u}):p.jsx(bn,{highlightProps:{style:{...c,'pre[class*="language-"]':{...c['pre[class*="language-"]'],margin:0,borderRadius:0}}},lang:o,children:u})},Ln=Wt.createContext({});function ve(r){if(!r||r.length===0)return[];const s=new Set,u=[];for(const o of r){const i=o.trim();!i||s.has(i)||(s.add(i),u.push(i))}return u}const En=({bubble:r={},messages:s,loading:u,onSendMessage:o,hitlSubmitting:i,onHITLSelect:c,showToolCalls:g=!1})=>{const{styles:S}=ft(),[K,Se]=m.useState({}),k=m.useMemo(()=>{const _={code:An,img:on};if(!r.components)return _;const v={..._};for(const A in r.components){const w=r.components[A];if(typeof w=="string"){v[A]=w;continue}v[A]=M=>p.jsx(w,{...M,onSendMessage:o})}return v},[o,r.components]),{contentRender:ee=(_,v,A,w)=>v.role==="user"&&rt(w==null?void 0:w.parts)?p.jsx(an,{parts:w.parts,components:k}):_?p.jsx(it,{paragraphTag:"div",content:_,components:k,dompurifyConfig:at,...v.role==="user"?{config:{breaks:!0}}:{}}):null,footerRender:V=({message:_})=>{if(_.error)return p.jsx("div",{children:p.jsx(it,{content:_.error,components:k,dompurifyConfig:at})})}}=r,W=m.useMemo(()=>(s||[]).map(_=>{const v=ke(_.message.hitlCards);return{..._.message,key:_.id,...v.length?{variant:"borderless",styles:{..._.message.content?{}:{content:{display:"none"}},body:{width:"100%",maxWidth:"100%"},footer:{width:"100%"}}}:{},contentRender:(A,w)=>ee(A,{...w,role:_.message.role},o,_.message),footer:(A,w)=>{const M=V==null?void 0:V(_,w,o),G=g&&_.message.role==="assistant"?_.message.toolCalls??[]:[],J=_.message.content||"",te=_.status==="loading"||_.status==="updating",h=J||G.length>0?p.jsx(rn,{text:J,tools:G,live:te,align:_.message.role==="user"?"end":"start"},te?"live":"settled"):null;if(!v.length)return!h&&!M?void 0:p.jsxs(st,{vertical:!0,gap:8,style:{width:G.length>0?"100%":void 0},children:[h,M]});const Y=(i==null?void 0:i.messageId)===_.id;return p.jsxs(st,{className:"hitl-card-stack",vertical:!0,gap:8,style:{width:"100%"},children:[h,M||null,v.map(D=>{const ge=`${_.id}:${D.tool_call_id}`,O=K[ge]||D.selected_option_id;return p.jsx(ln,{card:O&&O!==D.selected_option_id?{...D,selected_option_id:O}:D,submitting:Y,onSelect:Y?void 0:N=>{Se(Ie=>({...Ie,[ge]:N})),c==null||c(_.id,D.tool_call_id,N)}},D.tool_call_id)})]})}}}).filter(_=>{var v;return _.content||rt(_.parts)||ke(_.hitlCards).length||g&&(((v=_.toolCalls)==null?void 0:v.length)??0)>0}),[s,ee,V,o,i,c,K,g]);return p.jsx("div",{className:S.chatList,children:p.jsx(pe,{spinning:u,children:p.jsx(pn.List,{items:W,style:{height:"100%",paddingInline:"16px"},roles:{assistant:{placement:"start",loadingRender:()=>p.jsx(pe,{size:"small"})},user:{placement:"end"}},role:{assistant:{placement:"start",loadingRender:()=>p.jsx(pe,{size:"small"})},user:{placement:"end"}}})})})},is=({bubble:r={},ephemeralSystemPrompts:s,clientTools:u,defaultSkillDomains:o})=>{var Je,Ye,Qe;const{layout:i,setVisible:c,setLayout:g,onCallAI:S,activeConversationKey:K,setActiveConversationKey:Se,conversations:k,fetchConversationsLoading:ee,getEphemeralSystemPrompts:V,getClientTools:W,registerGlobalAI:_}=Jt(),{t:v}=Ze("ai"),{t:A}=Ze("common"),{styles:w}=ft(),{siteConfig:M}=Yt(),G=(M==null?void 0:M.show_tool_calls)??!1;me=G;const J=e=>({key:e.id,label:e.title,group:$e(e.start_time).isSame($e(),"day")?v("chat.today"):$e(e.start_time).format("YYYY-MM-DD")}),{conversations:te,activeConversationKey:h,setActiveConversationKey:Y,addConversation:D,setConversations:ge,getConversation:O,setConversation:N,removeConversation:Ie,getMessages:yt}=cn({defaultActiveConversationKey:K,defaultConversations:(k==null?void 0:k.map(e=>J(e)))||[]});m.useEffect(()=>{Se(h)},[h]);const{message:Q}=$t.useApp(),je=(o==null?void 0:o.join("\0"))??"",ne=m.useMemo(()=>ve(je?je.split("\0"):[]),[je]),Re=(s==null?void 0:s.join("\0"))??"",Te=m.useMemo(()=>ve(Re?Re.split("\0"):[]),[Re]);m.useEffect(()=>{if(!(Te.length===0&&!(u!=null&&u.length)))return _({ephemeralSystemPrompts:Te,tools:u})},[Te,u,_]);const[se,Z]=m.useState(()=>({nodes:Pe([{type:"text",id:Zt(),text:""}],ne),attachments:[]}));m.useEffect(()=>{Z(e=>{const t=Pe(e.nodes,ne);return t===e.nodes?e:{...e,nodes:t}})},[ne]);const oe=m.useMemo(()=>{const e=[];for(const t of se.nodes){if(t.type!=="skill")continue;const n=ot(t.id);n&&e.push({type:n.type,value:n.value})}return e},[se.nodes]),{data:ze}=X(()=>q.system.listSkillDomains()),{data:U}=X(()=>q.system.listSkills({current:1,page_size:500})),_t=m.useMemo(()=>((U==null?void 0:U.data)??[]).map(e=>({id:e.id,name:e.name})),[U]),xt=m.useMemo(()=>{const e=new Set;for(const t of ze??[])t&&e.add(t);for(const t of ne)e.add(t);for(const t of oe)t.type==="domain"&&t.value&&e.add(t.value);return[...e]},[ze,ne,oe]),[Ne,Be]=m.useState({});m.useEffect(()=>{k!=null&&k.length&&Be(e=>{let t=!1;const n={...e};for(const a of k)!a.id||!a.model_id||n[a.id]===a.model_id||(n[a.id]=a.model_id,t=!0);return t?n:e})},[k]);const he=m.useMemo(()=>{var e;return h?Ne[h]??((e=k==null?void 0:k.find(t=>t.id===h))==null?void 0:e.model_id)??"":""},[h,Ne,k]),{data:ae}=X(()=>q.ai.getAiModel({id:he}),{ready:he!=="",refreshDeps:[he]}),Ct=ae&&ae.id===he?{image_in:((Je=ae.capabilities)==null?void 0:Je.image_in)===!0,audio_in:((Ye=ae.capabilities)==null?void 0:Ye.audio_in)===!0,document_in:((Qe=ae.capabilities)==null?void 0:Qe.document_in)===!0}:{image_in:!1,audio_in:!1,document_in:!1},[re,qe]=m.useState(),L=m.useRef(null),{onRequest:H,messages:b,isRequesting:ie,abort:vt,onReload:wt,setMessages:le,setMessage:$}=un({provider:Tn(h),conversationKey:h,defaultMessages:[],requestPlaceholder:()=>({content:A("loading"),role:"assistant"}),requestFallback:(e,{error:t})=>{if(jn(t))return{content:"",role:"assistant"};if(t instanceof bt){const n=L.current;return n&&t.code==="E4001"&&(n.earlyError=t.message),{content:t.buffer.join(""),role:"assistant",error:t.message}}return{content:`${t}`,role:"assistant"}}}),P=m.useCallback(()=>{const e={domains:oe.filter(a=>a.type==="domain").map(a=>a.value),skill_ids:oe.filter(a=>a.type==="skill").map(a=>a.value)},t=ve(V());t.length>0&&(e.ephemeral_system_prompts=t);const n=W();return n.length>0&&(e.client_tools=n.map(a=>({name:a.name,description:a.description,parameters:a.parameters}))),e},[oe,V,W]),kt=m.useRef(new Map),Ae=m.useRef(new Map),ce=m.useRef(h);ce.current=h;const j=m.useRef(!1),B=m.useRef(!1),Le=m.useRef(0),I=m.useRef(null),T=m.useRef(null),Ke=m.useRef(()=>{}),ue=m.useRef(null),[z,E]=m.useState(null);ht.onChunk=e=>{const t=T.current;t&&t.conversationId===e&&(t.streamStarted=!0);const n=ue.current;n&&n.conversationId===e&&(n.streamStarted=!0);const a=L.current;a&&a.conversationId===e&&(a.streamStarted=!0)};const be=m.useCallback(async e=>{const t=[],n=W();for(const a of e){if(a.name==="ui_choose")continue;const d=n.find(l=>l.name===a.name);if(!d){t.push({tool_call_id:a.id,content:JSON.stringify({error:`Client tool "${a.name}" is not available on the current page`,available_tools:n.map(l=>l.name)})});continue}try{const l=await Promise.resolve(d.handler(a.arguments));t.push({tool_call_id:a.id,content:l!=null&&l.trim()?l:JSON.stringify({ok:!0})})}catch(l){const f=l instanceof Error?l.message:String(l);t.push({tool_call_id:a.id,content:JSON.stringify({error:f})})}}return t},[W]),ye=m.useCallback((e,t)=>{const n=Ae.current.get(e);if(n&&n.calls===t)return n.promise;const a=be(t);return Ae.current.set(e,{calls:t,promise:a}),a},[be]),_e=m.useCallback(e=>{e&&Ae.current.delete(e)},[]),Ve=m.useCallback(async e=>{if(e.filter(a=>a.name!=="ui_choose").length===0)return;const n=await be(e);H({content:"",client_tool_results:n,...P()})},[be,H,P]),Ee=m.useCallback(()=>{const e=I.current;!e||e.streamRequested||e.posted||(Le.current+=1,I.current=null,j.current=!1,B.current=!1,T.current=null,E(null),e.revert())},[]),Oe=m.useCallback(async(e,t,n,a)=>{if(j.current)return;const d=++Le.current,l=ce.current;if(!l){E(null);return}const f=n.map(C=>C.tool_call_id),y=()=>In($,e,f),x={generation:d,streamRequested:!1,posted:!1,revert:y};I.current=x,j.current=!0;try{let C=[];if(t!=null&&t.length&&(C=await ye(l,t)),Le.current!==d||ce.current!==l){I.current===x&&(I.current=null,j.current=!1,B.current=!1,T.current=null,E(null),y());return}T.current={conversationId:l,messageId:e,decisionIDs:f,streamStarted:!1,reconciling:!1,submit:a},x.posted=!0,H({content:"",...C.length>0?{client_tool_results:C}:{},hitl_decisions:n,...P()})}catch{const C=T.current;if(x.posted&&C&&I.current===x){C.reconciling||(C.reconciling=!0,Ke.current(C));return}T.current=null,I.current===x&&(I.current=null),j.current=!1,B.current=!1,E(null),y()}},[ye,H,P,$]),de=m.useCallback(()=>{const e=ce.current,t=le;let n=[],a;if(t(d=>{var y;n=[],a=(y=d[d.length-1])==null?void 0:y.id;let l=!1;const f=d.map(x=>{const C=x.message.hitlCards;return C!=null&&C.some(F=>F.status==="pending")?(l=!0,n.push({id:x.id,cards:C}),{...x,message:{...x.message,hitlCards:C.map(F=>F.status==="pending"?{...F,status:"abandoned"}:F)}}):x});return l?f:d}),e&&n.length>0){const d=n;ue.current={conversationId:e,afterMessageId:a,streamStarted:!1,restore:()=>{t(l=>l.map(f=>{const y=d.find(x=>x.id===f.id);return y?{...f,message:{...f.message,hitlCards:y.cards}}:f}))}}}E(null)},[le]),St=m.useCallback((e,t,n)=>{if(z||j.current)return;let a;if(!$(e,f=>{const y=f.message.hitlCards,x=y==null?void 0:y.find(R=>R.tool_call_id===t);if(!y||!x||x.status!=="pending")return{};const C=y.map(R=>R.tool_call_id===t?{...R,selected_option_id:n}:R),F=C.filter(R=>R.status==="pending");return F.length>0&&F.every(R=>R.selected_option_id)&&(a={calls:f.message.pendingClientToolCalls,decisions:F.map(R=>({tool_call_id:R.tool_call_id,option_id:R.selected_option_id}))}),{message:{...f.message,hitlCards:C}}})||!a)return;const l={messageId:e,toolCallId:t,optionId:n};E(l),Oe(e,a.calls,a.decisions,l)},[z,$,Oe]);m.useEffect(()=>{const e=I.current;e&&!e.streamRequested&&Ee();const t=T.current;if(t&&h===t.conversationId&&!t.streamStarted){j.current=!0,E(t.submit);return}(!t||t.conversationId!==h)&&(j.current=!1),E(null)},[h,Ee]),m.useEffect(()=>{const e=I.current;if(ie){e&&(e.streamRequested=!0),(e||j.current)&&(B.current=!0);return}B.current&&(B.current=!1,j.current=!1)},[ie]);const Ue=m.useCallback(e=>{e.streamStarted=!0,$(e.messageId,t=>{var d;const n=(d=t.message.hitlCards)==null?void 0:d.map(l=>e.decisionIDs.includes(l.tool_call_id)&&l.status==="pending"?{...l,status:"decided"}:l),a=me?ct(n,e.decisionIDs):[];return{message:{...t.message,hitlCards:n,...a.length?{toolCalls:we(t.message.toolCalls,a)}:{}}}}),_e(e.conversationId),T.current=null,I.current=null,j.current=!1,B.current=!1,E(null)},[_e,$]),Xe=m.useCallback(()=>{T.current=null,I.current=null,j.current=!1,B.current=!1,E(null)},[]),Fe=m.useCallback(async e=>{let t=null;try{const n=await q.ai.getChatSession({sessionId:e.conversationId});t=new Map;for(const a of n.messages??[])for(const d of lt(a.metadata)??[])t.set(d.tool_call_id,d)}catch{t=null}if(ce.current!==e.conversationId||T.current!==e){e.reconciling=!1;return}$(e.messageId,n=>{var l;const a=(l=n.message.hitlCards)==null?void 0:l.map(f=>{if(!e.decisionIDs.includes(f.tool_call_id)||f.status==="abandoned")return f;const y=t==null?void 0:t.get(f.tool_call_id);return(y==null?void 0:y.status)==="pending"?{...y,status:"pending",selected_option_id:""}:y||{...f,status:"decided"}}),d=me?ct(a,e.decisionIDs):[];return{message:{...n.message,hitlCards:a,...d.length?{toolCalls:we(n.message.toolCalls,d)}:{}}}}),Xe()},[Xe,$]);Ke.current=e=>{Fe(e)},m.useEffect(()=>{const e=T.current;if(!e||!(b!=null&&b.length)||h!==e.conversationId)return;const t=b.findIndex(a=>a.id===e.messageId);if(t<0)return;const n=[...b.slice(t+1)].reverse().find(a=>a.message.role==="assistant");if(n){if(n.status==="updating"||e.streamStarted||n.status==="success"){Ue(e);return}n.status==="loading"||n.status==="local"||e.reconciling||(e.reconciling=!0,Fe(e))}},[b,h,Ue,Fe]),m.useEffect(()=>{const e=ue.current;if(!e||!(b!=null&&b.length)||h!==e.conversationId||e.afterMessageId!==void 0&&!b.some(a=>a.id===e.afterMessageId))return;const t=e.afterMessageId===void 0?-1:b.findIndex(a=>a.id===e.afterMessageId),n=[...b.slice(t+1)].reverse().find(a=>a.message.role==="assistant");if(n&&!((n.status==="loading"||n.status==="local")&&!e.streamStarted)){if(n.status==="updating"||n.status==="success"||e.streamStarted){ue.current=null,_e(e.conversationId);return}ue.current=null,e.restore()}},[b,h,_e]),m.useEffect(()=>{const e=L.current;if(!e||e.waitSession||!(b!=null&&b.length)||e.conversationId&&h!==e.conversationId)return;const t=e.afterLocalMessageId===void 0?-1:b.findIndex(f=>f.id===e.afterLocalMessageId),n=b.slice(t+1),a=[...n].reverse().find(f=>f.message.role==="user"&&f.status==="local"),d=[...n].reverse().find(f=>f.message.role==="assistant");if(!d||(d.status==="loading"||d.status==="local")&&!e.streamStarted)return;if(d.status==="updating"||d.status==="success"||e.streamStarted){ut(e.draft),L.current=null;return}if(d.status!=="error"&&!e.earlyError)return;const l=e.earlyError||(typeof d.message.error=="string"?d.message.error:"")||d.message.content;l&&Q.error(l),Z(e.draft),le(f=>{const y=new Set;return a&&y.add(a.id),y.add(d.id),f.filter(x=>!y.has(x.id))}),L.current=null},[b,h,Q,le]),m.useEffect(()=>{var a;if(ie||!(b!=null&&b.length)||!h)return;const e=b[b.length-1],t=(a=e==null?void 0:e.message)==null?void 0:a.pendingClientToolCalls;if(!(t!=null&&t.length))return;const n=kt.current;if(n.get(h)!==t){if(n.set(h,t),mt(e.message.hitlCards)){t.every(d=>d.hitlFromHistory)||ye(h,t);return}Ve(t)}},[ie,b,h,ye,Ve]);const{run:It,loading:jt}=X(async e=>await q.ai.getChatSession({sessionId:e}),{manual:!0,onError:()=>{Q.error(v("chat.fetchConversationFailed",{defaultValue:"Failed to fetch conversation"}))},onSuccess:e=>{var d;if(b&&b.length>0&&(b[b.length-1].status==="loading"||b.length>e.messages.length))return;const t=[];let n={id:"",message:{content:"",role:"assistant"},status:"success"};const a=()=>{var y;const l=ke(n.message.hitlCards),f=n.message.toolCalls??[];n.message.content.length===0&&!l.length&&f.length===0||t.push({id:n.id,message:{content:n.message.content,role:n.message.role,...f.length?{toolCalls:f}:{},...l.length?{hitlCards:l}:{},...l.length&&((y=n.message.pendingClientToolCalls)!=null&&y.length)?{pendingClientToolCalls:n.message.pendingClientToolCalls}:{}},status:n.status})};for(const l of e.messages)switch(l.role){case"assistant":n.status=l.status==="completed"&&n.status==="success"?"success":"error",n.message.role="assistant",n.id!==l.id&&l.content&&(n.message.content=l.content),n.id=l.id;{const f=lt(l.metadata),y=me?vn(l.tool_calls,f):[];if(y.length&&(n.message.toolCalls=we(n.message.toolCalls,y)),f!=null&&f.length){n.message.hitlCards=[...n.message.hitlCards??[],...f];const x=Cn(l.tool_calls,f);x!=null&&x.length&&(n.message.pendingClientToolCalls=[...n.message.pendingClientToolCalls??[],...x])}}break;case"user":(n.message.content.length>0||ke(n.message.hitlCards).length||(((d=n.message.toolCalls)==null?void 0:d.length)??0)>0)&&(a(),n={id:"",message:{content:"",role:"assistant"},status:"success"});{const f=en(l.metadata);t.push({id:l.id,message:{content:l.content,role:l.role,...f?{parts:f}:{}},status:l.status==="completed"?"success":"error"})}break}a(),le(t)}}),{run:fe,loading:Me}=X(async(e,t,n=!1,a,d,l)=>({session:await q.ai.createChatSession({title:v("chat.defaultConversationTitle"),model_id:"",messages:t||[],anonymous:n}),message:e,domains:a,skill_ids:d,parts:l}),{manual:!0,onError:()=>{Q.error(v("chat.createConversationFailed",{defaultValue:"Failed to create conversation"}));const e=L.current;e!=null&&e.waitSession&&(Z(e.draft),L.current=null)},onSuccess:({session:e,message:t,domains:n,skill_ids:a,parts:d})=>{e.id&&e.model_id&&Be(f=>f[e.id]===e.model_id?f:{...f,[e.id]:e.model_id}),D(J(e),"prepend"),Y(e.id);const l=L.current;l!=null&&l.waitSession&&(l.conversationId=e.id,l.waitSession=!1),(t!==void 0||d&&d.length>0)&&qe({message:t??"",sessionId:e.id,domains:n,skill_ids:a,parts:d})}}),We=m.useCallback((e,t)=>{if(z)return;const n=t==null?void 0:t.parts,a=n==null?void 0:n.some(f=>f.type==="image"||f.type==="audio"||f.type==="file");if(!e&&!a&&(!n||n.length===0))return;const d=P(),l={content:e,ephemeral_system_prompts:d.ephemeral_system_prompts,client_tools:d.client_tools,domains:(t==null?void 0:t.domains)??d.domains,skill_ids:(t==null?void 0:t.skillIds)??d.skill_ids,...n&&n.length>0?{parts:n}:{}};if(!h){fe(e,void 0,!1,l.domains,l.skill_ids,n);return}de(),H(l)},[z,P,h,de,H,fe]),Rt=e=>{!e||z||We(e)};m.useEffect(()=>{ge((k==null?void 0:k.map(e=>J(e)))||[])},[k]);const{run:Tt}=X(async e=>await q.ai.deleteChatSession({sessionId:e}),{manual:!0,onError(e,[t]){Q.error(v("chat.deleteConversationFailed",{defaultValue:"Failed to delete conversation"}));const n=O(t);n&&N(t,{...n,loading:!1})},onSuccess(e,[t]){Ie(t)}}),{run:At}=X(async e=>q.ai.generateChatSessionTitle({sessionId:e},{title:""}),{manual:!0,onSuccess:({title:e},[t])=>{const n=O(t);n&&N(t,{...n,title:e,loading:!1})},onError:(e,[t])=>{Q.error(v("chat.titleGenerationFailed",{defaultValue:"Failed to generate title: {{error}}",error:e.message||e}));const n=O(t);n&&N(t,{...n,loading:!1})}});m.useEffect(()=>{if(h&&(re==null?void 0:re.sessionId)===h){const{message:e,domains:t,skill_ids:n,parts:a}=re;setTimeout(()=>{de();const d=P();H({content:e,ephemeral_system_prompts:d.ephemeral_system_prompts,client_tools:d.client_tools,...t!==void 0?{domains:t}:{domains:d.domains},...n!==void 0?{skill_ids:n}:{skill_ids:d.skill_ids},...a&&a.length>0?{parts:a}:{}})},1e3),qe(void 0)}},[h,re,P,de,H]),m.useEffect(()=>{if(h){const e=yt(h);if(e&&e.length>0)return;It(h)}},[h]);const Ge=m.useRef(()=>{});Ge.current=(e,t)=>{const n=Qt(t),a=n.domains!==void 0?ve(n.domains):void 0;if(a!==void 0&&Z(d=>{const l=Pe(d.nodes,a);return l===d.nodes?d:{...d,nodes:l}}),n.newSession===!1&&h){if(z)return;de(),H({content:e,...P(),...a!==void 0?{domains:a}:{}});return}fe(e,n.messages,n.anonymous??!0,a)},m.useEffect(()=>{S&&S((e,t)=>{Ge.current(e,t)})},[S]);const Lt=p.jsxs("div",{className:w.sider,children:[p.jsx(Ce,{onClick:()=>{fe()},type:"link",className:w.addBtn,icon:p.jsx(et,{}),loading:Me,children:v("chat.newConversation",{defaultValue:"New Conversation"})}),p.jsx(pe,{spinning:ee,wrapperClassName:w.conversationsSpin,children:p.jsx(dn,{items:te,activeKey:h,onActiveChange:async e=>{e&&Y(e)},className:w.conversations,groupable:!0,styles:{item:{padding:"0 8px"}},menu:e=>({items:[{label:v("chat.regenerateTitle"),key:"regenerateTitle",icon:p.jsx(Pt,{}),onClick:()=>{N(e.key,{...e,loading:!0}),At(e.key)}},{label:A("delete"),key:"delete",icon:p.jsx(zt,{}),danger:!0,onClick:()=>{N(e.key,{...e,loading:!0}),Tt(e.key)}}]})})})]}),De=m.useRef(se);De.current=se;const Et=m.useCallback(()=>{Z(e=>({nodes:tn(e.nodes),attachments:[]}))},[]),Ft=e=>{var a,d;const t=sn(De.current.nodes,()=>"",l=>{var y,x;const f=ot(l);if(!f)return"";for(const C of e.parts)if(C.type==="skill"&&C.skill_type===f.type&&C.id===f.value)return C.name;return f.type==="domain"?f.value:((x=(y=U==null?void 0:U.data)==null?void 0:y.find(C=>C.id===f.value))==null?void 0:x.name)??f.value}).trim(),n=e.parts.some(l=>l.type==="image"||l.type==="audio"||l.type==="file");!t&&!n||z||(ut((a=L.current)==null?void 0:a.draft),L.current={conversationId:h||"",draft:Sn(De.current),afterLocalMessageId:(d=b==null?void 0:b[b.length-1])==null?void 0:d.id,streamStarted:!1,waitSession:!h},Et(),We(t,{parts:e.parts,skillIds:e.skillIds,domains:e.domains}))},Mt=p.jsx(p.Fragment,{children:p.jsx(tt,{direction:"vertical",style:{width:"100%",maxWidth:700,margin:"0 auto"},children:p.jsx(nn,{className:nt(w.sender,"chat-sender"),capabilities:Ct,skills:_t,domains:xt,value:se,onChange:Z,onSend:Ft,loading:ie||z!==null,onCancel:()=>{const e=I.current;if(e&&!e.streamRequested){Ee();return}vt()}})})});return p.jsx(fn,{children:p.jsxs(Ln.Provider,{value:{onReload:wt,setMessage:$},children:[p.jsxs("div",{className:nt(w.layoutSelector,"ai-chat-layout-selector",i==="float-sidebar"&&w.layoutSelectorDraggable),style:{height:"50px",width:"100%",position:"relative"},children:[p.jsx(Nt.Group,{style:{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%, -50%)"},options:[{label:p.jsx(He,{title:v("chat.layoutModal",{defaultValue:"Modal"}),children:p.jsx("span",{children:p.jsx(Bt,{})})}),value:"classic"},{label:p.jsx(He,{title:v("chat.layoutSidebar",{defaultValue:"Sidebar"}),children:p.jsx("span",{children:p.jsx(qt,{})})}),value:"sidebar"},{label:p.jsx(He,{title:v("chat.layoutFloat",{defaultValue:"Float"}),children:p.jsx("span",{children:p.jsx(Kt,{})})}),value:"float-sidebar"}],optionType:"button",onChange:e=>g(e.target.value),value:i}),p.jsxs(tt,{style:{float:"right",marginTop:10},children:[p.jsx(Ce,{type:"primary",onClick:()=>{fe()},loading:Me,icon:p.jsx(et,{}),style:{display:i==="classic"?"none":"block"}}),p.jsx(Vt,{menu:{items:te.map(e=>({label:e.label,key:e.key})),onClick:({key:e})=>{Y(e)}},placement:"bottomRight",children:p.jsx(Ce,{icon:ee?p.jsx(pe,{size:"small"}):p.jsx(Ot,{}),style:{display:i==="classic"?"none":"block"}})}),p.jsx(Ce,{type:"text",onClick:()=>c(!1),children:p.jsx(Ut,{})})]})]}),p.jsxs("div",{className:i==="classic"?w.classicLayout:w.siderLayout,style:{minWidth:0,width:"100%",maxWidth:"100%"},children:[i==="classic"?Lt:null,p.jsxs("div",{className:w.chat,children:[p.jsx(En,{bubble:r,messages:b,loading:jt||Me,layout:i,onSendMessage:Rt,hitlSubmitting:z,onHITLSelect:St,showToolCalls:G}),Mt]})]})]})})};export{is as AIChat,is as default};
