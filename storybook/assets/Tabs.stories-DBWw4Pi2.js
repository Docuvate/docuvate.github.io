import{w as r,h as n,s as o}from"./iframe-BSaVrB4O.js";import{b as l}from"./parts-CikYND15.js";import"./preload-helper-PPVm8Dsz.js";import"./kit-D9WrxAJK.js";o();const{expect:m}=__STORYBOOK_MODULE_TEST__,b={title:"Layout/Tabs"},a={parameters:{text:{de:["Teile einer Seite"],en:["Parts of a page"]}},render:(t,s)=>{const e=r(s);return n`<${l}
      label=${e("Marktplatz","Marketplace")}
      value="labels"
      items=${[["schemas",e("Schemas","Schemas"),"#schemas",24],["labels",e("Label-Sets","Label sets"),"#labels",6],["automations",e("Automationen","Automations"),"#automations",9]]}
    />`},play:async({canvas:t})=>{await m(t.getAllByRole("link")[1]).toHaveAttribute("aria-current","page")}},d=["Parts"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Teile einer Seite'], en: ['Parts of a page'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<\${Tabs}
      label=\${t('Marktplatz', 'Marketplace')}
      value="labels"
      items=\${[
        ['schemas', t('Schemas', 'Schemas'), '#schemas', 24],
        ['labels', t('Label-Sets', 'Label sets'), '#labels', 6],
        ['automations', t('Automationen', 'Automations'), '#automations', 9],
      ]}
    />\`;
  },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('link')[1]).toHaveAttribute('aria-current', 'page');
  },
}`,...a.parameters?.docs?.source}}};export{a as Parts,d as __namedExportsOrder,b as default};
