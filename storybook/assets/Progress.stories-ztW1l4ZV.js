import{B as a}from"./parts-CBlYbWWV.js";import{h as s,w as m}from"./iframe-DeO78LgB.js";import"./kit-C_g07bmp.js";import"./preload-helper-PPVm8Dsz.js";const c={title:"Information/Progress"},n={parameters:{text:{de:["Etwas läuft"],en:["Something is running"]}},render:(t,e)=>{const o=m(e);return s`<div>
      <p>${o("120 von 300 Dokumenten übernommen","120 of 300 documents imported")}</p>
      <${a} value=${120/300} />
    </div>`}},r={parameters:{text:{de:["Anteil mit Wertung"],en:["A share with a rating"]}},render:()=>s`<div class="sb-stack">
      ${[[.96,"ok"],[.78,"warn"],[.41,"err"]].map(([t,e])=>s`<span key=${e} class="num sb-row"
            ><${a} value=${t} tone=${e} />${Math.round(t*100)} %</span
          >`)}
    </div>`},l=["Running","Quality"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Etwas läuft'], en: ['Something is running'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<div>
      <p>\${t('120 von 300 Dokumenten übernommen', '120 of 300 documents imported')}</p>
      <\${Bar} value=\${120 / 300} />
    </div>\`;
  },
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Anteil mit Wertung'], en: ['A share with a rating'] } },
  render: () =>
    html\`<div class="sb-stack">
      \${[
        [0.96, 'ok'],
        [0.78, 'warn'],
        [0.41, 'err'],
      ].map(
        ([v, tone]) =>
          html\`<span key=\${tone} class="num sb-row"
            ><\${Bar} value=\${v} tone=\${tone} />\${Math.round(v * 100)} %</span
          >\`
      )}
    </div>\`,
}`,...r.parameters?.docs?.source}}};export{r as Quality,n as Running,l as __namedExportsOrder,c as default};
