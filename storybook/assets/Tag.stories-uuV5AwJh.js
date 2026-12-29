import{w as d,h as s,r as m,s as g}from"./iframe-BMgS6tSC.js";import{b as t}from"./parts-BDuQmUhw.js";import"./preload-helper-PPVm8Dsz.js";import"./kit-D0dyll7N.js";g();const{expect:i}=__STORYBOOK_MODULE_TEST__,T={title:"Information/Tag"};function p({t:r}){const[a,e]=m.useState([r("Steuer","Tax"),r("Haus","House")]);return s`<div class="chips">
    ${a.map(n=>s`<${t} key=${n} removeLabel=${r("Label entfernen: ","Remove label: ")+n} remove=${()=>e(a.filter(u=>u!==n))}>${n}</${t}>`)}
  </div>`}const l={parameters:{text:{de:["Labels"],en:["Labels"]}},render:(r,a)=>{const e=d(a);return s`<div class="chips"><${t} c="var(--dv-color-label-preset-blue)">${e("Steuer","Tax")}</${t}><${t} c="var(--dv-color-label-preset-emerald)">${e("Haus und Garten","House and garden")}</${t}><${t}>${e("Ohne Farbe","No colour")}</${t}></div>`}},o={parameters:{text:{de:["In einer schmalen Spalte"],en:["In a narrow column"]}},render:(r,a)=>{const e=d(a);return s`<div class="c-l" style=${{width:150}}><${t} c="var(--dv-color-label-preset-blue)">${e("Rechnung","Invoice")}</${t}><${t} c="var(--dv-color-label-preset-emerald)">${e("Wohnen","Housing")}</${t}><${t} c="var(--dv-color-label-preset-blue)">${e("Nebenkostenabrechnung der Hausverwaltung","Service charge statement of the property manager")}</${t}></div>`},play:async({canvasElement:r})=>{const a=r.querySelector(".c-l").getBoundingClientRect();for(const e of r.querySelectorAll(".tagc"))await i(e.scrollWidth).toBeLessThanOrEqual(e.clientWidth),await i(e.getBoundingClientRect().right).toBeLessThanOrEqual(a.right)}},c={parameters:{text:{de:["Zum Entfernen"],en:["Removable"]}},render:(r,a)=>s`<${p} key=${a.globals.locale} t=${d(a)} />`,play:async({canvas:r,userEvent:a,globals:e})=>{const n=d({globals:e});await a.click(r.getByRole("button",{name:n("Label entfernen: Steuer","Remove label: Tax")})),await i(r.getAllByRole("button")).toHaveLength(1)}},x=["Labels","Narrow","Removable"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Labels'], en: ['Labels'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<div class="chips"><\${Tag} c="var(--dv-color-label-preset-blue)">\${t('Steuer', 'Tax')}</\${Tag}><\${Tag} c="var(--dv-color-label-preset-emerald)">\${t('Haus und Garten', 'House and garden')}</\${Tag}><\${Tag}>\${t('Ohne Farbe', 'No colour')}</\${Tag}></div>\`;
  },
}`,...l.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['In einer schmalen Spalte'], en: ['In a narrow column'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<div class="c-l" style=\${{ width: 150 }}><\${Tag} c="var(--dv-color-label-preset-blue)">\${t('Rechnung', 'Invoice')}</\${Tag}><\${Tag} c="var(--dv-color-label-preset-emerald)">\${t('Wohnen', 'Housing')}</\${Tag}><\${Tag} c="var(--dv-color-label-preset-blue)">\${t('Nebenkostenabrechnung der Hausverwaltung', 'Service charge statement of the property manager')}</\${Tag}></div>\`;
  },
  play: async ({ canvasElement }) => {
    const column = canvasElement.querySelector('.c-l').getBoundingClientRect();
    for (const tag of canvasElement.querySelectorAll('.tagc')) {
      await expect(tag.scrollWidth).toBeLessThanOrEqual(tag.clientWidth);
      await expect(tag.getBoundingClientRect().right).toBeLessThanOrEqual(column.right);
    }
  },
}`,...o.parameters?.docs?.source},description:{story:"As in the list of documents: labels go onto the next line, one that is too long is shortened.",...o.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Zum Entfernen'], en: ['Removable'] } },
  render: (_, context) => html\`<\${RemoveDemo} key=\${context.globals.locale} t=\${words(context)} />\`,
  play: async ({ canvas, userEvent, globals }) => {
    const t = words({ globals });
    await userEvent.click(
      canvas.getByRole('button', { name: t('Label entfernen: Steuer', 'Remove label: Tax') })
    );
    await expect(canvas.getAllByRole('button')).toHaveLength(1);
  },
}`,...c.parameters?.docs?.source}}};export{l as Labels,o as Narrow,c as Removable,x as __namedExportsOrder,T as default};
