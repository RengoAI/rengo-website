import{R as n}from"./react-vendor-C2C8B__5.js";const c="(prefers-reduced-motion: reduce)",r=()=>window.matchMedia(c).matches,a=()=>{const[s,o]=n.useState(r);return n.useEffect(()=>{const e=window.matchMedia(c),t=()=>o(e.matches);return e.addEventListener("change",t),()=>e.removeEventListener("change",t)},[]),s};export{r as p,a as u};
//# sourceMappingURL=motion-I9fB8gGQ.js.map
