import{w as l,h as o,r as s,s as p}from"./iframe-DeCQFyBI.js";import{a as i}from"./kit-BKZSAuGv.js";import{P as c}from"./popover-CAyRkIsl.js";import"./preload-helper-PPVm8Dsz.js";p();const{expect:d,screen:m}=__STORYBOOK_MODULE_TEST__,g={title:"Overlays/Popover"};function h({t}){const[e,n]=s.useState(!1),r=s.useRef(null);return o`<div class="sb-row" ref=${r}><${i} icon="info" aria-expanded=${e} onClick=${()=>n(!e)}>${t("Woher kommt der Wert?","Where does the value come from?")}</${i}></div>${e&&o`<${c} anchor=${r} close=${()=>n(!1)} role="dialog" aria-label=${t("Herkunft","Origin")}><p class="pop-p">${t("Seite 1, oben rechts.","Page 1, top right.")}</p></${c}>`}`}const a={parameters:{text:{de:["An einem Element"],en:["Attached to an element"]},docs:{story:{inline:!1,height:"180px"}}},render:(t,e)=>o`<${h} t=${l(e)} />`,play:async({canvas:t,userEvent:e})=>{await e.click(t.getByRole("button")),await d(await m.findByRole("dialog")).toBeVisible()}},v=["Attached"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: { de: ['An einem Element'], en: ['Attached to an element'] },
    docs: { story: { inline: false, height: '180px' } },
  },
  render: (_, context) => html\`<\${Demo} t=\${words(context)} />\`,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(await screen.findByRole('dialog')).toBeVisible();
  },
}`,...a.parameters?.docs?.source}}};export{a as Attached,v as __namedExportsOrder,g as default};
