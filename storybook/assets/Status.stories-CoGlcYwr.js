import{B as t,D as u}from"./kit-DaiG7Iul.js";import{S as $,V as h}from"./ui-CahfPu4M.js";import{w as m,h as a,I as v}from"./iframe-DgAOCNK7.js";import{S as f}from"./fieldTypes-t6nOmOG2.js";import"./values-DvsdlXT5.js";import"./preload-helper-PPVm8Dsz.js";const D={title:"Information/Status"},s={parameters:{text:{de:["Etiketten"],en:["Badges"]}},render:(r,n)=>{const e=m(n);return a`<div class="sb-row"><${t}>${e("Entwurf","Draft")}</${t}><${t} tone="ok">${e("Aktiv","Active")}</${t}><${t} tone="warn">${e("Unsicher","Uncertain")}</${t}><${t} tone="err">${e("Fehlgeschlagen","Failed")}</${t}><${t} tone="info">${e("Neu","New")}</${t}></div>`}},o={parameters:{text:{de:["Stand eines Dokuments","Diese Schritte durchläuft ein Dokument."],en:["State of a document","The steps a document goes through. The names come from the app and are in German."]}},render:()=>a`<div class="sb-row">
      ${Object.keys(f).map(r=>a`<${$} key=${r} state=${r} />`)}
    </div>`},c={parameters:{text:{de:["Stand eines Werts","Der Punkt vor einem Wert, der aus einem Dokument gelesen wurde."],en:["State of a value","The dot in front of a value that was read from a document."]}},render:(r,n)=>{const e=m(n);return a`<div class="sb-stack">
      ${[["confirmed",1,e("Bestätigt","Confirmed")],["extracted",.95,e("Erkannt","Read")],["extracted",.6,e("Unsicher","Uncertain")],["suggested",1,e("Vorschlag","Suggested")],["missing",1,e("Fehlt","Missing")],["rejected",1,e("Verworfen","Rejected")]].map(([p,g,l])=>a`<div key=${l} class="sb-row"><${h} st=${p} conf=${g} />${l}</div>`)}
    </div>`}},d={parameters:{text:{de:["Labels"],en:["Labels"]}},render:(r,n)=>{const e=m(n);return a`<div class="chips">
      <span class="tagc"><${u} c="var(--dv-color-label-preset-blue)" />${e("Steuer","Tax")}</span
      ><span class="tagc"
        ><${u}
          c="var(--dv-color-label-preset-emerald)"
        />${e("Haus und Garten","House and garden")}</span
      >
    </div>`}},i={parameters:{text:{de:["Hinweis","Etwas, das man wissen sollte, bevor man weitermacht."],en:["Notice","Something to know before going on."]}},render:(r,n)=>{const e=m(n);return a`<div class="reason">
      <${v} n="info" /><span
        >${e("Der Entwurf gilt erst, wenn Sie ihn aktivieren.","The draft only counts once you activate it.")}</span
      >
    </div>`}},T=["Badges","DocumentStates","ValueStates","Labels","Notice"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{\n  parameters: { text: { de: ['Etiketten'], en: ['Badges'] } },\n  render: (_, context) => {\n    const t = words(context);\n    return html`<div class=\"sb-row\"><${Badge}>${t('Entwurf', 'Draft')}</${Badge}><${Badge} tone=\"ok\">${t('Aktiv', 'Active')}</${Badge}><${Badge} tone=\"warn\">${t('Unsicher', 'Uncertain')}</${Badge}><${Badge} tone=\"err\">${t('Fehlgeschlagen', 'Failed')}</${Badge}><${Badge} tone=\"info\">${t('Neu', 'New')}</${Badge}></div>`;\n  },\n}",...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: {
      de: ['Stand eines Dokuments', 'Diese Schritte durchläuft ein Dokument.'],
      en: [
        'State of a document',
        'The steps a document goes through. The names come from the app and are in German.',
      ],
    },
  },
  render: () =>
    html\`<div class="sb-row">
      \${Object.keys(STATE).map((s) => html\`<\${StateBadge} key=\${s} state=\${s} />\`)}
    </div>\`,
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: {
      de: ['Stand eines Werts', 'Der Punkt vor einem Wert, der aus einem Dokument gelesen wurde.'],
      en: ['State of a value', 'The dot in front of a value that was read from a document.'],
    },
  },
  render: (_, context) => {
    const t = words(context);
    return html\`<div class="sb-stack">
      \${[
        ['confirmed', 1, t('Bestätigt', 'Confirmed')],
        ['extracted', 0.95, t('Erkannt', 'Read')],
        ['extracted', 0.6, t('Unsicher', 'Uncertain')],
        ['suggested', 1, t('Vorschlag', 'Suggested')],
        ['missing', 1, t('Fehlt', 'Missing')],
        ['rejected', 1, t('Verworfen', 'Rejected')],
      ].map(
        ([st, conf, text]) =>
          html\`<div key=\${text} class="sb-row"><\${ValState} st=\${st} conf=\${conf} />\${text}</div>\`
      )}
    </div>\`;
  },
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Labels'], en: ['Labels'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<div class="chips">
      <span class="tagc"><\${Dot} c="var(--dv-color-label-preset-blue)" />\${t('Steuer', 'Tax')}</span
      ><span class="tagc"
        ><\${Dot}
          c="var(--dv-color-label-preset-emerald)"
        />\${t('Haus und Garten', 'House and garden')}</span
      >
    </div>\`;
  },
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: {
      de: ['Hinweis', 'Etwas, das man wissen sollte, bevor man weitermacht.'],
      en: ['Notice', 'Something to know before going on.'],
    },
  },
  render: (_, context) => {
    const t = words(context);
    return html\`<div class="reason">
      <\${Icon} n="info" /><span
        >\${t('Der Entwurf gilt erst, wenn Sie ihn aktivieren.', 'The draft only counts once you activate it.')}</span
      >
    </div>\`;
  },
}`,...i.parameters?.docs?.source}}};export{s as Badges,o as DocumentStates,d as Labels,i as Notice,c as ValueStates,T as __namedExportsOrder,D as default};
