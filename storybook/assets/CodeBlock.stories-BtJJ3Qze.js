import{w as u,h as g,C as h,b as y,s as b}from"./iframe-DeCQFyBI.js";import"./preload-helper-PPVm8Dsz.js";b();const{expect:n,spyOn:w,waitFor:d}=__STORYBOOK_MODULE_TEST__,m=`import { DocuvateClient } from '@docuvate/sdk';

const client = new DocuvateClient({ apiKey: process.env.DOCUVATE_API_KEY });
const { data } = await client.api.listDocuments({ query: { status: 'ready' } });`,v=`docker compose stop api worker web sftp-ingest
docker run --rm -v docuvate_miniodata:/data:ro -v "$PWD":/backup alpine tar czf /backup/documents.tgz -C /data .
docker compose up -d`,k={title:"Information/Code block",parameters:{controls:{disable:!1},samples:{de:{locale:"de"},en:{locale:"en"}}},loaders:[async({args:e,parameters:t})=>({lines:await y(e.code,t.language)})],render:(e,{loaded:t})=>g`<${h} ...${e} lines=${t.lines} />`,argTypes:{name:{control:"text",text:{de:"Datei oder „Terminal“",en:"File, or “Terminal”"}},command:{control:"boolean",text:{de:"Ein Befehl ohne Kopfzeile",en:"One command without a head"}},collapsed:{control:!1,text:{de:"Beginnt zugeklappt",en:"Starts closed"}},lines:{control:!1,text:{de:"Eingefärbte Teile jeder Zeile aus highlight.js, sonst einfarbig",en:"Coloured parts of every line from highlight.js, otherwise plain"}}}},p=(e,t,a,o)=>e.getByRole("button",{name:u({globals:t})(a,o)}),s={parameters:{language:"typescript",text:{de:["Datei"],en:["File"]}},args:{code:m,name:"src/docuvate.ts"},play:async({canvas:e,userEvent:t,globals:a})=>{const o=w(navigator.clipboard,"writeText").mockResolvedValue();await t.click(p(e,a,"Kopieren","Copy")),await n(o).toHaveBeenCalledWith(m),await d(()=>n(p(e,a,"Kopiert","Copied")).toBeVisible())}},i={parameters:{language:"shell",text:{de:["Befehl","Verbietet der Browser das Kopieren, ist der Befehl danach markiert."],en:["Command","If the browser refuses to copy, the command is selected afterwards."]}},args:{code:"bash scripts/quickstart.sh",command:!0},play:async({canvas:e,userEvent:t,globals:a,args:o})=>{w(navigator.clipboard,"writeText").mockRejectedValue(new Error("denied")),await t.click(p(e,a,"Kopieren","Copy")),await d(()=>n(String(getSelection()).trim()).toBe(o.code)),await n(p(e,a,"Markiert","Selected")).toBeVisible()}},c={parameters:{language:"shell",text:{de:["Lange Zeilen"],en:["Long lines"]}},args:{code:v,name:"Terminal"},decorators:[e=>g`<div style=${{maxWidth:"560px"}}><${e} /></div>`],play:async({canvas:e,userEvent:t,globals:a})=>{const o=await e.findByRole("button",{name:u({globals:a})("Zeilen umbrechen","Wrap lines")}),r=e.getByRole("region",{name:"Terminal"});await t.click(o),await n(o).toHaveAttribute("aria-pressed","true"),await d(()=>n(r.scrollWidth).toBe(r.clientWidth)),await t.click(o),await d(()=>n(r.scrollWidth).toBeGreaterThan(r.clientWidth))}},l={parameters:{language:"typescript",text:{de:["Zugeklappt","Kopieren geht auch, ohne den Code zu öffnen."],en:["Collapsed","Copying works without opening the code."]}},args:{code:m,name:"Code",collapsed:!0},play:async({canvas:e,userEvent:t})=>{const a=e.getByRole("button",{name:"Code"}),o=e.getByText("listDocuments");await n(o).not.toBeVisible(),await t.click(a),await n(a).toHaveAttribute("aria-expanded","true"),await n(o).toBeVisible()}},C=["File","Command","LongLines","Collapsed"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  parameters: { language: 'typescript', text: { de: ['Datei'], en: ['File'] } },
  args: { code: EXAMPLE, name: 'src/docuvate.ts' },
  play: async ({ canvas, userEvent, globals }) => {
    const write = spyOn(navigator.clipboard, 'writeText').mockResolvedValue();
    await userEvent.click(button(canvas, globals, 'Kopieren', 'Copy'));
    await expect(write).toHaveBeenCalledWith(EXAMPLE);
    await waitFor(() => expect(button(canvas, globals, 'Kopiert', 'Copied')).toBeVisible());
  },
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    language: 'shell',
    text: {
      de: ['Befehl', 'Verbietet der Browser das Kopieren, ist der Befehl danach markiert.'],
      en: ['Command', 'If the browser refuses to copy, the command is selected afterwards.'],
    },
  },
  args: { code: 'bash scripts/quickstart.sh', command: true },
  play: async ({ canvas, userEvent, globals, args }) => {
    spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'));
    await userEvent.click(button(canvas, globals, 'Kopieren', 'Copy'));
    await waitFor(() => expect(String(getSelection()).trim()).toBe(args.code));
    await expect(button(canvas, globals, 'Markiert', 'Selected')).toBeVisible();
  },
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: { language: 'shell', text: { de: ['Lange Zeilen'], en: ['Long lines'] } },
  args: { code: BACKUP, name: 'Terminal' },
  decorators: [(Story) => html\`<div style=\${{ maxWidth: '560px' }}><\${Story} /></div>\`],
  play: async ({ canvas, userEvent, globals }) => {
    const wrap = await canvas.findByRole('button', {
      name: words({ globals })('Zeilen umbrechen', 'Wrap lines'),
    });
    const code = canvas.getByRole('region', { name: 'Terminal' });
    await userEvent.click(wrap);
    await expect(wrap).toHaveAttribute('aria-pressed', 'true');
    await waitFor(() => expect(code.scrollWidth).toBe(code.clientWidth));
    await userEvent.click(wrap);
    await waitFor(() => expect(code.scrollWidth).toBeGreaterThan(code.clientWidth));
  },
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    language: 'typescript',
    text: {
      de: ['Zugeklappt', 'Kopieren geht auch, ohne den Code zu öffnen.'],
      en: ['Collapsed', 'Copying works without opening the code.'],
    },
  },
  args: { code: EXAMPLE, name: 'Code', collapsed: true },
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole('button', { name: 'Code' });
    const code = canvas.getByText('listDocuments');
    await expect(code).not.toBeVisible();
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(code).toBeVisible();
  },
}`,...l.parameters?.docs?.source}}};export{l as Collapsed,i as Command,s as File,c as LongLines,C as __namedExportsOrder,k as default};
