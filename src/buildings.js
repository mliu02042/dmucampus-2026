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
