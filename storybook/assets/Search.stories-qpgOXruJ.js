import{w as c,h as s,r as u,s as S}from"./iframe-DVGp_5gy.js";import{S as g,F as h}from"./parts-Cs9LXEPq.js";import"./preload-helper-PPVm8Dsz.js";import"./kit-DxynWS7o.js";S();const{expect:m}=__STORYBOOK_MODULE_TEST__,B={title:"Forms/Search"},v=e=>[["tax",e("Stromrechnung","Electricity bill")],["tax",e("Steuerbescheid","Tax assessment")],["home",e("Mietvertrag","Tenancy agreement")]];function x({t:e}){const[t,r]=u.useState(""),[a,i]=u.useState("all"),d=v(e).filter(([n,p])=>(a==="all"||n===a)&&p.toLowerCase().includes(t.toLowerCase()));return s`<div>
    <div class="bar-t">
      <${g}
        label=${e("Dokumente durchsuchen","Search documents")}
        placeholder=${e("Suchen","Search")}
        value=${t}
        set=${r}
      />
      <${h}
        label=${e("Bereich","Area")}
        value=${a}
        set=${i}
        items=${[["all",e("Alle","All")],["tax",e("Steuer","Tax")],["home",e("Wohnen","Home")]]}
      />
    </div>
    <ul>
      ${d.map(([,n])=>s`<li key=${n}>${n}</li>`)}
    </ul>
  </div>`}function $({t:e}){const[t,r]=u.useState(["tax"]);return s`<${h}
    label=${e("Labels","Labels")}
    value=${t}
    set=${a=>r(t.includes(a)?t.filter(i=>i!==a):[...t,a])}
    items=${[["tax",e("Steuer","Tax")],["home",e("Wohnen","Home")],["car",e("Auto","Car")]]}
  />`}const o={parameters:{text:{de:["Liste durchsuchen"],en:["Searching a list"]}},render:(e,t)=>s`<${x} t=${c(t)} />`,play:async({canvas:e,userEvent:t,globals:r})=>{const a=c({globals:r});await t.click(e.getByRole("button",{name:a("Steuer","Tax")})),await m(e.getAllByRole("listitem")).toHaveLength(2),await t.type(e.getByRole("searchbox"),a("strom","elec")),await m(e.getAllByRole("listitem")).toHaveLength(1)}},l={parameters:{text:{de:["Mehrere zugleich"],en:["Several at once"]}},render:(e,t)=>s`<${$} t=${c(t)} />`,play:async({canvas:e,userEvent:t,globals:r})=>{const a=c({globals:r});await t.click(e.getByRole("button",{name:a("Auto","Car")})),await m(e.getAllByRole("button",{pressed:!0})).toHaveLength(2)}},L=["SearchAndFilter","Several"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Liste durchsuchen'], en: ['Searching a list'] } },
  render: (_, context) => html\`<\${SearchDemo} t=\${words(context)} />\`,
  play: async ({ canvas, userEvent, globals }) => {
    const t = words({ globals });
    await userEvent.click(canvas.getByRole('button', { name: t('Steuer', 'Tax') }));
    await expect(canvas.getAllByRole('listitem')).toHaveLength(2);
    await userEvent.type(canvas.getByRole('searchbox'), t('strom', 'elec'));
    await expect(canvas.getAllByRole('listitem')).toHaveLength(1);
  },
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Mehrere zugleich'], en: ['Several at once'] } },
  render: (_, context) => html\`<\${SeveralDemo} t=\${words(context)} />\`,
  play: async ({ canvas, userEvent, globals }) => {
    const t = words({ globals });
    await userEvent.click(canvas.getByRole('button', { name: t('Auto', 'Car') }));
    await expect(canvas.getAllByRole('button', { pressed: true })).toHaveLength(2);
  },
}`,...l.parameters?.docs?.source}}};export{o as SearchAndFilter,l as Several,L as __namedExportsOrder,B as default};
