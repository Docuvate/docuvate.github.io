import{h as s,a as b}from"./iframe-BViBiFJ3.js";import"./preload-helper-PPVm8Dsz.js";const x={title:"Foundations/Space, shape and motion"},m=e=>b.filter(a=>a.id.startsWith(e+".")),p=(e,a)=>()=>s`<table class="sb-table">
    <tbody>
      ${m(e).map(r=>s`<tr key=${r.id}>
            <td><code>${r.cssVar}</code></td>
            <td>${r.resolved}</td>
            <td>${a?.(r)}</td>
          </tr>`)}
    </tbody>
  </table>`,l=(e,a)=>()=>s`<div class="sb-grid">
    ${m(e).map(r=>s`<div key=${r.id} class="sb-token">
          <div class="sb-box" style=${a(`var(${r.cssVar})`)}></div>
          <code>${r.cssVar}</code><span>${r.aliasOf?`= ${r.aliasOf}`:r.resolved}</span>
        </div>`)}
  </div>`,t={parameters:{text:{de:["Abstände"],en:["Spacing"]}},render:p("space",e=>s`<div class="sb-bar" style=${{width:`var(${e.cssVar})`}}></div>`)},o={parameters:{text:{de:["Größe der Bedienelemente"],en:["Control sizes"]}},render:p("control")},n={parameters:{text:{de:["Radien"],en:["Radii"]}},render:l("radius",e=>({borderRadius:e}))},d={parameters:{text:{de:["Schatten"],en:["Elevation"]}},render:l("elevation",e=>({boxShadow:e}))},i={parameters:{text:{de:["Ebenen"],en:["Layers"]}},render:p("z")},c={parameters:{text:{de:["Bewegung"],en:["Motion"]}},render:p("motion")},S=["Spacing","ControlSizes","Radii","Elevation","Layers","Motion"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Abstände'], en: ['Spacing'] } },
  render: table(
    'space',
    (t) => html\`<div class="sb-bar" style=\${{ width: \`var(\${t.cssVar})\` }}></div>\`
  ),
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Größe der Bedienelemente'], en: ['Control sizes'] } },
  render: table('control'),
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Radien'], en: ['Radii'] } },
  render: boxes('radius', (v) => ({ borderRadius: v })),
}`,...n.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Schatten'], en: ['Elevation'] } },
  render: boxes('elevation', (v) => ({ boxShadow: v })),
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Ebenen'], en: ['Layers'] } },
  render: table('z'),
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Bewegung'], en: ['Motion'] } },
  render: table('motion'),
}`,...c.parameters?.docs?.source}}};export{o as ControlSizes,d as Elevation,i as Layers,c as Motion,n as Radii,t as Spacing,S as __namedExportsOrder,x as default};
