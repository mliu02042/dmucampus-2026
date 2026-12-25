'use strict';
window.DMU_VERSIONS={"map":"2c5ec4aede","panorama-b1450427822":"d1f7c76a9b","panorama-compass":"b4a2feb424","panorama-east":"a844f7eb2f","panorama-gate":"9cbf3281f9","panorama-gym":"c9d8874658","panorama-lake":"277e32d139","panorama-library":"1518525b18","panorama-main":"4cfb2183a6","panorama-overview":"299b77b5ee","panorama-ring":"e92fa0b84c","panorama-west":"a569d861b3","shot-b1450427822":"87ca14c4e2","shot-compass":"641c2878e8","shot-east":"d4109fa9bb","shot-gate":"74019441bb","shot-gym":"6b0ae5cb81","shot-lake":"93c703b103","shot-library":"743e9102d9","shot-main":"93a30b9a25","shot-overview":"0d2291abd2","shot-ring":"598800e2a7","shot-west":"03331fe951","thumb-b1450427822":"e31076cea7","thumb-compass":"522f0eef96","thumb-east":"1bb05b386b","thumb-gate":"9fcb50b9e8","thumb-gym":"df0f6457a9","thumb-lake":"f9328517bb","thumb-library":"17dc5b17f9","thumb-main":"44940ca8fe","thumb-overview":"e052e12dc3","thumb-ring":"b09d6c335e","thumb-west":"a2337b7b72"};
'use strict';
const UI=(()=>{
 const dict={
  touch:'<path d="M9 12V5a1.7 1.7 0 0 1 3.4 0v6-2a1.65 1.65 0 0 1 3.3 0v2.5-1.4a1.55 1.55 0 0 1 3.1 0V13v-1a1.55 1.55 0 0 1 3.1 0v3c0 4-2.1 7-6.5 7h-2.6c-2.8 0-4.3-2-5.9-3.8l-3.3-4c-1.7-2.3.7-4 2.7-2.5L9 14zM5.1 7a5.8 5.8 0 0 1 11-3"/>',
  up:'<path d="M5 11l7-7 7 7M12 4v16"/>',
  down:'<path d="M5 13l7 7 7-7M12 20V4"/>',
  person:'<circle cx="12" cy="8" r="3.2"/><path d="M5.7 19a6.3 5.6 0 0 1 12.6 0M5 2H2v4m17-4h3v4M2 18v4h3m14 0h3v-4"/>',
  aerial:'<path d="M3 8l9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  walk:'<circle cx="14" cy="4" r="1.8"/><path d="m5 12 2-4 5-1 3 4 4 1m-7-5-2 7 4 3v5m-4-8-2 5-4 2"/>',
  map:'<path d="m2.6 5.6 6.1-2.4 6.6 2.4 6.1-2.4v15.2l-6.1 2.4-6.6-2.4-6.1 2.4zM8.7 3.2v15.2m6.6-12.8v15.2"/>',
  mute:'<path d="M3 9h4l5-4.5v15L7 15H3zM16.5 9.5l5 5m0-5-5 5"/>',
  sound:'<path d="M2 9h4l5-4.5v15L6 15H2zM15 8.5a5 5 0 0 1 0 7m3.5-10a9 9 0 0 1 0 13"/>',
  sun:'<circle cx="12" cy="12" r="4.4"/><path d="M2 12h2m16 0h2M12 2v2m0 16v2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  moon:'<path d="M21 13a9.2 9.2 0 1 1-10-10 8.1 8.1 0 0 0 10 10z"/>',
  expand:'<path d="M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5"/>',
  shrink:'<path d="M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6"/>',
  help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3.1 3.1 0 0 1 6.1 0c0 2.7-3.1 2.4-3.1 4.9M12 17h.01" stroke-width="2.15"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  pin:'<path d="M19.5 10C19.5 15.5 12 22 12 22S4.5 15.5 4.5 10a7.5 7.5 0 1 1 15 0z"/><circle cx="12" cy="10" r="2.4"/>',
  target:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>',
  play:'<path fill="currentColor" d="M6.5 4.4v15.2a1 1 0 0 0 1.5.82l12-7.6a1 1 0 0 0 0-1.64L8 3.58a1 1 0 0 0-1.5.82z" stroke-width=".7"/>',
  pause:'<path d="M8 5v14m8-14v14" stroke-width="4.8"/>',
  stop:'<rect x="5.5" y="5.5" width="13" height="13" fill="currentColor" rx="1.2"/>',
  image:'<rect x="2" y="6" width="20" height="15" rx="3"/><path d="m7 6 2-3h6l2 3"/><circle cx="12" cy="13" r="4.1"/>',
  mapOpen:'<path d="M9 5H5v4m10-4h4v4m0 6v4h-4M5 15v4h4M8 16 16 8m-5 0h5v5"/>',
  left:'<path d="m14.5 5-7 7 7 7"/>',
  right:'<path d="m9.5 5 7 7-7 7"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
  hide:'<path d="M3 3l18 18M10 5.4a8 8 0 0 1 2-.3c6.1 0 10 7 10 7a21 21 0 0 1-3 3.9M6.1 7.1A22 22 0 0 0 2 12s3.9 7 10 7c1.8 0 3.4-.4 4.7-1.2M9 10a3.6 3.6 0 0 0 5 5"/>',
  show:'<path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3.2"/>',
  fit:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/><circle cx="12" cy="12" r="2.1"/>',
  north:'<path d="m12 2 7 19-7-4-7 4z" fill="currentColor"/>',
  tower:'<path d="M3 21h18M5 21V3h10v18m0-11h5v11M8 7h.1m3.9 0h.1M8 11h.1m3.9 0h.1M8 15h.1m3.9 0h.1"/>',
  mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>'
 };
 const icon=name=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+dict[name]+'</svg>';
 document.querySelectorAll('[data-ico]').forEach(n=>n.innerHTML=icon(n.dataset.ico));
 const $=id=>document.getElementById(id);
 const setIcon=(id,ico)=>$(id).querySelector('i').innerHTML=icon(ico);
 return {icon,$,setIcon};
})();

;
/* DMU • local metric scene. +x east, +z south, +y up. */
'use strict';
const DMU = (() => {
  const D=window.CAMPUS, T=window.THREE;
  const {cos,sin,sqrt,hypot,abs,max,min,PI,atan2,floor,round}=Math, TAU=PI*2;
  const clamp=(n,a=0,b=1)=>max(a,min(n,b));
  const mix=(a,b,f)=>a+(b-a)*f;
  const turn=(a,x,z,cx=0,cz=0)=>[cx+x*cos(a)-z*sin(a),cz+z*cos(a)+x*sin(a)];
  const bearing=(a,b)=>atan2(b[1]-a[1],b[0]-a[0]);
  const len=(a,b)=>hypot(b[0]-a[0],b[1]-a[1]);
  const along=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)];
  const arc=(x,z,rx,rz,a,b,n,rot=0)=>Array.from({length:n+1},(_,i)=>turn(rot,rx*cos(mix(a,b,i/n)),rz*sin(mix(a,b,i/n)),x,z));
  const oval=(x,z,rx,rz=rx,n=28,a=0)=>arc(x,z,rx,rz,0,TAU,n,a).slice(1);
  const rect=(x,z,w,d,a=0)=>[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(p=>turn(a,...p,x,z));
  const between=(v,x,y)=>v>=min(x,y)&&v<=max(x,y);
  const winding=pp=>pp.reduce((v,p,i)=>{let q=pp[(i+1)%pp.length];return v+p[0]*q[1]-q[0]*p[1]},0);
  const inside=(x,z,p)=>{
    let ok=false;
    for(let i=0,j=p.length-1;i<p.length;j=i++){
      const a=p[i],b=p[j];
      if((a[1]>z)!=(b[1]>z) && x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])ok=!ok;
    }
    return ok;
  };
  function nearLine(x,z,pp){
    let dis=1e9;
    for(let i=1;i<pp.length;i++){
      const a=pp[i-1],b=pp[i],u=b[0]-a[0],v=b[1]-a[1],f=clamp(((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1));
      dis=min(dis,hypot(a[0]+u*f-x,a[1]+v*f-z));
    }
    return dis;
  }
  let seed=20261221;
  function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
  const pick=ar=>ar[floor(rand()*ar.length)];
  const decode=s=>{
    if(s instanceof Uint16Array)return s;
    const raw=atob(s),bytes=new Uint8Array(raw.length);
    for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
    return new Uint16Array(bytes.buffer);
  };
  const elev=decode(D.elevation),hills=decode(D.hills);
  // Local frame shared by the courtyard paving, entrance mesh and walking surface.
  const fifthWing=D.buildings.find(b=>b.id===1450427822).p;
  const fifth={
    a:bearing(fifthWing[5],fifthWing[6]),center:len(fifthWing[5],fifthWing[6])*10/16,
    grade:14.6,step:.16,run:.34,landing:2.34,
    at(u,v){return turn(this.a,u,v,...fifthWing[5])},
    uv(x,z){return turn(-this.a,x-fifthWing[5][0],z-fifthWing[5][1])},
    rise(u,v){
      if(v<0||v>this.landing+5*this.run)return 0;
      if(abs(u)<=3.94)return this.step*clamp(5-(v-this.landing)/this.run,0,5);
      if(u<0&&v>=.40&&v<=2.34)return this.step*5*clamp((u+14.5)/10.4);
      return 0;
    }
  };
  // Grade just the hardstanding. Keep the sloping roads beyond its edges.
  for(let j=143;j<181;j++)for(let i=101;i<131;i++){
    const [u,v]=fifth.uv(i*4-1024,j*4-768),k=j*513+i;
    const f=clamp(min(u+15,66-u,v+14,51-v)/10);
    elev[k]=round(mix(elev[k],fifth.grade*100,f*f*(3-2*f)));
  }
  const ground=(x,z)=>{
    const u=clamp((x+1024)*.25,0,511.999),v=clamp((z+768)*.25,0,383.999),i=floor(u),j=floor(v),k=j*513+i;
    const a=u-i,b=v-j;
    return (a+b<=1?elev[k]*(1-a-b)+elev[k+1]*a+elev[k+513]*b:elev[k+514]*(a+b-1)+elev[k+1]*(1-b)+elev[k+513]*(1-a))*.01;
  }
  const bounds=p=>{
    let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity;
    for(const [x,z] of p){x0=min(x0,x);z0=min(z0,z);x1=max(x1,x);z1=max(z1,z)}
    return [x0,z0,x1,z1]
  }
  const onBridge=(x,z)=>D.bridges.some(([w,p])=>nearLine(x,z,p)<w*.5+.3)||D.walks.some(p=>nearLine(x,z,p)<1.6);
  const water=(x,z)=>D.water.some(([p,...holes])=>inside(x,z,p)&&!holes.some(h=>inside(x,z,h)));
  // Small local buckets cover all movement probes (radius <= 1 m).
  const grid=new Map(),passages=[],empty=[];
  const bin=(x,z)=>floor(x/32)+4096*floor(z/32);
  const nearby=(x,z)=>grid.get(bin(x,z))||empty;
  function covers(q,x,z,pad){
    const [x0,z0,x1,z1]=q.b;
    if(x<x0-pad||z<z0-pad||x>x1+pad||z>z1+pad)return false;
    return inside(x,z,q.p)||(pad>0&&nearLine(x,z,q.loop)<pad);
  }
  function barrier(p,top=20){
    const b=bounds(p);
    const item={p,top,b,loop:[...p,p[0]]};
    for(let i=floor((b[0]-1)/32);i<=floor((b[2]+1)/32);i++)
      for(let j=floor((b[1]-1)/32);j<=floor((b[3]+1)/32);j++){
        const key=i+4096*j;
        if(!grid.has(key))grid.set(key,[]);
        grid.get(key).push(item);
      }
  }
  function passage(p,soffit,top){
    passages.push({p,soffit,top,b:bounds(p),loop:[...p,p[0]]});
  }
  function ceiling(x,z,pad=.4){
    let h=Infinity;
    for(const q of passages)if(covers(q,x,z,pad))h=min(h,q.soffit);
    return h;
  }
  function airFloor(x,z,pad=.8){
    let y=max(ground(x,z),obstacleHeight(x,z,pad));
    for(const q of passages)if(covers(q,x,z,pad))y=max(y,q.top);
    return y+2;
  }
  const omitted=[237584159,161142107,161142108,161142400,1409995956,219032056];
  const library={c:[4.1,183.8],ang:.586};
  for(const b of D.buildings) {
    if(b.id===1409995956){b.h=23.9;b.lv=4}
    b.y=ground(...b.xy);
    b.top=b.y+b.h;
    if(b.t!='garden'&&!omitted.includes(b.id))barrier(b.p,b.top+.6);
  }
  // Ring walls and overhead passages use exactly the arcs drawn by architecture().
  // The two library towers have separate footprints in buildings.js.
  barrier(rect(...library.c,119.25,106.4,library.ang),6.2+22.21);
  barrier(oval(...library.c,13.4,12.3,8,library.ang+PI/8),6.2+22.54);
  barrier(oval(167,-46,42,42),32);
  barrier(oval(158,-5,39,28),16.02);
  function obstacleHeight(x,z,padding=0){
    let h=0;
    for(const q of nearby(x,z)){
      if(covers(q,x,z,padding))h=max(h,q.top);
    }
    return h;
  }
  // At the same x,z a camera may be below an arcade or above its roof.
  // Select the open interval containing the current altitude, never jump between them.
  function flightBounds(x,z,y,pad=.62){
    let low=eyeLevel(x,z),high=Infinity;
    const roof=obstacleHeight(x,z,pad);
    if(roof)low=max(low,roof+.36);
    if(water(x,z)&&!onBridge(x,z))low=max(low,4.02);
    for(const q of passages){
      if(!covers(q,x,z,pad))continue;
      if(y>=q.top+.36)low=max(low,q.top+.36);
      else high=min(high,q.soffit-.36);
    }
    return {low,high};
  }
  function openAir(x,z,y,pad=.62){
    if(abs(x)>963||abs(z)>695)return false;
    const {low,high}=flightBounds(x,z,y,pad);
    return y>=low-1e-6&&y<=high+1e-6;
  }
  function canWalk(x,z,padding=.62,lift=0){
    if(lift>0)return openAir(x,z,eyeLevel(x,z)+lift,padding);
    if(abs(x)>963||abs(z)>695||obstacleHeight(x,z,padding))return false;
    return !water(x,z)||onBridge(x,z);
  }
  function cameraBlocked(x,z,y,pad=.3){
    if(y<max(ground(x,z),obstacleHeight(x,z,pad))+.3)return true;
    return passages.some(q=>y>q.soffit-.24&&y<q.top+.3&&covers(q,x,z,pad));
  }
  function tribune(x,z){
    const [u,v]=turn(.034,x+315,z-24);
    if(abs(v)>17.75||u> -49.72||u< -65.4)return 0;
    if(abs(v)>13.8)return 8+.2377*clamp((-u-49.85)/.5+.5,0,31);
    if(u>=-54.51)return 8+.177*clamp((-u-49.76)/.44+.5,0,11);
    return 0;
  }
  const eyeLevel=(x,z)=>{
    let y=max(ground(x,z),onBridge(x,z)?4.97:0);
    if(x>-45&&x<108&&z>75&&z<200){
      const [u,v]=turn(-library.ang,x-library.c[0],z-library.c[1]);
      if(abs(u)<21&&v>=-63&&v<-52)y=max(y,6.84-.13*clamp((-v-57.8)/.62,0,8));
    }
    if(abs(x-163)<12.9&&z>25&&z<28.51)y=max(y,7.4-.15*clamp((z-25.41)/.43,0,7));
    if(x>375&&x<392&&z>-46&&z<-39)y=max(y,11.19-.15*clamp((z+42.62+(x-383)*.056)/.37,0,7));
    if(x>-383&&x<-360&&z>3&&z<48)y=max(y,tribune(x,z));
    if(x>-582&&x<-530&&z>-155&&z<-120){
      const [u,v]=fifth.uv(x,z);
      const rise=fifth.rise(u-fifth.center,v);
      if(rise>0)y=max(y,fifth.grade+rise);
    }
    return y+1.72;
  };
  function safePoint(x,z,preferRoad=false){
    let candidate=null,best=1e6;
    if(!preferRoad&&canWalk(x,z))return [x,z];
    for(const [wd,p] of D.roads){
      for(let j=1;j<p.length;j++){
        const [ax,az]=p[j-1],vx=p[j][0]-ax,vz=p[j][1]-az,f=clamp(((x-ax)*vx+(z-az)*vz)/(vx*vx+vz*vz||1));
        const tx=ax+f*vx,tz=az+f*vz,dist=hypot(tx-x,tz-z)+(wd<2?3:0);
        if(dist<best&&canWalk(tx,tz)){best=dist;candidate=[tx,tz]}
      }
    }
    return candidate||[-43,57];
  }
  const palette={};
  function color(c){
    if(Array.isArray(c))return c;
    if(palette[c])return palette[c];
    const v=parseInt(c.replace('#',''),16);
    return palette[c]=[(v>>16)/255,((v>>8)&255)/255,(v&255)/255]
  }
  function shade(c,k){return color(c).map(u=>min(1,u*k))}
  const XZ=(pt,y)=>[pt[0],y,pt[1]];
  function tris(p,holes=[]){
    const pts=s=>s.map(([x,z])=>new T.Vector2(x,z));
    return T.ShapeUtils.triangulateShape(pts(p),holes.map(pts));
  }
  class Batch{
    constructor(){this.v=[];this.n=[];this.c=[];this.uv=[];this.idx=[];this.kind=[]}
    vertex(p,nn,col,u,v,mode){
      this.v.push(p[0],p[1],p[2]);this.n.push(nn[0],nn[1],nn[2]);this.c.push(col[0],col[1],col[2]);this.uv.push(u,v);this.kind.push(mode);
    }
    quad(p1,p2,p3,p4,nn,col,mode=16,us=1,vs=1,u0=0,v0=0,low=1){
      const i=this.v.length/3,c=color(col),cb=low===1?c:shade(c,low);
      this.vertex(p1,nn,cb,u0,v0+vs,mode);this.vertex(p2,nn,cb,u0+us,v0+vs,mode);
      this.vertex(p3,nn,c,u0+us,v0,mode);this.vertex(p4,nn,c,u0,v0,mode);
      this.idx.push(i,i+1,i+2,i,i+2,i+3);
    }
    wall(a,b,lo,hi,c,mode=16,u=1,v=1,offset=0,low=1){
      const x=b[0]-a[0],z=b[1]-a[1],l=hypot(x,z);
      if(l<.004)return;
      this.quad(XZ(a,lo),XZ(b,lo),XZ(b,hi),XZ(a,hi),[z/l,0,-x/l],c,mode,u,v,offset,0,low);
    }
    walls(p,lo,hi,c,mode=16,step=3.4,v=1,low=.88,open=false){
      for(let j=0;j<p.length-(open?1:0);j++){
        const a=p[j],b=p[(j+1)%p.length];
        this.wall(a,b,lo,hi,c,mode,max(1,round(len(a,b)/step)),v,0,low);
      }
    }
    flat(p,y,c,mode=16,holes=[]){
      const q=p.concat(...holes),k=this.v.length/3,cc=color(c);
      for(const a of q)this.vertex(XZ(a,y),[0,1,0],cc,a[0]/6,a[1]/6,mode);
      const t=tris(p,holes);for(const [a,b,d] of t)this.idx.push(k+a,k+b,k+d);
    }
    polygon(p,lo,hi,c,mode=16,roof=c,step=3.4,floors=1){
      this.walls(p,lo,hi,c,mode,step,floors);
      this.flat(p,hi,roof,17)
    }
    box(x,z,base,w,h,d,c,angle=0,mode=16,top=c,step=3.5,floors=1){
      const pp=rect(x,z,w,d,angle);
      this.walls(pp,base,base+h,c,mode,step,floors,.93);
      this.quad(XZ(pp[0],base+h),XZ(pp[1],base+h),XZ(pp[2],base+h),XZ(pp[3],base+h),[0,1,0],top,mode===19?19:16);
      return pp;
    }
    strip(a,b,y,w,h,c,mode=16){
      const [x,z]=along(a,b,.5);
      return this.box(x,z,y,len(a,b)+.012,h,w,c,bearing(a,b),mode);
    }
    cyl(x,z,y,r,h,c,n=12,r2=r,top=c,mode=16){
      const p=oval(x,z,r,r,n),q=oval(x,z,r2,r2,n);
      for(let i=0;i<n;i++){
        const j=(i+1)%n,a=(i+1.5)*TAU/n;
        this.quad(XZ(p[i],y),XZ(p[j],y),XZ(q[j],y+h),XZ(q[i],y+h),[cos(a),(r-r2)/(h||1),sin(a)],c,mode,1,1,0,0,.84)
      }
      if(r2>.008)this.flat(q,y+h,top,mode===19?19:16)
    }
    pole(a,b,r,c,n=6,r2=r){
      const aa=new T.Vector3(...a),bb=new T.Vector3(...b),v=bb.clone().sub(aa).normalize();
      const up=abs(v.y)<.94?new T.Vector3(0,1,0):new T.Vector3(1,0,0);
      const dir=up.cross(v).normalize(),other=v.clone().cross(dir).normalize();
      let prev=null;
      for(let j=0;j<=n;j++){
        const t=j*TAU/n,nor=dir.clone().multiplyScalar(cos(t)).addScaledVector(other,sin(t)),p=aa.clone().addScaledVector(nor,r).toArray(),q=bb.clone().addScaledVector(nor,r2).toArray();
        if(prev)this.quad(prev[0],p,q,prev[1],nor.toArray(),c);
        prev=[p,q];
      }
    }
    beam(a,b,lo,hi,w,c){
      this.pole(XZ(a,lo),XZ(b,hi),w,c,5)
    }
    geom(){
      const g=new T.BufferGeometry();
      for(const [k,q,d] of [['position',this.v,3],['normal',this.n,3],['tint',this.c,3],['uv',this.uv,2],['surface',this.kind,1]])g.setAttribute(k,new T.Float32BufferAttribute(q,d));
      g.setIndex(this.idx);g.computeBoundingSphere();return g;
    }
  }
  return {D,T,cos,sin,sqrt,hypot,abs,max,min,PI,TAU,atan2,floor,round,clamp,mix,turn,bearing,len,along,arc,oval,rect,between,winding,inside,nearLine,rand,pick,ground,hills,elev,bounds,onBridge,water,canWalk,safePoint,eyeLevel,obstacleHeight,barrier,passage,ceiling,airFloor,flightBounds,openAir,cameraBlocked,library,fifth,omitted,color,shade,XZ,tris,Batch};
})();

;
'use strict';
DMU.locations=[
 {id:'ring',name:'罗马柱广场',area:'西山',xy:[-63,57],height:13,view:[101,86,10,-124,14,40,42],walk:[-35,57,-157,57,.099],photo:2,desc:'穿过八根白色立柱，学汇楼和科学会馆在两侧展开，正前方是老图书馆。',keys:'罗马柱 学汇楼 科学会馆 老图书馆 校训 孔子'},
 {id:'lake',name:'心海湖',area:'湖畔',xy:[-87,-115],height:0,view:[61,45,22,-114,8,-109,47],walk:[-103,-76,-37,-106,-.01],photo:3,desc:'心海湖在东西山之间。沿岸望去，能看到树影、亲水步道和西山的弧形楼群。',keys:'湖畔 湖心岛 凌水河 心海'},
 {id:'library',name:'西山图书馆',area:'西山',xy:[4,184],height:30.1,view:[-7,39,54,23,17,150,47],walk:[49,95,31,145,.21],desc:'从学海路望向西山图书馆。换到空中，可以看到屋顶中央的多边形采光井。',keys:'新图书馆 新馆 书馆'},
 {id:'west',name:'西山体育场',area:'西山',xy:[-315,23],height:2,view:[-224,71,129,-324,9,18,54],walk:[-272,10,-380,30,.015],desc:'西侧蓝色顶棚下是主席台，北弯道和东侧直道旁有彩色看台。穿过东侧栏杆间的入口可以走上跑道。',keys:'西操 西山操场 运动场 球场 田径场'},
 {id:'gym',name:'体育馆',area:'东山',xy:[167,-46],height:27,view:[-7,78,111,163,21,-40,45],walk:[167,54,163,-43,.137],desc:'体育馆的圆形屋顶紧邻心海湖，向北可以找到游泳馆和东山体育场。',keys:'体育中心 圆顶'},
 {id:'east',name:'东山体育场',area:'东山',xy:[16,-229],height:2,view:[97,85,-115,11,11,-235,49],walk:[22,-239,-69,-268,.022],desc:'沿着跑道向西看，越过湖畔的树梢，就是西山校区。',keys:'东操 东山操场 运动场 球场 田径场'},
 {id:'main',name:'综合楼',area:'东山',xy:[533,-91],height:42,view:[518,36,121,529,17,-81,43],walk:[532,-14,531,-91,.19],photo:4,desc:'两翼微微折转的综合楼面向楼前花园，远航楼就在它的西侧。',keys:'主楼 行政楼'},
 {id:'gate',name:'海大校门',area:'东山',xy:[459,294],height:6,view:[438,10,323,463,8.26,295,54],walk:[445,319,464,294,.023],photo:1,desc:'从凌海路一侧的石门进校，经过引航桥，沿路可以走向东山教学区。',keys:'大门 东门 正门 南门 引航桥 凌海路1号 校门'},
 {id:'compass',name:'司南广场',area:'西山',xy:[-299,-108],height:5,view:[-237,38,-29,-303,13,-111,41],walk:[-286,-90,-299,-109,.045],desc:'以司南雕塑为中心，几条校园道路在这里交会。向东可去心海湖，向西是生活区。',keys:'司南 指南针 生活区'},
 {id:'overview',name:'校园全景',area:'大连海事大学',xy:[0,0],height:0,view:[23,645,690,-20,-62,-4,54],walk:[62,21,-111,-109,-.025],photo:0,desc:'从空中俯瞰东西山，沿着心海湖和凌水河辨认教学楼、运动场与宿舍区。',keys:'全校 大地图 鸟瞰 东山 西山 全景'}
];
DMU.route=['gate','main','gym','east','lake','compass','west','ring','library','overview'];
DMU.gallery=[
 ['校园航拍','从西山望向东山，远处可见海岸和星海湾大桥。','overview'],
 ['海大校门','石墙上的校名与浮雕，是进入校园时最先看到的细节。','gate'],
 ['罗马柱广场','从广场正面看环形教学楼和老图书馆。','ring'],
 ['心海湖畔','从湖畔上空回望西山，树影沿着水岸铺开。','lake'],
 ['综合楼前','楼前花园与雕塑，背后是折线形的综合楼。','main'],
 ['校园一角','绿地上的 GO TO SEA 景观字。','overview'],
 ['航海教学','学校官网展示的航海教学场景。','overview']
];
DMU.byId=Object.fromEntries(DMU.locations.map(p=>[p.id,p]));
// This building also has its own panorama when WebGL is unavailable.
DMU.byId.b1450427822={
 id:'b1450427822',b:1450427822,name:'英华五号公寓',area:'西山',xy:[-580.5,-129.4],height:42.6,
 view:[-495.92,77.91,-51.51,-580.77,33,-127.71,51],
 walk:[...DMU.fifth.at(DMU.fifth.center-1.8,17),...DMU.fifth.at(DMU.fifth.center,0),.19]
};
DMU.extra=[
 {name:'老图书馆',xy:[-190,57],height:44,to:'ring',b:161142400},
 {name:'学汇楼',xy:[-118,121],height:28,to:'ring',b:161142107},
 {name:'科学会馆',xy:[-116,-6],height:28,to:'ring',b:161142108},
 {name:'远航楼',xy:[378,-85],height:25,b:219032081},
 {name:'游泳馆',xy:[90,-111],height:16,b:1454637327},
 {name:'海大展馆',xy:[461,194],height:18,b:1452502559},
 {name:'天象馆',xy:[216,-236],height:20,b:1453832972},
 {name:'中心食堂',xy:[-422,-229],height:17,b:1298333963},
 {name:'航海楼',xy:[237,-311],height:24,b:219032242}
];

;
/* Static, batched geometry, solar depth pass and lake reflections. No network requests. */
'use strict';
DMU.Engine=(()=>{
  const {T,D,clamp,min,max,PI,TAU,ground,round,cos,sin,abs,hypot}=DMU;
  const vertex=`
  attribute vec3 tint;
  attribute float surface;
  varying vec2 fuv;
  varying vec3 world,baseColor,face;
  varying float matID;
  void main(){
    world=position;
    fuv=uv;
    baseColor=tint;
    matID=surface;
    face=normal;
    gl_Position=projectionMatrix * viewMatrix * vec4(position,1.0);
  }`;
  const common=`
  varying vec2 fuv;
  varying vec3 world,baseColor,face;
  varying float matID;
  uniform float dusk,stamp,depthSize;
  uniform vec3 sun;
  uniform sampler2D solarDepth;
  uniform mat4 solarMatrix;
  uniform sampler2D txSky,txDusk;
  const float TAU=6.28318530718;
  float hash21(vec2 pp){
    vec3 p3=fract(vec3(pp.xyx)*vec3(.1031,.103,.0973));
    p3+=dot(p3,p3.yzx+33.33);
    return fract((p3.x+p3.y)*p3.z);
  }
  float noise2(vec2 p){
    vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash21(i),hash21(i+vec2(1.,0.)),f.x),mix(hash21(i+vec2(0.,1.)),hash21(i+1.),f.x),f.y);
  }
  vec3 skyColor(vec3 r){
    float a=atan(r.x,r.z)/TAU;
    vec2 uv=vec2(fract(.396+a),clamp(.9142857-asin(clamp(r.y,-1.,1.))*.582,0.,.99));
    vec3 c=texture2D(txSky,uv).rgb;
    c=pow(max(c,vec3(.0001)),vec3(.925))*vec3(.966,1.065,1.102);
    c=mix(vec3(.882,.921,.96),c,smoothstep(-.05,.32,r.y));
    vec3 evening=texture2D(txDusk,uv).rgb;
    float glow=pow(max(dot(r,normalize(vec3(sun.x,.15,sun.z))),0.),3.);
    evening=mix(evening*vec3(.53,.63,.83),vec3(.972,.566,.381),exp(-13.*abs(r.y))*(.49+glow*.46));
    return mix(c,evening,dusk);
  }
  vec3 haze(vec3 c,vec3 ray,float d){
    vec3 fog=mix(vec3(.768,.845,.924),vec3(.45,.497,.62),dusk);
    float heightFactor=1.-.48*smoothstep(210.,730.,cameraPosition.y);
    float h=1.-exp(-pow(max(.0,d-58.)*.000697*heightFactor,1.58));
    return mix(c,fog,clamp(h,0.,.985));
  }
  float sampleShadow(vec2 u,float z){
    return step(z,texture2D(solarDepth,u).r);
  }
  float shadeAt(vec3 pos,vec3 n){
    vec3 p=(solarMatrix*vec4(pos+n*.066,1.)).xyz*.5+.5;
    if(p.x<=.001||p.x>=.999||p.y<=.001||p.y>=.999||p.z>=1.0)return 1.0;
    float z=p.z-(.000047+.000175*(1.-abs(dot(n,sun))))*(4096./depthSize);
    vec2 p0=p.xy*depthSize-.5,f=fract(p0),u=(floor(p0)+.5)/depthSize;
    vec2 k=vec2(1./depthSize,0.);
    float a=mix(sampleShadow(u,z),sampleShadow(u+k.xy,z),f.x);
    float b=mix(sampleShadow(u+k.yx,z),sampleShadow(u+k.xx,z),f.x);
    return mix(a,b,f.y);
  }
  vec3 lit(vec3 c,float ndl,float sky,float sh){
    vec3 amb=mix(vec3(.49,.538,.651),vec3(.26,.339,.49),dusk)*(.92+.16*sky);
    vec3 direct=mix(vec3(.817,.718,.531),vec3(.26,.129,.071),dusk);
    return c*(amb+direct*ndl*sh);
  }
  vec3 grade(vec3 c){
    vec3 curve=smoothstep(vec3(-.04),vec3(1.064),c);
    return clamp(mix(c,curve,.32)*vec3(1.035,1.,.983)+vec3(.002,.002,.008),0.,1.);
  }
  `;
  const solid=common+`
  uniform sampler2D wallTex;
  void main(){
    vec3 N=normalize(face),V=cameraPosition-world;
    float dist=length(V);V/=dist;
    if(abs(N.y)<.4&&dot(N,V)<0.)N=-N;
    float ndl=max(0.,dot(N,sun)),sh=shadeAt(world,N);
    vec3 albedo=baseColor;
    vec3 extra=vec3(0.);
    float spec=0.;
    if(matID<15.5){
      float id=floor(matID+.5);
      vec2 t=vec2(mod(id,4.),floor(id/4.));
      vec2 m=fuv;
      vec2 q=fract(m);
      vec2 coord=(t+mix(vec2(.002),vec2(.998),q))*.25;
      vec4 samp=texture2DGradEXT(wallTex,coord,dFdx(m)*.25,dFdy(m)*.25);
      float glass=smoothstep(.63,.91,samp.a);
      vec2 cell=floor(m)+floor(world.xz*.018);
      float variation=hash21(cell+vec2(2.44*id,0.));
      albedo*=samp.rgb*1.092;
      if(id<12.){
        vec3 pane=samp.rgb*(.84+.48*variation);
        if(id==6.&&samp.a>.54&&samp.a<.62)albedo=samp.rgb;
        float curtain=step(.63,variation)*step(q.x,.15+.47*hash21(cell+2.1));
        pane=mix(pane,vec3(.69,.66,.59)*(.71+.16*sin(q.x*85.)),curtain*.54);
        albedo=mix(albedo,pane,glass);
        spec=glass;
        if(variation>.685)extra+=dusk*glass*vec3(1.,.79,.48)*(.35+variation*.4);
      }
    }else if(matID<17.5&&matID>16.5){
      vec2 p=world.xz;
      albedo*=.916+.095*hash21(floor(p*.54))+.064*noise2(p*2.);
      float grout=max(step(.975,fract(p.x*.27)),step(.975,fract(p.y*.27)));
      albedo*=1.-.124*grout*(1.-smoothstep(42.,185.,dist));
    }else if(matID>17.5&&matID<18.5){
      spec=.93;
    }else if(matID>19.5&&matID<23.5){
      // Each dorm bay has a recessed, three-part window with a transom.
      // Grey infill starts above the first two floors, with a pale band every other floor.
      vec2 q=fract(fuv);
      vec2 t=abs(q-.5);
      float aa=clamp(fwidth(fuv.x)+fwidth(fuv.y),.0007,.08);
      vec2 joints=abs(fract(fuv*vec2(3.,4.))-.5);
      float seam=smoothstep(.489-aa*.46,.497,max(joints.x,joints.y));
      albedo*=.971+.048*hash21(floor(fuv*vec2(3.,4.)))+.037*(noise2(world.xy*19.+world.zy*13.)-.5);
      albedo*=1.-.23*seam*(1.-smoothstep(21.,94.,dist));
      if(matID<22.5){
        vec2 extent=vec2(.333,.252);
        vec2 pc=vec2(t.x,abs(q.y-.473));
        float windowMask=1.-smoothstep(.0,.36*aa,max(pc.x-extent.x,pc.y-extent.y));
        if(matID>20.5&&t.x<.348){
          float band=step(.725,q.y)+step(q.y,.221);
          vec3 infill=q.y>.72?vec3(.557,.563,.59):matID>21.5?vec3(.936,.927,.898):baseColor;
          albedo=mix(albedo,infill*(.963+.038*noise2(world.xy*16.+world.zy*14.)),band);
        }
        vec2 cell=floor(fuv);
        float k=hash21(cell+vec2(36.,8.));
        float rv=hash21(cell+13.2);
        float border=min(extent.x-pc.x,extent.y-pc.y);
        float mullion=min(abs(t.x-.184),abs(q.y-.383));
        float frame=1.-smoothstep(.004,.008+aa*.51,min(mullion,border*.62));
        float rail=1.-smoothstep(.001,.004+aa*.27,abs(q.y-.718));
        float closed=step(.31,rv)*step(.475-.32*rv,abs(q.x-.43-.15*k))*step(.384,q.y);
        vec3 pane=mix(vec3(.115,.172,.216),vec3(.26,.33,.36),k);
        pane=mix(pane,mix(vec3(.61,.61,.57),vec3(.44,.53,.64),k)*(.88+.12*sin(139.*q.x)),closed);
        pane*=.61+.39*smoothstep(0.,.039,border);
        if(k>.665)extra+=dusk*windowMask*vec3(1.,.77,.49)*(.29+.34*rv)*(1.-frame);
        pane=mix(pane,vec3(.845,.841,.804),max(frame,rail));
        spec=windowMask*(1.-frame)*(.89-.43*closed);
        albedo=mix(albedo,pane,windowMask);
        albedo*=1.-.21*(1.-smoothstep(.0,.02,abs(border+.005)))*(1.-windowMask);
      }
    }else if(matID>23.5&&matID<24.5){
      vec2 p=abs(fract(fuv)-.5)*2.;
      float k=1.-smoothstep(.58,1.,fwidth(fuv.x));
      if(k>.5&&(p.x>.943||length(vec2(p.x,max(0.,p.y-.4)))>1.016))discard;
      albedo*=1.+k*(.13-.32*p.x*p.x-.19*fuv.y+.09*hash21(floor(fuv)));
    }else if(matID>18.5){
      extra+=baseColor*(.34+dusk*1.66);
    }
    vec3 c=lit(albedo,ndl,N.y,sh);
    if(spec>.01){
      vec3 R=reflect(-V,N);float sky=clamp(R.y*2.1+.45,0.,1.);
      vec3 environment=mix(vec3(.095,.175,.204),skyColor(normalize(vec3(R.x,abs(R.y)+.07,R.z))),sky);
      float fr=.267+.48*pow(1.-abs(dot(N,V)),3.);
      c=mix(c,environment,spec*fr*(.72+.27*sh));
      c+=vec3(.88,.83,.61)*sh*spec*pow(max(dot(R,sun),0.),140.)*.7;
    }
    c+=extra;
    gl_FragColor=vec4(haze(grade(c),-V,dist),1.);
  }
  `;
  const groundFrag=common+`
  uniform sampler2D landTex,maskTex,detailTex;
  float paint(float a,float w){
    return 1.-smoothstep(w,w+max(fwidth(a)*.85,.004),abs(a));
  }
  vec3 stadium(vec3 old,vec2 local,float orientation,float dist){
    float sn=sin(orientation),cs=cos(orientation);
    vec2 uv=mat2(cs,-sn,sn,cs)*local;
    vec2 p=abs(uv);
    float curve=length(vec2(p.x,max(0.,p.y-42.5)));
    if(curve>(orientation<-.5?48.:55.3))return old;
    if(curve>48.){
      float rim=abs(curve-48.18);
      vec3 strip=vec3(.395,.521,.426)*(.97+.046*noise2(uv*6.));
      return mix(strip,vec3(.827,.803,.744),.83*(1.-smoothstep(.041,.11,rim)));
    }
    float ink=0.;
    float grit=hash21(floor(world.xz*110.))-.5;
    vec3 turf=vec3(.628,.256,.184)+grit*.065;
    bool westField=orientation>-.5;
    if(westField)turf=vec3(.72,.357,.246)+grit*.054;
    float blur=1.-smoothstep(30.,335.,dist);
    if(curve>=36.35&&curve<46.48){
      float lane=(curve-36.5)/1.22;
      float edge=abs(fract(lane+.5)-.5);
      float line=1.-smoothstep(.027,.029+max(fwidth(lane),.001)*.77,edge);
      ink=max(ink,line*(.52+.48*blur));
      turf+=.032*fract(lane)*vec3(1.,.68,.49);
      if(uv.x<0.&&uv.y>22.&&uv.y<42.)ink=max(ink,paint(uv.y-37.4,.06));
      if(uv.x>0.&&abs(uv.y)<30.)ink=max(ink,paint(fract(uv.y*.2+.5)-.5,.017)*.38);
    }else if(curve>46.5||curve<36.35){
      turf+=vec3(.048,.049,.033);
    }
    if(p.x<=34.&&p.y<=52.5){
      float stripe=step(10.4,mod(uv.y+52.,20.8));
      turf=vec3(.235,.476,.208)+vec3(.045,.047,.022)*stripe;
      if(westField){
        stripe=step(5.2,mod(uv.y+52.,10.4));
        turf=vec3(.221,.435,.138)+vec3(.102,.105,.031)*stripe;
        turf+=.016*vec3(1.,.68,.53)*noise2(uv*vec2(1.4,28.));
      }
      turf+=grit*.059+(noise2(uv*.61)-.5)*.042;
      ink=max(ink,paint(max(p.x-33.51,p.y-52.),.086));
      ink=max(ink,paint(uv.y,.065));
      ink=max(ink,paint(length(p)-9.15,.069));
      ink=max(ink,paint(max(p.x-20.16,35.5-p.y),.073));
      ink=max(ink,paint(max(p.x-9.15,46.49-p.y),.071));
      if(p.y<35.5)ink=max(ink,paint(length(vec2(p.x,41.-p.y))-9.15,.074));
      if(p.x<.24&&abs(41.-p.y)<.24)ink=1.;
    }
    return mix(turf,vec3(.94,.92,.82),ink*.91);
  }
  void main(){
    vec3 V=cameraPosition-world;float dist=length(V);
    float typ=texture2D(maskTex,fuv).r;
    if(typ>.923)discard;
    vec3 c=texture2D(landTex,fuv).rgb;
    vec2 tile=typ<.26?vec2(0.):typ<.49?vec2(1.,0.):typ<.74?vec2(0.,1.):vec2(1.);
    vec2 scale=typ<.26?world.xz*.19:typ<.49?world.xz*.23:world.xz*.34;
    float dt=texture2DGradEXT(detailTex,(tile+fract(scale))*.5,dFdx(scale)*.5,dFdy(scale)*.5).r;
    c*=1.+(dt-.64)*(1.08-smoothstep(20.,310.,dist)*.72);
    if(typ<.26)c*=vec3(.924,1.031,.939);
    // Stone apron follows the terrain mesh right to the library steps.
    vec2 entrance=mat2(.8332,-.553,.553,.8332)*(world.xz-vec2(4.1,183.8));
    if(entrance.y< -51.&&entrance.y> -95.){
      vec2 p=entrance;
      float edge=abs(p.x);
      if((edge<43.&&p.y> -70.)||(edge<25.&&p.y> -83.)||edge<5.5){
        vec2 f=p*vec2(.58,1.16);
        vec2 lines=abs(fract(f)-.5);
        float joint=smoothstep(.478,.50,max(lines.x,lines.y))*(1.-smoothstep(25.,75.,dist));
        float trim=min(abs(edge-4.9),abs(edge-21.4));
        c=mix(vec3(.69,.677,.638),vec3(.43,.457,.46),1.-smoothstep(.10,.19,trim));
        c*=(.908+.096*hash21(floor(f))+.07*noise2(p*13.))*(1.-joint*.21);
      }
    }
    vec2 court=world.xz-vec2(-127.,57.);
    float radius=length(court),lane=min(abs(court.x),abs(court.y));
    bool apron=court.x>46.&&court.x<100.&&abs(court.y)<30.;
    bool yuan=world.x>343.&&world.x<423.&&world.z> -46.&&world.z< -5.;
    if(radius<54.||apron||yuan){
      if(radius<34.6&&lane>4.6&&max(abs(court.x),abs(court.y))>8.5){
        c=vec3(.37,.49,.23)*(.68+.41*dt+.16*noise2(court*.66));
      }else{
        vec2 p=yuan?world.xz:court;
        vec2 f=p*(apron?vec2(3.,1.5):yuan?vec2(.7):vec2(1.6));
        vec2 gap=abs(fract(f)-.5);
        float seams=smoothstep(.466,.5,max(gap.x,gap.y))*(1.-smoothstep(20.,80.,dist));
        c=(apron?vec3(.755,.655,.607):vec3(.721,.698,.673))*(.88+.095*hash21(floor(f))+.09*dt-seams*.36);
        float border=min(abs(radius-35.),abs(radius-48.4));
        if(apron)border=min(abs(abs(court.x-82.)-abs(court.y)),abs(abs(court.y)-23.));
        if(yuan)border=min(abs(mod(p.x,5.6)-2.8),abs(mod(p.y,5.6)-2.8))*5.;
        float width=apron?.48:.18;
        c=mix(c,apron?vec3(.44,.219,.19):vec3(.34,.28,.257),1.-smoothstep(width-.05,width+.04,border));
      }
    }
    if(world.x< -516.&&world.x> -613.&&world.z< -74.&&world.z> -161.){
      vec2 p=mat2(.96428,-.26491,.26491,.96428)*(world.xz-vec2(-582.39,-152.01));
      if(p.x>-.5&&p.x<56.&&p.y>-.5&&p.y<48.){
        float grit=(hash21(floor(p*109.))-.5)*(1.-smoothstep(6.,64.,dist));
        float joint=min(abs(p.y-4.7),abs(p.x-45.4));
        vec3 pavement=vec3(.525,.516,.509)*(.94+.063*noise2(p*.5)+.097*grit+.049*noise2(p*4.));
        if(p.x>45.4&&p.x<52.2&&p.y>7.)pavement=vec3(.63,.617,.589)*(.87+.079*dt+.09*grit);
        if(joint<.092)pavement*=.64+.18*step(.5,fract((p.x+p.y)*9.));
        c=pavement*(.74+.26*smoothstep(0.,1.62,min(p.x,p.y)));
      }
    }
    vec2 west=world.xz-vec2(-315.,24.),east=world.xz-vec2(16.,-229.);
    if(dot(west,west)<9900.)c=stadium(c,west,-.034,dist);
    if(west.x> -90.&&west.x<75.&&abs(west.y)<111.){
      vec2 pitch=mat2(.999422,.033993,-.033993,.999422)*west;
      vec2 south=world.xz-vec2(-283.41,111.87);
      float distGate=abs(dot(south,vec2(.84327,-.53749)));
      float forward=dot(south,vec2(.53749,.84327));
      bool atEntry=(pitch.x>48.1&&pitch.x<61.&&abs(pitch.y+32.)<3.93)||
        (pitch.y< -75.&&pitch.y> -107.&&abs(pitch.x+42.14)<3.65)||
        (pitch.x< -50.&&pitch.x> -80.&&abs(pitch.y+54.55)<2.95)||
        (forward> -5.1&&forward<16.8&&distGate<2.88);
      if(atEntry){
        vec2 f=fract(pitch*vec2(1.25,2.5));
        float joints=smoothstep(.46,.495,max(abs(f.x-.5),abs(f.y-.5)));
        c=vec3(.677,.656,.617)*(.88+.13*dt+.071*noise2(pitch*4.)-.16*joints*(1.-smoothstep(6.,44.,dist)));
      }
    }
    if(dot(east,east)<8600.)c=stadium(c,east,-1.216,dist);
    vec3 N=normalize(face);
    float ndl=max(0.,dot(N,sun));float sh=shadeAt(world,N);
    c=lit(c,ndl,1.,sh);
    gl_FragColor=vec4(haze(grade(c),-V/dist,dist),1.);
  }`;
  const plants=common+`
  uniform sampler2D treeTex;
  void main(){
    vec4 p=texture2D(treeTex,fuv);
    if(p.a<.36)discard;
    vec3 V=cameraPosition-world;float dist=length(V);
    float sh=shadeAt(world+sun*.49,vec3(0,1,0));
    vec3 c=p.rgb*baseColor;
    float grad=smoothstep(.20,.90,matID);
    c*=mix(.78,1.13,grad);
    c=lit(c,.70+grad*.18,1.,mix(.24,1.,sh));
    gl_FragColor=vec4(haze(grade(c),-V/dist,dist),1.);
  }`;
  const shadePlants=`
  uniform sampler2D treeTex;
  varying vec2 fuv;
  void main(){if(texture2D(treeTex,fuv).a<.50)discard;gl_FragColor=vec4(1.);}
  `;
  const distant=common+`
  void main(){
    vec3 ray=world-cameraPosition;
    vec3 c=baseColor*(.84+noise2(world.xz*.019)*.24)*(1.-.53*dusk);
    gl_FragColor=vec4(haze(c,normalize(ray),length(ray)),1.);
  }`;
  const heavens=common+`
  varying vec3 direction;
  void main(){
    vec3 d=normalize(direction);
    vec3 c=skyColor(d);
    float horizon=1.-smoothstep(.0,.118,abs(d.y));
    c=mix(c,mix(vec3(.765,.846,.905),vec3(.49,.543,.663),dusk),horizon*.92);
    float sd=pow(max(0.,dot(d,sun)),220.);
    c+=vec3(1.,.96,.8)*sd*.27*(1.-dusk);
    gl_FragColor=vec4(c,1.);
  }`;
  const ocean=common+`
  uniform sampler2D reflectTex;
  uniform mat4 mirrorVP;
  uniform float canReflect;
  void main(){
    vec3 V=cameraPosition-world;float dist=length(V);V/=dist;
    vec2 p=world.xz;
    float t=stamp*.34;
    float w=noise2(p*vec2(.43,1.71)+vec2(t,-t))-.5;
    float ww=noise2(p*vec2(1.64,3.76)-vec2(t*.36,t*.85))-.5;
    float broad=noise2(p*.088+vec2(t*.13,t*.1))-.5;
    vec3 N=normalize(vec3(.085*w+.05*ww,1.,.115*ww+.085*w));
    vec3 R=reflect(-V,N);
    float amount=.32+.49*pow(1.-max(0.,V.y),3.);
    vec3 reflected=skyColor(R);
    if(canReflect>.5&&world.y>1.){
      vec4 pr=mirrorVP*vec4(world,1.);
      vec2 r=pr.xy/pr.w*.5+.5;
      r+=vec2(w*.014,(w+ww)*.028)*clamp(120./max(dist,1.),.36,2.);
      if(pr.w>.0&&r.x>0.&&r.x<1.&&r.y>0.&&r.y<1.)reflected=texture2D(reflectTex,r).rgb;
    }
    vec3 lake=mix(vec3(.047,.265,.305),vec3(.035,.13,.20),dusk);
    if(world.y<1.)lake=vec3(.04,.32,.48)*(1.-dusk*.51);
    vec3 c=mix(lake,reflected,amount)+vec3(.033,.072,.073)*(w+ww+broad);
    c*=.72+.28*shadeAt(world,vec3(0.,1.,0.));
    c+=pow(max(dot(R,sun),0.),540.)*vec3(1.,.92,.72)*1.6;
    gl_FragColor=vec4(haze(grade(c),-V,dist),1.);
  }`;
  const earlyGPU=()=>{
    const cc=document.createElement('canvas');
    const gl=cc.getContext('webgl2',{powerPreference:'high-performance'});
    if(!gl)return null;
    const dbg=gl.getExtension('WEBGL_debug_renderer_info');
    const gpu=dbg?gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL):'';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return gpu||'WebGL2';
  };
  const texture=async (name,src=window.ARC[name],fast=false)=>{
    if(!src)throw new Error('Missing local texture '+name);
    let im=new Image();im.src=src;
    await im.decode();
    const tex=new T.Texture(im);
    tex.flipY=false;tex.needsUpdate=true;tex.anisotropy=fast?1:4;
    if(name==='surface'){tex.magFilter=T.NearestFilter;tex.minFilter=T.NearestFilter;tex.generateMipmaps=false}
    return tex;
  };
  const U=x=>({value:x});
  class Engine{
    constructor(canvas,gpu){
      this.low=/swiftshader|llvmpipe|basic render|warp/i.test(gpu);
      this.mobile=Math.min(innerWidth,innerHeight)<680&&matchMedia('(any-pointer:coarse)').matches||innerWidth<700;
      this.mobile=this.mobile||/Android|iPhone|iPad|MicroMessenger/i.test(navigator.userAgent);
      this.low=this.low||this.mobile;
      this.gpu=gpu;
      this.renderer=new T.WebGLRenderer({canvas,antialias:!this.low,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false});
      this.renderer.autoClear=true;
      this.renderer.setClearColor(0xc3d8e6);
      this.renderer.outputColorSpace=T.SRGBColorSpace;
      this.camera=new T.PerspectiveCamera(49,1,.4,10500);
      this.mirror=new T.PerspectiveCamera();
      this.scene=new T.Scene();
      this.dynamic=[];
      this.casters=[];this.extras=[];
      this.duskTarget=0;this.time=0;this.mirrorUpdate=-1;this.useReflections=!this.low;
      this.quality=this.mobile?.89:this.low?.74:1.05;
      this.hasWater=false;this.frustum=new T.Frustum();this.mvp=new T.Matrix4();
      this.reflectionZones=[[-85,2,-95,126],[87,2,33,59],[178,2,133,89],[280,2,210,95],[423,2,232,97],[571,2,180,128],[664,2,43,92],[506,2,-224,165],[-263,2,-294,106]].map(([x,y,z,r])=>new T.Sphere(new T.Vector3(x,y,z),r));
      this.resize();
    }
    resize(){
      const scene=document.getElementById('scene');
      const w=Math.max(1,scene.clientWidth),h=Math.max(1,scene.clientHeight);
      this.camera.aspect=w/h;this.camera.updateProjectionMatrix();
      const detail=this.settled||this.quality>1.3;
      const q=this.settled?1.5:this.quality;
      const ratio=Math.min(devicePixelRatio*q,Math.sqrt((this.mobile?(detail?2600000:720000):5600000)/(w*h)),q*1.45);
      this.renderer.setPixelRatio(ratio);
      this.renderer.setSize(w,h,false);
      this.mirrorUpdate=-1;
    }
    async init(){
      const names=['land','surface','detail','wall','trees','sky','dusk'];
      let tex={};
      await Promise.all(names.map(async n=>{tex[n]=await texture(n,window.DMU_SMALL?.[n]||window.ARC[n],this.mobile)}));
      const sz=this.mobile?1024:this.low?2048:4096;
      const ds=new T.WebGLRenderTarget(sz,sz,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:true});
      ds.depthTexture=new T.DepthTexture(sz,sz,T.UnsignedIntType);
      this.solar=ds;
      this.reflect=new T.WebGLRenderTarget(this.low?512:960,this.low?288:540);
      const dir=new T.Vector3(.92,.89,.79).normalize();
      this.light=new T.OrthographicCamera(-956,956,808,-808,5,3400);
      this.light.position.copy(dir).multiplyScalar(1650);this.light.lookAt(0,0,0);
      this.light.updateMatrixWorld(true);
      const mat=new T.Matrix4().multiplyMatrices(this.light.projectionMatrix,this.light.matrixWorldInverse);
      this.u={dusk:U(0),stamp:U(0),sun:U(dir),depthSize:U(sz),txSky:U(tex.sky),txDusk:U(tex.dusk),wallTex:U(tex.wall),treeTex:U(tex.trees),landTex:U(tex.land),detailTex:U(tex.detail),maskTex:U(tex.surface),solarDepth:U(ds.depthTexture),solarMatrix:U(mat),reflectTex:U(this.reflect.texture),mirrorVP:U(new T.Matrix4()),canReflect:U(0)};
      const mobileWater=common+`
        void main(){
          vec3 ray=world-cameraPosition;
          float k=clamp(abs(normalize(ray).y)*2.,0.,1.);
          vec3 c=mix(vec3(.55,.74,.84),vec3(.055,.34,.425),k);
          c+=.014*sin(world.x*.4+world.z*1.3+stamp);
          gl_FragColor=vec4(haze(c*(1.-.58*dusk),ray,length(ray)),1.);
        }`;
      const matx=(frag,ver=vertex)=>new T.ShaderMaterial({uniforms:this.u,vertexShader:ver,fragmentShader:frag.replaceAll('texture2DGradEXT','textureGrad'),side:T.DoubleSide});
      this.m={solid:matx(solid),land:matx(groundFrag),trees:matx(plants),far:matx(distant),water:matx(this.mobile?mobileWater:ocean),shadow:matx('void main(){gl_FragColor=vec4(1.);}'),leaf:matx(shadePlants)};
      const sk=matx(heavens,`varying vec3 direction;void main(){direction=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p.xyww;}`);
      sk.depthWrite=false;sk.side=T.BackSide;
      this.sky=new T.Mesh(new T.SphereGeometry(4400,48,20),sk);
      this.sky.frustumCulled=false;this.sky.renderOrder=9;
      this.scene.add(this.sky);
      return this;
    }
    adapt(now){
      // Reduce fill rate only after sustained, measured stalls during movement.
      if(!this.mobile||document.getElementById('quality').value!=='auto')return;
      const elapsed=now-this.prevDraw;
      this.prevDraw=now;
      if(!(elapsed>0&&elapsed<170))return;
      this.samples=(this.samples||0)+1;
      this.total=(this.total||0)+elapsed;
      if(this.samples<36)return;
      const mean=this.total/this.samples;
      this.samples=this.total=0;
      if(mean>39&&this.quality>.55){
        this.quality=Math.max(.54,this.quality-.12);this.resize();
      }else if(mean<23&&this.quality<.89){
        this.quality=Math.min(.89,this.quality+.06);this.resize();
      }
    }
    async enhance(){
      if(!window.DMU_SMALL||this.enhancing)return;
      this.enhancing=true;
      for(const [name,key] of [['wall','wallTex'],['land','landTex'],['trees','treeTex'],['surface','maskTex'],['detail','detailTex'],['sky','txSky'],['dusk','txDusk']]){
        try{
          const next=await texture(name);
          await new Promise(resolve=>window.requestIdleCallback?window.requestIdleCallback(()=>resolve(),{timeout:1600}):setTimeout(resolve,30));
          const old=this.u[key].value;
          this.u[key].value=next;this.textureChanged=true;old.dispose();
        }catch{ /* Keep the working preview if the network is slow or offline. */ }
      }
    }
    add(g,type='solid',cast=true,dist=0){
      if(!g||(!g.isBufferGeometry&&!g.v.length))return;
      const mesh=new T.Mesh(g.isBufferGeometry?g:g.geom(),this.m[type]);
      if(this.mobile&&dist)dist*=.69;
      mesh.userData={type,cast,dist};
      if(dist)this.extras.push(mesh);
      if(cast)this.casters.push(mesh);
      if(type==='water'){this.water=mesh;mesh.renderOrder=3}
      if(type==='trees')mesh.renderOrder=1;
      this.scene.add(mesh);
      return mesh;
    }
    shadow(){
      const state=[];
      for(const o of this.scene.children){
        state.push([o,o.visible,o.material]);
        o.visible=!!o.userData.cast;
        if(o.visible)o.material=o.userData.type==='trees'?this.m.leaf:this.m.shadow;
      }
      this.renderer.setRenderTarget(this.solar);
      this.renderer.render(this.scene,this.light);
      this.renderer.setRenderTarget(null);
      for(const [o,v,m]of state){o.visible=v;o.material=m}
    }
    render(now,force=false){
      if(!this.settled)this.adapt(now);
      const cam=this.camera;
      cam.updateMatrixWorld();
      for(const m of this.extras){
        const sphere=m.geometry.boundingSphere;
        m.visible=sphere.center.distanceTo(cam.position)<m.userData.dist+sphere.radius;
      }
      if(this.tiles)for(const tile of this.tiles){
        const dx=Math.max(0,Math.abs(cam.position.x-tile.x)-256),dz=Math.max(0,Math.abs(cam.position.z-tile.z)-192);
        tile.mesh.geometry=dx*dx+dz*dz+cam.position.y**2<135**2?tile.near:tile.far;
      }
      this.u.stamp.value=now*.001;
      if(!this.useReflections){
        this.u.canReflect.value=0;this.hasWater=false;
        this.renderer.render(this.scene,cam);return;
      }
      const gap=this.low?250:this.mobile?135:75;
      this.frustum.setFromProjectionMatrix(this.mvp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
      const seeLake=this.reflectionZones.some(s=>this.frustum.intersectsSphere(s));
      if(seeLake&&this.water&&this.useReflections&&cam.position.y>2.4&&cam.position.y<480&&Math.abs(cam.position.x)<950&&Math.abs(cam.position.z)<680){
        if(force||!this.hasWater||this.mirrorUpdate<0||now-this.mirrorUpdate>gap){
          this.mirrorUpdate=now;
          const mc=this.mirror;
          mc.copy(cam);
          mc.position.y=4.6-cam.position.y;
          const dir=cam.getWorldDirection(new T.Vector3());dir.y*=-1;
          mc.up.set(0,-1,0);mc.lookAt(mc.position.clone().add(dir));mc.updateMatrixWorld();
          this.u.mirrorVP.value.multiplyMatrices(mc.projectionMatrix,mc.matrixWorldInverse);
          this.water.visible=false;
          this.renderer.setRenderTarget(this.reflect);
          const invisible=[];
          for(const o of this.scene.children)if(o.visible&&(o.userData.type==='land'||o.userData.dist)){invisible.push(o);o.visible=false}
          this.renderer.render(this.scene,mc);
          for(const o of invisible)o.visible=true;
          this.renderer.setRenderTarget(null);
          this.water.visible=true;
        }
        this.u.canReflect.value=1;
      }else this.u.canReflect.value=0;
      this.hasWater=seeLake;
      this.renderer.render(this.scene,cam);
    }
  }
  Engine.probe=earlyGPU;
  return Engine;
})();

;
'use strict';
DMU.terrain=function(e){
  const {D,T,Batch,min,max,clamp,ground,elev,hills,abs,turn,cos,sin,TAU,round,inside,water,rand,pick,shade,rect,XZ,along,len,atan2,PI}=DMU;
  // Split the terrain into blocks to cull most triangles in pedestrian mode.
  for(let z=0;z<384;z+=96)for(let x=0;x<512;x+=128){
    const v=[],uv=[],idx=[],N=129;
    for(let j=0;j<=96;j++)for(let i=0;i<=128;i++){
      const u=i+x,f=j+z,k=i+j*N;
      v.push(u*4-1024,elev[u+f*513]*.01,f*4-768);
      uv.push(u/512,f/384);
      if(i<128&&j<96)idx.push(k,k+N,k+1,k+1,k+N,k+1+N);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(v,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere();const mesh=e.add(g,'land',false);
    // Coarse interiors keep all edge samples, so adjacent tiles have no cracks.
    const far=new T.BufferGeometry();
    for(const [key,v] of Object.entries(g.attributes))far.setAttribute(key,v);
    const tri=[],step=4;
    for(let j=0;j<96;j+=step)for(let i=0;i<128;i+=step){
      const k=i+j*N,r=k+step,b=k+step*N,t=b+step;
      if(i&&j&&i+step<128&&j+step<96)tri.push(k,b,r,r,b,t);
      else{
        const loop=[k],center=k+(N+1)*step/2;
        if(!i)for(let a=1;a<step;a++)loop.push(k+a*N);
        loop.push(b);if(j+step===96)for(let a=1;a<step;a++)loop.push(b+a);
        loop.push(t);if(i+step===128)for(let a=1;a<step;a++)loop.push(t-a*N);
        loop.push(r);if(!j)for(let a=1;a<step;a++)loop.push(r-a);
        for(let a=0;a<loop.length;a++)tri.push(center,loop[a],loop[(a+1)%loop.length]);
      }
    }
    far.setIndex(tri);far.boundingSphere=g.boundingSphere;
    (e.tiles??=[]).push({mesh,near:g,far,x:x*4-768,z:z*4-576});
  }
  const sea=new Batch(),edges=new Batch(),horizon=new Batch();
  for(const [p,...holes] of D.water){
    sea.flat(p,2.3,'#fff',16,holes);
    for(const shore of [p,...holes]){
      for(let j=0;j<shore.length;j++){
        const a=shore[j],b=shore[(j+1)%shore.length];
        const n=max(1,round(len(a,b)/3));
        for(let k=0;k<n;k++){
          const p0=along(a,b,k/n),p1=along(a,b,(k+1)/n);
          const h0=ground(...p0),h1=ground(...p1);
          const dx=p1[0]-p0[0],dz=p1[1]-p0[1],r=Math.hypot(dx,dz)||1;
          const norm=[dz/r,0,-dx/r];
          edges.quad(XZ(p0,1.9),XZ(p1,1.9),XZ(p1,h1+.1),XZ(p0,h0+.1),norm,'#928675',14,1,.95,0,0,.54);
          edges.quad(XZ(p0,h0-.08),XZ(p1,h1-.08),XZ(p1,h1+.15),XZ(p0,h0+.15),norm,'#bdbaa9');
          if(abs(p1[0])<1010&&abs(p1[1])<750){
            const w=.65;
            edges.quad(XZ(turn(0,-norm[0]*w,-norm[2]*w,...p0),h0+.12),XZ(turn(0,-norm[0]*w,-norm[2]*w,...p1),h1+.12),XZ(turn(0,norm[0]*w,norm[2]*w,...p1),h1+.12),XZ(turn(0,norm[0]*w,norm[2]*w,...p0),h0+.12),[0,1,0],'#c1bcaa');
          }
        }
      }
    }
  }
  // The background continues out to the Yellow Sea. Raw terrain is blended at the map edges.
  sea.flat(D.coast,.1,'#234256');
  const stride=e.mobile?3:2,dim=240/stride+1;
  for(let iz=0;iz<=240;iz+=stride)for(let ix=0;ix<=240;ix+=stride){
    const x=ix*60-7200,z=iz*60-7200;
    const val=hills[iz*241+ix]*.1;
    let y=val;
    const dil=Math.max(abs(x)-1024,abs(z)-768);
    if(dil<225)y=DMU.mix(ground(x,z)-2,val,clamp(dil/225));
    if(dil>0&&inside(x,z,D.coast))y=-7;
    const c=shade(val>57?'#527454':'#91916e',.91+val*.001+rand()*.11);
    const k=iz/stride*dim+ix/stride;
    horizon.vertex([x,y,z],[0,1,0],c,0,0,16);
    if(ix<240&&iz<240&&Math.max(abs(x+30*stride)-1024,abs(z+30*stride)-768)>-55*stride)horizon.idx.push(k,k+dim,k+1,k+1,k+dim,k+dim+1);
  }
  e.add(sea,'water',false);e.add(edges);e.add(horizon,'far',false);
};
DMU.forest=function(e){
  const {D,Batch,ground,cos,sin,turn,PI,rand,shade,hypot}=DMU;
  const chunks=new Map();
  const courtyard=[];
  for(let i=0;i<4;i++){
    for(const [u,v,w,h] of [[13,3.42,5.6,7.6],[25,3.42,6.1,8.8],[14,16,6.2,8.3],[19,16,6.9,9.2]]){
      courtyard.push([...turn(i*PI/2,u,v,-127,57),w,h,0,i*31+u]);
    }
  }
  for(const [u,v,w,h,seed] of [[48.6,10.6,8.8,11.3,36],[48.6,20.5,9.8,12.4,53],[48.6,30.4,9.7,12,14],[48.6,40.3,8,11.5,26]]){
    courtyard.push([...DMU.fifth.at(u,v),w,h,0,seed]);
  }
  const trees=D.trees.filter(([x,z])=>hypot(x+127,z-57)>36&&!(x>370&&x<402&&z>-13&&z<24));
  for(const [x,z,w,h,k,seed] of trees.concat(courtyard)){
    const [u,v]=turn(-DMU.library.ang,x-DMU.library.c[0],z-DMU.library.c[1]);
    if(v<-49&&v>-107&&Math.abs(u)<56&&h!==8.4)continue;
    if(Math.abs(x+132)<8&&Math.abs(z-57)>43&&Math.abs(z-57)<91)continue;
    if(hypot(x+360.3,z+68.5)<4.6)continue;
    if(x>-610&&x<-517&&z>-161&&z<-85){
      const [s,t]=DMU.fifth.uv(x,z);
      if(s>=0&&s<47&&t>=0&&t<47)continue;
    }
    const id=[Math.floor(x/320),Math.floor(z/320)].join('_');
    if(!chunks.has(id))chunks.set(id,new Batch());
    const b=chunks.get(id);
    const y=ground(x,z)-.22;
    const t=k+(seed%9<3?4:0),u0=(t%4)/4+.0008,v0=Math.floor(t/4)*.5+.001;
    const hue=1+((seed%19)/18-.6)*.33;
    const c=shade([.94,.949,.90],hue);
    const close=hypot(x,z)<540;
    const planes=e.mobile?2:close?3:2;
    for(let i=0;i<planes;i++){
      const a=i*PI/planes+seed*.251;
      const dx=cos(a)*w*.52,dz=sin(a)*w*.52;
      const ty=y+h*(.955+rand()*.062);
      const n=[.2,1,.3],m=b.v.length/3;
      b.vertex([x-dx,y,z-dz],n,c,u0,v0+.498,0);
      b.vertex([x+dx,y,z+dz],n,c,u0+.2484,v0+.498,0);
      b.vertex([x+dx,ty,z+dz],n,c,u0+.2484,v0,1);
      b.vertex([x-dx,ty,z-dz],n,c,u0,v0,1);
      b.idx.push(m,m+1,m+2,m,m+2,m+3);
    }
    if(k!==3&&!e.mobile){
      const ws=w*.85,dep=w*1.1;
      for(let i=0;i<2;i++){
        const ang=seed+PI*i;
        const corner=(a,p,dh)=>{let[x1,z1]=turn(ang,ws*a,dep*p,x,z);return [x1,y+dh*h,z1]};
        const cd=shade(c,.98);
        b.quad(corner(-.5,-.31,.48),corner(.5,-.31,.48),corner(.5,.45,.745),corner(-.5,.45,.745),[0,1,0],cd,.71,.248,.38,u0,v0);
      }
    }
  }
  for(const tree of chunks.values())e.add(tree,'trees');
};
DMU.city=function(e){
  const {D,Batch,ground,rand,pick,max,min,hypot,rect,round,inside,water,abs,turn}=DMU;
  let city=new Batch();
  const fills=['#dac9b2','#c8c5be','#ece2cc','#cfb39f','#d2baa4','#cacace','#ede4d4'];
  function unit(p,h,typ,rich=false){
    const a=p[0],cx=p.reduce((u,v)=>u+v[0],0)/p.length,cz=p.reduce((u,v)=>u+v[1],0)/p.length;
    const c=pick(fills),edge=max(abs(cx)-1024,abs(cz)-768);
    const g=ground(cx,cz),t=DMU.hills[round(cz/60+120)*241+round(cx/60+120)]*.1;
    const y=DMU.mix(g,t,DMU.clamp(edge/225));
    city.walls(p,min(y-7,...p.map(a=>ground(...a)-3))-min(12,max(0,edge)),y+h,c,typ,3.65,max(1,round((h+8)/3.35)),.73);
    city.flat(p,y+h,pick(['#a19b92','#b2a89a','#9e9994','#a0988a','#aa9387']),17);
    if(rich){
      const num=p.length;
      const x=p.reduce((s,v)=>s+v[0]/num,0),z=p.reduce((s,v)=>s+v[1]/num,0);
      if(inside(x,z,p))city.box(x,z,y+h,7,2.6+rand()*2,6,c,0,16,'#b5aea4');
    }
  }
  for(const [p,h]of D.city){
    if(water(...p[0]))continue;
    unit(p,h,pick([0,2,2,4,6,6,5]),h>26);
  }
  // Beyond the surveyed campus the Dalian skyline is a compositional approximation.
  const clusters=[
    [-1030,-326,5,4,62,0.23],[-871,-610,7,4,38,.02],[-1340,185,7,4,73,.08],
    [-1290,600,8,3,106,.14],[-676,781,5,3,56,.55],[199,928,6,2,82,.51],
    [585,594,4,2,101,-1.07],[955,-660,6,3,64,-.16],[1351,-123,4,2,79,.31],
    [609,-1094,8,3,35,-.27],[-346,-1187,8,4,52,.22],[-1120,-1120,7,4,92,-.08],
    [1576,-860,8,5,41,-.19]
  ];
  for(const [cx,cz,nx,nz,height,a]of clusters){
    for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
      const [x,z]=turn(a,(i-nx*.5)*65,(j-nz*.5)*72,cx,cz);
      if(inside(x,z,D.campus)||water(x,z)||inside(x,z,D.coast))continue;
      if(abs(x)<1050&&abs(z)<830&&D.city.some(([p])=>hypot(p[0][0]-x,p[0][1]-z)<61))continue;
      if(rand()<.15)continue;
      const h=height*(.83+rand()*.52);
      let ww=26+rand()*14,dd=18+rand()*9;
      unit(rect(x,z,ww,dd,a),h,pick([2,6,4]),true);
      if(h>51){
        const p=turn(a,0,-dd*.5,x,z);
        unit(rect(...p,ww*.61,dd*.62,a),h+rand()*7,2);
      }
    }
  }
  e.add(city,'solid',true);
};

;
'use strict';
DMU.architecture=function(e){
  const {T,D,Batch,max,min,abs,clamp,round,ground,cos,sin,turn,PI,TAU,rand,pick,shade,rect,arc,oval,XZ,along,len,atan2,bearing,winding,inside,omitted,library,passage}=DMU;
  const cream='#f6f0e6',stone='#d8c5a7',red='#ac4a37',darkRed='#8d392c',ice='#e2ebea',zinc='#b5bdc2',steel='#636e77',glass='#336075',white='#fbfaf3',roof='#b2afa7',grey='#81898b',bronze='#956639';
  const frame=(x,z,rot=0)=>(u,v)=>turn(rot,u,v,x,z);
  const raise=(p,y)=>[p[0],y,p[1]];
  function plaque(x,z,y,w,h,a,text,opt={}){
    const c=document.createElement('canvas'),m=c.getContext('2d');
    c.width=opt.rotate?96:opt.vertical?128:Math.min(2048,Math.max(256,Math.ceil(w*105)));
    c.height=opt.rotate?1536:opt.vertical?640:Math.max(64,Math.round(c.width*h/w));
    const W=c.width,H=c.height;
    if(opt.bg){m.fillStyle=opt.bg;m.fillRect(0,0,W,H)}
    m.textAlign='center';m.textBaseline='middle';m.fillStyle=opt.color||'#fffef6';
    m.font=(opt.weight||600)+' '+Math.round(H*(opt.sub?.51:.72))+'px '+(opt.font||'Microsoft YaHei, sans-serif');
    if(opt.shadow){m.shadowColor='#312a23';m.shadowBlur=3.2;m.shadowOffsetY=4;m.shadowOffsetX=2}
    if(opt.rotate){
      m.translate(W/2,H/2);m.rotate(PI/2);m.font='bold '+Math.round(W*.78)+'px Arial, sans-serif';m.fillText(text,0,0,H*.96);
    }else if(opt.vertical){
      const chars=Array.from(text);
      m.font='600 '+Math.round(W*.77)+'px '+(opt.font||'KaiTi, STKaiti, Microsoft YaHei, serif');
      chars.forEach((v,i)=>m.fillText(v,W*.5,(i+.54)*H/chars.length,W*.94));
    }else m.fillText(text,W*.5,H*(opt.sub?.36:.54),W*.954);
    if(opt.sub){
      m.font='600 '+Math.round(H*.205)+'px Arial, sans-serif';m.fillText(opt.sub,W/2,H*.82,W*.86)
    }
    const tex=new T.CanvasTexture(c);
    tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
    const mat=new T.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.15,side:T.FrontSide,depthWrite:true,toneMapped:false});
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),mat);
    mesh.position.set(x,y,z);mesh.rotation.y=-a;mesh.renderOrder=5;
    mesh.userData.sign=true;mesh.userData.text=text;mesh.userData.subtitle=opt.sub||'';
    e.scene.add(mesh);
    e.dynamic.push(()=>{mesh.visible=mesh.position.distanceTo(e.camera.position)<Math.max(145,w*35);mat.color.setScalar(1-e.u.dusk.value*.27)});
  }
  e.plaque=plaque;
  function ledge(b,p,y,h,w,c,open=false){
    for(let j=0;j<p.length-(open?1:0);j++){
      const x=p[j],z=p[(j+1)%p.length];
      if(len(x,z)>.08)b.strip(x,z,y,w,h,c);
    }
  }
  function annulus(b,p,q,y,col){
    for(let j=1;j<p.length;j++)b.quad(raise(p[j-1],y),raise(p[j],y),raise(q[j],y),raise(q[j-1],y),[0,1,0],col,17);
  }
  function roundRoof(b,x,z,y,rx,rz,rise,col,n=40,ratio=.01){
    const p=oval(x,z,rx,rz,n),q=oval(x,z,rx*ratio,rz*ratio,n);
    for(let j=0;j<n;j++){
      const u=(j+1)%n,theta=(j+1.5)*TAU/n;
      b.quad(raise(p[j],y),raise(p[u],y),raise(q[u],y+rise),raise(q[j],y+rise),[cos(theta)*rise/rx,1,sin(theta)*rise/rz],col,16);
    }
    b.flat(q,y+rise,col)
  }
  function ring(){
    const b=new Batch(),detail=new Batch();
    const x=-127,z=57,y=8.2;
    const polar=(r,a)=>[x+r*cos(a),z+r*1.021*sin(a)];
    const curve=(r,start,end,n=56)=>arc(x,z,r,r*1.021,start,end,n);
    const createBand=(r1,r2,a1,a2,yy,h,c,s=44)=>{
      const pp=curve(r1,a1,a2,s),qq=curve(r2,a1,a2,s);
      b.walls(pp,yy,yy+h,c,16,3,1,1,true);b.walls(qq,yy,yy+h,c,16,3,1,1,true);
      annulus(b,pp,qq,yy+h,c);
      b.wall(pp[0],qq[0],yy,yy+h,c);b.wall(pp[s],qq[s],yy,yy+h,c);
    };
    for(const side of [-1,1]){
      const s0=.55*side,s1=2.733*side,n=46;
      const inn=curve(56.8,s0,s1,n),out=curve(76.4,s0,s1,n);
      const base=y+.75,lo=21,hi=25,soffit=y+4.94;
      const sector=(first,last)=>inn.slice(first,last+1).concat(out.slice(first,last+1).reverse());
      DMU.barrier(sector(0,lo),y+27.8);
      DMU.barrier(sector(hi,n),y+27.8);
      passage(sector(lo,hi),soffit-.22,y+27.8);
      // Side walls, smooth soffit and recessed light coves below the occupied floors.
      for(const j of [lo,hi]){
        b.wall(inn[j],out[j],y-.5,soffit,cream,13,5,1,0,.67);
        b.strip(inn[j],out[j],y-.24,.26,.73,'#695f57',14);
        for(const f of [0,.33,.67,1]){
          const p=along(inn[j],out[j],f);
          const pier=b.box(...p,y-.05,.66,5.1,.57,'#ded3bd',bearing(inn[j],out[j]));
          DMU.barrier(pier,y+5.1);
        }
      }
      for(let j=lo;j<hi;j++){
        b.quad(XZ(inn[j],soffit),XZ(out[j],soffit),XZ(out[j+1],soffit),XZ(inn[j+1],soffit),[0,-1,0],'#c9bfaf');
        for(const f of [.23,.5,.77]){
          const p=along(inn[j],out[j],f),q=along(inn[j+1],out[j+1],f);
          b.strip(p,q,soffit-.16,.32,.17,'#bea98d');
          b.strip(along(p,q,.23),along(p,q,.77),soffit-.18,.14,.07,'#fff4c7',19);
        }
      }
      for(const [pts,sign] of [[inn,-1],[out,1]]){
        for(let j=0;j<n;j++){
          if(j>=lo&&j<hi)continue;
          b.wall(pts[j],pts[j+1],y-2,base+.15,'#81766d',14,1,1,0,.9);
        }
        for(let j=0;j<n;j++){
          const raised=j>=lo&&j<hi;
          const a=pts[j],aa=pts[j+1];
          const t=s0+(s1-s0)*j/n,edge=sign>0?76.4:56.8;
          const blind=sign>0&&(j===0||j===1||j===13||j===25);
          const slim=j>36||j===18||j===27;
          const col=shade(red,.963+.056*rand());
          const windowType=blind?12:slim?10:8;
          b.wall(a,aa,raised?soffit:base,y+22.6,col,windowType,1,raised?4:5,j+side*54,.88);
          b.wall(a,aa,y+22.6,y+26.85,white,j%3===1?1:10,1,1,j,.92);
          if(j%4===0&&j>0){
            const c=polar(edge+sign*.085,t);
            const bottom=raised?soffit:base;
            detail.box(...c,bottom,.32,base+21.88-bottom,.21,j%8?cream:darkRed,t);
          }
          // Projecting sills, recessed lintels, downspouts and the warm stone ground storey.
          if(!blind){
            const ta=t+side*.0016,tb=t+side*(2.183/n-.0016);
            const left=polar(edge+sign*.14,ta),right=polar(edge+sign*.14,tb);
            for(let k=raised?1:0;k<5;k++){
              if(e.mobile&&sign>0)continue;
              const yy=base+4.36*k;
              detail.wall(left,right,yy+.89,yy+1.044,'#e7d9c7');
              detail.wall(left,right,yy+3.94,yy+4.14,darkRed);
            }
            if(!raised&&sign<0){
              b.wall(left,right,base-.24,base+4.29,'#ede0ce',0,1,1,j,.91);
              if(j%3===0)detail.box(...polar(edge-.24,t),y+.17,.42,4.82,.45,cream,t);
            }
          }
          if(!e.mobile&&j%7===3){
            const drain=polar(edge+sign*.34,t);
            detail.cyl(...drain,raised?soffit:y+.3,.071,raised?21.8:26.4,'#b9b4aa',6);
            if(sign<0)for(let k=1;k<=4;k++)if((k+j)%3){
              const q=polar(edge-.37,t-side*.008);
              detail.box(...q,base+4.36*k+1,.54,.62,.91,'#e4ddd1',t,13);
              detail.box(...polar(edge-.655,t-side*.008),base+4.36*k+1.06,.034,.47,.55,'#828681',t);
            }
          }
          if(j%3===0){
            const p0=polar(69.3,t);
            detail.box(...p0,y+27.25,1.7,.37,1.55,grey,t);
            detail.cyl(...p0,y+27.61,.46,.37,steel,8);
          }
        }
      }
      for(const f of [0,n]){
        const a=inn[f],q=out[f];
        b.wall(a,q,y-.4,y+22.56,red,12,6,9,0,.79);
        b.wall(a,q,y+22.56,y+26.95,white,1,5,1);
        for(let j=1;j<6;j++)b.strip(a,q,y+.74+4.36*j,.37,.24,cream);
        if(f===0){
          const t=s0,p=along(a,q,.50);
          const outer=t-side*PI/2;
          const forward=r=>turn(outer,r,0,...p);
          DMU.barrier(oval(...p,3.16),y+28.36);
          const flank=side===1?white:red;
          b.cyl(...p,y,3.08,27.48,flank,24);
          for(let j=0;j<5;j++){
            const yy=y+.78+j*4.36;
            b.cyl(...p,yy,3.15,.83,flank,24,3.15,flank,side===1?16:12);
            b.cyl(...p,yy+3.43,3.15,.93,flank,24,3.15,flank,side===1?16:12);
            if(side===-1){
              b.cyl(...p,yy+.83,3.13,2.6,'#9db2bc',24,3.13,glass,3);
              for(let q=-4;q<=4;q++)detail.box(...turn(outer+q*.32,3.15,0,...p),yy+.78,.094,2.72,.082,white,outer+q*.32);
            }else{
              b.box(...forward(3.068),yy+.83,.21,2.6,1.81,white,outer,3,ice,1.8);
              detail.box(...forward(3.11),yy+.73,.34,.12,2.04,zinc,outer);
            }
          }
          for(let j of [-1,1]){
            b.box(...polar(66.6+9.62*j,t),y,.29,26.8,.47,cream,t);
            detail.cyl(...polar(66.6+3.61*j,t-side*.009),y+.3,.095,23.2,'#c8bdb0',7);
          }
          b.cyl(...p,y+22.57,3.22,5.37,white,24,3.22,zinc);
          b.cyl(...p,y+27.88,3.3,.48,white,24,3.3,grey);
          const end=polar(60.1,s0-side*.009);
          plaque(...end,y+17.47,1.47,8.11,side===1?s0+PI:s0,side===1?'学汇楼':'科学会馆',{vertical:true,shadow:true});
          const stairA=polar(59,s0),stairB=polar(74,s0);
          for(let k=0;k<4;k++)b.strip(...[stairA,stairB].map(q=>turn(outer,k*.38+.25,0,...q)),y-.19,1.02,.76-.144*k,'#aba398');
        }
      }
      annulus(b,inn,out,y+26.92,'#c6c5bc');
      for(let j=0;j<=5;j++){
        const lineY=y+.74+4.36*j;
        for(const r of [56.64,76.4]){
          if(j===0){
            createBand(r-.18,r+.28,s0,s0+(s1-s0)*lo/n,lineY,.19,cream,lo);
            createBand(r-.18,r+.28,s0+(s1-s0)*hi/n,s1,lineY,.19,cream,n-hi);
          }else createBand(r-.18,r+.28,s0,s1,lineY,.19,j===5?white:cream,46);
        }
      }
      for(const r of [56.78,76.4])createBand(r-.19,r+.19,s0,s1,y+26.85,.78,white,48);
      for(let j=0;j<9;j++){
        const t=side*(.737+j*.225),a=polar(65.3,t);
        if(j%3===1)b.box(...a,y+26.82,10,1.95,5.9,cream,t,13,zinc);
        else b.box(...a,y+27,5,.38,1.7,'#aeb8bc',t);
      }
      const tower=polar(64,side*2.53);
      DMU.barrier(b.box(...tower,y-.12,19,27.3,11,red,side*2.53,0,roof,3.4,6),y+27.3);
    }
    // Original library: recessed curtain wall, two high brick pylons, glazed pyramid roofs.
    DMU.barrier(rect(-208,57,25,56,.007),y+27.2);
    DMU.barrier(rect(-187.7,57,6.3,24),y+27.9);
    DMU.barrier(rect(-184.4,57,3.9,23.6),y+28.28);
    DMU.barrier(rect(-184.8,57,1.6,22.18),y+33.3);
    b.box(-208,57,y-1,25,28.2,56,red,.007,8,roof,3.65,6);
    b.box(-193.2,57,y,8,25.5,54,red,.0,8,roof,3.7,5);
    b.box(-187.7,57,y,6.3,27.9,24,ice,0,3,glass,3.9,6);
    for(const sign of [-1,1]){
      const zz=57+sign*14.75;
      DMU.barrier(rect(-194,zz,21.8,9.2),y+40.01);
      DMU.barrier(rect(-190.87,zz,9.2,8.8),y+45.3);
      b.box(-194,zz,y-.5,21,40.2,8.6,red,0,12,stone,3.3,10);
      b.box(-183.5,zz,y+.8,.98,38.58,7.85,darkRed,.0,12,red,2.2,10);
      for(const x1 of [-184,-202])for(const u of [-4,4])b.box(x1,zz+u,y,.87,39.3,1.03,cream);
      b.box(-194,zz,y+39.4,21.8,.61,9.2,cream);
      b.box(-190.87,zz,y+40,9.2,.7,8.8,steel);
      const base=rect(-190.87,zz,9.2,8.8,0);
      for(let k=0;k<4;k++){
        const a=base[k],q=base[(k+1)%4],p=[-190.87,y+45.3,zz];
        b.quad(XZ(a,y+40.6),XZ(q,y+40.6),p,p,[.7*cos(k*PI/2),.6,.7*sin(k*PI/2)],glass,18);
        b.pole(XZ(a,y+40.7),p,.09,zinc);
      }
      for(let k=0;k<4;k++)b.box(-183,zz,y+1.5+k*9,.48,.34,8.1,cream);
      b.box(-183.07,zz,y+.07,1.03,5.56,8.7,'#e9e5d8',0,13,white);
      b.box(-182.97,zz,y+35.76,.54,2.92,6.85,'#2e4351',0,3,steel,2.24);
      b.box(-182.96,zz,y+38.83,.83,.21,7.42,cream);
      for(const side of [-1,1]){
        const gap=zz+side*4.87;
        b.box(-184.83,gap,y+5.2,1,29.76,1.26,'#8c9b9f',0,3,steel,2.5,7);
        for(let j=0;j<7;j++)detail.box(-184.23,gap,y+5.2+j*4.27,.42,.33,1.38,cream);
      }
      for(let k=0;k<4;k++){
        const u=base[k],v=base[(k+1)%4],peak=[-190.87,y+45.3,zz];
        for(const j of [.25,.5,.75])detail.pole(XZ(along(u,v,j),y+40.62),peak,.082,'#3f4342',4);
        for(const j of [.35,.66]){
          const h=y+40.64+j*4.69;
          detail.pole(XZ(along(u,[-190.87,zz],j),h),XZ(along(v,[-190.87,zz],j),h),.082,steel,4);
        }
      }
      b.box(-195,57+sign*25,y,19.2,27,13.2,red,0,0,roof,3.1,6);
    }
    for(let j=-3;j<=3;j++)b.box(-184.2,57+j*3.08,y+.25,.37,27.58,.22,ice);
    for(let j=1;j<=7;j++)b.box(-184.12,57,y+.1+j*3.82,.24,.19,21.25,zinc);
    b.box(-184.4,57,y+27.24,3.9,1.04,23.6,cream);
    b.box(-184.8,57,y+28.28,1.6,4.76,22.18,red,0,12,red,3,2);
    b.box(-184.8,57,y+33.04,1.67,.24,22.24,cream);
    for(let j=0;j<6;j++)detail.box(-184.06,57,y+4.1+j*3.8,.39,.44,21.6,'#78989f');
    for(let j=-2;j<=2;j++){
      b.box(-184.08,57+j*2.34,y+.04,1.17,3.93,2.28,'#76969f',0,3,steel,2.33);
      detail.box(-183.46,57+j*2.34,y+.88,.056,1.44,.048,'#c3cace');
    }

    plaque(-183.87,57,y+30.86,8.7,3.94,-PI/2,'图 书 馆',{sub:'WEST LIBRARY',font:'KaiTi, STKaiti, serif',shadow:true});
    for(let t=-3;t<=3;t++)b.box(-182.15,57+t*4.7,y,.63,3.9,.66,white);
    b.box(-183,57,y+3.94,7,.48,33,white);
    for(let k=0;k<6;k++)b.box(-179.45+k*.39,57,y-.04,.43,.99-.16*k,19.8,stone);
    // The admissions close-up shows turned capitals and a stepped limestone cornice.
    const start=-.325,end=.325,rad=64;
    for(let j=0;j<8;j++){
      const a=start+(end-start)*j/7,p=polar(rad,a);
      const foot=rect(...p,1.82,1.82,a);
      b.box(...p,y-.04,1.82,.26,1.82,'#c7beb2',a);
      b.cyl(...p,y+.218,.88,.17,'#eee5d6',16,.81);
      b.cyl(...p,y+.386,.8,.18,white,16,.66);
      b.cyl(...p,y+.55,.676,8.73,'#fff9ef',20,.56);
      for(let step=0;step<4;step++)detail.cyl(...p,y+1.95+step*2.04,.664-.027*step,.036,'#b6aba0',16);
      for(const [yy,r,r2,h,c] of [[9.26,.62,.63,.11,'#decebc'],[9.37,.67,.64,.13,white],[9.49,.64,.84,.26,cream],[9.74,.88,.89,.15,white]])b.cyl(...p,y+yy,r,h,c,16,r2);
      b.box(...p,y+9.88,1.81,.215,1.81,white,a);
      DMU.barrier(foot,y+10.1);
    }
    createBand(62.83,65.16,-.357,.357,y+10.09,.24,cream,28);
    createBand(62.98,65.07,-.356,.356,y+10.33,1.5,white,32);
    createBand(62.76,65.22,-.36,.36,y+11.83,.21,'#d6c6ad',32);
    createBand(62.56,65.47,-.364,.364,y+12.04,.33,white,32);
    createBand(62.77,65.23,-.362,.362,y+12.37,.13,'#cfc1ad',32);
    createBand(62.62,65.45,-.366,.366,y+12.5,.22,white,32);
    const soffitA=curve(62.83,-.357,.357,28),soffitB=curve(65.16,-.357,.357,28);
    for(let j=0;j<28;j++){
      b.quad(XZ(soffitA[j],y+10.09),XZ(soffitA[j+1],y+10.09),XZ(soffitB[j+1],y+10.09),XZ(soffitB[j],y+10.09),[0,-1,0],'#e0d5c3');
      if(j%4===1)detail.cyl(...polar(rad,-.325+.65*(j+.5)/28),y+10.043,.177,.056,'#fff5df',8,.177,white,19);
    }
    passage(curve(62.56,-.366,.366,34).concat(curve(65.47,.366,-.366,34)),y+10.09,y+12.72);
    // The admissions facade photograph shows the permanent cornice without an event banner.
    for(let j=1;j<32;j++){
      const t=-.356+.712*j/32;
      detail.box(...polar(65.075,t),y+10.36,.026,1.44,.022,'#c8bfb1',t);
    }
    const t=8.2;
    b.box(x,z,t,2.14,.21,2.14,grey);
    b.box(x,z,t+.21,1.81,1.9,1.81,'#655e5a',0,13,grey);
    b.box(x,z,t+2.11,1.99,.19,1.99,'#78726b');
    const bronzePatina='#484642';
    b.cyl(x,z,t+2.3,.74,1.48,bronzePatina,12,.48);
    b.cyl(x,z,t+3.74,.48,.85,bronzePatina,12,.59);
    b.cyl(x,z,t+4.59,.27,.19,bronzePatina,10,.22);
    b.cyl(x,z,t+4.72,.263,.53,bronzePatina,10,.32);
    b.cyl(x,z,t+5.22,.32,.18,'#353a38',10,.22);
    for(const side of [-1,1]){
      detail.pole([x,t+4.46,z+side*.51],[x+.43,t+3.91,z+side*.57],.21,bronzePatina,8,.25);
      detail.pole([x+.43,t+3.91,z+side*.57],[x+.63,t+4.24,z],.23,bronzePatina,8,.19);
      for(let i=1;i<=4;i++){
        const a=1.2*i*side;
        detail.pole([x+.71*cos(a),t+2.33,z+.71*sin(a)],[x+.44*cos(a),t+3.87,z+.44*sin(a)],.056,'#3a3836',4);
      }
    }
    DMU.barrier(rect(x,z,2.14,2.14),t+5.4);
    DMU.barrier(rect(-195,57,19.2,63),y+27);
    passage(rect(-182.8,57,7.5,33),y+3.94,y+4.42);
    for(let k=-3;k<=3;k++)DMU.barrier(rect(-182.15,57+k*4.7,.63,.66),y+4);
    e.add(b);e.add(detail,'solid',true,430);
  }
  function modernLibrary(){
    // 西山图书馆按本科招生网公开外景重做。主楼是灰色石材框架，
    // 深色玻璃窗带有密集竖向格栅，左侧有醒目的圆窗和低矮入口。
    const {c,ang:a}=library;
    const b=new Batch(),d=new Batch(),L=frame(...c,a);
    const base=6.2;
    const local=(u,z,y,w,h,depth,col,mode=16,top=col,step=3.2,rows=1)=>
      b.box(...L(u,z),base+y,w,h,depth,col,a,mode,top,step,rows);

    // Reference: the admissions site shows a thin stone grid, a round glazed
    // opening set into the upper storeys and a setback at the lower corner.
    const light='#d7d3c8',mid='#c2c0b9',shadow='#8a8984',glaze='#36576a';
    const cx=12.6,cy=16.02,R=5.04;
    local(0,0,-1.7,114,2.5,102,shadow,13,mid);
    const walls=rect(...c,114,101.8,a);
    b.walls(walls,base+.78,base+21.17,'#536170',3,2.55,4);
    const well=oval(...c,13.2,12.1,8,a+PI/8);
    const parapet=rect(...c,119.25,106.4,a);
    b.walls(parapet,base+21.05,base+22.03,light);
    b.flat(parapet,base+22.03,'#bebfbc',17,[well]);
    b.walls(well,base+16.05,base+22.35,mid,13);
    b.flat(well,base+16.05,'#406073',18);
    ledge(b,well,base+22.35,.19,.39,zinc);
    ledge(b,parapet,base+22.03,.18,.32,light);
    local(0,-51.16,.6,114,20.43,.46,'#2d4b60',3,glaze,2.28,4);
    const fin=(u,v,y,w,h,depth,col=mid)=>local(u,v,y,w,h,depth,col,16,light);
    for(let i=-24;i<=24;i++){
      const u=i*2.32;
      const w=i%6===0?.66:.54;
      const bottom=abs(u)<15.7?5.6:.62;
      fin(u,-52.05,bottom,w,abs(u-cx)<7.2?10.55-bottom:21.12-bottom,1.5,i%6===0?light:mid);
      fin(u+1.16,-51.46,.63,.085,20.41,.22,'#7e8d91');
    }
    for(const level of [5.44,10.58,15.76]){
      const runs=level>12?[[-58,cx-7.2],[cx+7.2,58]]:[[-58,58]];
      for(const [l,r] of runs){
        fin((l+r)*.5,-52,level,r-l,.48,1.52,light);
        fin((l+r)*.5,-52,level-.15,r-l,.13,1.27,shadow);
      }
    }
    // Recessed glass, true cylindrical reveal and radial stone surround.
    const disk=(t,r,z)=>XZ(L(cx+r*cos(t),z),base+cy+r*sin(t));
    const normal=[sin(a),0,-cos(a)],center=disk(0,0,-52.84);
    for(let i=0;i<80;i++){
      const t=TAU*i/80,k=TAU*(i+1)/80;
      const edge=disk(t,R,-53.59),next=disk(k,R,-53.59);
      const p=disk(t,R,-52.84),q=disk(k,R,-52.84);
      b.quad(center,p,q,center,normal,'#477ca3',18);
      b.quad(p,q,next,edge,normal,'#424e56',16);
      b.quad(edge,next,disk(k,R+.38,-53.6),disk(t,R+.38,-53.6),normal,i%3?light:mid,16);
      const edgePoint=v=>disk(v,Math.min(7.2/Math.abs(cos(v)),5.58/Math.abs(sin(v))),-53.58);
      b.quad(disk(t,R+.38,-53.58),disk(k,R+.38,-53.58),edgePoint(k),edgePoint(t),normal,mid);
      b.quad(disk(t,R+.38,-52.52),disk(k,R+.38,-52.52),disk(k,R+.38,-53.6),disk(t,R+.38,-53.6),normal,mid,16);
    }
    for(let i=-4;i<=4;i++){
      const n=i*1.12,span=2*Math.sqrt(R*R-n*n);
      fin(cx+n,-52.99,cy-span/2,.1,span,.18,'#1d384c');
      if(i%2===0)fin(cx,-53.02,cy+n,span,.088,.14,'#283e49');
    }
    for(const side of [-1,1]){
      fin(side*57.15,-51.96,.46,2.35,20.65,2.35,light);
      fin(side*57.15,51.2,.46,2.35,20.65,3.3,light);
      for(let k=-19;k<=19;k++){
        const v=k*2.58;
        fin(side*57.51,v,.51,1.08,9.86,.39,mid);
        fin(side*58.23,v,10.44,2.78,10.71,.52,light);
      }
      for(const y of [5.44,10.58,15.76]){
        fin(side*(y<10?57.7:58.4),0,y,y<10?1.55:3.2,y===10.58?.67:.39,103.2,light);
      }
      for(let n=-2;n<=2;n++)fin(side*57.2,12+n*2.55,.6,.8,20.56,2.47,mid);
      const p=rect(...L(side*58.4,0),3.2,103.2,a);
      b.flat(p,base+10.58,shadow);
    }
    for(let k=-11;k<=11;k++)fin(k*4.9,51.8,.6,.55,20.55,2,mid);
    // Shallow entry stairs, glazed vestibule, sheltered doors and handles.
    local(0,-55,.01,42,.63,6,mid,13,light);
    for(let j=1;j<=8;j++)local(0,-57.65-j*.62,-1.4,42,2.04-.13*j,.65,'#9c9c97',16,light);
    local(0,-52.05,.6,30.8,4.45,1.81,'#243e50',3,glaze,2.56,1);
    for(let i=-6;i<=6;i++){
      fin(2.48*i,-53.04,.65,.102,4.43,.13,'#a7acaa');
      if(abs(i)<4)for(const s of [-1,1])fin(2.48*i+s*.18,-53.23,1.33,.047,1.18,.055,'#f2e5cc');
    }
    fin(0,-54.15,4.77,34,.34,5.6,shadow);
    fin(0,-56.94,4.68,34,.55,.16,light);
    DMU.passage(rect(...L(0,-55),34,4.13,a),base+4.65,base+5.29);
    for(const u of [-41.76,41.76]){
      local(u,-52.12,.2,6.3,5.19,2.37,'#354754',3,glaze,1.56);
      fin(u,-53.82,4.45,6.82,.22,2.1,steel);
      for(const k of [-1,0,1])fin(u+k*1.53,-53.36,.6,.09,3.85,.12,zinc);
    }
    for(const side of [-1,1]){
      for(const k of [8.5,18.7]){
        const q=L(side*k,-60.24);
        const start=XZ(L(side*k,-62.9),base+.63),end=XZ(L(side*k,-57.56),base+1.72);
        d.pole(start,end,.048,'#8e979d');
        for(let j=0;j<3;j++)d.cyl(...L(side*k,-62.9+2.67*j),base-.36+j*.51,.039,1.02,steel,7);
        DMU.barrier(rect(...q,.1,5.38,a),base+1.72);
      }
      // Queue of granite bollards and wooden benches beside the central path.
      for(const u of [24,27.5,31,34.5,38]){
        const p=L(side*u,-64.4),h=ground(...p);
        b.cyl(...p,h-.14,.27,.69,mid,16,.255,light);
        DMU.barrier(oval(...p,.27),h+.55);
      }
      for(const v of [-69,-78]){
        const p=L(side*22,v),h=ground(...p);
        d.box(...p,h+.3,1.1,.2,4.85,'#9b6943',a);
        for(const n of [-1.8,1.8])d.box(...L(side*22,v+n),h-.19,.93,.5,.27,shadow,a);
        DMU.barrier(rect(...p,1.1,4.85,a),h+.5);
      }
    }
    for(const s of [-1,1]){
      {
        const v=s*33;
        for(let j=-5;j<=5;j++){
          const u=j*8.08;
          local(u,v,22.03,7.65,.55,10.44,'#738083',13,'#929fa3');
          for(let k=-2;k<=2;k++)fin(u+k*1.57,v,22.58,.09,.12,10.45,light);
          DMU.barrier(rect(...L(u,v),7.65,10.44,a),base+22.7);
        }
      }
      for(let k=-3;k<=3;k++){
        const v=k*6;
        local(s*46,v,22.03,5.34,1.87,4.53,'#838f92',13,'#c3c7c5');
        DMU.barrier(rect(...L(s*46,v),5.34,4.53,a),base+23.9);
        for(let j of [-1,1])b.cyl(...L(s*46+j*1.32,v),base+23.83,.97,.07,steel,12);
      }
      for(const [u,v] of [[30,-68],[37,-74],[16,-76],[26,-83]]){
        const q=L(s*u,v),g=ground(...q);
        D.trees.push([...q,4.78,8.4,0,64+u]);
        for(let i=0;i<3;i++)d.pole(XZ(turn(i*TAU/3,1.46,0,...q),g-.12),XZ(q,g+2.54),.052,'#705740');
        DMU.barrier(oval(...q,.25),g+2.6);
      }
    }
    for(const q of well)b.pole(XZ(q,base+16.1),XZ(c,base+16.54),.07,zinc);
    e.add(b);e.add(d,'solid',true,325);
  }
  function gym(){
    const b=new Batch(),x=167,z=-46,y=6.3;
    DMU.barrier(oval(x,z,44.6,46.4,72),y+17.5);
    DMU.barrier(oval(x,z,11.5),y+26.44);
    const p=oval(x,z,41.6,43.8,72),q=oval(x,z,44.6,46.4,72);
    b.polygon(p,y-1.8,y+7.15,white,13,white,4,2);
    b.polygon(q,y+7.16,y+15.54,ice,3,stone,4.4,2);
    for(let j=0;j<72;j++){
      const a=TAU*j/72;
      b.box(x+44.7*cos(a),z+46.58*sin(a),y+6.86,.49,9.37,.37,white,a);
    }
    for(let i=0;i<3;i++)b.cyl(x,z,y+15.51+i*.68,47-i*.4,.62,white,72,46.8-i*.4,ice);
    b.cyl(x,z,y+17.55,41,1.9,glass,72,40,steel,18);
    roundRoof(b,x,z,y+19.47,41.55,42.86,6.26,'#e2e6e9',76,.275);
    b.cyl(x,z,y+25.66,11.5,.78,white,48,11.1,'#97c9d4');
    for(let j=0;j<60;j++){
      const a=TAU*j/60;
      const a0=[x+41.32*cos(a),y+19.72,z+42.63*sin(a)];
      const b0=[x+11.63*cos(a),y+25.92,z+11.9*sin(a)];
      b.pole(a0,b0,.094,'#b5bec5',4);
    }
    for(const s of [1,-1]){
      DMU.barrier(rect(x+s*43,z,19,17.8),y+9.65);
      b.box(x+s*43,z,y-.7,19,10.35,17.8,white,0,13,zinc);
      b.box(x+s*47,z,y+.46,15,6.66,15.8,ice,0,3,white);
      b.box(x+s*50,z,y+7.81,15,.91,19.74,cream);
    }
      const hall=oval(x-9,z+41,38,27,72);
      b.polygon(hall,y-1.45,y+10.67,white,13,cream,4.2,2);
      const outer=(t,r=0)=>[x-9+(38+r)*cos(t),z+41+(27+r)*sin(t)];
      for(let k=0;k<72;k++){
        const t=TAU*k/72,t1=TAU*(k+1)/72;
        const left=outer(t,.13),right=outer(t1,.13);
        if(k%6!==0){
          for(const yy of [.38,5.29]){
            b.wall(left,right,y+yy,y+yy+3.59,'#9ca7aa',3,1,1);
            b.strip(left,right,y+yy-.11,.28,.11,zinc);
          }
        }
        const r=outer(t,1.85),s=outer(t1,1.85);
        b.pole(XZ(left,y+10.13),XZ(r,y+12.72),.068,zinc,5);
        b.pole(XZ(r,y+12.72),XZ(s,y+12.72),.086,white,5);
        b.pole(XZ(outer(t,1.2),y+11.82),XZ(outer(t1,1.2),y+11.82),.068,zinc,5);
      }
      roundRoof(b,x-9,z+41,y+10.63,39,28,1.32,white,45,.84);
      DMU.barrier(oval(x-9,z+41,38,27,72),y+12);
      const awning='#b4282c';
      b.box(163,21.8,y-.25,24,10.86,5.8,white,0,13);
      b.box(163,24.78,y+1.05,21.7,7.87,.39,'#607483',0,3,steel,2.35,2);
      for(let k=0;k<=12;k++)b.box(152.2+k*1.8,25,y+1.05,.096,7.87,.12,steel);
      b.box(163,26.64,y+5.1,22.46,.31,3.76,awning);
      for(let k=-9;k<=9;k++)b.box(163+k*1.18,26.64,y+4.81,.13,.32,3.86,awning);
      for(const s of [-1,1]){
        DMU.barrier(b.box(163+s*11.59,24.4,y-.36,1.3,11,2.7,ice,0,13),y+10.64);
        for(let k=0;k<6;k++)b.box(163+s*5.7+k*1.62-4,25.21,y+1,.1,3.34,.35,cream);
      }
      for(let j=0;j<7;j++)b.box(163,25.41+j*.43,y-.76,25.75,1.86-j*.15,.47,'#9f9489',0,16,cream);
      DMU.barrier(rect(163,22.7,24,5.2),y+10.65);
      passage(rect(163,26.64,22.46,3.76),y+4.81,y+5.41);
      plaque(163,25.17,y+6.53,15.8,2.49,0,'体　育　馆',{color:'#16278b',shadow:true});
      const g=ground(143,31),coat='#70503c';
      DMU.barrier(b.box(143,31,g-.2,1.28,1.87,1.28,'#b3aba5',0,13),g+4.69);
      b.box(143,31,g+1.65,1.44,.13,1.44,grey);
      for(const s of [-1,1])b.cyl(143+s*.17,31,g+1.78,.105,1.02,coat,8,.138);
      b.cyl(143,31,g+2.54,.48,.78,coat,12,.32);
      b.cyl(143,31,g+3.3,.32,.56,coat,12,.44);
      b.cyl(143,31,g+3.84,.17,.51,coat,9,.227);
      b.cyl(143,31,g+4.31,.34,.12,coat,14,.28);
      b.pole([143.33,g+3.76,31],[144.48,g+4.56,31.13],.135,coat,7,.085);
      b.pole([142.64,g+3.76,31],[142.53,g+3.27,31.26],.135,coat,7);
      b.pole([142.53,g+3.27,31.26],[143,g+3.47,31.38],.106,coat,7);
      e.add(b);
  }
  function yuanhang({p,y,top},b,d){
    // South elevation and rounded stair bay, following the mapped building outline.
    const tile='#987d73',line='#e2d4c6',base='#74635e',frameCol='#344449';
    const r=p.slice(0,15);
    for(let i=15;i<=21;i++){
      for(const u of [.22,.78])r.push(along(p[i],p[i+(u<.5?-1:1)],u<.5?u:1-u));
    }
    r.push(p[22]);
    const foot=min(...r.map(q=>ground(...q)),y)-1;
    b.walls(r,foot,y+1.14,base,14);
    b.flat(r,top,'#b7b2aa',17);
    b.walls(r,top,top+.57,tile,13);
    ledge(b,r,top+.52,.14,.33,line);
    for(let i=0;i<r.length;i++){
      const a=r[i],q=r[(i+1)%r.length],L=len(a,q),ang=bearing(a,q);
      const loc=frame(...along(a,q,.5),ang);
      const part=(u,v,yy,w,h,depth,c,mode=16)=>d.box(...loc(u,v),y+yy,w,h,depth,c,ang,mode);
      const glassBay=i>=17&&i<=24,link=i===13;
      const bays=max(1,round(L/3.4));
      if(glassBay){
        b.wall(a,q,y+1.14,top-.98,'#45707a',18);
        for(let j=0;j<3;j++){
          const h=1.2+6.59*j;
          part(0,.024,h,L+.03,.83,.11,'#d6d4bc');
          for(let k=1;k<=3;k++)part(0,.084,h+k*1.64,L,.083,.14,frameCol);
          part(0,.08,h+2,L,.062,.08,zinc);
          for(let k=0;k<6;k++)part((k/6-.5)*L,.08,h+.82,.024,1.16,.048,zinc);
          if(i===18||i===19||i===20||i===21||i===22){
            for(let k=0;k<7;k++)part((k/7-.43)*L,.041,h+.8+(i-18+k/7)*1.13,L/7+.024,.24,.04,'#c0c5b8');
          }
        }
        part(-L/2,.12,1.13,.125,19.94,.19,frameCol);
        b.wall(a,q,top-.98,top,tile,13);
        continue;
      }
      const blank=i===11||i===12;
      b.wall(a,q,y+1.14,top,tile,13,bays,6);
      for(let j=0;j<10;j++){
        const yy=1.63+j*2.13;
        part(0,.025,yy,L+.02,.14,.07,line);
        if(j===2||j===7)for(let k=1;k<=2;k++)part(0,.025,yy+k*.22,L+.02,.066,.07,line);
      }
      if(blank)continue;
      const levels=i>=14?3:link?3:5;
      for(let j=0;j<levels;j++){
        const h=1.64+j*(levels===3?6.55:4.02),height=levels===3?3.24:2.35;
        const w=L-.23;
        part(0,.094,h,w,height,.14,link&&j===0?'#1e2f36':'#395466',18);
        for(let k=0;k<=bays*3;k++)part((k/(bays*3)-.5)*w,.21,h,.065,height,.10,ice);
        for(const k of [0,.73,1])part(0,.2,h+height*k,w,.088,.16,ice);
      }
      if(link){
        b.box(...loc(0,1.62),y+5.1,L,.56,3.58,tile,ang);
        passage(rect(...loc(0,1.62),L,3.58,ang),y+5.1,y+5.66);
        for(const u of [-6.7,0,6.7])DMU.barrier(b.box(...loc(u,2.55),y-.38,.65,5.5,.65,line,ang),y+5.12);
        for(let j=0;j<7;j++)part(0,3.55+.37*j,-.96,15,2.05-.15*j,.4,base);
      }
    }
    const a=bearing(p[11],p[12]),loc=frame(...p[11],a);
    plaque(...loc(6.15,.17),y+16.28,1.96,6.72,a,'远航楼',{vertical:true,shadow:true});
    plaque(...loc(7.49,.17),y+16.28,.55,6.52,a,'YUANHANG BUILDING',{rotate:true,color:'#24242b'});
    for(let j=0;j<3;j++){
      const yy=y+13.67+j*2.19;
      b.box(...loc(3.53,.17),yy,1.33,1.29,.38,'#423b3e',a,14);
      d.box(...loc(3.53,.39),yy+.14,1.06,1.01,.1,'#625155',a,13);
    }
    for(const [x,z] of [[359,-15],[367,-15],[379,-28],[391,-29]]){
      const g=ground(x,z);
      b.box(x,z,g-.13,3.14,.64,3.14,'#4c4742',a,14,'#443e30');
      DMU.barrier(rect(x,z,3.14,3.14,a),g+.51);
      D.trees.push([x,z,5.9,8.2,0,Math.floor(x*.7)]);
    }
  }
  // The west dormitory's three wings follow the footprint and its inner faces.
  function yinghuaFive({p,lv,top},b,d){
    const F=DMU.fifth,a=F.a,y=F.grade,base=y+5*F.step;
    const brown='#d2b092',cap='#c5b4a6',metal='#d1d1ca';
    const step=(top-base)/lv,cc=(u,v)=>F.at(F.center+u,v);
    const wallLow=min(...p.map(s=>ground(...s)),y)-.95;
    b.walls(p,wallLow,base,'#887d77',14,2.6,1,.8);
    const bays=[25,13,6,8,14,16,5,21];
    for(let j=0;j<p.length;j++){
      const l=p[j],r=p[(j+1)%p.length],L=len(l,r),dir=bearing(l,r),pt=frame(...l,dir);
      const baysN=bays[j],span=L/baysN,side=j===2||j===6;
      const wall=(start,end,lo,hi,m,rows,offset=0)=>{
        const A=pt(span*start,0),B=pt(span*end,0);
        b.wall(A,B,lo,hi,brown,m,end-start,rows,offset+j*31+start,.96);
      };
      // Tan plinth and first two storeys. Leave a two-bay opening at the entrance.
      if(j===5){
        wall(0,9,base,base+step*2,20,2);
        wall(11,16,base,base+step*2,20,2);
        wall(9,11,base+step,base+step*2,20,1);
      }else wall(0,baysN,base,base+2*step,20,2);
      const first=side?0:j===3?2:j===1?3:j===7?2:0;
      const last=side?0:j===5?baysN-2:j===0?baysN-3:baysN;
      for(let level=2;level<lv;level++){
        const h=base+level*step;
        if(first)wall(0,first,h,h+step,20,1,level*37);
        if(last>first)wall(first,last,h,h+step,level%2?22:21,1,level*37);
        if(last<baysN)wall(last,baysN,h,h+step,20,1,level*37);
      }
      for(let k=0;k<=baysN;k++){
        const u=span*k;
        if(k>first&&k<last){
          const h=base+step*2;
          b.box(...pt(u,.058),h,.94,top-h,.164,'#caa789',dir,23,brown,1,lv-2);
          if((k+1)%3!==0){
            for(let s of [-1,1])d.box(...pt(u+s*.422,.149),h,.135,top-h,.036,'#f3eee6',dir);
          }
        }
        if(k>0&&k<baysN&&(k%6===3||k===1&&j===4)&&!(j===5&&k>=8&&k<=11)){
          const pos=pt(u+.11,.247),lo=ground(...pos);
          d.cyl(...pos,lo+.12,.073,top-lo+.21,'#d7cdc0',7);
          for(let level=0;level<lv;level++)d.cyl(...pos,base+level*step+.14,.092,.052,steel,7);
        }
        if(k===baysN)continue;
        if(j===5||j===4||j===3){
          for(let level=0;level<lv;level++){
            if(level===0&&j===5&&(k===9||k===10))continue;
            const yy=base+step*(level+.275);
            d.box(...pt(u+span*.5,.055),yy-.053,span*.687,.06,.164,'#cbc5bf',dir);
            if(level===0&&k%4===1&&!(j===5&&k>=6&&k<=11)||level===1&&k%7===2||level>1&&(k*41+level*11+j)%71===0){
              const unit=frame(...pt(u+.127,.32),dir);
              d.box(...unit(0,0),yy+.23,.79,.55,.45,'#d2cfc6',dir);
              d.box(...unit(-.1,.232),yy+.286,.466,.428,.018,'#77858a',dir);
              for(let s of [-1,1])d.box(...unit(s*.30,0),yy+.18,.049,.052,.57,steel,dir);
              for(let t=0;t<5;t++)d.box(...unit(-.1,.252),yy+.32+.09*t,.48,.018,.017,zinc,dir);
            }
          }
        }
      }
      b.box(...pt(L*.5,.059),top-.34,L,.23,.32,cap,dir);
    }
    b.flat(p,top,'#adaba3',17);
    b.walls(p,top,top+.51,brown);
    ledge(b,p,top+.5,.09,.29,'#dbd3c8');
    for(const [u,v,wide] of [[-8,4,7],[30,-8,9],[9,58,6]]){
      const pos=F.at(u,v);
      b.box(...pos,top,wide,2.51,5.2,'#d1bea7',a,13);
      DMU.barrier(b.box(...pos,top+2.51,wide+.47,.19,5.74,cap,a),top+2.7);
      for(let k=-2;k<=2;k++)d.box(...F.at(u+k*.7,v+2.63),top+.82,.51,.9,.11,steel,a);
    }
    // Entry glazing and the banner visible in the June 2025 fire-drill report.
    const width=len(p[5],p[6])/8;
    b.box(...cc(0,-.03),base,width,step,.17,'#182d32',a,18);
    for(let s of [-1,1]){
      b.box(...cc(s*(width*.5-.11),.106),base,.32,step,.38,brown,a,23);
      for(const u of [.05,1.66,2.67,3.21]){
        d.box(...cc(s*u,.098),base,.065,2.71,.126,metal,a);
        if(u===1.66||u===.05){
          const r=s*(u===.05?.14:1.75);
          d.cyl(...cc(r,.239),base+.67,.018,.93,metal,6);
          for(const h of [.79,1.51])d.box(...cc(r,.17),base+h,.026,.026,.14,metal,a);
        }
      }
      for(const u of [.85,2.14,2.94])d.box(...cc(s*u,.073),base+.05,u===.85?1.51:u===2.14?.91:.51,2.54,.029,u===.85?'#253339':'#3d5051',a,18);
    }
    b.box(...cc(0,.106),base+2.655,6.52,.51,.145,'#1b5592',a);
    plaque(...cc(0,.19),base+2.915,6.42,.443,a,'信仰坚定 驰而不息 做诚信立学的海大信息人',{bg:'#195990',weight:600});
    b.box(...cc(0,.09),base+3.165,width,.62,.22,brown,a,23);
    const glassY=base+3.72;
    b.box(...cc(0,1.16),glassY,7.64,.062,2.34,'#789694',a,18);
    // The underside is visible when looking up from the stairs.
    const roofPlan=rect(...cc(0,1.16),7.64,2.34,a);
    b.quad(...roofPlan.map(p=>XZ(p,glassY)),[0,-1,0],'#97a9a4',18);
    for(let k=-3;k<=3;k++){
      const u=k*1.22;
      d.box(...cc(u,1.17),glassY-.087,.068,.088,2.38,'#a29c90',a);
      d.beam(cc(u,.08),cc(u,1.66),glassY-.43,glassY-.08,.032,zinc);
    }
    passage(roofPlan,glassY-.13,glassY+.062);
    b.box(...cc(0,1.15),y-.2,7.88,1,2.38,'#999993',a,14,'#bbb9b4');
    for(let k=0;k<5;k++){
      const cy=base-F.step*k,mid=F.landing+F.run*(k+.5);
      b.box(...cc(0,mid),y-.13,7.88,cy-y+.13,F.run+.006,'#95938f',a,14,'#b6b7b5');
      d.box(...cc(0,mid+.153),cy-.04,7.89,.043,.057,'#d0cfca',a);
      d.box(...cc(0,mid+.07),cy+.002,7.86,.009,.027,steel,a);
    }
    const slope=(u,v,h)=>XZ(cc(u,v),h);
    b.quad(slope(-14.5,.4,y+.01),slope(-14.5,2.34,y+.01),slope(-4.1,2.34,base),slope(-4.1,.4,base),[-.074,1,-.02],'#a2a2a0',17,1,4);
    b.box(...cc(-3.99,1.37),y-.11,.23,.91,1.94,grey,a);
    for(const v of [.4,2.34]){
      b.quad(slope(-14.5,v,y-.14),slope(-4.1,v,y-.14),slope(-4.1,v,base),slope(-14.5,v,y+.01),[-sin(a),0,cos(a)],'#73777b');
      for(let i=0;i<=8;i++){
        const pos=cc(-14.5+i*1.3,v);
        d.cyl(...pos,y+.1*i,.031,.96,metal,6);
      }
      for(let s of [.27,.56,.92])d.beam(cc(-14.5,v),cc(-4.1,v),y+s,base+s,s===.92?.038:.021,metal);
      for(let j=0;j<4;j++){
        const lo=-14.5+j*2.6;
        DMU.barrier(rect(...cc(lo+1.3,v),2.6,.068,a),y+1.16+j*.2);
      }
    }
    // Low tree wells, lamp columns and the backs of the information boards.
    for(const v of [10.6,20.5,30.4,40.3]){
      const pos=F.at(48.6,v),lo=ground(...pos);
      const ring=oval(...pos,1.87,1.87,22),hole=oval(...pos,1.63,1.63,22);
      b.walls(ring,lo-.29,lo+.42,'#a49b8c',14);
      b.walls(hole,lo+.17,lo+.42,grey);
      b.flat(ring,lo+.42,'#c3b9a6',16,[hole]);
      b.flat(hole,lo+.17,'#634b38');
      DMU.barrier(ring,lo+.42);
      DMU.barrier(oval(...pos,.27),lo+5.3);
    }
    for(const v of [5.6,25.4,35.3]){
      const h=F.at(46.86,v),lo=ground(...h);
      DMU.barrier(b.box(...h,lo-.13,.19,3.87,.19,'#464038',a),lo+4.22);
      b.box(...h,lo+3.45,.29,.61,.29,'#f5d595',a,19);
      b.box(...h,lo+4.06,.32,.11,.32,'#493f37',a);
      for(const k of [-.124,.124])for(const s of [-.124,.124])d.box(...F.at(46.86+k,v+s),lo+3.45,.036,.61,.036,darkRed,a);
    }
    for(const v of [13.65,16.1,18.55]){
      const pos=F.at(46,v),lo=ground(...pos);
      for(let s of [-1,1])d.box(...F.at(46,v+s*.85),lo-.16,.06,1.26,.06,zinc,a);
      const q=[[-.46,-1.16,.83],[-.46,1.16,.83],[.46,1.16,1.39],[.46,-1.16,1.39]].map(([u,w,h])=>XZ(F.at(46+u,v+w),lo+h));
      d.quad(...q,[-.54,.84,-.15],'#a4c7d4');
      for(let k=0;k<4;k++)d.pole(q[k],q[(k+1)%4],.038,metal,5);
      DMU.barrier(rect(...pos,.93,2.34,a),lo+1.43);
    }
  }

  // The footprint changes depth over the path crossing Yinghua 4.
  function yinghuaFour({p,y,top,lv},b,d){
    const a=bearing(p[0],p[1]),at=frame(...p[0],a);
    const x=i=>turn(-a,p[i][0]-p[0][0],p[i][1]-p[0][1])[0];
    const cut=(i,u)=>along(p[i],p[(i+1)%p.length],(u-x(i))/(x((i+1)%p.length)-x(i)));
    const l=21.1,r=44.2,A=cut(0,l),B=cut(2,r),C=cut(6,r),E=cut(6,l);
    const parts=[[p[0],A,E,...p.slice(7)],[B,...p.slice(3,7),C]];
    const soffit=y+.5+3*(top-y-.5)/lv,ochre='#cca680';
    for(const part of parts){
      DMU.barrier(part,soffit);
      b.walls(part,y-1.23,y+.5,'#988475',14);
      for(let i=0;i<part.length;i++){
        const u=part[i],v=part[(i+1)%part.length],L=len(u,v);
        const wall=i===1&&part===parts[0]||i===part.length-1&&part===parts[1];
        const tint=i===0?'#eeeae3':ochre;
        b.wall(u,v,y+.50,soffit,tint,wall?13:0,round(L/3.3),3,0,.86);
      }
    }
    const over=[A,p[1],p[2],B,C,E];
    passage(over,soffit,top+.64);
    b.flat(over,soffit,'#bebbb4');
    for(const u of [24.5,36.92,41.4]){
      for(let v of [-1.31,-14.66]){
        const q=at(u,v),h=ground(...q);
        const pillar=b.box(...q,h-.18,.8,soffit-h+.18,.8,white,a);
        DMU.barrier(pillar,soffit);
        d.box(...q,h-.17,.92,.64,.92,grey,a,14);
        d.box(...q,soffit-.53,1.07,.53,1.05,cream,a);
      }
    }
    for(let v of [-2.65,-8,-13.35]){
      b.box(...at(32.65,v),soffit-.32,r-l,.32,.5,cream,a);
      for(let u of [28,39])d.box(...at(u,v),soffit-.39,1.45,.075,.24,'#fff2cb',a,19);
    }
    for(let i=0;i<p.length;i++){
      const u=p[i],v=p[(i+1)%p.length],L=len(u,v),n=max(1,round(L/3.31));
      const dir=bearing(u,v),front=i===0||i===2||i===6,pt=frame(...u,dir);
      b.wall(u,v,soffit,top,front?white:ochre,i===1?13:0,n,lv-3,0,.94);
      if(i===1)continue;
      if(front){
        for(let j=0;j<=n;j++)d.box(...pt(L*j/n,.062),soffit,.23,top-soffit,.24,white,dir);
        b.strip(u,v,soffit-.18,.47,.44,white);
      }
    }
    b.flat(p,top,'#b0a498',17);
    b.walls(p,top,top+.53,'#c6ad9b');
    ledge(b,p,top+.51,.13,.28,cream);
    for(const q of parts)DMU.barrier(q,top+.64);
    for(const u of [9,72]){
      const pos=at(u,-7);
      b.box(...pos,top,7.4,2.29,5,ochre,a,13);
      DMU.barrier(b.box(...pos,top+2.29,7.78,.17,5.32,cream,a),top+2.46);
    }
  }
  function generic(){
    const all=new Map();
    for(const item of D.buildings){
      const {id,name,p,h,lv,t,y,top,xy:[cx,cz]}=item;
      if(id===237584159){
        const b=new Batch(),d=new Batch();
        yinghuaFour(item,b,d);e.add(b);e.add(d,'solid',true,230);continue;
      }
      if(omitted.includes(id)||t==='garden')continue;
      const size=e.mobile?165:370;
      const code=[Math.floor(cx/size),Math.floor(cz/size)].join(',');
      if(!all.has(code))all.set(code,[new Batch(),new Batch()]);
      const [b,detail]=all.get(code);
      if(id===219032081){yuanhang(item,b,detail);continue}
      if(id===1450427822){yinghuaFive(item,b,detail);continue}
      const dorm=t==='dorm',ying=name.startsWith('英华');
      const isWhite=name.startsWith('文华')||name.startsWith('海华')||name.startsWith('舟海');
      const palette=['#c9ad93','#d4c1af','#ad6853','#e1c9ad','#c19c85','#b19284'];
      const ix=Math.abs(Math.floor(cx*17+cz*11));
      const style=({academic:[palette[ix%6],[0,5,8,10][ix%4]],dorm:[isWhite?'#e0ded3':ying?'#dabe9c':'#cebfaa',6],sport:[white,9],modern:[['#eee6da','#c9c8c5','#f8f3e9'][ix%3],[4,7,11][ix%3]],small:[stone,13]})[t];
      let [co,win]=style;
      if(id===219032909){co='#eee9dc';win=4}
      if(id===1452502559){co='#f4ecd9';win=9}
      if(id===1484182332||id===1427905734){co='#b8573d';win=8}
      if(id===1454637327){co=white;win=9}
      if(id===219032242){co='#f2d8ab';win=11}
      if(id===1409989459){co=white;win=3}
      const bottom=min(...p.map(a=>ground(...a)),y)-1.5;
      const plinth=y+.65;
      b.walls(p,bottom,plinth,'#8c8073',14,3,1,.65);
      const terrace=t==='modern'||t==='sport';
      let maxLen=0,main=null,score=-1;
      const sgn=winding(p)>0?1:-1;
      const roofColor=terrace?'#bfc5c3':pick(['#b6b0a7','#ae9b8a','#beac9b','#b0aba5','#b39f8f']);
      for(let j=0;j<p.length;j++){
        let a=p[j],q=p[(j+1)%p.length],L=len(a,q);
        if(L<.02)continue;
        const n=[(q[1]-a[1])/L*sgn,(a[0]-q[0])/L*sgn];
        const dir=atan2(n[1],n[0])-PI/2,cc=along(a,q,.5);
        const rating=id===1454637327?(j===0?1000:0):L*(.86+n[1]*.32);
        if(rating>score){score=rating;main={a,q,n,cc,dir,L}}
        const row=max(1,round(L/(dorm?3.42:3.78)));
        const endWall=dorm&&L<23.2&&(ying||Math.abs(n[0])>.54);
        const aboveGate=id===1454637327&&L<17;
        const m=L<1.9||endWall||aboveGate?13:win;
        const tint=endWall?(ying?'#e2c9ab':'#d2c8b4'):dorm&&n[1]>.16?'#eeeae2':co;
        const baseTint=tint;
        b.wall(a,q,plinth,top,baseTint,m,row,lv,(j*13+ix)%61,.85);
        if(dorm&&L>5){
          const alongFace=(u,v)=>turn(dir,u,v,...cc);
          const floorH=(top-plinth)/lv,bay=L/row;
          // The blank ends, stair windows and tall piers use the same grid as the glass.
          if(endWall){
            const off=L*.29;
            if(L>13){
              const aa=alongFace(off-1.15,.055),bb=alongFace(off+1.15,.055);
              b.wall(aa,bb,plinth,top,cream,10,1,lv);
              for(let s of [-1,1])detail.box(...alongFace(off+s*1.22,.10),plinth,.19,top-plinth,.24,cream,dir);
            }
          }else{
            const sideTint=ying?'#cfa87e':'#d8cebd';
            for(let k=0;k<=row;k++){
              const u=(k-row*.5)*bay;
              const spine=k===0||k===row||k%5===0;
              if(!spine&&!ying&&e.mobile)continue;
              const width=spine?.64:.33;
              const pier=spine?b:detail;
              pier.box(...alongFace(u,.08),plinth,width,top-plinth,.31,spine?sideTint:baseTint,dir);
              if(spine&&ying)detail.box(...alongFace(u+.06,.262),plinth+floorH*1.5,.19,top-plinth-1.5*floorH,.09,white,dir);
            }
            if(ying){
              for(const s of [-1,1]){
                const u=s*(L*.5-.42);
                detail.box(...alongFace(u,.29),plinth,.11,h-.95,.13,'#b2a794',dir);
              }
              for(let j=1;j<lv;j++){
                detail.box(...alongFace(0,.07),plinth+floorH*j-.04,L,.082,.14,'#b4977d',dir);
              }
            }else if(!e.mobile&&L>23){
              for(let k=0;k<row;k++){
                if((k+ix)%4!==2)continue;
                const u=(k+.49-row*.5)*bay;
                for(let j=1;j<lv;j+=2){
                  const dy=plinth+floorH*j+.29;
                  detail.box(...alongFace(u,.21),dy,.86,.5,.41,'#d6d3c8',dir,13);
                  detail.box(...alongFace(u+.13,.427),dy+.054,.46,.38,.032,'#8a8a86',dir);
                }
              }
            }
          }
        }
        if(L>8&&t!=='small'){
          const end=turn(dir,0,.048,...cc);
          b.box(...end,top-.9,L,.29,.45,cream,dir);
          if(t==='academic'){
            for(let j=1;j<lv;j++){
              if(lv>8&&j%2===1)continue;
              detail.box(...end,plinth+(h-.62)*j/lv-.06,L,.15,.21,cream,dir);
            }
          }else if(terrace){
            let count=round(L/(id===219032909?3.76:5.52));
            for(let j=0;j<=count;j++){
              const [x,z]=turn(dir,(j/count-.5)*L,.13,...cc);
              detail.box(x,z,y+.34,.31,h-.1,.36,cream,dir)
            }
          }
          if(id===219032909&&n[1]>.6){
            for(let j=0;j<row;j++){
              const pos=turn(dir,(j/row-.5)*L,.66,...cc);
              b.box(...pos,y+.35,.54,h+.05,1.4,'#ece8df',dir);
            }
          }
        }
      }
      b.flat(p,top,roofColor,17);
      if(h>5.1){
        b.walls(p,top-.16,top+.66,shade(co,1.04),16,3,1,1);
        if(p.length<=65)ledge(detail,p,top+.62,.12,.31,'#d1d2cc');
        const xys=DMU.bounds(p);
        for(let j=0;j<18;j++){
          const x=cx+(rand()-.5)*(xys[2]-xys[0]),z=cz+(rand()-.5)*(xys[3]-xys[1]);
          if(!inside(x,z,p))continue;
          const a=main.dir;
          const w=rand()*4+3.57,dd=rand()*3+2.1;
          if(!rect(x,z,w,dd,a).every(pt=>inside(...pt,p)))continue;
          if(j%4===0){
            b.box(x,z,top,w,1.89,dd,'#d6d1ca',a,13,zinc);
            DMU.barrier(rect(x,z,w+.3,dd+.37,a),top+2.07);
            b.box(x,z,top+1.86,w+.3,.21,dd+.37,steel,a);
          }else if(!e.mobile){
            detail.box(x,z,top+.03,2,.6,1.04,'#e4dfd6',a,13,zinc);
            for(let k of [-.45,.45])detail.cyl(...turn(a,k,0,x,z),top+.62,.36,.056,steel,9);
          }
        }
      }
      if(main&&main.L>12&&h>5&&id!==1452502559){
        const {cc,dir:a,L}=main;
        const door=frame(...cc,a),w=min(L*.62,terrace?14:7);
        if(id===1454637327){
          const p=door(0,1.37);
          b.box(...p,y+5.75,22,5.07,3.46,white,a,13);
          plaque(...door(0,3.15),y+8.28,13,3.96,a,'游 泳 馆',{sub:'NATATORIUM',color:'#10659b',shadow:true});
          for(let i=-6;i<=6;i++)detail.box(...door(i*1.46,2.85),y+5.25,.13,.29,5.8,steel,a);
          for(let s of [-1,1]){
            const p=door(s*6.25,3.7);
            b.cyl(...p,y-.25,.66,5.55,cream,14);
            DMU.barrier(oval(...p,.66),y+5.3);
          }
          passage(rect(...door(0,3),21,5.84,a),y+5.25,y+5.58);
        }
        b.box(...door(0,.18),y+.42,w,3.36,.51,zinc,a,3,cream,2.3);
        b.box(...door(0,1.71),y+3.69,w+1.6,.43,3.83,cream,a,16,grey);
        for(let s of [-1,1])b.box(...door(s*(w*.5+.24),2.8),y-.25,.41,4.1,.48,cream,a);
        for(let j=0;j<5;j++)detail.box(...door(0,.5+j*.4),y-.41,w+.45,.96-j*.16,.43,stone,a);
        passage(rect(...door(0,1.71),w+1.6,3.83,a),y+3.69,y+4.12);
        for(const s of [-1,1])DMU.barrier(rect(...door(s*(w*.5+.24),2.8),.41,.48,a),y+3.84);
        if(dorm&&name){
          const label=name;
          b.box(...door(0,3.58),y+3.43,w+.47,.92,.22,'#125487',a);
          plaque(...door(0,3.72),y+3.93,Math.min(w,label.length*.84),.88,a,label,{shadow:true});
          for(const s of [-1,1])for(let k=0;k<3;k++)
            detail.box(...door(s*(.12+k*1.31),.48),y+.43,.085,3.11,.11,'#c2c6c4',a);
          if(ying){
            for(let s of [-1,1]){
              b.box(...door(s*(w*.5+.53),.38),y-.32,.98,5.06,.84,'#d0b090',a,13);
              detail.box(...door(s*(w*.5+.53),.35),y+4.71,1.2,.13,1.2,cream,a);
            }
          }
        }
        if(name&&!dorm&&t!=='small'&&name.length<=9&&id!==1454637327){
          const loc=door(0,3.64);
          plaque(...loc,y+4.56,min(w+1.14,name.length*1.56),1.18,a,[...name].join(' '),{color:terrace?'#8a4322':'#fff9d0',shadow:true});
        }
      }
      if(id===219032909){
        DMU.barrier(rect(531,-91,34.7,11.5,-.043),top+4.07);
        b.box(531,-91,top,34,3.85,11,'#d5c8b8',-.043,13,roof);
        b.box(531,-91,top+3.76,34.7,.31,11.5,stone,-.043);
        for(let j=0;j<10;j++)b.box(532,-86.56,y+1+3.52*j,6,.38,3.2,zinc,-.043);
      }
      if(id===1453832972){
        DMU.barrier(oval(cx,cz,9.15),top+9.94);
        b.cyl(cx,cz,top,9.15,1.48,zinc,32);
        for(let j=0;j<10;j++){
          const a=j*PI/20,u=(j+1)*PI/20;
          b.cyl(cx,cz,top+1.38+sin(a)*8.5,cos(a)*9.15,(sin(u)-sin(a))*8.56,white,32,max(.01,cos(u)*9.15));
        }
      }
      if(id===1452502559){
        b.box(473,211,y+.36,17.65,10.44,16.9,'#c9e6e7',.54,3,steel,3.4,2);
        b.box(475,211,y+10.48,24.2,.84,18.7,cream,.54);
        b.box(479.3,212,y+8.71,14.2,8.17,9.7,cream,.54,13,cream);
      }
    }
    for(const [b,d]of all.values()){e.add(b);e.add(d,'solid',true,270)}
  }
  ring();modernLibrary();gym();generic();
};

;
'use strict';
DMU.details=function(e){
  const {T,D,Batch,min,max,abs,PI,TAU,round,turn,arc,oval,ground,shade,rand,pick,along,cos,sin,XZ,rect,len,bearing,barrier,inside,nearLine,water,obstacleHeight}=DMU;
  const ivory='#f4eedf',dark='#414951',slate='#797977',silver='#c8cfcd',gold='#d5a45e',blue='#144c7d';
  const frame=(x,z,a=0)=>(u,v)=>turn(a,u,v,x,z);
  const chunks=new Map();
  function area(x,z,far=0){
    const id=[Math.floor(x/244),Math.floor(z/244),far].join('.');
    if(!chunks.has(id))chunks.set(id,[new Batch(),far]);
    return chunks.get(id)[0];
  }
  function plaque(x,z,y,w,h,a,text,opt={}){e.plaque(x,z,y,w,h,a,text,opt)}
  function photo(x,z,y,w,h,a,key){
    const tex=new T.TextureLoader().load(window.ARC[key]);tex.colorSpace=T.SRGBColorSpace;
    const mat=new T.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.1,toneMapped:false});
    const q=new T.Mesh(new T.PlaneGeometry(w,h),mat);
    q.position.set(x,y,z);q.rotation.y=-a;q.renderOrder=4;e.scene.add(q);
    e.dynamic.push(()=>{q.visible=q.position.distanceTo(e.camera.position)<180;mat.color.setScalar(1-e.u.dusk.value*.57)});
  }
  function gate(){
    const b=new Batch(),x=458.4,z=294,a=.54,loc=frame(x,z,a),y=ground(x,z);
    function stone(u,v,lo,ww,hh,dd,col,tex=13){
      return b.box(...loc(u,v),y+lo,ww,hh,dd,col,a,tex,'#b7a797',2.76,Math.max(1,Math.round(hh/2.7)));
    }
    function blocks(u,v,width,depth,h){
      let xx=loc(u,v);
      const pp=rect(...xx,width,depth,a);
      b.polygon(pp,y-.36,y+h,'#655f59',14,'#9a9792',3.3,2);
      barrier(pp,y+h+.4);
      for(let k=0;k<h/.46-.6;k++){
        const nc=Math.ceil(width/1.26);
        for(let i=0;i<nc;i++){
          const p=loc(u+width*((i+.5)/nc-.5),v+depth*.5+.024);
          b.box(...p,y+k*.46,width/nc-.03,.437,.09+rand()*.115,pick(['#99928a','#8b8981','#928b84','#86837e']),a,14,'#bab7a9',1.5,1);
        }
        for(let i of [-1,1])b.box(...loc(u+i*width*.5,v),y+k*.46,.12,.435,depth-.05,'#88847e',a,14,'#a7a39a',2.6,1);
      }
    }
    for(let s of [-1,1]){
      blocks(s*10.85,-.05,2.86,3.67,5.5);
      blocks(s*12.65,-.28,1.46,4.47,6.4);
      blocks(s*8.38,-.36,2.17,3.68,4.76);
      stone(s*18.9,-.09,-.35,11.2,3.96,1.84,'#baafa3');
      barrier(rect(...loc(s*18.9,-.09),11.2,1.91,a),y+3.6);
      stone(s*19.15,-.09,-.19,11.1,.48,2,'#665e52');
      blocks(s*25.34,-.19,2.66,2.84,5.28);
      stone(s*29.9,-.32,-.37,6.48,4.89,1.89,'#91877a');
      for(let i=0;i<14;i++){
        const k=loc(s*(33.1+i*1.92),-.15);
        b.box(...k,ground(...k)-.25,1.92,1.04,.55,'#a99a8a',a,14);
        for(let j=0;j<5;j++)b.box(...loc(s*(33.1+i*1.92+j*.34-.63),-.13),ground(...k)+.67,.073,1.18,.08,dark,a);
        b.box(...k,ground(...k)+1.72,1.95,.08,.11,dark,a);
      }
    }
    const span=loc(18.98,.864);
    plaque(...span,y+2.31,10.02,1.86,a,'大 连 海 事 大 学',{color:'#edb462',font:'KaiTi, STKaiti, serif',weight:700,shadow:true});
    plaque(...loc(18.98,.855),y+.98,9.7,.57,a,'DALIAN   MARITIME   UNIVERSITY',{color:'#e7b571',shadow:true,weight:650});
    if(window.ARC.relief&&window.ARC.carving){
      photo(...loc(-18.34,.851),y+1.91,3.29,3.29,a,'relief');
      photo(...loc(29.95,.66),y+2.22,6.19,4.35,a,'carving');
    }else{
      // Original decorative reliefs for the public edition.
      for(const [u,v,w] of [[-18.34,.89,3.12],[29.95,.73,4.5]]){
        const p=loc(u,v);
        const path=(xy,c,r)=>{for(let n=1;n<xy.length;n++){
          const pt=([x,h])=>XZ(loc(u+x*w,v),y+2+h*w);
          b.pole(pt(xy[n-1]),pt(xy[n]),w*r,c,8);
        }};
        const ring=Array.from({length:33},(_,i)=>[.438*cos(i*PI/16),.438*sin(i*PI/16)]);
        path(ring,'#ccb180',.014);
        path([[-.22,-.07],[0,.31],[.04,-.07],[-.22,-.07]],gold,.021);
        path([[.10,-.07],[.09,.18],[.25,-.07],[.10,-.07]],gold,.017);
        for(let n=0;n<2;n++)path(Array.from({length:22},(_,i)=>[(i/21-.5)*.62,-.148-.06*n+.02*sin(i*.55)]),gold,.013);
      }
    }
    const path=rect(...loc(0,5.51),48,12.6,a);
    b.flat(path,y+.049,'#918f8b',16);
    for(let i=-8;i<=8;i++)b.box(...loc(1.28*i,8.75),y+.073,.4,.018,3.1,'#dbd8c7',a+.26);
    for(let i of [-1,1]){
      b.box(...loc(i*6.98,-.39),y-.45,1.2,1.11,9.3,'#ac9e89',a,14);
      b.box(...loc(i*7.1,-1.13),y+.45,2.6,2.78,2.53,'#c7d0c9',a,3,zinc(),2);
      b.box(...loc(i*7.14,-1.1),y+3.24,3.57,.21,3,slate,a);
      b.box(...loc(i*6.3,1.86),y+.09,.48,1.12,.52,'#ecd8a5',a);
      b.box(...loc(i*6.3,1.86),y+1.2,.53,.27,.57,blue,a);
      for(let k=0;k<4;k++){
        const p=loc(i*5.4,k*2.21-3);
        b.cyl(...p,y,.117,.71,'#b5b4ad',9);
        b.cyl(...p,y+.53,.118,.1,'#e37653',9);
      }
      // Slanted gate canopies.
      const ia=loc(7.92*i,-1.21),ib=loc(2.6*i,-1.21);
      const p1=loc(7.92*i,-2.81),p2=loc(7.92*i,.51),q1=loc(2.6*i,-2.81),q2=loc(2.6*i,.51);
      b.quad(XZ(p1,y+3.95),XZ(p2,y+3.95),XZ(q2,y+4.97),XZ(q1,y+4.97),[0,1,0],'#65776b');
      b.quad(XZ(p2,y+3.68),XZ(q2,y+4.7),XZ(q2,y+4.97),XZ(p2,y+3.95),[-sin(a),0,cos(a)],'#9d968b');
      b.pole(XZ(ia,y+3.74),XZ(ib,y+4.79),.12,slate,7);
    }
    function zinc(){return '#a5b2b4'}
    b.cyl(...loc(0,-1.8),y,.18,4.7,slate);
    b.box(...loc(0,-1.8),y+3.85,1.82,.45,1.8,'#787368',a);
    for(let s of [-1,1]){
      for(let i=0;i<12;i++){
        const p=loc(s*(13.3+i*1.58),2.62+sin(i*.34)*1.38);
        hedge(...p,1.77,.98,.86,a,pick(['#4b712b','#537631','#3e6525']));
        for(let q=0;q<9;q++){
          const p2=turn(a,rand()*1.5-.75,1.03+rand()*.63,...p);
          b.cyl(...p2,ground(...p2)+.22,.143,.23,pick(['#eb3c4f','#f0d15d','#ee6286','#c32e3c']),5,.17);
        }
      }
    }
    // The axis of Lingfeng Square behind the bridge.
    const xx=449.8,zz=215.8,yh=ground(xx,zz);
    b.cyl(xx,zz,yh-.42,5,.83,slate,32,4.46);
    b.cyl(xx,zz,yh+.35,3.35,.84,ivory,36,2.65);
    for(let j=-3;j<=3;j++){
      const c=turn(a,j*.47,0,xx,zz);
      b.cyl(...c,yh+1.1,.25,12.1-j*.6,ivory,9,.195);
      const rad=1.13+.15*(3-j);
      let last=null;
      for(let k=0;k<20;k++){
        const t=k*TAU/20,pt=turn(a,j*.47+rad*(1-cos(t)),0,xx,zz);
        const cur=XZ(pt,yh+13.2-j*.6+sin(t)*rad);
        if(k)b.pole(last,cur,.14,ivory,7);
        last=cur;
      }
    }
    e.add(b);
  }
  function bridgework(){
    for(const [wd,ps,id] of D.bridges){
      let a=ps[0],q=ps[ps.length-1],mid=along(a,q,.5);
      if(Math.abs(mid[0])>720||Math.abs(mid[1])>580)continue;
      const b=area(...mid),ang=bearing(a,q),l=len(a,q)+.55,main=id===909818393;
      const local=frame(...mid,ang);
      const y=max(4.87,ground(...mid))+.05;
      const w=main?15.9:wd;
      b.box(...mid,y-1.13,l,1.14,w,'#aea598',ang,13,wd<4?'#b8a793':'#727577');
      for(let s of [-1,1]){
        if(main||wd>5){
          b.box(...local(0,s*(w*.5-.75)),y,l,.14,1.51,'#d3c5b2',ang);
          b.box(...local(0,s*(w*.5-1.57)),y+.018,l,.014,.099,ivory,ang);
        }
        const rail=s*(w*.5-.18),n=Math.ceil(l/2.85);
        if([217980879,1467178641].includes(id))continue;
        for(let k=0;k<=n;k++){
          const x0=k*l/n-l*.5,p=local(x0,rail),pillar=main&&(k===0||k===n||k===Math.round(n/2));
          b.box(...p,y-.08,pillar?.78:.28,pillar?1.76:1.29,pillar?.78:.32,ivory,ang);
          b.box(...p,y+(pillar?1.59:1.15),pillar?.9:.36,.11,pillar?.9:.39,ivory,ang);
          if(pillar&&main)b.cyl(...p,y+1.73,.156,.19,ivory,9,.11);
          if(k===n)continue;
          for(let j=0;j<5;j++)b.box(...local(x0+(j+.5)*l/n/5,rail),y+.27,.065,.86,.073,main?ivory:slate,ang);
        }
        for(let hh of [.29,1.05])b.box(...local(0,rail),y+hh,l,.115,.145,main?ivory:silver,ang);
        if(l>17)b.box(...local(s*l*.21,0),1.94,.89,y-2.67,w*.77,'#908a7b',ang);
      }
      if(main)for(let d0=-9;d0<=9;d0+=6)b.box(...local(d0,0),y+.026,3,.038,.11,ivory,ang);
    }
    for(let pp of D.walks){
      for(let k=1;k<pp.length;k++){
        let a=pp[k-1],q=pp[k],b=area(...q),ll=len(a,q),al=bearing(a,q),y=4.52;
        const pos=frame(...along(a,q,.5),al);
        b.box(...pos(0,0),y-.61,ll+.25,.61,3.1,'#91684c',al,12,'#ac7950');
        for(let s of [-1,1]){
          for(let j=0;j<=ll;j+=2.39)b.box(...pos(j-ll*.5,s*1.37),2.25,.14,3.25,.14,'#75452f',al);
          for(let yy of [.42,.92])b.box(...pos(0,s*1.37),y+yy,ll,.092,.094,'#82583c',al);
        }
      }
    }
  }
  function hedge(x,z,w,h,dep,a,c){
    const b=area(x,z,235),y=ground(x,z);
    b.box(x,z,y-.22,w,.25,dep+.1,'#ac9d87',a);
    const p=rect(x,z,w,dep,a),q=rect(x,z,w*.89,dep*.87,a);
    for(let i=0;i<4;i++){
      const j=(i+1)%4;
      b.quad(XZ(p[i],y+.033),XZ(p[j],y+.033),XZ(q[j],y+h),XZ(q[i],y+h),[sin(a+i*PI/2),.34,-cos(a+i*PI/2)],c,14,max(1,w/3),1,0,0,.82)
    }
    b.flat(q,y+h,shade(c,1.4),17);
  }
  function squares(){
    const b=new Batch(),y=8.2;
    for(let i=0;i<4;i++){
      const a=i*PI/2,F=frame(-127,57,a);
      const rim=arc(-127,57,34.62,34.62,a,a+PI/2,36);
      for(let j=1;j<rim.length;j++)b.strip(rim[j-1],rim[j],y,.23,.084,'#b8a69a');
      // Cross paths, alternate square and circular paved islands, branching hedges.
      const pad=i%2?oval(...F(16.5,16),5.45):rect(...F(16.5,16),10.4,9.4,a);
      b.flat(pad,y+.047,'#c7bcb2',17);
      for(const [u,v] of [[13,3.42],[25,3.42],[14,16],[19,16]]){
        const p=F(u,v),s=v===16?1.04:.78;
        const edge=i%2?oval(...p,s,s,8,a):rect(...p,s*2,s*2,a);
        b.polygon(edge,y+.037,y+.19,'#907c6d',14,'#5b4d39');
        for(let j=0;j<edge.length;j++)b.strip(edge[j],edge[(j+1)%edge.length],y+.19,.19,.12,'#cdbfaf');
        b.cyl(...p,y+.21,.15,2.5,'#59493b',7,.094);
        barrier(oval(...p,.21),y+2.71);
      }
      for(let k=0;k<29;k++){
        const u=8.5+k*.571;
        if(u>11.96&&u<20.72)continue;
        b.box(...F(u,u),y+.011,.57,.036,1.78,k%3?'#cfc3b1':'#c1b5a4',a+PI/4);
      }
      for(const [u,v,uu,vv] of [[10,8,20,8],[20,8,29,6],[20,8,27,13],[8,10,8,20],[8,20,6,29],[8,20,13,27]]){
        const p=F(u,v),q=F(uu,vv);
        b.strip(p,q,y+.06,1.03,.63,'#365423');
        for(let k=0;k<13;k++)b.cyl(...along(p,q,k/12),y+.56,.59,.26+rand()*.13,pick(['#627f37','#54712e','#527334']),7,.52);
      }
    }
    for(let side of [-1,1]){
      hedge(-61,57+side*31,11,.94,3.3,.38*side,'#4c802a');
      hedge(-55,57+side*38,2.5,.76,7.2,.38*side,'#496221');
      for(let k=0;k<5;k++){
        const a=-55+k*2,z=57+side*31;
        const g=ground(a,z);
        b.cyl(a,z,g,.51,2.25,'#4d7429',10,1.04,'#6b8838');
        b.cyl(a,z,g+2.23,1.09,1.7,'#648534',10,.19,'#68883a');
      }
      const z=57+side*31.7;
      if(side===1){
        b.box(-43.9,z,y,6,2.75,3.65,'#b5cece',0,3,ivory);
        b.box(-43.9,z,y+2.78,6.87,.38,4.44,'#2b766c');
        b.box(-43.9,z,y+3.11,5.71,.28,3.46,'#317666');
        barrier(rect(-43.9,z,6,3.65),y+3.42);
      }
    }
    // Narrow expansion joints in the stone paving.
    for(const r of [43.3,51.1]){
      const pp=arc(-127,57,r,r*1.005,-.505,.505,52);
      for(let k=1;k<pp.length;k++)b.strip(pp[k-1],pp[k],y+.014,.15,.025,'#916955');
    }
    // West entrance and compass square.
    const x=-507,z=245,a=.37,h=ground(x,z);
    b.box(x,z,h-.84,17,3.4,1.66,'#997e70',a,14);
    plaque(...turn(a,0,.87,x,z),h+1.27,14.2,2.15,a,'大 连 海 事 大 学',{color:'#f4cb7b',shadow:true,font:'KaiTi,serif',sub:'DALIAN  MARITIME  UNIVERSITY'});
    const cx=-299.4,cz=-108.5,yy=ground(cx,cz);
    b.cyl(cx,cz,yy-.22,5.5,.75,'#766d64',24,4.3);
    b.box(cx,cz,yy+.53,6.53,.46,6.5,'#988268',.52);
    b.cyl(cx,cz,yy+.91,1.74,.83,'#5d4832',24,2.5);
    b.cyl(cx,cz,yy+1.72,2.42,1.04,'#876947',24,1.46);
    b.pole([cx,yy+2.02,cz],[cx+.18,yy+2.74,cz+5.7],.5,'#8b6c4b',10,.35);
    for(let k=0;k<4;k++)hedge(...turn(k*PI/2,0,7.2,cx,cz),5.8,.7,1.3,k*PI/2,'#60762b');
    for(let [name,x0,z0]of D.spots){
      if(name==='司南广场')continue;
      let gy=ground(x0,z0),co=pick(['#99836a','#90866c','#c9af87']);
      const b=area(x0,z0,360);
      b.cyl(x0,z0,gy-.34,2,.86,slate,8,1.8);
      b.box(x0,z0,gy+.41,1.57,1.87,1.48,'#927969',.04,13);
      b.cyl(x0,z0,gy+2.29,.52,1.56,co,8,.78);
      b.cyl(x0,z0,gy+3.8,.42,.85,co,8,.35);
      b.pole([x0-.56,gy+3.59,z0],[x0+.04,gy+2.93,z0+.59],.21,co);
    }
    // Flower garden and an anchor sculpture on the east axis.
    for(let q of [-1,1])for(let j=0;j<4;j++){
      const z0=j*30+1;
      hedge(532+q*14+.032*z0,z0,2.63,.65,15.6,-.04,'#456721');
    }
    const tx=532,tz=45,ty=ground(tx,tz);
    b.cyl(tx,tz,ty,5.2,.35,slate,22,4.7);
    b.cyl(tx,tz,ty+.35,3.37,.66,stoneColor(),16,2.53);
    b.cyl(tx,tz,ty+1.01,1.62,3.8,'#ba9373',9,.94);
    b.pole([tx-2.65,ty+2.55,tz],[tx+2.36,ty+4.01,tz],.37,'#d2ae86',9);
    function stoneColor(){return '#bda07f'}
    e.add(b);
  }
  function bench(x,z,a){
    const b=area(x,z,160),y=ground(x,z);
    for(let s of [-1,1])b.box(...turn(a,s*.8,0,x,z),y-.1,.13,.62,.51,dark,a);
    for(let k=-1;k<=1;k++)b.box(...turn(a,0,k*.18,x,z),y+.5,2.23,.055,.156,'#ac7846',a);
    for(let k=0;k<3;k++)b.box(...turn(a,0,-.24,x,z),y+.69+k*.122,2.2,.098,.06,'#9e6440',a);
  }
  function westStadium(b,r,loc,ang,y){
    // Follow the mapped athletics parcel. Openings are estimates from the campus views.
    const edge=D.pitches.find(([s,p])=>s==='multi;athletics'&&p[0][0]<0)[1].map(([x,z],i)=>
      [x,z-(i===3?1.2:i===4?1.7:0)]);
    DMU.westEdge=edge;
    const concrete='#c4aca0',salmon='#d09a83',coping='#e0c8b6',iron='#354948',alloy='#b7c3c2';
    const colors=['#159887','#128ac8','#f2cf50'];
    const line=(a,b,u)=>along(a,b,u/len(a,b));
    const near=new Batch(),fence=new Batch(),chairs=new Batch();
    const piers=(q,a,gate)=>{
      const h=ground(...q),w=gate?.66:.33,hi=gate?2.34:1.88;
      const p=b.box(...q,h-.33,w,hi+.33,w,gate?salmon:concrete,a,14);
      b.box(...q,h+hi-.15,w+.095,.15,w+.095,coping,a);
      if(gate)b.box(...q,h+.35,w+.02,.096,w+.02,ivory,a);
      barrier(p,h+hi);
    };
    function wall(start,end){
      const L=len(start,end),n=Math.max(1,round(L/3.04));
      const a=bearing(start,end);
      for(let i=0;i<n;i++){
        const p=along(start,end,i/n),q=along(start,end,(i+1)/n);
        const lo=ground(...p),hi=ground(...q);
        const face=[sin(a),0,-cos(a)];
        // Both faces of the masonry sill follow the slope, including the south end.
        for(let s of [-1,1]){
          const A=turn(a,0,s*.125,...p),B=turn(a,0,s*.125,...q);
          b.quad(XZ(A,lo-.29),XZ(B,hi-.29),XZ(B,hi+.41),XZ(A,lo+.41),face,salmon,14,2,1);
        }
        b.beam(p,q,lo+.42,hi+.42,.135,coping);
        b.beam(p,q,lo+1.78,hi+1.78,.043,iron);
        fence.beam(p,q,lo+.61,hi+.61,.034,iron);
        fence.beam(p,q,lo+1.59,hi+1.59,.026,iron);
        for(let k=0;k<16;k++){
          const t=(k+.5)/16,at=along(p,q,t),h=lo*(1-t)+hi*t;
          const A=turn(a,-.017,0,...at),B=turn(a,.017,0,...at);
          fence.wall(A,B,h+.45,h+1.83,iron);
        }
        if(i)piers(p,a,false);
        const sections=1+Math.floor(abs(hi-lo)/.16);
        for(let j=0;j<sections;j++){
          const center=along(p,q,(j+.5)/sections);
          const top=lo+(hi-lo)*(j+(hi>lo?1:0))/sections+1.83;
          barrier(rect(...center,L/n/sections+.012,.27,a),top);
        }
      }
    }
    const gates=[[7,8.8,6.4],[10,81.2,8.4],[17,8.1,8.1],[19,13.2,6.4]];
    for(let i=0;i<edge.length;i++){
      const start=edge[i],end=edge[(i+1)%edge.length],a=bearing(start,end);
      piers(start,a,false);
      const gate=gates.find(g=>g[0]===i);
      if(!gate){wall(start,end);continue}
      const [,mid,w]=gate;
      const left=line(start,end,mid-w/2),right=line(start,end,mid+w/2);
      wall(start,left);wall(right,end);
      piers(left,a,true);piers(right,a,true);
      // Folded rail leaves stop beside the jambs, clear of the walking route.
      for(const [pos,s] of [[left,-1],[right,1]]){
        const at=frame(...pos,a),h=ground(...pos);
        for(const k of [.12,.96,1.69])r.box(...at(s*1.57,-.33),h+k,2.63,.073,.075,iron,a);
        for(let k=0;k<14;k++)r.box(...at(s*(.26+k*.2),-.33),h+.1,.038,1.72,.038,iron,a);
      }
    }
    // Rows share the same footprint as their collision volumes. Side aisles get half steps.
    function stand(P,Q,depth,rows,rise,swatch,main=false){
      const W=len(P,Q),dir=bearing(P,Q),step=depth/rows;
      const pos=frame(...along(P,Q,.5),dir),aisle=main?1.36:.94;
      const cc=colors[swatch]||'#b33d36';
      const start=main?.32:.09,seat=main?.36:.27;
      for(let k=0;k<rows;k++){
        const v=(k+.5)*step,h=y+start+(k+1)*rise,w=W-aisle;
        const center=pos(0,v),back=pos(0,v+.13);
        const front=pos(0,v-step/2+.067);
        const footprint=b.box(...center,y-.67,w,h-y+.67,step+.012,main?'#a88375':concrete,dir,16,coping);
        b.box(...front,h-.052,w,.055,.15,'#eedcc4',dir);
        barrier(footprint,h);
        const base=b.box(...back,h+.022,w-.16,seat*.54,step*.53,cc,dir);
        barrier(base,h+seat*.58);
        const ends=[pos(-w/2+.08,v+.34*step),pos(w/2-.08,v+.34*step)];
        chairs.wall(...ends,h+.115,h+seat+.1,cc,24,round((w-.16)/.50),1);
        barrier(rect(...pos(0,v+.34*step),w-.16,.067,dir),h+seat+.1);
        for(let side of [-1,1]){
          for(let j=0;j<2;j++){
            const dh=h-(1-j)*rise*.5;
            const m=pos(side*(W*.5-aisle*.25),v+(j-.5)*step*.5);
            b.box(...m,y-.68,aisle*.5,dh-y+.68,step*.51,salmon,dir,16,coping);
          }
          barrier(rect(...pos(side*(W*.5-aisle*.25),v),aisle*.5,step,dir),h);
        }
      }
      const height=y+start+rows*rise;
      const rear0=pos(-W/2,depth),rear1=pos(W/2,depth);
      const wall=b.strip(rear0,rear1,height-.14,.32,.37,salmon);
      barrier(wall,height+.23);
      b.beam(rear0,rear1,height+1.06,height+1.06,.044,iron);
      r.beam(rear0,rear1,height+.59,height+.59,.031,iron);
      for(let i=0,n=round(W/1.28);i<=n;i++)r.cyl(...along(rear0,rear1,i/n),height+.18,.032,.89,iron,4);
      barrier(rect(...pos(0,depth),W,.12,dir),height+1.1);
    }
    // Local +v on each section points outwards from the track.
    const curve=(theta,s=-1)=>loc(49.45*cos(theta),42.5*s+49.45*sin(theta));
    for(let k=0;k<8;k++){
      const a=-2.22+k*2.22/8;
      stand(curve(a+2.22/8),curve(a),4.26,6,.326,[0,0,1,1,2,2,0,1][k]);
    }
    stand(loc(49.45,-37.4),loc(49.45,-42.5),4.26,6,.326,1);
    for(let k=0;k<6;k++){
      const v=-26.3+k*68.8/6;
      stand(loc(49.45,v+68.8/6),loc(49.45,v),4.26,6,.326,[1,1,2,2,0,0][k]);
    }
    for(let k=0;k<2;k++)stand(curve((k+1)*.23,1),curve(k*.23,1),4.26,6,.326,k?1:0);
    for(let s of [-1,1])for(let k=0;k<3;k++){
      const v=s*(17.75+10.7*(k+.5));
      stand(loc(-50.82,v-5.35),loc(-50.82,v+5.35),14.62,17,.415,[0,2,1][k],true);
    }
    // Centre tribune, press bench and the wide stairs on each side.
    stand(loc(-54.66,-13.8),loc(-54.66,13.8),10.78,12,.409,3,true);
    for(let s of [-1,1]){
      for(let k=0;k<31;k++){
        const u=49.85+(k+.5)*.50,top=y+(k+1)*.2377;
        b.box(...loc(-u,s*15.775),y-.56,.51,top-y+.56,3.94,salmon,ang,16,coping);
      }
      barrier(rect(...loc(-65.39,s*15.775),.14,3.94,ang),y+8.45);
      b.box(...loc(-65.39,s*15.775),y+7.32,.14,1.13,3.94,salmon,ang);
      for(let v of [14.03,17.54]){
        for(let seg=0;seg<8;seg++){
          const u=49.97+(seg+.5)*1.91;
          barrier(rect(...loc(-u,s*v),1.91,.075,ang),y+1.15+(u+.955-49.85)*.4754);
        }
        for(let k=0;k<=8;k++){
          const u=49.97+k*1.91;
          r.cyl(...loc(-u,s*v),y+(u-49.85)*.4754,.039,1.17,alloy,6);
        }
        for(const dh of [.6,1.11])r.beam(loc(-49.97,s*v),loc(-65.25,s*v),y+dh,y+dh+7.26,.044,alloy);
      }
    }
    for(let k=0;k<11;k++){
      const u=49.76+(k+.5)*.44;
      b.box(...loc(-u,0),y-.44,.451,.44+(k+1)*.177,27.64,'#bf7666',ang,16,'#d18f80');
    }
    barrier(b.box(...loc(-54.68,0),y+1.91,.37,.87,27.46,'#ac6657',ang,14),y+2.78);
    b.box(...loc(-54.68,0),y+2.78,.52,.1,27.55,coping,ang);
    for(let k=-9;k<=9;k++)r.box(...loc(-54.18,k*1.333),y+2.79,.75,.69,1.28,'#b54236',ang,16,'#c44738');
    barrier(rect(...loc(-54.18,0),.75,25.3,ang),y+3.48);
    const roofH=u=>y+13.65-(u-48.35)*.09;
    const span=35.5;
    for(let side of [0,1]){
      const h=side?.16:0;
      const corner=(u,z)=>XZ(loc(-u,z),roofH(u)+h);
      b.quad(corner(48.35,-span/2),corner(48.35,span/2),corner(66.45,span/2),corner(66.45,-span/2),[side?-.09:.09,side?1:-1,0],side?'#2487bd':'#547889');
    }
    for(let u of [48.35,66.45])b.box(...loc(-u,0),roofH(u)-.17,.19,.34,span+.12,alloy,ang);
    for(let v of [-17.72,-11.83,-5.92,0,5.92,11.83,17.72]){
      for(let dh of [-.18,-1.13])b.beam(loc(-48.35,v),loc(-66.45,v),roofH(48.35)+dh,roofH(66.45)+dh,.093,alloy);
      for(let k=0;k<16;k++){
        const u=48.35+18.1*k/16,u1=u+18.1/16;
        r.beam(loc(-u,v),loc(-u1,v),roofH(u)-(k%2?.18:1.13),roofH(u1)-(k%2?1.13:.18),.049,alloy);
      }
    }
    for(let u of [48.47,65.6]){
      b.box(...loc(-u,0),roofH(u)-1.21,.13,.14,span,alloy,ang);
      for(let j=0;j<36;j++){
        const v=-17.75+span*j/36;
        r.beam(loc(-u,v),loc(-u,v+span/36),roofH(u)-(j%2?.18:1.13),roofH(u)-(j%2?1.13:.18),.047,silver);
      }
    }
    for(let v of [-13.7,-4.56,4.56,13.7])for(let u of [55.51,65.29]){
      const pt=loc(-u,v);
      b.cyl(...pt,y,.324,roofH(u)-y-.15,'#1874a4',10);
      barrier(oval(...pt,.33,.33,10),roofH(u));
    }
    for(let i=0;i<8;i++){
      const u=48.35+(i+.5)*18.1/8;
      DMU.passage(rect(...loc(-u,0),18.1/8,span,ang),roofH(u)-1.32,roofH(u)+.26);
    }
    for(const [u,v] of [[-48.5,-51.5],[-48.5,54],[45.48,71.36],[45.48,-71.36]]){
      const pos=loc(u,v),a=bearing(pos,loc(0,0));
      const h=ground(...pos);
      b.cyl(...pos,h-.19,.39,27.2,'#8c9496',10,.168);
      b.cyl(...pos,h-.12,.55,.91,'#9b9c97',10);
      barrier(oval(...pos,.55,.55,10),h+.8);
      barrier(oval(...pos,.34,.34,10),h+27);
      const top=frame(...pos,a);
      for(let k=-2;k<=2;k++)for(let j=0;j<3;j++){
        b.box(...top(j*.12,k*.77),h+25.18+j*.76,.51,.69,.73,'#636e72',a);
        b.box(...top(j*.12+.26,k*.77),h+25.26+j*.76,.042,.54,.59,'#fff1c8',a,19);
      }
      DMU.passage(rect(...top(.12,0),.8,3.82,a),h+25.18,h+27.4);
      for(let k of [-.67,.67])r.box(...top(k,0),h+24.89,.058,.083,4.42,alloy,a);
    }
    // Training goals stand on the touchlines, with the open face toward the pitch.
    for(let s of [-1,1])for(let t of [-1,1]){
      const v=29*t;
      for(let k of [-1,1]){
        const q=loc(s*33.68,v+k*2.5);
        b.cyl(...q,y,.053,1.94,ivory,6);
        b.beam(q,loc(s*34.91,v+k*2.5),y+1.92,y+.06,.037,ivory);
        barrier(oval(...q,.056,.056,6),y+1.94);
      }
      const bar=b.box(...loc(s*33.68,v),y+1.89,.092,.092,5.11,ivory,ang);
      DMU.passage(bar,y+1.89,y+1.982);
      for(let i=0;i<=19;i++){
        const z=v+(i/19-.5)*5;
        near.beam(loc(s*33.68,z),loc(s*34.91,z),y+1.91,y+.07,.009,silver);
      }
    }
    e.add(near,'solid',false,110);
    e.add(fence,'solid',false,275);
    e.add(chairs,'solid',false,375);
  }

  function games(){
    for(const [x,z,ang,y]of D.stadiums){
      const loc=frame(x,z,ang),b=area(x,z),r=area(x,z,350),side=x<0?-1:1;
      for(let s of [-1,1]){
        const goal=loc(0,52*s);
        for(let k of [-1,1]){
          const q=loc(k*3.66,52*s);
          b.cyl(...q,y-.14,.078,2.61,ivory,6);
          b.pole(XZ(q,y+2.45),XZ(loc(k*3.66,54.1*s),y+.27),.049,ivory,5);
        }
        b.box(...goal,y+2.42,7.44,.12,.12,ivory,ang);
        for(let k=-3.6;k<=3.65;k+=.24)r.pole(XZ(loc(k,52*s),y+2.42),XZ(loc(k,54.08*s),y+.13),.009,ivory,3);
        if(x<0){
          for(let k of [-1,1])barrier(oval(...loc(k*3.66,52*s),.08,.08,6),y+2.47);
          DMU.passage(rect(...goal,7.44,.12,ang),y+2.42,y+2.54);
          for(let k=1;k<11;k++)r.box(...loc(0,s*(52+k*.185)),y+2.42-k*.205,7.32,.015,.018,ivory,ang);
          continue;
        }
        for(let j=-2;j<=2;j++){
          const p=loc(s*49.26,18.9*j);
          b.cyl(...p,y-.82,.209,16.84,silver,7,.12);
          b.box(...p,y+15.28,.33,1.2,2.61,slate,ang);
          for(let t=-1;t<2;t++)b.box(...loc(s*49.04,18.9*j+t*.78),y+15.44,.24,.66,.61,'#fff1c7',ang,19);
        }
      }
      if(x<0){westStadium(b,r,loc,ang,y);continue}
      for(let j=0;j<11;j++){
        const w=87;
        const q=loc((48.5+j*1.03)*side,0);
        b.box(...q,y-.8,1.1,1.24+j*.425,w,'#b5b3aa',ang);
        for(let t=0;t<7;t++){
          const color=['#bc5136','#be6e43','#b34d37','#869db2'][j%4];
          b.box(...loc((48.5+j*1.03)*side,(t-3)*w/7),y+.43+j*.425,.68,.39,w/7-1.57,color,ang);
        }
      }
      barrier(rect(...loc(side*53,0),10,93,ang),y+5.1);
    }
    for(const [sport,p]of D.pitches){
      if(!['basketball','tennis','volleyball','badminton'].includes(sport))continue;
      const c=p.reduce(([x,z],q)=>[x+q[0]/p.length,z+q[1]/p.length],[0,0]),b=area(...c,275);
      const lines=p.map((u,i)=>[u,p[(i+1)%p.length]]).sort(([a,q],[c,d])=>len(c,d)-len(a,q));
      const L=len(...lines[0]),a=bearing(...lines[0]),W=len(...lines[lines.length-1]);
      if(sport==='tennis'){
        b.box(...c,ground(...c),.07,.91,Math.min(W,11.2),'#545e56',a);
        b.box(...c,ground(...c)+.91,.077,.066,Math.min(W,11.2),ivory,a);
      }else if(sport==='basketball'){
        let nx=max(1,round(L/31)),nz=max(1,round(W/19));
        for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)for(let s of [1,-1]){
          const p0=turn(a,L*((i+.5)/nx-.5)+s*min(13,L/nx*.42),W*((j+.5)/nz-.5),...c);
          const y=ground(...p0);
          b.cyl(...p0,y-.32,.087,3.79,blue,5);
          b.box(...p0,y+2.95,.1,1.02,1.79,ivory,a);
          b.pole(XZ(p0,y+3.06),XZ(turn(a,-s*.58,0,...p0),y+3.06),.067,'#b85534');
        }
      }
    }
  }
  function pavilion(){
    for(let item of D.buildings.filter(b=>b.t==='garden')){
      const {xy:[x,z],y}=item,b=area(x,z),r=min(6.1,max(2.72,Math.sqrt(item.p.length)*1.27));
      const q=oval(x,z,r,r,6);
      b.cyl(x,z,y-.92,r+1,1.28,'#aca596',6,r+.96);
      for(let pt of q){b.cyl(...pt,y,.172,3.3,'#723b2b',8);b.cyl(...pt,y+.31,.3,.57,slate,8)}
      b.cyl(x,z,y+3.23,r+.27,.36,'#8d4936',6);
      b.cyl(x,z,y+3.59,r+1.13,.31,'#404f58',6,r+.86);
      b.cyl(x,z,y+3.91,r+.86,1.68,'#65727b',6,.21);
      b.cyl(x,z,y+5.54,.22,.51,'#665441',8,.05)
    }
  }
  function street(){
    const lamps=[];
    for(const [x,z,a]of D.lamps){
      if(Math.hypot(x+257,z+10)<4.5)continue;
      if(Math.abs(x)>880||Math.abs(z)>525||water(x,z)||obstacleHeight(x,z)||lamps.some(p=>Math.hypot(p[0]-x,p[1]-z)<16))continue;
      if(!inside(x,z,D.campus)&&rand()>.4)continue;
      lamps.push([x,z,a]);
      const b=area(x,z,375),y=ground(x,z),pt=turn(a,1.3,0,x,z);
      b.cyl(x,z,y-.27,.146,6.7,slate,5,.067);
      b.pole([x,y+5.9,z],XZ(pt,y+6.67),.052,slate,5);
      b.box(...pt,y+6.6,1.09,.166,.42,'#53646b',a);
      b.box(...pt,y+6.53,.94,.092,.33,'#fff2bc',a,19);
      if(rand()<.26){
        b.box(...turn(a+.5*PI,.43,0,x,z),y+3.03,.07,2.12,.81,pick(['#1d6095','#1b638b','#b7463a']),a);
      }
    }
    // Keep most curbside cars away from the main pedestrian areas.
    for(const pp of D.squares){
      const bounds=DMU.bounds(pp),p=pp[0],q=pp[1],a=bearing(p,q);
      if(!inside(...pp[0],D.campus))continue;
      for(let u=0;u<min(25,len(p,q)/2.94);u++){
        if(rand()<.4)continue;
        const pos=turn(a,u*2.93+1.4,3.47,...p),alt=turn(a,u*2.93+1.4,-3.47,...p);
        const c=inside(...pos,pp)?pos:inside(...alt,pp)?alt:null;
        if(!c||obstacleHeight(...c))continue;
        const b=area(...c,280),y=ground(...c),col=pick(['#e3e3db','#58646d','#edece3','#30465d','#d4d8db','#b54736']);
        b.box(...c,y+.22,1.8,.65,4.32,col,a);
        b.box(...c,y+.88,1.65,.53,2.34,'#445761',a,18,col);
        b.box(...c,y+1.38,1.57,.14,1.81,col,a);
        for(let i of [-1,1])for(let j of [-1,1])b.box(...turn(a,i*.78,j*1.41,...c),y,.25,.54,.55,'#343538',a);
      }
    }
    e.lamps=lamps;
    if(lamps.length){
      const dot=document.createElement('canvas');dot.width=dot.height=96;
      const ctx=dot.getContext('2d'),rad=ctx.createRadialGradient(48,48,0,48,48,48);
      for(let [f,c] of [[0,'#fffdea'],[.064,'#ffefbcf0'],[.14,'#ffdb9195'],[.44,'#ffbf6233'],[1,'#ff9e3600']])rad.addColorStop(f,c);
      ctx.fillStyle=rad;ctx.fillRect(0,0,96,96);
      const g=new T.BufferGeometry(),pos=[];
      for(let [x,z,a] of lamps){let [u,v]=turn(a,1.27,0,x,z);pos.push(u,ground(x,z)+6.51,v)}
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      const m=new T.PointsMaterial({size:6.9,map:new T.CanvasTexture(dot),blending:T.AdditiveBlending,transparent:true,opacity:0,depthWrite:false});
      const lights=new T.Points(g,m);lights.renderOrder=10;e.scene.add(lights);
      e.dynamic.push(()=>{lights.visible=e.u.dusk.value>.025;lights.material.opacity=e.u.dusk.value*.98});
    }
  }
  gate();bridgework();squares();games();pavilion();street();
  for(let [b,d]of chunks.values())e.add(b,'solid',true,d);
};

;
'use strict';
DMU.atlas=function(app){
  const {$,icon}=UI;
  const {D,clamp,min,max,hypot,atan2,PI,cos,sin,ground,inside,canWalk,safePoint,locations,byId,obstacleHeight}=DMU;
  let pic=new Image();
  const c=$('atlasCanvas'),m=$('miniCanvas'),d=c.getContext('2d'),small=m.getContext('2d');
  let width,height,ratio,scale=1,ox=0,oz=0,s0=1,highlights=[],filter='推荐',hover=null,triggers=[],results=[];
  const categorise=b=>/体育|游泳|球场|求生|运动/.test(b.name)?'运动':b.t==='dorm'||/餐厅|商店|食堂|医院|浴池|公寓|活动|面包|酒店|会馆|生活|书屋/.test(b.name)?'生活':'教学';
  const skip=/^实验室废弃物|^3号楼$|^山海云极$|^观心海$|^行善$|^思善$/;
  const buildings=D.buildings.filter(b=>b.name&&!skip.test(b.name)).map(b=>{
    const zone=b.xy[0]>.63*b.xy[1]+54?'东山':'西山';
    const [u,v,w,h]=DMU.bounds(b.p),r=Math.max(w-u,h-v)*.5;
    const height=b.h+3;
    const [x,z]=b.xy;
    const city={id:'b'+b.id,name:b.name,area:zone,xy:b.xy,height,category:categorise(b),keys:b.name,b:b.id};
    if(b.id===161142400){city.keys+='老图书馆 旧馆 旧图书馆';city.photo=2}
    if(b.id===161142108||b.id===161142107)city.photo=2;
    if(b.id===161142107||b.id===161142108){
      const sign=b.id===161142107?1:-1;
      city.walk=[-131,57+sign*38,-132,57+sign*84,.12];
      city.view=[-114,32,57+sign*6,-132,16,57+sign*69,58];
      city.keys+=' 架空通道';
    }
    if(b.id===1450427822){
      city.keys+=' 英华五 英华5 英华五公寓 宿舍';
      Object.assign(city,byId.b1450427822);
    }
    if(b.id===219032081){
      city.keys+=' 远航楼一区 远航楼二区';
      city.walk=[382,12,380,-39,.16];city.view=[417,51,51,381,15,-62,49];
    }
    const direct={219032909:'main',1409995956:'library',219032056:'gym'}[b.id];
    if(direct)Object.assign(city,{view:byId[direct].view,walk:byId[direct].walk,desc:byId[direct].desc,photo:byId[direct].photo,area:byId[direct].area});
    return city;
  });
  const spots=D.spots.filter(([name])=>name!=='司南广场').map(([name,x,z],i)=>({id:'statue'+i,xy:[x,z],height:4,area:x>0?'东山':'西山',name,category:'生活',keys:'雕塑 '+name}));
  const scenic=locations.map(v=>({...v,category:/体育/.test(v.name)?'运动':'推荐'}));
  const all=[...scenic,...buildings.filter(b=>!scenic.some(s=>s.name===b.name)),...spots];
  const pointFor=(x,z,label='地图选点')=>{
    const land=D.buildings.find(b=>inside(x,z,b.p)&&b.name);
    const stop=land&&buildings.find(t=>t.b===land.id);
    if(stop)return stop;
    const nearest=scenic.find(b=>b.id!=='overview'&&hypot(b.xy[0]-x,b.xy[1]-z)<14);
    if(nearest)return nearest;
    return {name:label,id:'point',xy:[x,z],height:2,area:x>.63*z+54?'东山':'西山'};
  };
  function tune(stop){
    if(stop.view&&stop.walk)return stop;
    const [x,z]=stop.xy,b=stop.b&&D.buildings.find(q=>q.id===stop.b),[u,v,w,h]=b?DMU.bounds(b.p):[x-8,z-8,x+8,z+8];
    const r=Math.max(w-u,h-v)*.5,high=stop.height;
    let options=[];
    for(let i=0;i<24;i++){
      const theta=i*PI/12,nx=sin(theta),nz=cos(theta);
      const L=Math.max(12,r*.7+high*1.25);
      let xx=x+L*nx,zz=z+L*nz;
      if(!canWalk(xx,zz))continue;
      let good=true;
      for(let dd=.05;dd<.96;dd+=.055){
        const u1=x+nx*L*dd,v1=z+nz*L*dd;
        if(obstacleHeight(u1,v1)&&!(b&&inside(u1,v1,b.p))){good=false;break}
      }
      if(!good)continue;
      const trees=D.trees.filter(([px,pz,w1])=>Math.abs(px-xx)<L+6&&Math.abs(pz-zz)<L+6&&DMU.nearLine(px,pz,[[xx,zz],[x,z]])<w1*.29).length;
      const road=D.roads.some(([wd,p])=>DMU.nearLine(xx,zz,p)<wd*.5+1);
      options.push([nz*.24-trees*.9+(road?1.4:0),xx,zz,nx,nz]);
    }
    options.sort((u,v)=>v[0]-u[0]);
    const [,xw,zw,nx,nz]=options[0]||[0,...safePoint(x,z+r+14),.53,.85];
    const dist=max(58,1.97*r+high*.97),xa=clamp(x+nx*dist,-997,997),za=clamp(z+nz*dist,-728,728);
    const ya=max(ground(x,z)+high+dist*.405,obstacleHeight(xa,za)+8,ground(xa,za)+14);
    stop.walk=[xw,zw,x,z,clamp(Math.atan2(high*.36,hypot(x-xw,z-zw)),.018,.38)];
    if(stop.id==='point')stop.walk=[xw,zw,xw-8,zw-26,0];
    stop.view=[xa,ya,za,x,ground(x,z)+high*.35,z,48];
    return stop;
  }
  const choice=v=>{if($('atlas').open)$('atlas').close();app.jump(tune(v))};
  const xy=([x,z])=>[(x-ox)*scale+width/2,(z-oz)*scale+height/2];
  const metric=(x,y)=>[ox+(x-width/2)/scale,oz+(y-height/2)/scale];
  function resize(home=false){
    if(!$('atlas').open)return;
    width=c.clientWidth;height=c.clientHeight;ratio=min(2,devicePixelRatio||1);
    c.width=Math.round(width*ratio);c.height=Math.round(height*ratio);
    const f0=s0;
    s0=min(width/1870,height/1275);
    if(home){ox=0;oz=35;scale=s0}else scale=clamp(scale*s0/f0,s0,12*s0);
    draw();
  }
  function cameraDot(ctx,cx,cy,yaw,size,angle){
    ctx.save();ctx.translate(cx,cy);ctx.scale(size,size);ctx.rotate(yaw);
    const g=ctx.createRadialGradient(0,0,0,0,0,51);
    g.addColorStop(0,'#0086ed99');g.addColorStop(1,'#0086ed0b');
    ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,51,-PI/2-angle,-PI/2+angle);ctx.closePath();ctx.fillStyle=g;ctx.fill();
    ctx.lineWidth=2.7;ctx.fillStyle='#0879d2';ctx.strokeStyle='#fff';
    ctx.shadowColor='#08365588';ctx.shadowBlur=4;
    ctx.beginPath();ctx.moveTo(0,-12.5);ctx.lineTo(8,8);ctx.lineTo(0,5);ctx.lineTo(-8,8);ctx.closePath();ctx.lineJoin='round';ctx.stroke();ctx.fill();ctx.restore();
  }
  function mini(){
    if(!pic.complete||!pic.naturalWidth||!$('mini').offsetWidth)return;
    const o=app.camera(),s=app.current(),isWide=s.id==='overview'&&!app.walking();
    const ratio=isWide?.22:app.walking()?.65:.41;
    const focusX=clamp(.55*o.x+.45*s.xy[0],-800,800),focusZ=clamp(.55*o.z+.45*s.xy[1],-550,550);
    const x=isWide?0:clamp(focusX,-1024+240/ratio,1024-240/ratio),z=isWide?0:clamp(focusZ,-768+140/ratio,768-140/ratio);
    small.fillStyle='#c0d1c2';small.fillRect(0,0,480,280);
    small.drawImage(pic,240-(1024+x)*ratio,140-(768+z)*ratio,2048*ratio,1536*ratio);
    small.fillStyle='#ec683d';small.strokeStyle='white';small.lineWidth=4;
    small.beginPath();small.arc(240+(s.xy[0]-x)*ratio,140+(s.xy[1]-z)*ratio,8.3,0,2*PI);small.fill();small.stroke();
    cameraDot(small,clamp(240+(o.x-x)*ratio,23,455),clamp(140+(o.z-z)*ratio,22,258),o.yaw,2.35,.64);
  }
  function draw(){
    if(!$('atlas').open||!width||!pic.naturalWidth)return;
    ox=clamp(ox,-max(0,1024-width*.44/scale),max(0,1024-width*.44/scale));
    oz=clamp(oz,-max(0,768-height*.44/scale),max(0,768-height*.44/scale));
    d.setTransform(ratio,0,0,ratio,0,0);
    d.fillStyle='#e5edef';d.fillRect(0,0,width,height);
    const [x0,y0]=xy([-1024,-768]);
    d.drawImage(pic,x0,y0,2048*scale,1536*scale);
    d.lineWidth=1.2;d.strokeStyle='#1b617a96';d.setLineDash([4,4]);d.beginPath();
    D.campus.forEach((p,i)=>i?d.lineTo(...xy(p)):d.moveTo(...xy(p)));d.closePath();d.stroke();d.setLineDash([]);
    d.textAlign='center';d.textBaseline='middle';
    if(scale<1.55*s0){
      d.font='600 17px Microsoft YaHei,sans-serif';d.fillStyle='#0a526478';
      for(let p of [[-507,-428,'西 山'],[297,-553,'东 山']])d.fillText(p[2],...xy(p));
    }
    const taken=[];triggers=[];
    const compact=width<630;
    let list=highlights.length?highlights:scale>1.8*s0?[...scenic,...buildings]:scenic;
    const seen=new Set();
    for(const s of [hover,app.current(),...list].filter(Boolean)){
      if(seen.has(s.name)||s.id==='overview')continue;
      seen.add(s.name);
      const [x,y]=xy(s.xy);
      if(x<4||x>width-5||y<4||y>height-3)continue;
      const hot=s.id===app.current().id||s.id===hover?.id,focus=highlights.length===1&&highlights[0].id===s.id,fs=hot||focus?13:compact?10.5:12;
      d.font=(hot?'700 ':'550 ')+fs+'px "Microsoft YaHei", sans-serif';
      const ww=d.measureText(s.name).width+16,hh=fs+12;
      const dx=clamp(x,ww/2+3,width-ww/2-3),dy=y<39?y+21:y-24;
      const rect=[dx-ww/2,dy-hh/2,dx+ww/2,dy+hh/2];
      const color=hot?'#046579':focus?'#188092':'#204052';
      if(taken.some(([l,u,r,b])=>rect[0]<r+4&&rect[2]>l-4&&rect[1]<b+4&&rect[3]>u-4))continue;
      taken.push(rect);
      d.fillStyle=color;d.strokeStyle='#fff';d.lineWidth=1.5;d.beginPath();d.arc(x,y,4,0,2*PI);d.fill();d.stroke();
      d.shadowColor='#17384540';d.shadowBlur=5;d.shadowOffsetY=2;
      d.fillStyle=hot||focus?color:'#fffffff5';d.beginPath();d.roundRect(rect[0],rect[1],ww,hh,8);d.fill();d.shadowBlur=0;d.shadowOffsetY=0;
      d.fillStyle=hot||focus?'#fff':color;d.fillText(s.name,dx,dy+.5);
      triggers.push([s,...rect]);
    }
    const o=app.camera(),pos=xy([o.x,o.z]);
    cameraDot(d,...pos,o.yaw,.92,.65);
  }
  function search(){
    const raw=$('find').value.trim();
    const norm=t=>t.toLowerCase().replace(/[（）()号第\s·]/g,'').replace(/[一二三四五六七八九]/g,x=>'123456789'['一二三四五六七八九'.indexOf(x)]);
    const query=norm(raw);
    const subset=filter==='推荐'?[...scenic.slice(0,3),...buildings.filter(s=>s.b===161142107||s.b===1450427822),...scenic.slice(3)]:all.filter(s=>s.category===filter);
    const found=query?all.filter(s=>norm([s.name,s.area,s.keys||''].join('')).includes(query)).sort((a,b)=>Number(norm(b.name)===query)-Number(norm(a.name)===query)):subset;
    results=found;highlights=query||filter!=='推荐'?found:[];hover=null;
    $('results').replaceChildren();
    for(const s of found){
      const btn=document.createElement('button');btn.className=app.current().id===s.id?'select':'';
      if(byId[s.id]){const im=document.createElement('img');im.src='assets/thumb-'+s.id+'.webp?v='+window.DMU_VERSIONS['thumb-'+s.id];im.alt='';btn.append(im)}
      else{let i=document.createElement('i');i.innerHTML=icon('tower');btn.append(i)}
      const caption=document.createElement('span'),loc=document.createElement('small');
      caption.textContent=s.name;loc.textContent=s.area;caption.append(loc);btn.append(caption);
      const end=document.createElement('i');end.innerHTML=icon('right');btn.append(end);
      btn.onclick=()=>choice(s);
      btn.onmouseenter=btn.onfocus=()=>{hover=s;draw()};
      btn.onmouseleave=btn.onblur=()=>{hover=null;draw()};
      $('results').append(btn);
    }
    if(!found.length)$('results').innerHTML='<p class="empty">没有找到这个地点，试试简短的楼名。</p>';
    $('results').scrollTop=0;
    for(const el of $('filter').children)el.classList.toggle('chosen',!query&&el.textContent===filter);
    draw();
  }
  function show(){
    if($('atlas').open)return;
    if(!pic.src||(!pic.naturalWidth&&pic.complete)){
      if(window.DMU_SMALL?.map){
        pic.src=window.DMU_SMALL.map;
        const full=new Image();
        full.onload=()=>{pic=full;draw()};
        full.src='assets/map.webp';
      }else pic.src='assets/map.webp';
    }
    $('find').value='';filter='推荐';
    app.modal($('atlas'));resize(true);search();requestAnimationFrame(()=>resize(true));
  }
  function zoom(f,x=width/2,y=height/2){
    const a=metric(x,y);
    scale=clamp(scale*f,s0,12*s0);
    const b=metric(x,y);ox+=a[0]-b[0];oz+=a[1]-b[1];draw();
  }
  $('map').onclick=$('mini').onclick=show;
  $('mapReset').onclick=()=>resize(true);
  $('mapIn').onclick=()=>zoom(1.42);
  $('mapOut').onclick=()=>zoom(1/1.42);
  $('find').oninput=()=>{resize(true);search()};
  $('find').addEventListener('keydown',ev=>{if(ev.key==='Enter'&&!ev.isComposing&&results.length){ev.preventDefault();choice(results[0])}});
  for(const el of $('filter').children)el.onclick=()=>{filter=el.textContent;$('find').value='';resize(true);search()};
  c.onwheel=ev=>{ev.preventDefault();zoom(Math.exp(-ev.deltaY*.0018),ev.offsetX,ev.offsetY)};
  const ptr=new Map();let distance=0,moved=0;
  const pinch=()=>{const [[x1,y1],[x2,y2]]=[...ptr.values()];return hypot(x1-x2,y1-y2)};
  c.onpointerdown=ev=>{
    c.setPointerCapture(ev.pointerId);ptr.set(ev.pointerId,[ev.offsetX,ev.offsetY]);
    if(ptr.size===2){distance=pinch();moved=100}else moved=0;
  };
  c.onpointermove=ev=>{
    if(!ptr.has(ev.pointerId))return;
    const old=ptr.get(ev.pointerId),x=ev.offsetX,y=ev.offsetY;
    ptr.set(ev.pointerId,[x,y]);
    if(ptr.size===1){
      const dx=x-old[0],dy=y-old[1];moved+=hypot(dx,dy);ox-=dx/scale;oz-=dy/scale;draw();
    }else if(ptr.size===2){
      const [[u,v],[j,k]]=[...ptr.values()],l=pinch();
      zoom(l/(distance||l),(u+j)*.5,(v+k)*.5);distance=l;
    }
  };
  c.onlostpointercapture=c.onpointercancel=ev=>{if(ptr.delete(ev.pointerId))moved=100};
  $('atlas').addEventListener('close',()=>{ptr.clear();moved=100});
  c.onpointerup=ev=>{
    const x=ev.offsetX,y=ev.offsetY;
    ptr.delete(ev.pointerId);
    if(ptr.size||moved>6)return;
    const item=triggers.find(([s,l,t,r,b])=>x>=l&&x<=r&&y>=t&&y<=b);
    if(item)return choice(item[0]);
    const [u,v]=metric(x,y);
    if(Math.abs(u)>963||Math.abs(v)>690)return app.toast('请在校园范围内选择地点');
    choice(pointFor(u,v));
  };
  new ResizeObserver(()=>resize()).observe(c);
  pic.onload=()=>{mini();draw()};
  return {show,mini,tune,buildings,all,pointFor,choice};
};

;
'use strict';
// A small articulated walker in local space. The static campus shader uses world coordinates.
DMU.student=function(e){
  const {T,sin,cos,max,PI}=DMU;
  const model=new T.Group(),body=new T.Group(),torso=new T.Group();
  model.add(body);body.add(torso);torso.position.y=.93;
  const hemi=new T.HemisphereLight(0xf2fbff,0x9a8e7e,1.65);
  const sun=new T.DirectionalLight(0xffedcd,2);sun.position.set(.92,.89,.79);
  e.scene.add(model,hemi,sun);
  const cloth=0x203954,top=0xecefe9,skin=0xce9673,hair=0x241f1e,bag=0x245675,band=0x70cbce;
  const materials=new Map();
  const ball=new T.SphereGeometry(1,20,14);
  function shape(group,geometry,color,x,y,z){
    if(!materials.has(color))materials.set(color,new T.MeshLambertMaterial({color}));
    const part=new T.Mesh(geometry,materials.get(color));
    part.position.set(x,y,z);group.add(part);return part;
  }
  function oval(group,color,x,y,z,w,h,d){
    const part=shape(group,ball,color,x,y,z);part.scale.set(w,h,d);return part;
  }
  function cone(group,color,x,y,z,r,r2,h,d=1){
    const part=shape(group,new T.CylinderGeometry(r,r2,h,18),color,x,y,z);part.scale.z=d;return part;
  }
  function joint(group,x,y,z){
    const child=new T.Group();child.position.set(x,y,z);group.add(child);return child;
  }
  oval(torso,cloth,0,.01,0,.185,.119,.12);
  cone(torso,top,0,.253,0,.225,.184,.468,.62);
  oval(torso,top,0,.474,0,.223,.087,.126);
  cone(torso,skin,0,.57,0,.066,.074,.143);
  cone(torso,cloth,0,.534,0,.101,.124,.036);
  oval(torso,skin,0,.695,-.016,.109,.143,.119);
  oval(torso,hair,0,.747,-.012,.12,.113,.128);
  oval(torso,hair,0,.696,.047,.106,.107,.078);
  oval(torso,cloth,0,.81,-.015,.126,.078,.143);
  oval(torso,cloth,0,.776,-.14,.134,.016,.099);
  cone(torso,top,0,.776,-.012,.123,.123,.009,1.15);
  oval(torso,cloth,0,.302,.142,.176,.23,.109);
  oval(torso,bag,0,.277,.187,.168,.211,.094);
  oval(torso,cloth,0,.191,.23,.148,.114,.067);
  shape(torso,new T.BoxGeometry(.213,.014,.016),band,0,.224,.293);
  const logo=shape(torso,new T.ConeGeometry(.029,.066,3),top,0,.35,.274);
  logo.rotation.z=-.22;
  const limbs=[];
  for(const side of [-1,1]){
    oval(torso,skin,.106*side,.68,-.012,.019,.033,.017);
    oval(torso,bag,.158*side,.438,.019,.035,.12,.127).rotation.x=-.24;
    const upper=joint(torso,.217*side,.457,.015),fore=joint(upper,0,-.303,0);
    upper.rotation.z=side*.086;
    oval(upper,top,0,0,0,.08,.078,.084);
    cone(upper,top,0,-.127,0,.079,.059,.254);
    cone(upper,cloth,0,-.235,0,.063,.062,.018);
    cone(upper,skin,0,-.28,0,.052,.05,.058);
    oval(fore,skin,0,0,0,.051,.053,.05);
    cone(fore,skin,0,-.119,0,.05,.033,.239);
    oval(fore,skin,0,-.283,0,.038,.076,.051);
    if(side>0)cone(fore,cloth,0,-.219,0,.04,.039,.026);
    const hip=joint(body,side*.091,.923,0),knee=joint(hip,0,-.414,0);
    cone(hip,cloth,0,-.2,0,.099,.077,.424,1.13);
    oval(knee,cloth,0,0,0,.078,.079,.087);
    cone(knee,cloth,0,-.186,0,.076,.054,.394,1.12);
    cone(knee,top,0,-.387,0,.053,.052,.075);
    oval(knee,0xe6e1d5,0,-.421,-.059,.071,.06,.147);
    oval(knee,0x313c4b,0,-.46,-.057,.073,.025,.151);
    limbs.push({side,upper,fore,hip,knee});
  }
  const cv=document.createElement('canvas');cv.width=cv.height=96;
  const ctx=cv.getContext('2d'),g=ctx.createRadialGradient(48,48,0,48,48,48);
  g.addColorStop(0,'rgba(16,20,31,.63)');g.addColorStop(1,'rgba(16,20,31,0)');
  ctx.fillStyle=g;ctx.fillRect(0,0,96,96);
  const foot=new T.Mesh(new T.PlaneGeometry(.92,.75),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}));
  foot.rotation.x=-PI/2;foot.position.y=.102;model.add(foot);
  model.pose=(x,y,z,yaw,t,speed)=>{
    model.position.set(x,y,z);
    body.rotation.y=-yaw;
    body.position.y=.024+.025*speed*Math.cos(t*2);
    torso.rotation.x=-.045-.115*speed;
    torso.rotation.y=.13*sin(t)*speed;
    for(const {side,upper,fore,hip,knee} of limbs){
      const swing=side*sin(t)*speed;
      hip.rotation.x=.65*swing+.12*speed;
      knee.rotation.x=-.045-speed*max(0,side*cos(t))*(speed>.8?1.1:.68);
      upper.rotation.x=-.5*swing-.11;
      fore.rotation.x=.19+speed*(.4-.1*side*cos(t));
    }
    const dusk=e.u.dusk.value;hemi.intensity=1.65-.8*dusk;sun.intensity=2-1.55*dusk;
  };
  model.visible=false;
  return model;
};

;
'use strict';
DMU.start=function(e){
  const {$,icon,setIcon}=UI;
  const {D,T,byId,locations,route,extra,clamp,mix,PI,TAU,min,max,sin,cos,abs,atan2,hypot,ground,canWalk,safePoint,eyeLevel,obstacleHeight}=DMU;
  const body=document.body,root=$('world'),scene=$('scene');
  const inWeChat=/MicroMessenger/i.test(navigator.userAgent);
  const fpsReduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
  $('lessMotion').checked=fpsReduced;
  const brief=()=>$('lessMotion').checked;
  const coarse=matchMedia('(any-pointer:coarse)');
  let touchEnabled=navigator.maxTouchPoints>0||coarse.matches||new URLSearchParams(location.search).has('touch');
  const isTouch=()=>touchEnabled;
  let forcedTouch=false,stickPointer=null,climbPointer=null,climb=0,sprinting=false,gesture=null;
  let pace=0,stepAmount=0,moveYaw=0,hadMulti=false;
  const angle=a=>Math.atan2(sin(a),cos(a));
  const num=i=>String(i).padStart(2,'0');
  const ref=n=>locations.findIndex(v=>v.id===n);
  const asset=name=>'assets/'+name+'.webp?v='+(window.DMU_VERSIONS[name]||'');
  const smooth=t=>t*t*(3-2*t);
  const headings=['fly','walk'];
  const defaults=e?.quality||1;
  let panorama=false,cubeId='',cubeYaw=0,cubePitch=0,cubeScale=1;
  $('compatMode').onclick=()=>{
    const link=new URL(location.href);link.hash=byId[chosen]||map.buildings.some(b=>b.id===chosen)?chosen:'ring';
    if(e)link.searchParams.set('lite','1');else link.searchParams.delete('lite');
    if(link.search===location.search)location.reload();else location.href=link.href;
  };
  function cubeLook(){
    const depth=scene.clientHeight*.696*cubeScale;
    $('cubeLens').style.perspective=depth+'px';
    $('cube').style.transform='translateZ('+depth+'px) rotateX('+cubePitch+'rad) rotateY('+cubeYaw+'rad)';
    if(pose&&at){
      const w=at.walk;
      pose.yaw=angle((at.id==='overview'?0:atan2(w[2]-w[0],w[1]-w[3]))+cubeYaw);dirty=true;
    }
  }
  function showCube(key){
    $('cubeLens').hidden=!panorama;
    if(!panorama)return;
    if(cubeId!==key){
      cubeId=key;cubeYaw=0;cubePitch=key==='overview'?-.816:at.walk[4];cubeScale=1;
      const file=asset('panorama-'+key),cube=$('cube');
      cube.replaceChildren();
      const turns=['rotateY(0deg)','rotateY(-90deg)','rotateY(-180deg)','rotateY(90deg)','rotateX(-90deg)','rotateX(90deg)'];
      for(let i=0;i<6;i++){
        const face=document.createElement('div');
        face.style.backgroundImage='url("'+file+'")';
        face.style.backgroundPosition=(-896*(i%3))+'px '+(-896*Math.floor(i/3))+'px';
        face.style.transform=turns[i]+' translateZ(-447.7px)';
        cube.append(face);
      }
    }
    cubeLook();
  }
  const input=new Set(),touches=new Map();
  let isWalk=false,thirdPerson=false,avatar=null,lift=0,at=byId.ring,chosen='ring',pose,transition=null,dirty=true,trail=null,aim={x:0,z:0},dim=false,clean=false,pinsOn=false;
  let photo=0,noteTimer,ambient=null,dragDist=0,pointerBtn=0,soundOn=false,betterTimer,manualAt=0,lastX=0;
  let stillZoom=1,stillYaw=0,stillPitch=0,closest=at,stepPhase=0,pointerLast=0;
  let lastNow=performance.now(),lastRender=-1,lastMini=-1,lastLabel=0,guideTimer,stuck=0;
  const activeDialog=()=>document.querySelector('dialog[open]');
  function toast(text,duration=2400){
    clearTimeout(noteTimer);$('toast').textContent=text;$('toast').classList.add('on');
    noteTimer=setTimeout(()=>$('toast').classList.remove('on'),duration);
  }
  function promptGesture(){
    $('gesture').innerHTML=icon(isTouch()?'touch':isWalk?'walk':'mouse')+(isTouch()
      ?isWalk?'左手摇杆 · 右手环视 · 推到外圈加速':'摇杆平移 · 拖动旋转 · 双指缩放或升降'
      :isWalk?'W A S D 移动　拖动环视　Shift 加速　Q / E 升降　V 切换视角':'拖动旋转　右键平移　滚轮缩放　双击落地');
    if(!e&&!isTouch())$('gesture').innerHTML=icon('mouse')+(panorama?'拖动环视 360° · 滚轮缩放':'点击 360° 环视进入地面全景');
    if(!e&&isTouch())$('gesture').innerHTML=icon('touch')+(panorama?'摇杆环视 · 拖动画面 · 双指缩放':'摇杆平移 · 拖动旋转 · 双指缩放');
    $('guide').classList.remove('fade');clearTimeout(guideTimer);guideTimer=setTimeout(()=>$('guide').classList.add('fade'),6900);
  }
  function release(){
    input.clear();touches.clear();gesture=null;hadMulti=false;root.classList.remove('pressed');
    resetStick();resetLift();pace=stepAmount=0;
  }
  function modal(el){
    if(trail&&!trail.paused)togglePause();
    release();el.showModal();
    $('toast').classList.remove('on');
  }
  function setState(id,on,title){
    $(id).setAttribute('aria-pressed',String(on));
    if(title)$(id).setAttribute('aria-label',$(id).title=title);
  }
  function getPose(q){
    const [x,y,z,tx,ty,tz,fov]=q;
    return {x,y,z,yaw:atan2(tx-x,z-tz),p:atan2(y-ty,hypot(tx-x,tz-z)),dist:hypot(tx-x,ty-y,tz-z),fov};
  }
  function destination(t){
    if(isWalk){
      const [x,z,tx,tz,p]=t.walk,[xx,zz]=safePoint(x,z);
      return {x:xx,y:eyeLevel(xx,zz),z:zz,yaw:atan2(tx-xx,zz-tz),p:-p,fov:innerWidth<640?77:66,dist:23};
    }
    const q=getPose(t.view);
    const aspect=scene.clientWidth/scene.clientHeight;
    if(aspect<1.27){
      const portrait=clamp((1.27-aspect)/.80);
      const center=focus(q),k=1+portrait*(q.dist>600?.14:.6);
      q.fov=min(79,q.fov+portrait*23);
      q.dist*=k;
      q.x=center[0]-q.dist*sin(q.yaw)*cos(q.p);
      q.z=center[2]+q.dist*cos(q.yaw)*cos(q.p);
      q.y=center[1]+q.dist*sin(q.p);
      guard(q);
    }
    return q;
  }
  function focus(o=pose){
    return [o.x+o.dist*sin(o.yaw)*cos(o.p),o.y-o.dist*sin(o.p),o.z-o.dist*cos(o.yaw)*cos(o.p)];
  }
  function guard(p){
    p.x=clamp(p.x,-1460,1460);p.z=clamp(p.z,-1190,1210);
    p.y=clamp(p.y,DMU.airFloor(p.x,p.z),1620);
    return p;
  }
  function riseTo(q,sec,allowLow=false){
    if(!pose||brief()||!e||sec<=0){
      pose=q;transition=null;
    }else{
      const dist=hypot(pose.x-q.x,pose.z-q.z);
      let up=max(0,min(198,(dist-25)*.22));
      if(!allowLow&&dist>34)up=max(18,up);
      if(dist<20)up=0;
      transition={from:{...pose},to:q,start:performance.now(),sec,up};
    }
    dirty=true;
  }
  function moveToAnchor(a,newYaw,pitch,dist){
    const d=dist*cos(pitch);
    pose=guard({...pose,x:a[0]-d*sin(newYaw),y:a[1]+dist*sin(pitch),z:a[2]+d*cos(newYaw),yaw:newYaw,p:pitch,dist});
    const correction=pose.y-a[1];
    pose.p=atan2(correction,hypot(a[0]-pose.x,a[2]-pose.z));
    pose.dist=hypot(correction,a[0]-pose.x,a[2]-pose.z);
    dirty=true;
  }
  function aimCamera(dx,dy,pan=false){
    if(!e){
      if(panorama){cubeYaw=angle(cubeYaw-dx*.00355/cubeScale);cubePitch=clamp(cubePitch+dy*.00332/cubeScale,-1.47,1.47);cubeLook()}
      else{stillYaw=clamp(stillYaw+dx*.105,-45,45);stillPitch=clamp(stillPitch+dy*.1,-44,44);updateStill()}
      return
    }
    if(isWalk){pose.yaw=angle(pose.yaw-dx*.004);pose.p=clamp(pose.p-dy*.0035,-1.23,1.27);dirty=true;return}
    if(pan){
      const f=pose.dist*2*Math.tan(pose.fov*PI/360)/scene.clientHeight;
      pose.x+=(-dx*cos(pose.yaw)+dy*sin(pose.yaw))*f;
      pose.z+=(-dx*sin(pose.yaw)-dy*cos(pose.yaw))*f;
      guard(pose);dirty=true;
    }else moveToAnchor(focus(),pose.yaw-dx*.0044,clamp(pose.p+dy*.0037,.057,1.493),pose.dist);
  }
  function zoom(f){
    stopMotion();
    if(!e){if(panorama){cubeScale=clamp(cubeScale/f,.61,2.75);cubeLook()}else{stillZoom=clamp(stillZoom/f,1,3);updateStill()}return}
    if(isWalk){pose.fov=clamp(pose.fov*f,39,94);dirty=true}
    else moveToAnchor(focus(),pose.yaw,pose.p,clamp(pose.dist*f,9,1590));
  }
  function moveStep(forward,side,dt,quick){
    const walkSpeed=quick?9.8:3.9;
    const d=(isWalk?walkSpeed:clamp(pose.dist*(quick?1.44:.50),10,400))*dt;
    const k=d/max(1,hypot(forward,side));
    const dx=(sin(pose.yaw)*forward+cos(pose.yaw)*side)*k,dz=(-cos(pose.yaw)*forward+sin(pose.yaw)*side)*k;
    if(isWalk){
      const oldX=pose.x,oldZ=pose.z;
      // Sweep the player capsule in short increments. This prevents tunnelling
      // through thin building walls when Shift is held or when a frame stalls.
      const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.42));
      const sx=dx/steps,sz=dz/steps;
      const flying=lift>0;
      const clear=(x,z)=>flying?DMU.openAir(x,z,pose.y):canWalk(x,z);
      for(let i=0;i<steps;i++){
        if(clear(pose.x+sx,pose.z))pose.x+=sx;
        if(clear(pose.x,pose.z+sz))pose.z+=sz;
      }
      const amount=hypot(pose.x-oldX,pose.z-oldZ);
      if(amount>.001){
        stepPhase+=amount*(quick?2.25:3.25);
        stepAmount=amount;
        moveYaw=atan2(pose.x-oldX,oldZ-pose.z);
        pace=quick?1:.65;
      }else if(performance.now()-stuck>3600){
        toast(lift>.05?'前方有遮挡，试试升高或转向':'前方有障碍，请转向',1400);
        stuck=performance.now();
      }
      if(flying)lift=max(0,pose.y-eyeLevel(pose.x,pose.z));
      else pose.y=eyeLevel(pose.x,pose.z);
    }else{pose.x+=dx;pose.z+=dz;guard(pose)}
    dirty=true;
  }
  function moveVertical(dir,dt,quick){
    if(!pose)return;
    if(!e){
      if(panorama){
        cubePitch=clamp(cubePitch+dir*(quick?.22:.12)*dt*8,-1.47,1.47);
        cubeLook();
      }else{
        stillPitch=clamp(stillPitch-dir*(quick?5.5:3.2)*dt,-44,44);
        updateStill();
      }
      dirty=true;
      return;
    }
    if(isWalk){
      const floor=eyeLevel(pose.x,pose.z);
      const {low,high}=DMU.flightBounds(pose.x,pose.z,pose.y);
      const speed=quick?28:lift>12?16:7.5;
      const next=clamp(pose.y+dir*speed*dt,low,min(320,high));
      lift=max(0,next-floor);
      pose.y=floor+lift;
    }else{
      const v=clamp(pose.dist*.41,14,170)*(quick?1.8:1);
      pose.y+=dir*v*dt;guard(pose);
    }
    dirty=true;
  }
  function changeView(){
    if(!e||!isWalk){mode(e?!isWalk:!panorama);return}
    stopMotion();thirdPerson=!thirdPerson;
    if(thirdPerson&&!avatar)avatar=DMU.student(e);
    dock();toast(thirdPerson?'第三人称跟随':'第一人称',1300);
  }
  function stopMotion(){
    if(trail)endTour(false);
    if(transition&&isWalk)pose=transition.to;
    transition=null;manualAt=performance.now();dirty=true;
    $('guide').classList.add('fade');
  }
  function updateStill(){
    const id=byId[at.id]?at.id:closest.id;
    $('still').style.backgroundImage='url("'+asset('shot-'+id)+'")';
    $('still').style.backgroundPosition=(50-stillYaw)+'% '+(50-stillPitch)+'%';
    $('still').style.transform='scale('+(panorama?1:stillZoom)+')';
    showCube(id);
  }
  const map=DMU.atlas({camera:()=>pose||{x:100,z:8,yaw:-PI/2},current:()=>at,walking:()=>isWalk,modal,jump:place=>jump(place),toast});
  const tiles=[];
  for(const pt of locations){
    const el=document.createElement('button');el.className='tile';
    const img=document.createElement('img');img.alt='';
    const tx=document.createElement('span');tx.textContent=pt.name;
    const i=document.createElement('i');i.className='here';i.innerHTML=icon('pin');
    el.append(img,tx,i);el.onclick=()=>jump(pt);$('stops').append(el);tiles.push(el);
  }
  function dock(){
    const idx=ref(at.id),n=trail?trail.index:idx;
    $('region').textContent=at.area;
    $('current').textContent=at.name;$('current').classList.toggle('long',at.name.length>8);
    $('counter').innerHTML=n<0?isWalk?'步行漫游':'自由探索':num(n+1)+' <b>/ '+num(locations.length)+'</b>';
    $('narration').textContent=trail?at.desc||'':'';
    $('tour').querySelector('span').textContent=trail?(trail.paused?'继续导览':'暂停导览'):'自动导览';
    setIcon('tour',trail&&!trail.paused?'pause':'play');
    $('stop').hidden=!trail;$('album').hidden=!!trail;$('tourTrack').hidden=!trail;
    $('album').title=at.photo===undefined?'查看学校实景照片':'查看对应的校方实景照片';
    body.classList.toggle('touring',!!trail);body.classList.toggle('walking',isWalk);
    setState('perspective',isWalk&&thirdPerson,thirdPerson?'切换到第一人称':'切换到跟随视角');
    $('cross').hidden=!isWalk||thirdPerson||clean||isTouch();
    for(const k of headings){let active=k===(isWalk?'walk':'fly');$(k).classList.toggle('active',active);setState(k,active)}
    tiles.forEach((t,i)=>{t.classList.toggle('active',i===idx);t.setAttribute('aria-pressed',String(i===idx))});
    if(idx>=0){
      const t=tiles[idx],q=$('stops');
      if(t.offsetLeft<q.scrollLeft+6||t.offsetLeft+t.offsetWidth>q.scrollLeft+q.clientWidth-5)q.scrollTo({left:max(0,t.offsetLeft-(q.clientWidth-t.offsetWidth)/2-q.offsetLeft),behavior:brief()?'instant':'smooth'});
    }
    if(!e){
      if(!trail)$('narration').textContent=panorama?'兼容模式 · 拖动环视，点击下方地点换景':'兼容模式 · 可切换至 360° 环视';
      for(let k of headings){let active=k===(panorama?'walk':'fly');$(k).classList.toggle('active',active);setState(k,active)}
    }
    dirty=true;
  }
  function jump(s,mode=isWalk,seconds=1.32,auto=false){
    if(!auto&&trail)endTour(false);
    release();
    if(typeof s==='string')s=byId[s]||map.buildings.find(b=>b.id===s);
    if(!s)return;
    if(!s.walk||!s.view)s=map.tune(s);
    at=s;chosen=s.id;isWalk=mode&&!!e;lift=0;if(!isWalk)thirdPerson=false;
    closest=locations.filter(q=>q.id!=='overview').reduce((prev,q)=>hypot(q.xy[0]-s.xy[0],q.xy[1]-s.xy[1])<hypot(prev.xy[0]-s.xy[0],prev.xy[1]-s.xy[1])?q:prev);
    if(!e&&!byId[s.id]){at=closest;chosen=at.id;toast('当前使用兼容模式，已前往最近的取景点')}
    if(!e){stillZoom=1;stillYaw=stillPitch=0;if(auto)panorama=false;cubeId=''}
    const target=destination(at);
    riseTo(target,seconds,mode);
    if(!e){
      if(panorama&&at.id!=='overview'){pose.x=at.walk[0];pose.z=at.walk[1]}
      updateStill();
    }
    dock();manualAt=0;
  }
  function mode(walk){
    if(!e){panorama=walk;jump(at,false,0);promptGesture();return}
    if(walk===isWalk&&!trail){
      if(walk){stopMotion();pose.y=DMU.flightBounds(pose.x,pose.z,pose.y).low;lift=pose.y-eyeLevel(pose.x,pose.z);pose.p=0;pose.fov=innerWidth<640?77:66;dirty=true}
      else jump('overview',false,.95);
      return;
    }
    if(walk&&manualAt&&pose&&!transition){
      const pt=focus(),tx=clamp(pt[0],-940,940),tz=clamp(pt[2],-660,660);
      const d=hypot(tx-at.xy[0],tz-at.xy[1]);
      if(d>89){
        const [x,z]=safePoint(tx,tz,true);
        at=map.tune(map.pointFor(x,z,'自由漫游'));
        at={...at,walk:[x,z,x+sin(pose.yaw)*10,z-cos(pose.yaw)*10,0]};
      }
    }
    if(!walk&&isWalk&&manualAt){
      const [x,z]=[pose.x,pose.z];
      if(hypot(x-at.walk[0],z-at.walk[1])>46){
        const q=map.tune(map.pointFor(x,z,'当前位置'));
        q.walk=[x,z,x+sin(pose.yaw)*10,z-cos(pose.yaw)*10,0];at=q;
      }
    }
    if(!walk)thirdPerson=false;
    jump(at,walk,1.16);promptGesture();
  }
  function next(k){
    if(trail){goTour((trail.index+k+route.length)%route.length,trail.paused);return}
    const idx=ref(chosen);
    jump(locations[(max(0,idx)+k+locations.length)%locations.length]);
  }
  function goTour(index,pause=false){
    const pt=byId[route[index]];
    const secs=brief()||!e?0:2.24;
    trail={index,elapsed:0,paused:pause,secs,duration:secs+7.5};
    jump(pt,false,secs,true);
    trail.arrived=destination(pt);
    $('tourTrack').firstElementChild.style.transform='scaleX('+index/route.length+')';
  }
  function endTour(msg=true){
    trail=null;transition=null;dock();if(msg)toast('导览已结束，可以继续自由探索');
  }
  function togglePause(){
    if(!trail){goTour(0);return}
    trail.paused=!trail.paused;dock();
    if(trail.paused&&transition){pose=transition.to;transition=null;trail.elapsed=trail.secs}
  }
  function playback(dt){
    if(!trail||trail.paused||activeDialog())return;
    const f=trail;
    f.elapsed+=dt;
    if(f.elapsed>=f.duration){
      if(f.index+1<route.length)goTour(f.index+1);
      else endTour(true);
      return;
    }
    if(!transition&&f.elapsed>=f.secs&&!brief()&&e){
      const u=smooth(clamp((f.elapsed-f.secs)/7.5));
      const q=f.arrived,t=q.dist>80?.148:q.dist>52?.1:.054;
      moveToAnchor(focus(q),q.yaw+t*u,q.p,q.dist*(1-.083*u));
    }
    $('tourTrack').firstElementChild.style.transform='scaleX('+((f.index+f.elapsed/f.duration)/route.length)+')';
  }
  const pins=[];
  for(const p of [...locations.filter(v=>v.id!=='overview'),...extra]){
    const el=document.createElement('button');el.className='place off';el.setAttribute('aria-label','前往'+p.name);
    el.append(document.createElement('i'),document.createTextNode(p.name));
    el.onclick=()=>{
      const dest=p.id?p:map.buildings.find(t=>p.b===t.b)||byId[p.to];
      if(dest)jump(dest)
    };
    $('pinboard').append(el);
    const [x,z]=p.xy;
    if(e)pins.push({el,p,world:new T.Vector3(x,ground(x,z)+p.height+1,z)});
  }
  function updateLabels(){
    const visible=pinsOn&&!clean&&!isWalk&&!trail&&!transition&&e;
    const board=$('pinboard');
    board.hidden=!visible;if(!visible)return;
    const w=scene.clientWidth,h=scene.clientHeight,cam=e.camera,boxes=[],small=w<780;
    const top=scene.offsetHeight<innerHeight-1?4:small&&h>515?153:100;
    const limit=at.id==='overview'?9:small?2:4;
    const candidates=[];
    for(const l of pins){
      const {p,el,world}=l;
      const s=world.clone().project(cam),r=world.distanceTo(cam.position);
      const x=(s.x+1)*w*.5,y=(1-s.y)*h*.5;
      if(r<12||p.id===at.id||p.name===at.name||s.z<0||s.z>1||x<70||x>w-113||y<top+48||y>h*.775||y>h*.589&&x<w*.37||r>max(410,pose.dist*1.69)){continue}
      if(at.id==='ring'&&p.to==='ring'&&p.name!=='老图书馆')continue;
      if(at.id!=='overview'&&p.to==='ring'&&at.id!=='ring')continue;
      let hidden=false;
      for(let j=.13;j<.94;j+=.08){
        if(obstacleHeight(mix(pose.x,world.x,j),mix(pose.z,world.z,j))>mix(pose.y,world.y,j)+1.45){hidden=true;break}
      }
      if(!hidden)candidates.push({x,y,el,rank:p.id?r*.66:r});
    }
    const used=new Set();
    for(const {x,y,el}of candidates.sort((a,b)=>a.rank-b.rank)){
      if(boxes.length>=limit||boxes.some(([u,v])=>abs(x-u)<136&&abs(y-v)<68))continue;
      boxes.push([x,y]);used.add(el);el.style.transform='translate3d('+Math.round(x)+'px,'+Math.round(y-24)+'px,0) translate(-50%,-100%)';
    }
    for(const l of pins){
      const show=used.has(l.el);l.el.classList.toggle('off',!show);l.el.tabIndex=show?0:-1;l.el.setAttribute('aria-hidden',String(!show));
    }
  }
  function frame(time){
    const elapsed=clamp((time-lastNow)*.001,0,.5),dt=min(elapsed,.09);lastNow=time;
    if(!document.hidden&&!activeDialog()){
      playback(elapsed);
      if(transition){
        const {from:a,to:b,start,sec,up}=transition;
        const k=clamp((time-start)/1000/sec),t=smooth(k);
        pose={...a};for(let f of ['x','y','z','dist','p','fov'])pose[f]=mix(a[f],b[f],t);
        pose.yaw=a.yaw+angle(b.yaw-a.yaw)*t;
        pose.y+=up*sin(PI*t);pose.p+=.143*clamp(up/60)*sin(PI*t);
        if(k===1){pose=b;transition=null}
        else if(k>.055&&k<.955){
          if(DMU.ceiling(pose.x,pose.z)<Infinity&&k>.86&&isWalk)pose.y=min(pose.y,DMU.ceiling(pose.x,pose.z)-.52);
          else pose.y=max(pose.y,DMU.airFloor(pose.x,pose.z,.32)-.35);
        }
        dirty=true;
      }
      if(e){
        const dz=Number(input.has('KeyW')||input.has('ArrowUp'))-Number(input.has('KeyS')||input.has('ArrowDown'))-aim.z;
        const dx=Number(input.has('KeyD')||input.has('ArrowRight'))-Number(input.has('KeyA')||input.has('ArrowLeft'))+aim.x;
        stepAmount=0;
        if(dx||dz)moveStep(dz,dx,dt,sprinting||input.has('ShiftLeft')||input.has('ShiftRight'));
        if(!stepAmount&&pace>0){pace=max(0,pace-dt*5);dirty=true}
        const dy=clamp(climb+Number(input.has('KeyE'))-Number(input.has('KeyQ')),-1,1);
        if(dy)moveVertical(dy,dt,input.has('ShiftLeft')||input.has('ShiftRight'));
        const night=e.u.dusk.value;
        if(Math.abs(night-Number(dim))>.0001){e.u.dusk.value=brief()?Number(dim):clamp(night+dt*(dim?1:-1)*.94);dirty=true}
      }else{
        if(aim.x||aim.z)aimCamera(-aim.x*dt*350,-aim.z*dt*300);
        if(climb)moveVertical(climb,dt,false);
      }
      paint(time);
    }
    requestAnimationFrame(frame);
  }
  function paint(t,force=false){
    if(e?.mobile){
      if(dirty||force)e.lastAction=t;
      const settle=$('quality').value==='auto'&&t-(e.lastAction??t)>480;
      if(settle!==!!e.settled){e.settled=settle;e.resize();dirty=true}
    }
    if(e?.textureChanged){dirty=true;e.textureChanged=false}
    if(e&&(force||dirty||(!brief()&&!e.low&&t-lastRender>150))){
      const c=e.camera;
      c.near=isWalk?.115:clamp(pose.dist*.00125,.176,1.05);
      c.fov=pose.fov;c.updateProjectionMatrix();
      const following=isWalk&&thirdPerson&&!transition&&avatar;
      if(avatar)avatar.visible=false;
      const bob=(!brief()&&isWalk&&lift===0&&!transition)?.025*pace*sin(2*stepPhase):0;
      if(following){
        // Trace the full camera boom, shrinking it before the first obstacle.
        const pitch=clamp(pose.p+.24,-.61,1.08),reach=4.15*cos(pitch);
        let back=0,cx=pose.x,cz=pose.z,cy=pose.y;
        const base=pose.y-.18;
        for(let d=.15;d<=reach;d+=.15){
          const x=pose.x-sin(pose.yaw)*d,z=pose.z+cos(pose.yaw)*d,y=base+d*Math.tan(pitch);
          if(DMU.cameraBlocked(x,z,y))break;
          back=d;cx=x;cz=z;cy=y;
        }
        avatar.visible=back>.77&&lift<1;
        if(avatar.visible){
          avatar.pose(pose.x,eyeLevel(pose.x,pose.z)-1.72,pose.z,stepAmount?moveYaw:pose.yaw,stepPhase,pace);
          c.position.set(cx,cy,cz);
          c.rotation.set(-pitch,-pose.yaw,0,'YXZ');
        }
      }
      if(!following||!avatar.visible){
        c.position.set(pose.x,pose.y+bob,pose.z);
        c.rotation.set(-pose.p,-pose.yaw,0,'YXZ');
      }
      for(let fn of e.dynamic)fn();
      e.render(t,force);
      lastRender=t;
    }
    if(dirty||force){
      $('needle').style.transform='rotate('+(-pose.yaw)+'rad)';

      updateLabels();dirty=false;
    }
  }
  function selectPhoto(k){
    photo=(k+DMU.gallery.length)%DMU.gallery.length;
    const [name,desc,scene]=DMU.gallery[photo];
    $('photoTitle').textContent='海大实景　'+num(photo+1)+' / '+num(DMU.gallery.length);
    $('photoName').textContent=name;$('photoDesc').textContent=desc;
    $('picture').src=asset('dmu'+photo);$('picture').alt=name+'，'+desc;
    $('gotoScene').innerHTML=icon('aerial')+(at.id===scene?'返回模型':'前往'+byId[scene].name);
    [...$('photoStrip').children].forEach((btn,i)=>{
      btn.classList.toggle('live',i===photo);
      if(i===photo&&$('photos').open)btn.scrollIntoView({block:'nearest',inline:'nearest'});
    });
  }
  if(!window.DMU_PUBLIC)DMU.gallery.forEach(([name],i)=>{
    const a=document.createElement('button');a.title=name;a.setAttribute('aria-label',name);
    const im=document.createElement('img');im.src=asset('dmu'+i);im.alt='';a.append(im);a.onclick=()=>selectPhoto(i);$('photoStrip').append(a);
  });
  $('album').onclick=()=>{if(window.DMU_PUBLIC)return;modal($('photos'));selectPhoto(at.photo??0)};
  $('photoPrev').onclick=()=>selectPhoto(photo-1);$('photoNext').onclick=()=>selectPhoto(photo+1);
  $('gotoScene').onclick=()=>{let key=DMU.gallery[photo][2];$('photos').close();if(at.id!==key)jump(key,false)};
  $('photoframe').addEventListener('pointerdown',ev=>lastX=ev.clientX);
  $('photoframe').addEventListener('pointerup',ev=>{if(abs(lastX-ev.clientX)>55)selectPhoto(photo+Math.sign(lastX-ev.clientX))});
  $('help').onclick=()=>{$('origin').open=false;modal($('manual'));$('manual').scrollTop=0};
  $('about').onclick=()=>{$('origin').open=true;modal($('manual'));$('manual').scrollTop=$('manual').scrollHeight};
  for(const el of document.querySelectorAll('dialog')){
    el.querySelector('.close').onclick=()=>el.close();
    el.addEventListener('click',ev=>{const r=el.getBoundingClientRect();if(ev.target===el&&(ev.clientX<r.x||ev.clientX>r.right||ev.clientY<r.y||ev.clientY>r.bottom))el.close()});
    el.onclose=()=>{dirty=true;lastNow=performance.now()};
  }
  $('home').onclick=()=>jump('ring',false);
  $('fly').onclick=()=>mode(false);$('walk').onclick=()=>mode(true);
  $('next').onclick=()=>next(1);$('prev').onclick=()=>next(-1);
  $('plus').onclick=()=>zoom(.80);$('minus').onclick=()=>zoom(1.25);
  $('tour').onclick=togglePause;$('stop').onclick=()=>endTour();
  $('recenter').onclick=()=>jump(at,isWalk,.85);
  $('north').onclick=()=>{
    stopMotion();const a={...pose};
    if(!isWalk){moveToAnchor(focus(),0,max(pose.p,.38),pose.dist)}
    else pose.yaw=0;
    const b={...pose};pose=a;riseTo(b,.62,true);
  };
  $('pin').onclick=()=>{pinsOn=!pinsOn;setState('pin',pinsOn,pinsOn?'隐藏地标':'显示地标');dirty=true;if(isWalk)toast('地标在空中俯瞰时显示')};
  $('sun').onclick=()=>{dim=!dim;setState('sun',dim,dim?'切换到白天':'切换到傍晚');setIcon('sun',dim?'moon':'sun');dirty=true};
  const fullButton=$('fullscreen'),html=document.documentElement;
  if(inWeChat){
    fullButton.title='隐藏界面';fullButton.setAttribute('aria-label','隐藏界面');
    fullButton.querySelector('span').textContent='纯净画面';setIcon('fullscreen','hide');
  }
  const inFullscreen=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
  let orientationRequested=false;
  function syncFullscreen(){
    const active=inFullscreen(),title=active?'退出全屏':'横屏全屏';
    setIcon('fullscreen',active?'shrink':'expand');
    fullButton.title=title+' F';
    fullButton.setAttribute('aria-label',title);
    fullButton.querySelector('span').textContent=title;
    release();
    requestAnimationFrame(fitScene);
    const orientation=globalThis.screen?.orientation;
    if(!active){
      if(orientationRequested){try{orientation?.unlock?.()}catch{}}
      orientationRequested=false;
      return;
    }
    if((navigator.maxTouchPoints||coarse.matches)&&orientation?.lock){
      orientationRequested=true;
      try{Promise.resolve(orientation.lock('landscape')).catch(()=>{orientationRequested=false})}
      catch{orientationRequested=false}
    }
    setTimeout(()=>{
      if(inFullscreen()&&innerHeight>innerWidth)toast('请将设备横放，或在电脑上最大化浏览器',3600);
    },900);
  }
  fullButton.onclick=async()=>{
    if(inWeChat){release();hide(true);return}
    try{
      if(inFullscreen())await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
      else await (html.requestFullscreen||html.webkitRequestFullscreen).call(html);
    }catch{
      toast(innerHeight>innerWidth?'浏览器未允许全屏，请横放设备或在独立窗口打开':'浏览器未允许全屏，可按 F11 或最大化窗口',3600);
    }
  };
  document.addEventListener('fullscreenchange',syncFullscreen);
  document.addEventListener('webkitfullscreenchange',syncFullscreen);
  function hide(v){
    clean=v;body.classList.toggle('clean',v);$('restore').hidden=!v;body.classList.remove('stillMouse');
    $('cross').hidden=!isWalk||clean||isTouch();dirty=true;
    if(v){if(!inWeChat)toast('按 H 或点击右上角恢复界面',1750);poke()}
  }
  $('cinema').onclick=()=>hide(true);$('restore').onclick=()=>hide(false);
  $('quality').onchange=()=>{
    if(!e)return;
    const q=$('quality').value;e.useReflections=q==='high'||(q==='auto'&&!e.low);e.samples=e.total=0;e.quality=q==='fast'?min(defaults,.65):q==='high'?1.46:defaults;if(q==='high')e.enhance();e.resize();dirty=true;
  };
  $('lessMotion').onchange=()=>{if(brief()&&transition){pose=transition.to;transition=null}dirty=true};
  async function ambientToggle(){
    try{
      if(!ambient){
        const ctx=new (window.AudioContext||window.webkitAudioContext)(),master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
        const buf=ctx.createBuffer(1,ctx.sampleRate*8,ctx.sampleRate);const ch=buf.getChannelData(0);
        let last=0;
        for(let i=0;i<ch.length;i++){last=(last+.026*(Math.random()*2-1))*.984;ch[i]=last}
        const noise=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),wave=ctx.createGain();noise.buffer=buf;noise.loop=true;
        filter.type='lowpass';filter.frequency.value=1050;
        noise.connect(filter).connect(wave).connect(master);noise.start();
        const osc=ctx.createOscillator(),depth=ctx.createGain();osc.frequency.value=.145;depth.gain.value=.48;osc.connect(depth).connect(wave.gain);osc.start();
        const birds=()=>{
          if(soundOn&&ctx.state==='running'&&!document.hidden){
            const count=Math.random()>.4?3:2,start=ctx.currentTime;
            for(let i=0;i<count;i++){
              const s=ctx.createOscillator(),g=ctx.createGain(),k=start+i*.14;
              s.type='sine';s.frequency.setValueAtTime(1480+i*140,k);s.frequency.exponentialRampToValueAtTime(2390+i*72,k+.055);s.frequency.exponentialRampToValueAtTime(1840,k+.132);
              g.gain.setValueAtTime(0,k);g.gain.linearRampToValueAtTime(.009,k+.028);g.gain.exponentialRampToValueAtTime(.0001,k+.13);
              s.connect(g).connect(master);s.start(k);s.stop(k+.14);
            }
          }
          setTimeout(birds,5300+Math.random()*9500);
        };
        setTimeout(birds,1400);ambient={ctx,master};
      }
      await ambient.ctx.resume();
      soundOn=!soundOn;ambient.master.gain.setTargetAtTime(soundOn?.54:0,ambient.ctx.currentTime,.24);
      setIcon('sound',soundOn?'sound':'mute');setState('sound',soundOn,soundOn?'关闭环境声':'开启环境声');
      if(!soundOn)setTimeout(()=>{if(!soundOn)ambient.ctx.suspend()},830);
    }catch{toast('此浏览器无法播放环境声')}
  }
  $('sound').onclick=ambientToggle;
  let idleTimer;
  function poke(){
    if(!clean)return;clearTimeout(idleTimer);body.classList.remove('stillMouse');
    idleTimer=setTimeout(()=>body.classList.add('stillMouse'),2500);
  }
  const screen=e?root:$('still'),stick=$('stick');
  const rotatedWechat=()=>inWeChat&&innerHeight>innerWidth;
  const touchPoint=ev=>rotatedWechat()?{x:ev.clientY,y:-ev.clientX}:{x:ev.clientX,y:ev.clientY};
  function projectionPoint(ev){
    const b=scene.getBoundingClientRect();
    if(!rotatedWechat())return {x:(ev.clientX-b.x)/b.width,y:1-(ev.clientY-b.y)/b.height};
    return {x:(ev.clientY-b.y)/b.height,y:(ev.clientX-b.x)/b.width};
  }
  function enableTouch(on){
    touchEnabled=!!on;
    body.classList.toggle('touch',touchEnabled);
    setState('touchMode',touchEnabled,touchEnabled?'收起摇杆':'显示触屏摇杆');
    $('cross').hidden=!isWalk||clean||thirdPerson||touchEnabled;
  }
  $('touchMode').onclick=()=>{release();forcedTouch=true;enableTouch(!touchEnabled);promptGesture()};
  document.addEventListener('pointerdown',ev=>{
    if(e&&!forcedTouch&&!touchEnabled&&ev.pointerType==='touch'&&ev.target.closest('#stage')&&!ev.target.closest('button')){
      enableTouch(true);
    }
  },true);
  coarse.addEventListener?.('change',ev=>{if(!forcedTouch&&ev.matches)enableTouch(true)});
  $('perspective').onclick=changeView;
  function fingers(){
    const [a,b]=touches.values();
    return {y:(a.y+b.y)/2,x:(a.x+b.x)/2,span:max(8,hypot(b.x-a.x,b.y-a.y)),a,b};
  }
  screen.oncontextmenu=ev=>ev.preventDefault();
  screen.onpointerdown=ev=>{
    if(touches.size>=2||activeDialog())return;
    poke();stopMotion();screen.setPointerCapture(ev.pointerId);root.classList.add('pressed');screen.focus({preventScroll:true});
    touches.set(ev.pointerId,touchPoint(ev));
    if(touches.size===1){dragDist=0;pointerBtn=ev.button;hadMulti=false}
    else{
      hadMulti=true;dragDist=99;
      const start=fingers();
      gesture={start,prev:start,kind:null};
    }
  };
  function doGesture(){
    if(!gesture||touches.size!==2)return;
    const now=fingers(),{start,prev}=gesture;
    // Compare with the initial pair rather than the last per-pointer event.
    // Windows frequently delivers subpixel steps, one contact at a time.
    if(!gesture.kind){
      const dy=now.y-start.y,ds=now.span-start.span,dx=now.x-start.x;
      const common=(now.a.y-start.a.y)*(now.b.y-start.b.y)>0;
      if(max(abs(dy),abs(ds),abs(dx))<6)return;
      if(!e)gesture.kind='zoom';
      else if(common&&abs(dy)>.73*abs(ds)&&abs(dy)>=abs(dx)*.7)gesture.kind='lift';
      else if(abs(ds)>8&&abs(ds)>1.25*max(abs(dx),abs(dy)))gesture.kind='zoom';
      else if(!isWalk&&abs(dx)>9&&abs(dx)>abs(dy))gesture.kind='pan';
      else return;
    }
    if(gesture.kind==='lift')moveVertical(1,(prev.y-now.y)*(isWalk?.013:.009),false);
    else if(gesture.kind==='zoom')zoom(prev.span/now.span);
    else aimCamera(now.x-prev.x,now.y-prev.y,true);
    gesture.prev=now;
  }
  screen.onpointermove=ev=>{
    const old=touches.get(ev.pointerId);if(!old)return;
    const pt=touchPoint(ev),x=pt.x,y=pt.y;
    touches.set(ev.pointerId,{x,y});
    dragDist+=hypot(x-old.x,y-old.y);
    if(touches.size===2)doGesture();
    else if(!hadMulti)aimCamera(x-old.x,y-old.y,pointerBtn!==0||ev.shiftKey);
  };
  screen.onpointerup=screen.onpointercancel=screen.onlostpointercapture=ev=>{
    if(!touches.delete(ev.pointerId))return;
    gesture=null;
    if(!touches.size)root.classList.remove('pressed');
  };
  screen.addEventListener('wheel',ev=>{ev.preventDefault();zoom(Math.exp(clamp(ev.deltaY,-220,220)*.00128))},{passive:false});
  root.ondblclick=ev=>{
    if(!e||dragDist>9||isWalk||hadMulti||stickPointer!==null)return;
    const pt=projectionPoint(ev);
    const v=new T.Vector3(pt.x*2-1,pt.y*2-1,.45).unproject(e.camera).sub(e.camera.position).normalize();
    if(v.y>=-.005)return;
    let x=pose.x,z=pose.z,ok=false;
    const maxDist=isWalk?60:2250;
    for(let d=.2;d<maxDist;d+=max(.16,d*.009)){
      x=pose.x+d*v.x;z=pose.z+d*v.z;
      if(abs(x)>956||abs(z)>676)continue;
      if(pose.y+d*v.y<=max(ground(x,z),obstacleHeight(x,z))+.085){ok=true;break}
    }
    if(!ok)return;
    const [u,r]=safePoint(x,z);const p=map.tune(map.pointFor(x,z,'自由漫游'));
    jump({...p,walk:[u,r,u+sin(pose.yaw)*11,r-cos(pose.yaw)*11,.014]},true,.77);promptGesture();
  };
  function resetStick(){
    aim={x:0,z:0};stickPointer=null;sprinting=false;
    stick.classList.remove('run');stick.firstElementChild.style.transform='';
  }
  function resetLift(){
    climbPointer=null;climb=0;
    $('ascend').classList.remove('held');$('descend').classList.remove('held');
  }
  function joystick(ev){
    if(stickPointer!==ev.pointerId)return;
    const r=stick.getBoundingClientRect(),dx=ev.clientX-r.left-r.width*.5,dy=ev.clientY-r.top-r.height*.5;
    const rotated=rotatedWechat(),x=rotated?dy:dx,z=rotated?-dx:dy;
    const radius=r.width*.31,d=hypot(x,z),ratio=clamp(d/radius),speed=clamp((ratio-.1)/.86);
    const s=speed/max(d,.01),k=radius*ratio/max(d,.01);
    aim={x:x*s,z:z*s};
    sprinting=d>r.width*(sprinting?.36:.41);
    stick.classList.toggle('run',sprinting);
    stick.firstElementChild.style.transform='translate('+(k*x)+'px,'+(k*z)+'px)';
  }
  stick.onpointerdown=ev=>{
    ev.preventDefault();
    if(stickPointer!==null)return;
    stopMotion();stickPointer=ev.pointerId;stick.setPointerCapture(ev.pointerId);joystick(ev);
  };
  stick.onpointermove=joystick;
  stick.onlostpointercapture=stick.onpointerup=stick.onpointercancel=ev=>{if(stickPointer===ev.pointerId)resetStick()};
  for(const [btn,v] of [[$('ascend'),1],[$('descend'),-1]]){
    btn.onpointerdown=ev=>{
      ev.preventDefault();
      if(climbPointer!==null)return;
      stopMotion();climbPointer=ev.pointerId;climb=v;
      btn.setPointerCapture(ev.pointerId);btn.classList.add('held');
      moveVertical(v,.065,false);
    };
    btn.onpointercancel=btn.onpointerup=btn.onlostpointercapture=ev=>{if(ev.pointerId===climbPointer)resetLift()};
      btn.onclick=ev=>{if(ev.detail===0){stopMotion();moveVertical(v,.25,false)}};
    btn.oncontextmenu=ev=>ev.preventDefault();
  }
  document.addEventListener('keydown',ev=>{
    const key=ev.code,dialog=activeDialog();
    if(dialog){
      if(dialog.id==='photos'&&['ArrowLeft','ArrowRight'].includes(key)){ev.preventDefault();selectPhoto(photo+(key==='ArrowLeft'?-1:1))}
      if(dialog.id==='atlas'&&key==='KeyM'&&ev.target.tagName!=='INPUT')dialog.close();
      return;
    }
    if(ev.ctrlKey||ev.metaKey||ev.altKey)return;
    if(['ArrowLeft','ArrowRight'].includes(key)&&!e){ev.preventDefault();if(!ev.repeat)next(key==='ArrowLeft'?-1:1);return}
    if(!e&&panorama&&['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown'].includes(key)){
      ev.preventDefault();aimCamera(key==='KeyD'?-28:key==='KeyA'?28:0,['ArrowUp','KeyW'].includes(key)?24:['ArrowDown','KeyS'].includes(key)?-24:0);return;
    }
    if(['KeyW','KeyA','KeyS','KeyD','KeyQ','KeyE','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight'].includes(key)){
      ev.preventDefault();if(!key.startsWith('Shift'))stopMotion();input.add(key);return;
    }
    if(ev.repeat)return;
    if(key==='Space'&&ev.target.closest('button')&&ev.target.matches(':focus-visible')&&!trail)return;
    const fn=({KeyF:()=>$('fullscreen').click(),KeyM:map.show,KeyH:()=>hide(!clean),KeyR:()=>$('recenter').click(),KeyP:()=>$('album').click(),KeyV:changeView,Slash:()=>$('help').click(),Equal:()=>zoom(.84),Minus:()=>zoom(1.19),Escape:()=>{if(clean)hide(false);else if(trail)endTour();else if(isWalk)mode(false)}})[key];
    if(fn){ev.preventDefault();fn()}
  });
  window.addEventListener('keyup',ev=>input.delete(ev.code));
  window.addEventListener('blur',release);
  window.addEventListener('pointermove',poke,{passive:true});
  document.addEventListener('visibilitychange',()=>{
    release();lastNow=performance.now();dirty=true;
    if(ambient&&soundOn){if(document.hidden)ambient.ctx.suspend();else ambient.ctx.resume()}
  });
  let lastSize=scene.clientWidth+'x'+scene.clientHeight+'@'+devicePixelRatio;
  function fitScene(){
    const size=scene.clientWidth+'x'+scene.clientHeight+'@'+devicePixelRatio;
    if(size===lastSize||!scene.clientWidth||!scene.clientHeight)return;
    lastSize=size;
    e?.resize();
    if(!manualAt&&!trail&&!transition&&!isWalk&&!panorama)pose=destination(at);
    if(panorama)cubeLook();
    dirty=true;
  }
  window.addEventListener('resize',()=>{release();fitScene()});
  if(globalThis.ResizeObserver)new ResizeObserver(fitScene).observe(scene);
  $('stops').addEventListener('wheel',ev=>{
    if(Math.abs(ev.deltaY)>Math.abs(ev.deltaX)){ev.preventDefault();$('stops').scrollLeft+=ev.deltaY}
  },{passive:false});
  if(!e){
    body.classList.add('compat');
    for(let n of ['sun','north','pin'])$(n).hidden=true;
    $('walk').querySelector('span').textContent='360° 环视';setIcon('walk','show');
    $('quality').disabled=true;
    $('compatMode').textContent='重新尝试三维漫游';
    const cards=document.querySelectorAll('.guidegrid article');
    cards[0].querySelector('p').textContent='兼容模式使用预先渲染的校园俯瞰图。在校园地图中选择地点，用滚轮或双指缩放。';
    cards[1].querySelector('h3').textContent='360° 环视';
    cards[1].querySelector('p').textContent='拖动环顾四周，可在地图里切换固定机位。自由步行需要支持 WebGL 2 的浏览器与图形设备。';
    for(const [id,label] of [['ascend','抬头'],['descend','低头']]){
      $(id).querySelector('span').textContent=label;
      $(id).setAttribute('aria-label',label);$(id).title=label;
    }
    toast('全景模式 · 当前仅支持环视和缩放',2600);
  }else{
    root.addEventListener('webglcontextlost',ev=>{ev.preventDefault();toast('图形设备已暂停，正在等待恢复…',10000)});
    root.addEventListener('webglcontextrestored',()=>{e.shadow();dirty=true;toast('三维画面已恢复')});
  }
  enableTouch(touchEnabled);
  function openLocation(){
    const key=location.hash.slice(1);
    const dest=(Object.prototype.hasOwnProperty.call(byId,key)&&byId[key])||map.buildings.find(b=>b.id===key)||byId.ring;
    const params=new URLSearchParams(location.search);
    const walking=params.has('walk')||(inWeChat&&!params.has('fly')&&!key);
    if(!e)panorama=walking;
    jump(dest,walking,0);
    paint(performance.now(),true);
  }
  openLocation();
  window.addEventListener('hashchange',openLocation);
  promptGesture();requestAnimationFrame(frame);
  DMU.runtime={get pose(){return pose},get selected(){return chosen},get walking(){return isWalk},get lift(){return lift},get touch(){return touchEnabled},get transitioning(){return !!transition},get thirdPerson(){return thirdPerson},get tour(){return trail},map,jump,zoom,paint};
};

;
'use strict';
(async function(){
  const {$}=UI;
  const wait=()=>new Promise(r=>requestAnimationFrame(r));
  const inWeChat=/MicroMessenger/i.test(navigator.userAgent);
  document.body.classList.toggle('wechat',inWeChat);
  const tell=(k,t)=>{$('loadLine').style.width=k+'%';$('loadtxt').textContent=t};
  let game=null,done=false,timer;
  function exit(){
    if(done)return;
    clearTimeout(timer);done=true;document.body.classList.remove('boot');
    setTimeout(()=>$('boot').hidden=true,640);
  }
  function fallback(err){
    if(done)return;
    if(err)console.warn('Switching to offline panorama.',String(err));
    $('world').hidden=true;$('still').hidden=false;
    if(typeof DMU==='undefined'||!DMU.start){retryCampus();return}
    if(!DMU.runtime)DMU.start(null);
    exit();
  }
  timer=setTimeout(()=>fallback('Timeout'),location.protocol==='file:'?24000:60000);
  try{
    const query=new URL(location.href).searchParams;
    if(query.has('lite'))return fallback();
    tell(14,'正在读取校园数据…');
    const gpu=window.THREE&&DMU.Engine.probe();
    if(!gpu){fallback('WebGL2 unavailable');return}
    const e=game=new DMU.Engine($('world'),gpu);
    tell(36,'正在载入建筑材质…');await e.init();if(done)return;
    tell(61,'正在搭建东西山…');await wait();
    if(done)return;
    DMU.terrain(e);DMU.architecture(e);
    tell(72,'正在铺设道路和绿化…');await wait();if(done)return;
    DMU.forest(e);DMU.city(e);DMU.details(e);
    tell(85,'正在计算光影…');await wait();await wait();
    if(done)return;
    e.shadow();DMU.start(e);
    tell(100,'欢迎来到海大');await wait();await wait();
    window.campusEngine=e;
    exit();
    if(window.DMU_SMALL&&!navigator.connection?.saveData)setTimeout(()=>e.enhance(),e.mobile?1350:850);
  }catch(err){console.error(err);fallback(err)}finally{clearTimeout(timer)}
})();
