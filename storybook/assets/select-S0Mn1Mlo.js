import{r as s,G as U,p as q,h as f,q as z}from"./iframe-DeO78LgB.js";import{P as G}from"./popover-C7rosNZv.js";const I=(a,o="")=>a.filter(Boolean).flatMap(t=>Array.isArray(t)?[{raw:t[0],value:String(t[0]??""),name:String(t[1]),group:o}]:I(t.options,t.group));function B(a,o,t){const $=[...o].every(d=>d===o[0]),C=($?o[0]:o).toLowerCase(),E=$?t+1:Math.max(0,t);for(let d=0;d<a.length;d++){const h=(E+d)%a.length;if(a[h].name.trim().toLowerCase().startsWith(C))return h}return Math.max(0,t)}function F(a){const o=[];for(const t of a)o.at(-1)?.group===t.group?o.at(-1).rows.push(t):o.push({group:t.group,rows:[t]});return o}const j={de:{list:"Auswahl",find:"Liste durchsuchen",search:"Suchen",none:"Nichts gefunden.",empty:"Nichts mehr zur Auswahl."},en:{list:"Choices",find:"Search the list",search:"Search",none:"Nothing found.",empty:"Nothing left to choose."}},H=12,Q=700;function X({value:a,set:o,options:t,placeholder:$="",disabled:C,class:E="",locale:d="de",...h}){const m=j[d],[l,P]=s.useState(!1),[r,g]=s.useState(0),[y,x]=s.useState(""),D=s.useRef(null),A=s.useRef(null),w=s.useRef({text:"",at:0}),v=s.useId(),u=I(t),p=u.find(e=>e.value===String(a??"")),T=u.reduce((e,n)=>n.name.length>e.length?n.name:e,$),L=u.length>H,i=y.trim()?u.filter(e=>e.name.toLowerCase().includes(y.trim().toLowerCase())):u,b=l&&i[r]?`${v}-${r}`:void 0;s.useEffect(()=>{l&&L&&!matchMedia("(pointer: coarse)").matches&&A.current.focus({preventScroll:!0})},[l]),s.useEffect(()=>{b&&document.getElementById(b).scrollIntoView({block:"nearest"})},[b,y]);const M=(e=u.indexOf(p))=>{x(""),g(Math.max(0,e)),P(!0)},k=e=>{P(!1),e&&D.current.focus()},K=e=>{k(!0),e&&e!==p&&o(e.raw)},N=(e,n)=>{const c=Date.now(),S=w.current.text&&c-w.current.at<Q;if(!(e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||e.key===" "&&!S))return w.current={text:(S?w.current.text:"")+e.key,at:c},B(u,w.current.text,n)},O=e=>{if(e.nativeEvent.isComposing)return;const n=e.target===A.current;if(l)if(e.key==="Tab"){k(!0);return}else{const c={ArrowDown:r+1,ArrowUp:r-1,PageDown:r+8,PageUp:r-8,...n?{}:{Home:0,End:i.length}}[e.key],S=c===void 0&&!n?N(e,r):void 0;if(c!==void 0)g(Math.max(0,Math.min(c,i.length-1)));else if(S!==void 0)g(S);else if(e.key==="Escape")k(!0);else if(e.key==="Enter"||e.key===" "&&!n)i[r]&&K(i[r]);else{e.stopPropagation();return}}else{const c=N(e,u.indexOf(p));if(c!==void 0)M(c);else if(["ArrowDown","ArrowUp","Enter"," "].includes(e.key))M();else return}e.preventDefault(),e.stopPropagation()},R=e=>{const n=i.indexOf(e);return f`<div
      key=${e.value}
      id=${`${v}-${n}`}
      role="option"
      aria-selected=${e===p}
      class=${n===r?"at":""}
      onPointerMove=${()=>n!==r&&g(n)}
      onClick=${()=>K(e)}
    >
      <span>${e.name}</span>${e===p?f`<${U} nodes=${z} />`:null}
    </div>`};return f`<${s.Fragment}><button
      type="button"
      ...${h}
      ref=${D}
      class=${`input select ${E}`}
      role="combobox"
      aria-haspopup="listbox"
      aria-expanded=${l}
      aria-controls=${l?v:void 0}
      aria-activedescendant=${b}
      disabled=${C}
      onClick=${()=>l?k():M()}
      onKeyDown=${O}
    >
      <span class=${p?"":"none"}>${(p?.name??$).trim()}</span
      ><span class="size" aria-hidden="true">${T}</span
      ><${U} nodes=${q} />
    </button>
    ${l?f`<${G}
            anchor=${D}
            close=${()=>k()}
            scrolls
            class="select-pop"
            onKeyDown=${O}
            onMouseDown=${e=>e.target!==A.current&&e.preventDefault()}
          >
            ${L?f`<input
                    ref=${A}
                    type="search"
                    role="combobox"
                    aria-label=${m.find}
                    aria-expanded="true"
                    aria-controls=${v}
                    aria-activedescendant=${b}
                    autocomplete="off"
                    placeholder=${m.search}
                    value=${y}
                    onChange=${e=>{x(e.target.value),g(0)}}
                  />`:null}
            ${i.length?null:f`<p class="pop-p" role="status">${y?m.none:m.empty}</p>`}
            <div id=${v} role="listbox" aria-label=${h["aria-label"]??m.list} hidden=${!i.length}>
              ${F(i).map(({group:e,rows:n})=>e?f`<div key=${e} role="group" aria-label=${e}>
                      <b aria-hidden="true">${e}</b>${n.map(R)}
                    </div>`:n.map(R))}
            </div>
          </${G}>`:null}</${s.Fragment}>`}export{X as S};
