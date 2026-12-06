/* ICEE: wspólny renderer celownika (podgląd, edytor, nakładka) */
window.Scene=(function(){
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));

/* Podstawowy celownik (parametry z zakładki Celownik) */
function cross(p){const t=p.th,g=p.gap,l=p.len,o=p.ol,c=p.color;let s='';
 const R=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="#000" stroke-width="${o}" paint-order="stroke"/>`;
 if(p.style==='Okrąg'){const r=g+l;s+=`<circle r="${r}" fill="none" stroke="#000" stroke-width="${t+o*2}"/><circle r="${r}" fill="none" stroke="${c}" stroke-width="${t}"/>`}
 else{s+=R(g,-t/2,l,t)+R(-g-l,-t/2,l,t)+R(-t/2,g,t,l);if(p.style==='Krzyż')s+=R(-t/2,-g-l,t,l)}
 if(p.dot>0)s+=`<circle r="${p.dot}" fill="${c}" stroke="#000" stroke-width="${o}" paint-order="stroke"/>`;
 return s}

const xf=l=>`translate(${l.x} ${l.y}) rotate(${l.rot||0}) scale(${l.s})`;
const fill=l=>l.filled?l.color:'none';

function body(l){switch(l.type){
 case 'pixel':{const cs=l.cs||2,o=l.ctr?.5:0;let r='';for(const k in l.px){const q=k.split(',');r+=`<rect x="${(q[0]-o)*cs}" y="${(q[1]-o)*cs}" width="${cs}" height="${cs}" fill="${l.px[k]}"/>`}return `<g shape-rendering="crispEdges">${r}</g>`}
 case 'image':{const h=l.w*l.ih/l.iw;return `<image href="${l.src}" x="${-l.w/2}" y="${-h/2}" width="${l.w}" height="${h}" preserveAspectRatio="none"/>`}
 case 'rect':return `<rect x="${-l.w/2}" y="${-l.h/2}" width="${l.w}" height="${l.h}" fill="${fill(l)}" stroke="${l.color}" stroke-width="${l.filled?0:l.sw}"/>`;
 case 'circle':return `<circle r="${l.r}" fill="${fill(l)}" stroke="${l.color}" stroke-width="${l.filled?0:l.sw}"/>`;
 case 'text':return `<text text-anchor="middle" dominant-baseline="central" font-family="Outfit,Inter,Arial,sans-serif" font-weight="600" font-size="${l.fs}" fill="${l.color}">${esc(l.text)}</text>`}
 return ''}

/* granice warstwy w jej własnym układzie współrzędnych: [x0,y0,x1,y1] */
function bbox(l){switch(l.type){
 case 'pixel':{const cs=l.cs||2,o=l.ctr?.5:0;let a=1e9,b=1e9,c=-1e9,d=-1e9,n=0;for(const k in l.px){const q=k.split(',');a=Math.min(a,q[0]);b=Math.min(b,q[1]);c=Math.max(c,+q[0]+1);d=Math.max(d,+q[1]+1);n++}return n?[(a-o)*cs,(b-o)*cs,(c-o)*cs,(d-o)*cs]:null}
 case 'image':{const h=l.w*l.ih/l.iw;return [-l.w/2,-h/2,l.w/2,h/2]}
 case 'rect':return [-l.w/2,-l.h/2,l.w/2,l.h/2];
 case 'circle':return [-l.r,-l.r,l.r,l.r];
 case 'text':{const w=Math.max(1,l.text.length)*l.fs*.62;return [-w/2,-l.fs*.6,w/2,l.fs*.6]}}
 return null}

let UID=0;
function layersSvg(c,adv){let s='';
 if(!adv||adv.base!==false)s+=`<g data-id="base" opacity="${c.op/100}"><g transform="scale(${c.sx/100} 1)">${cross(c)}</g></g>`;
 ((adv&&adv.layers)||[]).forEach(l=>{if(l.vis===false)return;s+=`<g data-id="${l.id}" transform="${xf(l)}" opacity="${l.op/100}">${body(l)}</g>`});
 return s}

/* Efekty całego celownika: poświata (glow) + animacja.
   mode: 'full' (poświata + animacja), 'still' (tylko poświata, np. w edytorze), 'none' (bez efektów, np. miniatury) */
function fxWrap(c,s,mode){
 if(mode==='none')return s;
 const glow=Math.max(0,+c.glow||0),an=mode==='full'?(c.anim||'Brak'):'Brak',rb=an==='Tęcza';
 if(!glow&&an==='Brak')return s;
 const spd=Math.max(1,Math.min(10,+c.spd||4)),T=4/spd;
 let defs='',at='';
 if(glow||rb){const id='fx'+(++UID);
  let f=`<filter id="${id}" filterUnits="userSpaceOnUse" x="-200" y="-200" width="400" height="400" color-interpolation-filters="sRGB">`,last='SourceGraphic';
  if(glow){f+=`<feGaussianBlur in="SourceAlpha" stdDeviation="${(glow*.35).toFixed(2)}" result="b"/><feFlood flood-color="${c.gc||c.color}" result="fc"/><feComposite in="fc" in2="b" operator="in" result="g"/><feMerge result="m"><feMergeNode in="g"/><feMergeNode in="g"/><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>`;last='m'}
  if(rb)f+=`<feColorMatrix in="${last}" type="hueRotate" values="0"><animate attributeName="values" from="0" to="360" dur="${T*2}s" repeatCount="indefinite"/></feColorMatrix>`;
  f+='</filter>';defs=`<defs>${f}</defs>`;at=` filter="url(#${id})"`}
 const A={
  'Pulsacja':`<animateTransform attributeName="transform" type="scale" values="1;1.18;1" keyTimes="0;.5;1" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1" dur="${T*1.6}s" repeatCount="indefinite"/>`,
  'Obrót':`<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${T*3}s" repeatCount="indefinite"/>`,
  'Mruganie':`<animate attributeName="opacity" values="1;.2;1" keyTimes="0;.5;1" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1" dur="${T*1.6}s" repeatCount="indefinite"/>`}[an];
 if(A)s=`<g>${A}${s}</g>`;
 return `${defs}<g${at}>${s}</g>`}

/* Przesunięcie X/Y (suwaki w zakładce Celownik) przesuwa CAŁY celownik: bazę i wszystkie warstwy (też rysunek piksel po pikselu).
   Dotyczy widoku docelowego (podgląd, nakładka, profile). W edytorze ('still') i miniaturach warstw ('none') współrzędne zostają bez przesunięcia. */
function inner(c,adv,mode){mode=mode||'full';let s=fxWrap(c,layersSvg(c,adv),mode);
 const ox=+c.ox||0,oy=+c.oy||0;
 if(mode==='full'&&(ox||oy))s=`<g transform="translate(${ox} ${oy})">${s}</g>`;
 return s}

/* size: liczba px lub '100%'; ext: połowa widocznego obszaru w jednostkach (1 jednostka = 1 px na ekranie przy ext=size/2) */
function svg(c,adv,size,ext,mode){ext=ext||100;
 return `<svg width="${size}" height="${size}" viewBox="${-ext} ${-ext} ${ext*2} ${ext*2}" style="display:block">${inner(c,adv,mode)}</svg>`}

return {svg,inner,bbox,xf,cross}
})();
