import{B as r}from"./kit-D9WrxAJK.js";import{w as c,h as a}from"./iframe-BSaVrB4O.js";import"./preload-helper-PPVm8Dsz.js";const $={title:"Information/Table"},n={parameters:{text:{de:["Dokumente"],en:["Documents"]}},render:(i,o)=>{const t=c(o);return a`<div
      class="table box0"
      tabindex="0"
      role="region"
      aria-label=${t("Dokumente","Documents")}
    >
      <table>
        <thead>
          <tr>
            <th>${t("Dokument","Document")}</th>
            <th>${t("Stand","State")}</th>
            <th class="r">${t("Betrag","Amount")}</th>
          </tr>
        </thead>
        <tbody>
          ${[[t("Stromrechnung","Electricity bill"),t("Bestätigt","Confirmed"),"ok",t("84,20 €","€84.20")],[t("Wasserrechnung","Water bill"),t("Unsicher","Uncertain"),"warn",t("31,75 €","€31.75")],[t("Handyvertrag","Phone contract"),t("Bestätigt","Confirmed"),"ok",t("19,99 €","€19.99")]].map(([e,s,d,m])=>a`<tr key=${e}><td>${e}</td><td><${r} tone=${d}>${s}</${r}></td><td class="r num">${m}</td></tr>`)}
        </tbody>
      </table>
    </div>`}},b=["Rows"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Dokumente'], en: ['Documents'] } },
  render: (_, context) => {
    const t = words(context);
    return html\`<div
      class="table box0"
      tabindex="0"
      role="region"
      aria-label=\${t('Dokumente', 'Documents')}
    >
      <table>
        <thead>
          <tr>
            <th>\${t('Dokument', 'Document')}</th>
            <th>\${t('Stand', 'State')}</th>
            <th class="r">\${t('Betrag', 'Amount')}</th>
          </tr>
        </thead>
        <tbody>
          \${[
            [
              t('Stromrechnung', 'Electricity bill'),
              t('Bestätigt', 'Confirmed'),
              'ok',
              t('84,20 €', '€84.20'),
            ],
            [
              t('Wasserrechnung', 'Water bill'),
              t('Unsicher', 'Uncertain'),
              'warn',
              t('31,75 €', '€31.75'),
            ],
            [
              t('Handyvertrag', 'Phone contract'),
              t('Bestätigt', 'Confirmed'),
              'ok',
              t('19,99 €', '€19.99'),
            ],
          ].map(
            ([name, state, tone, sum]) =>
              html\`<tr key=\${name}><td>\${name}</td><td><\${Badge} tone=\${tone}>\${state}</\${Badge}></td><td class="r num">\${sum}</td></tr>\`
          )}
        </tbody>
      </table>
    </div>\`;
  },
}`,...n.parameters?.docs?.source}}};export{n as Rows,b as __namedExportsOrder,$ as default};
