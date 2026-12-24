import{w as d,h as r,s as u}from"./iframe-DVGp_5gy.js";import{a as c}from"./kit-DxynWS7o.js";import{N as t}from"./parts-Cs9LXEPq.js";import"./preload-helper-PPVm8Dsz.js";u();const{expect:l}=__STORYBOOK_MODULE_TEST__,h={title:"Information/Notice"},o={parameters:{text:{de:["Gut zu wissen"],en:["Good to know"]}},render:(a,n)=>{const e=d(n);return r`<${t}>${e("Der Entwurf gilt erst, wenn Sie ihn aktivieren.","The draft only counts once you activate it.")}</${t}>`}},s={parameters:{text:{de:["Wartet auf Sie"],en:["Waiting for you"]}},render:(a,n)=>{const e=d(n);return r`<${t} tone="warn" icon="circle-help" acts=${r`<${c} kind="primary">${e("Prüfen","Review")}</${c}>`}>${e("Zwei Aufgaben warten auf Sie.","Two tasks are waiting for you.")}</${t}>`}},i={parameters:{text:{de:["Etwas ging schief","Wird beim Erscheinen vorgelesen."],en:["Something went wrong","Read out when it appears."]}},render:(a,n)=>{const e=d(n);return r`<${t} tone="err" acts=${r`<${c}>${e("Noch einmal versuchen","Try again")}</${c}>`}>${e("Die Daten konnten nicht geladen werden.","The data could not be loaded.")}</${t}>`},play:async({canvas:a})=>{await l(a.getByRole("alert")).toBeVisible()}},g=["Neutral","WithAction","Failed"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Gut zu wissen'], en: ['Good to know'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<\${Note}>\${t('Der Entwurf gilt erst, wenn Sie ihn aktivieren.', 'The draft only counts once you activate it.')}</\${Note}>\`;
  },
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Wartet auf Sie'], en: ['Waiting for you'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<\${Note} tone="warn" icon="circle-help" acts=\${html\`<\${Btn} kind="primary">\${t('Prüfen', 'Review')}</\${Btn}>\`}>\${t('Zwei Aufgaben warten auf Sie.', 'Two tasks are waiting for you.')}</\${Note}>\`;
  },
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: {
      de: ['Etwas ging schief', 'Wird beim Erscheinen vorgelesen.'],
      en: ['Something went wrong', 'Read out when it appears.'],
    },
  },
  render: (_, context) => {
    const t = words(context);
    return html\`<\${Note} tone="err" acts=\${html\`<\${Btn}>\${t('Noch einmal versuchen', 'Try again')}</\${Btn}>\`}>\${t('Die Daten konnten nicht geladen werden.', 'The data could not be loaded.')}</\${Note}>\`;
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('alert')).toBeVisible();
  },
}`,...i.parameters?.docs?.source}}};export{i as Failed,o as Neutral,s as WithAction,g as __namedExportsOrder,h as default};
