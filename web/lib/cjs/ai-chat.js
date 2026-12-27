"use strict";var Mt=Object.defineProperty;var Ft=(a,s,u)=>s in a?Mt(a,s,{enumerable:!0,configurable:!0,writable:!0,value:u}):a[s]=u;var je=(a,s,u)=>Ft(a,typeof s!="symbol"?s+"":s,u);Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const p=require("./vendor.js"),K=require("./index.js"),ne=require("@ant-design/icons"),xe=require("@ant-design/x"),ke=require("@ant-design/x-sdk"),tt=require("@ant-design/x-markdown"),J=require("ahooks"),w=require("antd"),ct=require("antd-style"),m=require("react"),nt=require("react-i18next"),Be=require("dayjs"),$e=require("./contexts.js"),st=require("classnames"),k=require("./components.js"),ot=require("./highlighter.js"),ut=ct.createStyles(({token:a,css:s})=>({layoutSelector:s`
      flex: none;
    `,layoutSelectorDraggable:s`
      cursor: grab;
      touch-action: none;
    `,siderLayout:s`
      width: 100%;
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      background: ${a.colorBgContainer};
      font-family: AlibabaPuHuiTi, ${a.fontFamily}, sans-serif;
    `,classicLayout:s`
      width: 100%;
      max-width: 100%;
      min-width: 0;
      height: 70vh;
      display: flex;
      overflow: hidden;
      background: ${a.colorBgContainer};
      font-family: AlibabaPuHuiTi, ${a.fontFamily}, sans-serif;
    `,sider:s`
      background: ${a.colorBgLayout}80;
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
        color: ${a.colorText};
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
      border-top: 1px solid ${a.colorBorderSecondary};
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
      padding-block: ${a.paddingSM}px ${a.paddingLG}px;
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
      color: ${a.colorText} !important;
    `,senderPrompt:s`
      width: 100%;
      max-width: 700px;
      margin: 0 auto;
      color: ${a.colorText};
    `}));function Dt(a){if(a==null||typeof a!="object")return;const s=a;if(typeof s.tool_call_id!="string"||s.tool_call_id===""||s.kind!=="approval"&&s.kind!=="choice"||s.status!=="pending"&&s.status!=="decided"&&s.status!=="abandoned"||typeof s.title!="string"||typeof s.tool_name!="string"||!Array.isArray(s.options))return;const u=[];for(const i of s.options){if(i==null||typeof i!="object")continue;const c=i;typeof c.id!="string"||typeof c.label!="string"||u.push({id:c.id,label:c.label,description:typeof c.description=="string"?c.description:"",primary:c.primary===!0})}let o="";if(typeof s.arguments=="string")o=s.arguments;else if(s.arguments!=null)try{o=JSON.stringify(s.arguments)}catch{o=""}return{tool_call_id:s.tool_call_id,kind:s.kind,title:s.title,tool_name:s.tool_name,arguments:o,description:"",options:u,status:s.status,selected_option_id:typeof s.selected_option_id=="string"?s.selected_option_id:""}}function rt(a){const s=a;if(s==null||typeof s!="object")return;const u=s.hitl_cards;if(!Array.isArray(u))return;const o=[];for(const i of u){const c=Dt(i);c&&o.push(c)}return o.length>0?o:void 0}function dt(a){return!!(a!=null&&a.some(s=>s.status==="pending"))}function Se(a){return(a??[]).filter(s=>s.status==="pending")}function Ht(a,s){var i;if(!dt(s))return;const u=new Set(s.map(c=>c.tool_call_id)),o=[];for(const c of a??[]){const g=(i=c==null?void 0:c.function)==null?void 0:i.name;!(c!=null&&c.id)||!g||!g.startsWith("ui_")||g==="ui_choose"||u.has(c.id)||o.push({id:c.id,name:g,arguments:typeof c.function.arguments=="string"?c.function.arguments:"",hitlFromHistory:!0})}return o.length>0?o:void 0}function ft(a){return!!a&&(a==="ui_choose"||a.startsWith("ui_"))}function mt(a){return!!a&&a.kind==="approval"&&a.status==="decided"&&a.selected_option_id==="approve"}function at(a,s){const u=new Set(s),o=[];for(const i of a??[])!u.has(i.tool_call_id)||!mt(i)||!i.tool_name||o.push({id:i.tool_call_id,name:i.tool_name,arguments:i.arguments||"",status:"completed"});return o}function Pt(a,s){var i,c;const u=new Map((s??[]).map(g=>[g.tool_call_id,g])),o=[];for(const g of a??[]){const S=(i=g==null?void 0:g.function)==null?void 0:i.name;if(!(g!=null&&g.id)||!S||ft(S))continue;const V=u.get(g.id);V&&!mt(V)||o.push({id:g.id,name:S,arguments:typeof((c=g.function)==null?void 0:c.arguments)=="string"?g.function.arguments:"",status:"completed",title:g.title||void 0})}return o}function Bt(a){var u,o;const s=[];for(const i of a??[]){const c=(u=i==null?void 0:i.function)==null?void 0:u.name;if(!(i!=null&&i.id)||!c||ft(c))continue;const g=i.status==="pending"||i.status==="running"||i.status==="failed"||i.status==="completed"?i.status:"running";s.push({id:i.id,name:c,arguments:typeof((o=i.function)==null?void 0:o.arguments)=="string"?i.function.arguments:"",status:g,title:i.title||void 0})}return s}function we(a,s){const u=[...a??[]];for(const o of s){const i=u.findIndex(c=>c.id===o.id);i>=0?u[i]={...u[i],...o,arguments:o.arguments||u[i].arguments,title:o.title||u[i].title}:u.push(o)}return u}function $t(a,s){if(!(a!=null&&a.length)||!(s!=null&&s.length))return a;const u=new Set(s.map(i=>i.tool_call_id)),o=a.filter(i=>!u.has(i.id));return o.length>0?o:void 0}function Nt(a){return{nodes:a.nodes.map(s=>({...s})),attachments:a.attachments.map(s=>({...s}))}}function it(a){if(a)for(const s of a.attachments)s.previewUrl&&URL.revokeObjectURL(s.previewUrl)}let he=!1;const pt={onChunk:a=>{}};function zt(a,s,u){a(s,o=>{var i;return{message:{...o.message,hitlCards:(i=o.message.hitlCards)==null?void 0:i.map(c=>u.includes(c.tool_call_id)&&c.status!=="abandoned"?{...c,status:"pending",selected_option_id:""}:c)}}})}class gt extends Error{constructor(u,o,i){super(u);je(this,"buffer");je(this,"code");this.buffer=o,this.code=i}}function Ot(a){if(a==null||typeof a!="object")return!1;const s=a;if(s.name==="AbortError")return!0;const u=typeof s.message=="string"?s.message:"";return/aborted/i.test(u)||/BodyStreamBuffer/i.test(u)}class Kt extends ke.AbstractChatProvider{constructor(){super(...arguments);je(this,"conversationKey","")}transformParams(u,o){if(typeof u!="object")throw new Error("requestParams must be an object");return{...(o==null?void 0:o.params)||{},...u||{}}}transformLocalMessage({content:u,parts:o}){return{content:u??"",role:"user",...o&&o.length>0?{parts:o}:{}}}transformMessage(u){const{originMessage:o,chunk:i,status:c}=u||{};if(!i)return{...o,content:(o==null?void 0:o.content)||"",role:"assistant",status:c};c==="updating"&&pt.onChunk(this.conversationKey);let g;try{g=JSON.parse(i.data)}catch{return{...o,content:(o==null?void 0:o.content)||"",role:"assistant",status:c}}const S=g.message_id===(o==null?void 0:o.messageId)?`${(o==null?void 0:o.content)||""}${g.content||""}`:g.content||"";switch(g.event_type){case"tool_call":return{...o,content:S,role:"assistant",messageId:g.message_id,toolCalls:he?we(o==null?void 0:o.toolCalls,Bt(g.tool_calls)):o==null?void 0:o.toolCalls,status:c};case"content":return{...o,content:S,role:"assistant",messageId:g.message_id,status:c};case"error":return{...o,content:S,role:"assistant",error:g.content,messageId:g.message_id,status:c};case"client_tool_pending":return{...o,content:S||"",role:"assistant",pendingClientToolCalls:g.client_tool_calls,messageId:g.message_id,status:c};case"hitl_pending":return{...o,content:S||"",role:"assistant",pendingClientToolCalls:g.client_tool_calls,hitlCards:g.hitl_cards,toolCalls:$t(o==null?void 0:o.toolCalls,g.hitl_cards),messageId:g.message_id,status:c};default:return{...o,content:S||(o==null?void 0:o.content)||"",role:"assistant",messageId:g.message_id||(o==null?void 0:o.messageId),status:c}}}}const lt=new Map,Vt=a=>{let s=lt.get(a);return s||(s=new Kt({request:ke.XRequest(`/api/ai/chat/sessions/${a}`,{manual:!0,middlewares:{onRequest:async(u,o)=>{const i=localStorage.getItem("orgID"),{sessionId:c}=o.params??{},g={...o.headers,"Accept-Language":localStorage.getItem("i18nextLng")||"en-US",Authorization:`Bearer ${localStorage.getItem("token")}`,...i?{"X-Scope-OrgID":i}:{}};return[c?`/api/ai/chat/sessions/${c}`:u,{...o,headers:g}]},onResponse:async u=>{if(u.ok)return u;let o=`Fetch failed with status ${u.status}`,i;try{const c=await u.clone().json();typeof c.err=="string"&&c.err&&(o=c.err),typeof c.code=="string"&&(i=c.code)}catch{}throw i==="E4001"?new gt(o,[],i):new Error(o)}}})}),lt.set(a,s)),s.conversationKey=a,s},Ut=a=>{var g;const{className:s,children:u}=a,o=((g=s==null?void 0:s.match(/language-(\w+)/))==null?void 0:g[1])||"",{isDarkMode:i}=ct.useThemeMode(),c=i?ot.oneDark:ot.oneLight;return typeof u!="string"?null:o==="mermaid"?p.jsxRuntimeExports.jsx(xe.Mermaid,{children:u}):p.jsxRuntimeExports.jsx(xe.CodeHighlighter,{highlightProps:{style:{...c,'pre[class*="language-"]':{...c['pre[class*="language-"]'],margin:0,borderRadius:0}}},lang:o,children:u})},Wt=m.createContext({});function Re(a){if(!a||a.length===0)return[];const s=new Set,u=[];for(const o of a){const i=o.trim();!i||s.has(i)||(s.add(i),u.push(i))}return u}const Xt=({bubble:a={},messages:s,loading:u,onSendMessage:o,hitlSubmitting:i,onHITLSelect:c,showToolCalls:g=!1})=>{const{styles:S}=ut(),[V,Ee]=m.useState({}),R=m.useMemo(()=>{const y={code:Ut,img:k.EzFileImage};if(!a.components)return y;const v={...y};for(const q in a.components){const j=a.components[q];if(typeof j=="string"){v[q]=j;continue}v[q]=D=>p.jsxRuntimeExports.jsx(j,{...D,onSendMessage:o})}return v},[o,a.components]),{contentRender:se=(y,v,q,j)=>v.role==="user"&&k.userBubbleHasParts(j==null?void 0:j.parts)?p.jsxRuntimeExports.jsx(k.ChatPartBody,{parts:j.parts,components:R}):y?p.jsxRuntimeExports.jsx(tt.XMarkdown,{paragraphTag:"div",content:y,components:R,dompurifyConfig:k.ezFileDomPurifyConfig,...v.role==="user"?{config:{breaks:!0}}:{}}):null,footerRender:U=({message:y})=>{if(y.error)return p.jsxRuntimeExports.jsx("div",{children:p.jsxRuntimeExports.jsx(tt.XMarkdown,{content:y.error,components:R,dompurifyConfig:k.ezFileDomPurifyConfig})})}}=a,G=m.useMemo(()=>(s||[]).map(y=>{const v=Se(y.message.hitlCards);return{...y.message,key:y.id,...v.length?{variant:"borderless",styles:{...y.message.content?{}:{content:{display:"none"}},body:{width:"100%",maxWidth:"100%"},footer:{width:"100%"}}}:{},contentRender:(q,j)=>se(q,{...j,role:y.message.role},o,y.message),footer:(q,j)=>{const D=U==null?void 0:U(y,j,o),Y=g&&y.message.role==="assistant"?y.message.toolCalls??[]:[],Q=y.message.content||"",oe=y.status==="loading"||y.status==="updating",h=Q||Y.length>0?p.jsxRuntimeExports.jsx(k.ChatMessageActions,{text:Q,tools:Y,live:oe,align:y.message.role==="user"?"end":"start"},oe?"live":"settled"):null;if(!v.length)return!h&&!D?void 0:p.jsxRuntimeExports.jsxs(w.Flex,{vertical:!0,gap:8,style:{width:Y.length>0?"100%":void 0},children:[h,D]});const Z=(i==null?void 0:i.messageId)===y.id;return p.jsxRuntimeExports.jsxs(w.Flex,{className:"hitl-card-stack",vertical:!0,gap:8,style:{width:"100%"},children:[h,D||null,v.map(H=>{const be=`${y.id}:${H.tool_call_id}`,W=V[be]||H.selected_option_id;return p.jsxRuntimeExports.jsx(k.HITLCard,{card:W&&W!==H.selected_option_id?{...H,selected_option_id:W}:H,submitting:Z,onSelect:Z?void 0:z=>{Ee(Ie=>({...Ie,[be]:z})),c==null||c(y.id,H.tool_call_id,z)}},H.tool_call_id)})]})}}}).filter(y=>{var v;return y.content||k.userBubbleHasParts(y.parts)||Se(y.hitlCards).length||g&&(((v=y.toolCalls)==null?void 0:v.length)??0)>0}),[s,se,U,o,i,c,V,g]);return p.jsxRuntimeExports.jsx("div",{className:S.chatList,children:p.jsxRuntimeExports.jsx(w.Spin,{spinning:u,children:p.jsxRuntimeExports.jsx(xe.Bubble.List,{items:G,style:{height:"100%",paddingInline:"16px"},roles:{assistant:{placement:"start",loadingRender:()=>p.jsxRuntimeExports.jsx(w.Spin,{size:"small"})},user:{placement:"end"}},role:{assistant:{placement:"start",loadingRender:()=>p.jsxRuntimeExports.jsx(w.Spin,{size:"small"})},user:{placement:"end"}}})})})},ht=({bubble:a={},ephemeralSystemPrompts:s,clientTools:u,defaultSkillDomains:o})=>{var Qe,Ze,et;const{layout:i,setVisible:c,setLayout:g,onCallAI:S,activeConversationKey:V,setActiveConversationKey:Ee,conversations:R,fetchConversationsLoading:se,getEphemeralSystemPrompts:U,getClientTools:G,registerGlobalAI:y}=$e.useAI(),{t:v}=nt.useTranslation("ai"),{t:q}=nt.useTranslation("common"),{styles:j}=ut(),{siteConfig:D}=$e.useSite(),Y=(D==null?void 0:D.show_tool_calls)??!1;he=Y;const Q=e=>({key:e.id,label:e.title,group:Be(e.start_time).isSame(Be(),"day")?v("chat.today"):Be(e.start_time).format("YYYY-MM-DD")}),{conversations:oe,activeConversationKey:h,setActiveConversationKey:Z,addConversation:H,setConversations:be,getConversation:W,setConversation:z,removeConversation:Ie,getMessages:xt}=ke.useXConversations({defaultActiveConversationKey:V,defaultConversations:(R==null?void 0:R.map(e=>Q(e)))||[]});m.useEffect(()=>{Ee(h)},[h]);const{message:ee}=w.App.useApp(),Te=(o==null?void 0:o.join("\0"))??"",re=m.useMemo(()=>Re(Te?Te.split("\0"):[]),[Te]),Ae=(s==null?void 0:s.join("\0"))??"",qe=m.useMemo(()=>Re(Ae?Ae.split("\0"):[]),[Ae]);m.useEffect(()=>{if(!(qe.length===0&&!(u!=null&&u.length)))return y({ephemeralSystemPrompts:qe,tools:u})},[qe,u,y]);const[ae,te]=m.useState(()=>({nodes:k.setDomainChips([{type:"text",id:k.newId(),text:""}],re),attachments:[]}));m.useEffect(()=>{te(e=>{const t=k.setDomainChips(e.nodes,re);return t===e.nodes?e:{...e,nodes:t}})},[re]);const ie=m.useMemo(()=>{const e=[];for(const t of ae.nodes){if(t.type!=="skill")continue;const n=k.parseSkillNodeId(t.id);n&&e.push({type:n.type,value:n.value})}return e},[ae.nodes]),{data:Ne}=J.useRequest(()=>K.api.system.listSkillDomains()),{data:X}=J.useRequest(()=>K.api.system.listSkills({current:1,page_size:500})),bt=m.useMemo(()=>((X==null?void 0:X.data)??[]).map(e=>({id:e.id,name:e.name})),[X]),yt=m.useMemo(()=>{const e=new Set;for(const t of Ne??[])t&&e.add(t);for(const t of re)e.add(t);for(const t of ie)t.type==="domain"&&t.value&&e.add(t.value);return[...e]},[Ne,re,ie]),[ze,Oe]=m.useState({});m.useEffect(()=>{R!=null&&R.length&&Oe(e=>{let t=!1;const n={...e};for(const r of R)!r.id||!r.model_id||n[r.id]===r.model_id||(n[r.id]=r.model_id,t=!0);return t?n:e})},[R]);const ye=m.useMemo(()=>{var e;return h?ze[h]??((e=R==null?void 0:R.find(t=>t.id===h))==null?void 0:e.model_id)??"":""},[h,ze,R]),{data:le}=J.useRequest(()=>K.api.ai.getAiModel({id:ye}),{ready:ye!=="",refreshDeps:[ye]}),_t=le&&le.id===ye?{image_in:((Qe=le.capabilities)==null?void 0:Qe.image_in)===!0,audio_in:((Ze=le.capabilities)==null?void 0:Ze.audio_in)===!0,document_in:((et=le.capabilities)==null?void 0:et.document_in)===!0}:{image_in:!1,audio_in:!1,document_in:!1},[ce,Ke]=m.useState(),L=m.useRef(null),{onRequest:P,messages:x,isRequesting:ue,abort:Ct,onReload:vt,setMessages:de,setMessage:B}=ke.useXChat({provider:Vt(h),conversationKey:h,defaultMessages:[],requestPlaceholder:()=>({content:q("loading"),role:"assistant"}),requestFallback:(e,{error:t})=>{if(Ot(t))return{content:"",role:"assistant"};if(t instanceof gt){const n=L.current;return n&&t.code==="E4001"&&(n.earlyError=t.message),{content:t.buffer.join(""),role:"assistant",error:t.message}}return{content:`${t}`,role:"assistant"}}}),$=m.useCallback(()=>{const e={domains:ie.filter(r=>r.type==="domain").map(r=>r.value),skill_ids:ie.filter(r=>r.type==="skill").map(r=>r.value)},t=Re(U());t.length>0&&(e.ephemeral_system_prompts=t);const n=G();return n.length>0&&(e.client_tools=n.map(r=>({name:r.name,description:r.description,parameters:r.parameters}))),e},[ie,U,G]),jt=m.useRef(new Map),Le=m.useRef(new Map),fe=m.useRef(h);fe.current=h;const I=m.useRef(!1),O=m.useRef(!1),Me=m.useRef(0),E=m.useRef(null),A=m.useRef(null),Ve=m.useRef(()=>{}),me=m.useRef(null),[N,M]=m.useState(null);pt.onChunk=e=>{const t=A.current;t&&t.conversationId===e&&(t.streamStarted=!0);const n=me.current;n&&n.conversationId===e&&(n.streamStarted=!0);const r=L.current;r&&r.conversationId===e&&(r.streamStarted=!0)};const _e=m.useCallback(async e=>{const t=[],n=G();for(const r of e){if(r.name==="ui_choose")continue;const d=n.find(l=>l.name===r.name);if(!d){t.push({tool_call_id:r.id,content:JSON.stringify({error:`Client tool "${r.name}" is not available on the current page`,available_tools:n.map(l=>l.name)})});continue}try{const l=await Promise.resolve(d.handler(r.arguments));t.push({tool_call_id:r.id,content:l!=null&&l.trim()?l:JSON.stringify({ok:!0})})}catch(l){const f=l instanceof Error?l.message:String(l);t.push({tool_call_id:r.id,content:JSON.stringify({error:f})})}}return t},[G]),Ce=m.useCallback((e,t)=>{const n=Le.current.get(e);if(n&&n.calls===t)return n.promise;const r=_e(t);return Le.current.set(e,{calls:t,promise:r}),r},[_e]),ve=m.useCallback(e=>{e&&Le.current.delete(e)},[]),Ue=m.useCallback(async e=>{if(e.filter(r=>r.name!=="ui_choose").length===0)return;const n=await _e(e);P({content:"",client_tool_results:n,...$()})},[_e,P,$]),Fe=m.useCallback(()=>{const e=E.current;!e||e.streamRequested||e.posted||(Me.current+=1,E.current=null,I.current=!1,O.current=!1,A.current=null,M(null),e.revert())},[]),We=m.useCallback(async(e,t,n,r)=>{if(I.current)return;const d=++Me.current,l=fe.current;if(!l){M(null);return}const f=n.map(C=>C.tool_call_id),b=()=>zt(B,e,f),_={generation:d,streamRequested:!1,posted:!1,revert:b};E.current=_,I.current=!0;try{let C=[];if(t!=null&&t.length&&(C=await Ce(l,t)),Me.current!==d||fe.current!==l){E.current===_&&(E.current=null,I.current=!1,O.current=!1,A.current=null,M(null),b());return}A.current={conversationId:l,messageId:e,decisionIDs:f,streamStarted:!1,reconciling:!1,submit:r},_.posted=!0,P({content:"",...C.length>0?{client_tool_results:C}:{},hitl_decisions:n,...$()})}catch{const C=A.current;if(_.posted&&C&&E.current===_){C.reconciling||(C.reconciling=!0,Ve.current(C));return}A.current=null,E.current===_&&(E.current=null),I.current=!1,O.current=!1,M(null),b()}},[Ce,P,$,B]),pe=m.useCallback(()=>{const e=fe.current,t=de;let n=[],r;if(t(d=>{var b;n=[],r=(b=d[d.length-1])==null?void 0:b.id;let l=!1;const f=d.map(_=>{const C=_.message.hitlCards;return C!=null&&C.some(F=>F.status==="pending")?(l=!0,n.push({id:_.id,cards:C}),{..._,message:{..._.message,hitlCards:C.map(F=>F.status==="pending"?{...F,status:"abandoned"}:F)}}):_});return l?f:d}),e&&n.length>0){const d=n;me.current={conversationId:e,afterMessageId:r,streamStarted:!1,restore:()=>{t(l=>l.map(f=>{const b=d.find(_=>_.id===f.id);return b?{...f,message:{...f.message,hitlCards:b.cards}}:f}))}}}M(null)},[de]),Rt=m.useCallback((e,t,n)=>{if(N||I.current)return;let r;if(!B(e,f=>{const b=f.message.hitlCards,_=b==null?void 0:b.find(T=>T.tool_call_id===t);if(!b||!_||_.status!=="pending")return{};const C=b.map(T=>T.tool_call_id===t?{...T,selected_option_id:n}:T),F=C.filter(T=>T.status==="pending");return F.length>0&&F.every(T=>T.selected_option_id)&&(r={calls:f.message.pendingClientToolCalls,decisions:F.map(T=>({tool_call_id:T.tool_call_id,option_id:T.selected_option_id}))}),{message:{...f.message,hitlCards:C}}})||!r)return;const l={messageId:e,toolCallId:t,optionId:n};M(l),We(e,r.calls,r.decisions,l)},[N,B,We]);m.useEffect(()=>{const e=E.current;e&&!e.streamRequested&&Fe();const t=A.current;if(t&&h===t.conversationId&&!t.streamStarted){I.current=!0,M(t.submit);return}(!t||t.conversationId!==h)&&(I.current=!1),M(null)},[h,Fe]),m.useEffect(()=>{const e=E.current;if(ue){e&&(e.streamRequested=!0),(e||I.current)&&(O.current=!0);return}O.current&&(O.current=!1,I.current=!1)},[ue]);const Xe=m.useCallback(e=>{e.streamStarted=!0,B(e.messageId,t=>{var d;const n=(d=t.message.hitlCards)==null?void 0:d.map(l=>e.decisionIDs.includes(l.tool_call_id)&&l.status==="pending"?{...l,status:"decided"}:l),r=he?at(n,e.decisionIDs):[];return{message:{...t.message,hitlCards:n,...r.length?{toolCalls:we(t.message.toolCalls,r)}:{}}}}),ve(e.conversationId),A.current=null,E.current=null,I.current=!1,O.current=!1,M(null)},[ve,B]),Je=m.useCallback(()=>{A.current=null,E.current=null,I.current=!1,O.current=!1,M(null)},[]),De=m.useCallback(async e=>{let t=null;try{const n=await K.api.ai.getChatSession({sessionId:e.conversationId});t=new Map;for(const r of n.messages??[])for(const d of rt(r.metadata)??[])t.set(d.tool_call_id,d)}catch{t=null}if(fe.current!==e.conversationId||A.current!==e){e.reconciling=!1;return}B(e.messageId,n=>{var l;const r=(l=n.message.hitlCards)==null?void 0:l.map(f=>{if(!e.decisionIDs.includes(f.tool_call_id)||f.status==="abandoned")return f;const b=t==null?void 0:t.get(f.tool_call_id);return(b==null?void 0:b.status)==="pending"?{...b,status:"pending",selected_option_id:""}:b||{...f,status:"decided"}}),d=he?at(r,e.decisionIDs):[];return{message:{...n.message,hitlCards:r,...d.length?{toolCalls:we(n.message.toolCalls,d)}:{}}}}),Je()},[Je,B]);Ve.current=e=>{De(e)},m.useEffect(()=>{const e=A.current;if(!e||!(x!=null&&x.length)||h!==e.conversationId)return;const t=x.findIndex(r=>r.id===e.messageId);if(t<0)return;const n=[...x.slice(t+1)].reverse().find(r=>r.message.role==="assistant");if(n){if(n.status==="updating"||e.streamStarted||n.status==="success"){Xe(e);return}n.status==="loading"||n.status==="local"||e.reconciling||(e.reconciling=!0,De(e))}},[x,h,Xe,De]),m.useEffect(()=>{const e=me.current;if(!e||!(x!=null&&x.length)||h!==e.conversationId||e.afterMessageId!==void 0&&!x.some(r=>r.id===e.afterMessageId))return;const t=e.afterMessageId===void 0?-1:x.findIndex(r=>r.id===e.afterMessageId),n=[...x.slice(t+1)].reverse().find(r=>r.message.role==="assistant");if(n&&!((n.status==="loading"||n.status==="local")&&!e.streamStarted)){if(n.status==="updating"||n.status==="success"||e.streamStarted){me.current=null,ve(e.conversationId);return}me.current=null,e.restore()}},[x,h,ve]),m.useEffect(()=>{const e=L.current;if(!e||e.waitSession||!(x!=null&&x.length)||e.conversationId&&h!==e.conversationId)return;const t=e.afterLocalMessageId===void 0?-1:x.findIndex(f=>f.id===e.afterLocalMessageId),n=x.slice(t+1),r=[...n].reverse().find(f=>f.message.role==="user"&&f.status==="local"),d=[...n].reverse().find(f=>f.message.role==="assistant");if(!d||(d.status==="loading"||d.status==="local")&&!e.streamStarted)return;if(d.status==="updating"||d.status==="success"||e.streamStarted){it(e.draft),L.current=null;return}if(d.status!=="error"&&!e.earlyError)return;const l=e.earlyError||(typeof d.message.error=="string"?d.message.error:"")||d.message.content;l&&ee.error(l),te(e.draft),de(f=>{const b=new Set;return r&&b.add(r.id),b.add(d.id),f.filter(_=>!b.has(_.id))}),L.current=null},[x,h,ee,de]),m.useEffect(()=>{var r;if(ue||!(x!=null&&x.length)||!h)return;const e=x[x.length-1],t=(r=e==null?void 0:e.message)==null?void 0:r.pendingClientToolCalls;if(!(t!=null&&t.length))return;const n=jt.current;if(n.get(h)!==t){if(n.set(h,t),dt(e.message.hitlCards)){t.every(d=>d.hitlFromHistory)||Ce(h,t);return}Ue(t)}},[ue,x,h,Ce,Ue]);const{run:wt,loading:kt}=J.useRequest(async e=>await K.api.ai.getChatSession({sessionId:e}),{manual:!0,onError:()=>{ee.error(v("chat.fetchConversationFailed",{defaultValue:"Failed to fetch conversation"}))},onSuccess:e=>{var d;if(x&&x.length>0&&(x[x.length-1].status==="loading"||x.length>e.messages.length))return;const t=[];let n={id:"",message:{content:"",role:"assistant"},status:"success"};const r=()=>{var b;const l=Se(n.message.hitlCards),f=n.message.toolCalls??[];n.message.content.length===0&&!l.length&&f.length===0||t.push({id:n.id,message:{content:n.message.content,role:n.message.role,...f.length?{toolCalls:f}:{},...l.length?{hitlCards:l}:{},...l.length&&((b=n.message.pendingClientToolCalls)!=null&&b.length)?{pendingClientToolCalls:n.message.pendingClientToolCalls}:{}},status:n.status})};for(const l of e.messages)switch(l.role){case"assistant":n.status=l.status==="completed"&&n.status==="success"?"success":"error",n.message.role="assistant",n.id!==l.id&&l.content&&(n.message.content=l.content),n.id=l.id;{const f=rt(l.metadata),b=he?Pt(l.tool_calls,f):[];if(b.length&&(n.message.toolCalls=we(n.message.toolCalls,b)),f!=null&&f.length){n.message.hitlCards=[...n.message.hitlCards??[],...f];const _=Ht(l.tool_calls,f);_!=null&&_.length&&(n.message.pendingClientToolCalls=[...n.message.pendingClientToolCalls??[],..._])}}break;case"user":(n.message.content.length>0||Se(n.message.hitlCards).length||(((d=n.message.toolCalls)==null?void 0:d.length)??0)>0)&&(r(),n={id:"",message:{content:"",role:"assistant"},status:"success"});{const f=k.partsFromMetadata(l.metadata);t.push({id:l.id,message:{content:l.content,role:l.role,...f?{parts:f}:{}},status:l.status==="completed"?"success":"error"})}break}r(),de(t)}}),{run:ge,loading:He}=J.useRequest(async(e,t,n=!1,r,d,l)=>({session:await K.api.ai.createChatSession({title:v("chat.defaultConversationTitle"),model_id:"",messages:t||[],anonymous:n}),message:e,domains:r,skill_ids:d,parts:l}),{manual:!0,onError:()=>{ee.error(v("chat.createConversationFailed",{defaultValue:"Failed to create conversation"}));const e=L.current;e!=null&&e.waitSession&&(te(e.draft),L.current=null)},onSuccess:({session:e,message:t,domains:n,skill_ids:r,parts:d})=>{e.id&&e.model_id&&Oe(f=>f[e.id]===e.model_id?f:{...f,[e.id]:e.model_id}),H(Q(e),"prepend"),Z(e.id);const l=L.current;l!=null&&l.waitSession&&(l.conversationId=e.id,l.waitSession=!1),(t!==void 0||d&&d.length>0)&&Ke({message:t??"",sessionId:e.id,domains:n,skill_ids:r,parts:d})}}),Ge=m.useCallback((e,t)=>{if(N)return;const n=t==null?void 0:t.parts,r=n==null?void 0:n.some(f=>f.type==="image"||f.type==="audio"||f.type==="file");if(!e&&!r&&(!n||n.length===0))return;const d=$(),l={content:e,ephemeral_system_prompts:d.ephemeral_system_prompts,client_tools:d.client_tools,domains:(t==null?void 0:t.domains)??d.domains,skill_ids:(t==null?void 0:t.skillIds)??d.skill_ids,...n&&n.length>0?{parts:n}:{}};if(!h){ge(e,void 0,!1,l.domains,l.skill_ids,n);return}pe(),P(l)},[N,$,h,pe,P,ge]),St=e=>{!e||N||Ge(e)};m.useEffect(()=>{be((R==null?void 0:R.map(e=>Q(e)))||[])},[R]);const{run:Et}=J.useRequest(async e=>await K.api.ai.deleteChatSession({sessionId:e}),{manual:!0,onError(e,[t]){ee.error(v("chat.deleteConversationFailed",{defaultValue:"Failed to delete conversation"}));const n=W(t);n&&z(t,{...n,loading:!1})},onSuccess(e,[t]){Ie(t)}}),{run:It}=J.useRequest(async e=>K.api.ai.generateChatSessionTitle({sessionId:e},{title:""}),{manual:!0,onSuccess:({title:e},[t])=>{const n=W(t);n&&z(t,{...n,title:e,loading:!1})},onError:(e,[t])=>{ee.error(v("chat.titleGenerationFailed",{defaultValue:"Failed to generate title: {{error}}",error:e.message||e}));const n=W(t);n&&z(t,{...n,loading:!1})}});m.useEffect(()=>{if(h&&(ce==null?void 0:ce.sessionId)===h){const{message:e,domains:t,skill_ids:n,parts:r}=ce;setTimeout(()=>{pe();const d=$();P({content:e,ephemeral_system_prompts:d.ephemeral_system_prompts,client_tools:d.client_tools,...t!==void 0?{domains:t}:{domains:d.domains},...n!==void 0?{skill_ids:n}:{skill_ids:d.skill_ids},...r&&r.length>0?{parts:r}:{}})},1e3),Ke(void 0)}},[h,ce,$,pe,P]),m.useEffect(()=>{if(h){const e=xt(h);if(e&&e.length>0)return;wt(h)}},[h]);const Ye=m.useRef(()=>{});Ye.current=(e,t)=>{const n=$e.normalizeCallAIOptions(t),r=n.domains!==void 0?Re(n.domains):void 0;if(r!==void 0&&te(d=>{const l=k.setDomainChips(d.nodes,r);return l===d.nodes?d:{...d,nodes:l}}),n.newSession===!1&&h){if(N)return;pe(),P({content:e,...$(),...r!==void 0?{domains:r}:{}});return}ge(e,n.messages,n.anonymous??!0,r)},m.useEffect(()=>{S&&S((e,t)=>{Ye.current(e,t)})},[S]);const Tt=p.jsxRuntimeExports.jsxs("div",{className:j.sider,children:[p.jsxRuntimeExports.jsx(w.Button,{onClick:()=>{ge()},type:"link",className:j.addBtn,icon:p.jsxRuntimeExports.jsx(ne.PlusOutlined,{}),loading:He,children:v("chat.newConversation",{defaultValue:"New Conversation"})}),p.jsxRuntimeExports.jsx(w.Spin,{spinning:se,wrapperClassName:j.conversationsSpin,children:p.jsxRuntimeExports.jsx(xe.Conversations,{items:oe,activeKey:h,onActiveChange:async e=>{e&&Z(e)},className:j.conversations,groupable:!0,styles:{item:{padding:"0 8px"}},menu:e=>({items:[{label:v("chat.regenerateTitle"),key:"regenerateTitle",icon:p.jsxRuntimeExports.jsx(ne.ReloadOutlined,{}),onClick:()=>{z(e.key,{...e,loading:!0}),It(e.key)}},{label:q("delete"),key:"delete",icon:p.jsxRuntimeExports.jsx(ne.DeleteOutlined,{}),danger:!0,onClick:()=>{z(e.key,{...e,loading:!0}),Et(e.key)}}]})})})]}),Pe=m.useRef(ae);Pe.current=ae;const At=m.useCallback(()=>{te(e=>({nodes:k.clearSentDraft(e.nodes),attachments:[]}))},[]),qt=e=>{var r,d;const t=k.deriveContent(Pe.current.nodes,()=>"",l=>{var b,_;const f=k.parseSkillNodeId(l);if(!f)return"";for(const C of e.parts)if(C.type==="skill"&&C.skill_type===f.type&&C.id===f.value)return C.name;return f.type==="domain"?f.value:((_=(b=X==null?void 0:X.data)==null?void 0:b.find(C=>C.id===f.value))==null?void 0:_.name)??f.value}).trim(),n=e.parts.some(l=>l.type==="image"||l.type==="audio"||l.type==="file");!t&&!n||N||(it((r=L.current)==null?void 0:r.draft),L.current={conversationId:h||"",draft:Nt(Pe.current),afterLocalMessageId:(d=x==null?void 0:x[x.length-1])==null?void 0:d.id,streamStarted:!1,waitSession:!h},At(),Ge(t,{parts:e.parts,skillIds:e.skillIds,domains:e.domains}))},Lt=p.jsxRuntimeExports.jsx(p.jsxRuntimeExports.Fragment,{children:p.jsxRuntimeExports.jsx(w.Space,{direction:"vertical",style:{width:"100%",maxWidth:700,margin:"0 auto"},children:p.jsxRuntimeExports.jsx(k.ChatComposer,{className:st(j.sender,"chat-sender"),capabilities:_t,skills:bt,domains:yt,value:ae,onChange:te,onSend:qt,loading:ue||N!==null,onCancel:()=>{const e=E.current;if(e&&!e.streamRequested){Fe();return}Ct()}})})});return p.jsxRuntimeExports.jsx(xe.XProvider,{children:p.jsxRuntimeExports.jsxs(Wt.Provider,{value:{onReload:vt,setMessage:B},children:[p.jsxRuntimeExports.jsxs("div",{className:st(j.layoutSelector,"ai-chat-layout-selector",i==="float-sidebar"&&j.layoutSelectorDraggable),style:{height:"50px",width:"100%",position:"relative"},children:[p.jsxRuntimeExports.jsx(w.Radio.Group,{style:{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%, -50%)"},options:[{label:p.jsxRuntimeExports.jsx(w.Tooltip,{title:v("chat.layoutModal",{defaultValue:"Modal"}),children:p.jsxRuntimeExports.jsx("span",{children:p.jsxRuntimeExports.jsx(p.LuAppWindow,{})})}),value:"classic"},{label:p.jsxRuntimeExports.jsx(w.Tooltip,{title:v("chat.layoutSidebar",{defaultValue:"Sidebar"}),children:p.jsxRuntimeExports.jsx("span",{children:p.jsxRuntimeExports.jsx(p.LuPanelRight,{})})}),value:"sidebar"},{label:p.jsxRuntimeExports.jsx(w.Tooltip,{title:v("chat.layoutFloat",{defaultValue:"Float"}),children:p.jsxRuntimeExports.jsx("span",{children:p.jsxRuntimeExports.jsx(p.LuPictureInPicture2,{})})}),value:"float-sidebar"}],optionType:"button",onChange:e=>g(e.target.value),value:i}),p.jsxRuntimeExports.jsxs(w.Space,{style:{float:"right",marginTop:10},children:[p.jsxRuntimeExports.jsx(w.Button,{type:"primary",onClick:()=>{ge()},loading:He,icon:p.jsxRuntimeExports.jsx(ne.PlusOutlined,{}),style:{display:i==="classic"?"none":"block"}}),p.jsxRuntimeExports.jsx(w.Dropdown,{menu:{items:oe.map(e=>({label:e.label,key:e.key})),onClick:({key:e})=>{Z(e)}},placement:"bottomRight",children:p.jsxRuntimeExports.jsx(w.Button,{icon:se?p.jsxRuntimeExports.jsx(w.Spin,{size:"small"}):p.jsxRuntimeExports.jsx(ne.HistoryOutlined,{}),style:{display:i==="classic"?"none":"block"}})}),p.jsxRuntimeExports.jsx(w.Button,{type:"text",onClick:()=>c(!1),children:p.jsxRuntimeExports.jsx(ne.CloseOutlined,{})})]})]}),p.jsxRuntimeExports.jsxs("div",{className:i==="classic"?j.classicLayout:j.siderLayout,style:{minWidth:0,width:"100%",maxWidth:"100%"},children:[i==="classic"?Tt:null,p.jsxRuntimeExports.jsxs("div",{className:j.chat,children:[p.jsxRuntimeExports.jsx(Xt,{bubble:a,messages:x,loading:kt||He,layout:i,onSendMessage:St,hitlSubmitting:N,onHITLSelect:Rt,showToolCalls:Y}),Lt]})]})]})})};exports.AIChat=ht;exports.default=ht;
