import{h as n,r as y,z as R,s as V}from"./iframe-DqQqVvaT.js";import{D as C}from"./dateField-BzxJ3cEd.js";import{u as k,I as W,a as c,B as _,b as j,C as O}from"./kit-CnRZt-Qu.js";import{V as K,c as M,f as Z}from"./ui-DsO0aXT7.js";import{f as G,r as H,p as Y}from"./values-D78fC_Hc.js";import{L as q,a as L,s as U,b as J}from"./workspace-CJc5a21i.js";import"./preload-helper-PPVm8Dsz.js";import"./fieldTypes-t6nOmOG2.js";const Q=.85,X=e=>e.st==="missing"&&!e.notPresent||e.st==="extracted"&&(e.bad||e.conf<Q),ee=(e,t)=>(e.name??e.title).localeCompare(t.name??t.title,"de",{numeric:!0});function P(e,t=null,a=0){return e.folders.filter(s=>(s.parentId??null)===t).sort(ee).flatMap(s=>[{...s,depth:a},...P(e,s.id,a+1)])}function te(e,t){const a=[];for(let s=e.folders.find(r=>r.id===t);s;s=e.folders.find(r=>r.id===s.parentId))a.unshift(s.name);return a.join(" › ")}const g=e=>`${Math.round(e*100)} %`;function ae({doc:e,cls:t="",prefix:a=""}){const{A:s}=k(),r=L.find(i=>i.id===e.schema);return n`<select
    class=${"input "+t}
    aria-label="Schema"
    value=${r?.id??""}
    onChange=${i=>i.target.value&&i.target.value!==r?.id&&s.setSchema(e.id,i.target.value)}
  >
    ${r?null:n`<option value="">Schema zuordnen …</option>`}
    ${L.filter(i=>i.active||i.id===r?.id).map(i=>n`<option key=${i.id} value=${i.id}>${a}${i.name}</option>`)}
  </select>`}function ne({doc:e,cls:t=""}){const{A:a}=k();return n`<select
    class=${"input "+t}
    aria-label="Label hinzufügen"
    value=""
    onChange=${s=>s.target.value&&a.setLabels(e.id,[...e.labels,s.target.value])}
  >
    <option value="">Label hinzufügen …</option>
    ${q.filter(s=>!e.labels.includes(s)).map(s=>n`<option key=${s} value=${s}>${s}</option>`)}
  </select>`}function se({doc:e}){const{A:t}=k();return e.labels.map(a=>n`<span key=${a} class="chip"
        >${a}<button
          type="button"
          aria-label=${"Label entfernen: "+a}
          onClick=${()=>t.setLabels(e.id,e.labels.filter(s=>s!==a))}
        >
          ×
        </button></span
      >`)}const le={field:"var(--dv-color-object-field)",table:"var(--dv-color-object-table)",image:"var(--dv-color-object-image)",heading:"var(--dv-color-object-heading)",text:"var(--dv-color-object-text)"},I={field:"Feld",table:"Tabelle",image:"Bild",heading:"Überschrift",text:"Textblock"};function ie({doc:e,o:t,field:a,cell:s,expert:r,onBack:i,onChange:S,onCell:N,onDelete:B}){const{S:D,A:v}=k(),[x,E]=y.useState(""),[f,z]=y.useState(null);y.useEffect(()=>{E(a?G(a):""),z(null)},[a?.key,a?.raw]);const T=l=>{E(l),z(null)},u=L.find(l=>l.id===e.schema);if(!t)return n`<div class="pane-h">Dokument</div>
      <div style=${{padding:"var(--dv-space-sm)"}}>
        <dl class="kv props">
          <dt>Titel</dt>
          <dd>
            <input
              key=${"t"+e.title}
              class="input"
              aria-label="Titel"
              defaultValue=${e.title}
              onBlur=${l=>l.target.value.trim()&&l.target.value!==e.title&&v.updateDoc(e.id,{title:l.target.value.trim()})}
            />
          </dd>
          <dt>Datum</dt>
          <dd>
            <${C}
              key=${e.id}
              label="Datum"
              value=${e.date}
              commit=${l=>v.updateDoc(e.id,{documentDate:l||null})}
            />
          </dd>
          <dt>Ordner</dt>
          <dd>
            <select
              class="input"
              aria-label="Ordner"
              value=${e.folder}
              onChange=${l=>v.moveDocs([e.id],l.target.value)}
            >
              <option value="all">Kein Ordner</option>
              ${P(D).map(l=>n`<option key=${l.id} value=${l.id}>${te(D,l.id)}</option>`)}
            </select>
          </dd>
          <dt>Labels</dt>
          <dd>
            <${ne} doc=${e} />
            ${e.labels.length?n`<div class="chips"><${se} doc=${e} /></div>`:null}
          </dd>
          <dt>Schema</dt>
          <dd>
            <${ae} doc=${e} />
            ${u?n`<small class="muted">${u.assign.labels.length?`Über Label „${u.assign.labels[0]}“. `:""}<a href=${R+"schema/"+u.id}>Schema öffnen</a></small>`:null}
          </dd>
        </dl>
        <div class="section-t">Veröffentlichte Fassungen</div>
        ${u?n`<a class="btn sm" href=${R+"data/"+u.id}>Daten und Fassungen ansehen</a>`:n`<p class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}}>Fassungen gibt es für Dokumente mit Schema.</p>`}
        ${r?n`<p class="muted" style=${{fontSize:"var(--dv-font-size-xs)",marginTop:"var(--dv-space-sm)"}}>Wählen Sie ein Objekt im Dokument, um seine Eigenschaften zu sehen.</p>`:null}
      </div>`;const p=n`<div class="pane-h">
    <${W} n="arrow-left" s=${14} label="Zurück zu allen Werten" style=${{marginLeft:"calc(-1 * var(--dv-space-xs))"}} title="Alle Werte" onClick=${i} /><span class="state-dot" style=${{background:le[t.type],borderRadius:"var(--dv-radius-xs)"}}></span
    >${I[t.type]}<span class="r muted" style=${{fontWeight:"var(--dv-font-weight-regular)",fontSize:"var(--dv-font-size-xs)"}}
      >${t.pending?"noch nicht gespeichert":t.virtual?"":t.manual?"manuell":"erkannt"}</span
    >
  </div>`,F=r&&B?n`<${c} kind="sm danger" icon="trash-2" style=${{marginTop:"var(--dv-space-xs)",justifySelf:"start"}} onClick=${B}>${I[t.type]} löschen</${c}>`:null,m=!r||t.virtual?null:n`<div class="section-t">Geometrie</div><dl class="kv num"><dt>Seite</dt><dd>${t.page}</dd><dt>Position</dt><dd>x ${g(t.x)} · y ${g(t.y)}</dd><dt>Größe</dt><dd>${g(t.w)} × ${g(t.h)}</dd></dl>${F}`;if(t.type==="field"){if(!a)return n`${p}<div style=${{padding:"var(--dv-space-sm)"}}><div class="form-row"><label for="insp-fieldkey">Feld</label><select id="insp-fieldkey" class="input" value="" onChange=${d=>d.target.value&&S({key:d.target.value,apiKey:void 0,label:u?.fields.find(o=>o.key===d.target.value)?.name})}><option value="">Feld wählen …</option>${(u?.fields||[]).map(d=>n`<option key=${d.key} value=${d.key}>${d.name}</option>`)}</select></div>
      ${u?n`<p class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}}>Der Text im Bereich wird zum Wert des Feldes; die Markierung lernt Docuvate als Beispiel.</p>`:n`<p class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}}>Ordnen Sie zuerst ein Schema zu.</p>`}${m}</div>`;const l=["confirmed","corrected"].includes(a.st);return n`${p}
      <div style=${{padding:"var(--dv-space-sm)",display:"grid",gap:"var(--dv-space-xs)"}}>
        <div>
          <div class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}}>${a.label}</div>
          <div style=${{display:"flex",alignItems:"center",gap:"var(--dv-space-xs)"}}>
            <${K} st=${a.st} conf=${a.conf} /><b
              >${{confirmed:"Bestätigt",corrected:"Manuell korrigiert",missing:a.notPresent?"Nicht vorhanden (bestätigt)":"Nicht gefunden",extracted:a.bad?"Passt nicht zum Feld":X(a)?"Unsicher":"Erkannt"}[a.st]}</b
            >${a.st==="extracted"?n`<${_} tone=${M(a.conf)}>${g(a.conf)}</${_}>`:null}
          </div>
        </div>
        <form
          onSubmit=${d=>{d.preventDefault();const o=H(a.type,x,a.cur);o.error?z(o.error):v.decide(e.id,a.key,"correct",o.text)}}
        >
          <label class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}} for="insp-value">Wert</label>
          <div style=${{display:"flex",alignItems:"start",gap:"var(--dv-space-xs)",marginTop:"var(--dv-space-2xs)"}}>
            ${a.type==="date"?n`<${C} key=${a.key} id="insp-value" value=${Y(x)} error=${f} set=${(d,o)=>T(o)} />`:n`<input
                    id="insp-value"
                    class="input"
                    aria-invalid=${!!f}
                    value=${x}
                    onInput=${d=>T(d.target.value)}
                  />`}<${c} type="submit">Speichern</${c}>
          </div>
          ${f&&a.type!=="date"?n`<small class="err" role="alert">${f}</small>`:null}
        </form>
        <div style=${{display:"flex",gap:"var(--dv-space-xs)",flexWrap:"wrap"}}>
          <${c} kind="primary sm" icon="check" disabled=${l||a.value==null||a.bad} onClick=${()=>v.decide(e.id,a.key,"confirm")}>Bestätigen</${c}><${c} kind="sm" onClick=${()=>v.decide(e.id,a.key,"absent")}>
            Nicht vorhanden</${c}>${l?n`<${c} kind="sm ghost" onClick=${()=>v.decide(e.id,a.key,"reopen")}>Wieder öffnen</${c}>`:null}
        </div>
        <div>
          <div class="section-t" style=${{marginTop:0}}>Beleg</div>
          <div class="crop">
            ${a.value==null?n`<span style=${{color:"var(--dv-color-paper-muted)"}}>Keine Fundstelle. Sie können den Wert oben eintragen${r?" oder die Stelle mit „Neu markieren“ zeigen":""}.</span>`:n`<mark>${a.raw??Z(a)}</mark>`}
          </div>
          ${t.virtual||a.st==="missing"?null:n`<div class="muted" style=${{fontSize:"var(--dv-font-size-xs)",marginTop:"var(--dv-space-2xs)"}}>Seite ${t.page} · Konfidenz ${g(a.conf)}</div>`}
        </div>
        ${m}
      </div>`}if(t.type==="table"){const l=t.cols.length+1,d=t.rows.length+1,o=t.grid??[t.head??[],...t.cells??[]];if(s){const b=o[s.r]?.[s.c]??"",w=(t.roles||{})[s.r]||"data";return n`${p}<div style=${{padding:"var(--dv-space-sm)",display:"grid",gap:"var(--dv-space-xs)"}}><b>Zelle Zeile ${s.r+1}, Spalte ${s.c+1}</b>
        <div class="form-row"><label for="insp-cell">Inhalt</label><input id="insp-cell" key=${t.id+s.r+":"+s.c+b} class="input" defaultValue=${b} onBlur=${$=>$.target.value!==b&&N(s.r,s.c,$.target.value)} onKeyDown=${$=>$.key==="Enter"&&$.target.blur()} /></div>
        <div class="form-row"><label for="insp-role">Zeilenrolle</label><select id="insp-role" class="input" value=${w} onChange=${$=>S({roles:{...t.roles||{},[s.r]:$.target.value}})}><option value="header">Kopf</option><option value="data">Daten</option><option value="section">Abschnitt</option><option value="total">Summe</option></select></div>${F}</div>`}return n`${p}<div style=${{padding:"var(--dv-space-sm)"}}>
      <div class="form-row"><label>Art</label><span>${t.semantic??"Tabelle"}</span></div>
      <div class="form-row"><label>Struktur</label><span class="num">${d} Zeilen × ${l} Spalten${(t.merges||[]).length?` · ${t.merges.length} verbunden`:""}</span></div>
      ${o.some(b=>b.some(w=>w))?null:n`<p class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}}>Noch keine Zellinhalte. „Im Bereich erkennen“ schlägt Grenzen aus dem Text vor; Sie können sie auch selbst setzen.</p>`}
      <p class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}}>Klicken Sie in eine Zelle, um sie zu bearbeiten. Grenzen gehören nur zu dieser Tabelle.</p>
      ${m}</div>`}return t.type==="image"?n`${p}<div style=${{padding:"var(--dv-space-sm)"}}><dl class="kv"><dt>Art</dt><dd>${t.meta?.kind??"Bild"}</dd></dl>${m}</div>`:t.type==="heading"?n`${p}<div style=${{padding:"var(--dv-space-sm)"}}><div class="form-row"><label>Text</label><span>${t.label}</span></div><div class="form-row"><label>Ebene</label><${j} label="Ebene" value=${t.level??2} set=${l=>S({level:l})} items=${[1,2,3].map(l=>[l,"H"+l])} /></div>${m}</div>`:n`${p}<div style=${{padding:"var(--dv-space-sm)"}}><div class="form-row"><label>Text</label><div class="crop" style=${{whiteSpace:"pre-wrap"}}>${t.text||"—"}</div></div>${m}</div>`}V();const{expect:A}=__STORYBOOK_MODULE_TEST__,re=[{id:"f1",name:"Haushalt",parentId:null},{id:"f2",name:"Strom",parentId:"f1"}],de={id:"d1",title:"Rechnung Stadtwerke",date:"2026-03-14",folder:"f2",labels:["Steuer"],schema:"s1",fields:[]};function oe(){const[e,t]=y.useState(de);U(["Haus und Garten","Rechnung","Steuer"]),J([{id:"s1",name:"Rechnung",active:!0,fields:[],assign:{labels:["Rechnung"]}}]);const a=r=>t(i=>({...i,...r})),s={updateDoc:(r,i)=>a(i),moveDocs:(r,i)=>a({folder:i}),setLabels:(r,i)=>a({labels:i}),setSchema:(r,i)=>a({schema:i})};return n`<${O.Provider} value=${{S:{folders:re},A:s}}><div class="sb-panel"><${ie} doc=${e} /></div></${O.Provider}>`}const fe={title:"Patterns/Document panel"},h={parameters:{text:{de:["Felder eines Dokuments"],en:["Fields of a document"]}},render:()=>n`<${oe} />`,play:async({canvas:e,userEvent:t})=>{await t.selectOptions(e.getByLabelText("Label hinzufügen"),"Rechnung"),await A(e.getByRole("button",{name:"Label entfernen: Rechnung"})).toBeVisible(),await t.click(e.getByRole("button",{name:"Label entfernen: Steuer"})),await A(e.queryByRole("button",{name:"Label entfernen: Steuer"})).toBeNull()}},he=["Fields"];h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Felder eines Dokuments'], en: ['Fields of a document'] } },
  render: () => html\`<\${Panel} />\`,
  play: async ({ canvas, userEvent }) => {
    await userEvent.selectOptions(canvas.getByLabelText('Label hinzufügen'), 'Rechnung');
    await expect(canvas.getByRole('button', { name: 'Label entfernen: Rechnung' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Label entfernen: Steuer' }));
    await expect(canvas.queryByRole('button', { name: 'Label entfernen: Steuer' })).toBeNull();
  },
}`,...h.parameters?.docs?.source}}};export{h as Fields,he as __namedExportsOrder,fe as default};
