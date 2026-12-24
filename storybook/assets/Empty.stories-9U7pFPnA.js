import{E as o,a as s}from"./kit-DxynWS7o.js";import{w as a,h as m}from"./iframe-DVGp_5gy.js";import"./preload-helper-PPVm8Dsz.js";const l={title:"Information/Empty state"},t={parameters:{text:{de:["Mit nächstem Schritt"],en:["With a next step"]}},render:(i,n)=>{const e=a(n);return m`<${o} icon="folder" title=${e("Noch keine Dokumente","No documents yet")}><p>${e("Laden Sie das erste Dokument hoch.","Upload the first one.")}</p><${s} kind="primary" icon="upload">${e("Importieren","Import")}</${s}></${o}>`}},r={parameters:{text:{de:["Alles erledigt"],en:["All done"]}},render:(i,n)=>{const e=a(n);return m`<${o} img="./mascot/mascot-base/mascot-base-480.webp" title=${e("Alles erledigt","All done")}><p>${e("Es gibt gerade keine Aufgaben.","There are no tasks right now.")}</p></${o}>`}},h=["NextStep","WithMascot"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Mit nächstem Schritt'], en: ['With a next step'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<\${Empty} icon="folder" title=\${t('Noch keine Dokumente', 'No documents yet')}><p>\${t('Laden Sie das erste Dokument hoch.', 'Upload the first one.')}</p><\${Btn} kind="primary" icon="upload">\${t('Importieren', 'Import')}</\${Btn}></\${Empty}>\`;
  },
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Alles erledigt'], en: ['All done'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<\${Empty} img="./mascot/mascot-base/mascot-base-480.webp" title=\${t('Alles erledigt', 'All done')}><p>\${t('Es gibt gerade keine Aufgaben.', 'There are no tasks right now.')}</p></\${Empty}>\`;
  },
}`,...r.parameters?.docs?.source}}};export{t as NextStep,r as WithMascot,h as __namedExportsOrder,l as default};
