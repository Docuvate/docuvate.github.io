import{h as s,r as h,y as F,s as P}from"./iframe-BViBiFJ3.js";import{u as y,I as N,a as o,B as C,b as V,C as R}from"./kit-BhUbmi-8.js";import{f as W,V as j,c as K,r as M,a as Z}from"./ui-z1WXXsvH.js";import{L as G,a as w,s as H,b as Y}from"./workspace-CJc5a21i.js";import"./preload-helper-PPVm8Dsz.js";import"./fieldTypes-t6nOmOG2.js";const q=.85,U=e=>e.st==="missing"&&!e.notPresent||e.st==="extracted"&&(e.bad||e.conf<q),J=(e,t)=>(e.name??e.title).localeCompare(t.name??t.title,"de",{numeric:!0});function A(e,t=null,a=0){return e.folders.filter(n=>(n.parentId??null)===t).sort(J).flatMap(n=>[{...n,depth:a},...A(e,n.id,a+1)])}function Q(e,t){const a=[];for(let n=e.folders.find(r=>r.id===t);n;n=e.folders.find(r=>r.id===n.parentId))a.unshift(n.name);return a.join(" › ")}const g=e=>`${Math.round(e*100)} %`;function X({doc:e,cls:t="",prefix:a=""}){const{A:n}=y(),r=w.find(l=>l.id===e.schema);return s`<select
    class=${"input "+t}
    aria-label="Schema"
    value=${r?.id??""}
    onChange=${l=>l.target.value&&l.target.value!==r?.id&&n.setSchema(e.id,l.target.value)}
  >
    ${r?null:s`<option value="">Schema zuordnen …</option>`}
    ${w.filter(l=>l.active||l.id===r?.id).map(l=>s`<option key=${l.id} value=${l.id}>${a}${l.name}</option>`)}
  </select>`}function ee({doc:e,cls:t=""}){const{A:a}=y();return s`<select
    class=${"input "+t}
    aria-label="Label hinzufügen"
    value=""
    onChange=${n=>n.target.value&&a.setLabels(e.id,[...e.labels,n.target.value])}
  >
    <option value="">Label hinzufügen …</option>
    ${G.filter(n=>!e.labels.includes(n)).map(n=>s`<option key=${n} value=${n}>${n}</option>`)}
  </select>`}function te({doc:e}){const{A:t}=y();return e.labels.map(a=>s`<span key=${a} class="chip"
        >${a}<button
          type="button"
          aria-label=${"Label entfernen: "+a}
          onClick=${()=>t.setLabels(e.id,e.labels.filter(n=>n!==a))}
        >
          ×
        </button></span
      >`)}const ae={field:"var(--dv-color-object-field)",table:"var(--dv-color-object-table)",image:"var(--dv-color-object-image)",heading:"var(--dv-color-object-heading)",text:"var(--dv-color-object-text)"},O={field:"Feld",table:"Tabelle",image:"Bild",heading:"Überschrift",text:"Textblock"};function ne({doc:e,o:t,field:a,cell:n,expert:r,onBack:l,onChange:k,onCell:I,onDelete:L}){const{S:B,A:v}=y(),[D,E]=h.useState(""),[S,x]=h.useState(null);h.useEffect(()=>{E(a?W(a):""),x(null)},[a?.key,a?.raw]);const c=w.find(i=>i.id===e.schema);if(!t)return s`<div class="pane-h">Dokument</div>
      <div style=${{padding:"var(--dv-space-sm)"}}>
        <dl class="kv props">
          <dt>Titel</dt>
          <dd>
            <input
              key=${"t"+e.title}
              class="input"
              aria-label="Titel"
              defaultValue=${e.title}
              onBlur=${i=>i.target.value.trim()&&i.target.value!==e.title&&v.updateDoc(e.id,{title:i.target.value.trim()})}
            />
          </dd>
          <dt>Datum</dt>
          <dd>
            <input
              key=${"d"+e.date}
              class="input"
              type="date"
              aria-label="Datum"
              defaultValue=${e.date}
              onChange=${i=>v.updateDoc(e.id,{documentDate:i.target.value||null})}
            />
          </dd>
          <dt>Ordner</dt>
          <dd>
            <select
              class="input"
              aria-label="Ordner"
              value=${e.folder}
              onChange=${i=>v.moveDocs([e.id],i.target.value)}
            >
              <option value="all">Kein Ordner</option>
              ${A(B).map(i=>s`<option key=${i.id} value=${i.id}>${Q(B,i.id)}</option>`)}
            </select>
          </dd>
          <dt>Labels</dt>
          <dd>
            <${ee} doc=${e} />
            ${e.labels.length?s`<div class="chips"><${te} doc=${e} /></div>`:null}
          </dd>
          <dt>Schema</dt>
          <dd>
            <${X} doc=${e} />
            ${c?s`<small class="muted">${c.assign.labels.length?`Über Label „${c.assign.labels[0]}“. `:""}<a href=${F+"schema/"+c.id}>Schema öffnen</a></small>`:null}
          </dd>
        </dl>
        <div class="section-t">Veröffentlichte Fassungen</div>
        ${c?s`<a class="btn sm" href=${F+"data/"+c.id}>Daten und Fassungen ansehen</a>`:s`<p class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}}>Fassungen gibt es für Dokumente mit Schema.</p>`}
        ${r?s`<p class="muted" style=${{fontSize:"var(--dv-font-size-xs)",marginTop:"var(--dv-space-sm)"}}>Wählen Sie ein Objekt im Dokument, um seine Eigenschaften zu sehen.</p>`:null}
      </div>`;const p=s`<div class="pane-h">
    <${N} n="arrow-left" s=${14} label="Zurück zu allen Werten" style=${{marginLeft:"calc(-1 * var(--dv-space-xs))"}} title="Alle Werte" onClick=${l} /><span class="state-dot" style=${{background:ae[t.type],borderRadius:"var(--dv-radius-xs)"}}></span
    >${O[t.type]}<span class="r muted" style=${{fontWeight:"var(--dv-font-weight-regular)",fontSize:"var(--dv-font-size-xs)"}}
      >${t.pending?"noch nicht gespeichert":t.virtual?"":t.manual?"manuell":"erkannt"}</span
    >
  </div>`,T=r&&L?s`<${o} kind="sm danger" icon="trash-2" style=${{marginTop:"var(--dv-space-xs)",justifySelf:"start"}} onClick=${L}>${O[t.type]} löschen</${o}>`:null,m=!r||t.virtual?null:s`<div class="section-t">Geometrie</div><dl class="kv num"><dt>Seite</dt><dd>${t.page}</dd><dt>Position</dt><dd>x ${g(t.x)} · y ${g(t.y)}</dd><dt>Größe</dt><dd>${g(t.w)} × ${g(t.h)}</dd></dl>${T}`;if(t.type==="field"){if(!a)return s`${p}<div style=${{padding:"var(--dv-space-sm)"}}><div class="form-row"><label for="insp-fieldkey">Feld</label><select id="insp-fieldkey" class="input" value="" onChange=${d=>d.target.value&&k({key:d.target.value,apiKey:void 0,label:c?.fields.find(u=>u.key===d.target.value)?.name})}><option value="">Feld wählen …</option>${(c?.fields||[]).map(d=>s`<option key=${d.key} value=${d.key}>${d.name}</option>`)}</select></div>
      ${c?s`<p class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}}>Der Text im Bereich wird zum Wert des Feldes; die Markierung lernt Docuvate als Beispiel.</p>`:s`<p class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}}>Ordnen Sie zuerst ein Schema zu.</p>`}${m}</div>`;const i=["confirmed","corrected"].includes(a.st);return s`${p}
      <div style=${{padding:"var(--dv-space-sm)",display:"grid",gap:"var(--dv-space-xs)"}}>
        <div>
          <div class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}}>${a.label}</div>
          <div style=${{display:"flex",alignItems:"center",gap:"var(--dv-space-xs)"}}>
            <${j} st=${a.st} conf=${a.conf} /><b
              >${{confirmed:"Bestätigt",corrected:"Manuell korrigiert",missing:a.notPresent?"Nicht vorhanden (bestätigt)":"Nicht gefunden",extracted:a.bad?"Passt nicht zum Feld":U(a)?"Unsicher":"Erkannt"}[a.st]}</b
            >${a.st==="extracted"?s`<${C} tone=${K(a.conf)}>${g(a.conf)}</${C}>`:null}
          </div>
        </div>
        <form
          onSubmit=${d=>{d.preventDefault();const u=M(a.type,D,a.cur);u.error?x(u.error):v.decide(e.id,a.key,"correct",u.text)}}
        >
          <label class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}} for="insp-value">Wert</label>
          <div style=${{display:"flex",gap:"var(--dv-space-xs)",marginTop:"var(--dv-space-2xs)"}}>
            <input
              id="insp-value"
              class="input"
              aria-invalid=${!!S}
              value=${D}
              onInput=${d=>{E(d.target.value),x(null)}}
            /><${o} type="submit">Speichern</${o}>
          </div>
          ${S?s`<small class="err" role="alert">${S}</small>`:null}
        </form>
        <div style=${{display:"flex",gap:"var(--dv-space-xs)",flexWrap:"wrap"}}>
          <${o} kind="primary sm" icon="check" disabled=${i||a.value==null||a.bad} onClick=${()=>v.decide(e.id,a.key,"confirm")}>Bestätigen</${o}><${o} kind="sm" onClick=${()=>v.decide(e.id,a.key,"absent")}>
            Nicht vorhanden</${o}>${i?s`<${o} kind="sm ghost" onClick=${()=>v.decide(e.id,a.key,"reopen")}>Wieder öffnen</${o}>`:null}
        </div>
        <div>
          <div class="section-t" style=${{marginTop:0}}>Beleg</div>
          <div class="crop">
            ${a.value==null?s`<span style=${{color:"var(--dv-color-paper-muted)"}}>Keine Fundstelle. Sie können den Wert oben eintragen${r?" oder die Stelle mit „Neu markieren“ zeigen":""}.</span>`:s`<mark>${a.raw??Z(a)}</mark>`}
          </div>
          ${t.virtual||a.st==="missing"?null:s`<div class="muted" style=${{fontSize:"var(--dv-font-size-xs)",marginTop:"var(--dv-space-2xs)"}}>Seite ${t.page} · Konfidenz ${g(a.conf)}</div>`}
        </div>
        ${m}
      </div>`}if(t.type==="table"){const i=t.cols.length+1,d=t.rows.length+1,u=t.grid??[t.head??[],...t.cells??[]];if(n){const b=u[n.r]?.[n.c]??"",z=(t.roles||{})[n.r]||"data";return s`${p}<div style=${{padding:"var(--dv-space-sm)",display:"grid",gap:"var(--dv-space-xs)"}}><b>Zelle Zeile ${n.r+1}, Spalte ${n.c+1}</b>
        <div class="form-row"><label for="insp-cell">Inhalt</label><input id="insp-cell" key=${t.id+n.r+":"+n.c+b} class="input" defaultValue=${b} onBlur=${$=>$.target.value!==b&&I(n.r,n.c,$.target.value)} onKeyDown=${$=>$.key==="Enter"&&$.target.blur()} /></div>
        <div class="form-row"><label for="insp-role">Zeilenrolle</label><select id="insp-role" class="input" value=${z} onChange=${$=>k({roles:{...t.roles||{},[n.r]:$.target.value}})}><option value="header">Kopf</option><option value="data">Daten</option><option value="section">Abschnitt</option><option value="total">Summe</option></select></div>${T}</div>`}return s`${p}<div style=${{padding:"var(--dv-space-sm)"}}>
      <div class="form-row"><label>Art</label><span>${t.semantic??"Tabelle"}</span></div>
      <div class="form-row"><label>Struktur</label><span class="num">${d} Zeilen × ${i} Spalten${(t.merges||[]).length?` · ${t.merges.length} verbunden`:""}</span></div>
      ${u.some(b=>b.some(z=>z))?null:s`<p class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}}>Noch keine Zellinhalte. „Im Bereich erkennen“ schlägt Grenzen aus dem Text vor; Sie können sie auch selbst setzen.</p>`}
      <p class="muted" style=${{fontSize:"var(--dv-font-size-xs)"}}>Klicken Sie in eine Zelle, um sie zu bearbeiten. Grenzen gehören nur zu dieser Tabelle.</p>
      ${m}</div>`}return t.type==="image"?s`${p}<div style=${{padding:"var(--dv-space-sm)"}}><dl class="kv"><dt>Art</dt><dd>${t.meta?.kind??"Bild"}</dd></dl>${m}</div>`:t.type==="heading"?s`${p}<div style=${{padding:"var(--dv-space-sm)"}}><div class="form-row"><label>Text</label><span>${t.label}</span></div><div class="form-row"><label>Ebene</label><${V} label="Ebene" value=${t.level??2} set=${i=>k({level:i})} items=${[1,2,3].map(i=>[i,"H"+i])} /></div>${m}</div>`:s`${p}<div style=${{padding:"var(--dv-space-sm)"}}><div class="form-row"><label>Text</label><div class="crop" style=${{whiteSpace:"pre-wrap"}}>${t.text||"—"}</div></div>${m}</div>`}P();const{expect:_}=__STORYBOOK_MODULE_TEST__,se=[{id:"f1",name:"Haushalt",parentId:null},{id:"f2",name:"Strom",parentId:"f1"}],le={id:"d1",title:"Rechnung Stadtwerke",date:"2026-03-14",folder:"f2",labels:["Steuer"],schema:"s1",fields:[]};function ie(){const[e,t]=h.useState(le);H(["Haus und Garten","Rechnung","Steuer"]),Y([{id:"s1",name:"Rechnung",active:!0,fields:[],assign:{labels:["Rechnung"]}}]);const a=r=>t(l=>({...l,...r})),n={updateDoc:(r,l)=>a(l),moveDocs:(r,l)=>a({folder:l}),setLabels:(r,l)=>a({labels:l}),setSchema:(r,l)=>a({schema:l})};return s`<${R.Provider} value=${{S:{folders:se},A:n}}><div class="sb-panel"><${ne} doc=${e} /></div></${R.Provider}>`}const pe={title:"Patterns/Document panel"},f={parameters:{text:{de:["Felder eines Dokuments"],en:["Fields of a document"]}},render:()=>s`<${ie} />`,play:async({canvas:e,userEvent:t})=>{await t.selectOptions(e.getByLabelText("Label hinzufügen"),"Rechnung"),await _(e.getByRole("button",{name:"Label entfernen: Rechnung"})).toBeVisible(),await t.click(e.getByRole("button",{name:"Label entfernen: Steuer"})),await _(e.queryByRole("button",{name:"Label entfernen: Steuer"})).toBeNull()}},$e=["Fields"];f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  parameters: { text: { de: ['Felder eines Dokuments'], en: ['Fields of a document'] } },
  render: () => html\`<\${Panel} />\`,
  play: async ({ canvas, userEvent }) => {
    await userEvent.selectOptions(canvas.getByLabelText('Label hinzufügen'), 'Rechnung');
    await expect(canvas.getByRole('button', { name: 'Label entfernen: Rechnung' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Label entfernen: Steuer' }));
    await expect(canvas.queryByRole('button', { name: 'Label entfernen: Steuer' })).toBeNull();
  },
}`,...f.parameters?.docs?.source}}};export{f as Fields,$e as __namedExportsOrder,pe as default};
