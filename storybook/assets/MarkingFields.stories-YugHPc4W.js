import{r as o,h as s,s as O}from"./iframe-BmgSlNhD.js";import{a as k}from"./kit-CS6O5eWh.js";import{e as M,g as V,r as K,p as N}from"./values-CUNeqR-E.js";import{F as W,f as S}from"./ui-C-8vV_xK.js";import{D as z}from"./dateField-DW1e47AD.js";import{P as C}from"./popover-BsPU4cx1.js";import"./preload-helper-PPVm8Dsz.js";import"./fieldTypes-t6nOmOG2.js";import"./select-Dxdb9W2U.js";function I(t,a){const l=new Map(t.fields.map(r=>[r.key,r]));return(a?.fields??[]).map(r=>l.get(r.key)??{key:r.key,label:r.name,type:r.type,value:null,raw:null,conf:0,st:"missing",optional:!0,apiKey:"global:"+r.key})}const U=t=>t.value==null&&!t.notPresent,L={date:"Das ist kein Datum.",decimal:"Das ist keine Zahl.",currency:"Das ist kein Betrag."};function F(t,a){return a.trim()?M(t.type,a)===null?L[t.type]:null:"Hier wurde kein Text erkannt."}function q(t,a){const l=n=>{if(!a)return 1;if(F(n,a))return 2;const u=V(a)||/[.,]\d{2}$/.test(a);return n.type==="date"||n.type==="currency"&&u?0:1},r=n=>(U(n)?0:10)+l(n);return[...t].sort((n,u)=>r(n)-r(u))}const Q=t=>t.value!=null?`${t.label}: ${S(t)}`:t.notPresent?`${t.label}: nicht vorhanden`:`${t.label}: noch ohne Wert. Anklicken und im Dokument zeigen.`;function Y({fields:t,value:a,pick:l}){const r=o.useRef(null);return o.useEffect(()=>{r.current?.querySelector("[aria-pressed=true]")?.scrollIntoView({block:"nearest",inline:"nearest"})},[a]),s`<div class="fstrip" role="group" aria-label="Felder des Schemas" ref=${r}>
    ${t.map(n=>s`<button
          type="button"
          key=${n.key}
          class="fs"
          aria-pressed=${n.key===a}
          title=${Q(n)}
          onClick=${()=>l(n.key)}
        >
          <${W} f=${n} /><span>${n.label}</span
          >${n.value!=null||n.notPresent?s`<span class="fs-v num">${n.notPresent?"nicht vorhanden":S(n)}</span>`:null}
        </button>`)}
  </div>`}function Z({anchor:t,text:a,fields:l,field:r,missing:n,save:u,close:D}){const[c,R]=o.useState(r??null),[x,T]=o.useState(""),[p,h]=o.useState(0),[g,B]=o.useState(a),[$,b]=o.useState(r?F(r,a):null),w=o.useRef(null);o.useEffect(()=>{const e=w.current?.querySelector("input");(matchMedia("(pointer: fine)").matches&&e?e:w.current)?.focus({preventScroll:!0}),c&&e?.select()},[c]);const d=q(l,a).filter(e=>e.label.toLowerCase().includes(x.trim().toLowerCase())),A=e=>{const i=F(e,a);if(!i)return u(e.key);R(e),B(a),b(i)},P=e=>{e.key==="Escape"?(e.preventDefault(),e.stopPropagation(),D()):!c&&(e.key==="ArrowDown"||e.key==="ArrowUp")&&d.length?(e.preventDefault(),h(i=>(i+(e.key==="ArrowDown"?1:-1)+d.length)%d.length)):!c&&e.key==="Enter"&&d[p]&&(e.preventDefault(),A(d[p]))},E=e=>{B(e),b(null)};return s`<${C} anchor=${t} close=${D} class="mark-pop" role="dialog" aria-label=${c?"Wert eintragen":"Feld wählen"} onKeyDown=${P}><div ref=${w} tabIndex=${-1}>
    <p class="mark-t">${a?s`„${a}“`:s`<span class="muted">Hier wurde kein Text erkannt.</span>`}</p>
    ${c?s`<form
            onSubmit=${e=>{e.preventDefault();const i=K(c.type,g,c.cur);i.error?b(i.error):u(c.key,i.text)}}
          >
            <label for="mark-value">${c.label}</label>
            ${c.type==="date"?s`<${z}
                    id="mark-value"
                    value=${N(g)}
                    error=${$}
                    set=${(e,i)=>E(i)}
                  />`:s`<${o.Fragment}><input id="mark-value" class="input" aria-invalid=${!!$} value=${g} onInput=${e=>E(e.target.value)} />${$?s`<small class="err" role="alert">${$}</small>`:null}</${o.Fragment}>`}
            <div class="btns">
              <${k} kind="sm primary" type="submit">Speichern</${k}><${k} kind="sm ghost" onClick=${()=>R(null)}>Anderes Feld</${k}>
            </div>
          </form>`:s`<input
              type="search"
              role="combobox"
              aria-expanded="true"
              aria-controls="mark-fields"
              aria-activedescendant=${d[p]?"mark-f-"+d[p].key:void 0}
              aria-label="Welches Feld ist das?"
              placeholder="Welches Feld ist das?"
              value=${x}
              onChange=${e=>{T(e.target.value),h(0)}}
            />
            <div role="listbox" id="mark-fields" aria-label="Felder">
              ${d.map((e,i)=>s`<div role="option" id=${"mark-f-"+e.key} key=${e.key} aria-selected=${i===p} ref=${_=>i===p&&_?.scrollIntoView({block:"nearest"})} onPointerMove=${()=>i!==p&&h(i)} onClick=${()=>A(e)}><${W} f=${e} /><span class="cut">${e.label}</span>${e.value!=null?s`<small class="cut">ersetzt ${S(e)}</small>`:null}</div>`)}
            </div>
            ${d.length?null:s`<p class="menu-p">Kein Feld gefunden.</p>`}${n}`}
  </div></${C}>`}O();const{expect:y,fn:j,screen:m}=__STORYBOOK_MODULE_TEST__,G={fields:[{key:"number",name:"Rechnungsnummer",type:"text"},{key:"day",name:"Rechnungsdatum",type:"date"},{key:"net",name:"Nettobetrag",type:"currency"},{key:"vat",name:"Umsatzsteuer",type:"currency"},{key:"customer",name:"Kundennummer",type:"text"}]},J={fields:[{key:"number",label:"Rechnungsnummer",type:"text",value:"RE-2026-118",raw:"RE-2026-118",conf:.97,st:"confirmed"},{key:"day",label:"Rechnungsdatum",type:"date",value:null,raw:null,st:"missing"}]},H=I(J,G),ue={title:"Patterns/Marking fields"};function X(){const[t,a]=o.useState("day");return s`<${Y} fields=${H} value=${t} pick=${a} />`}const v={parameters:{text:{de:["Alle Felder des Schemas"],en:["All fields of the schema"]}},render:()=>s`<${X} />`,play:async({canvas:t,userEvent:a})=>{const l=t.getByRole("button",{name:/Nettobetrag/});await a.click(l),await y(l).toHaveAttribute("aria-pressed","true")}};function ee({text:t,save:a}){const l=o.useRef(null),[r,n]=o.useState(!1);return s`<div
      ref=${u=>{l.current=u,u&&!r&&n(!0)}}
    >
      <b>${t}</b>
    </div>
    ${r?s`<${Z} anchor=${l} text=${t} fields=${H} save=${a} close=${()=>{}} />`:null}`}const f={args:{save:j()},parameters:{text:{de:["Welches Feld ist das?"],en:["Which field is this?"]},docs:{story:{inline:!1,height:"360px"}}},render:({save:t})=>s`<${ee} text="84,20 €" save=${t} />`,play:async({args:t,userEvent:a})=>{const[l]=await m.findAllByRole("option");await y(l).toHaveTextContent("Nettobetrag"),await a.click(m.getByRole("option",{name:/Rechnungsdatum/})),await y(await m.findByText("Das ist kein Datum.")).toBeVisible(),await y(t.save).not.toHaveBeenCalled(),await a.click(m.getByRole("button",{name:"Anderes Feld"})),await a.click(await m.findByRole("option",{name:/Umsatzsteuer/})),await y(t.save).toHaveBeenCalledWith("vat")}},de=["Fields","WhichField"];v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Alle Felder des Schemas'], en: ['All fields of the schema'] } },
  render: () => html\`<\${Strip} />\`,
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('button', { name: /Nettobetrag/ });
    await userEvent.click(field);
    await expect(field).toHaveAttribute('aria-pressed', 'true');
  },
}`,...v.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: { save: fn() },
  parameters: {
    text: { de: ['Welches Feld ist das?'], en: ['Which field is this?'] },
    docs: { story: { inline: false, height: '360px' } },
  },
  render: ({ save }) => html\`<\${Card} text="84,20 €" save=\${save} />\`,
  play: async ({ args, userEvent }) => {
    const [first] = await screen.findAllByRole('option');
    await expect(first).toHaveTextContent('Nettobetrag');
    await userEvent.click(screen.getByRole('option', { name: /Rechnungsdatum/ }));
    // An amount is no date: the card asks instead of saving it.
    await expect(await screen.findByText('Das ist kein Datum.')).toBeVisible();
    await expect(args.save).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: 'Anderes Feld' }));
    await userEvent.click(await screen.findByRole('option', { name: /Umsatzsteuer/ }));
    await expect(args.save).toHaveBeenCalledWith('vat');
  },
}`,...f.parameters?.docs?.source}}};export{v as Fields,f as WhichField,de as __namedExportsOrder,ue as default};
