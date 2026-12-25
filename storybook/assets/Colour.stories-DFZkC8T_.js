import{w as h,t as m,h as a}from"./iframe-DeO78LgB.js";import"./preload-helper-PPVm8Dsz.js";const p=[["Flächen","Surfaces",/^(bg|paper|scene-bg|scrim|overlay-)/],["Text","Text",/^text/],["Rahmen und Fokus","Borders and focus",/^(border|focus)/],["Akzent","Accent",/^(accent|on-accent)/],["Status","Status",/^(ok|warn|danger|error|on-danger|inbox|suggest|progress)/],["Objekte im Dokument","Objects in a document",/^object-/],["Labels","Labels",/^(label|chip|tag)/],["Diagramme","Charts",/^chart-/]],$={title:"Foundations/Colour"},t={parameters:{text:{de:["Farbrollen"],en:["Colour roles"]}},render:(b,{globals:c})=>{const l=h({globals:c}),{colors:d}=m.find(e=>e.id===c.theme)??m[0],o=new Set(Object.keys(d)),u=p.map(([e,r,s])=>{const i=[...o].filter(n=>s.test(n));return i.forEach(n=>o.delete(n)),[l(e,r),i]});return a`<div class="sb-stack">
      ${[...u,[l("Weitere","Other"),[...o]]].map(([e,r])=>a`<section key=${e}>
            <h3>${e}</h3>
            <div class="sb-grid">
              ${r.map(s=>a`<div key=${s} class="sb-token">
                    <div class="sb-swatch" style=${{background:`var(--dv-color-${s})`}}></div>
                    <code>--dv-color-${s}</code><span>${d[s]}</span>
                  </div>`)}
            </div>
          </section>`)}
    </div>`}},k=["Roles"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Farbrollen'], en: ['Colour roles'] } },
  render: (_, { globals }) => {
    const t = words({ globals });
    const { colors } = themeCatalog.find((t) => t.id === globals.theme) ?? themeCatalog[0];
    const left = new Set(Object.keys(colors));
    const groups = GROUPS.map(([de, en, match]) => {
      const roles = [...left].filter((role) => match.test(role));
      roles.forEach((role) => left.delete(role));
      return [t(de, en), roles];
    });
    return html\`<div class="sb-stack">
      \${[...groups, [t('Weitere', 'Other'), [...left]]].map(
        ([name, roles]) =>
          html\`<section key=\${name}>
            <h3>\${name}</h3>
            <div class="sb-grid">
              \${roles.map(
                (role) =>
                  html\`<div key=\${role} class="sb-token">
                    <div class="sb-swatch" style=\${{ background: \`var(--dv-color-\${role})\` }}></div>
                    <code>--dv-color-\${role}</code><span>\${colors[role]}</span>
                  </div>\`
              )}
            </div>
          </section>\`
      )}
    </div>\`;
  },
}`,...t.parameters?.docs?.source}}};export{t as Roles,k as __namedExportsOrder,$ as default};
