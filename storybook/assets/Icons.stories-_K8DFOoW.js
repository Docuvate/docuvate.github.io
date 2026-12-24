import{I as t,h as a}from"./iframe-BSaVrB4O.js";import{F as p}from"./fieldTypes-t6nOmOG2.js";import{S as i}from"./workspace-CJc5a21i.js";import"./preload-helper-PPVm8Dsz.js";const f={title:"Foundations/Icons"},c=e=>a`<div class="sb-grid">
    ${e.map(([o,m])=>a`<div key=${o} class="sb-row"><${t} n=${o} s=${20} /><span>${m}</span></div>`)}
  </div>`,n={parameters:{text:{de:["Zur Auswahl","Was Menschen für ein Schema oder eine Automation wählen können."],en:["To choose from","What people can pick for a schema or an automation."]}},render:()=>c(i.map(e=>[e,e]))},s={parameters:{text:{de:["Arten von Feldern"],en:["Kinds of fields","The names come from the app and are in German."]}},render:()=>c(p.map(e=>[e.icon,e.label]))},r={parameters:{text:{de:["Größen"],en:["Sizes"]}},render:()=>a`<div class="sb-row">
      ${[14,16,18,24].map(e=>a`<span key=${e} class="sb-row"><${t} n="receipt" s=${e} />${e}px</span>`)}
    </div>`},S=["Choosable","FieldTypes","Sizes"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: {
      de: ['Zur Auswahl', 'Was Menschen für ein Schema oder eine Automation wählen können.'],
      en: ['To choose from', 'What people can pick for a schema or an automation.'],
    },
  },
  render: () => icons(SCHEMA_ICONS.map((n) => [n, n])),
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: {
      de: ['Arten von Feldern'],
      en: ['Kinds of fields', 'The names come from the app and are in German.'],
    },
  },
  render: () => icons(FIELD_TYPES.map((t) => [t.icon, t.label])),
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Größen'], en: ['Sizes'] } },
  render: () =>
    html\`<div class="sb-row">
      \${[14, 16, 18, 24].map((s) => html\`<span key=\${s} class="sb-row"><\${Icon} n="receipt" s=\${s} />\${s}px</span>\`)}
    </div>\`,
}`,...r.parameters?.docs?.source}}};export{n as Choosable,s as FieldTypes,r as Sizes,S as __namedExportsOrder,f as default};
