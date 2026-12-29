import{h as $,I as p,r as d}from"./iframe-BMgS6tSC.js";import{e as h,I as v,a as i,b as f,E as u}from"./kit-D0dyll7N.js";const y=({tone:s,icon:a,acts:n,children:e,...l})=>$`<div
    role=${s==="err"?"alert":void 0}
    ...${l}
    class=${`note ${s?s+"-n":""} ${l.class||""}`}
  >
    <${p} n=${a??(s?"triangle-alert":"info")} />
    <div>${e}</div>
    ${n}
  </div>`,C=({text:s,undo:a,close:n,undoLabel:e="Rückgängig",closeLabel:l="Meldung schließen"})=>$`<div class="toast">
    <span>${s}</span>${a?$`<${i} onClick=${()=>{a(),n()}}>${e}</${i}>`:null}<${v} n="x" s=${16} label=${l} onClick=${n} />
  </div>`,B=({c:s,remove:a,removeLabel:n="Entfernen",children:e})=>$`<span class="tagc"
    >${s&&$`<${h} c=${s} />`}<span>${e}</span>${a&&$`<button type="button" aria-label=${n} onClick=${a}>
        <${p} n="x" s=${14} />
      </button>`}</span
  >`,S=({value:s,tone:a="",...n})=>$`<span aria-hidden="true" ...${n} class=${"bar "+a}
    ><i style=${{width:Math.round(Math.min(1,Math.max(0,s))*100)+"%"}}></i
  ></span>`,g=({label:s,value:a,set:n,placeholder:e="Suchen"})=>$`<label class="search"
    ><${p} n="search" /><input
      type="search"
      aria-label=${s}
      placeholder=${e}
      value=${a}
      onChange=${l=>n(l.target.value)}
  /></label>`,x=({items:s,value:a,set:n,label:e})=>$`<div class="chips" role="group" aria-label=${e}>
    ${s.map(([l,t])=>$`<button type="button" key=${l} class="fchip" aria-pressed=${[].concat(a).includes(l)} onClick=${()=>n(l)}>${t}</button>`)}
  </div>`,T=({label:s,q:a,setQ:n,view:e,setView:l,viewLabel:t="Ansicht",views:c=[["cards","Karten"],["list","Liste"]],children:r,...o})=>$`<div class="bar-t">
    <${g} ...${o} label=${s} value=${a} set=${n} />${r}<span class="grow"></span
    ><${f} label=${t} value=${e} set=${l} items=${c} />
  </div>`,E=({title:s="Keine Treffer",text:a,reset:n,resetLabel:e="Suche zurücksetzen"})=>$`<${u} icon="search" title=${s}><p>${a}</p><${i} onClick=${n}>${e}</${i}></${u}>`,F=({items:s,value:a,label:n})=>$`<nav class="tabs" aria-label=${n}>
    ${s.map(([e,l,t,c])=>$`<a key=${e} aria-current=${a===e?"page":void 0} href=${t}
          >${l}${c==null?null:$` <span class="soft num">${c}</span>`}</a
        >`)}
  </nav>`;function I({over:s,busy:a,title:n,busyTitle:e,hint:l,action:t,add:c}){const r=d.useRef(null);return $`<div class=${"dropz"+(s?" on":"")} aria-busy=${!!a}><${p} n=${a?"loader":"file-up"} s=${28} /><b>${a?e:n}</b><span>${l}</span><${i} kind="primary" disabled=${a} onClick=${()=>r.current.click()}>${t}</${i}><input ref=${r} type="file" multiple hidden onChange=${o=>{const b=[...o.target.files];o.target.value="",c(b)}} /></div>`}const M=({title:s,right:a,children:n})=>$`<section class="pane-s"><h3 class="pane-h">${s}${a?$`<span class="r">${a}</span>`:null}</h3>${n?$`<div class="pane-b">${n}</div>`:null}</section>`,z=({rows:s})=>$`<dl class="kv props">
    ${s.filter(Boolean).map(([a,n,e])=>$`<${d.Fragment} key=${a}><dt>${e?$`<label for=${e}>${a}</label>`:a}</dt><dd>${n}</dd></${d.Fragment}>`)}
  </dl>`;export{S as B,I as D,x as F,T as L,E as N,M as P,g as S,C as T,y as a,B as b,F as c,z as d};
