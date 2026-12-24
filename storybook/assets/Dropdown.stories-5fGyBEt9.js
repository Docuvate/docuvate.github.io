import{w as i,h as c,r as B,s as A}from"./iframe-BSaVrB4O.js";import{F as $}from"./kit-D9WrxAJK.js";import{S as m}from"./select-D4t-06ec.js";import"./preload-helper-PPVm8Dsz.js";import"./popover-tI01zwHK.js";A();const{expect:n,fn:k,screen:l,waitFor:E}=__STORYBOOK_MODULE_TEST__,v=t=>[["plan",t("Businessplan","Business plan")],["invoice",t("Rechnung","Invoice")],["contract",t("Vertrag","Contract")]],L=t=>[["",t("Alle Dokumente","All documents")],{group:t("Nur Ordner","Folders only"),options:[["home",t("Haus und Garten","House and garden")],["tax",t("Steuer","Tax")]]},{group:t("Nur Label","Labels only"),options:[["open",t("Offen","Open")]]}],H=Array.from({length:40},(t,e)=>[2e3+e,String(2e3+e)]);function y({label:t,value:e,set:a,...s}){const[r,o]=B.useState(e);return c`<div style=${{maxWidth:"360px"}}><${$} label=${t}><${m} ...${s} value=${r} set=${f=>{o(f),a?.(f)}} /></${$}></div>`}const x=(t,e,a="Schema",s="Schema")=>t.getByRole("combobox",{name:i({globals:e})(a,s)}),w=t=>l.getByRole("option",{name:t}),C={title:"Forms/Dropdown",parameters:{controls:{disable:!1}},render:(t,e)=>c`<${y}
      key=${e.globals.locale}
      label="Schema"
      options=${v(i(e))}
      ...${t}
    />`,args:{value:"plan",placeholder:void 0,disabled:!1,set:k()},argTypes:{value:{control:!1,text:{de:"Der gewählte Wert",en:"The chosen value"}},options:{control:!1,text:{de:"Paare aus Wert und Name, dazu Gruppen mit eigenen Einträgen",en:"Pairs of value and name, and groups with their own entries"}},placeholder:{control:"text",text:{de:"Steht im Feld, solange nichts gewählt ist",en:"Stands in the field while nothing is chosen"}},disabled:{control:"boolean",text:{de:"Nicht bedienbar",en:"Not usable"}},set:{control:!1,text:{de:"Läuft, wenn ein anderer Wert gewählt wird",en:"Runs when another value is chosen"}}}},d={parameters:{text:{de:["Auswählen"],en:["Choosing"]}},play:async({canvas:t,userEvent:e,args:a,globals:s})=>{const r=i({globals:s}),o=x(t,s);await e.click(o),await n(w(r("Businessplan","Business plan"))).toHaveAttribute("aria-selected","true"),await e.click(w(r("Rechnung","Invoice"))),await n(a.set).toHaveBeenLastCalledWith("invoice"),await n(l.queryByRole("listbox")).toBeNull(),await n(o).toHaveFocus(),await e.keyboard("{Enter}{Enter}"),await n(a.set).toHaveBeenCalledTimes(1),await e.keyboard(r("v","c")),await n(o).toHaveAttribute("aria-activedescendant",w(r("Vertrag","Contract")).id),await e.keyboard("{Escape}"),await n(l.queryByRole("listbox")).toBeNull(),await e.keyboard("{ArrowDown}{End}{Enter}"),await n(a.set).toHaveBeenLastCalledWith("contract"),await e.click(o),await e.click(document.body),await n(l.queryByRole("listbox")).toBeNull()}},u={parameters:{text:{de:["Gruppen","Überschriften ordnen Einträge verschiedener Art."],en:["Groups","Headings sort entries of different kinds."]}},render:(t,e)=>{const a=i(e);return c`<${y}
      key=${e.globals.locale}
      label=${a("Zugriff auf","Access to")}
      set=${t.set}
      value=""
      options=${L(a)}
    />`},play:async({canvas:t,userEvent:e,args:a,globals:s})=>{const r=i({globals:s});await e.click(x(t,s,"Zugriff auf","Access to")),await n(l.getByRole("group",{name:r("Nur Ordner","Folders only")})).toBeVisible(),await e.keyboard("{ArrowDown}{ArrowDown}{Enter}"),await n(a.set).toHaveBeenLastCalledWith("tax")}},p={parameters:{text:{de:["Lange Liste","Ab 13 Einträgen steht ein Suchfeld darüber."],en:["Long list","From 13 entries on there is a search field above."]}},render:(t,e)=>c`<${y}
      label=${i(e)("Jahr","Year")}
      set=${t.set}
      value=${2026}
      options=${H}
      locale=${e.globals.locale}
    />`,play:async({canvas:t,userEvent:e,args:a,globals:s})=>{const r=x(t,s,"Jahr","Year");await e.click(r);const o=l.getByRole("combobox",{name:i({globals:s})("Liste durchsuchen","Search the list")});await E(()=>n(o).toHaveFocus()),await e.type(o,"203"),await n(l.getAllByRole("option")).toHaveLength(10),await e.keyboard("{ArrowDown}{Enter}"),await n(a.set).toHaveBeenLastCalledWith(2031),await n(r).toHaveFocus()}},h={parameters:{text:{de:["Etwas hinzufügen","Das Feld nennt die Aufgabe und bleibt nach der Wahl leer."],en:["Adding something","The field names the task and stays empty after the choice."]}},render:(t,e)=>{const a=i(e);return c`<div style=${{maxWidth:"360px"}}>
      <${m}
        aria-label=${a("Label hinzufügen","Add a label")}
        placeholder=${a("Label hinzufügen …","Add a label …")}
        set=${t.set}
        options=${v(a)}
      />
    </div>`}},g={parameters:{text:{de:["Dichte Leiste","Für die Werkzeugleiste des Editors."],en:["Dense bar","For the toolbar of the editor."]}},render:(t,e)=>c`<${m}
      class="rsel"
      aria-label="Schema"
      value="plan"
      set=${t.set}
      options=${v(i(e))}
    />`},b={parameters:{text:{de:["Gesperrt"],en:["Disabled"]}},args:{disabled:!0}},N=["Choosing","Groups","LongList","Adding","Dense","Disabled"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Auswählen'], en: ['Choosing'] } },
  play: async ({ canvas, userEvent, args, globals }) => {
    const t = words({ globals });
    const button = field(canvas, globals);
    await userEvent.click(button);
    await expect(option(t('Businessplan', 'Business plan'))).toHaveAttribute(
      'aria-selected',
      'true'
    );
    await userEvent.click(option(t('Rechnung', 'Invoice')));
    await expect(args.set).toHaveBeenLastCalledWith('invoice');
    await expect(screen.queryByRole('listbox')).toBeNull();
    await expect(button).toHaveFocus();
    // The same entry again changes nothing.
    await userEvent.keyboard('{Enter}{Enter}');
    await expect(args.set).toHaveBeenCalledTimes(1);
    // Letters lead to the entry, Escape leaves everything as it was.
    await userEvent.keyboard(t('v', 'c'));
    await expect(button).toHaveAttribute(
      'aria-activedescendant',
      option(t('Vertrag', 'Contract')).id
    );
    await userEvent.keyboard('{Escape}');
    await expect(screen.queryByRole('listbox')).toBeNull();
    await userEvent.keyboard('{ArrowDown}{End}{Enter}');
    await expect(args.set).toHaveBeenLastCalledWith('contract');
    await userEvent.click(button);
    await userEvent.click(document.body);
    await expect(screen.queryByRole('listbox')).toBeNull();
  },
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: {
      de: ['Gruppen', 'Überschriften ordnen Einträge verschiedener Art.'],
      en: ['Groups', 'Headings sort entries of different kinds.'],
    },
  },
  render: (args, context) => {
    const t = words(context);
    return html\`<\${Kept}
      key=\${context.globals.locale}
      label=\${t('Zugriff auf', 'Access to')}
      set=\${args.set}
      value=""
      options=\${folders(t)}
    />\`;
  },
  play: async ({ canvas, userEvent, args, globals }) => {
    const t = words({ globals });
    await userEvent.click(field(canvas, globals, 'Zugriff auf', 'Access to'));
    await expect(
      screen.getByRole('group', { name: t('Nur Ordner', 'Folders only') })
    ).toBeVisible();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
    await expect(args.set).toHaveBeenLastCalledWith('tax');
  },
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: {
      de: ['Lange Liste', 'Ab 13 Einträgen steht ein Suchfeld darüber.'],
      en: ['Long list', 'From 13 entries on there is a search field above.'],
    },
  },
  render: (args, context) =>
    html\`<\${Kept}
      label=\${words(context)('Jahr', 'Year')}
      set=\${args.set}
      value=\${2026}
      options=\${years}
      locale=\${context.globals.locale}
    />\`,
  play: async ({ canvas, userEvent, args, globals }) => {
    const button = field(canvas, globals, 'Jahr', 'Year');
    await userEvent.click(button);
    const search = screen.getByRole('combobox', {
      name: words({ globals })('Liste durchsuchen', 'Search the list'),
    });
    await waitFor(() => expect(search).toHaveFocus());
    await userEvent.type(search, '203');
    await expect(screen.getAllByRole('option')).toHaveLength(10);
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(args.set).toHaveBeenLastCalledWith(2031);
    await expect(button).toHaveFocus();
  },
}`,...p.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: {
      de: ['Etwas hinzufügen', 'Das Feld nennt die Aufgabe und bleibt nach der Wahl leer.'],
      en: ['Adding something', 'The field names the task and stays empty after the choice.'],
    },
  },
  render: (args, context) => {
    const t = words(context);
    return html\`<div style=\${{ maxWidth: '360px' }}>
      <\${Select}
        aria-label=\${t('Label hinzufügen', 'Add a label')}
        placeholder=\${t('Label hinzufügen …', 'Add a label …')}
        set=\${args.set}
        options=\${schemas(t)}
      />
    </div>\`;
  },
}`,...h.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: {
      de: ['Dichte Leiste', 'Für die Werkzeugleiste des Editors.'],
      en: ['Dense bar', 'For the toolbar of the editor.'],
    },
  },
  render: (args, context) =>
    html\`<\${Select}
      class="rsel"
      aria-label="Schema"
      value="plan"
      set=\${args.set}
      options=\${schemas(words(context))}
    />\`,
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Gesperrt'], en: ['Disabled'] } },
  args: { disabled: true },
}`,...b.parameters?.docs?.source}}};export{h as Adding,d as Choosing,g as Dense,b as Disabled,u as Groups,p as LongList,N as __namedExportsOrder,C as default};
