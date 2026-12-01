import{r as X,j as wt,g as $t}from"./index-BGINxDFv.js";import{W as jt,h as zt,O as qt,o as Jt,F as Qt,S as Zt,M as eo,p as je,l as to,q as oo,r as no,s as ao,G as so,t as ro,u as Be,n as yt,j as co,H as lo,U as io,V as qe,a as Je,v as uo}from"./three.module-Buakk0e2.js";const k=128,fo=8,Qe=1.5,St=.55,Tt=.9,ze=.32,xe=2.4,ho=10,mo=Math.PI*2,u=(e,o,n)=>Math.min(n,Math.max(o,e)),f=(e,o)=>Number.isFinite(e)?e:o,ie=e=>{const o=u(e,0,1);return o*o*(3-2*o)},K=e=>Math.atan2(Math.sin(e),Math.cos(e)),Fe=(e,o)=>{const n=o*.6;return e<=n?e:n+(o-n)*Math.tanh((e-n)/(o-n))},p=Math.fround,Ze=e=>p(e-Math.floor(e)),Ft=(e,o)=>{let n=Ze(p(p(e)*p(198.75))),c=Ze(p(p(o)*p(743.26)));const l=p(p(n*p(n+p(67.41)))+p(c*p(c+p(67.41))));return n=p(n+l),c=p(c+l),Ze(p(n*c))},Pe=e=>e*Ft(p(e*p(341.7)),p(e*p(527.3))),Ut=(e,o)=>{const n=Math.sin(e*127.1+o*311.7)*43758.5453;return n-Math.floor(n)},po=Array.from({length:k},(e,o)=>Ft(o*2,382.91)),vo=Array.from({length:k},(e,o)=>Pe(p(2+p(p(o*2)*p(.02))))),et=[Pe(4),Pe(5),Pe(6)],go=Array.from({length:k},(e,o)=>Math.floor(Ut(o,1)*3)/2),xo=Array.from({length:k},(e,o)=>(o*.6180339887+.31)%1),Mo=Array.from({length:k},(e,o)=>Ut(o,2)),Ue=new zt,tt=e=>{if(typeof e!="string")return null;const o=e.trim().toLowerCase();if(!o||o==="transparent"||o==="none"||o==="auto")return null;const n=/^rgba?\(([^)]+)\)$/i.exec(o);if(n){const c=(n[1]??"").split(/[\s,/]+/).filter(Boolean).map(m=>Number.parseFloat(m)),l=c[3];return l!==void 0&&Number.isFinite(l)&&l<=.05?null:[(c[0]??0)/255,(c[1]??0)/255,(c[2]??0)/255]}try{Ue.setStyle(o,uo)}catch{return null}return[Ue.r,Ue.g,Ue.b]},bo=([e,o,n])=>.2126*e+.7152*o+.0722*n,ot=e=>e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4),Ie=([e,o,n])=>{const c=ot(e),l=ot(o),m=ot(n),h=Math.cbrt(.4122214708*c+.5363325363*l+.0514459929*m),i=Math.cbrt(.2119034982*c+.6806995451*l+.1073969566*m),v=Math.cbrt(.0883024619*c+.2817188376*l+.6299787005*m),C=.2104542553*h+.793617785*i-.0040720468*v,M=1.9779984951*h-2.428592205*i+.4505937099*v,T=.0259040371*h+.7827717662*i-.808675766*v;return[C,Math.hypot(M,T),Math.atan2(T,M)]},wo=(e,o,n)=>{const c=o*Math.cos(n),l=o*Math.sin(n),m=Math.pow(e+.3963377774*c+.2158037573*l,3),h=Math.pow(e-.1055613458*c-.0638541728*l,3),i=Math.pow(e-.0894841775*c-1.291485548*l,3),v=4.0767416621*m-3.3077115913*h+.2309699292*i,C=-1.2684380046*m+2.6097574011*h-.3413193965*i,M=-.0041960863*m-.7034186147*h+1.707614701*i;return v>=-5e-4&&v<=1.0005&&C>=-5e-4&&C<=1.0005&&M>=-5e-4&&M<=1.0005},Me=(e,o)=>{let n=0,c=.4;for(let l=0;l<14;l++){const m=(n+c)/2;wo(e,m,o)?n=m:c=m}return n},yo=e=>{let o=.6,n=-1;for(let c=.3;c<=.97;c+=.03){const l=Me(c,e);l>n&&(n=l,o=c)}return o},Lt=new Map,At=(e,o,n)=>{const c=(Math.round(e*180/Math.PI)%360+360)%360,l=`${o?1:0}${n?1:0}${c}`,m=Lt.get(l);if(m)return m;const h=c*Math.PI/180,i=yo(h),v=Math.exp(-Math.pow(K(h-1.2)/.6,2)),C=Math.exp(-Math.pow(K(h-1.38)/.3,2));let M,T;o?(M=n?u(i-.08,.4,.58+.12*v+.06*C):u(i,.48,.68+.06*v+.05*C),T=Me(M,h)*(n?.94:.86)):n?(M=i+(.94-i)*.18,T=Me(M,h)*.94):(M=i,T=Me(M,h)*.95);const F=[M,T,h];return Lt.set(l,F),F},kt=(e,o)=>{const n=K(e-2.04),c=n<-.1?-1:n>.1?1:o;return c<0?[e-.75*Math.exp(-Math.pow(n/.42,2)),c]:[e+.62*Math.exp(-Math.pow(n/.36,2)),c]},Rt=e=>{const o=K(e-2.04),n=Math.abs(o)/.12;return e+Math.sign(o)*.32*n*Math.E*Math.exp(-n)},Ct=([e,o,n],c)=>{if(o<.015&&c[1]<.015)return[u(e*.6,.25,.45),o,n];const l=o<.015?c[2]:n,m=Math.exp(-Math.pow(K(l-1.2)/.6,2)),h=u(e*.82,.38,.64+.08*m);return[h,Math.min(Math.max(o,.11),Me(h,l)),l]},Et=(e,o)=>e[1]<.015&&o[1]>=.015?[e[0],e[1],o[2]]:e,Bt=(e,o)=>{const n=Math.max(e-o[0],0),c=Math.max(e-o[1],0),l=Math.max(e-o[2],0),m=Math.max(n,c,l);return m<=1e-4?null:[n/m,c/m,l/m]},So=e=>{const o=window.matchMedia("(prefers-reduced-motion: reduce)");return o.addEventListener("change",e),()=>o.removeEventListener("change",e)},To=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,Lo=`
in vec3 position;
out vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Ao=`
precision highp float;
precision highp int;
uniform vec2 uRes;
uniform int uCount;
uniform vec4 uBeams[${k}];
uniform vec4 uLayers[${k/4}];
uniform float uScaleX;
uniform float uShiftY;
uniform vec4 uMask;
uniform float uThreshold;
uniform float uGain;
uniform float uKnee;
uniform float uCore;
uniform float uDome;
uniform float uSoften;
uniform float uSpectral;
uniform float uToneTime;
uniform float uWave;
uniform float uNormalize;
uniform vec3 uHeat;
uniform vec3 uLchA;
uniform vec3 uLchB;
in vec2 vUv;
out vec4 fragColor;

const float PI = 3.14159265359;
const float TAU = 6.28318530718;

vec3 linearFromLch(vec3 lch) {
  vec3 lab = vec3(lch.x, lch.y * cos(lch.z), lch.y * sin(lch.z));
  vec3 lms = mat3(1.0, 1.0, 1.0, 0.3963377774, -0.1055613458, -0.0894841775, 0.2158037573, -0.0638541728, -1.291485548) * lab;
  lms = lms * lms * lms;
  return mat3(4.0767416621, -1.2684380046, -0.0041960863, -3.3077115913, 2.6097574011, -0.7034186147, 0.2309699292, -0.3413193965, 1.707614701) * lms;
}

vec3 blend(float t) {
  float turn = uLchB.z - uLchA.z;
  turn -= TAU * floor((turn + PI) / TAU);
  return vec3(mix(uLchA.x, uLchB.x, t), mix(uLchA.y, uLchB.y, t), uLchA.z + turn * t);
}

void main() {
  float aspect = uRes.x / uRes.y;
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
  p.x *= uScaleX;
  p.y += uShiftY;
  float pixel = uScaleX / uRes.y;
  float rays = 0.0;
  float swell = 0.0;
  float tone = 0.0;
  for (int i = 0; i < ${k}; i++) {
    if (i >= uCount) break;
    vec4 beam = uBeams[i];
    float reach = max(beam.y, pixel * 2.0);
    float d = abs(p.x - beam.x);
    if (beam.z <= 0.0 || d >= reach) continue;
    float z = uLayers[i >> 2][i & 3];
    float u = d / reach;
    float band = 1.0 - smoothstep(min(uCore * (1.0 - uSoften * (1.0 - z)), 0.98), 1.0, u);
    float profile = band * (1.0 - uDome * u * u);
    float shape = profile * beam.z;
    rays += shape;
    swell += profile * beam.w;
    if (uSpectral < 0.5) {
      float index = float(i);
      float seed = fract(sin(index * 127.1 + 935.1) * 43758.5453);
      float pace = fract(sin(index * 269.5 + 1246.4) * 43758.5453);
      tone += shape * (0.5 + 0.5 * sin(TAU * seed + uToneTime * (0.6 + 0.8 * pace)));
    }
  }
  float mask = smoothstep(-uMask.y, 0.0, p.y)
    * (1.0 - smoothstep(-uMask.x, 0.0, p.y))
    * smoothstep(-uMask.z, 1.0, p.x)
    * (1.0 - smoothstep(-1.0, uMask.w, p.x));
  float lift = max(rays - uThreshold, 0.0);
  float signal = lift < 2.0 * uKnee ? lift * lift / (4.0 * uKnee) : lift - uKnee;
  float base = signal * mask * uGain;
  float intensity = pow(base + swell * uWave * mask * uGain / (1.0 + base), 2.2);
  float total = max(rays, 0.0001);
  float m = mix(tone / total, 1.0 - exp(-intensity * 0.6), uSpectral);
  vec3 lch = blend(clamp(m, 0.0, 1.0));
  vec3 color = max(linearFromLch(lch), 0.0);
  float peak = max(max(color.r, color.g), max(color.b, 0.0001));
  color /= mix(1.0, peak, uNormalize);
  color = mix(color, vec3(1.0), smoothstep(uHeat.x, uHeat.y, intensity) * uHeat.z);
  fragColor = vec4(color * intensity, intensity);
}
`,ko=`
precision highp float;
uniform sampler2D uSource;
uniform vec2 uTexel;
uniform float uThreshold;
in vec2 vUv;
out vec4 fragColor;
vec4 tap(vec2 d) { return texture(uSource, vUv + d * uTexel); }
void main() {
  vec4 color = tap(vec2(0.0)) * 0.125
    + (tap(vec2(-2.0, 2.0)) + tap(vec2(2.0, 2.0)) + tap(vec2(-2.0, -2.0)) + tap(vec2(2.0, -2.0))) * 0.03125
    + (tap(vec2(0.0, 2.0)) + tap(vec2(-2.0, 0.0)) + tap(vec2(2.0, 0.0)) + tap(vec2(0.0, -2.0))) * 0.0625
    + (tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, 1.0)) + tap(vec2(-1.0, -1.0)) + tap(vec2(1.0, -1.0))) * 0.125;
  if (uThreshold > 0.0) {
    float peak = color.a;
    float knee = uThreshold * 0.6;
    float soft = clamp(peak - uThreshold + knee, 0.0, 2.0 * knee);
    soft = soft * soft / (4.0 * knee + 0.00001);
    color *= max(soft, peak - uThreshold) / max(peak, 0.00001);
  }
  fragColor = color;
}
`,Ro=`
precision highp float;
uniform sampler2D uSource;
uniform vec2 uTexel;
in vec2 vUv;
out vec4 fragColor;
vec4 tap(vec2 d) { return texture(uSource, vUv + d * uTexel); }
void main() {
  vec4 color = tap(vec2(0.0)) * 4.0
    + (tap(vec2(-1.0, 0.0)) + tap(vec2(1.0, 0.0)) + tap(vec2(0.0, -1.0)) + tap(vec2(0.0, 1.0))) * 2.0
    + tap(vec2(-1.0, -1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, 1.0));
  fragColor = color / 16.0;
}
`,Co=`
precision highp float;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uBloomStrength;
uniform float uInk;
uniform float uCover;
uniform float uOpacity;
uniform float uExposure;
in vec2 vUv;
out vec4 fragColor;

vec3 encode(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

vec3 warmFalloff(vec3 rgb) {
  vec3 lms = mat3(0.4122214708, 0.2119034982, 0.0883024619, 0.5363325363, 0.6806995451, 0.2817188376, 0.0514459929, 0.1073969566, 0.6299787005) * rgb;
  lms = pow(max(lms, 0.0), vec3(1.0 / 3.0));
  vec3 lab = mat3(0.2104542553, 1.9779984951, 0.0259040371, 0.793617785, -2.428592205, 0.7827717662, -0.0040720468, 0.4505937099, -0.808675766) * lms;
  float chroma = length(lab.yz);
  float hue = atan(lab.z, lab.y);
  float offset = hue - 1.8;
  offset -= 6.28318530718 * floor((offset + 3.14159265359) / 6.28318530718);
  hue -= 0.6 * exp(-offset * offset / 0.16) * (1.0 - smoothstep(0.3, 1.05, lab.x));
  lab = vec3(lab.x, chroma * cos(hue), chroma * sin(hue));
  vec3 back = mat3(1.0, 1.0, 1.0, 0.3963377774, -0.1055613458, -0.0894841775, 0.2158037573, -0.0638541728, -1.291485548) * lab;
  back = back * back * back;
  return max(mat3(4.0767416621, -1.2684380046, -0.0041960863, -3.3077115913, 2.6097574011, -0.7034186147, 0.2309699292, -0.3413193965, 1.707614701) * back, 0.0);
}

void main() {
  vec4 emission = max(texture(uScene, vUv) + texture(uBloom, vUv) * uBloomStrength, 0.0);
  float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
  vec4 color;
  if (uInk > 0.5) {
    vec3 ink = encode(emission.rgb / max(emission.a, 0.0001));
    float cover = 1.0 - exp(-pow(emission.a, 0.4545) * uCover);
    color = vec4(ink, cover * cover * (3.0 - 2.0 * cover));
  } else {
    vec3 light = encode(1.0 - exp(-warmFalloff(emission.rgb) * uExposure));
    float alpha = max(light.r, max(light.g, light.b));
    color = vec4(light / max(alpha, 0.0001), alpha);
  }
  float alive = step(0.004, color.a);
  color.rgb += noise / 255.0;
  color.a = (color.a + noise * alive / 255.0) * uOpacity;
  fragColor = clamp(color, 0.0, 1.0);
}
`;function Eo(e,o,n,c){const l=e.ownerDocument,m=l.defaultView??window,h=l.createElement("canvas");h.setAttribute("aria-hidden","true"),h.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block";let i;try{i=new jt({canvas:h,alpha:!0,premultipliedAlpha:!1,antialias:!1,powerPreference:"low-power"})}catch{return null}i.setClearColor(new zt(0,0,0),0),i.autoClear=!1,o.appendChild(h);const v=()=>n.current,M=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float")?lo:io,T=new qt(-1,1,1,-1,-1,1),F=new Jt;F.setAttribute("position",new Qt([-1,-1,0,3,-1,0,-1,3,0],3));const W=new Zt,U=new eo(F);U.frustumCulled=!1,W.add(U);const $=(t,a,s=!1)=>{const r=new oo({glslVersion:so,vertexShader:Lo,fragmentShader:t,uniforms:a,blending:s?no:ao,transparent:s,depthTest:!1,depthWrite:!1});return s&&(r.blendEquation=ro,r.blendSrc=Be,r.blendDst=Be,r.blendSrcAlpha=Be,r.blendDstAlpha=Be),r},be=Array.from({length:k},()=>new je),we=Array.from({length:k/4},()=>new je),g={uRes:{value:new Je(1,1)},uCount:{value:0},uBeams:{value:be},uLayers:{value:we},uScaleX:{value:4.6},uShiftY:{value:-.5},uMask:{value:new je(1.3,.95,3,3)},uThreshold:{value:.2},uGain:{value:24},uKnee:{value:.06},uCore:{value:.35},uDome:{value:.4},uSoften:{value:.55},uSpectral:{value:1},uToneTime:{value:0},uWave:{value:1.2},uNormalize:{value:1},uHeat:{value:new qe(2.2,10.5,.85)},uLchA:{value:new qe(.8,.2,2.4)},uLchB:{value:new qe(.9,.12,1.9)}},ye=$(Ao,g),ue=()=>new to(1,1,{type:M,format:co,depthBuffer:!1,stencilBuffer:!1,minFilter:yt,magFilter:yt,generateMipmaps:!1}),I=ue(),Se=ue(),E=[Se,...Array.from({length:4},ue)],j={uSource:{value:null},uTexel:{value:new Je},uThreshold:{value:0}},Te=$(ko,j),fe={uSource:{value:null},uTexel:{value:new Je}},Le=$(Ro,fe,!0),q={uScene:{value:I.texture},uBloom:{value:Se.texture},uBloomStrength:{value:.1},uInk:{value:0},uCover:{value:1.5},uOpacity:{value:1},uExposure:{value:1.45}},Ae=$(Co,q);let N=0,G=0,P=1,J=!1,he="",L=!1,Q=!1,Z=-10,V=0,ee=0,te=0,oe=1/60,ne=0,ae=0,se=1,Y=1,me=!1,re=0,pe=0,_e=0,De=0,ce=!1,_=0,D=0,He=!1,Oe=!1,ke=!1;const H=[],Xe=[[.5,.2,4.6],[.8,.15,5.6]],We=[[.45,.2,4.6],[.6,.15,5.6]],nt=()=>{const t=v(),a=tt(t.backgroundColor)??[.04,.04,.04],s=t.colors?tt(t.colors[0]):null,r=t.colors?tt(t.colors[1]):null,d=bo(a)>.55,b=!!s&&!!r,x=[d,b,t.colors?.[0],t.colors?.[1]].join("|");if(x!==he){if(he=x,L=d,Q=b,s&&r){const w=Ie(s),A=Ie(r);Xe[0]=Et(w,A),Xe[1]=Et(A,w),We[0]=Ct(w,A),We[1]=Ct(A,w)}q.uInk.value=L?1:0}},It=()=>{const t=P>1.4?.5:1,a=Math.max(1,Math.round(N*P*t)),s=Math.max(1,Math.round(G*P*t));I.setSize(a,s),g.uRes.value.set(a,s);let r=a,d=s;for(const b of E)r=Math.max(1,Math.round(r/2)),d=Math.max(1,Math.round(d/2)),b.setSize(r,d)},Ne=()=>{const t=v(),a=Math.round(e.clientWidth),s=Math.round(e.clientHeight);if(a<2||s<2)return J=!1,!1;const r=Math.min(m.devicePixelRatio||1,u(f(t.dpr,2),.5,3));return J&&a===N&&s===G&&r===P?!1:(J=!0,N=a,G=s,P=r,i.setPixelRatio(P),i.setSize(N,G,!1),It(),!0)},at=()=>{const t=v();return N/Math.max(G,1)*u(f(t.horizontalScale,4.6),.1,40)},Pt=t=>Math.min(.055*t,1.6)+Tt,_t=(t,a,s)=>{let r=0;for(const d of H){const b=Math.abs(t-d.x),x=d.age-b/a;if(x<=0||x>=Qe)continue;const w=ie(x/.18),A=1-ie((x-.35)/(Qe-.35));r+=d.strength*w*A*Math.exp(-x/.38)*Math.exp(-b/s)}return r},Dt=t=>{const a=u(Math.round(f(t.rayCount,25)),1,k),s=at(),r=f(t.raySpacing,.27),d=Math.max(f(t.rayThickness,.35),0),b=Math.max(f(t.edgeSoftness,.65),0),x=d+b,w=f(t.widthPulse,.1),A=f(t.widthBase,.3),y=f(t.originX,0),S=u(f(t.depth,1),0,2),le=t.interactive&&!t.reduced?u(f(t.parallax,1),0,3):0,Ke=t.cursorInteraction&&!t.reduced?re*2:0,de=u(f(t.flickerRate,1),0,10),ve=t.reduced?xe:V,ge=t.reduced?xe*de:ee,Ce=t.reduced?xe*de*ze:te,B=St*s,z=Math.min(.055*a,1.6),$e=ce&&t.intro&&!t.reduced,Wt=a*.5;for(let R=0;R<a;R++){const Ee=go[R]??0,Nt=Math.sin(ve*(po[R]??0))*w+A,gt=ge*(vo[R]??0),Gt=u(.5+.5*(.78*Math.sin(gt)+.22*Math.sin(gt*1.618+mo*(Mo[R]??0))),0,1),Vt=.5+(Ee-.5)*Math.min(S,1),xt=(R-Wt)*r+y+Ke-re*le*.05*s*(Vt*1.25-.25),Mt=1-Math.exp(-_t(xt,B,s*.8)),bt=$e?ie((De-(xo[R]??0)*z)/Tt):1,Yt=Math.max(1+S*(.1-.18*Ee),.2),Kt=Math.max(1+S*(.55*Ee-.45),.05);be[R]?.set(xt,Math.max(x*Nt,0)*Yt*(1+.12*Mt),Gt*Kt*bt,Mt*bt),we[R>>2]?.setComponent(R&3,Ee)}g.uCount.value=a,g.uToneTime.value=Ce*.45,g.uCore.value=u(d/Math.max(x,1e-4),.05,1),g.uSoften.value=.55*Math.min(S,1)},Ht=t=>{const a=u(f(t.flickerRate,1),0,10),s=t.reduced?xe*a*ze:te,r=[u(.5+.5*Math.sin(s*et[0]),0,1)*Math.max(f(t.colorShiftR,1),0),u(.5+.5*Math.sin(s*et[1]),0,1)*Math.max(f(t.colorShiftG,1),0),u(.5+.5*Math.sin(s*et[2]),0,1)*Math.max(f(t.colorShiftB,1),0)],d=Math.min(r[0],r[1],r[2]);if(g.uThreshold.value=.2+.5*Math.min(d,1.5),g.uSpectral.value=Q?0:1,g.uNormalize.value=L?0:1,g.uHeat.value.set(2.2,10.5,L?0:.85),Q){const[B,z]=L?We:Xe;g.uLchA.value.set(B[0],B[1],B[2]),g.uLchB.value.set(z[0],z[1],z[2]);return}const b=Bt(d+.1,r),x=Bt(d+.38,r),w=b?Ie(b):null,A=x?Ie(x):null,y=t.reduced||!me,S=y?1:1-Math.exp(-oe/.45),le=y?Math.PI:oe*.9;if(w){const B=y?1:ie((w[1]-.015)/.05),[z,$e]=kt(w[2],se);se=$e,ne+=u(K(z-ne)*S*B,-le,le)}if(A){const B=y?1:ie((A[1]-.015)/.05),[z]=kt(A[2],se);ae+=u(K(z-ae)*S*B,-le,le)}const Ke=w?ie((w[1]-.01)/.08):0;Y+=(Ke-Y)*S,me=!0;const de=Rt(ne),ve=At(de,L,!1),ge=At(L?de:Rt(ae),L,!0),Ce=L?Math.max(Y,.15):Y;g.uLchA.value.set(ve[0],ve[1]*Ce,ve[2]),g.uLchB.value.set(ge[0],ge[1]*Ce,ge[2])},Ge=()=>{if(!J)return;const t=v();performance.now()-Z>1e3&&(Z=performance.now(),nt()),Dt(t),Ht(t),g.uScaleX.value=u(f(t.horizontalScale,4.6),.1,40),g.uShiftY.value=f(t.verticalOffset,-.5),g.uMask.value.set(Math.max(f(t.vignetteTop,1.3),.001),Math.max(f(t.vignetteBottom,.95),.001),u(f(t.vignetteLeft,3),0,40),u(f(t.vignetteRight,3),0,40)),g.uGain.value=u(f(t.brightness,2),0,10)*ho,U.material=ye,i.setRenderTarget(I),i.render(W,T);const a=u(f(t.bloom,4),0,10)/4*(L?.45:1);if(a>.001){let s=I;U.material=Te;for(const r of E)j.uThreshold.value=s===I?.7:0,j.uSource.value=s.texture,j.uTexel.value.set(1/s.width,1/s.height),i.setRenderTarget(r),i.render(W,T),s=r;U.material=Le;for(let r=E.length-1;r>0;r--){const d=E[r],b=E[r-1];!d||!b||(fe.uSource.value=d.texture,fe.uTexel.value.set(1/d.width,1/d.height),i.setRenderTarget(b),i.render(W,T))}}q.uBloomStrength.value=a*.5/E.length,q.uOpacity.value=u(f(t.opacity,1),0,1),U.material=Ae,i.setRenderTarget(null),i.render(W,T),c()},O=()=>{Oe||ke||!He||_||(_=requestAnimationFrame(st))},st=t=>{if(_=0,Oe||ke)return;const a=v(),s=D&&t-D<100?Math.min(Math.max((t-D)/1e3,0),.05):1/60;D=t,oe=s;const r=!a.reduced&&!a.paused;if(r){const y=u(f(a.speed,.5),0,5),S=u(f(a.flickerRate,1),0,10);V+=s*y,ee+=s*Fe(y*S,2),te+=s*Fe(y*S,1)*ze}const d=u(Math.round(f(a.rayCount,25)),1,k);ce&&a.intro&&!a.reduced?(De+=s,De>Pt(d)&&(ce=!1)):ce=!1;const x=(a.interactive||a.cursorInteraction)&&!a.reduced?_e:0;a.reduced?(re=x,pe=0):(pe+=(7.2*7.2*(x-re)-2*7.2*pe)*s,re+=pe*s);for(let y=H.length-1;y>=0;y--){const S=H[y];S&&(S.age+=s,S.age>Qe+1/St&&H.splice(y,1))}Ge();const w=Math.abs(x-re)>5e-4||Math.abs(pe)>5e-4;(r||w||ce||H.length>0)&&!l.hidden?_=requestAnimationFrame(st):D=0},Ot=(t,a)=>{a<=0||(H.length>=fo&&H.shift(),H.push({x:t,age:0,strength:a}))},Xt=t=>{const a=t;return!!a&&typeof a.closest=="function"&&!!a.closest("a,button,input,textarea,select,label,summary,[role=button],[contenteditable=true]")};let Re=null;const rt=t=>{!t.isPrimary||Xt(t.target)||t.pointerType==="mouse"&&t.button!==0||(Re={id:t.pointerId,x:t.clientX,y:t.clientY,time:performance.now()})},ct=t=>{const a=Re;if(Re=null,!a||a.id!==t.pointerId||Math.hypot(t.clientX-a.x,t.clientY-a.y)>10||performance.now()-a.time>600)return;const s=v();if(!s.interactive||s.reduced||s.paused)return;const r=e.getBoundingClientRect();r.width<=0||r.height<=0||(Ot(((t.clientX-r.left)/r.width-.5)*at(),u(f(s.waveStrength,1),0,3)),O())},lt=t=>{if(t.pointerType==="touch")return;const a=e.getBoundingClientRect();a.width<=0||a.height<=0||(_e=u(((t.clientX-a.left)/a.width-.5)*2,-1,1),O())},it=t=>{t.pointerType!=="touch"&&(_e=0,O())},ut=()=>{Re=null},ft=()=>{D=0,O()},ht=t=>{t.preventDefault(),ke=!0,cancelAnimationFrame(_),_=0},mt=()=>{ke=!1,he="",O()},pt=new ResizeObserver(()=>{Ne()&&(Ge(),O())}),dt=new IntersectionObserver(t=>{He=t.some(a=>a.isIntersecting),D=0,O()},{rootMargin:"120px"});e.addEventListener("pointerdown",rt),e.addEventListener("pointerup",ct),e.addEventListener("pointermove",lt),e.addEventListener("pointerleave",it),e.addEventListener("pointercancel",ut),l.addEventListener("visibilitychange",ft),h.addEventListener("webglcontextlost",ht),h.addEventListener("webglcontextrestored",mt),pt.observe(e),dt.observe(e),ce=v().intro&&!v().reduced;const Ve=xe*2,Ye=u(f(v().speed,.5),0,5),vt=u(f(v().flickerRate,1),0,10);return V=Ve*Ye,ee=Ve*Fe(Ye*vt,2),te=Ve*Fe(Ye*vt,1)*ze,Ne(),nt(),{sync:()=>{Z=-10,Ne(),D=0,!_&&He&&(Ge(),O())},destroy:()=>{Oe=!0,cancelAnimationFrame(_),pt.disconnect(),dt.disconnect(),e.removeEventListener("pointerdown",rt),e.removeEventListener("pointerup",ct),e.removeEventListener("pointermove",lt),e.removeEventListener("pointerleave",it),e.removeEventListener("pointercancel",ut),l.removeEventListener("visibilitychange",ft),h.removeEventListener("webglcontextlost",ht),h.removeEventListener("webglcontextrestored",mt),F.dispose(),ye.dispose(),Te.dispose(),Le.dispose(),Ae.dispose(),I.dispose();for(const t of E)t.dispose();i.dispose(),h.remove()}}}function Fo({width:e="100%",height:o="100%",className:n,style:c,colors:l,backgroundColor:m,speed:h=.5,flickerRate:i=1,rayCount:v=25,raySpacing:C=.27,rayThickness:M=.35,edgeSoftness:T=.65,widthPulse:F=.1,widthBase:W=.3,horizontalScale:U=4.6,verticalOffset:$=-.5,originX:be=0,colorShiftR:we=1,colorShiftG:g=1,colorShiftB:ye=1,vignetteTop:ue=1.3,vignetteBottom:I=.95,vignetteLeft:Se=3,vignetteRight:E=3,depth:j=1,bloom:Te=4,brightness:fe=2,opacity:Le=1,parallax:q=1,waveStrength:Ae=1,interactive:N=!1,cursorInteraction:G=!1,intro:P=!1,paused:J=!1,dpr:he=1.5,onReady:L}){const Q=X.useRef(null),Z=X.useRef(null),V=X.useRef(null),ee=X.useRef(L),te=X.useSyncExternalStore(So,To,()=>!1),oe={colors:l.length>=2?l:null,backgroundColor:m,speed:h,flickerRate:i,rayCount:v,raySpacing:C,rayThickness:M,edgeSoftness:T,widthPulse:F,widthBase:W,horizontalScale:U,verticalOffset:$,originX:be,colorShiftR:we,colorShiftG:g,colorShiftB:ye,vignetteTop:ue,vignetteBottom:I,vignetteLeft:Se,vignetteRight:E,depth:j,bloom:Te,brightness:fe,opacity:Le,parallax:q,waveStrength:Ae,interactive:N,cursorInteraction:G,intro:P,paused:J,dpr:he,reduced:te},ne=X.useRef(oe);return X.useEffect(()=>{ne.current=oe,ee.current=L,V.current?.sync()}),X.useEffect(()=>{const ae=Q.current,se=Z.current;if(!ae||!se)return;let Y=!1;const me=Eo(ae,se,ne,()=>{Y||(Y=!0,ee.current?.())});return V.current=me,()=>{me?.destroy(),V.current=null}},[]),wt.jsx("div",{ref:Q,className:$t("relative overflow-hidden",n),style:{width:e,height:o,...c},children:wt.jsx("div",{ref:Z,"aria-hidden":"true",className:"pointer-events-none absolute inset-0"})})}export{Fo as BlurredRays};
