import{r as d,I as w,h as r,w as C,s as D}from"./iframe-DeO78LgB.js";import{D as b,a as x}from"./kit-C_g07bmp.js";import"./preload-helper-PPVm8Dsz.js";function E({title:e,label:t,placeholder:p,q:c,setQ:i,results:$,close:o,closeLabel:v="Suche schließen",none:k=a=>`Keine Treffer für „${a}“.`,keys:g="↑↓ wählen · Enter öffnen"}){const[a,h]=d.useState(0),f=d.useRef(null),l=$.slice(0,15),y=n=>{o(),n.run()};return r`<${b} bare title=${e} onClose=${o}>
    <div class="pal-q"><${w} n="search" s=${18} /><input type="text" autoFocus aria-label=${t} placeholder=${p} value=${c} onChange=${n=>{i(n.target.value),h(0)}} onKeyDown=${n=>{if(n.key==="ArrowDown"||n.key==="ArrowUp"){n.preventDefault();const s=Math.max(0,Math.min(l.length-1,a+(n.key==="ArrowDown"?1:-1)));h(s),f.current.children[s]?.scrollIntoView({block:"nearest"})}else n.key==="Enter"&&l[a]&&(n.preventDefault(),y(l[a]))}} /><button type="button" class="esc" aria-label=${v} onClick=${o}><kbd>Esc</kbd></button></div>
    <div class="pal-r" ref=${f}>${l.map((n,s)=>r`<button
          type="button"
          key=${s}
          class=${s===a?"on":""}
          onMouseMove=${()=>a!==s&&h(s)}
          onClick=${()=>y(n)}
        >
          <${w} n=${n.icon} /><span><span>${n.t}</span><small>${n.why}</small></span>
        </button>`)}</div>
    ${l.length?null:r`<p class="soft pal-0">${k(c)}</p>`}
    <div class="pal-f">${g}</div></${b}>`}D();const{expect:S,fn:_,screen:B,waitFor:A}=__STORYBOOK_MODULE_TEST__,T={title:"Overlays/Commands"},m=_();function K({t:e}){const[t,p]=d.useState(""),[c,i]=d.useState(!0),$=[{t:e("Importieren","Import"),icon:"upload",why:e("Befehl","Command"),run:m},{t:e("Kalender","Calendar"),icon:"calendar-days",why:e("Befehl","Command"),run:m},{t:e("Stromrechnung","Electricity bill"),icon:"file-text",why:e("Dokument","Document"),run:m}];return r`<${x} icon="search" onClick=${()=>i(!0)}>${e("Suchen","Search")}</${x}>${c&&r`<${E}
      title=${e("Suche und Befehle","Search and commands")}
      label=${e("Suchbegriff","Search term")}
      placeholder=${e("Dokumente, Befehle","Documents, commands")}
      closeLabel=${e("Suche schließen","Close search")}
      none=${o=>e("Keine Treffer für: ","No results for: ")+o}
      keys=${e("↑↓ wählen · Enter öffnen","↑↓ choose · Enter opens")}
      q=${t}
      setQ=${p}
      results=${$.filter(o=>o.t.toLowerCase().includes(t.toLowerCase()))}
      close=${()=>i(!1)}
    />`}`}const u={parameters:{text:{de:["Suchen und öffnen"],en:["Searching and opening"]},docs:{story:{inline:!1,height:"340px"}}},render:(e,t)=>r`<${K} key=${t.globals.locale} t=${C(t)} />`,play:async({userEvent:e})=>{const t=await B.findByRole("textbox");await A(()=>S(t).toHaveFocus()),await e.keyboard("{ArrowDown}"),await S(document.querySelectorAll(".pal-r button")[1]).toHaveClass("on")}},q=["Keyboard"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: {
    text: { de: ['Suchen und öffnen'], en: ['Searching and opening'] },
    docs: { story: { inline: false, height: '340px' } },
  },
  render: (_, context) => html\`<\${Demo} key=\${context.globals.locale} t=\${words(context)} />\`,
  play: async ({ userEvent }) => {
    const box = await screen.findByRole('textbox');
    await waitFor(() => expect(box).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}');
    await expect(document.querySelectorAll('.pal-r button')[1]).toHaveClass('on');
  },
}`,...u.parameters?.docs?.source}}};export{u as Keyboard,q as __namedExportsOrder,T as default};
