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
