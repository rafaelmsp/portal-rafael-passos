import{n as e,r as t,t as n}from"./index-5IbdaRYZ.js";import{a,c,d,i,l,o,r,s,t as f,u}from"./three.module-Ba28-CqP.js";var p=t(e(),1),m=`
uniform sampler2D uImage;
uniform vec2 uCover;
uniform vec2 uStart;
uniform vec2 uPointer;
uniform float uTime;
uniform float uMobileArt;
uniform float uMobileViewport;
uniform int uScene;
varying vec2 vUv;
vec3 sampleAt(vec2 p){return texture2D(uImage,clamp(p,0.,1.)).rgb;}
float rect(vec2 p,vec2 a,vec2 b,float feather){vec2 l=smoothstep(a,a+feather,p),r=1.-smoothstep(b-feather,b,p);return l.x*l.y*r.x*r.y;}
float oval(vec2 p,vec2 c,vec2 r){vec2 q=(p-c)/r;return 1.-smoothstep(.55,1.,dot(q,q));}
void main(){
 vec2 uv=vUv*uCover+uStart;if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))discard;
 vec2 p=vec2(uv.x,1.-uv.y);float t=uTime*mix(1.,3.4,uMobileViewport); float motion=mix(3.2,8.0,uMobileViewport); float light=mix(1.,4.0,uMobileViewport);
 vec2 drift=uPointer*uMobileViewport;
 vec3 base=sampleAt(uv);vec3 c=base;
 if(uScene==0||uScene==3){
  float front=rect(p,vec2(.49,.10),vec2(.60,.80),.018);
  float middle=rect(p,vec2(.61,.23),vec2(.73,.77),.018);
  float back=rect(p,vec2(.74,.32),vec2(.83,.76),.018);
  float person=oval(p,vec2(.855,.655),vec2(.04,.16));
  if(uMobileArt>.5){front=rect(p,vec2(.01,.02),vec2(.27,.27),.012);middle=rect(p,vec2(.28,.07),vec2(.44,.29),.012);back=rect(p,vec2(.45,.14),vec2(.54,.29),.01);person=oval(p,vec2(.565,.255),vec2(.045,.09));}
  float autoMove=sin(t*.25)*.00065*motion;
  vec2 shift=vec2(drift.x*.0018+autoMove,drift.y*.0007);
  c=mix(c,sampleAt(uv+shift),front*(1.-person)*.7);
  c=mix(c,sampleAt(uv+shift*.55),middle*(1.-person)*.7);
  c=mix(c,sampleAt(uv+shift*.25),back*(1.-person)*.7);
  float beam=oval(p,uMobileArt>.5?vec2(.82,.07):vec2(.91,.16),uMobileArt>.5?vec2(.13,.12):vec2(.15,.24));
  c*=1.+beam*.035*light*sin(t*.26);
  c*=1.+(front+middle+back)*(1.-person)*(.018*light*sin(t*.32)+drift.x*.013);
 }else if(uScene==1){
  float nearWall=rect(p,vec2(.0,.0),vec2(.20,.83),.03);
  float farWall=rect(p,vec2(.23,.05),vec2(.47,.62),.035);
  float figure=oval(p,vec2(.425,.74),vec2(.045,.20));
  vec2 shift=vec2(drift.x*.0012+sin(t*.2)*.00035*motion,0.);
  c=mix(c,sampleAt(uv+shift),nearWall*(1.-figure)*.6);
  c=mix(c,sampleAt(uv-shift*.35),farWall*(1.-figure)*.5);
  float corridor=oval(p,vec2(.55,.65),vec2(.09,.32))*(1.-figure);
  c*=1.+corridor*(.03*light*sin(t*.22)+drift.x*.025);
  float scan=oval(vec2(vUv.x,1.-vUv.y),vec2(.5,.24),vec2(.70,.40));
  c*=1.+uMobileViewport*scan*.09*sin(t*.48);
 }else if(uScene==2){
  float opening=rect(p,vec2(.592,.128),vec2(.800,.75),.012);
  float sky=opening*(1.-smoothstep(.29,.35,p.y));
  float fog=opening*smoothstep(.34,.43,p.y)*(1.-smoothstep(.56,.63,p.y));
  float figure=oval(p,vec2(.716,.65),vec2(.035,.15));
  if(uMobileViewport>.5){
   c=mix(c,sampleAt(uv+vec2(.0012*motion*sin(t*.18),0.)),sky*(1.-figure));
   c=mix(c,sampleAt(uv+vec2(.0010*motion*sin(t*.29+1.),.0004*motion*sin(t*.19))),fog*(1.-figure));
   c*=1.+opening*(1.-figure)*.025*light*sin(t*.21);
  }else{
   // Image-space valley masks; no displaced image samples, so ridges, doorway and silhouette stay fixed.
   float valleys=max(oval(p,vec2(.753,.418),vec2(.061,.045)),
     max(oval(p,vec2(.663,.482),vec2(.064,.052)),
       oval(p,vec2(.764,.558),vec2(.046,.036))));
   float luminance=dot(base,vec3(.2126,.7152,.0722));
   float mist=opening*valleys*(1.-figure)*smoothstep(.14,.48,luminance);
   float stream=.5+.5*sin(p.x*46.-t*1.12+sin(p.y*77.+t*.22)*1.1);
   float wisps=.5+.5*sin(p.x*89.-t*1.40+p.y*23.);
   float density=.035+.43*stream*(.52+.48*wisps);
   c=mix(base,vec3(.88,.85,.76),mist*density);
   c*=1.+sky*.032*sin(t*.30);
  }
 }
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`,h=n();function g({scene:e}){let t=p.useRef(null),[n,g]=p.useState(()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches);return p.useEffect(()=>{let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),t=()=>g(e.matches);return e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[]),p.useEffect(()=>{let p=t.current;if(!p)return;let h=p.parentElement?.querySelector(`picture img`);if(n||!h){p.dataset.webgl=`static`;return}let g;try{g=new f({alpha:!0,antialias:!1,powerPreference:`low-power`})}catch{p.dataset.webgl=`fallback`;return}g.outputColorSpace=s,g.setClearColor(0,0);let _=new c,v=new a(-1,1,1,-1,0,2);v.position.z=1;let y=new o(2,2),b=new l({uniforms:{uImage:{value:null},uPointer:{value:new d},uTime:{value:0},uCover:{value:new d(1,1)},uStart:{value:new d},uTexel:{value:new d(1/1672,1/941)},uMobileArt:{value:0},uMobileViewport:{value:0},uScene:{value:e}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:m});_.add(new i(y,b));let x,S=``,C=!1,w=!1,T=!1,E=0,D=0,O=0,k=0;g.domElement.style.opacity=`0`,p.appendChild(g.domElement);let A=e=>{if(e.pointerType!==`mouse`)return;let t=p.getBoundingClientRect();b.uniforms.uPointer.value.set((e.clientX-t.left)/t.width-.5,(e.clientY-t.top)/t.height-.5)},j=()=>b.uniforms.uPointer.value.set(0,0),M=p.closest(`.illusion-stage`);M?.addEventListener(`pointermove`,A),M?.addEventListener(`pointerleave`,j);let N=()=>{E&&cancelAnimationFrame(E),E=0},P=(e,t)=>e.endsWith(`%`)?Number.parseFloat(e)/100:e===`center`?.5:e===(t===`x`?`right`:`bottom`)?1:e===(t===`x`?`left`:`top`)?0:.5,F=()=>{if(!h.naturalWidth||!h.naturalHeight||T)return;let{width:e,height:t}=p.getBoundingClientRect();if(!e||!t)return;let n=getComputedStyle(h),a=n.objectPosition.split(/\s+/),c=h.naturalWidth,d=h.naturalHeight,i=n.objectFit===`contain`?Math.min(e/c,t/d):Math.max(e/c,t/d),l=c*i,o=d*i,r=(e-l)*P(a[0]||`50%`,`x`),s=(t-o)*P(a[1]||`50%`,`y`),f=matchMedia(`(pointer:coarse)`).matches||e<801;b.uniforms.uMobileViewport.value=+!!f;let u=f?5e5:135e4;g.setPixelRatio(Math.min(window.devicePixelRatio,1.25,Math.sqrt(u/(e*t)))),g.setSize(e,t,!1),b.uniforms.uCover.value.set(e/l,t/o),b.uniforms.uStart.value.set(-r/l,(s+o-t)/o),b.uniforms.uTexel.value.set(1/c,1/d),b.uniforms.uMobileArt.value=+(d>c),C&&g.render(_,v)},I=e=>{if(E=0,!C||!w||document.hidden||T)return;let t=p.clientWidth<801?1e3/24:1e3/30;D||=e;let n=e-D;n>=t&&(O+=Math.min(n/1e3,.12),D=e,b.uniforms.uTime.value=O,g.render(_,v),++k%24==0&&(p.dataset.motionFrames=String(k))),E=requestAnimationFrame(I)},L=()=>{C&&!T?(g.domElement.style.opacity=`1`,w&&!document.hidden&&!E?(D=0,E=requestAnimationFrame(I)):(!w||document.hidden)&&N()):(g.domElement.style.opacity=`0`,N())},R=()=>{if(!h.complete||!h.naturalWidth||T)return;let e=h.currentSrc||h.src;e===S&&x?F():(x?.dispose(),x=new u(h),x.colorSpace=s,x.minFilter=r,x.magFilter=r,x.generateMipmaps=!1,x.needsUpdate=!0,S=e,b.uniforms.uImage.value=x,C=!0,F(),p.dataset.webgl=`ready`,L())},z=new ResizeObserver(F);z.observe(p);let B=new IntersectionObserver(([e])=>{w=e.isIntersecting,L()});B.observe(p);let V=e=>{e.preventDefault(),T=!0,p.dataset.webgl=`fallback`,L()};return g.domElement.addEventListener(`webglcontextlost`,V),h.addEventListener(`load`,R),document.addEventListener(`visibilitychange`,L),R(),()=>{M?.removeEventListener(`pointermove`,A),M?.removeEventListener(`pointerleave`,j),N(),z.disconnect(),B.disconnect(),h.removeEventListener(`load`,R),document.removeEventListener(`visibilitychange`,L),g.domElement.removeEventListener(`webglcontextlost`,V),x?.dispose(),y.dispose(),b.dispose(),g.dispose(),g.forceContextLoss(),g.domElement.remove()}},[e,n]),h.jsx(`div`,{className:`illusion-local-motion`,ref:t,"data-motion-scene":e,"aria-hidden":`true`})}export{g as default};