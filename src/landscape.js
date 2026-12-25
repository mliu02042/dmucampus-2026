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
