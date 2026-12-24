import{h as s,r as S,H as _,s as j}from"./iframe-DeCQFyBI.js";import{D as O}from"./dateField-DIEdXajg.js";import{u as k,I as K,a as c,B as I,b as M,C as A}from"./kit-BKZSAuGv.js";import{S as g}from"./select-Ce8ZE59p.js";import{V as Z,c as G,f as H}from"./ui-COBX2DdU.js";import{f as Y,r as q,p as U}from"./values-BrQartSZ.js";import{L as J,a as L,s as Q,b as X}from"./workspace-CJc5a21i.js";import{a as P}from"./parts-C91Besvj.js";import"./preload-helper-PPVm8Dsz.js";import"./popover-CAyRkIsl.js";import"./fieldTypes-t6nOmOG2.js";const ee=.85,te=e=>e.st==="missing"&&!e.notPresent||e.st==="extracted"&&(e.bad||e.conf<ee),ae=(e,t)=>(e.name??e.title).localeCompare(t.name??t.title,"de",{numeric:!0});function V(e,t=null,a=0){return e.folders.filter(n=>(n.parentId??null)===t).sort(ae).flatMap(n=>[{...n,depth:a},...V(e,n.id,a+1)])}function ne(e,t){const a=[];for(let n=e.folders.find(i=>i.id===t);n;n=e.folders.find(i=>i.id===n.parentId))a.unshift(n.name);return a.join(" › ")}const b=e=>`${Math.round(e*100)} %`;function se({doc:e,cls:t="",prefix:a=""}){const{A:n}=k(),i=L.find(r=>r.id===e.schema);return s`<${g}
    class=${t}
    aria-label="Schema"
    value=${i?.id}
    placeholder="Schema zuordnen …"
    set=${r=>n.setSchema(e.id,r)}
    options=${L.filter(r=>r.active||r.id===i?.id).map(r=>[r.id,a+r.name])}
  />`}function le({doc:e,cls:t=""}){const{A:a}=k();return s`<${g}
    class=${t}
    aria-label="Label hinzufügen"
    placeholder="Label hinzufügen …"
    set=${n=>a.setLabels(e.id,[...e.labels,n])}
    options=${J.filter(n=>!e.labels.includes(n)).map(n=>[n,n])}
  />`}function re({doc:e}){const{A:t}=k();return e.labels.map(a=>s`<${P} key=${a} removeLabel=${"Label entfernen: "+a} remove=${()=>t.setLabels(e.id,e.labels.filter(n=>n!==a))}>${a}</${P}>`)}const ie={field:"var(--dv-color-object-field)",table:"var(--dv-color-object-table)",image:"var(--dv-color-object-image)",heading:"var(--dv-color-object-heading)",text:"var(--dv-color-object-text)"},C={field:"Feld",table:"Tabelle",image:"Bild",heading:"Überschrift",text:"Textblock"},de=[["header","Kopf"],["data","Daten"],["section","Abschnitt"],["total","Summe"]];function oe({doc:e,o:t,field:a,cell:n,expert:i,onBack:r,onChange:x,onCell:W,onDelete:D}){const{S:E,A:m}=k(),[z,R]=S.useState(""),[h,w]=S.useState(null);S.useEffect(()=>{R(a?Y(a):""),w(null)},[a?.key,a?.raw]);const T=l=>{R(l),w(null)},u=L.find(l=>l.id===e.schema);if(!t)return s`<div class="pane-h">Dokument</div>
      <div style=${{padding:"var(--dv-space-sm)"}}>
        <dl class="kv props">
          <dt>Titel</dt>
          <dd>
            <input
              key=${"t"+e.title}
              class="input"
              aria-label="Titel"
              defaultValue=${e.title}
              onBlur=${l=>l.target.value.trim()&&l.target.value!==e.title&&m.updateDoc(e.id,{title:l.target.value.trim()})}
            />
          </dd>
          <dt>Datum</dt>
          <dd>
            <${O}
              key=${e.id}
              label="Datum"
              value=${e.date}
              commit=${l=>m.updateDoc(e.id,{documentDate:l||null})}
            />
          </dd>
          <dt>Ordner</dt>
          <dd>
            <${g}
              aria-label="Ordner"
              value=${e.folder}
              set=${l=>m.moveDocs([e.id],l)}
              options=${[["all","Kein Ordner"],...V(E).map(l=>[l.id,ne(E,l.id)])]}
            />
          </dd>
          <dt>Labels</dt>
          <dd>
            <${le} doc=${e} />
            ${e.labels.length?s`<div class="chips"><${re} doc=${e} /></div>`:null}
          </dd>
          <dt>Schema</dt>
          <dd>
            <${se} doc=${e} />
            ${u?s`<small class="muted">${u.assign.labels.length?`Über Label „${u.assign.labels[0]}“. `:""}<a href=${_+"schema/"+u.id}>Schema öffnen</a></small>`:null}
          </dd>
        </dl>
        <div class="section-t">Veröffentlichte Fassungen</div>
        ${u?s`<a class="btn sm" href=${_+"data/"+u.id}>Daten und Fassungen ansehen</a>`:s`<p class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}}>Fassungen gibt es für Dokumente mit Schema.</p>`}
        ${i?s`<p class="muted" style=${{fontSize:"var(--dv-font-size-xs)",marginTop:"var(--dv-space-sm)"}}>Wählen Sie ein Objekt im Dokument, um seine Eigenschaften zu sehen.</p>`:null}
      </div>`;const v=s`<div class="pane-h">
    <${K} n="arrow-left" s=${14} label="Zurück zu allen Werten" style=${{marginLeft:"calc(-1 * var(--dv-space-xs))"}} title="Alle Werte" onClick=${r} /><span class="state-dot" style=${{background:ie[t.type],borderRadius:"var(--dv-radius-xs)"}}></span
    >${C[t.type]}<span class="r muted" style=${{fontWeight:"var(--dv-font-weight-regular)",fontSize:"var(--dv-font-size-xs)"}}
      >${t.pending?"noch nicht gespeichert":t.virtual?"":t.manual?"manuell":"erkannt"}</span
    >
  </div>`,F=i&&D?s`<${c} kind="sm danger" icon="trash-2" style=${{marginTop:"var(--dv-space-xs)",justifySelf:"start"}} onClick=${D}>${C[t.type]} löschen</${c}>`:null,$=!i||t.virtual?null:s`<div class="section-t">Geometrie</div><dl class="kv num"><dt>Seite</dt><dd>${t.page}</dd><dt>Position</dt><dd>x ${b(t.x)} · y ${b(t.y)}</dd><dt>Größe</dt><dd>${b(t.w)} × ${b(t.h)}</dd></dl>${F}`;if(t.type==="field"){if(!a)return s`${v}<div style=${{padding:"var(--dv-space-sm)"}}><div class="form-row"><label for="insp-fieldkey">Feld</label><${g} id="insp-fieldkey" placeholder="Feld wählen …" set=${d=>x({key:d,apiKey:void 0,label:u.fields.find(o=>o.key===d)?.name})} options=${(u?.fields||[]).map(d=>[d.key,d.name])} /></div>
      ${u?s`<p class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}}>Der Text im Bereich wird zum Wert des Feldes; die Markierung lernt Docuvate als Beispiel.</p>`:s`<p class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}}>Ordnen Sie zuerst ein Schema zu.</p>`}${$}</div>`;const l=["confirmed","corrected"].includes(a.st);return s`${v}
      <div style=${{padding:"var(--dv-space-sm)",display:"grid",gap:"var(--dv-space-xs)"}}>
        <div>
          <div class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}}>${a.label}</div>
          <div style=${{display:"flex",alignItems:"center",gap:"var(--dv-space-xs)"}}>
            <${Z} st=${a.st} conf=${a.conf} /><b
              >${{confirmed:"Bestätigt",corrected:"Manuell korrigiert",missing:a.notPresent?"Nicht vorhanden (bestätigt)":"Nicht gefunden",extracted:a.bad?"Passt nicht zum Feld":te(a)?"Unsicher":"Erkannt"}[a.st]}</b
            >${a.st==="extracted"?s`<${I} tone=${G(a.conf)}>${b(a.conf)}</${I}>`:null}
          </div>
        </div>
        <form
          onSubmit=${d=>{d.preventDefault();const o=q(a.type,z,a.cur);o.error?w(o.error):m.decide(e.id,a.key,"correct",o.text)}}
        >
          <label class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}} for="insp-value">Wert</label>
          <div style=${{display:"flex",alignItems:"start",gap:"var(--dv-space-xs)",marginTop:"var(--dv-space-2xs)"}}>
            ${a.type==="date"?s`<${O} key=${a.key} id="insp-value" value=${U(z)} error=${h} set=${(d,o)=>T(o)} />`:s`<input
                    id="insp-value"
                    class="input"
                    aria-invalid=${!!h}
                    value=${z}
                    onInput=${d=>T(d.target.value)}
                  />`}<${c} type="submit">Speichern</${c}>
          </div>
          ${h&&a.type!=="date"?s`<small class="err" role="alert">${h}</small>`:null}
        </form>
        <div style=${{display:"flex",gap:"var(--dv-space-xs)",flexWrap:"wrap"}}>
          <${c} kind="primary sm" icon="check" disabled=${l||a.value==null||a.bad} onClick=${()=>m.decide(e.id,a.key,"confirm")}>Bestätigen</${c}><${c} kind="sm" onClick=${()=>m.decide(e.id,a.key,"absent")}>
            Nicht vorhanden</${c}>${l?s`<${c} kind="sm ghost" onClick=${()=>m.decide(e.id,a.key,"reopen")}>Wieder öffnen</${c}>`:null}
        </div>
        <div>
          <div class="section-t" style=${{marginTop:0}}>Beleg</div>
          <div class="crop">
            ${a.value==null?s`<span style=${{color:"var(--dv-color-paper-muted)"}}>Keine Fundstelle. Sie können den Wert oben eintragen${i?" oder die Stelle mit „Neu markieren“ zeigen":""}.</span>`:s`<mark>${a.raw??H(a)}</mark>`}
          </div>
          ${t.virtual||a.st==="missing"?null:s`<div class="muted" style=${{fontSize:"var(--dv-font-size-xs)",marginTop:"var(--dv-space-2xs)"}}>Seite ${t.page} · Konfidenz ${b(a.conf)}</div>`}
        </div>
        ${$}
      </div>`}if(t.type==="table"){const l=t.cols.length+1,d=t.rows.length+1,o=t.grid??[t.head??[],...t.cells??[]];if(n){const f=o[n.r]?.[n.c]??"",B=(t.roles||{})[n.r]||"data";return s`${v}<div style=${{padding:"var(--dv-space-sm)",display:"grid",gap:"var(--dv-space-xs)"}}><b>Zelle Zeile ${n.r+1}, Spalte ${n.c+1}</b>
        <div class="form-row"><label for="insp-cell">Inhalt</label><input id="insp-cell" key=${t.id+n.r+":"+n.c+f} class="input" defaultValue=${f} onBlur=${p=>p.target.value!==f&&W(n.r,n.c,p.target.value)} onKeyDown=${p=>p.key==="Enter"&&p.target.blur()} /></div>
        <div class="form-row"><label for="insp-role">Zeilenrolle</label><${g} id="insp-role" value=${B} set=${p=>x({roles:{...t.roles||{},[n.r]:p}})} options=${de} /></div>${F}</div>`}return s`${v}<div style=${{padding:"var(--dv-space-sm)"}}>
      <div class="form-row"><label>Art</label><span>${t.semantic??"Tabelle"}</span></div>
      <div class="form-row"><label>Struktur</label><span class="num">${d} Zeilen × ${l} Spalten${(t.merges||[]).length?` · ${t.merges.length} verbunden`:""}</span></div>
      ${o.some(f=>f.some(B=>B))?null:s`<p class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}}>Noch keine Zellinhalte. „Im Bereich erkennen“ schlägt Grenzen aus dem Text vor; Sie können sie auch selbst setzen.</p>`}
      <p class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}}>Klicken Sie in eine Zelle, um sie zu bearbeiten. Grenzen gehören nur zu dieser Tabelle.</p>
      ${$}</div>`}return t.type==="image"?s`${v}<div style=${{padding:"var(--dv-space-sm)"}}><dl class="kv"><dt>Art</dt><dd>${t.meta?.kind??"Bild"}</dd></dl>${$}</div>`:t.type==="heading"?s`${v}<div style=${{padding:"var(--dv-space-sm)"}}><div class="form-row"><label>Text</label><span>${t.label}</span></div><div class="form-row"><label>Ebene</label><${M} label="Ebene" value=${t.level??2} set=${l=>x({level:l})} items=${[1,2,3].map(l=>[l,"H"+l])} /></div>${$}</div>`:s`${v}<div style=${{padding:"var(--dv-space-sm)"}}><div class="form-row"><label>Text</label><div class="crop" style=${{whiteSpace:"pre-wrap"}}>${t.text||"—"}</div></div>${$}</div>`}j();const{expect:N,screen:ce}=__STORYBOOK_MODULE_TEST__,ue=[{id:"f1",name:"Haushalt",parentId:null},{id:"f2",name:"Strom",parentId:"f1"}],me={id:"d1",title:"Rechnung Stadtwerke",date:"2026-03-14",folder:"f2",labels:["Steuer"],schema:"s1",fields:[]};function ve(){const[e,t]=S.useState(me);Q(["Haus und Garten","Rechnung","Steuer"]),X([{id:"s1",name:"Rechnung",active:!0,fields:[],assign:{labels:["Rechnung"]}}]);const a=i=>t(r=>({...r,...i})),n={updateDoc:(i,r)=>a(r),moveDocs:(i,r)=>a({folder:r}),setLabels:(i,r)=>a({labels:r}),setSchema:(i,r)=>a({schema:r})};return s`<${A.Provider} value=${{S:{folders:ue},A:n}}><div class="sb-panel"><${oe} doc=${e} /></div></${A.Provider}>`}const we={title:"Patterns/Document panel"},y={parameters:{text:{de:["Felder eines Dokuments"],en:["Fields of a document"]}},render:()=>s`<${ve} />`,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("combobox",{name:"Label hinzufügen"})),await t.click(ce.getByRole("option",{name:"Rechnung"})),await N(e.getByRole("button",{name:"Label entfernen: Rechnung"})).toBeVisible(),await t.click(e.getByRole("button",{name:"Label entfernen: Steuer"})),await N(e.queryByRole("button",{name:"Label entfernen: Steuer"})).toBeNull()}},Be=["Fields"];y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Felder eines Dokuments'], en: ['Fields of a document'] } },
  render: () => html\`<\${Panel} />\`,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Label hinzufügen' }));
    await userEvent.click(screen.getByRole('option', { name: 'Rechnung' }));
    await expect(canvas.getByRole('button', { name: 'Label entfernen: Rechnung' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Label entfernen: Steuer' }));
    await expect(canvas.queryByRole('button', { name: 'Label entfernen: Steuer' })).toBeNull();
  },
}`,...y.parameters?.docs?.source}}};export{y as Fields,Be as __namedExportsOrder,we as default};
