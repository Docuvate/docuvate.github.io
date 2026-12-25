import{h as t,I as c,r as d}from"./iframe-DeO78LgB.js";import{e as h,I as b,a as r}from"./kit-C_g07bmp.js";const v=({tone:n,icon:a,acts:s,children:e,...$})=>t`<div
    role=${n==="err"?"alert":void 0}
    ...${$}
    class=${`note ${n?n+"-n":""} ${$.class||""}`}
  >
    <${c} n=${a??(n?"triangle-alert":"info")} />
    <div>${e}</div>
    ${s}
  </div>`,k=({text:n,undo:a,close:s,undoLabel:e="Rückgängig",closeLabel:$="Meldung schließen"})=>t`<div class="toast">
    <span>${n}</span>${a?t`<${r} onClick=${()=>{a(),s()}}>${e}</${r}>`:null}<${b} n="x" s=${16} label=${$} onClick=${s} />
  </div>`,m=({c:n,remove:a,removeLabel:s="Entfernen",children:e})=>t`<span class="tagc"
    >${n&&t`<${h} c=${n} />`}${e}${a&&t`<button type="button" aria-label=${s} onClick=${a}>
        <${c} n="x" s=${14} />
      </button>`}</span
  >`,C=({value:n,tone:a="",...s})=>t`<span aria-hidden="true" ...${s} class=${"bar "+a}
    ><i style=${{width:Math.round(Math.min(1,Math.max(0,n))*100)+"%"}}></i
  ></span>`,y=({label:n,value:a,set:s,placeholder:e="Suchen"})=>t`<label class="search"
    ><${c} n="search" /><input
      type="search"
      aria-label=${n}
      placeholder=${e}
      value=${a}
      onChange=${$=>s($.target.value)}
  /></label>`,x=({items:n,value:a,set:s,label:e})=>t`<div class="chips" role="group" aria-label=${e}>
    ${n.map(([$,l])=>t`<button type="button" key=${$} class="fchip" aria-pressed=${[].concat(a).includes($)} onClick=${()=>s($)}>${l}</button>`)}
  </div>`,B=({items:n,value:a,label:s})=>t`<nav class="tabs" aria-label=${s}>
    ${n.map(([e,$,l,i])=>t`<a key=${e} aria-current=${a===e?"page":void 0} href=${l}
          >${$}${i==null?null:t` <span class="soft num">${i}</span>`}</a
        >`)}
  </nav>`;function I({over:n,busy:a,title:s,busyTitle:e,hint:$,action:l,add:i}){const o=d.useRef(null);return t`<div class=${"dropz"+(n?" on":"")} aria-busy=${!!a}><${c} n=${a?"loader":"file-up"} s=${28} /><b>${a?e:s}</b><span>${$}</span><${r} kind="primary" disabled=${a} onClick=${()=>o.current.click()}>${l}</${r}><input ref=${o} type="file" multiple hidden onChange=${p=>{const u=[...p.target.files];p.target.value="",i(u)}} /></div>`}export{C as B,I as D,x as F,v as N,y as S,k as T,m as a,B as b};
