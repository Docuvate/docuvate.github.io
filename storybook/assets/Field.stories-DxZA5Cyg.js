import{w as r,h as c,s as h}from"./iframe-DeCQFyBI.js";import{D as p}from"./dateField-DIEdXajg.js";import{F as t,c as b}from"./kit-BKZSAuGv.js";import{S as $}from"./select-Ce8ZE59p.js";import"./preload-helper-PPVm8Dsz.js";import"./values-BrQartSZ.js";import"./popover-CAyRkIsl.js";h();const{expect:m}=__STORYBOOK_MODULE_TEST__,F={title:"Forms/Field",parameters:{controls:{disable:!1},samples:{de:{label:"Titel"},en:{label:"Title"}}},render:(n,a)=>c`<${t} ...${n}><input key=${a.globals.locale} defaultValue=${r(a)("Rechnung Stadtwerke","City utilities invoice")} /></${t}>`,args:{label:void 0,hint:void 0,error:void 0},argTypes:{label:{control:"text",text:{de:"Name über dem Feld",en:"Name above the field"}},hint:{control:"text",text:{de:"Kleiner Text darunter",en:"Small text below it"}},error:{control:"text",text:{de:"Ersetzt den Hinweis und wird vorgelesen",en:"Replaces the hint and is read aloud"}}}},l={parameters:{text:{de:["Text"],en:["Text"]}},play:async({canvas:n,userEvent:a,globals:e})=>{const u=n.getByLabelText(r({globals:e})("Titel","Title"));await a.clear(u),await a.type(u,"Mietvertrag"),await m(u).toHaveValue("Mietvertrag")}},i={parameters:{text:{de:["Mit Hinweis"],en:["With a hint"]},samples:{de:{label:"Titel",hint:"So finden Sie das Dokument wieder."},en:{label:"Title",hint:"This is how you find the document again."}}}},s={parameters:{text:{de:["Mit Fehler"],en:["With an error"]},samples:{de:{label:"Titel",error:"Der Titel darf nicht leer sein."},en:{label:"Title",error:"The title must not be empty."}}},render:n=>c`<${t} ...${n}><input aria-invalid="true" /></${t}>`},d={parameters:{text:{de:["Alle Arten","Höhe, Rahmen, Abstand und Fokusring sind überall gleich."],en:["All kinds","Height, border, padding and focus ring are the same everywhere."]}},render:(n,a)=>{const e=r(a);return c`<div class="sb-stack" style=${{maxWidth:"360px"}}>
      <${t} label=${e("Titel","Title")}><input placeholder=${e("Rechnung","Invoice")} /></${t}>
      <${t} label=${e("Datum","Date")}><${p} label=${e("Datum","Date")} value="2026-03-14" /></${t}>
      <${t} label=${e("Ordner","Folder")}><${$} options=${[["home",e("Haus und Garten","House and garden")],["tax",e("Steuer","Tax")]]} value="home" /></${t}>
      <${t} label=${e("Suche","Search")}><input type="search" defaultValue=${e("Strom","Electricity")} /></${t}>
      <${t} label=${e("Notiz","Note")}><textarea rows="3" defaultValue=${e("Zahlung per Lastschrift.","Paid by direct debit.")}></textarea></${t}>
      <${t} label=${e("Kennung","Reference")}><input disabled defaultValue="R-2026-104" /></${t}>
    </div>`}},o={parameters:{text:{de:["Direkt umbenennen","Ein Problem steht gleich daneben, und die Eingabe bleibt erhalten."],en:["Renaming in place","A problem is explained right there, and the entry stays."]}},render:(n,a)=>{const e=r(a);return c`<${b}
      label=${e("Name des Ordners","Name of the folder")}
      value=${e("Steuer","Tax")}
      save=${async()=>e("Diesen Ordner gibt es schon.","This folder already exists.")}
      close=${()=>{}}
    />`},play:async({canvas:n,userEvent:a,globals:e})=>{await a.click(n.getByRole("button",{name:"Speichern"})),await m(await n.findByRole("alert")).toHaveTextContent(r({globals:e})("Diesen Ordner gibt es schon.","This folder already exists."))}},S=["Text","WithHint","WithError","AllKinds","InlineNameError"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Text'], en: ['Text'] } },
  play: async ({ canvas, userEvent, globals }) => {
    const input = canvas.getByLabelText(words({ globals })('Titel', 'Title'));
    await userEvent.clear(input);
    await userEvent.type(input, 'Mietvertrag');
    await expect(input).toHaveValue('Mietvertrag');
  },
}`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: { de: ['Mit Hinweis'], en: ['With a hint'] },
    samples: {
      de: { label: 'Titel', hint: 'So finden Sie das Dokument wieder.' },
      en: { label: 'Title', hint: 'This is how you find the document again.' },
    },
  },
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
      <\${Field} label=\${t('Datum', 'Date')}><\${DateField} label=\${t('Datum', 'Date')} value="2026-03-14" /></\${Field}>
      <\${Field} label=\${t('Ordner', 'Folder')}><\${Select} options=\${[
        ['home', t('Haus und Garten', 'House and garden')],
        ['tax', t('Steuer', 'Tax')],
      ]} value="home" /></\${Field}>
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
}`,...o.parameters?.docs?.source}}};export{d as AllKinds,o as InlineNameError,l as Text,s as WithError,i as WithHint,S as __namedExportsOrder,F as default};
