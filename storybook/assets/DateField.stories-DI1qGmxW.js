import{h as y,w as b,s as f}from"./iframe-DeCQFyBI.js";import{D as v}from"./dateField-DIEdXajg.js";import{F as p}from"./kit-BKZSAuGv.js";import"./preload-helper-PPVm8Dsz.js";import"./values-BrQartSZ.js";import"./popover-CAyRkIsl.js";import"./select-Ce8ZE59p.js";f();const{expect:t,fn:h,screen:w,waitFor:m}=__STORYBOOK_MODULE_TEST__,F={title:"Forms/Date field",parameters:{controls:{disable:!1},samples:{de:{label:"Rechnungsdatum"},en:{label:"Invoice date"}}},render:a=>y`<div style=${{maxWidth:"360px"}}><${p} label=${a.label}><${v} ...${a} /></${p}></div>`,args:{label:void 0,value:"2026-12-10",error:void 0,disabled:!1,set:h()},argTypes:{label:{control:"text",text:{de:"Name für Screenreader",en:"Name for screen readers"}},value:{control:"text",text:{de:"ISO-Datum oder leer",en:"ISO date or empty"}},error:{control:"text",text:{de:"Steht unter dem Feld",en:"Shown below the field"}},disabled:{control:"boolean",text:{de:"Nicht bedienbar",en:"Not usable"}},set:{control:!1,text:{de:"Läuft bei jeder Änderung: ISO-Datum, leer oder null",en:"Runs with every change: ISO date, empty or null"}},commit:{control:!1,text:{de:"Läuft, wenn die Eingabe fertig ist, für Stellen, die sofort speichern",en:"Runs once an entry is finished, for places that save at once"}}}},u=(a,e)=>a.getByRole("textbox",{name:b({globals:e})("Rechnungsdatum","Invoice date")}),o={parameters:{text:{de:["Datum"],en:["Date"]}},play:async({canvas:a,userEvent:e,args:n,globals:r})=>{const s=u(a,r);await e.clear(s),await e.type(s,"31012027"),await t(n.set).toHaveBeenLastCalledWith("2027-01-31","31.01.2027"),await e.tab(),await e.tab(),await t(s).toHaveValue("31.01.2027")}},l={parameters:{text:{de:["Kalender","Pfeiltasten wechseln den Tag, Bild auf und ab den Monat."],en:["Calendar","Arrow keys change the day, Page Up and Page Down the month."]}},play:async({canvas:a,userEvent:e,args:n,globals:r})=>{const s=u(a,r);await e.click(a.getByRole("button",{name:/Kalender öffnen/}));const c=g=>w.getByRole("gridcell",{name:g});await m(()=>t(c("Donnerstag, 10. Dezember 2026")).toHaveFocus()),await e.keyboard("{PageDown}{ArrowDown}"),await t(c("Sonntag, 17. Januar 2027")).toHaveFocus(),await e.keyboard("{Enter}"),await t(n.set).toHaveBeenLastCalledWith("2027-01-17","17.01.2027"),await t(s).toHaveValue("17.01.2027"),await e.click(a.getByRole("button",{name:/Kalender öffnen/})),await e.keyboard("{Escape}"),await t(w.queryByRole("dialog")).toBeNull(),await e.click(a.getByRole("button",{name:/Kalender öffnen/})),await m(()=>t(c("Sonntag, 17. Januar 2027")).toHaveFocus())}},i={parameters:{text:{de:["Kein Datum","Das Feld prüft die Eingabe beim Verlassen und sagt, was erwartet wird."],en:["Not a date","The field checks the entry when you leave it and says what it expects."]}},args:{value:""},play:async({canvas:a,userEvent:e,args:n,globals:r})=>{await e.type(u(a,r),"31.02.2027"),await t(n.set).toHaveBeenLastCalledWith(null,"31.02.2027"),await e.click(document.body),await t(await a.findByRole("alert")).toHaveTextContent("kein gültiges Datum")}},d={parameters:{text:{de:["Gesperrt"],en:["Disabled"]}},args:{disabled:!0}},E=["Typing","Picking","NotADate","Disabled"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Datum'], en: ['Date'] } },
  play: async ({ canvas, userEvent, args, globals }) => {
    const input = field(canvas, globals);
    await userEvent.clear(input);
    await userEvent.type(input, '31012027');
    await expect(args.set).toHaveBeenLastCalledWith('2027-01-31', '31.01.2027');
    await userEvent.tab();
    await userEvent.tab();
    await expect(input).toHaveValue('31.01.2027');
  },
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: {
      de: ['Kalender', 'Pfeiltasten wechseln den Tag, Bild auf und ab den Monat.'],
      en: ['Calendar', 'Arrow keys change the day, Page Up and Page Down the month.'],
    },
  },
  play: async ({ canvas, userEvent, args, globals }) => {
    const input = field(canvas, globals);
    await userEvent.click(canvas.getByRole('button', { name: /Kalender öffnen/ }));
    const day = (name) => screen.getByRole('gridcell', { name });
    await waitFor(() => expect(day('Donnerstag, 10. Dezember 2026')).toHaveFocus());
    await userEvent.keyboard('{PageDown}{ArrowDown}');
    await expect(day('Sonntag, 17. Januar 2027')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.set).toHaveBeenLastCalledWith('2027-01-17', '17.01.2027');
    await expect(input).toHaveValue('17.01.2027');
    await userEvent.click(canvas.getByRole('button', { name: /Kalender öffnen/ }));
    await userEvent.keyboard('{Escape}');
    await expect(screen.queryByRole('dialog')).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: /Kalender öffnen/ }));
    await waitFor(() => expect(day('Sonntag, 17. Januar 2027')).toHaveFocus());
  },
}`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: {
      de: ['Kein Datum', 'Das Feld prüft die Eingabe beim Verlassen und sagt, was erwartet wird.'],
      en: ['Not a date', 'The field checks the entry when you leave it and says what it expects.'],
    },
  },
  args: { value: '' },
  play: async ({ canvas, userEvent, args, globals }) => {
    await userEvent.type(field(canvas, globals), '31.02.2027');
    await expect(args.set).toHaveBeenLastCalledWith(null, '31.02.2027');
    await userEvent.click(document.body);
    await expect(await canvas.findByRole('alert')).toHaveTextContent('kein gültiges Datum');
  },
}`,...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Gesperrt'], en: ['Disabled'] } },
  args: { disabled: true },
}`,...d.parameters?.docs?.source}}};export{d as Disabled,i as NotADate,l as Picking,o as Typing,E as __namedExportsOrder,F as default};
