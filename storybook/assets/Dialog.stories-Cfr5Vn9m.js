import{w as a,h as r,r as x,s as y}from"./iframe-DeO78LgB.js";import{A as b,a as l,D as h,F as w}from"./kit-C_g07bmp.js";import"./preload-helper-PPVm8Dsz.js";y();const{expect:i,fn:k,screen:$,waitFor:D}=__STORYBOOK_MODULE_TEST__,g=k();function o({t,children:e,start:n=!0}){const[s,f]=x.useState(n);return r`<div><${l} onClick=${()=>f(!0)}>${t("Öffnen","Open")}</${l}>${s?e(()=>f(!1)):null}</div>`}const _={title:"Overlays/Dialog",parameters:{docs:{story:{inline:!1,height:"420px"}}}},u=(t,e)=>n=>r`<${h} title=${t("Neuer Ordner","New folder")} drawer=${e} onClose=${n} foot=${r`<${l} onClick=${n}>${t("Abbrechen","Cancel")}</${l}><${l} kind="primary" onClick=${n}>${t("Anlegen","Create")}</${l}>`}><${w} label="Name"><input /></${w}></${h}>`,c={parameters:{text:{de:["Etwas anlegen"],en:["Creating something"]}},render:(t,e)=>r`<${o} t=${a(e)}>${u(a(e),!1)}</${o}>`,play:async()=>{await D(()=>i($.getByLabelText("Name")).toHaveFocus())}},d={parameters:{text:{de:["Einzelheiten am Rand"],en:["Details at the side"]}},render:(t,e)=>r`<${o} t=${a(e)}>${u(a(e),!0)}</${o}>`},m={parameters:{text:{de:["Öffnen und schließen","Nach Escape liegt der Fokus wieder auf der Schaltfläche."],en:["Opening and closing","After Escape the focus is back on the button."]}},render:(t,e)=>r`<${o} t=${a(e)} start=${!1}>${u(a(e),!1)}</${o}>`,play:async({canvas:t,userEvent:e,globals:n})=>{const s=t.getByRole("button",{name:a({globals:n})("Öffnen","Open")});await e.click(s),await $.findByRole("dialog"),await e.keyboard("{Escape}"),await D(()=>i($.queryByRole("dialog")).toBeNull()),await i(s).toHaveFocus()}},p={parameters:{text:{de:["Vor dem Löschen fragen","Die Schaltfläche wiederholt, was passieren wird."],en:["Asking before deleting","The button repeats what will happen."]}},render:(t,e)=>{const n=a(e);return r`<${o} t=${n}>${s=>r`<${b} onClose=${s} o=${{title:n("Ordner löschen","Delete folder"),cta:n("Ordner löschen","Delete folder"),text:n("Die Dokumente darin bleiben erhalten.","The documents in it are kept."),run:g}} />`}</${o}>`},play:async({globals:t})=>{const e=a({globals:t})("Ordner löschen","Delete folder");await i(await $.findByRole("dialog",{name:e})).toBeVisible(),await i(g).not.toHaveBeenCalled()}},C=["Form","Drawer","EscapeCloses","ConfirmDelete"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Etwas anlegen'], en: ['Creating something'] } },
  render: (_, context) =>
    html\`<\${Demo} t=\${words(context)}>\${form(words(context), false)}</\${Demo}>\`,
  play: async () => {
    await waitFor(() => expect(screen.getByLabelText('Name')).toHaveFocus());
  },
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{\n  parameters: { text: { de: ['Einzelheiten am Rand'], en: ['Details at the side'] } },\n  render: (_, context) =>\n    html`<${Demo} t=${words(context)}>${form(words(context), true)}</${Demo}>`,\n}",...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: {
      de: ['Öffnen und schließen', 'Nach Escape liegt der Fokus wieder auf der Schaltfläche.'],
      en: ['Opening and closing', 'After Escape the focus is back on the button.'],
    },
  },
  render: (_, context) =>
    html\`<\${Demo} t=\${words(context)} start=\${false}>\${form(words(context), false)}</\${Demo}>\`,
  play: async ({ canvas, userEvent, globals }) => {
    const trigger = canvas.getByRole('button', { name: words({ globals })('Öffnen', 'Open') });
    await userEvent.click(trigger);
    await screen.findByRole('dialog');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    await expect(trigger).toHaveFocus();
  },
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: {
      de: ['Vor dem Löschen fragen', 'Die Schaltfläche wiederholt, was passieren wird.'],
      en: ['Asking before deleting', 'The button repeats what will happen.'],
    },
  },
  render: (_, context) => {
    const t = words(context);
    return html\`<\${Demo} t=\${t}>\${(close) => html\`<\${Ask} onClose=\${close} o=\${{ title: t('Ordner löschen', 'Delete folder'), cta: t('Ordner löschen', 'Delete folder'), text: t('Die Dokumente darin bleiben erhalten.', 'The documents in it are kept.'), run }} />\`}</\${Demo}>\`;
  },
  play: async ({ globals }) => {
    const name = words({ globals })('Ordner löschen', 'Delete folder');
    await expect(await screen.findByRole('dialog', { name })).toBeVisible();
    await expect(run).not.toHaveBeenCalled();
  },
}`,...p.parameters?.docs?.source}}};export{p as ConfirmDelete,d as Drawer,m as EscapeCloses,c as Form,C as __namedExportsOrder,_ as default};
