import{w as r,h as m,s as p}from"./iframe-DgAOCNK7.js";import{M as d}from"./kit-DaiG7Iul.js";import"./preload-helper-PPVm8Dsz.js";p();const{expect:s,fn:b,screen:o,waitFor:g}=__STORYBOOK_MODULE_TEST__,y=b(),k={title:"Overlays/Menu",parameters:{controls:{disable:!1},samples:{de:{label:"Aktionen"},en:{label:"Actions"}},docs:{story:{inline:!1,height:"320px"}}},args:{label:void 0,align:"left"},argTypes:{align:{control:"inline-radio",options:["left","right"]}},render:(a,t)=>{const e=r(t);return m`<${d}
      ...${a}
      items=${[{t:e("Umbenennen","Rename"),icon:"pencil",run:y},{t:e("Verschieben","Move"),icon:"folder-input",run:()=>{}},{t:e("Veröffentlichen","Publish"),icon:"lock",off:e("Zuerst alle Werte bestätigen","Confirm all values first"),run:()=>{}},{t:e("Löschen","Delete"),icon:"trash-2",red:!0,run:()=>{}}]}
    />`}},l={parameters:{text:{de:["Aktionen"],en:["Actions"]}},play:async({canvas:a,userEvent:t,globals:e})=>{const n=r({globals:e});await t.click(a.getByRole("button",{name:n("Aktionen","Actions")})),await s(await o.findByRole("menu")).toBeVisible(),await g(()=>s(o.getByRole("menuitem",{name:n("Umbenennen","Rename")})).toHaveFocus())}},c={parameters:{text:{de:["Mit der Tastatur"],en:["With the keyboard"]}},play:async({canvas:a,userEvent:t,globals:e})=>{const n=r({globals:e}),i=a.getByRole("button",{name:n("Aktionen","Actions")});await t.click(i),await o.findByRole("menu"),await t.keyboard("{ArrowDown}"),await s(o.getByRole("menuitem",{name:n("Verschieben","Move")})).toHaveFocus(),await t.keyboard("{Escape}"),await s(o.queryByRole("menu")).toBeNull(),await s(i).toHaveFocus()}},u={parameters:{text:{de:["Lange Liste"],en:["Long list"]}},render:(a,t)=>{const e=r(t);return m`<${d}
      label=${e("Label wählen","Choose a label")}
      align="left"
      items=${e("Auto Bank Garten Gesundheit Haus Reisen Steuer Strom Versicherung","Bank Car Garden Health House Insurance Stocks Studies Travel").split(" ").map((n,i)=>({t:n,on:i===6,run:()=>{}}))}
    />`},play:async({canvas:a,userEvent:t,globals:e})=>{const n=r({globals:e});await t.click(a.getByRole("button",{name:n("Label wählen","Choose a label")})),await t.type(await o.findByRole("searchbox"),"st"),await s(o.getAllByRole("menuitemcheckbox")).toHaveLength(2)}},v=["Open","Keyboard","LongList"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Aktionen'], en: ['Actions'] } },
  play: async ({ canvas, userEvent, globals }) => {
    const t = words({ globals });
    await userEvent.click(canvas.getByRole('button', { name: t('Aktionen', 'Actions') }));
    await expect(await screen.findByRole('menu')).toBeVisible();
    await waitFor(() =>
      expect(screen.getByRole('menuitem', { name: t('Umbenennen', 'Rename') })).toHaveFocus()
    );
  },
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Mit der Tastatur'], en: ['With the keyboard'] } },
  play: async ({ canvas, userEvent, globals }) => {
    const t = words({ globals });
    const trigger = canvas.getByRole('button', { name: t('Aktionen', 'Actions') });
    await userEvent.click(trigger);
    await screen.findByRole('menu');
    await userEvent.keyboard('{ArrowDown}');
    await expect(screen.getByRole('menuitem', { name: t('Verschieben', 'Move') })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect(screen.queryByRole('menu')).toBeNull();
    await expect(trigger).toHaveFocus();
  },
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Lange Liste'], en: ['Long list'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<\${Menu}
      label=\${t('Label wählen', 'Choose a label')}
      align="left"
      items=\${t(
        'Auto Bank Garten Gesundheit Haus Reisen Steuer Strom Versicherung',
        'Bank Car Garden Health House Insurance Stocks Studies Travel'
      )
        .split(' ')
        .map((name, i) => ({ t: name, on: i === 6, run: () => {} }))}
    />\`;
  },
  play: async ({ canvas, userEvent, globals }) => {
    const t = words({ globals });
    await userEvent.click(
      canvas.getByRole('button', { name: t('Label wählen', 'Choose a label') })
    );
    await userEvent.type(await screen.findByRole('searchbox'), 'st');
    await expect(screen.getAllByRole('menuitemcheckbox')).toHaveLength(2);
  },
}`,...u.parameters?.docs?.source}}};export{c as Keyboard,u as LongList,l as Open,v as __namedExportsOrder,k as default};
