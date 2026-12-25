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
      if(byId[s.id]){const im=document.createElement('img');im.src='assets/thumb-'+s.id+'.webp';im.alt='';btn.append(im)}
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
