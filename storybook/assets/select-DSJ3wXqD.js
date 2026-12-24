import{r as s,I as O,h as f}from"./iframe-DVGp_5gy.js";import{P as R}from"./popover-b5n5sLsp.js";const U=(i,r="")=>i.filter(Boolean).flatMap(t=>Array.isArray(t)?[{raw:t[0],value:String(t[0]??""),name:String(t[1]),group:r}]:U(t.options,t.group));function z(i,r,t){const $=[...r].every(u=>u===r[0]),A=($?r[0]:r).toLowerCase(),S=$?t+1:Math.max(0,t);for(let u=0;u<i.length;u++){const o=(S+u)%i.length;if(i[o].name.trim().toLowerCase().startsWith(A))return o}return Math.max(0,t)}function B(i){const r=[];for(const t of i)r.at(-1)?.group===t.group?r.at(-1).rows.push(t):r.push({group:t.group,rows:[t]});return r}const F=12,j=700;function H({value:i,set:r,options:t,placeholder:$="",disabled:A,class:S="",...u}){const[o,M]=s.useState(!1),[a,h]=s.useState(0),[m,C]=s.useState(""),E=s.useRef(null),k=s.useRef(null),g=s.useRef({text:"",at:0}),y=s.useId(),d=U(t),p=d.find(e=>e.value===String(i??"")),N=d.reduce((e,n)=>n.name.length>e.length?n.name:e,$),P=d.length>F,c=m.trim()?d.filter(e=>e.name.toLowerCase().includes(m.trim().toLowerCase())):d,v=o&&c[a]?`${y}-${a}`:void 0;s.useEffect(()=>{o&&P&&!matchMedia("(pointer: coarse)").matches&&k.current.focus({preventScroll:!0})},[o]),s.useEffect(()=>{v&&document.getElementById(v).scrollIntoView({block:"nearest"})},[v,m]);const D=(e=d.indexOf(p))=>{C(""),h(Math.max(0,e)),M(!0)},w=e=>{M(!1),e&&E.current.focus()},x=e=>{w(!0),e&&e!==p&&r(e.raw)},L=(e,n)=>{const l=Date.now(),b=g.current.text&&l-g.current.at<j;if(!(e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||e.key===" "&&!b))return g.current={text:(b?g.current.text:"")+e.key,at:l},z(d,g.current.text,n)},I=e=>{if(e.nativeEvent.isComposing)return;const n=e.target===k.current;if(o)if(e.key==="Tab"){w(!0);return}else{const l={ArrowDown:a+1,ArrowUp:a-1,PageDown:a+8,PageUp:a-8,...n?{}:{Home:0,End:c.length}}[e.key],b=l===void 0&&!n?L(e,a):void 0;if(l!==void 0)h(Math.max(0,Math.min(l,c.length-1)));else if(b!==void 0)h(b);else if(e.key==="Escape")w(!0);else if(e.key==="Enter"||e.key===" "&&!n)c[a]&&x(c[a]);else{e.stopPropagation();return}}else{const l=L(e,d.indexOf(p));if(l!==void 0)D(l);else if(["ArrowDown","ArrowUp","Enter"," "].includes(e.key))D();else return}e.preventDefault(),e.stopPropagation()},K=e=>{const n=c.indexOf(e);return f`<div
      key=${e.value}
      id=${`${y}-${n}`}
      role="option"
      aria-selected=${e===p}
      class=${n===a?"at":""}
      onPointerMove=${()=>n!==a&&h(n)}
      onClick=${()=>x(e)}
    >
      <span>${e.name}</span>${e===p?f`<${O} n="check" />`:null}
    </div>`};return f`<${s.Fragment}><button
      type="button"
      ...${u}
      ref=${E}
      class=${`input select ${S}`}
      role="combobox"
      aria-haspopup="listbox"
      aria-expanded=${o}
      aria-controls=${o?y:void 0}
      aria-activedescendant=${v}
      disabled=${A}
      onClick=${()=>o?w():D()}
      onKeyDown=${I}
    >
      <span class=${p?"":"none"}>${(p?.name??$).trim()}</span
      ><span class="size" aria-hidden="true">${N}</span
      ><${O} n="chevron-down" />
    </button>
    ${o?f`<${R}
            anchor=${E}
            close=${()=>w()}
            scrolls
            class="select-pop"
            onKeyDown=${I}
            onMouseDown=${e=>e.target!==k.current&&e.preventDefault()}
          >
            ${P?f`<input
                    ref=${k}
                    type="search"
                    role="combobox"
                    aria-label="Liste durchsuchen"
                    aria-expanded="true"
                    aria-controls=${y}
                    aria-activedescendant=${v}
                    autocomplete="off"
                    placeholder="Suchen"
                    value=${m}
                    onChange=${e=>{C(e.target.value),h(0)}}
                  />`:null}
            ${c.length?null:f`<p class="pop-p" role="status">${m?"Nichts gefunden.":"Nichts mehr zur Auswahl."}</p>`}
            <div id=${y} role="listbox" aria-label=${u["aria-label"]??"Auswahl"} hidden=${!c.length}>
              ${B(c).map(({group:e,rows:n})=>e?f`<div key=${e} role="group" aria-label=${e}>
                      <b aria-hidden="true">${e}</b>${n.map(K)}
                    </div>`:n.map(K))}
            </div>
          </${R}>`:null}</${s.Fragment}>`}export{H as S};
