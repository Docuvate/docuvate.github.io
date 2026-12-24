import{w as o,h as d,s as m}from"./iframe-BSaVrB4O.js";import{T as i}from"./parts-CikYND15.js";import"./preload-helper-PPVm8Dsz.js";import"./kit-D9WrxAJK.js";m();const{expect:c,fn:g}=__STORYBOOK_MODULE_TEST__,x={title:"Information/Message"},l=g(),r=g(),n={parameters:{text:{de:["Mit Rückweg"],en:["With a way back"]}},render:(a,t)=>{const e=o(t);return d`<div class="sb-row">
      <${i}
        text=${e("Label „Steuer“ gelöscht.","Label “Tax” deleted.")}
        undoLabel=${e("Rückgängig","Undo")}
        closeLabel=${e("Meldung schließen","Close message")}
        undo=${l}
        close=${r}
      />
    </div>`},play:async({canvas:a,userEvent:t,globals:e})=>{const u=o({globals:e})("Rückgängig","Undo");await t.click(a.getByRole("button",{name:u})),await c(l).toHaveBeenCalled(),await c(r).toHaveBeenCalled()}},s={parameters:{text:{de:["Nur zur Bestätigung"],en:["Confirmation only"]}},render:(a,t)=>{const e=o(t);return d`<div class="sb-row">
      <${i}
        text=${e("Gespeichert.","Saved.")}
        closeLabel=${e("Meldung schließen","Close message")}
        close=${r}
      />
    </div>`}},v=["Undo","Done"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Mit Rückweg'], en: ['With a way back'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<div class="sb-row">
      <\${Toast}
        text=\${t('Label „Steuer“ gelöscht.', 'Label “Tax” deleted.')}
        undoLabel=\${t('Rückgängig', 'Undo')}
        closeLabel=\${t('Meldung schließen', 'Close message')}
        undo=\${undo}
        close=\${close}
      />
    </div>\`;
  },
  play: async ({ canvas, userEvent, globals }) => {
    const name = words({ globals })('Rückgängig', 'Undo');
    await userEvent.click(canvas.getByRole('button', { name }));
    await expect(undo).toHaveBeenCalled();
    await expect(close).toHaveBeenCalled();
  },
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Nur zur Bestätigung'], en: ['Confirmation only'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<div class="sb-row">
      <\${Toast}
        text=\${t('Gespeichert.', 'Saved.')}
        closeLabel=\${t('Meldung schließen', 'Close message')}
        close=\${close}
      />
    </div>\`;
  },
}`,...s.parameters?.docs?.source}}};export{s as Done,n as Undo,v as __namedExportsOrder,x as default};
