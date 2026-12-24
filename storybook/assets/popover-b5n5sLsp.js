import{r as i,c as $,h as b}from"./iframe-DVGp_5gy.js";const e=8;function R({anchor:d,close:p,align:g="left",scrolls:l,class:E="",children:w,...L}){const c=i.useRef(null),v=i.useRef(null),u=i.useRef(p),[M,P]=i.useState({left:0,top:0});return u.current=p,i.useLayoutEffect(()=>{const t=s=>{if(s?.type==="scroll"&&c.current.contains(s.target))return;if(!d.current)return u.current();const n=d.current.getBoundingClientRect(),o=c.current.getBoundingClientRect();v.current??={w:Math.ceil(l?Math.max(o.width,n.width):o.width),h:Math.ceil(o.height)};const{w:a,h:r}=v.current,m=innerHeight-n.bottom-e/2-e,f=n.top-e/2-e,h=r<=m||m>=f,y=h?m:f,x=Math.max(e,Math.min((h?n.bottom:innerHeight-n.top)+e/2,l?1/0:innerHeight-r-e));P({left:Math.max(e,Math.min(g==="left"?n.left:n.right-a,innerWidth-a-e)),[h?"top":"bottom"]:x,...l?{width:Math.min(a,innerWidth-2*e),maxHeight:Math.min(r,y)}:{}})};return t(),addEventListener("scroll",t,!0),addEventListener("resize",t),()=>{removeEventListener("scroll",t,!0),removeEventListener("resize",t)}},[]),i.useEffect(()=>{const t=n=>{const o=r=>r?.contains(n.target),a=[...document.querySelectorAll(".pop")].some(r=>o(r)&&c.current.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_FOLLOWING);!o(c.current)&&!o(d.current)&&!a&&u.current()},s=()=>u.current();return addEventListener("pointerdown",t,!0),addEventListener("docuvate:navigate",s),()=>{removeEventListener("pointerdown",t,!0),removeEventListener("docuvate:navigate",s)}},[]),$.createPortal(b`<div
      ...${L}
      ref=${c}
      class=${"pop ui "+E}
      style=${M}
      onClick=${t=>t.stopPropagation()}
    >
      ${w}
    </div>`,document.body)}export{R as P};
