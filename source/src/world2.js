import * as THREE from 'three';
import {toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {renderer,softbox} from './gl.js';
import {arms,core,shapesOf,ribbons,E,io,io3,seg,lerp,clamp} from './util.js';
const K=.125,Z=1.1,DP=.36,SINK=-.72;
const scene=new THREE.Scene();scene.environment=softbox(false);scene.environmentIntensity=.72;
const cam=new THREE.PerspectiveCamera(30,16/9,.01,80);
export function sizeWorld(ex,ey){const w=1920+2*ex,h=1080+2*ey;renderer.setSize(w,h,false);cam.setViewOffset(1920,1080,-ex,-ey,w,h);}
const sun=new THREE.DirectionalLight(0xffffff,3);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);Object.assign(sun.shadow.camera,{left:-8,right:8,top:6,bottom:-6,near:1,far:40});sun.shadow.radius=9;sun.shadow.bias=-.0004;sun.shadow.normalBias=.012;scene.add(sun);
const all=[...arms,[[core]]],plateS=new THREE.Shape([[-30,-20],[30,-20],[30,20],[-30,20]].map(p=>new THREE.Vector2(...p)));
all.forEach(p=>shapesOf(p,K).forEach(s=>plateS.holes.push(new THREE.Path(s.getPoints()))));
const g=new THREE.ExtrudeGeometry(plateS,{depth:Z,bevelEnabled:true,bevelThickness:.03,bevelSize:.022,bevelOffset:-.022,bevelSegments:4,curveSegments:1});g.translate(0,0,-Z-.03);
const top=new THREE.MeshStandardMaterial({color:0xf2f7f8,roughness:.82,dithering:true}),wall=new THREE.MeshStandardMaterial({color:0x2c8b96,roughness:.5,emissive:0x0a5a63,emissiveIntensity:.5});
const smooth=(g,a)=>{const o=toCreasedNormals(g,a),N=o.attributes.normal;o.groups.filter(x=>x.materialIndex===0).forEach(r=>{const p=o.attributes.position;for(let i=r.start;i<r.start+r.count;i+=3){const s=p.getZ(i)+p.getZ(i+1)+p.getZ(i+2)>2*(g.boundingBox.min.z+g.boundingBox.max.z)*.75?1:-1;for(let k=0;k<3;k++)N.setXYZ(i+k,0,0,s);}});return o;};
g.computeBoundingBox();const holed=new THREE.Mesh(smooth(g,.5),[top,wall]);holed.castShadow=holed.receiveShadow=true;scene.add(holed);
const flat=new THREE.Mesh(new THREE.PlaneGeometry(60,40),top);flat.receiveShadow=true;scene.add(flat);
const dir=[[.35,-1.05],[-.35,1.05],[-1.05,-.35],[1.05,.35],[0,0]].map(d=>[d[0]*1.25,d[1]*1.25]);
const parts=all.map((p,i)=>{const g=new THREE.ExtrudeGeometry(shapesOf(p,K),{depth:DP-.06,bevelEnabled:true,bevelThickness:.03,bevelSize:.02,bevelOffset:-.018,bevelSegments:4,curveSegments:1});g.translate(-dir[i][0],-dir[i][1],.03);
  const mat=new THREE.MeshPhysicalMaterial({color:0x0b5a63,roughness:.34,metalness:.12,clearcoat:.55,clearcoatRoughness:.25,emissive:0x31b6c5,emissiveIntensity:0,dithering:true});
  const m=(g.computeBoundingBox(),new THREE.Mesh(smooth(g,.36),mat));m.castShadow=m.receiveShadow=true;scene.add(m);const l=new THREE.PointLight(0x4fe0f0,0,2.4,1.2);l.position.set(...dir[i],-.42);scene.add(l);return{m,mat,l};});
// scattered: x,y,z, rx,ry,rz
const scat=[[4.7,-2.0,1.7,.7,.5,-.7],[-5.0,1.62,1.0,-.36,.4,1.2],[-4.9,-1.9,1.5,.5,-.7,.7],[4.8,2.1,1.8,-.5,-.8,-1.0],[0,2.2,.45,.6,.7,.4]];
const away=[[-4.9,-2.0,1.7,.6,.6,-.6],[4.35,1.85,1.7,-.6,.5,.9],[-5.0,1.66,1.0,.36,-.42,.6],[4.8,-1.9,1.6,-.5,-.6,-.8],[0,2.2,.5,.6,.7,.4]];
const thick=ribbons.map(r=>r.reduce((a,b)=>b[2]>a[2]?b:a)).map(p=>[p[0]*K,-p[1]*K]);
const C0=new THREE.Color(0xf2f7f8),C1=new THREE.Color(0x00424a),P0=new THREE.Color(0x0b5a63),P1=new THREE.Color(0xf4fafa),PA=new THREE.Color(0x31b6c5);
// camera: x,y = point looked at, d = height, r = roll, tilt
const V={home:[-3.5,0,17.5,0,0],float:[0,0,15,0,.1],bye:[0,0,15.5,0,.1],mid:[0,0,15,0,0],end:[-3.5,0,19,0,0],rec:[3.75,0,18.6,0,0]};
export const w0=(i,r)=>[...(thick[i]||[0,0]),-.44,r,0];
export function cams(a,b,p){const f=1.2,da=a[2]+f,db=b[2]+f,d=da*Math.pow(db/da,p),k=Math.abs(db-da)<.01?p:(d-da)/(db-da);
  return [lerp(a[0],b[0],k),lerp(a[1],b[1],k),d-f,lerp(a[3],b[3],p),lerp(a[4],b[4],p)];}
export const T={drop:3.9,land:4.35,sunk:5.3};
// a floating piece never dips into the floor, whatever its tilt
const lift=parts.map(({m})=>{const b=m.geometry.boundingBox,c=b.getCenter(new THREE.Vector3()),h=b.getSize(new THREE.Vector3()).multiplyScalar(.5),R=new THREE.Matrix4();return()=>{const e=R.makeRotationFromEuler(m.rotation).elements;return .16-(e[2]*c.x+e[6]*c.y+e[10]*c.z)+Math.abs(e[2])*h.x+Math.abs(e[6])*h.y+Math.abs(e[10])*h.z;};});
export function world(t,clk,view,lit,fin,bye=0,rc=[0,0,0,0,0]){ // fin 0..1 : pieces rise, lock and the room turns dark
  const land=E(t,2.9,T.land,x=>x*x*x),sink=E(t,T.land+.12,T.sunk,io3),rise=E(fin,0,.42,io3),rz_=E(fin,.36,.8,io3),turn=E(fin,.4,.95,io);
  const under=(t>=T.land&&fin<.3);holed.visible=under;flat.visible=!under;
  const dark=E(fin,.5,.78,io3);top.color.copy(C0).lerp(C1,dark);
  parts.forEach(({m,mat,l},i)=>{const a=E(t,.15+i*.2,2.5+i*.2,io),w=1-a,s=scat[i],bob=Math.sin(clk*.7+i*1.7)*.16*w;
    const hover=lerp(s[2],1.5,a)+bob;let z=lerp(hover,0,land);if(t>=T.land)z=lerp(0,SINK-DP,sink*(1-E(rc[i],0,1,io3)))+Math.sin(rc[i]*Math.PI)*.75;
    if(fin>0)z=fin<.3?lerp(SINK-DP,0,E(fin,0,.3,io3)):lerp(0,1.9,E(fin,.3,.75,io3));
    const spread=fin>0?Math.sin(clamp((fin-.32)/.5)*Math.PI)*.55:0,ang=fin>.3?-turn*Math.PI/2:0,c=Math.cos(ang),n=Math.sin(ang);
    let x=lerp(s[0],dir[i][0],a),y=lerp(s[1],dir[i][1],a);x*=1+spread;y*=1+spread;m.position.set(x*c-y*n,x*n+y*c,z);
    m.rotation.set((s[3]+Math.sin(clk*.4+i)*.12)*w,(s[4]+Math.cos(clk*.35+i)*.12)*w,s[5]*w+ang);
    if(bye>0){const q=E(bye,i*.06,.76+i*.06,io),A=away[i],bb=Math.sin(clk*.6+i*1.7)*.14*q;m.position.lerp(new THREE.Vector3(A[0],A[1],A[2]+bb),q);m.rotation.set((A[3]+Math.sin(clk*.4+i)*.12)*q,(A[4]+Math.cos(clk*.35+i)*.12)*q,m.rotation.z+A[5]*q);}
    if((w>0&&t<2.9)||bye>0)m.position.z=Math.max(m.position.z,lift[i]());
    const L=lit[i]*(1-dark);mat.color.copy(P0).lerp(PA,L*.9);if(i===4)mat.color.lerp(PA,Math.max(1-sink,rc[4])*(1-L));mat.color.lerp(i===4?PA:P1,dark);
    mat.emissiveIntensity=L*.55+(i===4?dark*.25:0);l.intensity=L*(t>=T.sunk?2.2:0)*(fin>0?1-E(fin,0,.3,io3):1);});
  const s=E(t,0,5,io3),sw=Math.sin(clk*.25)*.9;sun.position.set(lerp(-9,-5.5,s)+sw,lerp(6,6,s),lerp(7.5,9,s));sun.intensity=lerp(2.35,2.6,dark);
  const[x,y,d,r,ti]=view,sr=Math.sin(r),cr=Math.cos(r);cam.up.set(sr,cr,0);cam.position.set(x-sr*Math.sin(ti)*d,y-cr*Math.sin(ti)*d,d*Math.cos(ti));cam.lookAt(x,y,cam.position.z>.5?0:-5);
  renderer.setClearColor(0x00373d,1);renderer.render(scene,cam);}
export {V};
