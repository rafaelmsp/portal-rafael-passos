import{n as e,r as t,t as p}from"./index-CttgNN7V.js";import{a,c,d,i,l,n,o,r,s,t as f,u}from"./three.module-Ba28-CqP.js";var m=t(e(),1),h=[[[680,435],[708,450],[740,463],[773,475],[800,481],[799,517],[766,510],[731,499],[704,486],[679,469]],[[737,537],[761,548],[794,560],[832,570],[868,572],[869,602],[833,598],[795,590],[762,580],[738,570]],[[686,584],[714,600],[746,613],[782,625],[839,635],[840,669],[807,666],[774,659],[739,651],[706,638],[691,625]]],g=[[[[1559,35],[1574,48],[1575,57],[1602,45],[1593,66],[1581,77],[1566,88],[1555,85],[1561,70],[1570,59],[1561,53],[1554,46]],[[1584,365],[1599,342],[1610,339],[1606,349],[1594,363]],[[1648,489],[1668,487],[1672,499],[1662,510],[1650,509],[1640,499]]],[[[1605,249],[1613,235],[1622,242],[1617,251],[1608,254]],[[1558,454],[1564,446],[1573,452],[1569,461],[1561,463]],[[1580,408],[1586,415],[1580,422],[1573,417]]],[[[1443,24],[1450,20],[1458,28],[1451,36],[1443,32]],[[1536,126],[1546,121],[1558,125],[1549,134],[1538,135]],[[1544,495],[1553,487],[1563,493],[1554,502],[1545,503]]]],_=[[925,75],[1130,95],[1290,145],[1473,223],[1500,315],[1480,400],[1415,444],[1300,470],[1155,479],[1036,510],[1015,340],[994,187]],v=[[1080,642],[1200,571],[1390,520],[1544,490],[1560,523],[1514,650],[1485,711],[1320,710],[1168,742],[1100,710]],y=[[1266,68],[1389,47],[1482,69],[1524,122],[1559,199],[1554,314],[1519,423],[1535,502],[1585,558],[1513,611],[1378,651],[1353,600],[1376,477],[1404,379],[1392,287],[1304,280],[1262,252],[1358,234],[1432,204],[1394,156],[1290,132]];function b(e,t,p){let a=document.createElement(`canvas`);a.width=e,a.height=t;let c=a.getContext(`2d`);c.fillStyle=`#000`,c.fillRect(0,0,e,t),c.scale(e/1672,t/941),p(c);let d=new n(a);return d.minFilter=r,d.magFilter=r,d.generateMipmaps=!1,d}function x(e,t,p){e.beginPath();for(let p=0;p<t.length;p++){let[a,c]=t[p];p===0?e.moveTo(a,c):e.lineTo(a,c)}e.closePath(),e.fillStyle=p,e.fill()}var S=`
uniform sampler2D uImage;
uniform sampler2D uPieces;
uniform sampler2D uLight;
uniform vec2 uCover;
uniform vec2 uStart;
uniform vec2 uTexel;
uniform float uTime;
uniform float uMobileArt;
uniform float uMobileViewport;
uniform int uScene;
varying vec2 vUv;

vec3 source(vec2 uv){return texture2D(uImage,clamp(uv,0.,1.)).rgb;}
float luma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
float oval(vec2 p,vec2 center,vec2 radius){vec2 q=(p-center)/radius;return 1.-smoothstep(.2,1.,dot(q,q));}
float channel(vec2 uv,vec3 k){return dot(texture2D(uPieces,clamp(uv,0.,1.)).rgb,k);}
// Original footprint and moved cutout are composited independently. The narrow
// newly exposed strip samples the neighbouring source outside the old cutout.
vec3 piece(vec3 base,vec2 uv,vec2 delta,vec3 k){
 float oldAlpha=channel(uv,k);
 float newAlpha=channel(uv-delta,k);
 return mix(base,source(uv-delta),max(oldAlpha,newAlpha));
}
float filament(vec2 uv,vec3 c){
 vec2 d=uTexel*2.8;
 float nearL=(luma(source(uv+vec2(d.x,0.)))+luma(source(uv-vec2(d.x,0.)))+luma(source(uv+vec2(0.,d.y)))+luma(source(uv-vec2(0.,d.y))))*.25;
 float line=smoothstep(.006,.09,luma(c)-nearL);
 float gold=smoothstep(.025,.16,c.r-c.b)*smoothstep(.075,.32,luma(c));
 return texture2D(uLight,uv).r*line*gold;
}
float dust(vec2 p,vec2 origin,float size,float phase,float t){
 vec2 q=origin+vec2(sin(t*.18+phase)*.004,cos(t*.12+phase)*.006);
 float d=length((p-q)*vec2(1.7778,1.));
 return (1.-smoothstep(size*.28,size,d))*(.45+.35*sin(t*.4+phase));
}
void main(){
 vec2 uv=vUv*uCover+uStart;
 if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))discard;
 vec2 p=vec2(uv.x,1.-uv.y);
 float t=uTime;
 vec3 c=source(uv);
 if(uScene==0||uScene==2||uScene==4){
  float shore=.665+.045*smoothstep(.55,.72,p.x);
  if(uScene==2)shore=.715+.11*smoothstep(.46,.63,p.x);
  if(uMobileArt>.5)shore=.43;
  float water=smoothstep(shore,shore+.075,p.y);
  float edge=smoothstep(0.,.03,p.x)*smoothstep(0.,.03,1.-p.x);
  float strength=uScene==4?.72:(uScene==2?.72:1.);
  float tempo=uScene==4?t*1.15:(uScene==2?t*2.890625:t*2.3125);
  if(uScene!=4){tempo*=mix(1.20,1.45,uMobileViewport);strength*=mix(1.50,1.90,uMobileViewport);}
  vec2 w=vec2(sin(p.y*55.+tempo*.6)*.0012,
    sin(p.x*40.+p.y*27.+tempo*.8)*.0020+sin(p.x*75.-p.y*18.-tempo*.42)*.00135);
  c=mix(c,source(uv+w*water*edge*strength),water);
  if(uScene==0||uScene==4){
   float sky=oval(p,vec2(.82,.12),vec2(.31,.22))*(1.-smoothstep(.17,.245,p.y));
   float light=sky*smoothstep(.18,.62,luma(c));
   c*=1.+light*(uScene==4?.022:.045)*sin(t*.45);
  }
 }
 if(uScene==1){
  c=piece(c,uv,vec2(.0033*sin(t*.75),.0013*sin(t*.75+.25)),vec3(1.,0.,0.));
  c=piece(c,uv,vec2(.0042*sin(t*.68+.9),.0011*sin(t*.68+1.1)),vec3(0.,1.,0.));
  c=piece(c,uv,vec2(.0031*sin(t*.61+1.8),.0015*sin(t*.61+2.)),vec3(0.,0.,1.));
  float beam=oval(p,vec2(.94,.11),vec2(.18,.29))*smoothstep(.025,.21,c.r-c.b)*smoothstep(.12,.43,luma(c));
  c*=1.+beam*.065*sin(t*.48);
  float motes=dust(p,vec2(.946,.10),.0015,1.,t)+dust(p,vec2(.918,.155),.0013,2.2,t)+dust(p,vec2(.974,.07),.0014,4.,t)+dust(p,vec2(.89,.21),.0012,5.,t)+dust(p,vec2(.955,.205),.00125,6.,t);
  c+=vec3(.36,.20,.07)*motes*beam;
 }
 if(uScene==2){
  float f=filament(uv,source(uv));
  float phase=pow(.5+.5*sin(p.x*19.+p.y*13.-t*1.15),5.);
  c*=1.+f*(.07+.52*phase);
  c+=vec3(.075,.036,.008)*f*phase;
 }
 if(uScene==3){
  c=piece(c,uv,vec2(.0041*sin(t*.84),.0031*cos(t*.84)),vec3(1.,0.,0.));
  c=piece(c,uv,vec2(.0025*sin(t*.645+1.5),.0018*cos(t*.645+1.5)),vec3(0.,1.,0.));
  c=piece(c,uv,vec2(.0015*sin(t*.525+.6),.0011*cos(t*.525+.6)),vec3(0.,0.,1.));
  float f=filament(uv,source(uv));float pulse=.5+.5*sin(t*.62+p.y*12.+p.x*5.);
  c*=1.+f*(.04+.46*pulse);
  c+=vec3(.045,.021,.005)*f*pulse;
 }
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`,C=p();function w({scene:e}){let t=m.useRef(null),[p,n]=m.useState(()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches);return m.useEffect(()=>{let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),t=()=>n(e.matches);return e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[]),m.useEffect(()=>{let n=t.current;if(!n)return;let m=n.parentElement?.querySelector(`picture img`);if(p||!m){n.dataset.webgl=`static`;return}let C;try{C=new f({alpha:!0,antialias:!1,powerPreference:`low-power`})}catch{n.dataset.webgl=`fallback`;return}C.outputColorSpace=s,C.setClearColor(0,0);let w=new c,T=new a(-1,1,1,-1,0,2);T.position.z=1;let E=new o(2,2),D=function(e){let t=[`#ff0000`,`#00ff00`,`#0000ff`];return{piece:e===1||e===3?b(1672,941,p=>{e===1&&h.forEach((e,a)=>x(p,e,t[a])),e===3&&g.forEach((e,a)=>e.forEach(e=>x(p,e,t[a])))}):b(1,1,()=>{}),light:e===2||e===3?b(1672,941,t=>{e===2?(x(t,_,`#fff`),x(t,v,`#fff`)):x(t,y,`#fff`)}):b(1,1,()=>{})}}(e),O=new l({uniforms:{uImage:{value:null},uPieces:{value:D.piece},uLight:{value:D.light},uTime:{value:0},uCover:{value:new d(1,1)},uStart:{value:new d},uTexel:{value:new d(1/1672,1/941)},uMobileArt:{value:0},uMobileViewport:{value:0},uScene:{value:e}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:S});w.add(new i(E,O));let k,A=``,j=!1,M=!1,N=!1,P=0,F=0,I=0,L=0;C.domElement.style.opacity=`0`,n.appendChild(C.domElement);let R=()=>{P&&cancelAnimationFrame(P),P=0},z=(e,t)=>e.endsWith(`%`)?Number.parseFloat(e)/100:e===`center`?.5:e===(t===`x`?`right`:`bottom`)?1:e===(t===`x`?`left`:`top`)?0:.5,B=()=>{if(!m.naturalWidth||!m.naturalHeight||N)return;let{width:e,height:t}=n.getBoundingClientRect();if(!e||!t)return;let p=getComputedStyle(m),a=p.objectPosition.split(/\s+/),c=m.naturalWidth,d=m.naturalHeight,i=p.objectFit===`contain`?Math.min(e/c,t/d):Math.max(e/c,t/d),l=c*i,o=d*i,r=(e-l)*z(a[0]||`50%`,`x`),s=(t-o)*z(a[1]||`50%`,`y`),f=matchMedia(`(pointer:coarse)`).matches||e<801;O.uniforms.uMobileViewport.value=+!!f;let u=f?5e5:135e4;C.setPixelRatio(Math.min(window.devicePixelRatio,1.25,Math.sqrt(u/(e*t)))),C.setSize(e,t,!1),O.uniforms.uCover.value.set(e/l,t/o),O.uniforms.uStart.value.set(-r/l,(s+o-t)/o),O.uniforms.uTexel.value.set(1/c,1/d),O.uniforms.uMobileArt.value=+(d>c),j&&C.render(w,T)},V=e=>{if(P=0,!j||!M||document.hidden||N)return;let t=n.clientWidth<801?1e3/24:1e3/30;F||=e;let p=e-F;p>=t&&(I+=Math.min(p/1e3,.12),F=e,O.uniforms.uTime.value=I,C.render(w,T),++L%24==0&&(n.dataset.motionFrames=String(L))),P=requestAnimationFrame(V)},H=()=>{j&&!N?(C.domElement.style.opacity=`1`,M&&!document.hidden&&!P?(F=0,P=requestAnimationFrame(V)):(!M||document.hidden)&&R()):(C.domElement.style.opacity=`0`,R())},U=()=>{if(!m.complete||!m.naturalWidth||N)return;let e=m.currentSrc||m.src;e===A&&k?B():(k?.dispose(),k=new u(m),k.colorSpace=s,k.minFilter=r,k.magFilter=r,k.generateMipmaps=!1,k.needsUpdate=!0,A=e,O.uniforms.uImage.value=k,j=!0,B(),n.dataset.webgl=`ready`,H())},W=new ResizeObserver(B);W.observe(n);let G=new IntersectionObserver(([e])=>{M=e.isIntersecting,H()});G.observe(n);let K=e=>{e.preventDefault(),N=!0,n.dataset.webgl=`fallback`,H()};return C.domElement.addEventListener(`webglcontextlost`,K),m.addEventListener(`load`,U),document.addEventListener(`visibilitychange`,H),U(),()=>{R(),W.disconnect(),G.disconnect(),m.removeEventListener(`load`,U),document.removeEventListener(`visibilitychange`,H),C.domElement.removeEventListener(`webglcontextlost`,K),k?.dispose(),D.piece.dispose(),D.light.dispose(),E.dispose(),O.dispose(),C.dispose(),C.forceContextLoss(),C.domElement.remove()}},[e,p]),C.jsx(`div`,{className:`cinema-water cinema-local-motion`,ref:t,"data-motion-scene":e,"aria-hidden":`true`})}export{w as default};