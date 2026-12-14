import{r as f,j as e,B as m,T as g,b as E,a3 as J,a4 as Y,a5 as X,A as K,a6 as Q,L as Z,R as _}from"./react-vendor-CqQW3GwV.js";import{S as I,t as H,N as B,v as ee,C as F,d as L,I as T,D as q,o as $,w as te,a as G,k as R,b as U,u as ne,r as oe,e as ae,f as se,l as re}from"./index-CBlqmf88.js";import{ag as ie}from"./vendor-D0SUa7x9.js";import{S as le,P as ce}from"./photo-finish-qI1xcYfV.js";import{d as de}from"./shared-fold-Dbfn9K8V.js";const O=[{size:"$3.5B",firm:"mid-market PE firm",quote:"“Everyone has been asking for a single source of truth. Rengo brings it all together, and we're excited to roll it out across the firm.”",role:"Investment Associate"},{size:"$20B+",firm:"real estate fund",quote:"“It was really impressive how quickly you were able to adapt and add new features within the system. Once I gave you access to some of our high-level data, you could turn around, understand it, and funnel it in pretty quickly.”",role:"VP of Data & AI Strategy"},{size:"$1B",firm:"growth equity fund",quote:"“Rengo has evolved tremendously in just a few months. Being able to centralize our portfolio data, recall every deal we've evaluated, and make that knowledge instantly accessible across the team is incredibly powerful and something we're genuinely excited about.”",role:"Senior Associate"}],pe=()=>{const[n,t]=f.useState(0);return e.jsxs(I,{"aria-label":"What our customers say","aria-roledescription":"carousel",rhythm:"none",bg:"white",textAlign:"center",py:{base:"40px",md:"48px"},minH:{base:"500px",lg:"600px"},display:"grid",alignContent:"center",alignItems:"center",gap:"18px",children:[e.jsx(m,{display:"grid",justifySelf:"center",maxW:"880px","aria-live":"polite","aria-atomic":"true",children:O.map((a,r)=>e.jsxs(m,{as:"figure",gridArea:"1 / 1",display:"grid",gridTemplateRows:"1fr auto",alignItems:"center",gap:"32px","aria-hidden":r!==n,visibility:r===n?"visible":"hidden",opacity:r===n?1:0,transition:r===n?"opacity 280ms ease 130ms":"opacity 130ms ease, visibility 0s 130ms",_motionReduce:{transition:"none"},children:[e.jsx(g,{as:"blockquote",transform:r===n?"none":"translateY(6px)",transition:r===n?"transform 320ms ease-out 130ms":"transform 0s 130ms",_motionReduce:{transition:"none",transform:"none"},fontFamily:"body",fontSize:{base:"21px",md:"26px",lg:"34px"},fontWeight:400,letterSpacing:"-0.025em",lineHeight:"1.35",textWrap:"balance",color:"site.fg.strong",children:a.quote}),e.jsxs(m,{as:"figcaption",fontSize:"16px",lineHeight:"1.5",children:[e.jsx(g,{color:"site.fg.strong",fontWeight:500,children:a.role}),e.jsxs(g,{color:"site.fg.muted",fontSize:"15px",children:[a.size," ",a.firm]})]})]},a.role))}),e.jsx(m,{display:"flex",justifyContent:"center",role:"group","aria-label":"Choose a quote",children:O.map((a,r)=>e.jsx(E.button,{type:"button","aria-label":`Quote ${r+1} of ${O.length}`,"aria-current":r===n||void 0,onClick:()=>t(r),w:"40px",h:"44px",display:"grid",placeItems:"center",cursor:"pointer",color:r===n?"site.fg.strong":"#c4c8cd",_hover:{color:"site.fg.strong"},_focusVisible:{outline:"2px solid",outlineColor:"site.fg.strong"},transition:"color 200ms",_motionReduce:{transition:"none"},_before:{content:'""',width:"30px",height:"2px",borderRadius:"4px",bg:"currentColor"}},a.role))})]})},ue=n=>{const t=H(),[a,r]=f.useState(!1),[u,i]=f.useState(!1);return f.useEffect(()=>{if(!n.current||t)return;const p=new IntersectionObserver(([o])=>i(o.isIntersecting));return p.observe(n.current),()=>p.disconnect()},[n,t]),{running:u&&!a&&!t,reduced:t,paused:a,setPaused:r}},fe=({paused:n,onToggle:t})=>e.jsx(m,{as:"button","aria-label":n?"Play background animation":"Pause background animation",onClick:t,position:"absolute",bottom:"16px",right:"gutter",display:"grid",placeItems:"center",w:"36px",h:"36px",color:"white",borderRadius:"full",border:"1px solid rgba(255,255,255,.45)",_hover:{bg:"whiteAlpha.200"},cursor:"pointer",children:n?e.jsx(J,{size:14,"aria-hidden":!0}):e.jsx(Y,{size:14,"aria-hidden":!0})}),me=`
const float PI = 3.14159265;
const float TAU = 2. * PI;
const float JOIN_AT = .847;

float pulse(float x) {
  return exp(-x * x);
}

float soften(float u) {
  return u * (.22 + .78 * smoothstep(0., .24, u));
}

// The pointer and particles sample the same moving cross section.
struct Strand {
  float center;
  float width;
  float scatter;
  float twist;
};

Strand strand(float t, float band) {
  float breathe = .54 * sin(time * .14);
  float center = .506 + .094 * sin(7.88 * t + .99 + breathe)
                      + .036 * sin(13.8 * t - .48 - .64 * breathe);
  if (t >= JOIN_AT) {
    // All four bands leave the same point as a single ribbon.
    float exitT = (t - JOIN_AT) / (1. - JOIN_AT);
    float width = .104 * soften(pow(exitT, .95));
    float twist = .3 + 1.3 * exitT + .24 * sin(time * .20);
    return Strand(center, width, 0., twist);
  }

  // Give the loose input dots room to settle before narrowing the bands.
  float settle = smoothstep(.012, .424, t);
  float scatter = .67 * pow(max(0., 1. - settle), 1.25);
  float taper = soften(cos(.5 * PI * clamp((t - .48) / (JOIN_AT - .48), 0., 1.)));
  float gap = .179 + .009 * sin(6.1 * t + time * .27);
  float drift = .015 * cos(6.7 * t + .48 * band + time * .22);
  center = mix(.50, center + (band * gap + drift + .041) * taper, smoothstep(.005, .349, t));
  float twist = 9.85 * t + .40 * band + time * .25 - 2.28 + .18 * sin(.23 * time + band);
  return Strand(center, .078 * taper, scatter, twist);
}

void main() {
  uint id = uint(gl_VertexID);
  uint seed = id * 11u;
  float start = randomAt(seed + 1u);
  float density = randomAt(seed + 2u);
  float drift = randomAt(seed + 3u);
  float shade = randomAt(seed + 4u);
  float jitter = randomAt(seed + 5u) + randomAt(seed + 6u) + randomAt(seed + 7u) - 1.5;
  float glint = randomAt(seed + 8u);
  float tint = randomAt(seed + 9u);
  float weight = randomAt(seed + 10u);

  // Four bands, each with 16 lanes of 100 dots. Give each lane a stable speed.
  float band = float(id % 4u) - 1.5;
  float lane = float((id / 4u) % 16u);
  float unit = 2. * (lane + .31 * (glint - .5)) / 15. - 1.;
  float row = randomAt((id % 64u) + 1973u);
  float speed = .0325 + .0085 * row;
  float phase = fract((float(id / 64u) + .79 * start + row) / 100. + time * speed);
  float t = phase * 1.024 - .012;

  // On phones the flow rises toward the nav. Crop both ends equally for
  // the dots and the cursor so the highlight stays under the pointer.
  bool phone = viewport.x < 768.;
  vec2 bounds = vec2(viewport.x, artHeight);
  vec2 mouse = pointer.xy / bounds;
  float aim = phone ? 1. - mouse.y : mouse.x;
  float crossAim = phone ? mouse.x : mouse.y;
  if (phone) {
    t = mix(.09, .976, t);
    aim = mix(.09, .976, aim);
  }

  Strand path = strand(t, band);
  float depth = unit * cos(path.twist);
  float skew = .085 * unit * unit * cos(2. * path.twist) + .137 * (shade - .5);
  float fold = unit * (.88 * sin(path.twist) + .12) + skew + .046 * (tint - .5);
  float lift = .13 * sin(2.9 * time * .18 + drift * TAU + band * .61);
  float aligned = path.center + path.width * fold;
  float y = aligned + path.scatter * (jitter + lift);

  // Light the selected band along its length and pull loose dots into it locally.
  float lens = pointer.z * smoothstep(-.1, .045, aim) * (1. - smoothstep(.981, 1.08, aim));
  float trace = 0.;
  if (lens > 0.) {
    Strand profile = strand(aim, band);
    float selected = pulse((crossAim - profile.center) / (.04 + profile.width * .59)) * lens;
    float local = lens * pulse((t - aim) / .14) * pulse((y - crossAim) / .178);
    trace = clamp(.80 * selected + .60 * local, 0., 1.);
    y = mix(y, aligned, .88 * local);
  }
  vec2 pos = phone ? vec2(y, 1. - (t - .09) / .886) : vec2(t, y);

  float focus = t >= JOIN_AT ? 1. - smoothstep(.848, .874, t) : smoothstep(.81, JOIN_AT, t);
  float settled = 1. - smoothstep(.02, .24, path.scatter);
  float gleam = pow(.5 + .5 * cos(2. * TAU * (t - .078 * time) + band * .49), 8.);
  float flicker = .5 + .5 * cos(weight * TAU + time * .71);
  float bright = .12 + .25 * shade + .35 * settled + .19 * depth + .26 * gleam + .24 * focus;
  vec3 blue = mix(scatterBlue * .88, curveBlue, clamp(bright, 0., 1.));
  blue = mix(blue, hoverBlue, clamp(.25 * gleam + .74 * trace + .54 * focus, 0., 1.));
  float alpha = .51 + .36 * tint + .07 * flicker + .18 * gleam + .23 * trace + .20 * focus;
  alpha *= 1. - .26 * lens * (1. - trace) * settled;

  // Thin the same subset of dots as the ribbons converge to avoid a solid line.
  float share = mix(1. - .145 * settled, .30, smoothstep(.81, .876, t)) - .065 * focus;
  alpha *= mix(.09, 1., smoothstep(density - .11, density + .11, max(.12, share)));
  float edge = smoothstep(.005, .112, pos.y) * (1. - smoothstep(.872, .99, pos.y));
  if (phone) edge *= smoothstep(0., .1, pos.x) * (1. - smoothstep(.9, 1., pos.x));
  float scale = clamp(min(bounds.x / 1350., bounds.y / 580.), .63, 1.28);
  float size = 1.04 + .49 * weight + .46 * pow(glint, 6.) + .18 * depth + .25 * gleam + .36 * trace;
  radius = scale * size * pixelRatio;
  gl_PointSize = radius * 2. + 1.;
  pigment = vec4(blue / 255., min(1., alpha) * edge);
  gl_Position = vec4(pos * bounds / viewport * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
}
`,he=`#version 300 es
precision highp float;
in vec4 pigment;
in float radius;
out vec4 color;

void main() {
  float distanceToCenter = length(gl_PointCoord - .5) * (2. * radius + 1.);
  // Inset the antialiased edge slightly to keep the smallest dots crisp.
  float alpha = pigment.a * clamp(radius + .41 - distanceToCenter, 0., 1.);
  color = vec4(pigment.rgb * alpha, alpha);
}
`,ge=`#version 300 es
precision highp float;

uniform vec2 viewport;
uniform float artHeight;
uniform vec3 scatterBlue;
uniform vec3 curveBlue;
uniform vec3 hoverBlue;
uniform float pixelRatio;
uniform float time;
uniform vec3 pointer; // canvas x, y and eased strength
out vec4 pigment;
out float radius;

// Index into Mulberry32 directly so a dot keeps its speed and lane on resize.
float randomAt(uint index) {
  uint n = 4242u + 0x6d2b79f5u * (index + 1u);
  n = (n ^ (n >> 15u)) * (n | 1u);
  n ^= n + (n ^ (n >> 7u)) * (n | 61u);
  return float(n ^ (n >> 14u)) / 4294967296.;
}
`,xe=n=>{const t=n.getContext("webgl2",{antialias:!1});if(!t)return;const a=t.createProgram();if(!a)return;const r=ge+me,u=6400;for(const[c,h]of[[t.VERTEX_SHADER,r],[t.FRAGMENT_SHADER,he]]){const w=t.createShader(c);if(!w)break;t.shaderSource(w,h),t.compileShader(w),t.attachShader(a,w),t.deleteShader(w)}if(t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS)){t.deleteProgram(a);return}t.useProgram(a),t.enable(t.BLEND),t.blendEquation(t.MAX);const i=c=>t.getUniformLocation(a,c),p=c=>ie(c).slice(0,3);t.uniform3fv(i("scatterBlue"),p(L.rengo500)),t.uniform3fv(i("curveBlue"),p(L.rengo400)),t.uniform3fv(i("hoverBlue"),p(L.sky));const o=i("time"),s=i("pointer");let l=0,d,x=0,S=0,y=0;const k=c=>{const h=n.getBoundingClientRect();d={x:c.clientX-h.left,y:c.clientY-h.top},y===0&&(x=d.x,S=d.y)},b=()=>{d=void 0},C=c=>{l+=c,d&&(x+=(d.x-x)*c*7,S+=(d.y-S)*c*7),y+=((d?1:0)-y)*c*4,t.clear(t.COLOR_BUFFER_BIT),t.uniform1f(o,l),t.uniform3f(s,x,S,y),t.drawArrays(t.POINTS,0,u)},v=n.closest("section"),j=v==null?void 0:v.querySelector("h1"),N=()=>{const{width:c,height:h,top:w}=n.getBoundingClientRect();if(!c||!h)return;const A=j==null?void 0:j.getBoundingClientRect(),V=A?A.top-w:h,P=Math.min(window.devicePixelRatio,2),W=Math.round(c*P),D=Math.round(h*P);n.width!==W&&(n.width=W),n.height!==D&&(n.height=D),t.viewport(0,0,n.width,n.height),t.uniform2f(i("viewport"),c,h),t.uniform1f(i("artHeight"),Math.max(1,V)),t.uniform1f(i("pixelRatio"),P),b(),y=0,C(0)},z=new ResizeObserver(N);return z.observe(n),j!=null&&j.parentElement&&z.observe(j.parentElement),N(),{play:()=>{if(!v)return;v.addEventListener("pointermove",k,{passive:!0}),v.addEventListener("pointerleave",b),v.addEventListener("pointercancel",b),window.addEventListener("blur",b),document.addEventListener("visibilitychange",b);let c,h=performance.now();const w=A=>{C(Math.min(.05,Math.max(0,(A-h)/1e3))),h=A,c=requestAnimationFrame(w)};return c=requestAnimationFrame(w),()=>{cancelAnimationFrame(c),v.removeEventListener("pointermove",k),v.removeEventListener("pointerleave",b),v.removeEventListener("pointercancel",b),window.removeEventListener("blur",b),document.removeEventListener("visibilitychange",b),b()}},still:()=>{l=0,y=0,C(0)},dispose:()=>{z.disconnect(),t.deleteProgram(a)}}},be=()=>{const n=f.useRef(null),t=f.useRef(),[a,r]=f.useState(!1),{running:u,paused:i,setPaused:p,reduced:o}=ue(n);return f.useEffect(()=>{const s=n.current;if(!s||a)return;const l=xe(s);if(!l){r(!0);return}t.current=l;const d=()=>r(!0);return s.addEventListener("webglcontextlost",d),()=>{s.removeEventListener("webglcontextlost",d),l.dispose(),t.current=void 0}},[a]),f.useEffect(()=>{var s,l;if(o)(s=t.current)==null||s.still();else if(u&&!a)return(l=t.current)==null?void 0:l.play()},[u,o,a]),e.jsxs(e.Fragment,{children:[e.jsx(m,{position:"absolute",zIndex:"-1",inset:"0",top:`${B}px`,pointerEvents:"none","aria-hidden":!0,css:{maskImage:{base:"linear-gradient(black min(39%, 100% - 330px), transparent min(70%, 100% - 280px))",md:"linear-gradient(black 60%, transparent 80%)",lg:"linear-gradient(black 65%, transparent 85%)"}},children:a?e.jsx(ee,{}):e.jsx(F,{ref:n})}),!a&&!o&&e.jsx(fe,{paused:i,onToggle:()=>p(!i)})]})},ve="Accelerating enterprise transformation through AI",we=()=>e.jsxs(m,{as:"section","data-nav-dark":"",position:"relative",overflow:"hidden",minH:"100svh",pt:{base:`${B+200}px`,lg:`${B+280}px`},display:"flex",flexDirection:"column",justifyContent:"flex-end",bg:T,isolation:"isolate",children:[e.jsx(be,{}),e.jsxs(I,{as:"div",rhythm:"none",display:"grid",gridTemplateColumns:{md:"repeat(8, minmax(0, 1fr))",lg:"repeat(12, minmax(0, 1fr))"},columnGap:"20px",rowGap:"24px",alignItems:"center",pt:"24px",pb:{base:"56px",lg:"94px"},children:[e.jsx(g,{as:"h1",...q,fontSize:{base:"clamp(26px, calc(8.8vw - 3px), 36px)",lg:"min(56px, 4vw)"},textWrap:"balance",color:"white",gridColumn:{md:"1 / span 6"},children:ve}),e.jsxs(m,{display:"flex",flexDirection:"column",gridColumn:{md:"1 / span 6",lg:"8 / span 5"},justifySelf:{lg:"end"},alignItems:"flex-start",gap:"16px",children:[e.jsxs(g,{textStyle:"body.md",fontSize:"18px",lineHeight:"28px",letterSpacing:"normal",color:"white",w:"full",children:["Rengo helps organizations realize the full"," ",e.jsx(m,{as:"span",display:"block",children:"potential of AI"})]}),e.jsx($,{tone:"light",href:te,children:"Book a call"})]})]})]}),ye=[{title:"Operational Value Creation",photo:R.valueCreation},{title:"Portfolio Management",photo:R.portfolioManagement},{title:"Investor Relations",photo:R.investorRelations},{title:"Legal & Compliance",photo:R.legalCompliance}],je=()=>{const n=f.useRef(null),[t,a]=f.useState(!0),[r,u]=f.useState(!1),i=H();f.useEffect(()=>{const o=n.current;if(!o)return;const s=()=>{a(o.scrollLeft<=1),u(o.scrollLeft+o.clientWidth>=o.scrollWidth-1)},l=new ResizeObserver(s);return l.observe(o),o.addEventListener("scroll",s),()=>{l.disconnect(),o.removeEventListener("scroll",s)}},[]);const p=o=>{const s=n.current;if(!s)return;const[l,d]=s.children,x=d.getBoundingClientRect().left-l.getBoundingClientRect().left;s.scrollBy({left:o*x,behavior:i?"instant":"smooth"})};return f.useEffect(()=>{if(i||!n.current)return;const o=new IntersectionObserver(s=>{let l=0;for(const{target:d,isIntersecting:x}of s)x&&(o.unobserve(d),d.animate([{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"translateY(0)"}],{duration:650,delay:l,easing:"ease-out",fill:"backwards"}),l+=90)});for(const s of n.current.children)o.observe(s);return()=>o.disconnect()},[i]),e.jsxs(I,{bg:"site.bg.surface",pb:"0",children:[e.jsxs(m,{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"12px",children:[e.jsx(g,{as:"h2",...G,maxW:"full",textWrap:"nowrap",fontSize:{base:"clamp(15px, 5vw, 32px)",lg:"40px"},color:"site.fg.strong",children:"Bringing AI to the heart of your business"}),e.jsx(m,{display:"flex",ml:"auto",gap:"8px",children:[{label:"Previous solution",icon:X,direction:-1,disabled:t},{label:"Next solution",icon:K,direction:1,disabled:r}].map(({label:o,icon:s,direction:l,disabled:d})=>e.jsx(E.button,{type:"button","aria-label":o,disabled:d,onClick:()=>p(l),boxSize:"40px",borderRadius:"full",display:"grid",placeItems:"center",bg:"site.bg.footer",color:"site.fg",cursor:"pointer",_disabled:{opacity:.35,cursor:"default"},children:e.jsx(s,{size:19,strokeWidth:1.5,"aria-hidden":!0})},o))})]}),e.jsx(E.ul,{ref:n,display:"flex",overflowX:"auto",scrollSnapType:"x mandatory",css:{scrollbarWidth:"none"},mt:{base:"16px",md:"40px"},gap:"gridGutter",children:ye.map(({title:o,photo:s})=>e.jsxs(m,{as:"li",isolation:"isolate",position:"relative",overflow:"hidden",borderRadius:"10px",flex:"none",w:"min(92%, clamp(330px, 34vw, 480px))",aspectRatio:1,scrollSnapAlign:"start",display:"flex",alignItems:"flex-end",children:[e.jsx(le,{photo:s,loading:"lazy",behindTitle:!0}),e.jsx(g,{as:"h3",position:"relative",w:"full",pt:"96px",px:"24px",pb:"24px",bgImage:`linear-gradient(transparent, ${T}3d 65%, ${T}78)`,...U,fontSize:{base:"22px",lg:"clamp(22px, 2vw, 28px)"},textWrap:"balance",color:"site.fg.onDark",children:o})]},s.src))})]})},Se=E(Z),Ae=[{title:"Data Intelligence Platform",description:"A secure foundation for your data",action:"Explore the platform",hash:"",photo:"investor-relations",background:"#131e31",scale:"scale(3, 1.12)"},{title:"Applied AI",description:"Hands-on expertise from strategy through deployment",action:"How we work",hash:"#how-we-work",photo:"legal-compliance",background:"#1c232b",scale:"scale(1.08)"}],Ie=({offering:n,index:t})=>{const{title:a,description:r,action:u,hash:i,photo:p,background:o,scale:s}=n,l=f.useRef(null),d=ne((x,S,y)=>{if(!l.current)return;const k=l.current.offsetTop-10;de(x,S,Math.min(k,y*.63),t)});return e.jsxs(Se,{to:{pathname:oe({}).platform({}).$,hash:i},position:"relative",isolation:"isolate",overflow:"hidden",borderRadius:"12px",bg:o,color:"site.fg.onDark",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-end",textAlign:"center",containerType:"inline-size",px:{base:"16px",lg:"24px"},pb:{base:"32px",lg:"clamp(44px, 4vw, 64px)"},minH:{base:"380px",lg:"clamp(440px, 42vw, 600px)"},css:{"&:is(:hover, :focus-visible) canvas":{opacity:1,filter:"brightness(1.24)"}},_focusVisible:{outline:"2px solid",outlineOffset:"4px",outlineColor:"site.fg.strong"},children:[e.jsx(m,{position:"absolute",inset:"0",zIndex:"-1",backgroundImage:`url(/img/rebrand/use-case-${p}.webp)`,backgroundSize:"cover",backgroundPosition:"center top",filter:"blur(20px) saturate(0.59)",opacity:.36,transform:s,css:{maskImage:"linear-gradient(180deg, black 18%, rgba(0,0,0,0.2) 48%, transparent 78%)"}}),e.jsx(ce,{}),e.jsx(F,{ref:d,pointerEvents:"none",opacity:.87,transition:"opacity 350ms, filter 350ms",_motionReduce:{transition:"none"}}),e.jsx(g,{ref:l,position:"relative",as:"h3",...U,fontSize:{base:"min(8.5cqw, 26px)",lg:"min(8.5cqw, 28px)"},whiteSpace:"nowrap",children:a}),e.jsx(g,{position:"relative",mt:"12px",minH:{md:"2lh",lg:"auto"},fontSize:"16px",lineHeight:"25px",textWrap:"balance",children:r}),e.jsx($,{embedded:!0,tone:"light",mt:{base:"20px",lg:"28px"},children:u})]})},ke=()=>e.jsxs(I,{rhythm:"compact","data-nav-dark":"",bg:T,children:[e.jsx(g,{as:"h2",...G,maxW:"full",fontSize:{base:"clamp(15px, 5vw, 32px)",lg:"40px"},color:"site.fg.onDark",children:"Our technology and expertise"}),e.jsx(Q,{columns:{base:1,md:2},gap:"gridGutter",mt:{base:"16px",md:"40px"},children:Ae.map((n,t)=>e.jsx(Ie,{offering:n,index:t},n.title))})]}),M="We combine our platform, engineering, and strategic expertise to change the economics of how organizations operate",Re=()=>{const n=_.useRef(null),t=H();_.useEffect(()=>{const r=n.current;if(!r||t)return;const u=new IntersectionObserver(([i])=>{i.isIntersecting&&r.querySelectorAll("[data-letter]").forEach((p,o)=>{const s=Math.sin(o*12.9898+78.233)*43758.5453;p.animate([{opacity:0},{opacity:1}],{duration:600,delay:(s-Math.floor(s))*900,easing:"cubic-bezier(0.16, 1, 0.3, 1)",fill:"backwards"})})});return u.observe(r),()=>u.disconnect()},[t]);const a=r=>t?r:r.split(" ").map((u,i)=>e.jsxs(_.Fragment,{children:[i>0&&" ",e.jsx("span",{"aria-hidden":!0,style:{whiteSpace:"nowrap"},children:[...u].map((p,o)=>e.jsx("span",{"data-letter":!0,children:p},o))})]},i));return e.jsx(I,{display:"grid",placeItems:"center",minH:re,children:e.jsx(g,{as:"h2",ref:n,"aria-label":M,...q,fontSize:{base:"1.75rem",md:"2.25rem",lg:"2.75rem"},lineHeight:"1.18",color:"site.fg.strong",textWrap:"balance",textAlign:"center",maxW:{md:"75%",lg:"66.667%"},children:a(M)})})},_e=()=>e.jsxs(m,{bg:"site.bg.page",children:[e.jsx(ae,{overlay:!0,darkHero:!0}),e.jsxs(m,{as:"main",id:"main",children:[e.jsx(we,{}),e.jsx(je,{}),e.jsx(Re,{}),e.jsx(ke,{}),e.jsx(pe,{})]}),e.jsx(se,{})]});export{_e as LandingPage};
//# sourceMappingURL=landing-page-DpW7hEjV.js.map
