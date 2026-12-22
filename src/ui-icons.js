'use strict';
const UI=(()=>{
 const dict={
  touch:'<path d="M9 12V5a1.7 1.7 0 0 1 3.4 0v6-2a1.65 1.65 0 0 1 3.3 0v2.5-1.4a1.55 1.55 0 0 1 3.1 0V13v-1a1.55 1.55 0 0 1 3.1 0v3c0 4-2.1 7-6.5 7h-2.6c-2.8 0-4.3-2-5.9-3.8l-3.3-4c-1.7-2.3.7-4 2.7-2.5L9 14zM5.1 7a5.8 5.8 0 0 1 11-3"/>',
  up:'<path d="M5 11l7-7 7 7M12 4v16"/>',
  down:'<path d="M5 13l7 7 7-7M12 20V4"/>',
  person:'<circle cx="12" cy="8" r="3.2"/><path d="M5.7 19a6.3 5.6 0 0 1 12.6 0M5 2H2v4m17-4h3v4M2 18v4h3m14 0h3v-4"/>',
  aerial:'<path d="M3 8l9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  walk:'<circle cx="14" cy="4" r="1.8"/><path d="m5 12 2-4 5-1 3 4 4 1m-7-5-2 7 4 3v5m-4-8-2 5-4 2"/>',
  map:'<path d="m2.6 5.6 6.1-2.4 6.6 2.4 6.1-2.4v15.2l-6.1 2.4-6.6-2.4-6.1 2.4zM8.7 3.2v15.2m6.6-12.8v15.2"/>',
  mute:'<path d="M3 9h4l5-4.5v15L7 15H3zM16.5 9.5l5 5m0-5-5 5"/>',
  sound:'<path d="M2 9h4l5-4.5v15L6 15H2zM15 8.5a5 5 0 0 1 0 7m3.5-10a9 9 0 0 1 0 13"/>',
  sun:'<circle cx="12" cy="12" r="4.4"/><path d="M2 12h2m16 0h2M12 2v2m0 16v2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  moon:'<path d="M21 13a9.2 9.2 0 1 1-10-10 8.1 8.1 0 0 0 10 10z"/>',
  expand:'<path d="M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5"/>',
  shrink:'<path d="M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6"/>',
  help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3.1 3.1 0 0 1 6.1 0c0 2.7-3.1 2.4-3.1 4.9M12 17h.01" stroke-width="2.15"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  pin:'<path d="M19.5 10C19.5 15.5 12 22 12 22S4.5 15.5 4.5 10a7.5 7.5 0 1 1 15 0z"/><circle cx="12" cy="10" r="2.4"/>',
  target:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>',
  play:'<path fill="currentColor" d="M6.5 4.4v15.2a1 1 0 0 0 1.5.82l12-7.6a1 1 0 0 0 0-1.64L8 3.58a1 1 0 0 0-1.5.82z" stroke-width=".7"/>',
  pause:'<path d="M8 5v14m8-14v14" stroke-width="4.8"/>',
  stop:'<rect x="5.5" y="5.5" width="13" height="13" fill="currentColor" rx="1.2"/>',
  image:'<rect x="2" y="6" width="20" height="15" rx="3"/><path d="m7 6 2-3h6l2 3"/><circle cx="12" cy="13" r="4.1"/>',
  mapOpen:'<path d="M9 5H5v4m10-4h4v4m0 6v4h-4M5 15v4h4M8 16 16 8m-5 0h5v5"/>',
  left:'<path d="m14.5 5-7 7 7 7"/>',
  right:'<path d="m9.5 5 7 7-7 7"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
  hide:'<path d="M3 3l18 18M10 5.4a8 8 0 0 1 2-.3c6.1 0 10 7 10 7a21 21 0 0 1-3 3.9M6.1 7.1A22 22 0 0 0 2 12s3.9 7 10 7c1.8 0 3.4-.4 4.7-1.2M9 10a3.6 3.6 0 0 0 5 5"/>',
  show:'<path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3.2"/>',
  fit:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/><circle cx="12" cy="12" r="2.1"/>',
  north:'<path d="m12 2 7 19-7-4-7 4z" fill="currentColor"/>',
  tower:'<path d="M3 21h18M5 21V3h10v18m0-11h5v11M8 7h.1m3.9 0h.1M8 11h.1m3.9 0h.1M8 15h.1m3.9 0h.1"/>',
  mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>'
 };
 const icon=name=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+dict[name]+'</svg>';
 document.querySelectorAll('[data-ico]').forEach(n=>n.innerHTML=icon(n.dataset.ico));
 const $=id=>document.getElementById(id);
 const setIcon=(id,ico)=>$(id).querySelector('i').innerHTML=icon(ico);
 return {icon,$,setIcon};
})();
