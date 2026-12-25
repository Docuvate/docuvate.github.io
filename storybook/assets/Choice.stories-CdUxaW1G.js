import{w as n,h as a,r as u,s as p}from"./iframe-DeO78LgB.js";import{S as b,b as w}from"./kit-C_g07bmp.js";import"./preload-helper-PPVm8Dsz.js";p();const{expect:d}=__STORYBOOK_MODULE_TEST__,f={title:"Forms/Choice"};function m({t:e,start:t=!1,disabled:r}){const[s,h]=u.useState(t);return a`<${b}
    on=${s}
    set=${h}
    disabled=${r}
    label=${e("Erinnerung per E-Mail","Reminder by email")}
  />`}function x({t:e}){const[t,r]=u.useState("list");return a`<${w}
    label=${e("Ansicht","View")}
    value=${t}
    set=${r}
    items=${[["list",e("Liste","List")],["folders",e("Ordner","Folders")],["calendar",e("Kalender","Calendar")]]}
  />`}const o={parameters:{text:{de:["Schalter"],en:["Switch"]}},render:(e,t)=>a`<${m} t=${n(t)} />`,play:async({canvas:e,userEvent:t})=>{const r=e.getByRole("switch");await t.click(r),await d(r).toHaveAttribute("aria-checked","true")}},c={parameters:{text:{de:["Schalter, gesperrt"],en:["Switch, disabled"]}},render:(e,t)=>a`<${m} t=${n(t)} start=${!0} disabled=${!0} />`},l={parameters:{text:{de:["Ansicht wechseln"],en:["Changing the view"]}},render:(e,t)=>a`<${x} t=${n(t)} />`,play:async({canvas:e,userEvent:t,globals:r})=>{const s=n({globals:r});await t.click(e.getByRole("button",{name:s("Ordner","Folders")})),await d(e.getByRole("button",{name:s("Ordner","Folders")})).toHaveAttribute("aria-pressed","true"),await d(e.getByRole("button",{name:s("Liste","List")})).toHaveAttribute("aria-pressed","false")}},i={parameters:{text:{de:["Kontrollkästchen"],en:["Checkbox"]}},render:(e,t)=>a`<label class="sb-row"
      ><input
        type="checkbox"
        defaultChecked=${!0}
      />${n(t)("Auch Unterordner durchsuchen","Search subfolders too")}</label
    >`},y=["OnOff","OnOffDisabled","Segmented","Checkbox"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Schalter'], en: ['Switch'] } },
  render: (_, context) => html\`<\${SwitchDemo} t=\${words(context)} />\`,
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByRole('switch');
    await userEvent.click(box);
    await expect(box).toHaveAttribute('aria-checked', 'true');
  },
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{\n  parameters: { text: { de: ['Schalter, gesperrt'], en: ['Switch, disabled'] } },\n  render: (_, context) =>\n    html`<${SwitchDemo} t=${words(context)} start=${true} disabled=${true} />`,\n}",...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Ansicht wechseln'], en: ['Changing the view'] } },
  render: (_, context) => html\`<\${SegDemo} t=\${words(context)} />\`,
  play: async ({ canvas, userEvent, globals }) => {
    const t = words({ globals });
    await userEvent.click(canvas.getByRole('button', { name: t('Ordner', 'Folders') }));
    await expect(canvas.getByRole('button', { name: t('Ordner', 'Folders') })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    await expect(canvas.getByRole('button', { name: t('Liste', 'List') })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
  },
}`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Kontrollkästchen'], en: ['Checkbox'] } },
  render: (_, context) =>
    html\`<label class="sb-row"
      ><input
        type="checkbox"
        defaultChecked=\${true}
      />\${words(context)('Auch Unterordner durchsuchen', 'Search subfolders too')}</label
    >\`,
}`,...i.parameters?.docs?.source}}};export{i as Checkbox,o as OnOff,c as OnOffDisabled,l as Segmented,y as __namedExportsOrder,f as default};
