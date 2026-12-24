import{w as p,h as o,r,s as l}from"./iframe-DeCQFyBI.js";import{a,d as m}from"./kit-BKZSAuGv.js";import"./preload-helper-PPVm8Dsz.js";l();const{expect:d,screen:h}=__STORYBOOK_MODULE_TEST__,w={title:"Forms/IconPicker"},u=["receipt","house","car","heart-pulse","landmark","plane","shield","zap"];function $({t:n}){const[e,i]=r.useState("receipt"),[c,s]=r.useState(!0);return o`<${a} icon=${e} onClick=${()=>s(!0)}>${n("Symbol ändern","Change the icon")}</${a}>${c&&o`<${m} title=${n("Symbol wählen","Choose an icon")} icons=${u} value=${e} set=${i} onClose=${()=>s(!1)} />`}`}const t={parameters:{text:{de:["Symbol wählen"],en:["Choosing an icon"]},docs:{story:{inline:!1,height:"340px"}}},render:(n,e)=>o`<${$} t=${p(e)} />`,play:async()=>{await d(await h.findByRole("button",{name:"receipt"})).toHaveAttribute("aria-pressed","true")}},S=["Choosing"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: { de: ['Symbol wählen'], en: ['Choosing an icon'] },
    docs: { story: { inline: false, height: '340px' } },
  },
  render: (_, context) => html\`<\${Demo} t=\${words(context)} />\`,
  play: async () => {
    await expect(await screen.findByRole('button', { name: 'receipt' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  },
}`,...t.parameters?.docs?.source}}};export{t as Choosing,S as __namedExportsOrder,w as default};
