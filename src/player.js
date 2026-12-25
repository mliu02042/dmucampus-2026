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
  const asset=name=>'assets/'+name+'.webp';
  const smooth=t=>t*t*(3-2*t);
  const headings=['fly','walk'];
  const defaults=e?.quality||1;
  let panorama=false,cubeId='',cubeYaw=0,cubePitch=0,cubeScale=1;
  $('compatMode').onclick=()=>{
    const link=new URL(location.href);link.hash=byId[chosen]?chosen:'ring';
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
    cards[1].querySelector('p').textContent='拖动环顾四周，可切换十个固定机位。自由步行需要支持 WebGL 2 的浏览器与图形设备。';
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
  const key=location.hash.slice(1);
  const first=byId[key]||map.buildings.find(b=>b.id===key)||byId.ring;
  const params=new URLSearchParams(location.search);
  jump(first,params.has('walk')||(inWeChat&&!params.has('fly')&&!key),0);promptGesture();paint(performance.now(),true);requestAnimationFrame(frame);
  DMU.runtime={get pose(){return pose},get selected(){return chosen},get walking(){return isWalk},get lift(){return lift},get touch(){return touchEnabled},get transitioning(){return !!transition},get thirdPerson(){return thirdPerson},get tour(){return trail},map,jump,zoom,paint};
};



