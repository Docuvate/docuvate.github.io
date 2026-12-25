import{w as u,h as g,s as x}from"./iframe-DeO78LgB.js";import{I as p,a as m}from"./kit-C_g07bmp.js";import"./preload-helper-PPVm8Dsz.js";x();const{expect:b,fn:y}=__STORYBOOK_MODULE_TEST__,D={title:"Forms/Button",parameters:{controls:{disable:!1},samples:{de:{label:"Speichern"},en:{label:"Save"}}},render:({label:a,...e})=>g`<${m} ...${e}>${a}</${m}>`,args:{label:void 0,kind:"",icon:"",disabled:!1,onClick:y()},argTypes:{kind:{control:"select",options:["","primary","ghost","danger","danger solid","primary lg","sm"],text:{de:"Wichtigkeit der Aktion",en:"How important the action is"}},icon:{control:"text",text:{de:"Name eines Symbols von Lucide",en:"Name of a Lucide icon"}},label:{control:"text",text:{de:"Nennt die Aktion",en:"Names the action"}},disabled:{control:"boolean",text:{de:"Gesperrt",en:"Cannot be used"}}}},t={parameters:{text:{de:["Standard"],en:["Default"]}},play:async({canvas:a,userEvent:e,args:n,globals:h})=>{const S=u({globals:h});await e.click(a.getByRole("button",{name:S("Speichern","Save")})),await b(n.onClick).toHaveBeenCalledOnce()}},r={args:{kind:"primary"},parameters:{text:{de:["Hauptaktion","Höchstens eine je Seite oder Dialog."],en:["Main action","At most one per page or dialog."]}}},s={args:{icon:"upload"},parameters:{text:{de:["Mit Symbol"],en:["With an icon"]},samples:{de:{label:"Importieren"},en:{label:"Import"}}}},o={args:{kind:"ghost"},parameters:{text:{de:["Zurückhaltend"],en:["Quiet"]},samples:{de:{label:"Mehr anzeigen"},en:{label:"Show more"}}}},l={args:{kind:"primary lg"},parameters:{text:{de:["Groß","Für den einen Schritt, zu dem eine Seite der Website einlädt."],en:["Large","For the one step a page of the website invites to."]},samples:{de:{label:"Auf die Warteliste"},en:{label:"Join the waitlist"}}}},i={args:{kind:"danger",icon:"trash-2"},parameters:{text:{de:["Löschen"],en:["Deleting"]},samples:{de:{label:"Löschen"},en:{label:"Delete"}}}},c={parameters:{text:{de:["Gesperrt"],en:["Disabled"]}},args:{disabled:!0},play:async({canvas:a,args:e})=>{a.getByRole("button").click(),await b(e.onClick).not.toHaveBeenCalled()}},d={parameters:{text:{de:["Nur Symbol"],en:["Icon only"]}},render:(a,e)=>{const n=u(e);return g`<div class="sb-row">
      <${p} n="pencil" label=${n("Umbenennen","Rename")} /><${p}
        n="trash-2"
        label=${n("Löschen","Delete")}
      /><${p} n="x" label=${n("Schließen","Close")} disabled=${!0} />
    </div>`}},$=["Default","Primary","WithIcon","Ghost","Large","Danger","Disabled","IconOnly"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Standard'], en: ['Default'] } },
  play: async ({ canvas, userEvent, args, globals }) => {
    const t = words({ globals });
    await userEvent.click(canvas.getByRole('button', { name: t('Speichern', 'Save') }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: { kind: 'primary' },
  parameters: {
    text: {
      de: ['Hauptaktion', 'Höchstens eine je Seite oder Dialog.'],
      en: ['Main action', 'At most one per page or dialog.'],
    },
  },
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: { icon: 'upload' },
  parameters: {
    text: { de: ['Mit Symbol'], en: ['With an icon'] },
    samples: { de: { label: 'Importieren' }, en: { label: 'Import' } },
  },
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: { kind: 'ghost' },
  parameters: {
    text: { de: ['Zurückhaltend'], en: ['Quiet'] },
    samples: { de: { label: 'Mehr anzeigen' }, en: { label: 'Show more' } },
  },
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { kind: 'primary lg' },
  parameters: {
    text: {
      de: ['Groß', 'Für den einen Schritt, zu dem eine Seite der Website einlädt.'],
      en: ['Large', 'For the one step a page of the website invites to.'],
    },
    samples: { de: { label: 'Auf die Warteliste' }, en: { label: 'Join the waitlist' } },
  },
}`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: { kind: 'danger', icon: 'trash-2' },
  parameters: {
    text: { de: ['Löschen'], en: ['Deleting'] },
    samples: { de: { label: 'Löschen' }, en: { label: 'Delete' } },
  },
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Gesperrt'], en: ['Disabled'] } },
  args: { disabled: true },
  play: async ({ canvas, args }) => {
    canvas.getByRole('button').click();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Nur Symbol'], en: ['Icon only'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<div class="sb-row">
      <\${IconBtn} n="pencil" label=\${t('Umbenennen', 'Rename')} /><\${IconBtn}
        n="trash-2"
        label=\${t('Löschen', 'Delete')}
      /><\${IconBtn} n="x" label=\${t('Schließen', 'Close')} disabled=\${true} />
    </div>\`;
  },
}`,...d.parameters?.docs?.source}}};export{i as Danger,t as Default,c as Disabled,o as Ghost,d as IconOnly,l as Large,r as Primary,s as WithIcon,$ as __namedExportsOrder,D as default};
