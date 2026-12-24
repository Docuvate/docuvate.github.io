import{w as o,t as l,d as $,h as r}from"./iframe-DgAOCNK7.js";import{B as n,F as s,S as c,a as t}from"./kit-DaiG7Iul.js";import"./preload-helper-PPVm8Dsz.js";const p={title:"Foundations/Theme comparison"},a={parameters:{text:{de:["Nebeneinander"],en:["Side by side"]}},render:(m,d)=>{const e=o(d);return r`<div class="sb-grid">
      ${l.map(i=>r`<section key=${i.id} class="sb-theme" ...${{[$]:i.id}}>
          <h3>${i.label}</h3>
          <p class="muted">${e("Fällig am 14. März","Due on 14 March")}</p>
          <div class="sb-row"><${n} tone="ok">${e("Bereit","Ready")}</${n}><${n} tone="warn">${e("Unsicher","Uncertain")}</${n}></div>
          <${s} label=${e("Titel","Title")} hint=${e("So finden Sie es wieder.","This is how you find it again.")}><input defaultValue=${e("Rechnung Stadtwerke","City utilities invoice")} /></${s}>
          <div class="sb-row"><${c} on=${!0} set=${()=>{}} label=${e("Erinnerung","Reminder")+", "+i.label} />${e("Erinnerung","Reminder")}</div>
          <div class="sb-row"><${t} kind="primary">${e("Speichern","Save")}</${t}><${t}>${e("Abbrechen","Cancel")}</${t}></div>
        </section>`)}
    </div>`}},v=["SideBySide"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Nebeneinander'], en: ['Side by side'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<div class="sb-grid">
      \${themeCatalog.map(
        (theme) =>
          html\`<section key=\${theme.id} class="sb-theme" ...\${{ [docuvateThemeAttribute]: theme.id }}>
          <h3>\${theme.label}</h3>
          <p class="muted">\${t('Fällig am 14. März', 'Due on 14 March')}</p>
          <div class="sb-row"><\${Badge} tone="ok">\${t('Bereit', 'Ready')}</\${Badge}><\${Badge} tone="warn">\${t('Unsicher', 'Uncertain')}</\${Badge}></div>
          <\${Field} label=\${t('Titel', 'Title')} hint=\${t('So finden Sie es wieder.', 'This is how you find it again.')}><input defaultValue=\${t('Rechnung Stadtwerke', 'City utilities invoice')} /></\${Field}>
          <div class="sb-row"><\${Switch} on=\${true} set=\${() => {}} label=\${t('Erinnerung', 'Reminder') + ', ' + theme.label} />\${t('Erinnerung', 'Reminder')}</div>
          <div class="sb-row"><\${Btn} kind="primary">\${t('Speichern', 'Save')}</\${Btn}><\${Btn}>\${t('Abbrechen', 'Cancel')}</\${Btn}></div>
        </section>\`
      )}
    </div>\`;
  },
}`,...a.parameters?.docs?.source}}};export{a as SideBySide,v as __namedExportsOrder,p as default};
