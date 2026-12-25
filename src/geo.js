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
