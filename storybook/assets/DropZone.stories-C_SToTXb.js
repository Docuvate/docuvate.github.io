import{D as a}from"./parts-CBlYbWWV.js";import{w as o,h as s}from"./iframe-DeO78LgB.js";import"./kit-C_g07bmp.js";import"./preload-helper-PPVm8Dsz.js";const f={title:"Forms/DropZone"},t={parameters:{text:{de:["Bereit"],en:["Ready"]}},render:(d,n)=>{const e=o(n);return s`<${a}
      title=${e("Dateien hierher ziehen","Drag files here")}
      busyTitle=${e("Wird hochgeladen …","Uploading …")}
      hint=${e("PDF, Bilder, Office und E-Mail","PDF, images, Office and email")}
      action=${e("Dateien auswählen","Choose files")}
      add=${()=>{}}
    />`}},r={parameters:{text:{de:["Dateien darüber"],en:["Files above it"]}},render:(d,n)=>{const e=o(n);return s`<${a}
      over
      title=${e("Dateien hierher ziehen","Drag files here")}
      busyTitle=${e("Wird hochgeladen …","Uploading …")}
      hint=${e("PDF, Bilder, Office und E-Mail","PDF, images, Office and email")}
      action=${e("Dateien auswählen","Choose files")}
      add=${()=>{}}
    />`}},i={parameters:{text:{de:["Lädt hoch"],en:["Uploading"]}},render:(d,n)=>{const e=o(n);return s`<${a}
      busy
      title=${e("Dateien hierher ziehen","Drag files here")}
      busyTitle=${e("Wird hochgeladen …","Uploading …")}
      hint=${e("PDF, Bilder, Office und E-Mail","PDF, images, Office and email")}
      action=${e("Dateien auswählen","Choose files")}
      add=${()=>{}}
    />`}},D=["Ready","Over","Busy"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Bereit'], en: ['Ready'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<\${DropZone}
      title=\${t('Dateien hierher ziehen', 'Drag files here')}
      busyTitle=\${t('Wird hochgeladen …', 'Uploading …')}
      hint=\${t('PDF, Bilder, Office und E-Mail', 'PDF, images, Office and email')}
      action=\${t('Dateien auswählen', 'Choose files')}
      add=\${() => {}}
    />\`;
  },
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Dateien darüber'], en: ['Files above it'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<\${DropZone}
      over
      title=\${t('Dateien hierher ziehen', 'Drag files here')}
      busyTitle=\${t('Wird hochgeladen …', 'Uploading …')}
      hint=\${t('PDF, Bilder, Office und E-Mail', 'PDF, images, Office and email')}
      action=\${t('Dateien auswählen', 'Choose files')}
      add=\${() => {}}
    />\`;
  },
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Lädt hoch'], en: ['Uploading'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<\${DropZone}
      busy
      title=\${t('Dateien hierher ziehen', 'Drag files here')}
      busyTitle=\${t('Wird hochgeladen …', 'Uploading …')}
      hint=\${t('PDF, Bilder, Office und E-Mail', 'PDF, images, Office and email')}
      action=\${t('Dateien auswählen', 'Choose files')}
      add=\${() => {}}
    />\`;
  },
}`,...i.parameters?.docs?.source}}};export{i as Busy,r as Over,t as Ready,D as __namedExportsOrder,f as default};
