import{w as r,h as c,s as h}from"./iframe-BViBiFJ3.js";import{F as t,c as m}from"./kit-BhUbmi-8.js";import"./preload-helper-PPVm8Dsz.js";h();const{expect:p}=__STORYBOOK_MODULE_TEST__,x={title:"Forms/Field",parameters:{controls:{disable:!1},samples:{de:{label:"Titel"},en:{label:"Title"}}},render:(a,n)=>c`<${t} ...${a}><input key=${n.globals.locale} defaultValue=${r(n)("Rechnung Stadtwerke","City utilities invoice")} /></${t}>`,args:{label:void 0,hint:void 0,error:void 0},argTypes:{label:{control:"text",text:{de:"Name über dem Feld",en:"Name above the field"}},hint:{control:"text",text:{de:"Kleiner Text darunter",en:"Small text below it"}},error:{control:"text",text:{de:"Ersetzt den Hinweis und wird vorgelesen",en:"Replaces the hint and is read aloud"}}}},i={parameters:{text:{de:["Text"],en:["Text"]}},play:async({canvas:a,userEvent:n,globals:e})=>{const u=a.getByLabelText(r({globals:e})("Titel","Title"));await n.clear(u),await n.type(u,"Mietvertrag"),await p(u).toHaveValue("Mietvertrag")}},l={parameters:{text:{de:["Mit Hinweis"],en:["With a hint"]},samples:{de:{label:"Titel",hint:"So finden Sie das Dokument wieder."},en:{label:"Title",hint:"This is how you find the document again."}}}},s={parameters:{text:{de:["Mit Fehler"],en:["With an error"]},samples:{de:{label:"Titel",error:"Der Titel darf nicht leer sein."},en:{label:"Title",error:"The title must not be empty."}}},render:a=>c`<${t} ...${a}><input aria-invalid="true" /></${t}>`},d={parameters:{text:{de:["Alle Arten","Höhe, Rahmen, Abstand und Fokusring sind überall gleich."],en:["All kinds","Height, border, padding and focus ring are the same everywhere."]}},render:(a,n)=>{const e=r(n);return c`<div class="sb-stack" style=${{maxWidth:"360px"}}>
      <${t} label=${e("Titel","Title")}><input placeholder=${e("Rechnung","Invoice")} /></${t}>
      <${t} label=${e("Datum","Date")}><input type="date" defaultValue="2026-03-14" /></${t}>
      <${t} label=${e("Ordner","Folder")}><select><option>${e("Haus und Garten","House and garden")}</option><option>${e("Steuer","Tax")}</option></select></${t}>
      <${t} label=${e("Suche","Search")}><input type="search" defaultValue=${e("Strom","Electricity")} /></${t}>
      <${t} label=${e("Notiz","Note")}><textarea rows="3" defaultValue=${e("Zahlung per Lastschrift.","Paid by direct debit.")}></textarea></${t}>
      <${t} label=${e("Kennung","Reference")}><input disabled defaultValue="R-2026-104" /></${t}>
    </div>`}},o={parameters:{text:{de:["Direkt umbenennen","Ein Problem steht gleich daneben, und die Eingabe bleibt erhalten."],en:["Renaming in place","A problem is explained right there, and the entry stays."]}},render:(a,n)=>{const e=r(n);return c`<${m}
      label=${e("Name des Ordners","Name of the folder")}
      value=${e("Steuer","Tax")}
      save=${async()=>e("Diesen Ordner gibt es schon.","This folder already exists.")}
      close=${()=>{}}
    />`},play:async({canvas:a,userEvent:n,globals:e})=>{await n.click(a.getByRole("button",{name:"Speichern"})),await p(await a.findByRole("alert")).toHaveTextContent(r({globals:e})("Diesen Ordner gibt es schon.","This folder already exists."))}},T=["Text","WithHint","WithError","AllKinds","InlineNameError"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Text'], en: ['Text'] } },
  play: async ({ canvas, userEvent, globals }) => {
    const input = canvas.getByLabelText(words({ globals })('Titel', 'Title'));
    await userEvent.clear(input);
    await userEvent.type(input, 'Mietvertrag');
    await expect(input).toHaveValue('Mietvertrag');
  },
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: { de: ['Mit Hinweis'], en: ['With a hint'] },
    samples: {
      de: { label: 'Titel', hint: 'So finden Sie das Dokument wieder.' },
      en: { label: 'Title', hint: 'This is how you find the document again.' },
    },
  },
}`,...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: { de: ['Mit Fehler'], en: ['With an error'] },
    samples: {
      de: { label: 'Titel', error: 'Der Titel darf nicht leer sein.' },
      en: { label: 'Title', error: 'The title must not be empty.' },
    },
  },
  render: (args) => html\`<\${Field} ...\${args}><input aria-invalid="true" /></\${Field}>\`,
}`,...s.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: {
      de: ['Alle Arten', 'Höhe, Rahmen, Abstand und Fokusring sind überall gleich.'],
      en: ['All kinds', 'Height, border, padding and focus ring are the same everywhere.'],
    },
  },
  render: (_, context) => {
    const t = words(context);
    return html\`<div class="sb-stack" style=\${{ maxWidth: '360px' }}>
      <\${Field} label=\${t('Titel', 'Title')}><input placeholder=\${t('Rechnung', 'Invoice')} /></\${Field}>
      <\${Field} label=\${t('Datum', 'Date')}><input type="date" defaultValue="2026-03-14" /></\${Field}>
      <\${Field} label=\${t('Ordner', 'Folder')}><select><option>\${t('Haus und Garten', 'House and garden')}</option><option>\${t('Steuer', 'Tax')}</option></select></\${Field}>
      <\${Field} label=\${t('Suche', 'Search')}><input type="search" defaultValue=\${t('Strom', 'Electricity')} /></\${Field}>
      <\${Field} label=\${t('Notiz', 'Note')}><textarea rows="3" defaultValue=\${t('Zahlung per Lastschrift.', 'Paid by direct debit.')}></textarea></\${Field}>
      <\${Field} label=\${t('Kennung', 'Reference')}><input disabled defaultValue="R-2026-104" /></\${Field}>
    </div>\`;
  },
}`,...d.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: {
      de: [
        'Direkt umbenennen',
        'Ein Problem steht gleich daneben, und die Eingabe bleibt erhalten.',
      ],
      en: ['Renaming in place', 'A problem is explained right there, and the entry stays.'],
    },
  },
  render: (_, context) => {
    const t = words(context);
    return html\`<\${InlineName}
      label=\${t('Name des Ordners', 'Name of the folder')}
      value=\${t('Steuer', 'Tax')}
      save=\${async () => t('Diesen Ordner gibt es schon.', 'This folder already exists.')}
      close=\${() => {}}
    />\`;
  },
  play: async ({ canvas, userEvent, globals }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Speichern' }));
    await expect(await canvas.findByRole('alert')).toHaveTextContent(
      words({ globals })('Diesen Ordner gibt es schon.', 'This folder already exists.')
    );
  },
}`,...o.parameters?.docs?.source}}};export{d as AllKinds,o as InlineNameError,i as Text,s as WithError,l as WithHint,T as __namedExportsOrder,x as default};
