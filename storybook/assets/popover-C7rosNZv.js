import{r as i,c as b,h as O}from"./iframe-DeO78LgB.js";const e=8;function C({anchor:u,close:p,align:g="left",scrolls:m,class:E="",children:w,...L}){const c=i.useRef(null),v=i.useRef(null),d=i.useRef(p),[M,P]=i.useState({left:0,top:0});d.current=p;const y=u.current?.closest("[data-docuvate-theme]")?.dataset.docuvateTheme;return i.useLayoutEffect(()=>{const t=a=>{if(a?.type==="scroll"&&c.current.contains(a.target))return;if(!u.current)return d.current();const n=u.current.getBoundingClientRect(),o=c.current.getBoundingClientRect();v.current??={w:Math.ceil(m?Math.max(o.width,n.width):o.width),h:Math.ceil(o.height)};const{w:s,h:r}=v.current,l=innerHeight-n.bottom-e/2-e,f=n.top-e/2-e,h=r<=l||l>=f,$=h?l:f,x=Math.max(e,Math.min((h?n.bottom:innerHeight-n.top)+e/2,m?1/0:innerHeight-r-e));P({left:Math.max(e,Math.min(g==="left"?n.left:n.right-s,innerWidth-s-e)),[h?"top":"bottom"]:x,...m?{width:Math.min(s,innerWidth-2*e),maxHeight:Math.min(r,$)}:{}})};return t(),addEventListener("scroll",t,!0),addEventListener("resize",t),()=>{removeEventListener("scroll",t,!0),removeEventListener("resize",t)}},[]),i.useEffect(()=>{const t=n=>{const o=r=>r?.contains(n.target),s=[...document.querySelectorAll(".pop")].some(r=>o(r)&&c.current.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_FOLLOWING);!o(c.current)&&!o(u.current)&&!s&&d.current()},a=()=>d.current();return addEventListener("pointerdown",t,!0),addEventListener("docuvate:navigate",a),()=>{removeEventListener("pointerdown",t,!0),removeEventListener("docuvate:navigate",a)}},[]),b.createPortal(O`<div
      ...${L}
      ref=${c}
      data-docuvate-theme=${y}
      class=${"pop ui "+E}
      style=${M}
      onClick=${t=>t.stopPropagation()}
    >
      ${w}
    </div>`,document.body)}export{C as P};
