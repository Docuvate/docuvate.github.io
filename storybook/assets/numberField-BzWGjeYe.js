import{r as u,h as c}from"./iframe-BmgSlNhD.js";import{d as I}from"./values-CUNeqR-E.js";import{I as M,a as k}from"./kit-CS6O5eWh.js";function P({value:r,set:m,min:t=0,max:s=999,unit:f,unlimited:b,label:a,error:B,disabled:w,...C}){const i=r===1/0,[p,y]=u.useState(Number.isFinite(r)?String(r):""),[D,S]=u.useState(!1),A=u.useRef(null),e=I(p,t,s);u.useEffect(()=>{r!==1/0&&r!==e&&y(r==null?"":String(r))},[r]);const d=n=>{y(n),S(!1),m?.(I(n,t,s))},g=n=>{const $=e??(n>0?t-1:t+1);d(String(Math.min(s,Math.max(t,$+n))))},N=()=>{if(!i)return m?.(1/0);d(e===null?String(t):p),matchMedia("(pointer: coarse)").matches||requestAnimationFrame(()=>A.current?.select())},l=w||i,h=B||(D&&!i&&e===null?`Bitte eine ganze Zahl von ${t} bis ${s}.`:null),o=Array.isArray(f)?f[e===1?0:1]:f;return c`<span class="number">
    <span class="number-f" data-off=${l?"":void 0}>
      <input
        autocomplete="off"
        inputmode="numeric"
        ...${C}
        ref=${A}
        class="input"
        role="spinbutton"
        aria-label=${a}
        aria-valuemin=${t}
        aria-valuemax=${s}
        aria-valuenow=${e??void 0}
        aria-valuetext=${o&&e!==null?`${e} ${o}`:void 0}
        aria-invalid=${!!h}
        style=${{width:String(s).length+1+"ch"}}
        disabled=${l}
        value=${p}
        onChange=${n=>d(n.target.value)}
        onBlur=${()=>S(!0)}
        onKeyDown=${n=>{const $={ArrowUp:1,ArrowDown:-1,PageUp:10,PageDown:-10}[n.key];$&&(n.preventDefault(),g($))}}
      />${o?c`<span aria-hidden="true">${o}</span>`:null}
      <${M}
        n="minus"
        s=${16}
        label=${`Weniger${a?": "+a:""}`}
        title="Weniger"
        disabled=${l||e!==null&&e<=t}
        onClick=${()=>g(-1)}
      />
      <${M}
        n="plus"
        s=${16}
        label=${`Mehr${a?": "+a:""}`}
        title="Mehr"
        disabled=${l||e!==null&&e>=s}
        onClick=${()=>g(1)}
      />
    </span>
    ${b?c`<${k} icon="infinity" aria-pressed=${i} disabled=${w} onClick=${N}>${b}</${k}>`:null}
    ${h?c`<small class="err" role="alert">${h}</small>`:null}
  </span>`}export{P as N};
