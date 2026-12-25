import{B as t}from"./kit-C_g07bmp.js";import{S as $,V as g}from"./ui-BspI8K5f.js";import{w as i,h as n}from"./iframe-DeO78LgB.js";import{S as l}from"./fieldTypes-t6nOmOG2.js";import"./values-CklQsVNA.js";import"./preload-helper-PPVm8Dsz.js";const w={title:"Information/Status"},a={parameters:{text:{de:["Etiketten"],en:["Badges"]}},render:(r,d)=>{const e=i(d);return n`<div class="sb-row"><${t}>${e("Entwurf","Draft")}</${t}><${t} tone="ok">${e("Aktiv","Active")}</${t}><${t} tone="warn">${e("Unsicher","Uncertain")}</${t}><${t} tone="err">${e("Fehlgeschlagen","Failed")}</${t}><${t} tone="info">${e("Neu","New")}</${t}></div>`}},s={parameters:{text:{de:["Stand eines Dokuments","Diese Schritte durchläuft ein Dokument."],en:["State of a document","The steps a document goes through. The names come from the app and are in German."]}},render:()=>n`<div class="sb-row">
      ${Object.keys(l).map(r=>n`<${$} key=${r} state=${r} />`)}
    </div>`},o={parameters:{text:{de:["Stand eines Werts","Der Punkt vor einem Wert, der aus einem Dokument gelesen wurde."],en:["State of a value","The dot in front of a value that was read from a document."]}},render:(r,d)=>{const e=i(d);return n`<div class="sb-stack">
      ${[["confirmed",1,e("Bestätigt","Confirmed")],["extracted",.95,e("Erkannt","Read")],["extracted",.6,e("Unsicher","Uncertain")],["suggested",1,e("Vorschlag","Suggested")],["missing",1,e("Fehlt","Missing")],["rejected",1,e("Verworfen","Rejected")]].map(([m,u,c])=>n`<div key=${c} class="sb-row"><${g} st=${m} conf=${u} />${c}</div>`)}
    </div>`}},B=["Badges","DocumentStates","ValueStates"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{\n  parameters: { text: { de: ['Etiketten'], en: ['Badges'] } },\n  render: (_, context) => {\n    const t = words(context);\n    return html`<div class=\"sb-row\"><${Badge}>${t('Entwurf', 'Draft')}</${Badge}><${Badge} tone=\"ok\">${t('Aktiv', 'Active')}</${Badge}><${Badge} tone=\"warn\">${t('Unsicher', 'Uncertain')}</${Badge}><${Badge} tone=\"err\">${t('Fehlgeschlagen', 'Failed')}</${Badge}><${Badge} tone=\"info\">${t('Neu', 'New')}</${Badge}></div>`;\n  },\n}",...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};export{a as Badges,s as DocumentStates,o as ValueStates,B as __namedExportsOrder,w as default};
