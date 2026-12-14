import{r as g,j as f,B as H,a5 as C,a6 as O}from"./react-vendor-DU-8Th6n.js";import{u as M,N as D,B as U,A as J,v as j}from"./index-AwU2z9cY.js";import{ag as Y}from"./vendor-BYB-K53G.js";const q=t=>{const a=M(),[e,o]=g.useState(!1),[d,x]=g.useState(!1);return g.useEffect(()=>{if(!t.current||a)return;const v=new IntersectionObserver(([s])=>x(s.isIntersecting));return v.observe(t.current),()=>v.disconnect()},[t,a]),{running:d&&!e&&!a,reduced:a,paused:e,setPaused:o}},V=({paused:t,onToggle:a})=>f.jsx(H,{as:"button","aria-label":t?"Play background animation":"Pause background animation",onClick:a,position:"absolute",bottom:"16px",right:"gutter",display:"grid",placeItems:"center",w:"36px",h:"36px",color:"white",borderRadius:"full",border:"1px solid rgba(255,255,255,.45)",_hover:{bg:"whiteAlpha.200"},cursor:"pointer",children:t?f.jsx(C,{size:14,"aria-hidden":!0}):f.jsx(O,{size:14,"aria-hidden":!0})}),X=`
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
`,G=`
uniform bool beside;
uniform vec3 copyBox; // right, top and bottom of the desktop text in canvas pixels

const float PI = 3.14159265;
const float TAU = 2. * PI;
const vec3 ENTRY = vec3(-.545, .126, 0.);
const float FEED = .167;

mat2 rotation(float angle) {
  return mat2(cos(angle), sin(angle), -sin(angle), cos(angle));
}

float pulse(float x) {
  return exp(-x * x);
}

// The strip makes a half twist in one revolution. The first part of the
// path curves from the stationary entry point to the moving lower edge.
vec3 orbit(float u, float v, vec2 tilt) {
  float angle = 2.25 - TAU * max(0., (u - FEED) / .808);
  float twist = angle * .5 + .94 + .31 * sin(.24 * time);
  float width = v * (.267 + .041 * cos(2. * angle + .39));
  float r = .344 + width * cos(twist);
  vec3 p = vec3(r * cos(angle), r * sin(angle),
                .036 * sin(2. * angle - .45) + width * sin(twist));
  p.xz = rotation(-.069 + .35 * tilt.x + .105 * sin(.16 * time)) * p.xz;
  p.yz = rotation(.725 + .056 * cos(.22 * time) - .36 * tilt.y) * p.yz;
  p.xy = rotation(-.53) * p.xy;

  if (u < FEED) {
    float t = u / FEED;
    vec3 c1 = vec3(-.385, .112, 0.);
    vec3 c2 = p - vec3(.136, .023 + v * .082, .06);
    p = ENTRY * pow(1. - t, 3.) + 3. * c1 * t * (1. - t) * (1. - t)
      + 3. * c2 * t * t * (1. - t) + p * t * t * t;
  }
  return p;
}

// Both the incoming dots and the cursor use this cross section (center,
// half-width). Distance is zero at the point where the dots meet.
vec2 stream(float distanceIn, float entryY, vec2 bounds, bool phone) {
  float y = mix(entryY, bounds.y * (.51 + .037 * cos(.16 * time)),
                smoothstep(0., .973, distanceIn));
  if (beside) y += .046 * bounds.y * sin(PI * distanceIn);
  float width = phone
    ? .695 * bounds.y * pow(distanceIn, 1.04)
    : min(.76 * bounds.y, .475 * bounds.x) * pow(distanceIn, 1.10);
  return vec2(y, width);
}

void main() {
  uint id = uint(gl_VertexID);
  uint seed = 11u * id;
  float start = randomAt(seed + 1u);
  float density = randomAt(seed + 2u);
  float drift = randomAt(seed + 3u);
  float shade = randomAt(seed + 4u);
  float jitter = randomAt(seed + 5u);
  float depth = randomAt(seed + 6u);
  float offset = randomAt(seed + 7u);
  float glint = randomAt(seed + 8u);
  float tint = randomAt(seed + 9u);
  float weight = randomAt(seed + 10u);

  // The flow runs left to right on desktop and bottom to top on phones.
  bool phone = viewport.x < 768.;
  vec2 bounds = phone ? vec2(artHeight, viewport.x) : vec2(viewport.x, artHeight);
  vec2 mouse = phone ? vec2(artHeight - pointer.y, pointer.x) : pointer.xy;
  float narrow = 1. - smoothstep(1024., 1190., bounds.x);
  float centerX = beside ? .721 + .027 * narrow + .022 : (phone ? .575 : .682);
  vec2 center = bounds * vec2(centerX, beside ? .485 : .493);
  float span = bounds.x * (beside ? .449 - .051 * narrow : (phone ? .638 : .556));
  vec2 size = vec2(span, phone ? min(1.01 * bounds.y, 1.07 * bounds.x)
                               : min(span, 1.03 * bounds.y));
  float scale = clamp(min(size.x / 624., size.y / 555.), .61, 1.32);
  vec2 entry = center + ENTRY.xy * size;
  // Follow the bottom of the description as its line count changes.
  float drop = beside ? clamp(copyBox.z + clamp(.087 * bounds.y, 42., 90.) - entry.y,
                              0., .132 * bounds.y) : 0.;
  entry.y += drop;

  // 250 dots on each of 48 paths. Each path has its own stable speed.
  uint lane = id % 48u;
  float v = (float(lane) + .6 * (jitter - .5)) / 47. - .5;
  float row = randomAt(lane + 929u);
  float speed = .016 * (.96 + .08 * row);
  float phase = fract((float(id / 48u) + .87 * start + row) / 250. + speed * time);
  float joinAt = phone ? .23 : .354;
  float u = max(0., (phase - joinAt) / (1. - joinAt));
  float inputLane = floor(clamp(v + .5, 0., .999) * 13.) / 6. - 1.;
  float alignment = 0.;
  float travel = 0.;
  float edge = 0.;
  float face = .52;
  float light, opacity;
  vec2 pos;
  if (phase < joinAt) {
    float back = 1. - phase / joinAt;
    vec2 section = stream(back, entry.y, bounds, phone);
    float scatter = 1.16 * (jitter + depth + offset - 1.5)
                  + .14 * sin(.57 * time + drift * TAU);
    float y = section.y * mix(inputLane, scatter, pow(back, .73));
    pos = vec2(mix(entry.x, -.012 * bounds.x, back), section.x + y);
    alignment = section.y * inputLane - y;
    light = .085 + .175 * tint + .33 * (1. - smoothstep(0., .91, back));
    opacity = .5 + .32 * shade;
  } else {
    vec2 cursor = (mouse - center) / size;
    vec2 tilt = cursor * (pointer.z * (1. - smoothstep(.39, .78, length(cursor))));
    vec3 p = orbit(u, v, tilt);
    pos = center + p.xy / (1. - .23 * p.z) * size;
    pos.y += drop * (1. - smoothstep(0., .166, u));
    float loose = smoothstep(0., .052, min(u, 1. - u));
    pos += size * .004 * vec2(density - .5, offset - .5) * loose;
    face = clamp(.52 + p.z * 1.11, 0., 1.);
    edge = smoothstep(.393, .52, abs(v)) * loose;
    travel = pow(.5 + .5 * cos(TAU * (3. * u - time * .103 + v * .21)), 7.);
    light = .16 + .67 * face + .22 * depth + .18 * edge + .26 * travel;
    opacity = .31 + .49 * face + .21 * depth + .14 * travel + .12 * edge;
  }

  // Pull loose dots into lanes near the cursor, then light up the nearest
  // lane all the way around the loop.
  float lens = 0.;
  float trace = 0.;
  if (pointer.z > 0.) {
    vec2 delta = (pos - mouse) / (.22 * min(bounds.x, bounds.y));
    lens = pointer.z * exp(-dot(delta, delta));
    pos.y += alignment * min(1., 1.43 * lens);
    float back = clamp((entry.x - mouse.x) / (entry.x + .012 * bounds.x), 0., 1.);
    vec2 section = stream(back, entry.y, bounds, phone);
    float aim = (mouse.y - section.x) / max(1., section.y);
    trace = pointer.z * smoothstep(.018, .19, back) * pulse((inputLane - aim) / .145);
    trace *= smoothstep(0., .048, phase) * (1. - .56 * smoothstep(.89, 1., phase));
  }
  pos.y += size.y * .0026 * (drift - .5);
  vec2 screen = phone ? vec2(pos.y, artHeight - pos.x) : pos;

  float join = pulse((phase - joinAt) / .010);
  float alpha = opacity + .09 * join + .24 * lens + .26 * trace;
  if (beside) {
    vec2 toText = max(vec2(0.), vec2(screen.x - copyBox.x,
                     max(copyBox.y - screen.y, screen.y - copyBox.z)));
    alpha *= smoothstep(3., mix(48., 31., narrow), length(toText));
  }
  if (phone) {
    alpha *= smoothstep(glint - .12, glint + .12, mix(.46, .84, smoothstep(245., 505., artHeight)));
    alpha *= smoothstep(0., .074, pos.y / bounds.y) * (1. - smoothstep(.926, 1., pos.y / bounds.y));
  }
  // Thin overlapping paths and fade out before a dot returns to the field.
  float body = smoothstep(joinAt - .036, joinAt + .034, phase) * (1. - smoothstep(.975, 1.02, phase));
  float incoming = smoothstep(.04, .21, phase) * (1. - smoothstep(.25, .34, phase));
  float keep = mix(.91, .79, body) - .23 * join - .14 * incoming;
  alpha *= mix(.08, 1., smoothstep(density - .09, density + .09, keep));
  alpha *= 1. - smoothstep(.948, 1., u);
  alpha *= smoothstep(.002, .085, screen.y / artHeight) * (1. - smoothstep(.91, .997, screen.y / artHeight));

  vec3 blue = mix(scatterBlue * .88, curveBlue, clamp(light + .25 * join, 0., 1.));
  blue = mix(blue, hoverBlue, clamp(.25 * edge + .23 * travel + .52 * join + .75 * lens + .74 * trace, 0., 1.));
  radius = (1.008 + .487 * weight + .43 * pow(glint, 6.) + .10 * face * body
           + .14 * travel + .18 * edge + .32 * lens + .34 * trace) * scale * pixelRatio;
  gl_PointSize = 2. * radius + 1.;
  pigment = vec4(blue / 255., clamp(alpha, 0., 1.));
  gl_Position = vec4(screen / viewport * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
}
`,K=`#version 300 es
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
`,$=`#version 300 es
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
`,Q=(t,a)=>{const e=t.getContext("webgl2",{antialias:!1});if(!e)return;const o=e.createProgram();if(!o)return;const d=a==="platform",x=$+(d?G:X),v=d?12e3:6400;for(const[n,i]of[[e.VERTEX_SHADER,x],[e.FRAGMENT_SHADER,K]]){const r=e.createShader(n);if(!r)break;e.shaderSource(r,i),e.compileShader(r),e.attachShader(o,r),e.deleteShader(r)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)){e.deleteProgram(o);return}e.useProgram(o),e.enable(e.BLEND),e.blendEquation(e.MAX);const s=n=>e.getUniformLocation(o,n),b=n=>Y(n).slice(0,3);e.uniform3fv(s("scatterBlue"),b(j.rengo500)),e.uniform3fv(s("curveBlue"),b(j.rengo400)),e.uniform3fv(s("hoverBlue"),b(j.sky));const u=s("time"),m=s("pointer");let y=0,h,E=0,T=0,w=0;const R=n=>{const i=t.getBoundingClientRect();h={x:n.clientX-i.left,y:n.clientY-i.top},w===0&&(E=h.x,T=h.y)},c=()=>{h=void 0},z=n=>{y+=n,h&&(E+=(h.x-E)*n*7,T+=(h.y-T)*n*7),w+=((h?1:0)-w)*n*4,e.clear(e.COLOR_BUFFER_BIT),e.uniform1f(u,y),e.uniform3f(m,E,T,w),e.drawArrays(e.POINTS,0,v)},p=t.closest("section"),l=p==null?void 0:p.querySelector("h1"),S=()=>{const{width:n,height:i,top:r,left:k}=t.getBoundingClientRect();if(!n||!i)return;const B=d&&n>=1024,A=l==null?void 0:l.getBoundingClientRect(),N=!B&&A?A.top-r:i,P=Math.min(window.devicePixelRatio,2),L=Math.round(n*P),_=Math.round(i*P);if(t.width!==L&&(t.width=L),t.height!==_&&(t.height=_),e.viewport(0,0,t.width,t.height),e.uniform2f(s("viewport"),n,i),e.uniform1f(s("artHeight"),Math.max(1,N)),d&&(e.uniform1i(s("beside"),B?1:0),B&&A&&(l!=null&&l.parentElement))){const F=l.parentElement.getBoundingClientRect();e.uniform3f(s("copyBox"),A.right-k,A.top-r,F.bottom-r)}e.uniform1f(s("pixelRatio"),P),c(),w=0,z(0)},I=new ResizeObserver(S);return I.observe(t),l!=null&&l.parentElement&&I.observe(l.parentElement),S(),{play:()=>{if(!p)return;p.addEventListener("pointermove",R,{passive:!0}),p.addEventListener("pointerleave",c),p.addEventListener("pointercancel",c),window.addEventListener("blur",c),document.addEventListener("visibilitychange",c);let n,i=performance.now();const r=k=>{z(Math.min(.05,Math.max(0,(k-i)/1e3))),i=k,n=requestAnimationFrame(r)};return n=requestAnimationFrame(r),()=>{cancelAnimationFrame(n),p.removeEventListener("pointermove",R),p.removeEventListener("pointerleave",c),p.removeEventListener("pointercancel",c),window.removeEventListener("blur",c),document.removeEventListener("visibilitychange",c),c()}},still:()=>{y=0,w=0,z(0)},dispose:()=>{I.disconnect(),e.deleteProgram(o)}}},te=({variant:t})=>{const a=g.useRef(null),e=g.useRef(),[o,d]=g.useState(!1),{running:x,paused:v,setPaused:s,reduced:b}=q(a);return g.useEffect(()=>{const u=a.current;if(!u||o)return;const m=Q(u,t);if(!m){d(!0);return}e.current=m;const y=()=>d(!0);return u.addEventListener("webglcontextlost",y),()=>{u.removeEventListener("webglcontextlost",y),m.dispose(),e.current=void 0}},[o,t]),g.useEffect(()=>{var u,m;if(b)(u=e.current)==null||u.still();else if(x&&!o)return(m=e.current)==null?void 0:m.play()},[x,b,o,t]),f.jsxs(f.Fragment,{children:[f.jsx(H,{position:"absolute",zIndex:"-1",inset:"0",top:`${D}px`,pointerEvents:"none","aria-hidden":!0,css:{maskImage:{base:"linear-gradient(black min(39%, 100% - 330px), transparent min(70%, 100% - 280px))",md:"linear-gradient(black 60%, transparent 80%)",lg:t==="landing"?"linear-gradient(black 65%, transparent 85%)":"radial-gradient(ellipse 55% 24% at 18% 48%, transparent 38%, black 85%)"}},children:o?f.jsx(U,{}):f.jsx(J,{ref:a})}),!o&&!b&&f.jsx(V,{paused:v,onToggle:()=>s(!v)})]})};export{te as H};
//# sourceMappingURL=hero-particles-B6J-a1sw.js.map
