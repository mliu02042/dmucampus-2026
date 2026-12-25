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
