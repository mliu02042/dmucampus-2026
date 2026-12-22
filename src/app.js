'use strict';
(async function(){
  const {$}=UI;
  const wait=()=>new Promise(r=>requestAnimationFrame(r));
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
    if(new URL(location.href).searchParams.has('lite'))return fallback();
    tell(14,'正在读取校园数据…');
    const gpu=window.THREE&&DMU.Engine.probe();
    if(!gpu){fallback('WebGL2 unavailable');return}
    const e=game=new DMU.Engine($('world'),gpu);
    tell(36,'正在载入建筑材质…');await e.init();if(done)return;
    tell(61,'正在搭建东西山…');await wait();
    if(done)return;
    DMU.terrain(e);DMU.architecture(e);DMU.forest(e);DMU.city(e);DMU.details(e);
    tell(85,'正在计算光影…');await wait();await wait();
    if(done)return;
    e.shadow();DMU.start(e);
    tell(100,'欢迎来到海大');await wait();await wait();
    window.campusEngine=e;
    exit();
  }catch(err){console.error(err);fallback(err)}finally{clearTimeout(timer)}
})();
