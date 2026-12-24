import{w as d,h as s,a as i}from"./iframe-BViBiFJ3.js";import"./preload-helper-PPVm8Dsz.js";const p={title:"Foundations/Typography"},o=[...new Set(i.filter(t=>t.group==="type").map(t=>t.id.split(".")[1]))],r={parameters:{text:{de:["Schriftrollen"],en:["Type roles"]}},render:(t,a)=>s`<div class="sb-stack">
      ${o.map(e=>s`<div key=${e} class="sb-token">
            <div
              style=${{fontSize:`var(--dv-type-${e}-size)`,lineHeight:`var(--dv-type-${e}-line-height)`,fontWeight:`var(--dv-type-${e}-weight)`,letterSpacing:`var(--dv-type-${e}-tracking)`}}
            >
              ${d(a)("Rechnung Stadtwerke, 128,40 €","City utilities invoice, €128.40")}
            </div>
            <code>--dv-type-${e}-*</code>
          </div>`)}
    </div>`},n={parameters:{text:{de:["Größen"],en:["Sizes"]}},render:(t,a)=>s`<table class="sb-table">
      <tbody>
        ${i.filter(e=>e.id.startsWith("font.size.")).map(e=>s`<tr key=${e.id}>
                <td><code>${e.cssVar}</code></td>
                <td>${e.resolved}</td>
                <td style=${{fontSize:`var(${e.cssVar})`}}>
                  ${d(a)("Mietvertrag","Tenancy agreement")}
                </td>
              </tr>`)}
      </tbody>
    </table>`},v=["Roles","Sizes"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Schriftrollen'], en: ['Type roles'] } },
  render: (_, context) =>
    html\`<div class="sb-stack">
      \${ROLES.map(
        (role) =>
          html\`<div key=\${role} class="sb-token">
            <div
              style=\${{
                fontSize: \`var(--dv-type-\${role}-size)\`,
                lineHeight: \`var(--dv-type-\${role}-line-height)\`,
                fontWeight: \`var(--dv-type-\${role}-weight)\`,
                letterSpacing: \`var(--dv-type-\${role}-tracking)\`,
              }}
            >
              \${words(context)('Rechnung Stadtwerke, 128,40 €', 'City utilities invoice, €128.40')}
            </div>
            <code>--dv-type-\${role}-*</code>
          </div>\`
      )}
    </div>\`,
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Größen'], en: ['Sizes'] } },
  render: (_, context) =>
    html\`<table class="sb-table">
      <tbody>
        \${tokenCatalog
          .filter((t) => t.id.startsWith('font.size.'))
          .map(
            (t) =>
              html\`<tr key=\${t.id}>
                <td><code>\${t.cssVar}</code></td>
                <td>\${t.resolved}</td>
                <td style=\${{ fontSize: \`var(\${t.cssVar})\` }}>
                  \${words(context)('Mietvertrag', 'Tenancy agreement')}
                </td>
              </tr>\`
          )}
      </tbody>
    </table>\`,
}`,...n.parameters?.docs?.source}}};export{r as Roles,n as Sizes,v as __namedExportsOrder,p as default};
