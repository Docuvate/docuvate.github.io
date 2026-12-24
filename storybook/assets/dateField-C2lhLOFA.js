import{r as s,h as $}from"./iframe-DVGp_5gy.js";import{s as l,t as C,B as N,a as x,m as _,b as h,c as y,w as B}from"./values-De4Y44x_.js";import{I as T,a as A}from"./kit-DxynWS7o.js";import{P}from"./popover-b5n5sLsp.js";import{S as R}from"./select-DSJ3wXqD.js";const q=Array.from({length:12},(r,o)=>l(`2026-${String(o+1).padStart(2,"0")}-01`,{month:"long"})),H=Array.from({length:7},(r,o)=>y("2026-01-05",o)),M=Array.from({length:201},(r,o)=>1900+o);function G({value:r,set:o,commit:g,label:p,error:a,disabled:i,...b}){const[f,k]=s.useState(r?l(r):""),[v,S]=s.useState(!1),[c,d]=s.useState(!1),m=s.useRef(null),u=C(f);s.useEffect(()=>{(r||"")!==(C(f)||"")&&k(r?l(r):"")},[r]);const w=t=>{k(t),S(!1);const E=C(t);o?.(E,E?l(E):t)},e=t=>{t!==null&&t!==(r||"")&&g?.(t)},n=t=>{d(!1),t&&m.current.querySelector(t).focus()},K=t=>{w(t&&l(t)),e(t),n(matchMedia("(pointer: coarse)").matches?"button":"input")},D=a||(v&&u===null?N:null);return $`<span
    class="date"
    ref=${m}
    onBlur=${t=>{t.target.matches(".date > input")&&(u&&k(l(u)),e(u)),m.current.contains(t.relatedTarget)||S(!0)}}
  >
    <input
      placeholder="31.01.2027"
      autocomplete="off"
      ...${b}
      class="input"
      aria-label=${p}
      aria-invalid=${!!D}
      disabled=${i}
      value=${f}
      onChange=${t=>w(t.target.value)}
      onKeyDown=${t=>{t.key==="ArrowDown"&&t.altKey?(t.preventDefault(),d(!0)):t.key==="Enter"&&e(u),b.onKeyDown?.(t)}}
    /><${T}
      n="calendar"
      label=${p?`Kalender öffnen: ${p}`:"Kalender öffnen"}
      title="Kalender öffnen"
      aria-haspopup="dialog"
      aria-expanded=${c}
      disabled=${i}
      onClick=${()=>d(!c)}
    />
    ${D?$`<small class="err" role="alert">${D}</small>`:null}
    ${c?$`<${I} anchor=${m} value=${u||""} pick=${K} close=${t=>n(t&&"button")} />`:null}
  </span>`}function I({anchor:r,value:o,pick:g,close:p}){const[a,i]=s.useState(o||x()),b=s.useRef(null),f=s.useRef(!0);s.useEffect(()=>{f.current&&(b.current.querySelector('[role=gridcell][tabindex="0"]').focus({preventScroll:!0}),f.current=!1)},[a]);const k=e=>{f.current=!0,i(e)},v={ArrowLeft:()=>y(a,-1),ArrowRight:()=>y(a,1),ArrowUp:()=>y(a,-7),ArrowDown:()=>y(a,7),Home:()=>B(a),End:()=>y(B(a),6),PageUp:e=>h(a,e.shiftKey?-12:-1),PageDown:e=>h(a,e.shiftKey?12:1)},S=e=>{if(e.stopPropagation(),e.key==="Escape")e.preventDefault(),p(!0);else if(e.key==="Tab"){const n=[...e.currentTarget.querySelectorAll("button")].filter(D=>D.tabIndex>=0),K=e.shiftKey?n[0]:n.at(-1);if(document.activeElement!==K)return;e.preventDefault(),(e.shiftKey?n.at(-1):n[0]).focus()}},[c,d]=a.split("-").map(Number),m=M.includes(c)?M:[...M,c].sort((e,n)=>e-n),u=_(a),w=l(a,{month:"long",year:"numeric"});return $`<${P} anchor=${r} close=${()=>p()} align="right" class="date-pop" role="dialog" aria-label="Datum wählen" onKeyDown=${S}>
      <div class="date-h">
        <${T} n="chevron-left" label="Voriger Monat" onClick=${()=>i(h(a,-1))} />
        <${R}
          aria-label="Monat"
          value=${d}
          set=${e=>i(h(a,e-d))}
          options=${q.map((e,n)=>[n+1,e])}
        />
        <${R}
          aria-label="Jahr"
          value=${c}
          set=${e=>i(h(a,(e-c)*12))}
          options=${m.map(e=>[e,String(e)])}
        />
        <${T} n="chevron-right" label="Nächster Monat" onClick=${()=>i(h(a,1))} />
      </div>
      <span class="sr" aria-live="polite">${w}</span>
      <div
        ref=${b}
        role="grid"
        aria-label=${w}
        onKeyDown=${e=>{v[e.key]&&(e.preventDefault(),k(v[e.key](e)))}}
      >
        <div role="row">
          ${H.map(e=>$`<span key=${e} role="columnheader" aria-label=${l(e,{weekday:"long"})}>${l(e,{weekday:"short"})}</span>`)}
        </div>
        ${[0,7,14,21,28,35].map(e=>$`<div key=${e} role="row">
              ${u.slice(e,e+7).map(n=>$`<button
                      type="button"
                      key=${n}
                      role="gridcell"
                      class=${n.slice(0,7)===a.slice(0,7)?"":"other"}
                      tabindex=${n===a?0:-1}
                      aria-selected=${n===o}
                      aria-current=${n===x()?"date":void 0}
                      aria-label=${l(n,{weekday:"long",day:"numeric",month:"long",year:"numeric"})}
                      onClick=${()=>g(n)}
                    >
                      ${Number(n.slice(8))}
                    </button>`)}
            </div>`)}
      </div>
      <div class="date-f">
        <${A} kind="ghost sm" onClick=${()=>g(x())}>Heute</${A}>${o?$`<${A} kind="ghost sm" onClick=${()=>g("")}>Leeren</${A}>`:null}
      </div>
  </${P}>`}export{G as D};
