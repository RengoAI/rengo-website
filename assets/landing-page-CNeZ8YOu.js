import{r as m,j as e,B as u,T as g,b as R,a3 as $,A as U,a4 as G,L as J,R as L}from"./react-vendor-rs9j78We.js";import{S as C,t as N,N as O,v as V,C as D,d as P,I as M,D as Y,o as F,w as X,a as q,k as _,u as K,b as Q,r as Z,e as ee,f as te,l as ne}from"./index-B0oDevZr.js";import{ag as oe}from"./vendor-DaVEKOiW.js";import{P as ae}from"./photo-finish-C5QgJiWE.js";import{d as ie}from"./shared-fold-CiD4ohK7.js";const B=[{size:"$3.5B",firm:"mid-market PE firm",quote:"“Everyone has been asking for a single source of truth. Rengo brings it all together, and we're excited to roll it out across the firm.”",role:"Investment Associate"},{size:"$20B+",firm:"real estate fund",quote:"“It was really impressive how quickly you were able to adapt and add new features within the system. Once I gave you access to some of our high-level data, you could turn around, understand it, and funnel it in pretty quickly.”",role:"VP of Data & AI Strategy"},{size:"$1B",firm:"growth equity fund",quote:"“Rengo has evolved tremendously in just a few months. Being able to centralize our portfolio data, recall every deal we've evaluated, and make that knowledge instantly accessible across the team is incredibly powerful and something we're genuinely excited about.”",role:"Senior Associate"}],se=()=>{const[n,t]=m.useState(0);return e.jsxs(C,{"aria-label":"What our customers say","aria-roledescription":"carousel",rhythm:"none",bg:"white",textAlign:"center",py:{base:"40px",md:"48px"},minH:{base:"500px",lg:"600px"},display:"grid",alignContent:"center",alignItems:"center",gap:"18px",children:[e.jsx(u,{display:"grid",justifySelf:"center",maxW:"880px","aria-live":"polite","aria-atomic":"true",children:B.map((a,i)=>e.jsxs(u,{as:"figure",gridArea:"1 / 1",display:"grid",gridTemplateRows:"1fr auto",alignItems:"center",gap:"32px","aria-hidden":i!==n,visibility:i===n?"visible":"hidden",opacity:i===n?1:0,transition:i===n?"opacity 280ms ease 130ms":"opacity 130ms ease, visibility 0s 130ms",_motionReduce:{transition:"none"},children:[e.jsx(g,{as:"blockquote",transform:i===n?"none":"translateY(6px)",transition:i===n?"transform 320ms ease-out 130ms":"transform 0s 130ms",_motionReduce:{transition:"none",transform:"none"},textStyle:"site.quote",textWrap:"balance",color:"site.fg.strong",children:a.quote}),e.jsxs(u,{as:"figcaption",fontSize:"16px",lineHeight:"1.5",children:[e.jsx(g,{color:"site.fg.strong",fontWeight:500,children:a.role}),e.jsxs(g,{color:"site.fg.muted",fontSize:"14px",children:[a.size," ",a.firm]})]})]},a.role))}),e.jsx(u,{display:"flex",justifyContent:"center",role:"group","aria-label":"Choose a quote",children:B.map((a,i)=>e.jsx(R.button,{type:"button","aria-label":`Quote ${i+1} of ${B.length}`,"aria-current":i===n||void 0,onClick:()=>t(i),w:"40px",h:"44px",display:"grid",placeItems:"center",cursor:"pointer",color:i===n?"site.fg.strong":"site.border.control",_hover:{color:"site.fg.strong"},_focusVisible:{outline:"2px solid",outlineColor:"site.fg.strong"},transition:"color 200ms",_motionReduce:{transition:"none"},_before:{content:'""',width:"30px",height:"2px",borderRadius:"4px",bg:"currentColor"}},a.role))})]})},re=`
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

Strand strand(float t, float band, float compact) {
  // Extend the loose dots without moving the join or changing horizontal speed.
  t -= .12 * smoothstep(0., .37, t) * (1. - smoothstep(.37, JOIN_AT, t));
  float breathe = .54 * sin(time * .14);
  float center = .506 + mix(.094, .062, compact) * sin(7.88 * t + .99 + breathe)
                      + mix(.036, .008, compact) * sin(13.8 * t - .48 - .64 * breathe);
  if (t >= JOIN_AT) {
    // All bands leave the same point as a single ribbon.
    float exitT = (t - JOIN_AT) / (1. - JOIN_AT);
    float width = .104 * soften(pow(exitT, .95));
    float twist = .3 + 1.3 * exitT + .24 * sin(time * .20);
    return Strand(center, width, 0., twist);
  }

  // Give the loose input dots room to settle before narrowing the bands.
  float settle = smoothstep(.012, .424, t);
  float scatter = .67 * pow(max(0., 1. - settle), 1.25);
  float startTaper = mix(.48, .35, compact);
  float taper = soften(cos(.5 * PI * clamp((t - startTaper) / (JOIN_AT - startTaper), 0., 1.)));
  float gap = mix(.179, .135, compact) + .009 * sin(6.1 * t + time * .27);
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

  // Tall phone layouts need more horizontal room for each fold to converge.
  vec2 bounds = vec2(viewport.x, min(artHeight, viewport.x * .95));
  float aspect = bounds.x / bounds.y;
  float compact = 1. - smoothstep(1.1, 1.8, aspect);
  float bands = aspect < 1.3 || bounds.y < 220. || bounds.x < 360. ? 2.
              : aspect < 1.8 || bounds.x < 960. ? 3. : 4.;
  float index = float(id % 4u);
  if (index >= bands) {
    gl_Position = vec4(2., 2., 0., 1.);
    return;
  }
  float band = index * 3. / (bands - 1.) - 1.5;
  float lane = float((id / 4u) % 16u);
  float unit = 2. * (lane + .31 * (glint - .5)) / 15. - 1.;
  float row = randomAt((id % 64u) + 1973u);
  float speed = .0325 + .0085 * row;
  float phase = fract((float(id / 64u) + .79 * start + row) / 100. + time * speed);
  float t = phase * 1.024 - .012;

  // Center a horizontal flow in the space above the heading.
  vec2 offset = vec2(0., (artHeight - bounds.y) * .5);
  vec2 mouse = (pointer.xy - offset) / bounds;
  float aim = mouse.x;
  float crossAim = mouse.y;

  Strand path = strand(t, band, compact);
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
    Strand profile = strand(aim, band, compact);
    float selected = pulse((crossAim - profile.center) / (.04 + profile.width * .59)) * lens;
    float local = lens * pulse((t - aim) / .14) * pulse((y - crossAim) / .178);
    trace = clamp(.80 * selected + .60 * local, 0., 1.);
    y = mix(y, aligned, .88 * local);
  }
  vec2 pos = vec2(t, y);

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
  float scale = clamp(min(bounds.x / 1350., bounds.y / 580.), .63, 1.28);
  float size = 1.04 + .49 * weight + .46 * pow(glint, 6.) + .18 * depth + .25 * gleam + .36 * trace;
  radius = scale * size * pixelRatio;
  gl_PointSize = radius * 2. + 1.;
  pigment = vec4(blue / 255., min(1., alpha) * edge);
  gl_Position = vec4((pos * bounds + offset) / viewport * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
}
`,le=`#version 300 es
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
`,ce=`#version 300 es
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
`,de=n=>{const t=n.getContext("webgl2",{antialias:!1});if(!t)return;const a=t.createProgram();if(!a)return;const i=ce+re,f=6400;for(const[l,w]of[[t.VERTEX_SHADER,i],[t.FRAGMENT_SHADER,le]]){const y=t.createShader(l);if(!y)break;t.shaderSource(y,w),t.compileShader(y),t.attachShader(a,y),t.deleteShader(y)}if(t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS)){t.deleteProgram(a);return}t.useProgram(a),t.enable(t.BLEND),t.blendEquation(t.MAX);const s=l=>t.getUniformLocation(a,l),d=l=>oe(l).slice(0,3);t.uniform3fv(s("scatterBlue"),d(P.rengo500)),t.uniform3fv(s("curveBlue"),d(P.rengo400)),t.uniform3fv(s("hoverBlue"),d(P.sky));const o=s("time"),r=s("pointer");let p=0,c,x=0,I=0,b=0;const E=l=>{c&&(x+=(c.x-x)*l*7,I+=(c.y-I)*l*7),b+=((c?1:0)-b)*l*4,b<.001&&!c&&(b=0),t.clear(t.COLOR_BUFFER_BIT),t.uniform1f(o,p),t.uniform3f(r,x,I,b),t.drawArrays(t.POINTS,0,f)},v=n.closest("section"),S=v==null?void 0:v.querySelector("h1"),H=()=>{const{width:l,height:w,top:y}=n.getBoundingClientRect();if(!l||!w)return;const T=S==null?void 0:S.getBoundingClientRect(),j=T?T.top-y:w,k=Math.min(window.devicePixelRatio,2),h=Math.round(l*k),A=Math.round(w*k);n.width!==h&&(n.width=h),n.height!==A&&(n.height=A),t.viewport(0,0,n.width,n.height),t.uniform2f(s("viewport"),l,w),t.uniform1f(s("artHeight"),Math.max(1,j)),t.uniform1f(s("pixelRatio"),k),c=void 0,b=0,E(0)},z=new ResizeObserver(H);return z.observe(n),S!=null&&S.parentElement&&z.observe(S.parentElement),H(),{play:()=>{if(!v)return;let l,w=performance.now();const y=h=>{const A=Math.min(.05,Math.max(0,(h-w)/1e3));w=h,p+=A,E(A),l=requestAnimationFrame(y)},T=h=>{const A=n.getBoundingClientRect();c={x:h.clientX-A.left,y:h.clientY-A.top},b===0&&(x=c.x,I=c.y)},j=()=>{c=void 0},k=new IntersectionObserver(([h])=>{h.isIntersecting&&l===void 0?(w=performance.now(),l=requestAnimationFrame(y)):!h.isIntersecting&&l!==void 0&&(cancelAnimationFrame(l),l=void 0)});return k.observe(n),v.addEventListener("pointermove",T,{passive:!0}),v.addEventListener("pointerleave",j),v.addEventListener("pointercancel",j),window.addEventListener("blur",j),document.addEventListener("visibilitychange",j),()=>{k.disconnect(),l!==void 0&&cancelAnimationFrame(l),v.removeEventListener("pointermove",T),v.removeEventListener("pointerleave",j),v.removeEventListener("pointercancel",j),window.removeEventListener("blur",j),document.removeEventListener("visibilitychange",j),c=void 0}},still:()=>{p=4.5,b=0,E(0)},dispose:()=>{z.disconnect(),t.deleteProgram(a)}}},pe=()=>{const n=m.useRef(null),t=m.useRef(),[a,i]=m.useState(!1),f=N();return m.useEffect(()=>{const s=n.current;if(!s||a)return;const d=de(s);if(!d){i(!0);return}t.current=d;const o=()=>i(!0);return s.addEventListener("webglcontextlost",o),()=>{s.removeEventListener("webglcontextlost",o),d.dispose(),t.current=void 0}},[a]),m.useEffect(()=>{var s,d;if(f)(s=t.current)==null||s.still();else if(!a)return(d=t.current)==null?void 0:d.play()},[f,a]),e.jsx(u,{position:"absolute",zIndex:"-1",inset:"0",top:`${O}px`,pointerEvents:"none","aria-hidden":!0,css:{maskImage:{base:"linear-gradient(black min(39%, 100% - 330px), transparent min(70%, 100% - 280px))",md:"linear-gradient(black 60%, transparent 80%)",lg:"linear-gradient(black 65%, transparent 85%)"}},children:a?e.jsx(V,{}):e.jsx(D,{ref:n})})},ue="Accelerating enterprise transformation through AI",fe=()=>e.jsxs(u,{as:"section","data-nav-dark":"",position:"relative",overflow:"hidden",minH:"100svh",pt:{base:`${O+200}px`,lg:`${O+280}px`},display:"flex",flexDirection:"column",justifyContent:"flex-end",bg:M,isolation:"isolate",children:[e.jsx(pe,{}),e.jsxs(C,{as:"div",rhythm:"none",display:"grid",gridTemplateColumns:{md:"repeat(8, minmax(0, 1fr))",lg:"repeat(12, minmax(0, 1fr))"},columnGap:"20px",rowGap:"24px",alignItems:"center",pt:"24px",pb:{base:"56px",lg:"94px"},children:[e.jsx(g,{as:"h1",...Y,fontSize:{base:"clamp(1.75rem, 8.2vw, 2.25rem)",lg:"min(3.5rem, 4vw)"},textWrap:"balance",color:"white",gridColumn:{md:"1 / span 6"},children:ue}),e.jsxs(u,{display:"flex",flexDirection:"column",gridColumn:{md:"1 / span 6",lg:"8 / span 5"},justifySelf:{lg:"end"},alignItems:"flex-start",gap:"16px",children:[e.jsxs(g,{textStyle:"site.lead",color:"white",w:"full",children:["Rengo helps organizations realize the full"," ",e.jsx(u,{as:"span",display:"block",children:"potential of AI"})]}),e.jsx(F,{tone:"light",href:X,children:"Book a call"})]})]})]}),me=[{title:"Value Creation",photo:_.valueCreation},{title:"Portfolio Management",photo:_.portfolioManagement},{title:"Investor Relations",photo:_.investorRelations},{title:"Legal & Compliance",photo:_.legalCompliance}],he=()=>{const n=m.useRef(null),[t,a]=m.useState(!0),[i,f]=m.useState(!1),s=N();m.useEffect(()=>{const o=n.current;if(!o)return;const r=()=>{a(o.scrollLeft<=1),f(o.scrollLeft+o.clientWidth>=o.scrollWidth-1)},p=new ResizeObserver(r);return p.observe(o),o.addEventListener("scroll",r),()=>{p.disconnect(),o.removeEventListener("scroll",r)}},[]);const d=o=>{const r=n.current;if(!r)return;const[p,c]=r.children,x=c.getBoundingClientRect().left-p.getBoundingClientRect().left;r.scrollBy({left:o*x,behavior:s?"instant":"smooth"})};return m.useEffect(()=>{if(s||!n.current)return;const o=new IntersectionObserver(r=>{let p=0;for(const{target:c,isIntersecting:x}of r)x&&(o.unobserve(c),c.animate([{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"translateY(0)"}],{duration:650,delay:p,easing:"ease-out",fill:"backwards"}),p+=90)});for(const r of n.current.children)o.observe(r);return()=>o.disconnect()},[s]),e.jsxs(C,{bg:"site.bg.surface",pb:"0",children:[e.jsxs(u,{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"12px",children:[e.jsx(g,{as:"h2",...q,maxW:"full",color:"site.fg.strong",children:"Bringing AI to the heart of your business"}),e.jsx(u,{display:"flex",ml:"auto",gap:"8px",children:[{label:"Previous solution",icon:$,direction:-1,disabled:t},{label:"Next solution",icon:U,direction:1,disabled:i}].map(({label:o,icon:r,direction:p,disabled:c})=>e.jsx(R.button,{type:"button","aria-label":o,disabled:c,onClick:()=>d(p),boxSize:"40px",borderRadius:"full",display:"grid",placeItems:"center",bg:"site.bg.footer",color:"site.fg",cursor:"pointer",_disabled:{opacity:.35,cursor:"default"},children:e.jsx(r,{size:19,strokeWidth:1.5,"aria-hidden":!0})},o))})]}),e.jsx(R.ul,{ref:n,display:"flex",overflowX:"auto",scrollSnapType:"x mandatory",css:{scrollbarWidth:"none"},mt:{base:"16px",md:"40px"},gap:"gridGutter",children:me.map(({title:o,photo:r})=>e.jsxs(u,{as:"li",isolation:"isolate",position:"relative",overflow:"hidden",borderRadius:"10px",flex:"none",w:"min(92%, clamp(330px, 34vw, 480px))",minW:"min(100%, 280px)",aspectRatio:1,scrollSnapAlign:"start",children:[e.jsx(R.img,{src:r.src,alt:"",loading:"lazy",position:"absolute",inset:"0",w:"full",h:"full",objectFit:"cover",objectPosition:r.position??"center"}),e.jsx(u,{"aria-hidden":!0,position:"absolute",inset:"0",top:"auto",h:"45%",bgImage:"linear-gradient(180deg, transparent, rgb(44 43 49 / 70%))",pointerEvents:"none"}),e.jsx(g,{as:"h3",position:"absolute",insetInline:"clamp(16px, 50% - 119px, 22px)",bottom:"17px",whiteSpace:"nowrap",fontSize:"24px",fontWeight:400,lineHeight:"1.1",letterSpacing:"-0.44px",color:"site.fg.onDark",children:o})]},r.src))})]})},ge=R(J),xe=[{title:"Data Intelligence Platform",description:"A secure foundation for your data",action:"Explore the platform",hash:"",photo:"investor-relations",background:"#131e31",scale:"scale(3, 1.12)"},{title:"Applied AI",description:"Hands-on expertise from strategy through deployment",action:"How we work",hash:"#how-we-work",photo:"legal-compliance",background:"#1c232b",scale:"scale(1.08)"}],be=({offering:n,index:t})=>{const{title:a,description:i,action:f,hash:s,photo:d,background:o,scale:r}=n,p=m.useRef(null),c=K((x,I,b)=>{if(!p.current)return;const E=p.current.offsetTop-10;ie(x,I,Math.min(E,b*.63),t)});return e.jsxs(ge,{to:{pathname:Z({}).platform({}).$,hash:s},position:"relative",isolation:"isolate",overflow:"hidden",borderRadius:"12px",bg:o,color:"site.fg.onDark",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-end",textAlign:"center",containerType:"inline-size",px:{base:"16px",lg:"24px"},pb:{base:"32px",lg:"clamp(44px, 4vw, 64px)"},minH:{base:"380px",lg:"clamp(440px, 42vw, 600px)"},css:{"&:is(:hover, :focus-visible) canvas":{opacity:1,filter:"brightness(1.24)"}},_focusVisible:{outline:"2px solid",outlineOffset:"4px",outlineColor:"site.fg.strong"},children:[e.jsx(u,{position:"absolute",inset:"0",zIndex:"-1",backgroundImage:`url(/img/rebrand/use-case-${d}.webp)`,backgroundSize:"cover",backgroundPosition:"center top",filter:"blur(20px) saturate(0.59)",opacity:.36,transform:r,css:{maskImage:"linear-gradient(180deg, black 18%, rgba(0,0,0,0.2) 48%, transparent 78%)"}}),e.jsx(ae,{}),e.jsx(D,{ref:c,pointerEvents:"none",opacity:.87,transition:"opacity 350ms, filter 350ms",_motionReduce:{transition:"none"}}),e.jsx(g,{ref:p,position:"relative",as:"h3",...Q,fontSize:{base:"min(8.5cqw, 1.5rem)",lg:"min(8.5cqw, 1.75rem)"},whiteSpace:"nowrap",children:a}),e.jsx(g,{position:"relative",mt:"12px",minH:{md:"2lh",lg:"auto"},fontSize:"16px",lineHeight:"25px",textWrap:"balance",children:i}),e.jsx(F,{embedded:!0,tone:"light",mt:{base:"20px",lg:"28px"},children:f})]})},ve=()=>e.jsxs(C,{rhythm:"compact","data-nav-dark":"",bg:M,children:[e.jsx(g,{as:"h2",...q,maxW:"full",color:"site.fg.onDark",children:"Our technology and expertise"}),e.jsx(G,{columns:{base:1,md:2},gap:"gridGutter",mt:{base:"16px",md:"40px"},children:xe.map((n,t)=>e.jsx(be,{offering:n,index:t},n.title))})]}),W="We combine our platform, engineering, and strategic expertise to change the economics of how organizations operate",we=()=>{const n=L.useRef(null),t=N();L.useEffect(()=>{const i=n.current;if(!i||t)return;const f=new IntersectionObserver(([s])=>{s.isIntersecting&&i.querySelectorAll("[data-letter]").forEach((d,o)=>{const r=Math.sin(o*12.9898+78.233)*43758.5453;d.animate([{opacity:0},{opacity:1}],{duration:600,delay:(r-Math.floor(r))*900,easing:"cubic-bezier(0.16, 1, 0.3, 1)",fill:"backwards"})})});return f.observe(i),()=>f.disconnect()},[t]);const a=i=>t?i:i.split(" ").map((f,s)=>e.jsxs(L.Fragment,{children:[s>0&&" ",e.jsx("span",{"aria-hidden":!0,style:{whiteSpace:"nowrap"},children:[...f].map((d,o)=>e.jsx("span",{"data-letter":!0,children:d},o))})]},s));return e.jsx(C,{display:"grid",placeItems:"center",minH:ne,children:e.jsx(g,{as:"h2",ref:n,"aria-label":W,textStyle:"site.statement",color:"site.fg.strong",textWrap:"balance",textAlign:"center",maxW:{md:"75%",lg:"66.667%"},children:a(W)})})},ke=()=>e.jsxs(u,{bg:"site.bg.page",children:[e.jsx(ee,{overlay:!0,darkHero:!0}),e.jsxs(u,{as:"main",id:"main",children:[e.jsx(fe,{}),e.jsx(he,{}),e.jsx(we,{}),e.jsx(ve,{}),e.jsx(se,{})]}),e.jsx(te,{})]});export{ke as LandingPage};
//# sourceMappingURL=landing-page-CNeZ8YOu.js.map
