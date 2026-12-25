(function(){
'use strict';
var D=window.RAMADAN_DATA;
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
if(!D){document.getElementById('main').innerHTML='<div class="state"><div class="ico">⚠️</div><h3>مفيش بيانات</h3><p>ملف البيانات مش موجود. افتح التطبيق من اللينك الأساسي.</p></div>';return;}

var C=D.cairo;
var HIJRI_MONTHS=['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
var PRAYERS=[
  {k:'Fajr',ar:'الفجر',i:0},
  {k:'Sunrise',ar:'الشروق',i:1,sun:true},
  {k:'Dhuhr',ar:'الظهر',i:2},
  {k:'Asr',ar:'العصر',i:3},
  {k:'Maghrib',ar:'المغرب',i:4},
  {k:'Isha',ar:'العشاء',i:5}
];
var PRAYER_KEYS=['Fajr','Dhuhr','Asr','Maghrib','Isha'];
var ICONS={
  fajr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 3.6a5.6 5.6 0 1 0 5.6 5.6"/><path d="M3 19.5h18M6 19.5a6 6 0 0 1 12 0"/><path d="M12 1.8v1.6M4.6 5.2l1.1 1.1M19.4 5.2l-1.1 1.1"/></svg>',
  sunrise:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 18.5h18"/><path d="M7.5 18.5a4.5 4.5 0 0 1 9 0"/><path d="M12 5v4M5.6 9.6l1.4 1.4M18.4 9.6 17 11"/><path d="M6.5 21.5h11"/></svg>',
  sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v2.2M12 19v2.2M2.8 12h2.2M19 12h2.2M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"/></svg>',
  asr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="10" cy="9.5" r="3.6"/><path d="M10 2.6v1.6M3.4 9.5H5M5.4 4.9l1.1 1.1"/><path d="M2.8 18.5h18"/><path d="M14 14.5a5 5 0 0 1 4.2 4"/></svg>',
  sunset:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 18.5h18"/><path d="M7.5 18.5a4.5 4.5 0 0 1 9 0"/><path d="M12 2.5v5M9 5.5l3 3 3-3"/><path d="M6.5 21.5h11"/></svg>',
  night:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M20.5 14.4A8.6 8.6 0 0 1 9.6 3.5a8.8 8.8 0 1 0 10.9 10.9z"/><path d="M16.5 4.2l.5 1.4 1.4.5-1.4.5-.5 1.4-.5-1.4-1.4-.5 1.4-.5z"/></svg>',
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15 12 21 12 21z"/><circle cx="12" cy="10" r="2.4"/></svg>'
};


/* ---------- historic Cairo mosque line drawings (inline SVG) ---------- */
var MOSQUES={
  azhar:{name:'الجامع الأزهر',svg:'<svg class="mosque" viewBox="0 0 390 120" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"><path d="M18 112h354"/><path d="M28 112V86h30v26"/><path d="M35 112V96a8 8 0 0 1 16 0v16"/><path d="M58 112V96a8 8 0 0 1 16 0v16"/><path d="M88 112V80c0-15 11-25 25-25s25 10 25 25v32"/><path d="M113 55v-7"/><path d="M96 112V94a8 8 0 0 1 16 0v18"/><path d="M112 112V94a8 8 0 0 1 16 0v18"/><path d="M150 112V74c0-18 13-29 29-29s29 11 29 29v38"/><path d="M179 45v-8"/><path d="M158 112V92a9 9 0 0 1 18 0v20"/><path d="M176 112V92a9 9 0 0 1 18 0v20"/><path d="M212 112V88h40v24"/><path d="M220 112V98a8 8 0 0 1 16 0v14"/><path d="M238 112V98a8 8 0 0 1 16 0v14"/><path d="M300 112V60h12v52"/><path d="M296 60h20"/><path d="M298 44h16v16h-16z"/><path d="M296 44h20"/><path d="M300 28h12v16h-12z"/><path d="M298 28h16"/><path d="M306 12l6 16h-12z"/><path d="M344 112V84h28v28"/><path d="M352 112V96a9 9 0 0 1 16 0v16"/></g></svg>'},
  sultan:{name:'مسجد السلطان حسن',svg:'<svg class="mosque" viewBox="0 0 390 120" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"><path d="M18 112h354"/><path d="M120 112V64h34v48"/><path d="M127 112V82a10 10 0 0 1 20 0v30"/><path d="M160 112V78c0-19 15-31 32-31s32 12 32 31v34"/><path d="M192 47v-9"/><path d="M170 112V94a10 10 0 0 1 20 0v18"/><path d="M194 112V94a10 10 0 0 1 20 0v18"/><path d="M230 112V86h44v26"/><path d="M238 112V98a9 9 0 0 1 18 0v14"/><path d="M258 112V98a9 9 0 0 1 18 0v14"/><path d="M74 112V54h12v58"/><path d="M70 54h20"/><path d="M72 36h16v18h-16z"/><path d="M70 36h20"/><path d="M74 20h12v16h-12z"/><path d="M72 20h16"/><path d="M80 4l7 16h-14z"/><path d="M304 112V54h12v58"/><path d="M300 54h20"/><path d="M302 36h16v18h-16z"/><path d="M300 36h20"/><path d="M304 20h12v16h-12z"/><path d="M302 20h16"/><path d="M310 4l7 16h-14z"/><path d="M330 112V88h30v24"/><path d="M338 112V100a8 8 0 0 1 14 0v12"/></g></svg>'},
  amr:{name:'مسجد عمرو بن العاص',svg:'<svg class="mosque" viewBox="0 0 390 120" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"><path d="M18 112h354"/><path d="M40 112V88h300v24"/><path d="M48 112V96a9 9 0 0 1 18 0v16"/><path d="M74 112V96a9 9 0 0 1 18 0v16"/><path d="M100 112V96a9 9 0 0 1 18 0v16"/><path d="M126 112V96a9 9 0 0 1 18 0v16"/><path d="M152 112V96a9 9 0 0 1 18 0v16"/><path d="M178 112V96a9 9 0 0 1 18 0v16"/><path d="M204 112V96a9 9 0 0 1 18 0v16"/><path d="M230 112V96a9 9 0 0 1 18 0v16"/><path d="M256 112V96a9 9 0 0 1 18 0v16"/><path d="M282 112V96a9 9 0 0 1 18 0v16"/><path d="M308 112V96a9 9 0 0 1 18 0v16"/><path d="M60 88V76c0-11 8-18 18-18s18 7 18 18v12"/><path d="M86 58v-6"/><path d="M170 88V72c0-14 11-23 24-23s24 9 24 23v16"/><path d="M193 49v-7"/><path d="M286 88V76c0-11 8-18 18-18s18 7 18 18v12"/><path d="M303 58v-6"/><path d="M348 112V50h11v62"/><path d="M344 50h19"/><path d="M346 34h15v16h-15z"/><path d="M344 34h19"/><path d="M354 18l6 16h-12z"/></g></svg>'},
  hussein:{name:'مسجد الحسين',svg:'<svg class="mosque" viewBox="0 0 390 120" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"><path d="M18 112h354"/><path d="M96 112V66h180v46"/><path d="M110 112V92a10 10 0 0 1 20 0v20"/><path d="M138 112V92a10 10 0 0 1 20 0v20"/><path d="M166 112V92a10 10 0 0 1 20 0v20"/><path d="M194 112V92a10 10 0 0 1 20 0v20"/><path d="M222 112V92a10 10 0 0 1 20 0v20"/><path d="M250 112V92a10 10 0 0 1 20 0v20"/><path d="M150 66V46c0-19 14-32 31-32s31 13 31 32v20"/><path d="M181 14v-6"/><path d="M177 8a6 6 0 1 0 8 0"/><path d="M64 112V58h11v54"/><path d="M60 58h19"/><path d="M62 42h15v16H62z"/><path d="M60 42h19"/><path d="M66 26h7v16h-7z"/><path d="M64 26h11"/><path d="M70 12l6 14H64z"/><path d="M300 112V58h11v54"/><path d="M296 58h19"/><path d="M298 42h15v16h-15z"/><path d="M296 42h19"/><path d="M302 26h7v16h-7z"/><path d="M300 26h11"/><path d="M306 12l6 14h-12z"/><path d="M330 112V88h34v24"/><path d="M338 112V98a9 9 0 0 1 16 0v14"/></g></svg>'},
  rifai:{name:'مسجد الرفاعي',svg:'<svg class="mosque" viewBox="0 0 390 120" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"><path d="M18 112h354"/><path d="M92 112V70h206v42"/><path d="M104 112V92a10 10 0 0 1 20 0v20"/><path d="M132 112V92a10 10 0 0 1 20 0v20"/><path d="M160 112V92a10 10 0 0 1 20 0v20"/><path d="M188 112V92a10 10 0 0 1 20 0v20"/><path d="M216 112V92a10 10 0 0 1 20 0v20"/><path d="M244 112V92a10 10 0 0 1 20 0v20"/><path d="M272 112V92a10 10 0 0 1 20 0v20"/><path d="M152 70V50c0-20 15-33 32-33s32 13 32 33v20"/><path d="M184 17v-7"/><path d="M56 112V44h12v68"/><path d="M52 44h20"/><path d="M54 26h16v18H54z"/><path d="M52 26h20"/><path d="M56 10h12v16H56z"/><path d="M54 10h16"/><path d="M62 2l6 12H56z"/><path d="M322 112V44h12v68"/><path d="M318 44h20"/><path d="M320 26h16v18h-16z"/><path d="M318 26h20"/><path d="M322 10h12v16h-12z"/><path d="M320 10h16"/><path d="M328 2l6 12h-12z"/></g></svg>'}
};
var MOSQUE_ORDER=['azhar','sultan','amr','hussein','rifai'];
function dayKey(){
  var iso=todayIso(state.tz).split('-');
  return Math.floor(Date.UTC(+iso[0],+iso[1]-1,+iso[2])/86400000);
}
function mosqueFor(kind){
  if(kind==='prayer') return MOSQUE_ORDER[dayKey()%MOSQUE_ORDER.length];
  if(kind==='imsakiya') return 'azhar';
  if(kind==='wird') return 'amr';
  if(kind==='azkar') return 'hussein';
  return 'rifai';
}
function mosqueMarkup(kind){
  var k=mosqueFor(kind), m=MOSQUES[k];
  return m.svg+'<span class="mosque-name">'+m.name+'</span>';
}

var SVG_LANTERN='<svg class="lamp" viewBox="0 0 24 32" aria-hidden="true" focusable="false">'+
  '<path d="M12 1v3" stroke="currentColor" stroke-width="1.4" fill="none"/>'+
  '<path d="M9.5 5h5l.6 2h-6.2z" fill="currentColor"/>'+
  '<path d="M7.5 8h9l1.5 3v12l-1.5 3h-9L6 23V11z" fill="none" stroke="currentColor" stroke-width="1.3"/>'+
  '<path d="M10 12h4v10h-4z" fill="currentColor" opacity=".45"/>'+
  '<path d="M9 27h6l-1 3h-4z" fill="currentColor"/>'+
  '</svg>';
var SVG_STAR='<svg class="mini" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.6l2.4 6.9 7 .2-5.6 4.2 2 6.8L12 16.6 6.2 20.7l2-6.8L2.6 9.7l7-.2z" fill="currentColor"/></svg>';
function orn(){return '<div class="orn" aria-hidden="true"><span></span>'+SVG_STAR+'<span></span></div>'}

var AR_DIGITS='٠١٢٣٤٥٦٧٨٩';
function ar(s){return String(s).replace(/[0-9]/g,function(d){return AR_DIGITS[+d]})}
function p2(n){return (n<10?'0':'')+n}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}


/* inject styles that older cached CSS may miss */
(function(){
  var css='.tp{display:inline-flex;gap:4px;align-items:center;direction:rtl}'
    +'.tp select{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.07);color:#f5f1e6;'
    +'border-radius:10px;padding:8px 6px;font-family:inherit;font-size:13.5px;min-height:44px;min-width:56px;text-align:center}'
    +'.tp select:focus{outline:2px solid #e8c884;outline-offset:1px}';
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
})();

/* ---------- storage ---------- */
function S(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null}}
function SJ(k,d){var v=S(k);if(!v)return d;try{return JSON.parse(v)}catch(e){return d}}

/* ---------- time zone helpers ---------- */
function tzOffset(tz,date){
  var dtf=new Intl.DateTimeFormat('en-US',{timeZone:tz,hour12:false,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'});
  var p={};dtf.formatToParts(date).forEach(function(x){p[x.type]=x.value});
  var asUTC=Date.UTC(+p.year,+p.month-1,+p.day,(+p.hour)%24,+p.minute,+p.second);
  return (asUTC-(date.getTime()-date.getMilliseconds()))/60000;
}
function zoned(iso,hm,tz){
  var a=iso.split('-'),b=hm.split(':');
  var guess=Date.UTC(+a[0],+a[1]-1,+a[2],+b[0],+b[1],0);
  var off=tzOffset(tz,new Date(guess));
  var ts=guess-off*60000;
  var off2=tzOffset(tz,new Date(ts));
  if(off2!==off) ts=guess-off2*60000;
  return new Date(ts);
}
var LOAD_TS=Date.now(), DEMO_TS=null;
(function(){var m=/[?&]demo=([^&]+)/.exec(location.search);if(m){var t=Date.parse(decodeURIComponent(m[1]));if(!isNaN(t))DEMO_TS=t}})();
function nowT(){return DEMO_TS?new Date(DEMO_TS+(Date.now()-LOAD_TS)):new Date()}
function todayIso(tz){
  var p={};new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(nowT()).forEach(function(x){p[x.type]=x.value});
  return p.year+'-'+p.month+'-'+p.day;
}
function addDays(iso,n){
  var a=iso.split('-');
  var d=new Date(Date.UTC(+a[0],+a[1]-1,+a[2]));
  d.setUTCDate(d.getUTCDate()+n);
  return d.toISOString().slice(0,10);
}
function isoToDate(iso){var a=iso.split('-');return new Date(Date.UTC(+a[0],+a[1]-1,+a[2]))}
function diffDays(a,b){return Math.round((isoToDate(b)-isoToDate(a))/86400000)}

/* ---------- state ---------- */
var savedLoc=SJ('loc',null);
var state={
  lat:savedLoc&&savedLoc.lat||C.lat,
  lng:savedLoc&&savedLoc.lng||C.lng,
  tz:savedLoc&&savedLoc.tz||C.tz,
  label:savedLoc&&savedLoc.label||C.label,
  mode:savedLoc&&savedLoc.mode||'cairo',
  azCat:S('azcat')||'morning',
  apiError:false
};
function isCairoMode(){return state.mode==='cairo'}

/* ---------- data access ---------- */
function timesFor(iso){
  if(isCairoMode()) return C.times[iso]||null;
  var raw=S('t:'+iso+':'+state.lat.toFixed(3)+','+state.lng.toFixed(3));
  if(raw){try{return JSON.parse(raw)}catch(e){}}
  return null;
}
function fetchTimes(iso){
  var a=iso.split('-');
  var url='https://api.aladhan.com/v1/timings/'+a[2]+'-'+a[1]+'-'+a[0]+'?latitude='+state.lat+'&longitude='+state.lng+'&method=5';
  return fetch(url,{mode:'cors'}).then(function(r){return r.json()}).then(function(j){
    if(!j||!j.data||!j.data.timings) throw new Error('bad');
    var t=j.data.timings;
    var arr=['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha','Imsak'].map(function(k){return String(t[k]).replace(/\s*\(.*\)\s*$/,'').trim()});
    S('t:'+iso+':'+state.lat.toFixed(3)+','+state.lng.toFixed(3),JSON.stringify(arr));
    return arr;
  });
}
function ensureDay(iso,cb){
  if(timesFor(iso)){cb();return}
  fetchTimes(iso).then(function(){state.apiError=false;cb()}).catch(function(){state.apiError=true;cb()});
}

/* ---------- schedule ---------- */
function schedule(iso,t){
  return PRAYERS.map(function(p){return {k:p.k,ar:p.ar,iso:iso,hm:t[p.i],date:zoned(iso,t[p.i],state.tz),sun:!!p.sun,i:p.i}});
}
function nextPrayer(now){
  var iso=todayIso(state.tz);
  var t=timesFor(iso);
  if(t){
    var sc=schedule(iso,t);
    for(var i=0;i<sc.length;i++){ if(!sc[i].sun && sc[i].date>now) return sc[i] }
  }
  var tIso=addDays(iso,1), tt=timesFor(tIso);
  if(tt) return {k:'Fajr',ar:'الفجر',hm:tt[0],date:zoned(tIso,tt[0],state.tz),iso:tIso,tomorrow:true};
  return null;
}
function currentPrayer(now){
  var iso=todayIso(state.tz), t=timesFor(iso);
  if(!t) return null;
  var cur=null;
  for(var i=0;i<PRAYERS.length;i++){
    var p=PRAYERS[i]; if(p.sun) continue;
    if(zoned(iso,t[p.i],state.tz)<=now) cur=p;
  }
  if(!cur){ var y=addDays(iso,-1), ty=timesFor(y); if(ty) cur={ar:'العشاء',k:'Isha'}; }
  return cur;
}

/* ---------- header / dates ---------- */
function hijriParts(iso){
  if(C.hijri[iso]) return C.hijri[iso];
  try{
    var p={};new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura',{timeZone:state.tz,year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date(zoned(iso,'12:00',state.tz))).forEach(function(x){p[x.type]=x.value});
    return [+p.day,+p.month,+String(p.year).replace(/[^0-9]/g,'')];
  }catch(e){return null}
}
function gregAr(iso){
  var a=iso.split('-');
  return ar(+a[2])+' '+D.monthsAr[+a[1]-1]+' '+ar(a[0]);
}
function hijriAr(iso){
  var h=hijriParts(iso); if(!h) return '';
  return ar(h[0])+' '+HIJRI_MONTHS[h[1]-1]+' '+ar(h[2]);
}
function weekdaysAr(){return ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت']}
function weekdayAr(iso){return weekdaysAr()[new Date(zoned(iso,'12:00',state.tz)).getDay()]}

/* ---------- ui helpers ---------- */
function toast(msg){
  var el=$('#toast'); if(!el) return;
  el.textContent=msg; el.classList.add('on');
  clearTimeout(toast._t); toast._t=setTimeout(function(){el.classList.remove('on')},2600);
}
function emptyState(title,msg,act,actLabel){
  return '<div class="state card"><div class="ico">🌙</div><h3>'+title+'</h3><p>'+msg+'</p>'+
    (act?'<button class="btn" data-act="'+act+'">'+(actLabel||'رجوع')+'</button>':'')+'</div>';
}
function setHeader(){
  var iso=todayIso(state.tz);
  $('#hdr-sub').textContent=weekdayAr(iso)+' '+hijriAr(iso)+' · '+state.label;
}

/* ---------- screens ---------- */
function renderPrayer(){
  var el=$('#s-prayer');
  var iso=todayIso(state.tz);
  var t=timesFor(iso);
  if(!t){
    el.innerHTML='<div class="skel" style="height:190px"></div><div class="skel"></div><div class="skel"></div>';
    ensureDay(iso,function(){renderPrayer()});
    if(state.apiError){
      el.innerHTML='<div class="state card"><div class="ico">📡</div><h3>مش قادر أجيب المواقيت</h3><p>الموقع الجديد مش محفوظ أوفلاين. اتأكد من النت وجرب تاني، أو رجّع الموقع للقاهرة.</p><button class="btn" data-act="back-cairo">المواقيت بالقاهرة</button></div>';
    }
    return;
  }
  var sc=schedule(iso,t);
  var now=nowT();
  var nx=nextPrayer(now);
  var cur=currentPrayer(now);
  var rows=sc.map(function(p){
    var isNow=cur&&cur.k===p.k&&!p.sun;
    return '<div class="prow'+(p.sun?' sun':'')+(isNow?' now':'')+'">'+
      '<span class="ic">'+ICONS[p.k==='Sunrise'?'sunrise':(p.k==='Fajr'?'fajr':(p.k==='Dhuhr'?'sun':(p.k==='Asr'?'asr':(p.k==='Maghrib'?'sunset':'night'))))]+'</span>'+
      '<span class="nm">'+p.ar+(isNow?'<span class="badge-now">الآن</span>':'')+'</span>'+
      '<span class="tm num">'+ar(p.hm)+'</span></div>';
  }).join('');

  var cd=nx?fmtCd(nx.date-now):'--:--:--';
  el.innerHTML=
    '<div class="hero">'+
      '<div class="pat" aria-hidden="true"></div>'+mosqueMarkup('prayer')+
      '<div class="hero-top"><div>'+
        '<div class="hero-lab">'+(nx&&nx.tomorrow?'فجر بكرة':'الصلاة الجاية')+'</div>'+
        '<div class="hero-prayer"><b>'+(nx?nx.ar:'—')+'</b><i class="num">'+(nx?ar(nx.hm):'')+'</i></div>'+
      '</div>'+
      (cur?'<span class="pill gold">الحالية: '+cur.ar+'</span>':'')+
      '</div>'+
      '<div class="hero-cd"><span class="sm">باقي</span><span class="big num" id="cdMain">'+cd+'</span></div>'+
      '<span class="lamp-wrap" aria-hidden="true">'+SVG_LANTERN+'</span>'+
      '<div class="hero-meta">'+
        '<span class="pill">'+ICONS.pin+esc(state.label)+'</span>'+
        '<span class="pill offline-chip">أوفلاين</span>'+
      '</div>'+
    '</div>'+
    '<div class="daterow"><div><div class="d2">'+weekdayAr(iso)+' '+hijriAr(iso)+'</div><div class="d1">'+gregAr(iso)+'</div></div>'+
      '<button class="locbtn" data-act="locate">'+ICONS.pin+'حدّد موقعي</button></div>'+
    orn()+
    '<div class="card"><div class="plist">'+rows+'</div></div>'+
    '<div class="card" style="margin-top:12px"><div class="about">'+
      '<b>طريقة الحساب:</b> الهيئة المصرية العامة للمساحة — من بيانات <a href="'+D.source.url+'" target="_blank" rel="noopener">Aladhan</a>.<br>'+
      'المواقيت محفوظة جوه التطبيق من '+gregAr(C.from)+' لحد '+gregAr(C.to)+'، فبتشتغل من غير نت.'+
    '</div></div>';
  setHeader();
}

function fmtCd(ms){
  if(ms<0) ms=0;
  var s=Math.floor(ms/1000),h=Math.floor(s/3600),m=Math.floor((s%3600)/60),x=s%60;
  return ar(p2(h)+':'+p2(m)+':'+p2(x));
}

function ramadanRow(iso){
  for(var i=0;i<D.ramadan.days.length;i++) if(D.ramadan.days[i].date===iso) return D.ramadan.days[i];
  return null;
}
function renderImsakiya(){
  var el=$('#s-imsakiya');
  var iso=todayIso(state.tz);
  var row=ramadanRow(iso);
  var first=D.ramadan.days[0], last=D.ramadan.days[D.ramadan.days.length-1];
  var head='',cdHtml='',cdTarget=null,cdLab='';
  var now=nowT();
  function dayLab(iso2){return ar(+iso2.slice(8,10))+' '+D.monthsAr[+iso2.slice(5,7)-1]+' '+ar(iso2.slice(0,4))}
  if(row){
    var imsak=zoned(iso,row.t[6],C.tz), iftar=zoned(iso,row.t[4],C.tz);
    if(now<imsak){cdTarget=imsak;cdLab='باقي على الإمساك (آخر السحور) — '+ar(row.t[6]);}
    else if(now<iftar){cdTarget=iftar;cdLab='باقي على الإفطار — المغرب '+ar(row.t[4]);}
    else{ var nx=ramadanRow(addDays(iso,1)); if(nx){cdTarget=zoned(addDays(iso,1),nx.t[6],C.tz);cdLab='باقي على إمساك بكرة — '+ar(nx.t[6]);} }
    head='<div class="lab">رمضان '+ar(1448)+' — اليوم '+ar(row.h)+' من '+ar(D.ramadan.days.length)+'</div>';
    if(cdTarget) cdHtml='<div class="big num" id="imsCd">'+fmtCd(cdTarget-now)+'</div><div class="sub">'+cdLab+'</div>';
  }else{
    var start=zoned(first.date,first.t[6],C.tz);
    var dd=diffDays(iso,first.date);
    if(dd>0){
      head='<div class="lab">رمضان '+ar(1448)+' — باقي '+ar(dd)+' يوم</div>';
      cdHtml='<div class="big days">'+ar(dd)+' يوم</div><div class="sub">يبدأ '+weekdayAr(first.date)+' '+dayLab(first.date)+' — إمساك أول يوم '+ar(first.t[6])+'</div>';
    }else{
      head='<div class="lab">رمضان '+ar(1448)+'</div>';
      cdHtml='<div class="sub">التاريخ خارج نطاق الإمساكية المحفوظة</div>';
    }
  }
  var list=D.ramadan.days.map(function(d){
    var isToday=d.date===iso;
    function cell(idx,lab,hi){return '<div class="ims-cell'+(hi?' hi':'')+'"><b>'+ar(d.t[idx])+'</b><span>'+lab+'</span></div>'}
    return '<div class="ims-day'+(isToday?' today':'')+'"'+(isToday?' id="imsToday"':'')+'>'+
      '<div class="ims-h"><span class="ims-n">'+ar(d.h)+'</span>'+
        '<span><span class="ims-date">'+weekdayAr(d.date)+' '+ar(+d.date.slice(8,10))+' '+D.monthsAr[+d.date.slice(5,7)-1]+'</span> <span class="ims-wd">'+ar(d.date.slice(0,4))+'</span></span>'+
        (isToday?'<span class="ims-badge">اليوم</span>':'')+
      '</div>'+
      '<div class="ims-grid">'+cell(6,'الإمساك')+cell(0,'الفجر')+cell(1,'الشروق')+cell(2,'الظهر')+cell(3,'العصر')+cell(4,'الإفطار',true)+cell(5,'العشاء')+'</div>'+
    '</div>';
  }).join('');
  el.innerHTML=
    '<div class="ims-top"><div class="ims-card">'+mosqueMarkup('imsakiya')+head+cdHtml+'</div></div>'+
    orn()+
    '<div class="sec-title"><h2>إمساكية رمضان '+ar(1448)+'</h2><span>'+ar(D.ramadan.days.length)+' يوم — القاهرة</span></div>'+
    '<div>'+list+'</div>'+
    '<div class="dua-src">التواريخ على تقويم أم القرى كما في بيانات Aladhan. بداية رمضان في مصر بتتحدد بالرؤية، وممكن تختلف يوم قبل أو بعد.</div>';
  var tEl=$('#imsToday');
  if(tEl){ setTimeout(function(){ tEl.scrollIntoView({block:'center',behavior:'auto'}) },60); }
}

function azkarKey(cat,id){return 'az:'+todayIso(state.tz)+':'+cat+':'+id}
function renderAzkar(){
  var el=$('#s-azkar');
  var cat=null;
  for(var i=0;i<D.azkar.length;i++) if(D.azkar[i].id===state.azCat) cat=D.azkar[i];
  if(!cat) cat=D.azkar[0];
  if(!cat.items||!cat.items.length){ el.innerHTML='<div class="chips">'+D.azkar.map(function(c){return '<button class="chip'+(c.id===cat.id?' on':'')+'" data-act="azcat" data-cat="'+c.id+'">'+c.title+'</button>'}).join('')+'</div>'+emptyState('مفيش أذكار في التصنيف ده','جرّب تصنيف تاني من اللي فوق.'); return }
  var done=0;
  var items=cat.items.map(function(it){
    var n=+(S(azkarKey(cat.id,it.id))||0);
    var isDone=n>=it.repeat; if(isDone) done++;
    return '<article class="zk'+(isDone?' done':'')+'" data-zk="'+cat.id+':'+it.id+'">'+
      '<p class="zk-txt">'+esc(it.text)+'</p>'+
      '<div class="zk-foot">'+(it.repeat>1?'<span class="zk-rep">× '+ar(it.repeat)+'</span>':'')+
        '<button class="zk-btn'+(isDone?' done':'')+'" data-act="count" data-cat="'+cat.id+'" data-id="'+it.id+'" data-rep="'+it.repeat+'">'+
          (isDone?'تم ✓':'<span class="num">'+ar(n)+' / '+ar(it.repeat)+'</span>')+'</button>'+
        (n>0?'<button class="zk-reset" data-act="reset" data-cat="'+cat.id+'" data-id="'+it.id+'">تصفير</button>':'')+
      '</div></article>';
  }).join('');
  var pct=Math.round(done/cat.items.length*100);
  el.innerHTML=
    '<div class="mosque-strip">'+mosqueMarkup('azkar')+'</div>'+
    '<div class="chips">'+D.azkar.map(function(c){return '<button class="chip'+(c.id===cat.id?' on':'')+'" data-act="azcat" data-cat="'+c.id+'">'+c.title+'</button>'}).join('')+'</div>'+
    '<div class="prog"><div class="prog-bar"><i style="width:'+pct+'%"></i></div><span>'+ar(done)+' من '+ar(cat.items.length)+' خلصت</span></div>'+
    items+
    '<div class="dua-src">المصدر: '+esc(cat.src)+' — النص منقول كما هو. العدادات بتتصفّر كل يوم.</div>';
}

function renderDuas(){
  var el=$('#s-duas');
  if(!D.duas.length||!D.duas.some(function(g){return g.items&&g.items.length})){ el.innerHTML=emptyState('مفيش أدعية متاحة','البيانات مش محمّلة في النسخة دي.'); return }
  el.innerHTML='<div class="mosque-strip">'+mosqueMarkup('duas')+'</div>'+
    D.duas.map(function(g){
    return '<div class="dua-h"><h3>'+g.title+'</h3><i></i></div>'+
      '<div class="dua-src">'+esc(g.src)+'</div>'+
      g.items.map(function(it){
        return '<article class="dua"><p>'+esc(it.text)+'</p>'+(it.repeat>1?'<span class="rep">تُقال '+ar(it.repeat)+' مرة</span>':'')+'</article>';
      }).join('');
  }).join('')+
  '<div class="dua-src">كل النصوص من كتاب «حصن المسلم» للشيخ سعيد بن علي بن وهف القحطاني، منقولة كما هي بدون تعديل.</div>';
}

function renderMore(){
  var el=$('#s-more');
  var muted=!!SJ('muted',false);
  el.innerHTML=
    '<div class="card">'+
      '<div class="set-row"><div class="t"><b>صوت الأذان</b><small>'+esc(SOUNDS[soundKey].title)+'</small></div>'+
        '<button class="btn" data-act="play-adhan">▶ تشغيل</button></div>'+
      '<div class="set-row"><div class="t"><b>اختيار الصوت</b><small>الأساسي أذان الشيخ علي محمود، والبديل أذان CC0</small></div></div>'+
      '<div class="set-row"><div class="t"><b>أذان الشيخ علي محمود</b><small>'+esc(SOUNDS.ali.src)+' · <a href="'+SOUNDS.ali.link+'" target="_blank" rel="noopener">صفحة التسجيل</a></small></div>'+
        '<button class="switch'+(soundKey==='ali'?' on':'')+'" data-act="sound-ali" aria-label="أذان الشيخ علي محمود"><i></i></button></div>'+
      '<div class="set-row"><div class="t"><b>أذان عاقب عزيز (بديل)</b><small>'+esc(SOUNDS.cc0.src)+' · <a href="'+SOUNDS.cc0.link+'" target="_blank" rel="noopener">صفحة الملف والترخيص</a></small></div>'+
        '<button class="switch'+(soundKey==='cc0'?' on':'')+'" data-act="sound-cc0" aria-label="أذان عاقب عزيز"><i></i></button></div>'+
      '<div class="set-row"><div class="t"><b>الصوت مفتوح</b><small>لو قفلته، الأذان مش هيشتغل تلقائيًا وقت الصلاة</small></div>'+
        '<button class="switch'+(muted?'':' on')+'" data-act="toggle-mute" aria-label="تشغيل أو كتم الصوت"><i></i></button></div>'+
    '</div>'+
    '<div class="card">'+
      '<div class="set-row"><div class="t"><b>الموقع</b><small>'+esc(state.label)+' — '+ar(Math.abs(state.lat).toFixed(3))+'° '+(state.lat>=0?'شمالًا':'جنوبًا')+'، '+ar(Math.abs(state.lng).toFixed(3))+'° '+(state.lng>=0?'شرقًا':'غربًا')+'</small></div>'+
        '<button class="btn" data-act="locate">حدّد موقعي</button></div>'+
      '<div class="set-row"><div class="t"><b>رجوع للقاهرة</b><small>يرجّع المواقيت المدمجة اللي بتشتغل أوفلاين</small></div>'+
        '<button class="btn ghost" data-act="back-cairo">القاهرة</button></div>'+
    '</div>'+
    '<div class="card"><div class="set-row"><div class="t"><b>عن التطبيق</b><small class="about">'+
      '<b>المواقيت:</b> الهيئة المصرية العامة للمساحة — من بيانات Aladhan.<br>'+
      '<b>الأذكار والأدعية:</b> «حصن المسلم» — سعيد بن علي بن وهف القحطاني.<br>'+
      '<b>الصوت:</b> الأذان الأساسي بصوت الشيخ علي محمود من archive.org (العنصر hanyelbaik1971_hotmail_201307) والصفحة مش بتذكر ترخيص. البديل: أذان بصوت عاقب عزيز من ويكيميديا كومنز بترخيص CC0.<br>'+
      '<b>البيانات المدمجة:</b> من '+gregAr(C.from)+' إلى '+gregAr(C.to)+'.<br>'+
      'التطبيق مجاني بالكامل، مفيش أي خدمة مدفوعة ولا إعلانات ولا تتبع.'+
      '</small></div></div>'+
      '<div class="set-row"><div class="t"><b>تنبيه ورد القرآن</b><small>يتظبط من تاب «ورد» — على أندرويد محتاج تثبيت التطبيق والموافقة على الإشعارات</small></div>'+
        '<button class="btn ghost" data-act="goto-wird">افتح ورد</button></div>'+
      '<div class="set-row"><div class="t"><b>تثبيت على الشاشة</b><small>زوّد التطبيق لشاشة الموبايل الرئيسية واشتغل من غير نت</small></div>'+
        '<button class="btn ghost" data-act="install">تثبيت</button></div>'+
    '</div>'+
    '<div class="dua-src">نسخة ١.٠ — بيانات '+gregAr(D.generated)+'</div>';
}


/* ---------- wird (daily Quran portion) ---------- */
function wirdPlan(day){
  if(day===1) return {from:1,to:2,label:'الجزء ١ و٢'};
  var j=day+1;
  return {from:j,to:j,label:'الجزء '+ar(j)};
}
function wirdKey(iso){return 'wird:'+iso}
function renderWird(){
  var el=$('#s-wird');
  var iso=todayIso(state.tz);
  var row=ramadanRow(iso);
  var total=D.ramadan.days.length;
  var doneList=D.ramadan.days.filter(function(d){return S(wirdKey(d.date))==='1'});
  var done=doneList.length;
  var pct=total?Math.round(done/total*100):0;
  var grid=D.ramadan.days.map(function(d){
    var on=S(wirdKey(d.date))==='1', today=(d.date===iso);
    return '<div class="wird-cell'+(on?' on':'')+(today?' today':'')+'">'+ar(d.h)+'</div>';
  }).join('');
  var hero='';
  if(row){
    var p=wirdPlan(row.h);
    var isDone=S(wirdKey(iso))==='1';
    hero='<div class="wird-hero">'+mosqueMarkup('wird')+
      '<div class="lab">ورد اليوم — '+ar(row.h)+' رمضان</div>'+
      '<div class="juz"><b>'+p.label+'</b><span>'+(p.from!==p.to?'جزءين':'جزء واحد')+'</span></div>'+
      '<div class="plan">خطة الختمة: ٣٠ جزء على ٢٩ يوم — أول يوم جزءين (١ و٢)، وبعدها جزء كل يوم.</div>'+
      '<div class="wird-actions"><button class="btn'+(isDone?' done':'')+'" data-act="wird-done">'+(isDone?'✓ خلصت ورد النهاردة':'خلصت ورد النهاردة')+'</button></div>'+
    '</div>';
  }else{
    var start=D.ramadan.days[0].date, dd=diffDays(iso,start);
    hero='<div class="wird-hero">'+mosqueMarkup('wird')+
      '<div class="lab">ورد القرآن — رمضان '+ar(1448)+'</div>'+
      '<div class="juz"><b>'+(dd>0?ar(dd)+' يوم':'')+'</b><span>'+(dd>0?'باقي على بداية الورد':'')+'</span></div>'+
      '<div class="plan">خطة الختمة: ٣٠ جزء على ٢٩ يوم — أول يوم جزءين (١ و٢)، وبعدها جزء كل يوم. الورد بيبدأ '+weekdayAr(start)+' '+ar(+start.slice(8,10))+' '+D.monthsAr[+start.slice(5,7)-1]+'.</div>'+
    '</div>';
  }
  var remindOn=S('remindOn')==='1';
  var rTime=S('remindTime')||defaultRemindTime();
  el.innerHTML=hero+
    orn()+
    '<div class="card">'+
      '<div class="wird-stat"><div><b>'+ar(pct)+'٪</b><span>من الختمة</span></div>'+
        '<div><b>'+ar(done)+'</b><span>يوم خلصت</span></div>'+
        '<div><b>'+ar(total-done)+'</b><span>يوم باقي</span></div></div>'+
      '<div class="wird-grid">'+grid+'</div>'+
      '<div class="dua-src" style="margin-top:10px">المربعات الذهبية = الأيام اللي خلصت فيها الورد. التقدّم محفوظ على الموبايل.</div>'+
    '</div>'+
    '<div class="card">'+
      '<div class="set-row"><div class="t"><b>تنبيه ورد يومي</b><small>وقت التنبيه: <span class="num">'+ar(rTime)+'</span></small></div>'+
        '<button class="switch'+(remindOn?' on':'')+'" data-act="remind-toggle" aria-label="تنبيه الورد"><i></i></button></div>'+
      '<div class="set-row"><div class="t"><b>وقت التنبيه</b><small>افتراضي قبل الإفطار بنص ساعة</small></div>'+
        timePickHtml()+'</div>'+
      '<div class="set-row"><div class="t"><b>حدود الإشعارات</b><small>على أندرويد الإشعار بيشتغل بعد ما تثبّت التطبيق على الشاشة وتوافق على الإشعارات. لو التطبيق مقفول، المتصفح بيحاول يبعته في الخلفية (Periodic Sync) وممكن يتأخر؛ لو مقفول خالص التنبيه بيظهر أول ما تفتح التطبيق.</small></div></div>'+
    '</div>';
}

function timePickHtml(){
  var t=(S('remindTime')||defaultRemindTime()).split(':');
  var h24=+t[0], m=+t[1];
  var ap=h24>=12?'م':'ص';
  var h12=h24%12; if(h12===0) h12=12;
  var hours='';
  for(var i=1;i<=12;i++) hours+='<option value="'+i+'"'+(i===h12?' selected':'')+'>'+ar(i)+'</option>';
  var mins='';
  for(var j=0;j<60;j+=5) mins+='<option value="'+p2(j)+'"'+(j===m?' selected':'')+'>'+ar(p2(j))+'</option>';
  if(m%5!==0) mins+='<option value="'+p2(m)+'" selected>'+ar(p2(m))+'</option>';
  return '<span class="tp">'+
    '<select data-tp="h" aria-label="الساعة">'+hours+'</select>'+
    '<select data-tp="m" aria-label="الدقيقة">'+mins+'</select>'+
    '<select data-tp="ap" aria-label="صباحًا أو مساءً"><option value="ص"'+(ap==='ص'?' selected':'')+'>ص</option><option value="م"'+(ap==='م'?' selected':'')+'>م</option></select>'+
  '</span>';
}
function readTimePick(){
  var h=+($('[data-tp="h"]')||{}).value, m=+($('[data-tp="m"]')||{}).value, ap=($('[data-tp="ap"]')||{}).value;
  var h24=(ap==='م')?((h%12)+12):(h%12);
  return p2(h24)+':'+p2(m);
}
function defaultRemindTime(){
  var row=ramadanRow(todayIso(state.tz));
  if(row){
    var p=row.t[4].split(':');
    var d=new Date(2000,0,1,+p[0],+p[1]-30,0);
    return p2(d.getHours())+':'+p2(d.getMinutes());
  }
  return '16:00';
}
var _remindTimer=null;
function scheduleRemind(){
  if(_remindTimer){ clearTimeout(_remindTimer); _remindTimer=null }
  if(S('remindOn')!=='1') return;
  if(!('Notification' in window)||Notification.permission!=='granted') return;
  var t=(S('remindTime')||defaultRemindTime()).split(':');
  var now=new Date();
  var target=new Date(now.getFullYear(),now.getMonth(),now.getDate(),+t[0],+t[1],0,0);
  if(target<=now) target.setDate(target.getDate()+1);
  var ms=target-now;
  if(ms<0||ms>2147483000) return;
  _remindTimer=setTimeout(function(){ notifyWird() },ms);
}
function notifyWird(){
  var iso=todayIso(state.tz);
  if(S(wirdKey(iso))==='1') return;
  if(S('notified:'+iso)==='1') return;
  if(!('Notification' in window)||Notification.permission!=='granted') return;
  S('notified:'+iso,'1');
  var row=ramadanRow(iso);
  var body=row?('لسه مخلصتش ورد النهاردة — '+wirdPlan(row.h).label):'افتح التطبيق وكمّل ورد النهاردة';
  navigator.serviceWorker.ready.then(function(r){
    r.showNotification('ورد القرآن',{body:body,icon:'./icon-192.png',badge:'./icon-192.png',tag:'wird',dir:'rtl',lang:'ar'});
  }).catch(function(){ try{ new Notification('ورد القرآن',{body:body,icon:'./icon-192.png'}) }catch(e){} });
}
function catchUpRemind(){
  if(S('remindOn')!=='1') return;
  var t=(S('remindTime')||defaultRemindTime()).split(':');
  var now=nowT();
  var target=new Date(now.getFullYear(),now.getMonth(),now.getDate(),+t[0],+t[1],0,0);
  if(now>=target) notifyWird();
}
async function enableRemind(){
  if(!('Notification' in window)){ toast('المتصفح ده مش بيدعم الإشعارات'); return }
  var p=await Notification.requestPermission();
  if(p!=='granted'){ toast('لازم توافق على الإشعارات من المتصفح'); return }
  S('remindOn','1');
  try{
    var reg=await navigator.serviceWorker.ready;
    if('periodicSync' in reg){
      var st=await navigator.permissions.query({name:'periodic-background-sync'});
      if(st.state==='granted') await reg.periodicSync.register('wird-reminder',{minInterval:12*60*60*1000});
    }
  }catch(e){}
  scheduleRemind(); catchUpRemind();
  toast('اتفعّل تنبيه الورد');
}

/* ---------- routing ---------- */
var TABS=['prayer','imsakiya','wird','azkar','duas','more'];
function route(){
  var tab=(location.hash||'#prayer').replace('#','');
  if(TABS.indexOf(tab)<0) tab='prayer';
  TABS.forEach(function(t){
    var s=$('#s-'+t); if(s) s.hidden=(t!==tab);
    var a=$('.nav-a[data-tab="'+t+'"]'); if(a) a.classList.toggle('is-on',t===tab);
  });
  window.scrollTo(0,0);
  if(tab==='prayer') renderPrayer();
  if(tab==='imsakiya') renderImsakiya();
  if(tab==='wird') renderWird();
  if(tab==='azkar') renderAzkar();
  if(tab==='duas') renderDuas();
  if(tab==='more') renderMore();
}

/* ---------- audio ---------- */
var audio=document.getElementById('adhan');
var SOUNDS={
  ali:{file:'./adhan-ali.mp3',title:'أذان الشيخ علي محمود',src:'تسجيل من archive.org — العنصر hanyelbaik1971_hotmail_201307 — الترخيص غير مذكور في صفحة العنصر',link:'https://archive.org/details/hanyelbaik1971_hotmail_201307',lic:'مصدره archive.org بدون بيان ترخيص'},
  cc0:{file:'./adhan.mp3',title:'أذان بصوت عاقب عزيز',src:'Wikimedia Commons — ترخيص CC0 (ملكية عامة)',link:'https://commons.wikimedia.org/wiki/File:The_Adhan_-_Muslim_Call_to_Prayer_-_Aaqib_Azeez.mp3',lic:'CC0'}
};
var soundKey=S('sound')||'ali';
if(!SOUNDS[soundKey]) soundKey='ali';
function applySound(){ audio.src=SOUNDS[soundKey].file; audio.load(); }
applySound();
function playAdhan(){
  try{
    audio.currentTime=0;
    var p=audio.play();
    if(p&&p.catch) p.catch(function(){toast('مش قادر يشغّل الصوت. دوس تاني.')});
    var b=$('#soundBtn'); if(b) b.classList.add('playing');
  }catch(e){toast('الصوت مش متاح')}
}
audio.addEventListener('ended',function(){var b=$('#soundBtn'); if(b) b.classList.remove('playing')});

/* ---------- actions ---------- */
document.addEventListener('click',function(ev){
  var t=ev.target.closest?ev.target.closest('[data-act]'):null;
  if(!t) return;
  var act=t.getAttribute('data-act');
  if(act==='azcat'){ state.azCat=t.getAttribute('data-cat'); S('azcat',state.azCat); renderAzkar(); return }
  if(act==='count'){
    var cat=t.getAttribute('data-cat'),id=t.getAttribute('data-id'),rep=+t.getAttribute('data-rep');
    var k=azkarKey(cat,id), n=+(S(k)||0);
    n=Math.min(rep,n+1); S(k,String(n));
    renderAzkar();
    if(n>=rep) toast('تم الذكر ✓');
    return;
  }
  if(act==='reset'){ S(azkarKey(t.getAttribute('data-cat'),t.getAttribute('data-id')),'0'); renderAzkar(); return }
  if(act==='wird-done'){
    var wi=todayIso(state.tz), k=wirdKey(wi);
    var on=S(k)==='1';
    S(k,on?'0':'1');
    if(!on) toast('تم ✓ ورد النهاردة محسوب');
    renderWird(); return;
  }
  if(act==='remind-toggle'){
    if(S('remindOn')==='1'){ S('remindOn','0'); scheduleRemind(); renderWird(); toast('اتقفل تنبيه الورد'); }
    else enableRemind().then(function(){ renderWird(); });
    return;
  }
  if(act==='locate'){ locate(); return }
  if(act==='back-cairo'){ setLoc(C.lat,C.lng,C.tz,C.label,'cairo'); return }
  if(act==='play-adhan'){ playAdhan(); return }
  if(act==='sound-ali'||act==='sound-cc0'){
    soundKey=(act==='sound-ali')?'ali':'cc0'; S('sound',soundKey); applySound(); renderMore();
    toast('اتغيّر الصوت: '+SOUNDS[soundKey].title); return;
  }
  if(act==='toggle-mute'){
    var m=!!SJ('muted',false); S('muted',JSON.stringify(!m)); renderMore(); return;
  }
  if(act==='goto-wird'){ location.hash='#wird'; return }
  if(act==='install'){ if(window.__deferredPrompt){window.__deferredPrompt.prompt();window.__deferredPrompt=null} else toast('من قائمة المتصفح: إضافة إلى الشاشة الرئيسية') ; return }
});
$('#soundBtn').addEventListener('click',playAdhan);
document.addEventListener('change',function(ev){
  var t=ev.target;
  if(t && t.getAttribute && t.getAttribute('data-tp')){
    var v=readTimePick();
    S('remindTime',v); scheduleRemind();
    toast('وقت التنبيه: '+ar(v));
    return;
  }
});

/* ---------- location ---------- */
function setLoc(lat,lng,tz,label,mode){
  state.lat=lat;state.lng=lng;state.tz=tz;state.label=label;state.mode=mode;state.apiError=false;
  S('loc',JSON.stringify({lat:lat,lng:lng,tz:tz,label:label,mode:mode}));
  route(); setHeader();
  if(mode!=='cairo'){
    var iso=todayIso(tz);
    ensureDay(iso,function(){route()});
    ensureDay(addDays(iso,1),function(){});
  }
}
function locate(){
  if(!navigator.geolocation){ toast('المتصفح مش بيدعم تحديد الموقع'); return }
  toast('بحدد موقعك…');
  navigator.geolocation.getCurrentPosition(function(pos){
    var lat=pos.coords.latitude,lng=pos.coords.longitude;
    var tz=(Intl.DateTimeFormat().resolvedOptions().timeZone)||C.tz;
    var nearCairo=(Math.abs(lat-C.lat)<0.6&&Math.abs(lng-C.lng)<0.6);
    if(nearCairo){ setLoc(C.lat,C.lng,C.tz,'القاهرة','cairo'); toast('الموقع: القاهرة'); return }
    setLoc(lat,lng,tz,'موقعي',"geo");
    toast('اتحدّث الموقع');
  },function(){ toast('مقدرتش أجيب الموقع. اتأكد من إذن الموقع في المتصفح.') },{enableHighAccuracy:false,timeout:12000,maximumAge:600000});
}

/* ---------- tick ---------- */
var lastCur=null;
function tick(){
  var now=nowT();
  var nx=nextPrayer(now);
  var cd=$('#cdMain');
  if(cd&&nx) cd.textContent=fmtCd(nx.date-now);
  var ic=$('#imsCd');
  if(ic){
    var iso=todayIso(state.tz), row=ramadanRow(iso), target=null;
    if(row){
      var imsak=zoned(iso,row.t[6],C.tz),iftar=zoned(iso,row.t[4],C.tz);
      if(now<imsak) target=imsak; else if(now<iftar) target=iftar;
      else { var nx2=ramadanRow(addDays(iso,1)); if(nx2) target=zoned(addDays(iso,1),nx2.t[6],C.tz) }
    }
    if(target) ic.textContent=fmtCd(target-now);
  }
  var cur=currentPrayer(now);
  var curKey=cur?cur.k:'';
  if(curKey!==lastCur){ lastCur=curKey; if(!$('#s-prayer').hidden) renderPrayer(); }
}
setInterval(tick,1000);
document.addEventListener('visibilitychange',function(){ if(!document.hidden){ route(); catchUpRemind(); scheduleRemind(); } });
window.addEventListener('online',function(){document.body.classList.remove('offline');toast('رجعت الشبكة')});
window.addEventListener('offline',function(){document.body.classList.add('offline')});
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__deferredPrompt=e});
window.addEventListener('hashchange',route);

if(!navigator.onLine) document.body.classList.add('offline');
if('serviceWorker' in navigator){
  window.addEventListener('load',function(){navigator.serviceWorker.register('./sw.js').catch(function(){})});
}
setHeader(); route(); tick(); scheduleRemind(); setTimeout(catchUpRemind,1200);
})();
