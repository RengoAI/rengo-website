import{R as n}from"./react-vendor-C2_bQyDq.js";const c="(prefers-reduced-motion: reduce)",r=()=>window.matchMedia(c).matches,a=()=>{const[s,o]=n.useState(r);return n.useEffect(()=>{const e=window.matchMedia(c),t=()=>o(e.matches);return e.addEventListener("change",t),()=>e.removeEventListener("change",t)},[]),s};export{r as p,a as u};
//# sourceMappingURL=motion-BDCQf6Dg.js.map
