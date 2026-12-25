'use strict';
DMU.architecture=function(e){
  const {T,D,Batch,max,min,abs,clamp,round,ground,cos,sin,turn,PI,TAU,rand,pick,shade,rect,arc,oval,XZ,along,len,atan2,bearing,winding,inside,omitted,library,passage}=DMU;
  const cream='#f7f1df',stone='#d8c5a7',red='#b65739',darkRed='#873a28',ice='#e2ebea',zinc='#b5bdc2',steel='#636e77',glass='#336075',white='#fbfaf3',roof='#b2afa7',grey='#81898b',bronze='#956639';
  const frame=(x,z,rot=0)=>(u,v)=>turn(rot,u,v,x,z);
  const raise=(p,y)=>[p[0],y,p[1]];
  function plaque(x,z,y,w,h,a,text,opt={}){
    const c=document.createElement('canvas'),m=c.getContext('2d');
    c.width=e.mobile?512:1024;c.height=Math.max(64,Math.round(c.width*h/w));
    const W=c.width,H=c.height;
    if(opt.bg){m.fillStyle=opt.bg;m.fillRect(0,0,W,H)}
    m.textAlign='center';m.textBaseline='middle';m.fillStyle=opt.color||'#fffef6';
    m.font=(opt.weight||600)+' '+Math.round(H*(opt.sub?.51:.72))+'px '+(opt.font||'Microsoft YaHei, sans-serif');
    if(opt.shadow){m.shadowColor='#312a23';m.shadowBlur=3.2;m.shadowOffsetY=4;m.shadowOffsetX=2}
    m.fillText(text,W*.5,H*(opt.sub?.36:.54),W*.954);
    if(opt.sub){
      m.font='600 '+Math.round(H*.205)+'px Arial, sans-serif';m.fillText(opt.sub,W/2,H*.82,W*.86)
    }
    const tex=new T.CanvasTexture(c);
    tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
    const mat=new T.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.15,side:T.FrontSide,depthWrite:true,toneMapped:false});
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),mat);
    mesh.position.set(x,y,z);mesh.rotation.y=-a;mesh.renderOrder=5;
    mesh.userData.sign=true;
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
          const count=sign<0?1:1;
          const panel=j===0||j===1||j===5||j===22||j===33||j===41;
          const blind=sign>0&&(j<3||j===13||j===25);
          const col=panel?cream:shade(red,.95+.07*rand());
          b.wall(a,aa,raised?soffit:base,y+22.6,col,blind?12:panel?10:8,count,raised?4:5,0,.82);
          b.wall(a,aa,y+22.6,y+26.85,white,panel?13:1,1,1,0,.94);
          const t=s0+(s1-s0)*j/n;
          if(j%5===0){
            const c=polar(sign>0?76.55:56.64,t);
            const bottom=raised?soffit:base;
            detail.box(...c,bottom,.39,base+25.9-bottom,.38,white,t);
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
          DMU.barrier(oval(...p,3.32),y+27.8);
          b.cyl(...p,y,3.18,27.3,cream,22);
          for(let j=0;j<6;j++){
            b.cyl(...p,y+1.18+j*4.34,3.24,2.13,'#a3bfd0',20,3.24,glass,3);
            b.cyl(...p,y+3.3+j*4.34,3.31,.21,steel,22);
          }
          for(let j=-1;j<2;j++)b.box(...polar(58.2+6.7*(j+1),t),y,1.5,26.8,.65,cream,t);
          b.cyl(...p,y+27.08,3.32,.6,white,22,3.32,zinc);
          const end=polar(70,s0-side*.012);
          plaque(...end,y+18.94,5.3,1.15,side===1?s0+PI:s0,side===1?'学 汇 楼':'科 学 会 馆',{shadow:true});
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
      const tm=(s0+s1)/2;
      plaque(...polar(76.84,tm),y+5.2,7.4,.86,tm-PI/2,side===1?'学  汇  楼':'科  学  会  馆',{bg:'#174b70'});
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
      b.box(-195,57+sign*25,y,19.2,27,13.2,red,0,0,roof,3.1,6);
    }
    for(let j=-3;j<=3;j++)b.box(-184.2,57+j*3.08,y+.25,.37,27.58,.22,ice);
    for(let j=1;j<=7;j++)b.box(-184.12,57,y+.1+j*3.82,.24,.19,21.25,zinc);
    b.box(-184.4,57,y+27.24,3.9,1.04,23.6,cream);
    b.box(-184.8,57,y+29,1.6,4.3,22.18,'#125786');
    plaque(-183.92,57,y+31.18,21.78,3.97,-PI/2,'大连海事大学图书馆',{sub:'DALIAN MARITIME UNIVERSITY LIBRARY',bg:'#0d5386'});
    for(let t=-3;t<=3;t++)b.box(-182.15,57+t*4.7,y,.63,3.9,.66,white);
    b.box(-183,57,y+3.94,7,.48,33,white);
    for(let k=0;k<6;k++)b.box(-179.45+k*.39,57,y-.04,.43,.99-.16*k,19.8,stone);
    // Eight fluted columns enclosing the open end of the square.
    const start=-.325,end=.325,rad=64;
    for(let j=0;j<8;j++){
      const a=start+(end-start)*j/7,p=polar(rad,a);
      for(const [base,r,h,col] of [[0,1.02,.28,zinc],[.28,.88,.28,white],[.56,.74,.27,cream],[.82,.598,8.7,white],[9.49,.76,.28,cream],[9.74,.94,.36,white]]){
        b.cyl(...p,y+base,r,h,col,16);
      }
      for(let q=0;q<10;q++){
        const x1=p[0]+.58*cos(q*TAU/10),z1=p[1]+.58*sin(q*TAU/10);
        detail.cyl(x1,z1,y+.9,.034,8.6,cream,4);
      }
      DMU.barrier(oval(...p,.89,.89,10),y+10.3);
    }
    createBand(62.96,65.04,-.357,.357,y+10.09,.25,white,34);
    createBand(63.08,65.07,-.356,.356,y+10.34,1.58,'#156299',34);
    createBand(62.74,65.32,-.364,.364,y+11.92,.65,white,34);
    passage(curve(62.74,-.364,.364,34).concat(curve(65.32,.364,-.364,34)),y+10.09,y+12.57);
    const motto=['学汇百川','德济四海'];
    for(const side of [-1,1]){
      for(let k=0;k<4;k++){
        const a=side*.17+(.5-k/3)*.111;
        const p=polar(65.16,a);
        plaque(...p,y+11.13,1.6,1.31,-PI/2+a,motto[side===1?0:1][k],{weight:500});
      }
    }
    const t=8.2;
    for(let k=0;k<3;k++)b.cyl(x,z,t+k*.24,3.3-k*.49,.24,stone,12);
    b.box(x,z,t+.7,2.65,1.66,2.65,'#77543e');
    // Stone sculpture and plinth in the courtyard.
    b.cyl(x,z,t+2.36,1.08,2.87,'#bdaf91',12,.65);
    b.cyl(x,z,t+5.03,.7,1.07,'#c6b597',12,.8);
    b.cyl(x,z,t+5.93,.45,.76,stone,12,.36);
    for(const side of [-1,1])b.pole([x,t+5.66,z+side*.56],[x+.74,t+4.85,z+side*.43],.36,stone,7,.28);
    DMU.barrier(oval(x,z,2.6),t+6.9);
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
    const trim=(u,z,y,w,h,depth,col='#aeb6b7')=>
      local(u,z,y,w,h,depth,col,13,col,3,1);

    // Reference: the admissions site shows a thin stone grid, a round glazed
    // opening set into the upper storeys and a setback at the lower corner.
    const light='#d7d3c8',mid='#c2c0b9',shadow='#8a8984',glaze='#36576a';
    const cx=12.6,cy=16.7,R=6.95;
    local(0,0,-1.7,114,2.5,102,shadow,13,mid);
    local(0,0,.78,114,24.8,101.8,'#536170',3,mid,2.55,5);
    local(0,0,25.38,118.8,.91,105.8,light,16,'#dbd7cd');
    local(0,0,26.24,119.25,.19,106.4,mid,16,light);
    local(0,-51.16,.6,114,24.8,.46,'#2d4b60',3,glaze,2.28,5);
    const fin=(u,v,y,w,h,depth,col=mid)=>local(u,v,y,w,h,depth,col,16,light);
    for(let i=-24;i<=24;i++){
      const u=i*2.32;
      const h=Math.sqrt(max(0,(R+.13)**2-(u-cx)**2));
      const w=i%6===0?.59:.42;
      const bottom=abs(u)<15.7?5.6:.62;
      const stop=h?cy-h:25.52;
      fin(u,-52.05,bottom,w,stop-bottom,1.5,i%6===0?light:mid);
      if(h)fin(u,-52.05,cy+h,w,25.52-cy-h,1.5,mid);
      fin(u+1.16,-51.46,.63,.085,24.81,.22,'#7e8d91');
    }
    for(const level of [5.35,10.24,15.38,20.46]){
      const dx=Math.sqrt(max(0,(R+.04)**2-(level-cy)**2));
      const runs=dx?[[-58,cx-dx],[cx+dx,58]]:[[-58,58]];
      for(const [l,r] of runs){
        fin((l+r)*.5,-52,level,r-l,.37,1.52,light);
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
      b.quad(disk(t,R+.38,-52.52),disk(k,R+.38,-52.52),disk(k,R+.38,-53.6),disk(t,R+.38,-53.6),normal,mid,16);
    }
    for(let i=-4;i<=4;i++){
      const n=i*1.47,span=2*Math.sqrt(R*R-n*n);
      fin(cx+n,-52.99,cy-span/2,.1,span,.18,'#1d384c');
      if(i%2===0)fin(cx,-53.02,cy+n,span,.088,.14,'#283e49');
    }
    for(const side of [-1,1]){
      fin(side*57.15,-51.96,.46,2.35,25.1,2.35,light);
      fin(side*57.15,51.2,.46,2.35,25.1,3.3,light);
      for(let k=-19;k<=19;k++){
        const v=k*2.58;
        fin(side*57.51,v,.51,1.08,9.86,.39,mid);
        fin(side*58.5,v,10.44,2.78,15.11,.52,light);
      }
      for(const y of [5.3,10.17,15.38,20.46]){
        fin(side*(y<10?57.7:58.4),0,y,y<10?1.55:3.2,y===10.17?.67:.39,103.2,light);
      }
      for(let n=-2;n<=2;n++)fin(side*57.2,12+n*2.55,.6,.8,24.96,2.47,mid);
      for(let k=-11;k<=11;k++)fin(k*4.9,51.8,.6,.55,24.95,2,mid);
    }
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
    plaque(...L(0,-53.02),base+6.79,22.3,2.15,a+PI,'大连海事大学图书馆',{sub:'DALIAN MARITIME UNIVERSITY LIBRARY',bg:'#253746',color:'#f4e7cf'});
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
    DMU.barrier(rect(...c,80,28,a),base+26.95);
    DMU.barrier(oval(...c,11.5),base+27.7);
    for(let k=-3;k<=3;k++)DMU.barrier(rect(...L(k*14,45.3),8.34,4.7,a),base+28);
    local(0,0,26.43,80,.52,28,'#87918f',13,'#c4c8c4');
    for(let i=0;i<13;i++)fin((i-6)*6.38,0,26.95,.23,.18,28,light);
    b.cyl(...c,base+26.53,11.45,.9,light,56,11.49,glaze);
    b.cyl(...c,base+27.4,11.2,.2,'#648d9e',56,11.1,'#74a1b4');
    for(let i=0;i<20;i++)d.strip(c,L(11*cos(i*PI/10),11*sin(i*PI/10)),base+27.61,.085,.085,mid);
    for(let k=-3;k<=3;k++)local(k*14,45.3,26.45,8.34,1.55,4.7,'#8b9593',13,'#ccd2cd');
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
    b.polygon(oval(x-9,z+41,38,27,40),y-1.45,y+8.45,white,9,cream,4.2,2);
    roundRoof(b,x-9,z+41,y+8.4,39,28,1.32,white,45,.84);
    b.box(163,22,y+.46,28,5.65,5.8,white,0,3);
    b.box(163,24,y+6,32,.7,9.22,cream);
    plaque(163,25.07,y+7.53,26.6,2,0,'大连海事大学体育馆',{color:'#1d4771'});
    e.add(b);
  }
  function generic(){
    const all=new Map();
    for(const item of D.buildings){
      const {id,name,p,h,lv,t,y,top,xy:[cx,cz]}=item;
      if(omitted.includes(id)||t==='garden')continue;
      const size=e.mobile?165:370;
      const code=[Math.floor(cx/size),Math.floor(cz/size)].join(',');
      if(!all.has(code))all.set(code,[new Batch(),new Batch()]);
      const [b,detail]=all.get(code);
      // Dormitories use a shared campus language visible in the reference
      // photographs: warm brick/concrete walls, pale window frames, dark glass,
      // and a strong floor rhythm. Keep the colour deterministic so the same
      // building looks identical on every launch.
      const dormPalette=['#c58a60','#d29b70','#b97950','#d8ad82','#c88f67'];
      const dormSeed=Math.abs(Math.floor(cx*17+cz*11))%dormPalette.length;
      const style=({academic:[pick(['#c89769','#d8ae84','#c07c57','#c5a07c','#dfa571','#b06843']),pick([0,5,8,10])],dorm:[dormPalette[dormSeed],6],sport:[white,9],modern:[pick(['#eee6da','#c9c8c5','#f8f3e9']),pick([4,7,11])],small:[stone,13]})[t];
      let [co,win]=style;
      if(id===219032909){co='#d1bda8';win=4}
      if(id===219032081||id===1452502559){co='#f4ecd9';win=9}
      if(id===1484182332||id===1427905734){co='#b8573d';win=8}
      if(name.startsWith('文华')||name.startsWith('海华')){co='#ddab7c';win=0}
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
        const rating=L*(.86+n[1]*.32);
        if(rating>score){score=rating;main={a,q,n,cc,dir,L}}
        const row=max(1,round(L/(t==='dorm'?3.48:3.78)));
        let m=win;
        if(L<1.9||t==='dorm'&&L<17&&abs(n[0])>.6&&rand()<.62)m=13;
        const tint=m===13&&t!=='modern'?shade(co,.9):co;
        b.wall(a,q,plinth,top,tint,m,row,lv,0,.72);
        if(t==='dorm'&&L>5){
          const floors=Math.max(3,Math.round(lv));
          const rows=Math.max(1,Math.floor(L/3.05));
          const outward=[n[0]*.075,n[1]*.075];
          // Individual windows break up the procedural wall and reproduce the
          // repeated white-framed bays seen on the public dormitory photos.
          for(let fy=0;fy<floors;fy++){
            const cy=plinth+(top-plinth)*(fy+.54)/floors;
            for(let wi=0;wi<rows;wi++){
              const u=(wi+.5)/rows-.5;
              const pos=turn(dir,u*L,.075,...cc);
              const ww=Math.min(1.34,L/rows*.64), wh=Math.min(1.52,(top-plinth)/floors*.48);
              if(e.mobile){
                // Only the outward pane is visible at handset resolutions.
                const left=turn(dir,ww*.5,.038,...pos),right=turn(dir,-ww*.5,.038,...pos);
                detail.wall(left,right,cy-wh*.5,cy+wh*.5,'#476875',3);
              }else b.box(pos[0],pos[1],cy-wh*.5,ww,wh,.075,'#476875',dir,3,'#dae2dd',2.2,1);
              if(!e.mobile&&fy%2===0)detail.box(pos[0],pos[1],cy+wh*.48,ww+.08,.055,.12,'#f3eee3',dir);
            }
            if(fy>0){
              const band=plinth+(top-plinth)*fy/floors;
              detail.box(cc[0]+outward[0],cc[1]+outward[1],band,L+.12,.11,.16,'#e7d7c3',dir);
            }
          }
        }
        if(L>8&&t!=='small'){
          const end=turn(dir,0,.048,...cc);
          b.box(...end,top-.9,L,.29,.45,cream,dir);
          if(t==='academic'||t==='dorm'){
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
      if(id===1450427822){
        // 英华五：官方新闻 identifies this as the largest dormitory used for
        // the 2025 fire drill. Give it a recognisable central entrance bay.
        const [ex,ez]=[cx,cz];
        b.box(ex,ez,y+.42,14,2.6,2.2,'#ead8be',main?.dir||0,13,'#557483');
        b.box(ex,ez,y+.42,3.2,2.9,1.4,'#ead8be',main?.dir||0,13,'#557483');
      }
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
        b.box(...door(0,.18),y+.42,w,3.36,.51,zinc,a,3,cream,2.3);
        b.box(...door(0,1.71),y+3.69,w+1.6,.43,3.83,cream,a,16,grey);
        for(let s of [-1,1])b.box(...door(s*(w*.5+.24),2.8),y-.25,.41,4.1,.48,cream,a);
        for(let j=0;j<5;j++)detail.box(...door(0,.5+j*.4),y-.41,w+.45,.96-j*.16,.43,stone,a);
        if(name&&t!=='dorm'&&t!=='small'&&name.length<=9){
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
      if(id===219032081){
        b.cyl(407.5,-42,y,11.5,21.55,cream,36,11.25,stone,13);
        for(let k=0;k<5;k++)b.cyl(407.5,-42,y+1+k*4.08,11.6,2.37,ice,26,11.61,steel,3);
        b.box(390,-40,y,35,13.1,20,ice,0,3,stone,3,3);
        b.box(390,-40,y+13.05,35.6,1.24,21,cream);
        for(let j=0;j<=7;j++)b.box(376+j*3.5,-29.56,y+.45,.27,12.9,.72,zinc);
        plaque(391,-29.07,y+13.78,9.8,1.2,0,'远 航 楼',{color:'#aa5825'});
      }
    }
    for(const [b,d]of all.values()){e.add(b);e.add(d,'solid',true,270)}
  }
  ring();modernLibrary();gym();generic();
};
