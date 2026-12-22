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
