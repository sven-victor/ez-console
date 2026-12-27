import{w as d,j as n,a as c,b as g}from"./vendor.JAAaUPVJ.js";import{M as h,d as m,X as p}from"./ant-design-x.DstHRRXA.js";import{a as u,o as k}from"./highlighter.Cxc3q81-.js";import"./vite.CnSqVV0U.js";import"./lodash.Bb75kzRV.js";import"./highlight.DHmnecVl.js";import"./mermaid.DZ7wGgUE.js";import"./refractor.C58rGr2X.js";const w=g(({css:e})=>({viewer:e`
    /* The light markdown theme excludes "-highlightCode-code", but CodeHighlighter
       uses ant-codeHighlighter-code, so fenced blocks pick up pre/code theme rules.
       Reset those so skill preview matches AI chat bubbles. */
    &.x-markdown-light .ant-codeHighlighter pre code,
    &.x-markdown-dark .ant-codeHighlighter pre code {
      background: transparent !important;
      color: unset !important;
      padding: 0;
      margin: 0;
    }
  `})),x=e=>{var a;const{className:r,children:t}=e,o=((a=r==null?void 0:r.match(/language-(\w+)/))==null?void 0:a[1])||"",{isDarkMode:i}=d(),s=i?u:k;return typeof t!="string"?null:o==="mermaid"?n.jsx(h,{children:t}):n.jsx(m,{highlightProps:{style:{...s,'pre[class*="language-"]':{...s['pre[class*="language-"]'],margin:0,borderRadius:0}}},lang:o,children:t})},D=({content:e,className:r,style:t,paragraphTag:o="div",rootClassName:i,components:s={code:x}})=>{const{isDarkMode:a}=d(),{styles:l}=w();return n.jsx(p,{content:e,className:c(r,l.viewer,a?"x-markdown-dark":"x-markdown-light"),style:t,components:s,paragraphTag:o,rootClassName:i})};export{x as Code,D as default};
