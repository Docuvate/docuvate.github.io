import{B as s,I as c}from"./kit-BKZSAuGv.js";import{w as l,I as m,h as i}from"./iframe-DeCQFyBI.js";import"./preload-helper-PPVm8Dsz.js";const u={title:"Layout/List"},e={parameters:{text:{de:["Einträge mit Aktionen"],en:["Entries with actions"]}},render:($,a)=>{const n=l(a);return i`<div class="rows box0">
      ${[["calendar-days",n("Fristen erinnern","Remind of deadlines"),n("Eine Woche vorher","One week before"),!0],["folder-input",n("Rechnungen ablegen","File invoices"),n("In den Ordner Finanzen","Into the folder Finance"),!1]].map(([o,t,d,r])=>i`<div key=${t} class="row"><span class="ic"><${m} n=${o} s=${18} /></span><div><b>${t}</b><small>${d}</small></div><${s} tone=${r?"ok":""}>${r?n("An","On"):n("Aus","Off")}</${s}><${c} n="pencil" label=${n("Bearbeiten: ","Edit: ")+t} /></div>`)}
    </div>`}},b=["Entries"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Einträge mit Aktionen'], en: ['Entries with actions'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<div class="rows box0">
      \${[
        [
          'calendar-days',
          t('Fristen erinnern', 'Remind of deadlines'),
          t('Eine Woche vorher', 'One week before'),
          true,
        ],
        [
          'folder-input',
          t('Rechnungen ablegen', 'File invoices'),
          t('In den Ordner Finanzen', 'Into the folder Finance'),
          false,
        ],
      ].map(
        ([icon, name, text, on]) =>
          html\`<div key=\${name} class="row"><span class="ic"><\${Icon} n=\${icon} s=\${18} /></span><div><b>\${name}</b><small>\${text}</small></div><\${Badge} tone=\${on ? 'ok' : ''}>\${on ? t('An', 'On') : t('Aus', 'Off')}</\${Badge}><\${IconBtn} n="pencil" label=\${t('Bearbeiten: ', 'Edit: ') + name} /></div>\`
      )}
    </div>\`;
  },
}`,...e.parameters?.docs?.source}}};export{e as Entries,b as __namedExportsOrder,u as default};
