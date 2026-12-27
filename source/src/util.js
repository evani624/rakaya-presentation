import {SVGLoader} from 'three/examples/jsm/loaders/SVGLoader.js';
import * as THREE from 'three';
import pc from 'polygon-clipping';
import logo from '../a/rakaya-logo-light.svg';
export const CX=1540.18, CY=246;
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const lerp=(a,b,t)=>a+(b-a)*t;
export const seg=(t,a,b)=>clamp((t-a)/(b-a));
export const io=x=>x<.5?8*x*x*x*x:1-Math.pow(-2*x+2,4)/2;
export const io3=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
export const out=x=>x>=1?1:1-Math.pow(2,-10*x);
export const E=(t,a,b,f=io)=>f(seg(t,a,b));
const data=new SVGLoader().parse(logo);
export const ds=[...logo.matchAll(/<path[^>]*?d="([^"]+)"/g)].map(m=>m[1]);
export const wordDs=ds.slice(0,11), markDs=ds.slice(11);
// exact outlines, swirl and its tip unioned so each arm is one solid
const pts=i=>data.paths[11+i].subPaths[0].getPoints(40).map(p=>[p.x-CX,p.y-CY]);
const uni=(a,b)=>pc.union([pts(a)],[pts(b)]).sort((x,y)=>y[0].length-x[0].length);
export const arms=[[0,1],[2,3],[4,5],[6,7]].map(([a,b])=>uni(a,b));
export const core=pts(8);
// the tip meets the ring in a needle-thin notch that breaks the bevel: bridge it by a hair
const notch=r=>{const p=r.slice(0,-1),n=p.length;if(n<40)return r;let ar=0;p.forEach((q,i)=>{const m=p[(i+1)%n];ar+=q[0]*m[1]-m[0]*q[1];});let bi=-1,bv=1.4;for(let i=0;i<n;i++){let j=i,k=i;do j=(j-1+n)%n;while(Math.hypot(p[j][0]-p[i][0],p[j][1]-p[i][1])<.12&&j!==i);do k=(k+1)%n;while(Math.hypot(p[k][0]-p[i][0],p[k][1]-p[i][1])<.12&&k!==i);const a=[p[i][0]-p[j][0],p[i][1]-p[j][1]],b=[p[k][0]-p[i][0],p[k][1]-p[i][1]],v=-Math.sign(ar)*Math.atan2(a[0]*b[1]-a[1]*b[0],a[0]*b[0]+a[1]*b[1]);if(v>bv){bv=v;bi=i;}}
  if(bi<0)return r;const c=p[bi],o=p.filter(q=>Math.hypot(q[0]-c[0],q[1]-c[1])>.42);return[...o,o[0]];};
export function shapesOf(poly,s=.1){return poly.filter(p=>p[0].length>8).map(p=>{
  const v=r=>r.slice(0,-1).map(q=>new THREE.Vector2(q[0]*s,-q[1]*s));
  const sh=new THREE.Shape(v(notch(p[0]))); p.slice(1).filter(h=>Math.abs(h.reduce((a,q,i)=>{const n=h[(i+1)%h.length];return a+q[0]*n[1]-n[0]*q[1];},0))>4).forEach(h=>sh.holes.push(new THREE.Path(v(h)))); return sh;});}
// arm 0 as a ribbon (centre line + half width) so it can uncoil
const N=160; const B=(a,b,c,d,t)=>{const u=1-t;return[0,1].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k]);};
const L=[[[1528.08,259.2],[1529.06,258.33],[1532.5,254.74],[1533.42,253.764]],[[1533.42,253.764],[1535.24,251.826],[1537.15,250.028],[1539.93,249.796]],[[1539.93,249.796],[1547.42,249.169],[1550.77,259.667],[1543.79,263.489]],[[1543.79,263.489],[1539.74,265.708],[1535.18,263.374],[1533.53,259.252]]];
const R=[[[1529.41,260.545],[1530.42,259.671],[1533.85,256.048],[1534.79,255.074]],[[1534.79,255.074],[1535.98,253.83],[1537.25,252.711],[1538.96,252.243]],[[1538.96,252.243],[1546.15,250.271],[1549.51,257.935],[1543.19,261.641]],[[1543.19,261.641],[1539.88,263.585],[1535.81,262.349],[1533.69,259.252]]];
const W=[.2,.18,.36,.26]; const rib=[];
for(let i=0;i<=N;i++){let u=i/N,k=0,acc=0;while(k<3&&u>acc+W[k]){acc+=W[k];k++;}const t=clamp((u-acc)/W[k]);
  const l=B(...L[k],t),r=B(...R[k],t);rib.push([(l[0]+r[0])/2-CX,(l[1]+r[1])/2-CY,Math.hypot(l[0]-r[0],l[1]-r[1])/2]);}
export const rot=[p=>[p[0],p[1]],p=>[-p[0],-p[1]],p=>[-p[1],p[0]],p=>[p[1],-p[0]]];
export const ribbons=rot.map(f=>rib.map(p=>[...f(p),p[2]]));
export const NP=N;
export const $=(h)=>{const d=document.createElement('div');d.innerHTML=h.trim();return d.firstElementChild;};
export const show=(el,o,x=0,y=0)=>{el.style.opacity=o;el.style.visibility=o<=.001?'hidden':'visible';el.style.transform=`translate(${x}px,${y}px)`;};
export const KIRWA='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15"/><circle cx="18" cy="19" r="3"/><circle cx="6" cy="5" r="3"/></svg>';
export const wordSvg=c=>`<svg class="word" viewBox="1463.5 225 53 42" fill="${c}">${wordDs.map(d=>`<path d="${d}"/>`).join('')}</svg>`;
