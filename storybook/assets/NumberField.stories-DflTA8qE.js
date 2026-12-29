import{w as m,h as p,r as h,s as g}from"./iframe-BMgS6tSC.js";import{F as u}from"./kit-D0dyll7N.js";import{N as w}from"./numberField-CHuePdNF.js";import"./preload-helper-PPVm8Dsz.js";import"./values-CfPyq-Fi.js";g();const{expect:s,fn:y}=__STORYBOOK_MODULE_TEST__;function f({value:t,set:e,label:n,...i}){const[a,b]=h.useState(t);return p`<${u} label=${n}><${w} ...${i} value=${a} set=${d=>{b(d),e(d)}} /></${u}>`}const U={title:"Forms/Number field",parameters:{controls:{disable:!1},samples:{de:{label:"Dauer",unit:["Jahr","Jahre"]},en:{label:"Duration",unit:["year","years"]}}},render:t=>p`<${f} key=${String(t.value)} ...${t} />`,args:{label:void 0,unit:void 0,value:10,min:1,max:99,disabled:!1,set:y()},argTypes:{label:{control:"text",text:{de:"Name des Feldes",en:"Name of the field"}},value:{control:"number",text:{de:"Zahl, Infinity oder null",en:"Number, Infinity or null"}},unit:{control:!1,text:{de:"Wort oder [Einzahl, Mehrzahl]",en:"Word or [one, many]"}},min:{control:"number",text:{de:"Kleinster Wert",en:"Smallest value"}},max:{control:"number",text:{de:"Größter Wert",en:"Largest value"}},unlimited:{control:"text",text:{de:"Name der Wahl ohne Grenze",en:"Name of the choice without a limit"}},disabled:{control:"boolean",text:{de:"Nicht bedienbar",en:"Not usable"}},set:{control:!1,text:{de:"Läuft bei jeder Änderung; null, solange die Eingabe nicht passt",en:"Runs with every change; null while the entry does not fit"}}}},c=(t,e)=>t.getByRole("spinbutton",{name:new RegExp(m({globals:e})("Dauer","Duration"))}),l={parameters:{text:{de:["Zahl mit Einheit"],en:["Number with its unit"]}},play:async({canvas:t,userEvent:e,args:n,globals:i})=>{const a=c(t,i);await e.clear(a),await e.type(a,"6"),await s(n.set).toHaveBeenLastCalledWith(6),await e.keyboard("{ArrowUp}{PageUp}"),await s(n.set).toHaveBeenLastCalledWith(17),await e.click(t.getByRole("button",{name:/^Weniger/})),await s(a).toHaveValue("16")}},r={parameters:{text:{de:["Mit „Unbegrenzt“","Die Zahl bleibt stehen und gilt wieder, sobald man die Wahl aufhebt."],en:["With “unlimited”","The number stays and counts again once the choice is taken back."]},samples:{de:{unlimited:"Unbegrenzt"},en:{unlimited:"Unlimited"}}},play:async({canvas:t,userEvent:e,args:n,globals:i})=>{const a=t.getByRole("button",{name:m({globals:i})("Unbegrenzt","Unlimited")});await e.click(a),await s(n.set).toHaveBeenLastCalledWith(1/0),await s(c(t,i)).toBeDisabled(),await e.click(a),await s(n.set).toHaveBeenLastCalledWith(10),await e.click(a)}},o={parameters:{text:{de:["Passt nicht","Das Feld sagt beim Verlassen, was möglich ist."],en:["Does not fit","The field says what is possible when you leave it."]}},play:async({canvas:t,userEvent:e,args:n,globals:i})=>{const a=c(t,i);await e.clear(a),await e.type(a,"120"),await s(n.set).toHaveBeenLastCalledWith(null),await e.click(document.body),await s(await t.findByRole("alert")).toHaveTextContent("1 bis 99")}},E=["Typing","Unlimited","OutOfRange"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: { de: ['Zahl mit Einheit'], en: ['Number with its unit'] },
  },
  play: async ({ canvas, userEvent, args, globals }) => {
    const input = field(canvas, globals);
    await userEvent.clear(input);
    await userEvent.type(input, '6');
    await expect(args.set).toHaveBeenLastCalledWith(6);
    await userEvent.keyboard('{ArrowUp}{PageUp}');
    await expect(args.set).toHaveBeenLastCalledWith(17);
    await userEvent.click(canvas.getByRole('button', { name: /^Weniger/ }));
    await expect(input).toHaveValue('16');
  },
}`,...l.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: {
      de: ['Mit „Unbegrenzt“', 'Die Zahl bleibt stehen und gilt wieder, sobald man die Wahl aufhebt.'],
      en: ['With “unlimited”', 'The number stays and counts again once the choice is taken back.'],
    },
    samples: { de: { unlimited: 'Unbegrenzt' }, en: { unlimited: 'Unlimited' } },
  },
  play: async ({ canvas, userEvent, args, globals }) => {
    const toggle = canvas.getByRole('button', {
      name: words({ globals })('Unbegrenzt', 'Unlimited'),
    });
    await userEvent.click(toggle);
    await expect(args.set).toHaveBeenLastCalledWith(Infinity);
    await expect(field(canvas, globals)).toBeDisabled();
    await userEvent.click(toggle);
    await expect(args.set).toHaveBeenLastCalledWith(10);
    await userEvent.click(toggle);
  },
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: {
      de: ['Passt nicht', 'Das Feld sagt beim Verlassen, was möglich ist.'],
      en: ['Does not fit', 'The field says what is possible when you leave it.'],
    },
  },
  play: async ({ canvas, userEvent, args, globals }) => {
    const input = field(canvas, globals);
    await userEvent.clear(input);
    await userEvent.type(input, '120');
    await expect(args.set).toHaveBeenLastCalledWith(null);
    await userEvent.click(document.body);
    await expect(await canvas.findByRole('alert')).toHaveTextContent('1 bis 99');
  },
}`,...o.parameters?.docs?.source}}};export{o as OutOfRange,l as Typing,r as Unlimited,E as __namedExportsOrder,U as default};
