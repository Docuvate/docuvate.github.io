import{r as $,h as c,s as K}from"./iframe-BMgS6tSC.js";import{n as O}from"./model-hZuY6cbz.js";import{D as C}from"./dateField-DO8sAyl6.js";import{I as h,a as b}from"./kit-D0dyll7N.js";import{P as E}from"./parts-BDuQmUhw.js";import{f as w}from"./ui-B6d6DZ5n.js";import{f as _,p as A,r as F}from"./values-CfPyq-Fi.js";import"./preload-helper-PPVm8Dsz.js";import"./popover-BYGkJLPU.js";import"./select-Bd95-Jmy.js";import"./fieldTypes-t6nOmOG2.js";const D=(e,a)=>e.key===a.fieldKey||e.apiKey==="global:"+a.fieldKey,N=e=>e.notPresent||["confirmed","corrected"].includes(e.st);function V(e,a,o){const s=e.map(n=>({f:n,s:N(n)?void 0:a.find(r=>D(n,r))})).filter(({f:n,s:r})=>r||!n.optional&&O(n)),i=a.filter(n=>!e.some(r=>D(r,n))).map(n=>({f:{key:n.fieldKey,label:o(n.fieldKey),foreign:!0},s:n}));return[...s,...i]}function H({f:e,s:a}){return a?{value:a.value,yes:"Übernehmen",no:"Verwerfen"}:e.value==null?{value:"fehlt",empty:!0,no:"Nicht vorhanden"}:e.bad?{value:w(e),note:"Passt nicht zum Feld"}:{value:w(e),yes:"Bestätigen"}}function P({row:{f:e,s:a},save:o,mark:s,close:i}){const[n,r]=$.useState(a?a.value:_(e)),[f,v]=$.useState(null),[B,p]=$.useState(!1),y=u=>{r(u),v(null)};return c`<form
    class="review-fix"
    onSubmit=${async u=>{u.preventDefault();const d=F(e.type,n,e.cur);if(d.error)return v(d.error);p(!0);const g=await o(d.text);p(!1),g&&i()}}
    onKeyDown=${u=>u.key==="Escape"&&!u.defaultPrevented&&i()}
  >
    ${e.type==="date"?c`<${C}
            autoFocus
            label=${e.label}
            value=${A(n)||""}
            error=${f}
            set=${(u,d)=>y(d)}
          />`:c`<input
            class="input"
            aria-label=${e.label}
            aria-invalid=${!!f}
            autoFocus
            value=${n}
            onInput=${u=>y(u.target.value)}
          />`}
    ${f&&e.type!=="date"?c`<small class="err" role="alert">${f}</small>`:null}
    <div class="btns">
      <${b} type="submit" kind="primary sm" disabled=${B}>Speichern</${b}>
      <${b} kind="sm" icon="crosshair" onClick=${s}>Im Dokument markieren</${b}>
      <${b} kind="sm ghost" onClick=${i}>Abbrechen</${b}>
    </div>
  </form>`}function T({rows:e,decide:a,correct:o,show:s,mark:i}){const n=$.useRef(null),[r,f]=$.useState(!1),[v,B]=$.useState(null),[p,y]=$.useState(null),k=t=>{B(t.f.key),s(t)},u=t=>setTimeout(()=>{const m=n.current?.children,l=m?.[Math.min(t,m.length-1)];l?(l.querySelector(".yes")??l.querySelector("button")).focus():s(null)}),d=async(t,m,l)=>{f(!0),await a(t,l),f(!1),u(m)},g=t=>{k(t),y(p===t.f.key?null:t.f.key)};return c`<${E} title="Zu prüfen" right=${e.length}
    ><ul class="review" ref=${n}>
      ${e.map((t,m)=>{const l=H(t);return c`<li
          key=${t.f.key}
          class=${v===t.f.key?"on":""}
          onFocus=${()=>k(t)}
        >
          <button class="review-v" onClick=${()=>t.f.foreign?k(t):g(t)}>
            <small>${t.f.label}${l.note?` · ${l.note}`:""}</small>
            <span class=${l.empty?"muted":"num"}>${l.value}</span>
          </button>
          ${t.f.foreign?null:c`<${h} n="pencil" s=${16} label=${`Korrigieren: ${t.f.label}`} title="Korrigieren" aria-expanded=${p===t.f.key} onClick=${()=>g(t)} />`}
          ${l.no?c`<${h} n=${t.s?"x":"circle-off"} s=${16} label=${`${l.no}: ${t.f.label}`} title=${l.no} disabled=${r} onClick=${()=>d(t,m,!1)} />`:null}
          ${l.yes?c`<${h} n="check" s=${16} class="yes" label=${`${l.yes}: ${t.f.label}`} title=${l.yes} disabled=${r} onClick=${()=>d(t,m,!0)} />`:null}
          ${p===t.f.key?c`<${P}
                  row=${t}
                  save=${async I=>{const R=await o(t,I);return R&&u(m),R}}
                  mark=${()=>{y(null),i(t)}}
                  close=${()=>y(null)}
                />`:null}
        </li>`})}
    </ul></${E}
  >`}K();const{expect:S,fn:W}=__STORYBOOK_MODULE_TEST__,G=[{key:"sum",label:"Gesamtbetrag",type:"text",value:"84,20 €",raw:"84,20 €",conf:.4,st:"extracted"},{key:"iban",label:"IBAN",type:"text",value:null,st:"missing",optional:!0},{key:"day",label:"Rechnungsdatum",type:"date",value:null,st:"missing"}],L=[{id:"1",fieldKey:"iban",value:"DE00 0000 0000 0000 0000 00"}],ne={title:"Patterns/Review values"};function q({decide:e}){const[a,o]=$.useState(()=>V(G,L,s=>s));return c`<${T}
    rows=${a}
    decide=${async(s,i)=>{e(s.f.key,i),o(n=>n.filter(r=>r!==s))}}
    show=${()=>{}}
    correct=${async(s,i)=>(e(s.f.key,i),o(n=>n.filter(r=>r!==s)),!0)}
    mark=${()=>{}}
  />`}const x={args:{decide:W()},parameters:{text:{de:["Offene Werte"],en:["Open values"]}},render:({decide:e})=>c`<${q} decide=${e} />`,play:async({args:e,canvas:a,userEvent:o})=>{await o.click(a.getByRole("button",{name:"Bestätigen: Gesamtbetrag"})),await S(e.decide).toHaveBeenCalledWith("sum",!0);const s=await a.findByRole("button",{name:"Übernehmen: IBAN"});await S(s).toHaveFocus(),await o.click(a.getByRole("button",{name:"Korrigieren: IBAN"}));const i=a.getByRole("textbox",{name:"IBAN"});await o.clear(i),await o.type(i,"DE11{enter}"),await S(e.decide).toHaveBeenCalledWith("iban","DE11")}},ae=["Values"];x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { decide: fn() },
  parameters: { text: { de: ['Offene Werte'], en: ['Open values'] } },
  render: ({ decide }) => html\`<\${Review} decide=\${decide} />\`,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Bestätigen: Gesamtbetrag' }));
    await expect(args.decide).toHaveBeenCalledWith('sum', true);
    const next = await canvas.findByRole('button', { name: 'Übernehmen: IBAN' });
    await expect(next).toHaveFocus();
    await userEvent.click(canvas.getByRole('button', { name: 'Korrigieren: IBAN' }));
    const input = canvas.getByRole('textbox', { name: 'IBAN' });
    await userEvent.clear(input);
    await userEvent.type(input, 'DE11{enter}');
    await expect(args.decide).toHaveBeenCalledWith('iban', 'DE11');
  },
}`,...x.parameters?.docs?.source}}};export{x as Values,ae as __namedExportsOrder,ne as default};
