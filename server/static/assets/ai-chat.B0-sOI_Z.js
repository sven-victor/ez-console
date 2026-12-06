var Dt=Object.defineProperty;var $t=(r,s,u)=>s in r?Dt(r,s,{enumerable:!0,configurable:!0,writable:!0,value:u}):r[s]=u;var ve=(r,s,u)=>$t(r,typeof s!="symbol"?s+"":s,u);import{u as et,r as m,F as Ht,d as J,j as p,B as ke,bi as tt,S as me,b6 as Pt,ba as zt,v as nt,a as st,bj as Bt,x as He,es as Nt,et as qt,eu as Kt,D as Vt,bZ as Ot,ev as Ut,b as Jt,bV as Pe,J as Xt,af as ot,y as Wt}from"./vendor.CCVFu5Q1.js";import{a as K}from"./index.5BtrlcF0.js";import{d as Gt,b as Yt,n as Zt}from"./contexts.tAiEIplH.js";import{s as ze,p as Qt,q as at,r as en,t as tn,C as nn,u as sn,E as on,v as rt,w as it,x as an,y as rn,z as ln}from"./components.C3_2m8Ex.js";import{u as cn,a as un,C as dn,b as fn,c as mn,X as lt,F as pn,A as gn,M as hn,d as bn}from"./ant-design-x.CI1kFATG.js";import{a as yn,o as _n}from"./highlighter.B4M1Q8to.js";import"./vite.CnSqVV0U.js";import"./lodash.Bb75kzRV.js";import"./highlight.DHmnecVl.js";import"./ai.DrS4iobL.js";import"./client.BUv_8CaT.js";import"./base.DlDewOFa.js";import"./authorization.BNXMC4kP.js";import"./inbox.5yeMACFW.js";import"./system.yd3NvRnd.js";import"./oauth.Ca1iJfWh.js";import"./tasks.C-tX_bAM.js";import"./ai-chat-layout.BNvH4qbX.js";import"./mermaid.___chhFy.js";import"./refractor.CA1-049d.js";const mt=Jt(({token:r,css:s})=>({layoutSelector:s`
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
      height: 70vh;
      display: flex;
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
      width: 100%;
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
      overflow: auto;
      .ant-spin-nested-loading{
        height: 100%;
        .ant-spin-container{
          height: 100%;
        }
      }
      .ant-bubble-list{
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
    `}));function Cn(r){if(r==null||typeof r!="object")return;const s=r;if(typeof s.tool_call_id!="string"||s.tool_call_id===""||s.kind!=="approval"&&s.kind!=="choice"||s.status!=="pending"&&s.status!=="decided"&&s.status!=="abandoned"||typeof s.title!="string"||typeof s.tool_name!="string"||!Array.isArray(s.options))return;const u=[];for(const i of s.options){if(i==null||typeof i!="object")continue;const c=i;typeof c.id!="string"||typeof c.label!="string"||u.push({id:c.id,label:c.label,description:typeof c.description=="string"?c.description:"",primary:c.primary===!0})}let o="";if(typeof s.arguments=="string")o=s.arguments;else if(s.arguments!=null)try{o=JSON.stringify(s.arguments)}catch{o=""}return{tool_call_id:s.tool_call_id,kind:s.kind,title:s.title,tool_name:s.tool_name,arguments:o,description:"",options:u,status:s.status,selected_option_id:typeof s.selected_option_id=="string"?s.selected_option_id:""}}function ct(r){const s=r;if(s==null||typeof s!="object")return;const u=s.hitl_cards;if(!Array.isArray(u))return;const o=[];for(const i of u){const c=Cn(i);c&&o.push(c)}return o.length>0?o:void 0}function pt(r){return!!(r!=null&&r.some(s=>s.status==="pending"))}function we(r){return(r??[]).filter(s=>s.status==="pending")}function xn(r,s){var i;if(!pt(s))return;const u=new Set(s.map(c=>c.tool_call_id)),o=[];for(const c of r??[]){const g=(i=c==null?void 0:c.function)==null?void 0:i.name;!(c!=null&&c.id)||!g||!g.startsWith("ui_")||g==="ui_choose"||u.has(c.id)||o.push({id:c.id,name:g,arguments:typeof c.function.arguments=="string"?c.function.arguments:"",hitlFromHistory:!0})}return o.length>0?o:void 0}function gt(r){return!!r&&(r==="ui_choose"||r.startsWith("ui_"))}function ht(r){return!!r&&r.kind==="approval"&&r.status==="decided"&&r.selected_option_id==="approve"}function ut(r,s){const u=new Set(s),o=[];for(const i of r??[])!u.has(i.tool_call_id)||!ht(i)||!i.tool_name||o.push({id:i.tool_call_id,name:i.tool_name,arguments:i.arguments||"",status:"completed"});return o}function vn(r,s){var i,c;const u=new Map((s??[]).map(g=>[g.tool_call_id,g])),o=[];for(const g of r??[]){const v=(i=g==null?void 0:g.function)==null?void 0:i.name;if(!(g!=null&&g.id)||!v||gt(v))continue;const X=u.get(g.id);X&&!ht(X)||o.push({id:g.id,name:v,arguments:typeof((c=g.function)==null?void 0:c.arguments)=="string"?g.function.arguments:"",status:"completed",title:g.title||void 0})}return o}function kn(r){var u,o;const s=[];for(const i of r??[]){const c=(u=i==null?void 0:i.function)==null?void 0:u.name;if(!(i!=null&&i.id)||!c||gt(c))continue;const g=i.status==="pending"||i.status==="running"||i.status==="failed"||i.status==="completed"?i.status:"running";s.push({id:i.id,name:c,arguments:typeof((o=i.function)==null?void 0:o.arguments)=="string"?i.function.arguments:"",status:g,title:i.title||void 0})}return s}function Ie(r,s){const u=[...r??[]];for(const o of s){const i=u.findIndex(c=>c.id===o.id);i>=0?u[i]={...u[i],...o,arguments:o.arguments||u[i].arguments,title:o.title||u[i].title}:u.push(o)}return u}function Sn(r,s){if(!(r!=null&&r.length)||!(s!=null&&s.length))return r;const u=new Set(s.map(i=>i.tool_call_id)),o=r.filter(i=>!u.has(i.id));return o.length>0?o:void 0}function In(r){return{nodes:r.nodes.map(s=>({...s})),attachments:r.attachments.map(s=>({...s}))}}function dt(r){if(r)for(const s of r.attachments)s.previewUrl&&URL.revokeObjectURL(s.previewUrl)}let fe=!1;const bt={onChunk:r=>{}};function wn(r,s,u){r(s,o=>{var i;return{message:{...o.message,hitlCards:(i=o.message.hitlCards)==null?void 0:i.map(c=>u.includes(c.tool_call_id)&&c.status!=="abandoned"?{...c,status:"pending",selected_option_id:""}:c)}}})}class yt extends Error{constructor(u,o,i){super(u);ve(this,"buffer");ve(this,"code");this.buffer=o,this.code=i}}function jn(r){if(r==null||typeof r!="object")return!1;const s=r;if(s.name==="AbortError")return!0;const u=typeof s.message=="string"?s.message:"";return/aborted/i.test(u)||/BodyStreamBuffer/i.test(u)}class Rn extends gn{constructor(){super(...arguments);ve(this,"conversationKey","")}transformParams(u,o){if(typeof u!="object")throw new Error("requestParams must be an object");return{...(o==null?void 0:o.params)||{},...u||{}}}transformLocalMessage({content:u,parts:o}){return{content:u??"",role:"user",...o&&o.length>0?{parts:o}:{}}}transformMessage(u){const{originMessage:o,chunk:i,status:c}=u||{};if(!i)return{...o,content:(o==null?void 0:o.content)||"",role:"assistant",status:c};c==="updating"&&bt.onChunk(this.conversationKey);let g;try{g=JSON.parse(i.data)}catch{return{...o,content:(o==null?void 0:o.content)||"",role:"assistant",status:c}}const v=g.message_id===(o==null?void 0:o.messageId)?`${(o==null?void 0:o.content)||""}${g.content||""}`:g.content||"";switch(g.event_type){case"tool_call":return{...o,content:v,role:"assistant",messageId:g.message_id,toolCalls:fe?Ie(o==null?void 0:o.toolCalls,kn(g.tool_calls)):o==null?void 0:o.toolCalls,status:c};case"content":return{...o,content:v,role:"assistant",messageId:g.message_id,status:c};case"error":return{...o,content:v,role:"assistant",error:g.content,messageId:g.message_id,status:c};case"client_tool_pending":return{...o,content:v||"",role:"assistant",pendingClientToolCalls:g.client_tool_calls,messageId:g.message_id,status:c};case"hitl_pending":return{...o,content:v||"",role:"assistant",pendingClientToolCalls:g.client_tool_calls,hitlCards:g.hitl_cards,toolCalls:Sn(o==null?void 0:o.toolCalls,g.hitl_cards),messageId:g.message_id,status:c};default:return{...o,content:v||(o==null?void 0:o.content)||"",role:"assistant",messageId:g.message_id||(o==null?void 0:o.messageId),status:c}}}}const ft=new Map,Tn=r=>{let s=ft.get(r);return s||(s=new Rn({request:mn(`/api/ai/chat/sessions/${r}`,{manual:!0,middlewares:{onRequest:async(u,o)=>{const i=localStorage.getItem("orgID"),{sessionId:c}=o.params??{},g={...o.headers,"Accept-Language":localStorage.getItem("i18nextLng")||"en-US",Authorization:`Bearer ${localStorage.getItem("token")}`,...i?{"X-Scope-OrgID":i}:{}};return[c?`/api/ai/chat/sessions/${c}`:u,{...o,headers:g}]},onResponse:async u=>{if(u.ok)return u;let o=`Fetch failed with status ${u.status}`,i;try{const c=await u.clone().json();typeof c.err=="string"&&c.err&&(o=c.err),typeof c.code=="string"&&(i=c.code)}catch{}throw i==="E4001"?new yt(o,[],i):new Error(o)}}})}),ft.set(r,s)),s.conversationKey=r,s},An=r=>{var g;const{className:s,children:u}=r,o=((g=s==null?void 0:s.match(/language-(\w+)/))==null?void 0:g[1])||"",{isDarkMode:i}=Wt(),c=i?yn:_n;return typeof u!="string"?null:o==="mermaid"?p.jsx(hn,{children:u}):p.jsx(bn,{highlightProps:{style:{...c,'pre[class*="language-"]':{...c['pre[class*="language-"]'],margin:0,borderRadius:0}}},lang:o,children:u})},Ln=Xt.createContext({});function Se(r){if(!r||r.length===0)return[];const s=new Set,u=[];for(const o of r){const i=o.trim();!i||s.has(i)||(s.add(i),u.push(i))}return u}const En=({bubble:r={},messages:s,loading:u,layout:o="classic",onSendMessage:i,hitlSubmitting:c,onHITLSelect:g,showToolCalls:v=!1})=>{const{styles:X}=mt(),[pe,k]=m.useState({}),W=m.useMemo(()=>{const h={code:An,img:on};if(!r.components)return h;const I={...h};for(const S in r.components){const w=r.components[S];if(typeof w=="string"){I[S]=w;continue}I[S]=N=>p.jsx(w,{...N,onSendMessage:i})}return I},[i,r.components]),{contentRender:Q=(h,I,S,w)=>I.role==="user"&&it(w==null?void 0:w.parts)?p.jsx(an,{parts:w.parts,components:W}):h?p.jsx(lt,{paragraphTag:"div",content:h,components:W,dompurifyConfig:rt,...I.role==="user"?{config:{breaks:!0}}:{}}):null,footerRender:M=({message:h})=>{if(h.error)return p.jsx("div",{children:p.jsx(lt,{content:h.error,components:W,dompurifyConfig:rt})})}}=r,ge=m.useMemo(()=>(s||[]).map(h=>{const I=we(h.message.hitlCards);return{...h.message,key:h.id,...I.length?{variant:"borderless",styles:{...h.message.content?{}:{content:{display:"none"}},body:{width:"100%",maxWidth:"100%"},footer:{width:"100%"}}}:{},contentRender:(S,w)=>Q(S,{...w,role:h.message.role},i,h.message),footer:(S,w)=>{const N=M==null?void 0:M(h,w,i),V=v&&h.message.role==="assistant"?h.message.toolCalls??[]:[],ee=h.message.content||"",b=h.status==="loading"||h.status==="updating",O=ee||V.length>0?p.jsx(rn,{text:ee,tools:V,live:b,align:h.message.role==="user"?"end":"start"},b?"live":"settled"):null;if(!I.length)return!O&&!N?void 0:p.jsxs(ot,{vertical:!0,gap:8,style:{width:V.length>0?"100%":void 0},children:[O,N]});const he=(c==null?void 0:c.messageId)===h.id;return p.jsxs(ot,{className:"hitl-card-stack",vertical:!0,gap:8,style:{width:"100%"},children:[O,N||null,I.map(D=>{const G=`${h.id}:${D.tool_call_id}`,$=pe[G]||D.selected_option_id;return p.jsx(ln,{card:$&&$!==D.selected_option_id?{...D,selected_option_id:$}:D,submitting:he,onSelect:he?void 0:be=>{k(je=>({...je,[G]:be})),g==null||g(h.id,D.tool_call_id,be)}},D.tool_call_id)})]})}}}).filter(h=>{var I;return h.content||it(h.parts)||we(h.hitlCards).length||v&&(((I=h.toolCalls)==null?void 0:I.length)??0)>0}),[s,Q,M,i,c,g,pe,v]);return p.jsx("div",{className:X.chatList,children:p.jsx(me,{spinning:u,children:p.jsx(pn.List,{items:ge,style:{height:"100%",paddingInline:o==="classic"?"16px":o==="float-sidebar"?"0px":"16px"},roles:{assistant:{placement:"start",loadingRender:()=>p.jsx(me,{size:"small"})},user:{placement:"end"}},role:{assistant:{placement:"start",loadingRender:()=>p.jsx(me,{size:"small"})},user:{placement:"end"}}})})})},es=({bubble:r={},ephemeralSystemPrompts:s,clientTools:u,defaultSkillDomains:o})=>{var Ye,Ze,Qe;const{layout:i,setVisible:c,setLayout:g,onCallAI:v,activeConversationKey:X,setActiveConversationKey:pe,conversations:k,fetchConversationsLoading:W,getEphemeralSystemPrompts:Q,getClientTools:M,registerGlobalAI:ge}=Gt(),{t:h}=et("ai"),{t:I}=et("common"),{styles:S}=mt(),{siteConfig:w}=Yt(),N=(w==null?void 0:w.show_tool_calls)??!1;fe=N;const V=e=>({key:e.id,label:e.title,group:Pe(e.start_time).isSame(Pe(),"day")?h("chat.today"):Pe(e.start_time).format("YYYY-MM-DD")}),{conversations:ee,activeConversationKey:b,setActiveConversationKey:O,addConversation:he,setConversations:D,getConversation:G,setConversation:$,removeConversation:be,getMessages:je}=cn({defaultActiveConversationKey:X,defaultConversations:(k==null?void 0:k.map(e=>V(e)))||[]});m.useEffect(()=>{pe(b)},[b]);const{message:Y}=Ht.useApp(),Re=(o==null?void 0:o.join("\0"))??"",te=m.useMemo(()=>Se(Re?Re.split("\0"):[]),[Re]),Te=(s==null?void 0:s.join("\0"))??"",Ae=m.useMemo(()=>Se(Te?Te.split("\0"):[]),[Te]);m.useEffect(()=>{if(!(Ae.length===0&&!(u!=null&&u.length)))return ge({ephemeralSystemPrompts:Ae,tools:u})},[Ae,u,ge]);const[ne,Z]=m.useState(()=>({nodes:ze([{type:"text",id:Qt(),text:""}],te),attachments:[]}));m.useEffect(()=>{Z(e=>{const t=ze(e.nodes,te);return t===e.nodes?e:{...e,nodes:t}})},[te]);const se=m.useMemo(()=>{const e=[];for(const t of ne.nodes){if(t.type!=="skill")continue;const n=at(t.id);n&&e.push({type:n.type,value:n.value})}return e},[ne.nodes]),{data:Be}=J(()=>K.system.listSkillDomains()),{data:U}=J(()=>K.system.listSkills({current:1,page_size:500})),_t=m.useMemo(()=>((U==null?void 0:U.data)??[]).map(e=>({id:e.id,name:e.name})),[U]),Ct=m.useMemo(()=>{const e=new Set;for(const t of Be??[])t&&e.add(t);for(const t of te)e.add(t);for(const t of se)t.type==="domain"&&t.value&&e.add(t.value);return[...e]},[Be,te,se]),[Ne,qe]=m.useState({});m.useEffect(()=>{k!=null&&k.length&&qe(e=>{let t=!1;const n={...e};for(const a of k)!a.id||!a.model_id||n[a.id]===a.model_id||(n[a.id]=a.model_id,t=!0);return t?n:e})},[k]);const ye=m.useMemo(()=>{var e;return b?Ne[b]??((e=k==null?void 0:k.find(t=>t.id===b))==null?void 0:e.model_id)??"":""},[b,Ne,k]),{data:oe}=J(()=>K.ai.getAiModel({id:ye}),{ready:ye!=="",refreshDeps:[ye]}),xt=oe&&oe.id===ye?{image_in:((Ye=oe.capabilities)==null?void 0:Ye.image_in)===!0,audio_in:((Ze=oe.capabilities)==null?void 0:Ze.audio_in)===!0,document_in:((Qe=oe.capabilities)==null?void 0:Qe.document_in)===!0}:{image_in:!1,audio_in:!1,document_in:!1},[ae,Ke]=m.useState(),L=m.useRef(null),{onRequest:H,messages:y,isRequesting:re,abort:vt,onReload:kt,setMessages:ie,setMessage:P}=un({provider:Tn(b),conversationKey:b,defaultMessages:[],requestPlaceholder:()=>({content:I("loading"),role:"assistant"}),requestFallback:(e,{error:t})=>{if(jn(t))return{content:"",role:"assistant"};if(t instanceof yt){const n=L.current;return n&&t.code==="E4001"&&(n.earlyError=t.message),{content:t.buffer.join(""),role:"assistant",error:t.message}}return{content:`${t}`,role:"assistant"}}}),z=m.useCallback(()=>{const e={domains:se.filter(a=>a.type==="domain").map(a=>a.value),skill_ids:se.filter(a=>a.type==="skill").map(a=>a.value)},t=Se(Q());t.length>0&&(e.ephemeral_system_prompts=t);const n=M();return n.length>0&&(e.client_tools=n.map(a=>({name:a.name,description:a.description,parameters:a.parameters}))),e},[se,Q,M]),St=m.useRef(new Map),Le=m.useRef(new Map),le=m.useRef(b);le.current=b;const R=m.useRef(!1),q=m.useRef(!1),Ee=m.useRef(0),j=m.useRef(null),A=m.useRef(null),Ve=m.useRef(()=>{}),ce=m.useRef(null),[B,E]=m.useState(null);bt.onChunk=e=>{const t=A.current;t&&t.conversationId===e&&(t.streamStarted=!0);const n=ce.current;n&&n.conversationId===e&&(n.streamStarted=!0);const a=L.current;a&&a.conversationId===e&&(a.streamStarted=!0)};const _e=m.useCallback(async e=>{const t=[],n=M();for(const a of e){if(a.name==="ui_choose")continue;const d=n.find(l=>l.name===a.name);if(!d){t.push({tool_call_id:a.id,content:JSON.stringify({error:`Client tool "${a.name}" is not available on the current page`,available_tools:n.map(l=>l.name)})});continue}try{const l=await Promise.resolve(d.handler(a.arguments));t.push({tool_call_id:a.id,content:l!=null&&l.trim()?l:JSON.stringify({ok:!0})})}catch(l){const f=l instanceof Error?l.message:String(l);t.push({tool_call_id:a.id,content:JSON.stringify({error:f})})}}return t},[M]),Ce=m.useCallback((e,t)=>{const n=Le.current.get(e);if(n&&n.calls===t)return n.promise;const a=_e(t);return Le.current.set(e,{calls:t,promise:a}),a},[_e]),xe=m.useCallback(e=>{e&&Le.current.delete(e)},[]),Oe=m.useCallback(async e=>{if(e.filter(a=>a.name!=="ui_choose").length===0)return;const n=await _e(e);H({content:"",client_tool_results:n,...z()})},[_e,H,z]),Fe=m.useCallback(()=>{const e=j.current;!e||e.streamRequested||e.posted||(Ee.current+=1,j.current=null,R.current=!1,q.current=!1,A.current=null,E(null),e.revert())},[]),Ue=m.useCallback(async(e,t,n,a)=>{if(R.current)return;const d=++Ee.current,l=le.current;if(!l){E(null);return}const f=n.map(x=>x.tool_call_id),_=()=>wn(P,e,f),C={generation:d,streamRequested:!1,posted:!1,revert:_};j.current=C,R.current=!0;try{let x=[];if(t!=null&&t.length&&(x=await Ce(l,t)),Ee.current!==d||le.current!==l){j.current===C&&(j.current=null,R.current=!1,q.current=!1,A.current=null,E(null),_());return}A.current={conversationId:l,messageId:e,decisionIDs:f,streamStarted:!1,reconciling:!1,submit:a},C.posted=!0,H({content:"",...x.length>0?{client_tool_results:x}:{},hitl_decisions:n,...z()})}catch{const x=A.current;if(C.posted&&x&&j.current===C){x.reconciling||(x.reconciling=!0,Ve.current(x));return}A.current=null,j.current===C&&(j.current=null),R.current=!1,q.current=!1,E(null),_()}},[Ce,H,z,P]),ue=m.useCallback(()=>{const e=le.current,t=ie;let n=[],a;if(t(d=>{var _;n=[],a=(_=d[d.length-1])==null?void 0:_.id;let l=!1;const f=d.map(C=>{const x=C.message.hitlCards;return x!=null&&x.some(F=>F.status==="pending")?(l=!0,n.push({id:C.id,cards:x}),{...C,message:{...C.message,hitlCards:x.map(F=>F.status==="pending"?{...F,status:"abandoned"}:F)}}):C});return l?f:d}),e&&n.length>0){const d=n;ce.current={conversationId:e,afterMessageId:a,streamStarted:!1,restore:()=>{t(l=>l.map(f=>{const _=d.find(C=>C.id===f.id);return _?{...f,message:{...f.message,hitlCards:_.cards}}:f}))}}}E(null)},[ie]),It=m.useCallback((e,t,n)=>{if(B||R.current)return;let a;if(!P(e,f=>{const _=f.message.hitlCards,C=_==null?void 0:_.find(T=>T.tool_call_id===t);if(!_||!C||C.status!=="pending")return{};const x=_.map(T=>T.tool_call_id===t?{...T,selected_option_id:n}:T),F=x.filter(T=>T.status==="pending");return F.length>0&&F.every(T=>T.selected_option_id)&&(a={calls:f.message.pendingClientToolCalls,decisions:F.map(T=>({tool_call_id:T.tool_call_id,option_id:T.selected_option_id}))}),{message:{...f.message,hitlCards:x}}})||!a)return;const l={messageId:e,toolCallId:t,optionId:n};E(l),Ue(e,a.calls,a.decisions,l)},[B,P,Ue]);m.useEffect(()=>{const e=j.current;e&&!e.streamRequested&&Fe();const t=A.current;if(t&&b===t.conversationId&&!t.streamStarted){R.current=!0,E(t.submit);return}(!t||t.conversationId!==b)&&(R.current=!1),E(null)},[b,Fe]),m.useEffect(()=>{const e=j.current;if(re){e&&(e.streamRequested=!0),(e||R.current)&&(q.current=!0);return}q.current&&(q.current=!1,R.current=!1)},[re]);const Je=m.useCallback(e=>{e.streamStarted=!0,P(e.messageId,t=>{var d;const n=(d=t.message.hitlCards)==null?void 0:d.map(l=>e.decisionIDs.includes(l.tool_call_id)&&l.status==="pending"?{...l,status:"decided"}:l),a=fe?ut(n,e.decisionIDs):[];return{message:{...t.message,hitlCards:n,...a.length?{toolCalls:Ie(t.message.toolCalls,a)}:{}}}}),xe(e.conversationId),A.current=null,j.current=null,R.current=!1,q.current=!1,E(null)},[xe,P]),Xe=m.useCallback(()=>{A.current=null,j.current=null,R.current=!1,q.current=!1,E(null)},[]),Me=m.useCallback(async e=>{let t=null;try{const n=await K.ai.getChatSession({sessionId:e.conversationId});t=new Map;for(const a of n.messages??[])for(const d of ct(a.metadata)??[])t.set(d.tool_call_id,d)}catch{t=null}if(le.current!==e.conversationId||A.current!==e){e.reconciling=!1;return}P(e.messageId,n=>{var l;const a=(l=n.message.hitlCards)==null?void 0:l.map(f=>{if(!e.decisionIDs.includes(f.tool_call_id)||f.status==="abandoned")return f;const _=t==null?void 0:t.get(f.tool_call_id);return(_==null?void 0:_.status)==="pending"?{..._,status:"pending",selected_option_id:""}:_||{...f,status:"decided"}}),d=fe?ut(a,e.decisionIDs):[];return{message:{...n.message,hitlCards:a,...d.length?{toolCalls:Ie(n.message.toolCalls,d)}:{}}}}),Xe()},[Xe,P]);Ve.current=e=>{Me(e)},m.useEffect(()=>{const e=A.current;if(!e||!(y!=null&&y.length)||b!==e.conversationId)return;const t=y.findIndex(a=>a.id===e.messageId);if(t<0)return;const n=[...y.slice(t+1)].reverse().find(a=>a.message.role==="assistant");if(n){if(n.status==="updating"||e.streamStarted||n.status==="success"){Je(e);return}n.status==="loading"||n.status==="local"||e.reconciling||(e.reconciling=!0,Me(e))}},[y,b,Je,Me]),m.useEffect(()=>{const e=ce.current;if(!e||!(y!=null&&y.length)||b!==e.conversationId||e.afterMessageId!==void 0&&!y.some(a=>a.id===e.afterMessageId))return;const t=e.afterMessageId===void 0?-1:y.findIndex(a=>a.id===e.afterMessageId),n=[...y.slice(t+1)].reverse().find(a=>a.message.role==="assistant");if(n&&!((n.status==="loading"||n.status==="local")&&!e.streamStarted)){if(n.status==="updating"||n.status==="success"||e.streamStarted){ce.current=null,xe(e.conversationId);return}ce.current=null,e.restore()}},[y,b,xe]),m.useEffect(()=>{const e=L.current;if(!e||e.waitSession||!(y!=null&&y.length)||e.conversationId&&b!==e.conversationId)return;const t=e.afterLocalMessageId===void 0?-1:y.findIndex(f=>f.id===e.afterLocalMessageId),n=y.slice(t+1),a=[...n].reverse().find(f=>f.message.role==="user"&&f.status==="local"),d=[...n].reverse().find(f=>f.message.role==="assistant");if(!d||(d.status==="loading"||d.status==="local")&&!e.streamStarted)return;if(d.status==="updating"||d.status==="success"||e.streamStarted){dt(e.draft),L.current=null;return}if(d.status!=="error"&&!e.earlyError)return;const l=e.earlyError||(typeof d.message.error=="string"?d.message.error:"")||d.message.content;l&&Y.error(l),Z(e.draft),ie(f=>{const _=new Set;return a&&_.add(a.id),_.add(d.id),f.filter(C=>!_.has(C.id))}),L.current=null},[y,b,Y,ie]),m.useEffect(()=>{var a;if(re||!(y!=null&&y.length)||!b)return;const e=y[y.length-1],t=(a=e==null?void 0:e.message)==null?void 0:a.pendingClientToolCalls;if(!(t!=null&&t.length))return;const n=St.current;if(n.get(b)!==t){if(n.set(b,t),pt(e.message.hitlCards)){t.every(d=>d.hitlFromHistory)||Ce(b,t);return}Oe(t)}},[re,y,b,Ce,Oe]);const{run:wt,loading:jt}=J(async e=>await K.ai.getChatSession({sessionId:e}),{manual:!0,onError:()=>{Y.error(h("chat.fetchConversationFailed",{defaultValue:"Failed to fetch conversation"}))},onSuccess:e=>{var d;if(y&&y.length>0&&(y[y.length-1].status==="loading"||y.length>e.messages.length))return;const t=[];let n={id:"",message:{content:"",role:"assistant"},status:"success"};const a=()=>{var _;const l=we(n.message.hitlCards),f=n.message.toolCalls??[];n.message.content.length===0&&!l.length&&f.length===0||t.push({id:n.id,message:{content:n.message.content,role:n.message.role,...f.length?{toolCalls:f}:{},...l.length?{hitlCards:l}:{},...l.length&&((_=n.message.pendingClientToolCalls)!=null&&_.length)?{pendingClientToolCalls:n.message.pendingClientToolCalls}:{}},status:n.status})};for(const l of e.messages)switch(l.role){case"assistant":n.status=l.status==="completed"&&n.status==="success"?"success":"error",n.message.role="assistant",n.id!==l.id&&l.content&&(n.message.content=l.content),n.id=l.id;{const f=ct(l.metadata),_=fe?vn(l.tool_calls,f):[];if(_.length&&(n.message.toolCalls=Ie(n.message.toolCalls,_)),f!=null&&f.length){n.message.hitlCards=[...n.message.hitlCards??[],...f];const C=xn(l.tool_calls,f);C!=null&&C.length&&(n.message.pendingClientToolCalls=[...n.message.pendingClientToolCalls??[],...C])}}break;case"user":(n.message.content.length>0||we(n.message.hitlCards).length||(((d=n.message.toolCalls)==null?void 0:d.length)??0)>0)&&(a(),n={id:"",message:{content:"",role:"assistant"},status:"success"});{const f=en(l.metadata);t.push({id:l.id,message:{content:l.content,role:l.role,...f?{parts:f}:{}},status:l.status==="completed"?"success":"error"})}break}a(),ie(t)}}),{run:de,loading:De}=J(async(e,t,n=!1,a,d,l)=>({session:await K.ai.createChatSession({title:h("chat.defaultConversationTitle"),model_id:"",messages:t||[],anonymous:n}),message:e,domains:a,skill_ids:d,parts:l}),{manual:!0,onError:()=>{Y.error(h("chat.createConversationFailed",{defaultValue:"Failed to create conversation"}));const e=L.current;e!=null&&e.waitSession&&(Z(e.draft),L.current=null)},onSuccess:({session:e,message:t,domains:n,skill_ids:a,parts:d})=>{e.id&&e.model_id&&qe(f=>f[e.id]===e.model_id?f:{...f,[e.id]:e.model_id}),he(V(e),"prepend"),O(e.id);const l=L.current;l!=null&&l.waitSession&&(l.conversationId=e.id,l.waitSession=!1),(t!==void 0||d&&d.length>0)&&Ke({message:t??"",sessionId:e.id,domains:n,skill_ids:a,parts:d})}}),We=m.useCallback((e,t)=>{if(B)return;const n=t==null?void 0:t.parts,a=n==null?void 0:n.some(f=>f.type==="image"||f.type==="audio"||f.type==="file");if(!e&&!a&&(!n||n.length===0))return;const d=z(),l={content:e,ephemeral_system_prompts:d.ephemeral_system_prompts,client_tools:d.client_tools,domains:(t==null?void 0:t.domains)??d.domains,skill_ids:(t==null?void 0:t.skillIds)??d.skill_ids,...n&&n.length>0?{parts:n}:{}};if(!b){de(e,void 0,!1,l.domains,l.skill_ids,n);return}ue(),H(l)},[B,z,b,ue,H,de]),Rt=e=>{!e||B||We(e)};m.useEffect(()=>{D((k==null?void 0:k.map(e=>V(e)))||[])},[k]);const{run:Tt}=J(async e=>await K.ai.deleteChatSession({sessionId:e}),{manual:!0,onError(e,[t]){Y.error(h("chat.deleteConversationFailed",{defaultValue:"Failed to delete conversation"}));const n=G(t);n&&$(t,{...n,loading:!1})},onSuccess(e,[t]){be(t)}}),{run:At}=J(async e=>K.ai.generateChatSessionTitle({sessionId:e},{title:""}),{manual:!0,onSuccess:({title:e},[t])=>{const n=G(t);n&&$(t,{...n,title:e,loading:!1})},onError:(e,[t])=>{Y.error(h("chat.titleGenerationFailed",{defaultValue:"Failed to generate title: {{error}}",error:e.message||e}));const n=G(t);n&&$(t,{...n,loading:!1})}});m.useEffect(()=>{if(b&&(ae==null?void 0:ae.sessionId)===b){const{message:e,domains:t,skill_ids:n,parts:a}=ae;setTimeout(()=>{ue();const d=z();H({content:e,ephemeral_system_prompts:d.ephemeral_system_prompts,client_tools:d.client_tools,...t!==void 0?{domains:t}:{domains:d.domains},...n!==void 0?{skill_ids:n}:{skill_ids:d.skill_ids},...a&&a.length>0?{parts:a}:{}})},1e3),Ke(void 0)}},[b,ae,z,ue,H]),m.useEffect(()=>{if(b){const e=je(b);if(e&&e.length>0)return;wt(b)}},[b]);const Ge=m.useRef(()=>{});Ge.current=(e,t)=>{const n=Zt(t),a=n.domains!==void 0?Se(n.domains):void 0;if(a!==void 0&&Z(d=>{const l=ze(d.nodes,a);return l===d.nodes?d:{...d,nodes:l}}),n.newSession===!1&&b){if(B)return;ue(),H({content:e,...z(),...a!==void 0?{domains:a}:{}});return}de(e,n.messages,n.anonymous??!0,a)},m.useEffect(()=>{v&&v((e,t)=>{Ge.current(e,t)})},[v]);const Lt=p.jsxs("div",{className:S.sider,children:[p.jsx(ke,{onClick:()=>{de()},type:"link",className:S.addBtn,icon:p.jsx(tt,{}),loading:De,children:h("chat.newConversation",{defaultValue:"New Conversation"})}),p.jsx(me,{spinning:W,wrapperClassName:S.conversationsSpin,children:p.jsx(dn,{items:ee,activeKey:b,onActiveChange:async e=>{e&&O(e)},className:S.conversations,groupable:!0,styles:{item:{padding:"0 8px"}},menu:e=>({items:[{label:h("chat.regenerateTitle"),key:"regenerateTitle",icon:p.jsx(Pt,{}),onClick:()=>{$(e.key,{...e,loading:!0}),At(e.key)}},{label:I("delete"),key:"delete",icon:p.jsx(zt,{}),danger:!0,onClick:()=>{$(e.key,{...e,loading:!0}),Tt(e.key)}}]})})})]}),$e=m.useRef(ne);$e.current=ne;const Et=m.useCallback(()=>{Z(e=>({nodes:tn(e.nodes),attachments:[]}))},[]),Ft=e=>{var a,d;const t=sn($e.current.nodes,()=>"",l=>{var _,C;const f=at(l);if(!f)return"";for(const x of e.parts)if(x.type==="skill"&&x.skill_type===f.type&&x.id===f.value)return x.name;return f.type==="domain"?f.value:((C=(_=U==null?void 0:U.data)==null?void 0:_.find(x=>x.id===f.value))==null?void 0:C.name)??f.value}).trim(),n=e.parts.some(l=>l.type==="image"||l.type==="audio"||l.type==="file");!t&&!n||B||(dt((a=L.current)==null?void 0:a.draft),L.current={conversationId:b||"",draft:In($e.current),afterLocalMessageId:(d=y==null?void 0:y[y.length-1])==null?void 0:d.id,streamStarted:!1,waitSession:!b},Et(),We(t,{parts:e.parts,skillIds:e.skillIds,domains:e.domains}))},Mt=p.jsx(p.Fragment,{children:p.jsx(nt,{direction:"vertical",style:{width:"100%",maxWidth:700,margin:"0 auto"},children:p.jsx(nn,{className:st(S.sender,"chat-sender"),capabilities:xt,skills:_t,domains:Ct,value:ne,onChange:Z,onSend:Ft,loading:re||B!==null,onCancel:()=>{const e=j.current;if(e&&!e.streamRequested){Fe();return}vt()}})})});return p.jsx(fn,{children:p.jsxs(Ln.Provider,{value:{onReload:kt,setMessage:P},children:[p.jsxs("div",{className:st(S.layoutSelector,"ai-chat-layout-selector",i==="float-sidebar"&&S.layoutSelectorDraggable),style:{height:"50px",width:"100%",position:"relative"},children:[p.jsx(Bt.Group,{style:{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%, -50%)"},options:[{label:p.jsx(He,{title:h("chat.layoutModal",{defaultValue:"Modal"}),children:p.jsx("span",{children:p.jsx(Nt,{})})}),value:"classic"},{label:p.jsx(He,{title:h("chat.layoutSidebar",{defaultValue:"Sidebar"}),children:p.jsx("span",{children:p.jsx(qt,{})})}),value:"sidebar"},{label:p.jsx(He,{title:h("chat.layoutFloat",{defaultValue:"Float"}),children:p.jsx("span",{children:p.jsx(Kt,{})})}),value:"float-sidebar"}],optionType:"button",onChange:e=>g(e.target.value),value:i}),p.jsxs(nt,{style:{float:"right",marginTop:10},children:[p.jsx(ke,{type:"primary",onClick:()=>{de()},loading:De,icon:p.jsx(tt,{}),style:{display:i==="classic"?"none":"block"}}),p.jsx(Vt,{menu:{items:ee.map(e=>({label:e.label,key:e.key})),onClick:({key:e})=>{O(e)}},placement:"bottomRight",children:p.jsx(ke,{icon:W?p.jsx(me,{size:"small"}):p.jsx(Ot,{}),style:{display:i==="classic"?"none":"block"}})}),p.jsx(ke,{type:"text",onClick:()=>c(!1),children:p.jsx(Ut,{})})]})]}),p.jsxs("div",{className:i==="classic"?S.classicLayout:S.siderLayout,style:{minWidth:i==="classic"?"500px":"400px"},children:[i==="classic"?Lt:null,p.jsxs("div",{className:S.chat,children:[p.jsx(En,{bubble:r,messages:y,loading:jt||De,layout:i,onSendMessage:Rt,hitlSubmitting:B,onHITLSelect:It,showToolCalls:N}),Mt]})]})]})})};export{es as AIChat,es as default};
