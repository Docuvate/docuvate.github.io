import{r as l,h as i,b as N}from"./iframe-DgAOCNK7.js";import{s as c,t as M,B as _,a as x,m as q,b as y,c as v,w as R}from"./values-DvsdlXT5.js";import{I as B,a as C}from"./kit-DaiG7Iul.js";const I=Array.from({length:12},(o,s)=>c(`2026-${String(s+1).padStart(2,"0")}-01`,{month:"long"})),W=Array.from({length:7},(o,s)=>v("2026-01-05",s)),P=Array.from({length:201},(o,s)=>1900+s),m=8;function F({value:o,set:s,commit:b,label:$,error:a,disabled:p,...h}){const[w,u]=l.useState(o?c(o):""),[k,A]=l.useState(!1),[g,D]=l.useState(!1),f=l.useRef(null),d=M(w);l.useEffect(()=>{(o||"")!==(M(w)||"")&&u(o?c(o):"")},[o]);const K=t=>{u(t),A(!1);const r=M(t);s?.(r,r?c(r):t)},E=t=>{t!==null&&t!==(o||"")&&b?.(t)},S=t=>{D(!1),t&&f.current.querySelector(t).focus()},e=t=>{K(t&&c(t)),E(t),S(matchMedia("(pointer: coarse)").matches?"button":"input")},n=a||(k&&d===null?_:null);return i`<span
    class="date"
    ref=${f}
    onBlur=${t=>{t.target.matches(".date > input")&&(d&&u(c(d)),E(d)),f.current.contains(t.relatedTarget)||A(!0)}}
  >
    <input
      placeholder="31.01.2027"
      autocomplete="off"
      ...${h}
      class="input"
      aria-label=${$}
      aria-invalid=${!!n}
      disabled=${p}
      value=${w}
      onChange=${t=>K(t.target.value)}
      onKeyDown=${t=>{t.key==="ArrowDown"&&t.altKey?(t.preventDefault(),D(!0)):t.key==="Enter"&&E(d),h.onKeyDown?.(t)}}
    /><${B}
      n="calendar"
      label=${$?`Kalender öffnen: ${$}`:"Kalender öffnen"}
      title="Kalender öffnen"
      aria-haspopup="dialog"
      aria-expanded=${g}
      disabled=${p}
      onClick=${()=>D(!g)}
    />
    ${n?i`<small class="err" role="alert">${n}</small>`:null}
    ${g?i`<${z} anchor=${f} value=${d||""} pick=${e} close=${t=>S(t&&"button")} />`:null}
  </span>`}function z({anchor:o,value:s,pick:b,close:$}){const[a,p]=l.useState(s||x()),[h,w]=l.useState(null),u=l.useRef(null),k=l.useRef(!0);l.useLayoutEffect(()=>{const e=()=>{const r=o.current.getBoundingClientRect(),{offsetWidth:H,offsetHeight:L}=u.current,T=r.top<innerHeight-r.bottom||r.top<L+m?r.bottom+m/2:r.top-L-m/2;w({left:Math.max(m,Math.min(r.right-H,innerWidth-H-m)),top:Math.max(m,Math.min(T,innerHeight-L-m))})},n=r=>{!u.current?.contains(r.target)&&!o.current?.contains(r.target)&&$()},t=()=>$();return e(),addEventListener("pointerdown",n,!0),addEventListener("scroll",e,!0),addEventListener("resize",e),addEventListener("docuvate:navigate",t),()=>{removeEventListener("pointerdown",n,!0),removeEventListener("scroll",e,!0),removeEventListener("resize",e),removeEventListener("docuvate:navigate",t)}},[]),l.useEffect(()=>{!k.current||!h||(u.current.querySelector('[role=gridcell][tabindex="0"]').focus({preventScroll:!0}),k.current=!1)},[a,!!h]);const A=e=>{k.current=!0,p(e)},g={ArrowLeft:()=>v(a,-1),ArrowRight:()=>v(a,1),ArrowUp:()=>v(a,-7),ArrowDown:()=>v(a,7),Home:()=>R(a),End:()=>v(R(a),6),PageUp:e=>y(a,e.shiftKey?-12:-1),PageDown:e=>y(a,e.shiftKey?12:1)},D=e=>{if(e.stopPropagation(),e.key==="Escape")e.preventDefault(),$(!0);else if(e.key==="Tab"){const n=[...u.current.querySelectorAll("button,select")].filter(r=>r.tabIndex>=0),t=e.shiftKey?n[0]:n.at(-1);if(document.activeElement!==t)return;e.preventDefault(),(e.shiftKey?n.at(-1):n[0]).focus()}},[f,d]=a.split("-").map(Number),K=P.includes(f)?P:[...P,f].sort((e,n)=>e-n),E=q(a),S=c(a,{month:"long",year:"numeric"});return N.createPortal(i`<div
      ref=${u}
      class="pop ui date-pop"
      role="dialog"
      aria-label="Datum wählen"
      style=${h??{visibility:"hidden"}}
      onKeyDown=${D}
      onClick=${e=>e.stopPropagation()}
    >
      <div class="date-h">
        <${B} n="chevron-left" label="Voriger Monat" onClick=${()=>p(y(a,-1))} />
        <select
          aria-label="Monat"
          value=${d}
          onChange=${e=>p(y(a,e.target.value-d))}
        >
          ${I.map((e,n)=>i`<option key=${e} value=${n+1}>${e}</option>`)}
        </select>
        <select
          aria-label="Jahr"
          value=${f}
          onChange=${e=>p(y(a,(e.target.value-f)*12))}
        >
          ${K.map(e=>i`<option key=${e}>${e}</option>`)}
        </select>
        <${B} n="chevron-right" label="Nächster Monat" onClick=${()=>p(y(a,1))} />
      </div>
      <span class="sr" aria-live="polite">${S}</span>
      <div
        role="grid"
        aria-label=${S}
        onKeyDown=${e=>{g[e.key]&&(e.preventDefault(),A(g[e.key](e)))}}
      >
        <div role="row">
          ${W.map(e=>i`<span key=${e} role="columnheader" aria-label=${c(e,{weekday:"long"})}>${c(e,{weekday:"short"})}</span>`)}
        </div>
        ${[0,7,14,21,28,35].map(e=>i`<div key=${e} role="row">
              ${E.slice(e,e+7).map(n=>i`<button
                      type="button"
                      key=${n}
                      role="gridcell"
                      class=${n.slice(0,7)===a.slice(0,7)?"":"other"}
                      tabindex=${n===a?0:-1}
                      aria-selected=${n===s}
                      aria-current=${n===x()?"date":void 0}
                      aria-label=${c(n,{weekday:"long",day:"numeric",month:"long",year:"numeric"})}
                      onClick=${()=>b(n)}
                    >
                      ${Number(n.slice(8))}
                    </button>`)}
            </div>`)}
      </div>
      <div class="date-f">
        <${C} kind="ghost sm" onClick=${()=>b(x())}>Heute</${C}>${s?i`<${C} kind="ghost sm" onClick=${()=>b("")}>Leeren</${C}>`:null}
      </div>
    </div>`,document.body)}export{F as D};
