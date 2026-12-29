import{w as c,h as r,r as i,s as g}from"./iframe-BMgS6tSC.js";import{L as x,N as y,S as w,F as $}from"./parts-BDuQmUhw.js";import"./preload-helper-PPVm8Dsz.js";import"./kit-D0dyll7N.js";g();const{expect:u}=__STORYBOOK_MODULE_TEST__,f={title:"Forms/Search"},v=e=>[["tax",e("Stromrechnung","Electricity bill")],["tax",e("Steuerbescheid","Tax assessment")],["home",e("Mietvertrag","Tenancy agreement")]];function S({t:e}){const[t,s]=i.useState(""),[a,l]=i.useState("all"),d=v(e).filter(([n,o])=>(a==="all"||n===a)&&o.toLowerCase().includes(t.toLowerCase()));return r`<div>
    <div class="bar-t">
      <${w}
        label=${e("Dokumente durchsuchen","Search documents")}
        placeholder=${e("Suchen","Search")}
        value=${t}
        set=${s}
      />
      <${$}
        label=${e("Bereich","Area")}
        value=${a}
        set=${l}
        items=${[["all",e("Alle","All")],["tax",e("Steuer","Tax")],["home",e("Wohnen","Home")]]}
      />
    </div>
    <ul>
      ${d.map(([,n])=>r`<li key=${n}>${n}</li>`)}
    </ul>
  </div>`}function b({t:e}){const[t,s]=i.useState(["tax"]);return r`<${$}
    label=${e("Labels","Labels")}
    value=${t}
    set=${a=>s(t.includes(a)?t.filter(l=>l!==a):[...t,a])}
    items=${[["tax",e("Steuer","Tax")],["home",e("Wohnen","Home")],["car",e("Auto","Car")]]}
  />`}function L({t:e}){const[t,s]=i.useState(""),[a,l]=i.useState("cards"),d=v(e).filter(([,o])=>o.toLowerCase().includes(t.toLowerCase())),n=r`<${x}
    label=${e("Dokumente durchsuchen","Search documents")}
    placeholder=${e("Suchen","Search")}
    q=${t}
    setQ=${s}
    view=${a}
    setView=${l}
    viewLabel=${e("Ansicht","View")}
    views=${[["cards",e("Karten","Cards")],["list",e("Liste","List")]]}
  />`;return d.length?r`<div>
    ${n}
    <div class=${a==="cards"?"tgrid":"rows box0"}>
      ${d.map(([,o])=>r`<div key=${o} class=${a==="cards"?"box schc":"row"}><b>${o}</b></div>`)}
    </div>
  </div>`:r`<div>
      ${n}<${y}
        title=${e("Keine Treffer","Nothing found")}
        text=${e("Kein Dokument passt zur Suche.","No document fits the search.")}
        reset=${()=>s("")}
        resetLabel=${e("Suche zurücksetzen","Clear the search")}
      />
    </div>`}const h={parameters:{text:{de:["Liste durchsuchen"],en:["Searching a list"]}},render:(e,t)=>r`<${S} t=${c(t)} />`,play:async({canvas:e,userEvent:t,globals:s})=>{const a=c({globals:s});await t.click(e.getByRole("button",{name:a("Steuer","Tax")})),await u(e.getAllByRole("listitem")).toHaveLength(2),await t.type(e.getByRole("searchbox"),a("strom","elec")),await u(e.getAllByRole("listitem")).toHaveLength(1)}},m={parameters:{text:{de:["Mehrere zugleich"],en:["Several at once"]}},render:(e,t)=>r`<${b} t=${c(t)} />`,play:async({canvas:e,userEvent:t,globals:s})=>{const a=c({globals:s});await t.click(e.getByRole("button",{name:a("Auto","Car")})),await u(e.getAllByRole("button",{pressed:!0})).toHaveLength(2)}},p={parameters:{text:{de:["Karten oder Liste"],en:["Cards or list"]}},render:(e,t)=>r`<${L} t=${c(t)} />`,play:async({canvas:e,userEvent:t,globals:s})=>{const a=c({globals:s});await t.click(e.getByRole("button",{name:a("Liste","List")})),await u(e.getByRole("button",{pressed:!0})).toHaveTextContent(a("Liste","List")),await t.type(e.getByRole("searchbox"),"xyz"),await t.click(e.getByRole("button",{name:a("Suche zurücksetzen","Clear the search")})),await u(e.getByRole("searchbox")).toHaveValue("")}},A=["SearchAndFilter","Several","CardsOrList"];h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Liste durchsuchen'], en: ['Searching a list'] } },
  render: (_, context) => html\`<\${SearchDemo} t=\${words(context)} />\`,
  play: async ({ canvas, userEvent, globals }) => {
    const t = words({ globals });
    await userEvent.click(canvas.getByRole('button', { name: t('Steuer', 'Tax') }));
    await expect(canvas.getAllByRole('listitem')).toHaveLength(2);
    await userEvent.type(canvas.getByRole('searchbox'), t('strom', 'elec'));
    await expect(canvas.getAllByRole('listitem')).toHaveLength(1);
  },
}`,...h.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Mehrere zugleich'], en: ['Several at once'] } },
  render: (_, context) => html\`<\${SeveralDemo} t=\${words(context)} />\`,
  play: async ({ canvas, userEvent, globals }) => {
    const t = words({ globals });
    await userEvent.click(canvas.getByRole('button', { name: t('Auto', 'Car') }));
    await expect(canvas.getAllByRole('button', { pressed: true })).toHaveLength(2);
  },
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Karten oder Liste'], en: ['Cards or list'] } },
  render: (_, context) => html\`<\${ListBarDemo} t=\${words(context)} />\`,
  play: async ({ canvas, userEvent, globals }) => {
    const t = words({ globals });
    await userEvent.click(canvas.getByRole('button', { name: t('Liste', 'List') }));
    await expect(canvas.getByRole('button', { pressed: true })).toHaveTextContent(
      t('Liste', 'List')
    );
    await userEvent.type(canvas.getByRole('searchbox'), 'xyz');
    await userEvent.click(
      canvas.getByRole('button', { name: t('Suche zurücksetzen', 'Clear the search') })
    );
    await expect(canvas.getByRole('searchbox')).toHaveValue('');
  },
}`,...p.parameters?.docs?.source}}};export{p as CardsOrList,h as SearchAndFilter,m as Several,A as __namedExportsOrder,f as default};
