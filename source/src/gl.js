import * as THREE from 'three';
export const canvas=document.createElement('canvas');canvas.className='gl';
export const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(Math.min(2,Math.max(1,window.devicePixelRatio)));renderer.setSize(1920,1080,false);
renderer.toneMapping=THREE.NeutralToneMapping;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
export function softbox(dark){ // studio made of light panels, so metal has something to reflect
  const s=new THREE.Scene();s.background=new THREE.Color(dark?0x02090a:0xb8c8ca);
  const p=(x,y,z,w,h,c,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m);};
  p(0,9,3,12,3,0xffffff,dark?9:4);p(-9,2,4,2,9,0xbfeef4,dark?7:2);p(9,-1,3,1.4,9,0xffffff,dark?6:2);p(3,3,10,5,1.2,0xdff8fb,dark?4:2);if(dark){p(-3,2.5,13,7,5,0xeafcff,1.5);}p(0,-9,2,10,2,0x31b6c5,dark?3:1);
  const g=new THREE.PMREMGenerator(renderer);return g.fromScene(s,.035).texture;}
