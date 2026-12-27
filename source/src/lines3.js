import {ribbons,NP,E,io3,seg,clamp,lerp,arms} from './util.js';
const S=2;export const cv=document.createElement('canvas');cv.width=1920*S;cv.height=1080*S;cv.className='gl';const c=cv.getContext('2d');let ox=0,oy=0;export function sizeInk(ex,ey){ox=ex;oy=ey;cv.width=(1920+2*ex)*S;cv.height=(1080+2*ey)*S;}const P=Math.PI;
const ln=(x1,y1,x2,y2)=>({l:Math.hypot(x2-x1,y2-y1),f:t=>[lerp(x1,x2,t),lerp(y1,y2,t)]}),ar=(x,y,r,a,b)=>({l:Math.abs(b-a)*r,f:t=>[x+r*Math.cos(lerp(a,b,t)),y+r*Math.sin(lerp(a,b,t))]});
const path=s=>{const T=s.reduce((q,g)=>q+g.l,0);return v=>{let d=clamp(v)*T;for(const g of s){if(d<=g.l||g===s[s.length-1])return g.f(d/g.l);d-=g.l;}};};
const mk=(fs,w)=>fs.map(f=>Array.from({length:NP+1},(_,i)=>[...f(i/NP),w]));
export const LX=960,LY=540,LK=17;const logo=ribbons.map(r=>r.map(p=>[LX+p[0]*LK,LY+p[1]*LK,p[2]*LK]));
// arms are ordered bottom, top, left, right; each keeps its own side in every drawing so they never cross
export const BX=[470,650,290,830],H=[430,370,300,600],BY=850;const bars=mk(BX.map((x,a)=>path([ln(x,BY,x,BY-H[a])])),50);
const K=34,kx=x=>600+(x-12)*K,ky=y=>540+(y-12)*K;
const rt=[path([ln(kx(12),ky(12),kx(6.5),ky(12)),ar(kx(6.5),ky(15.5),3.5*K,-P/2,-1.5*P),ln(kx(6.5),ky(19),kx(15),ky(19))]),path([ln(kx(9),ky(5),kx(17.5),ky(5)),ar(kx(17.5),ky(8.5),3.5*K,-P/2,P/2),ln(kx(17.5),ky(12),kx(12),ky(12))]),path([ar(kx(6),ky(5),3*K,0,2*P)]),path([ar(kx(18),ky(19),3*K,P,3*P)])];
const route=mk(rt,15);
export const F={x:436,y:44,w:408,h:884,r:64};const{x,y,w,h,r}=F,x2=x+w,y2=y+h,mx=x+w/2,my=y+h/2;
const phone=mk([path([ln(mx,y2,x+r,y2),ar(x+r,y2-r,r,P/2,P),ln(x,y2-r,x,my)]),path([ln(mx,y,x2-r,y),ar(x2-r,y+r,r,-P/2,0),ln(x2,y+r,x2,my)]),path([ln(x,my,x,y+r),ar(x+r,y+r,r,P,1.5*P),ln(x+r,y,mx,y)]),path([ln(x2,my,x2,y2-r),ar(x2-r,y2-r,r,0,P/2),ln(x2-r,y2,mx,y2)])],9);
// web / dashboard window, project rows, corner brackets: same four arms, same sides
const frame=(x,y,w,h,r,hw)=>{const x2=x+w,y2=y+h,mx=x+w/2,my=y+h/2;return mk([path([ln(mx,y2,x+r,y2),ar(x+r,y2-r,r,P/2,P),ln(x,y2-r,x,my)]),path([ln(mx,y,x2-r,y),ar(x2-r,y+r,r,-P/2,0),ln(x2,y+r,x2,my)]),path([ln(x,my,x,y+r),ar(x+r,y+r,r,P,1.5*P),ln(x+r,y,mx,y)]),path([ln(x2,my,x2,y2-r),ar(x2-r,y2-r,r,0,P/2),ln(x2-r,y2,mx,y2)])],hw);};
export const FW={x:56,y:124,w:1216,h:760,r:24};// the whole Kirwa page, sidebar included
export const FA={x:48,y:60,w:1392,h:870,r:24};const web=frame(FW.x,FW.y,FW.w,FW.h,FW.r,6);
export const ROW={x:130,x2:1010,y:[360,520,680,840]};const RW=[[3,0,1,2],[3,0,2,1]].map(o=>mk(o.map(i=>path([ln(ROW.x,ROW.y[i],ROW.x2,ROW.y[i])])),3));
const bk=(()=>{const x=230,y=250,x2=1690,y2=830,l=150,r=44;return mk([path([ln(x+l,y2,x+r,y2),ar(x+r,y2-r,r,P/2,P),ln(x,y2-r,x,y2-l)]),path([ln(x2-l,y,x2-r,y),ar(x2-r,y+r,r,-P/2,0),ln(x2,y+r,x2,y+l)]),path([ln(x,y+l,x,y+r),ar(x+r,y+r,r,P,1.5*P),ln(x+r,y,x+l,y)]),path([ln(x2,y2-l,x2,y2-r),ar(x2-r,y2-r,r,0,P/2),ln(x2-r,y2,x2-l,y2)])],11);})();
const geo=L=>{const d=[0];for(let i=1;i<L.length;i++)d.push(d[i-1]+Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));const T=d[d.length-1],R=[];let k=0;
  for(let i=0;i<=NP;i++){const s=T*i/NP;while(k<d.length-2&&d[k+1]<s)k++;const f=(s-d[k])/((d[k+1]-d[k])||1);R.push([0,1,2].map(j=>lerp(L[k][j],L[k+1][j],f)));}
  const an=[];for(let i=0;i<NP;i++){let v=Math.atan2(R[i+1][1]-R[i][1],R[i+1][0]-R[i][0]);if(i){while(v-an[i-1]>P)v-=2*P;while(v-an[i-1]<-P)v+=2*P;}an.push(v);}
  return{an,T,c:[0,1].map(j=>R.reduce((s,p)=>s+p[j],0)/R.length),w:R.map(p=>p[2])};};
const avg=a=>a.reduce((x,y)=>x+y)/a.length,off=(A,B)=>Math.round((avg(A.an)-avg(B.an))/(2*P))*2*P;
const cost=(A,B)=>{const o=off(A,B);return avg(A.an.map((v,i)=>(v-B.an[i]-o)**2));};
const orient=(from,to)=>to.map((L,a)=>{const f=geo(L),b=geo([...L].reverse());return cost(from[a],f)<=cost(from[a],b)?f:b;});
// --- shapes for the training story. arms: bottom, top, left, right
const CX=600,CY=540;
const dotS=mk([0,1,2,3].map(()=>path([ln(CX-4,CY,CX+4,CY)])),3);
// mirrored left/right and up/down on purpose: a one-way pinwheel reads as a hooked cross
const fan=hw=>{const g=[ln(CX+66,CY-22,CX+100,CY-22),ar(CX+100,CY-112,90,P/2,0),ln(CX+190,CY-112,CX+190,CY-160),ar(CX+280,CY-160,90,P,1.5*P),ln(CX+280,CY-250,CX+332,CY-250)],m=(sx,sy)=>path(g.map(q=>({l:q.l,f:t=>{const[x,y]=q.f(t);return[CX+(x-CX)*sx,CY+(y-CY)*sy];}})));return mk([m(-1,-1),m(1,1),m(-1,1),m(1,-1)],hw);};
const branch=fan(12),net=fan(5);
export const waveAt=v=>{const e=Math.sin(v*P)**1.3;return[130+v*940,CY+Math.sin(v*P*9)*210*e*(.62+.38*Math.sin(v*7+1))];};
const part=(f,o)=>o.map(k=>t=>f((k+t)/4));const wave=mk(part(waveAt,[2,1,0,3]),9);
const ring=mk([.25,-.75,.75,-.25].map(a=>path([ar(CX,CY,290,a*P+.05,(a+.5)*P-.05)])),13);
// a real maze (seeded), its shortest path is the four arms joined end to end
const mkMaze=seed=>{const C=9,Rw=6,z=104,ox=132,oy=228;let sd=seed;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;const open=new Set(),seen=new Set(['0,0']),st=[[0,0]],k=(a,b)=>[a,b].map(String).sort().join('|');
  while(st.length){const[x,y]=st[st.length-1],n=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[x+a,y+b]).filter(([a,b])=>a>=0&&b>=0&&a<C&&b<Rw&&!seen.has(a+','+b));if(!n.length){st.pop();continue;}const m=n[Math.floor(rnd()*n.length)];seen.add(m+'');open.add(k([x,y],m));st.push(m);}
  const S0=[C-1,0],T0=[0,Rw-1],from={[S0]:null},Q=[S0];while(Q.length){const c=Q.shift();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const m=[c[0]+a,c[1]+b];if(open.has(k(c,m))&&!(m in from)){from[m]=c;Q.push(m);}}}
  const cells=[];for(let c=T0;c;c=from[c])cells.unshift(c);const pt=([x,y])=>[ox+x*z+z/2,oy+y*z+z/2],pts=[[ox+C*z+34,pt(S0)[1]],...cells.map(pt),[ox-34,pt(T0)[1]]];
  const w=[];for(let y=0;y<=Rw;y++)for(let x=0;x<C;x++)if((y===0||y===Rw)||!open.has(k([x,y-1],[x,y])))w.push(`M${ox+x*z} ${oy+y*z}h${z}`);for(let x=0;x<=C;x++)for(let y=0;y<Rw;y++)if(!(x===C&&y===0)&&!(x===0&&y===Rw-1)&&(x===0||x===C||!open.has(k([x-1,y],[x,y]))))w.push(`M${ox+x*z} ${oy+y*z}v${z}`);
  const r=30,sg=[];let a=pts[0];for(let i=1;i<pts.length;i++){const b=pts[i],n=pts[i+1];const d1=[Math.sign(b[0]-pts[i-1][0]),Math.sign(b[1]-pts[i-1][1])];if(!n){sg.push(ln(...a,...b));break;}const d2=[Math.sign(n[0]-b[0]),Math.sign(n[1]-b[1])];if(d1+''===d2+'')continue;
    const e=[b[0]-d1[0]*r,b[1]-d1[1]*r],o=[b[0]+d2[0]*r,b[1]+d2[1]*r];sg.push(ln(...a,...e));const cx=e[0]+d2[0]*r,cy=e[1]+d2[1]*r,a0=Math.atan2(e[1]-cy,e[0]-cx);let a1=Math.atan2(o[1]-cy,o[0]-cx);while(a1-a0>P)a1-=2*P;while(a1-a0<-P)a1+=2*P;sg.push(ar(cx,cy,r,a0,a1));a=o;}
  return{walls:w.join(''),f:path(sg),n:cells.length};};export const MZ=(()=>{let b=null;for(let i=1;i<60;i++){const m=mkMaze(i*7919);if(m.n<=26&&(!b||m.n>b.n))b=m;}return b;})();
export const MO=(globalThis.MO||[3,0,2,1]);const maze=mk(part(MZ.f,MO),13);
export const CH={y:440,r:138,x:[940,600,260]};const loop=path([ln(CH.x[0],CH.y+CH.r+34,CH.x[0],730),ar(CH.x[0]-70,730,70,0,P/2),ln(CH.x[0]-70,800,CH.x[2]+70,800),ar(CH.x[2]+70,730,70,P/2,P),ln(CH.x[2],730,CH.x[2],CH.y+CH.r+34)]);
const chain=mk([loop,path([ar(CH.x[1],CH.y,CH.r,P/2,2.5*P)]),path([ar(CH.x[2],CH.y,CH.r,P/2,2.5*P)]),path([ar(CH.x[0],CH.y,CH.r,P/2,2.5*P)])],8);
export const FX={x:96,y:236,w:1728,h:790,r:26};
// the real logo at other places and sizes: LG[name]=[centre x, centre y, scale]
export const LG={logo:[LX,LY,LK],stats:[590,540,24.76],lens:[1443,529,77.38]};
const at=([x,y,k])=>ribbons.map(r=>r.map(p=>[x+p[0]*k,y+p[1]*k,p[2]*k]));
export const COL=[[1268,1808],[690,1230],[112,652]];
const cols=mk([path([ln(1808,900,112,900)]),path([ln(COL[1][1],410,COL[1][0],410)]),path([ln(COL[2][1],410,COL[2][0],410)]),path([ln(COL[0][1],410,COL[0][0],410)])],4);
export const PR=[[96,300,500,440],[676,300,500,440]];
const half=(b,s)=>{const[x,y,w,h]=b,r=40,x0=s<0?x:x+w,m=x+w/2,q=x0-s*r;return path([ln(m,y,q,y),s<0?ar(q,y+r,r,-P/2,-P):ar(q,y+r,r,-P/2,0),ln(x0,y+r,x0,y+h-r),s<0?ar(q,y+h-r,r,P,P/2):ar(q,y+h-r,r,0,P/2),ln(q,y+h,m,y+h)]);};
const pair=mk([half(PR[0],1),half(PR[1],-1),half(PR[0],-1),half(PR[1],1)],7);
export const PD=[[330,320,580,440],[1010,320,580,440]];const duo=mk([half(PD[0],1),half(PD[1],-1),half(PD[0],-1),half(PD[1],1)],7);const PT2=[[380,320,580,440],[960,320,580,440]],ONE=[300,262,1320,556],HV=(b,q)=>mk([half(b[0],1),half(b[1],-1),half(q||b[0],-1),half(q||b[1],1)],7),touch=HV(PT2),one=HV(PT2,ONE);
export const LNE={x1:1808,x2:112,y:800};const line=mk(part(v=>[lerp(LNE.x1,LNE.x2,v),LNE.y],[2,1,3,0]),13);
const g0=logo.map(geo),gb=orient(g0,bars),gr=orient(g0,route),gp=orient(gr,phone);const gw=orient(gp,web),gl0=RW.map(r=>orient(g0,r)),gk=orient(g0,bk);export const G={logo:g0,bars:gb,route:gr,phone:gp,web:gw,app:orient(gp,frame(FA.x,FA.y,FA.w,FA.h,FA.r,6)),rows:gl0[0],frame:gk,dot:orient(g0,dotS),branch:orient(g0,branch),net:orient(g0,net),wave:orient(g0,wave),clock:orient(g0,ring),maze:orient(g0,maze),chain:orient(g0,chain),wide:orient(g0,frame(FX.x,FX.y,FX.w,FX.h,FX.r,6)),stats:at(LG.stats).map(geo),lens:at(LG.lens).map(geo),cols:orient(g0,cols),pair:orient(g0,pair),duo:orient(g0,duo),touch:orient(orient(g0,duo),touch),one:orient(orient(orient(g0,duo),touch),one),line:orient(g0,line)};
function uncoil(A,B,p,push){const sh=off(A,B),ds=lerp(A.T,B.T,p)/NP;let x=0,y=0,mx=0,my=0;const o=[[0,0,lerp(A.w[0],B.w[0],p)]];
  for(let i=0;i<NP;i++){const v=lerp(A.an[i],B.an[i]+sh,p);x+=Math.cos(v)*ds;y+=Math.sin(v)*ds;mx+=x;my+=y;o.push([x,y,lerp(A.w[i+1],B.w[i+1],p)]);}
  const cx=lerp(A.c[0],B.c[0],p)-mx/(NP+1)+push[0],cy=lerp(A.c[1],B.c[1],p)-my/(NP+1)+push[1];return o.map(q=>[q[0]+cx,q[1]+cy,q[2]]);}
const pushDir=[[-.5,1],[.5,-1],[-1,-.5],[1,.5]];
export const D={logo:[LX,LY,75,.16],bars:[BX[3],850-600-70,64,.16],r0:[kx(6),ky(5),54,.5],phone:[mx,124,24,.5]};
D.web=[FW.x+FW.w/2,FW.y-34,20,.5];D.rows=[ROW.x2-14,ROW.y[0]-52,28,.16];D.frame=[960,250,40,.16];D.dot=[CX,CY,132,.16];D.branch=[CX,CY,96,.16];D.net=[CX,CY,92,.16];D.wide=[FX.x+34,FX.y-40,24,.5];
export const ride={wave:c=>[...waveAt(.5-.5*Math.cos(c*.55)),50,.5],clock:c=>[CX+290*Math.sin(c*.9),CY-290*Math.cos(c*.9),52,.5],maze:c=>[...MZ.f(io3(clamp((c*.17)%1.25))),46,.16],chain:c=>[...loop(.5-.5*Math.cos(c*.7)),44,.16]};
// for every morph pick the sideways push that keeps the four arms from crossing
const cut=(a,b,c,d)=>{const o=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0;};
const PUSH={};export const report={};
const score=(a,b,amp)=>{let n=0;for(let k=1;k<12;k++){const pr=k/12,L=[0,1,2,3].map(i=>{const p=io3(clamp(pr*1.18-.06*[1,2,0,3][i])),s=Math.sin(p*P)*amp;return uncoil(G[a][i],G[b][i],p,[pushDir[i][0]*s,pushDir[i][1]*s]).filter((_,j)=>j%8===0);});
  let hit=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let u=1;u<L[i].length&&!hit;u++)for(let v=1;v<L[j].length;v++)if(cut(L[i][u-1],L[i][u],L[j][v-1],L[j][v])){hit=1;break;}n+=hit;}return n;};
{const v=gl0.map(r=>{G.rows=r;return Math.min(...[20,70,120,180,250,330].map(m=>score('logo','rows',m)))+Math.min(...[20,70,120,180,250,330].map(m=>score('rows','logo',m)));});G.rows=gl0[v[1]<v[0]?1:0];}
export const push=(a,b)=>{const key=a+'>'+b;if(/^(duo>touch|touch>duo|touch>one|one>touch)$/.test(key)){report[key]=[0,0];return 0;}if(!(key in PUSH)){let best=1e9;for(const m of[20,70,120,180,250,330]){const s=score(a,b,m)+m/2000;if(s<best){best=s;PUSH[key]=m;}}report[key]=[PUSH[key],Math.floor(best)];}return PUSH[key];};
export function travel(v){const W=[3*K,8.5*K+3.5*K*P+5.5*K,5.5*K+3.5*K*P+8.5*K,3*K];let d=v*W.reduce((a,b)=>a+b);
  if(d<W[0])return[kx(6)+d,ky(5)];d-=W[0];if(d<W[1])return rt[1](d/W[1]);d-=W[1];if(d<W[2])return rt[0](d/W[2]);d-=W[2];return[kx(15)+d,ky(19)];}
export function draw(a,b,pr,sq,alpha,dim,ink){const da=sq,db=sq;let amp=0;if(a!==b){amp=push(a,b);if(push(b,a)!=null&&report[b+'>'+a][1]<report[a+'>'+b][1]){amp=push(b,a);[a,b]=[b,a];pr=1-pr;}}c.setTransform(S,0,0,S,ox*S,oy*S);c.clearRect(-ox,-oy,1920+2*ox,1080+2*oy);if(alpha<=0)return;c.globalAlpha=alpha;c.fillStyle=ink;
  for(let i=0;i<4;i++){const ord=amp===0&&a!==b?1.5:[1,2,0,3][i],p=io3(clamp(pr*1.18-.06*ord)),s=Math.sin(p*P)*amp;c.globalAlpha=alpha*dim[i];
    const ex=p===0&&LG[a]||p===1&&LG[b];if(ex){c.save();c.translate(ex[0],ex[1]);c.scale(ex[2],ex[2]);c.beginPath();arms[i].forEach(q=>q.forEach(rg=>{rg.forEach((u,k)=>k?c.lineTo(u[0],u[1]):c.moveTo(u[0],u[1]));c.closePath();}));c.fill('evenodd');c.restore();continue;}
    const L=uncoil(G[a][i],G[b][i],p,[pushDir[i][0]*s,pushDir[i][1]*s]);const l=[],r=[],n=L.length;
    for(let j=0;j<n;j++){const u=L[Math.max(0,j-1)],v=L[Math.min(n-1,j+1)];let dx=v[0]-u[0],dy=v[1]-u[1];const h=Math.hypot(dx,dy)||1;dx/=h;dy/=h;l.push([L[j][0]-dy*L[j][2],L[j][1]+dx*L[j][2]]);r.push([L[j][0]+dy*L[j][2],L[j][1]-dx*L[j][2]]);}
    c.beginPath();l.forEach((q,j)=>j?c.lineTo(...q):c.moveTo(...q));r.reverse().forEach(q=>c.lineTo(...q));c.closePath();c.fill();}
  const[x,y,z,q,rt,col]=sq;c.globalAlpha=alpha;c.fillStyle=col;c.save();c.translate(x,y);c.rotate(rt);c.beginPath();c.roundRect(-z/2,-z/2,z,z,z*q);c.fill();c.restore();c.globalAlpha=1;}
Object.assign(D,{duo:[960,540,40,.5],one:[960,262,46,.16],stats:[590,540,110,.16],lens:[1782,112,52,.16],cols:[138,176,52,.16],pair:[636,520,34,.5],line:[138,176,52,.16],web:[1782,112,52,.16],app:[1782,112,52,.16],phone:[1782,112,52,.16],wide:[140,130,52,.16],frame:[960,250,40,.16]});
