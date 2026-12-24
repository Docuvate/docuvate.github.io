import{w as c,h as l,r as d,s as u}from"./iframe-DeCQFyBI.js";import{a as t}from"./parts-C91Besvj.js";import"./preload-helper-PPVm8Dsz.js";import"./kit-BKZSAuGv.js";u();const{expect:b}=__STORYBOOK_MODULE_TEST__,x={title:"Information/Tag"};function p({t:a}){const[e,r]=d.useState([a("Steuer","Tax"),a("Haus","House")]);return l`<div class="chips">
    ${e.map(o=>l`<${t} key=${o} removeLabel=${a("Label entfernen: ","Remove label: ")+o} remove=${()=>r(e.filter(m=>m!==o))}>${o}</${t}>`)}
  </div>`}const s={parameters:{text:{de:["Labels"],en:["Labels"]}},render:(a,e)=>{const r=c(e);return l`<div class="chips"><${t} c="var(--dv-color-label-preset-blue)">${r("Steuer","Tax")}</${t}><${t} c="var(--dv-color-label-preset-emerald)">${r("Haus und Garten","House and garden")}</${t}><${t}>${r("Ohne Farbe","No colour")}</${t}></div>`}},n={parameters:{text:{de:["Zum Entfernen"],en:["Removable"]}},render:(a,e)=>l`<${p} key=${e.globals.locale} t=${c(e)} />`,play:async({canvas:a,userEvent:e,globals:r})=>{const o=c({globals:r});await e.click(a.getByRole("button",{name:o("Label entfernen: Steuer","Remove label: Tax")})),await b(a.getAllByRole("button")).toHaveLength(1)}},T=["Labels","Removable"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Labels'], en: ['Labels'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<div class="chips"><\${Tag} c="var(--dv-color-label-preset-blue)">\${t('Steuer', 'Tax')}</\${Tag}><\${Tag} c="var(--dv-color-label-preset-emerald)">\${t('Haus und Garten', 'House and garden')}</\${Tag}><\${Tag}>\${t('Ohne Farbe', 'No colour')}</\${Tag}></div>\`;
  },
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Zum Entfernen'], en: ['Removable'] } },
  render: (_, context) => html\`<\${RemoveDemo} key=\${context.globals.locale} t=\${words(context)} />\`,
  play: async ({ canvas, userEvent, globals }) => {
    const t = words({ globals });
    await userEvent.click(
      canvas.getByRole('button', { name: t('Label entfernen: Steuer', 'Remove label: Tax') })
    );
    await expect(canvas.getAllByRole('button')).toHaveLength(1);
  },
}`,...n.parameters?.docs?.source}}};export{s as Labels,n as Removable,T as __namedExportsOrder,x as default};
