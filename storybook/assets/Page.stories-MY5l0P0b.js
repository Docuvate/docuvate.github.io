import{H as r,a as t,b as a,S as i}from"./kit-DxynWS7o.js";import{w as l,h as d}from"./iframe-DVGp_5gy.js";import"./preload-helper-PPVm8Dsz.js";const u={title:"Layout/Page"},n={parameters:{text:{de:["Kopf und Einstellungen"],en:["Header and settings"]}},render:(o,s)=>{const e=l(s);return d`<div><${r} title=${e("Einstellungen","Settings")} text=${e("Sprache, Aussehen und Erinnerungen.","Language, appearance and reminders.")}><${t} kind="primary" icon="check">${e("Speichern","Save")}</${t}></${r}>
      <div class="rows">
        <div class="row"><div><b>${e("Darstellung","Appearance")}</b><small>${e("„System“ folgt Ihrem Gerät.","“System” follows your device.")}</small></div><${a} label=${e("Darstellung","Appearance")} value="system" set=${()=>{}} items=${[["light",e("Hell","Light")],["dark",e("Dunkel","Dark")],["system","System"]]} /></div>
        <div class="row"><div><b>${e("Erinnerung","Reminder")}</b><small>${e("Eine Woche vor jeder Frist, per E-Mail.","One week before every deadline, by email.")}</small></div><${i} on=${!0} set=${()=>{}} label=${e("Erinnerung","Reminder")} /></div>
      </div></div>`}},v=["HeaderAndRows"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Kopf und Einstellungen'], en: ['Header and settings'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<div><\${Head} title=\${t('Einstellungen', 'Settings')} text=\${t('Sprache, Aussehen und Erinnerungen.', 'Language, appearance and reminders.')}><\${Btn} kind="primary" icon="check">\${t('Speichern', 'Save')}</\${Btn}></\${Head}>
      <div class="rows">
        <div class="row"><div><b>\${t('Darstellung', 'Appearance')}</b><small>\${t('„System“ folgt Ihrem Gerät.', '“System” follows your device.')}</small></div><\${Seg} label=\${t('Darstellung', 'Appearance')} value="system" set=\${() => {}} items=\${[
          ['light', t('Hell', 'Light')],
          ['dark', t('Dunkel', 'Dark')],
          ['system', 'System'],
        ]} /></div>
        <div class="row"><div><b>\${t('Erinnerung', 'Reminder')}</b><small>\${t('Eine Woche vor jeder Frist, per E-Mail.', 'One week before every deadline, by email.')}</small></div><\${Switch} on=\${true} set=\${() => {}} label=\${t('Erinnerung', 'Reminder')} /></div>
      </div></div>\`;
  },
}`,...n.parameters?.docs?.source}}};export{n as HeaderAndRows,v as __namedExportsOrder,u as default};
