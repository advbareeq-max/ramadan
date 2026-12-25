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
  azhar:{name:'الجامع الأزهر',img:'mosque-azhar.webp',credit:'أحمد حسن',lic:'CC BY-SA 4.0',page:'https://commons.wikimedia.org/wiki/File:Al_Azhar_Mosque_cairo.jpg'},
  sultan:{name:'مسجد السلطان حسن',img:'mosque-sultan.webp',credit:'Berthold Werner',lic:'CC BY 3.0',page:'https://commons.wikimedia.org/wiki/File:Kairo_Sultan_Hassan_Moschee_BW_1.jpg'},
  amr:{name:'مسجد عمرو بن العاص',img:'mosque-amr.webp',credit:'Middle East Minorities',lic:'CC BY 4.0',page:'https://commons.wikimedia.org/wiki/File:Courtyard_of_the_Mosque_of_Amr_ibn_al-As,_Cairo,_2020.jpg'},
  hussein:{name:'مسجد الحسين',img:'mosque-hussein.webp',credit:'Jorge Láscar',lic:'CC BY 2.0',page:'https://commons.wikimedia.org/wiki/File:Al-Hussein_Mosque_(14795372632).jpg'},
  rifai:{name:'مسجد الرفاعي',img:'mosque-rifai.webp',credit:'Hesham Ebaid',lic:'CC0',page:'https://commons.wikimedia.org/wiki/File:Al-Rifa%27i_%26_Sultan_Hassan_Mosques.jpg'}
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
  if(kind==='khatma') return 'azhar';
  if(kind==='azkar') return 'hussein';
  return 'rifai';
}
function mosqueMarkup(kind){
  var k=mosqueFor(kind), m=MOSQUES[k];
  return '<div class="photo"><img src="./'+m.img+'" alt="'+m.name+'" decoding="async" loading="'+(kind==='prayer'?'eager':'lazy')+'">'+
    '<span class="mosque-name">'+m.name+'</span></div>';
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
    hubHtml()+
    '<div class="card">'+
      '<div class="set-row"><div class="t"><b>صوت الأذان</b><small>'+esc(SOUNDS[soundKey].title)+'</small></div>'+
        '<button class="btn" data-act="play-adhan">▶ تشغيل</button></div>'+
      '<div class="set-row"><div class="t"><b>أذان الشيخ علي محمود</b><small>'+esc(SOUNDS.ali.src)+' · <a href="'+SOUNDS.ali.link+'" target="_blank" rel="noopener">صفحة التسجيل</a></small></div>'+
        '<span class="pill gold">الأساسي</span></div>'+
      '<div class="set-row"><div class="t"><b>الصوت مفتوح</b><small>لو قفلته، الأذان مش هيشتغل تلقائيًا وقت الصلاة</small></div>'+
        '<button class="switch'+(muted?'':' on')+'" data-act="toggle-mute" aria-label="تشغيل أو كتم الصوت"><i></i></button></div>'+
    '</div>'+
    '<div class="card">'+
      '<div class="set-row"><div class="t"><b>الموقع</b><small>'+esc(state.label)+' — '+ar(Math.abs(state.lat).toFixed(3))+'° '+(state.lat>=0?'شمالًا':'جنوبًا')+'، '+ar(Math.abs(state.lng).toFixed(3))+'° '+(state.lng>=0?'شرقًا':'غربًا')+'</small></div>'+
        '<button class="btn" data-act="locate">حدّد موقعي</button></div>'+
      '<div class="set-row"><div class="t"><b>رجوع للقاهرة</b><small>يرجّع المواقيت المدمجة اللي بتشتغل أوفلاين</small></div>'+
        '<button class="btn ghost" data-act="back-cairo">القاهرة</button></div>'+
    '</div>'+
    '<div class="card"><div class="set-row"><div class="t"><b>صور المساجد</b><small class="about">'+
      MOSQUE_ORDER.map(function(k){var m=MOSQUES[k];
        return '<b>'+m.name+':</b> '+m.credit+' — '+m.lic+' · <a href="'+m.page+'" target="_blank" rel="noopener">المصدر</a>';}).join('<br>')+
      '<br>الصور من ويكيميديا كومنز ومرخّصة للاستخدام المجاني بشرط ذكر المصدر والترخيص.'+
      '</small></div></div></div>'+
    '<div class="card"><div class="set-row"><div class="t"><b>عن التطبيق</b><small class="about">'+
      '<b>نص المصحف:</b> Tanzil Quran Text (Uthmani) — النسخة ١.١ — رخصة CC BY 3.0، والملف متطابق مع عدد الآيات المعتمد: ١١٤ سورة / ٦٢٣٦ آية، ومطابق لعدد آيات كل سورة في جدول Tanzil الرسمي.<br>'+
      '<b>المواقيت:</b> الهيئة المصرية العامة للمساحة — من بيانات Aladhan.<br>'+
      '<b>الأذكار والأدعية:</b> «حصن المسلم» — سعيد بن علي بن وهف القحطاني.<br>'+
      '<b>الصوت:</b> الأذان بصوت الشيخ علي محمود من archive.org (العنصر hanyelbaik1971_hotmail_201307)، والصفحة مش بتذكر ترخيص.<br>'+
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
var TABS=['prayer','imsakiya','wird','khatma','quran','azkar','duas','more'];
var SUBS=['sebha','qibla','zakat','qadr','hadith','suhoor'];
var SCREENS=TABS.concat(SUBS);
function route(){
  var tab=(location.hash||'#prayer').replace('#','');
  if(SCREENS.indexOf(tab)<0) tab='prayer';
  SCREENS.forEach(function(t){
    var s=$('#s-'+t); if(s) s.hidden=(t!==tab);
  });
  var navTab=SUBS.indexOf(tab)>-1?'more':tab;
  TABS.forEach(function(t){
    var a=$('.nav-a[data-tab="'+t+'"]'); if(a) a.classList.toggle('is-on',t===navTab);
  });
  if(tab!=='qibla') qiblaStop();
  window.scrollTo(0,0);
  if(tab==='prayer') renderPrayer();
  if(tab==='imsakiya') renderImsakiya();
  if(tab==='wird') renderWird();
  if(tab==='khatma') renderKhatma();
  if(tab==='quran') renderQuran();
  if(tab==='azkar') renderAzkar();
  if(tab==='duas') renderDuas();
  if(tab==='more') renderMore();
  if(tab==='sebha') renderSebha();
  if(tab==='qibla') renderQibla();
  if(tab==='zakat') renderZakat();
  if(tab==='qadr') renderQadr();
  if(tab==='hadith') renderHadith();
  if(tab==='suhoor') renderSuhoor();
}

/* ---------- audio ---------- */
var audio=document.getElementById('adhan');
var SOUNDS={
  ali:{file:'./adhan-ali.mp3',title:'أذان الشيخ علي محمود',src:'تسجيل من archive.org — العنصر hanyelbaik1971_hotmail_201307 — الترخيص غير مذكور في صفحة العنصر',link:'https://archive.org/details/hanyelbaik1971_hotmail_201307',lic:'مصدره archive.org بدون بيان ترخيص'}
};
var soundKey='ali';
try{ S('sound','ali') }catch(e){}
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

/* ---------- khatma (Quran completion) ---------- */
function khatmaData(){
  var d=SJ('khatma',null);
  if(!d||typeof d!=='object'||!Array.isArray(d.done)) d={done:[],start:null};
  if(d.done.length&&!d.start) d.start=todayIso(state.tz);
  return d;
}
function khatmaSave(d){ S('khatma',JSON.stringify(d)) }
function khatmaCur(d){ var j=1; while(j<=30&&d.done.indexOf(j)>-1) j++; return Math.min(j,30) }

function renderKhatma(){
  var el=$('#s-khatma');
  var d=khatmaData();
  var done=d.done.length, pct=Math.round(done/30*100), cur=khatmaCur(d);
  var iso=todayIso(state.tz), row=ramadanRow(iso);
  var wi=row?wirdPlan(row.h):null;
  var wDone=S(wirdKey(iso))==='1';
  var cells='';
  for(var j=1;j<=30;j++){
    var on=d.done.indexOf(j)>-1;
    cells+='<button class="k-cell'+(on?' on':'')+((j===cur&&!on)?' cur':'')+'" data-act="k-toggle" data-j="'+j+'" aria-pressed="'+(on?'true':'false')+'" aria-label="الجزء '+j+'">'+(on?'<i>✓</i>':'')+ar(j)+'</button>';
  }
  var wirdBtn='<button class="btn'+(wDone?' done':'')+'" data-act="k-wird">'+(wDone?'✓ الورد محسوب':'سجّل ورد النهاردة')+'</button>';
  el.innerHTML=
    '<div class="sub-head"><h2>ختمة القرآن</h2><span class="num">'+ar(done)+' / ٣٠</span></div>'+
    '<div class="wird-hero">'+mosqueMarkup('khatma')+
      '<div class="lab">وصلت للجزء</div>'+
      '<div class="juz"><b>'+ar(cur)+'</b><span>'+(done>=30?'ختمت القرآن 🎉':'باقي '+ar(30-done)+' جزء')+'</span></div>'+
      '<div class="plan">دوس على الجزء اللي خلصته عشان يتعلّم. لو غلطت، دوس عليه تاني يتشال. الجزء الأول اللي لسه ما اتعلّمش هو «اللي وصلت له».</div>'+
    '</div>'+
    '<div class="card">'+
      '<div class="prog"><div class="prog-bar"><i style="width:'+pct+'%"></i></div><span>'+ar(pct)+'٪ خلصت</span></div>'+
      '<div class="k-grid">'+cells+'</div>'+
    '</div>'+
    '<div class="card">'+
      '<div class="set-row"><div class="t"><b>الورد اليومي</b><small>'+(row?('ورد النهاردة: '+wi.label+' — مربوط بتاب «ورد»'):'بيبدأ مع رمضان — وبيربط الختمة بتاب «ورد»')+'</small></div>'+wirdBtn+'</div>'+
      '<div class="set-row"><div class="t"><b>إعادة الختمة</b><small>يمسح التقدم ويبدأ من الجزء الأول</small></div><button class="btn ghost" data-act="k-reset">إعادة</button></div>'+
    '</div>'+
    '<div class="dua-src">الختمة محفوظة على الموبايل وبتشتغل من غير نت.</div>';
}

/* ---------- sebha (digital tally) ---------- */
var SEBHA_DHIKR=[
  {k:'subhan',t:'سبحان الله',target:33},
  {k:'hamd',t:'الحمد لله',target:33},
  {k:'akbar',t:'الله أكبر',target:34},
  {k:'tahlil',t:'لا إله إلا الله',target:100},
  {k:'istigh',t:'أستغفر الله',target:100}
];
function sebhaData(){
  var d=SJ('sebha',null);
  if(!d||typeof d!=='object'||!d.n) d={k:'subhan',n:{}};
  if(!d.k) d.k='subhan';
  return d;
}
function sebhaSave(d){ S('sebha',JSON.stringify(d)) }
function sebhaItem(k){ for(var i=0;i<SEBHA_DHIKR.length;i++) if(SEBHA_DHIKR[i].k===k) return SEBHA_DHIKR[i]; return SEBHA_DHIKR[0] }
function haptic(ms){ try{ if(navigator.vibrate) navigator.vibrate(ms) }catch(e){} }

function renderSebha(){
  var el=$('#s-sebha');
  var d=sebhaData(), it=sebhaItem(d.k), n=+(d.n[d.k]||0);
  var pct=Math.min(100,Math.round(n/it.target*100));
  var circ=2*Math.PI*88, off=circ-(pct/100)*circ;
  el.innerHTML=
    '<div class="sub-head"><button class="btn ghost" data-act="goto-more">رجوع</button><h2>السبحة</h2></div>'+
    '<div class="chips">'+SEBHA_DHIKR.map(function(x){return '<button class="chip'+(x.k===d.k?' on':'')+'" data-act="sb-pick" data-k="'+x.k+'">'+x.t+'</button>'}).join('')+'</div>'+
    '<button class="sb-btn" data-act="sb-add" aria-label="عدّ التسبيح">'+
      '<svg class="sb-ring" viewBox="0 0 200 200" aria-hidden="true">'+
        '<circle class="sb-track" cx="100" cy="100" r="88"/>'+
        '<circle class="sb-fill" cx="100" cy="100" r="88" style="stroke-dasharray:'+circ.toFixed(1)+';stroke-dashoffset:'+off.toFixed(1)+'"/>'+
      '</svg>'+
      '<span class="sb-n num">'+ar(n)+'</span>'+
      '<span class="sb-lbl">'+esc(it.t)+'</span>'+
      '<span class="sb-sub">من '+ar(it.target)+' — دوس في أي حتة</span>'+
    '</button>'+
    '<div class="card">'+
      '<div class="wird-stat"><div><b class="num">'+ar(n)+'</b><span>العدد الحالي</span></div><div><b class="num">'+ar(it.target)+'</b><span>الهدف</span></div><div><b class="num">'+ar(pct)+'٪</b><span>خلصت</span></div></div>'+
      '<div class="set-row"><div class="t"><b>تصفير العدّاد</b><small>بيصفّر «'+esc(it.t)+'» بس، والباقي محفوظ</small></div><button class="btn ghost" data-act="sb-reset">تصفير</button></div>'+
    '</div>'+
    '<div class="dua-src">العدّاد محفوظ على الموبايل، وبيشتغل من غير نت، وفيه اهتزاز خفيف مع كل عدّة.</div>';
}

/* ---------- qibla ---------- */
var KAABA={lat:21.4225,lng:39.8262};
function qiblaBearing(){
  var p1=state.lat*Math.PI/180, p2=KAABA.lat*Math.PI/180;
  var dl=(KAABA.lng-state.lng)*Math.PI/180;
  var y=Math.sin(dl)*Math.cos(p2);
  var x=Math.cos(p1)*Math.sin(p2)-Math.sin(p1)*Math.cos(p2)*Math.cos(dl);
  return (Math.atan2(y,x)*180/Math.PI+360)%360;
}
function qiblaDistance(){
  var R=6371, p1=state.lat*Math.PI/180, p2=KAABA.lat*Math.PI/180;
  var dp=p2-p1, dl=(KAABA.lng-state.lng)*Math.PI/180;
  var a=Math.sin(dp/2)*Math.sin(dp/2)+Math.cos(p1)*Math.cos(p2)*Math.sin(dl/2)*Math.sin(dl/2);
  return Math.round(2*R*Math.asin(Math.sqrt(a)));
}
var qiblaState={heading:null,on:false};
function qiblaPaint(){
  var b=qiblaBearing(), h=qiblaState.heading==null?0:qiblaState.heading;
  var n=$('#qNeedle'); if(n) n.style.transform='rotate('+(b-h).toFixed(1)+'deg)';
  var dg=$('#qDeg'); if(dg) dg.textContent=ar(Math.round(b))+'°';
  var hd=$('#qHead'); if(hd) hd.textContent=qiblaState.heading==null?'—':ar(Math.round(qiblaState.heading))+'°';
}
function qiblaOnOri(e){
  var h=null;
  if(typeof e.webkitCompassHeading==='number'&&!isNaN(e.webkitCompassHeading)) h=e.webkitCompassHeading;
  else if(typeof e.alpha==='number') h=360-e.alpha;
  if(h==null||isNaN(h)) return;
  qiblaState.heading=(h+360)%360;
  qiblaPaint();
}
function qiblaStart(){
  if(qiblaState.on) return;
  window.addEventListener('deviceorientationabsolute',qiblaOnOri,true);
  window.addEventListener('deviceorientation',qiblaOnOri,true);
  qiblaState.on=true;
}
function qiblaStop(){
  if(!qiblaState.on) return;
  window.removeEventListener('deviceorientationabsolute',qiblaOnOri,true);
  window.removeEventListener('deviceorientation',qiblaOnOri,true);
  qiblaState.on=false;
}
function qiblaEnable(){
  var go=function(){
    qiblaStart();
    toast('حرّك الموبايل على شكل رقم ٨ لو الاتجاه مش مظبوط');
    setTimeout(function(){ if(qiblaState.heading==null) toast('الجهاز مش بيبعت اتجاه — استخدم الرقم المكتوب') },2600);
  };
  if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){
    DeviceOrientationEvent.requestPermission().then(function(p){
      if(p==='granted') go(); else toast('لازم توافق على إذن الحساسات');
    }).catch(function(){ toast('مقدرتش أطلب إذن الحساسات'); });
  }else{ go() }
}
function renderQibla(){
  var el=$('#s-qibla');
  var b=qiblaBearing(), dist=qiblaDistance();
  el.innerHTML=
    '<div class="sub-head"><button class="btn ghost" data-act="goto-more">رجوع</button><h2>اتجاه القبلة</h2></div>'+
    '<div class="card q-card">'+
      '<div class="q-dial"><div class="q-face">'+
        '<span class="q-dir q-n">شمال</span><span class="q-dir q-e">شرق</span>'+
        '<span class="q-dir q-s">جنوب</span><span class="q-dir q-w">غرب</span>'+
        '<div class="q-needle" id="qNeedle">'+
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2l6.4 16.2-6.4-3.9-6.4 3.9z" fill="currentColor"/></svg>'+
        '</div>'+
        '<div class="q-hub"></div>'+
      '</div></div>'+
      '<div class="q-info">'+
        '<div><b id="qDeg">'+ar(Math.round(b))+'°</b><span>القبلة من الشمال</span></div>'+
        '<div><b>'+ar(dist)+' كم</b><span>للكعبة</span></div>'+
        '<div><b id="qHead">—</b><span>اتجاه موبايلك</span></div>'+
      '</div>'+
      '<div class="wird-actions"><button class="btn" data-act="q-enable">شغّل البوصلة</button></div>'+
      '<div class="dua-src">لو البوصلة مش متاحة، لف الموبايل لحد ما السهم يبقى فوق (يعني الشمال) وبعدين لفّه بمقدار '+ar(Math.round(b))+'° ناحية اليمين. الحساسات محتاجة إذن من المتصفح، وبتشتغل أحسن في العراء بعيد عن المعادن.</div>'+
    '</div>'+
    '<div class="card"><div class="set-row"><div class="t"><b>موقعك الحالي</b><small>'+esc(state.label)+' — '+ar(Math.abs(state.lat).toFixed(2))+'° '+(state.lat>=0?'ش':'ج')+'، '+ar(Math.abs(state.lng).toFixed(2))+'° '+(state.lng>=0?'ق':'غ')+'</small></div><button class="btn ghost" data-act="locate">حدّد موقعي</button></div></div>';
  qiblaPaint();
}

/* ---------- hub cards ---------- */
var HUB_ICON={
  sebha:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="4.6" r="2"/><circle cx="18.4" cy="8" r="2"/><circle cx="19.2" cy="15.2" r="2"/><circle cx="12" cy="19.4" r="2"/><circle cx="4.8" cy="15.2" r="2"/><circle cx="5.6" cy="8" r="2"/></svg>',
  qibla:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M15.6 8.4l-2.2 5-5 2.2 2.2-5z" fill="currentColor" stroke="none"/></svg>',
  zakat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 9.5h12l-1.2 9a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8z"/><path d="M9 9.5V7a3 3 0 0 1 6 0v2.5"/><path d="M12 13v4"/></svg>',
  qadr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3.2l1.9 5.3 5.6.2-4.5 3.4 1.6 5.4-4.6-3.3-4.6 3.3 1.6-5.4L4.5 8.7l5.6-.2z"/></svg>',
  hadith:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 5.5h14v11.2a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M8.5 9h7M8.5 12.5h4.5"/></svg>',
  suhoor:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="13" r="7"/><path d="M12 10v3.2l2 1.6M9 3.5h6M18.5 6.5l1.5-1.5"/></svg>'
};
function hubCard(act,t,d,icon){
  return '<button class="hub-card" data-act="'+act+'"><span class="hub-ic">'+icon+'</span><b>'+t+'</b><small>'+d+'</small></button>';
}
function hubHtml(){
  return '<div class="hub">'+
    hubCard('goto-sebha','السبحة','عدّاد تسبيح بيحفظ العدد',HUB_ICON.sebha)+
    hubCard('goto-qibla','القبلة','بوصلة بتشاور على الكعبة',HUB_ICON.qibla)+
    hubCard('goto-zakat','زكاة الفطر','حاسبة بعدد الأفراد',HUB_ICON.zakat)+
    hubCard('goto-qadr','العشر الأواخر','أدعية وأعمال ليلة القدر',HUB_ICON.qadr)+
    hubCard('goto-hadith','حديث اليوم','وفقه الصيام',HUB_ICON.hadith)+
    hubCard('goto-suhoor','منبه السحور','تنبيه قبل الإمساك',HUB_ICON.suhoor)+
  '</div>';
}


/* ---------- zakat al-fitr ---------- */
function zakatData(){
  var d=SJ('zakat',null)||{};
  var n=parseInt(d.n,10); if(!(n>0)) n=1;
  var p=parseFloat(d.price); if(!(p>0)) p=35;
  return {n:n,price:p};
}
function zakatSave(d){ S('zakat',JSON.stringify(d)) }
function renderZakat(){
  var el=$('#s-zakat');
  var z=zakatData(), total=Math.round(z.n*z.price*100)/100;
  el.innerHTML=
    '<div class="sub-head"><button class="btn ghost" data-act="goto-more">رجوع</button><h2>زكاة الفطر</h2></div>'+
    '<div class="wird-hero">'+mosqueMarkup('khatma')+
      '<div class="lab">الإجمالي المستحق</div>'+
      '<div class="juz"><b class="num">'+ar(total)+'</b><span>جنيه</span></div>'+
      '<div class="plan">'+ar(z.n)+' فرد × '+ar(z.price)+' جنيه للفرد</div>'+
    '</div>'+
    '<div class="card">'+
      '<div class="set-row"><div class="t"><b>عدد الأفراد</b><small>انت ومن تعولهم</small></div>'+
        '<div class="zk-step"><button class="btn ghost" data-act="z-n" data-d="-1" aria-label="أقل">−</button><b class="num">'+ar(z.n)+'</b><button class="btn ghost" data-act="z-n" data-d="1" aria-label="أكثر">+</button></div></div>'+
      '<div class="set-row"><div class="t"><b>سعر الفرد</b><small>بالجنيه المصري — تقدر تغيّره</small></div>'+
        '<input id="zPrice" type="number" inputmode="decimal" min="1" step="1" value="'+z.price+'"></div>'+
      '<div class="set-row"><div class="t"><b>الوقت</b><small>تُخرج قبل صلاة العيد، ويجوز قبلها بيوم أو يومين</small></div></div>'+
    '</div>'+
    '<div class="dua-src">دار الإفتاء المصرية حدّدت قيمة زكاة الفطر لسنة ١٤٤٧هـ (٢٠٢٦م) بـ ٣٥ جنيهًا كحدٍّ أدنى عن كل فرد، مع استحباب الزيادة، وأجازت إخراجها قيمةً نقدية. القيمة هنا افتراضية — غيّرها للقيمة اللي تعلنها الدار لرمضان ١٤٤٨. المصدر: <a href="https://www.dar-alifta.org/ar/articles/details/11042" target="_blank" rel="noopener">دار الإفتاء المصرية</a>.</div>';
}

/* ---------- last ten nights ---------- */
var QADR_DUAS=[
  {t:'اللهم إنك عفوٌّ كريمٌ تحبُّ العفوَ فاعفُ عني',src:'سنن الترمذي ٣٥١٣ — عن عائشة رضي الله عنها، وهو الدعاء الذي علّمها النبي ﷺ تقوله إن أدركت ليلة القدر'},
  {t:'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',src:'سورة البقرة ٢٠١'},
  {t:'اللهم إنك تعلم سِرِّي وعلانيتي فاقبل معذرتي، وتعلم حاجتي فأعطني سؤلي',src:'دعاء مأثور'},
  {t:'اللهم أعتِق رقبتي من النار، واجعلني من عتقائك في هذا الشهر',src:'دعاء'}
];
var QADR_ACTS=[
  'إحياء الليالي الوترية بالصلاة والذكر: ٢١، ٢٣، ٢٥، ٢٧، ٢٩.',
  'الإكثار من «اللهم إنك عفوٌّ كريمٌ تحبُّ العفوَ فاعفُ عني».',
  'الاعتكاف في المسجد لو تقدر، ولو ساعات.',
  'الصدقة — ولو قليلة — كل ليلة من العشر.',
  'ختم القرآن أو مراجعة الورد اليومي.',
  'صلة الرحم وإطعام الطعام.'
];
function renderQadr(){
  var el=$('#s-qadr');
  el.innerHTML=
    '<div class="sub-head"><button class="btn ghost" data-act="goto-more">رجوع</button><h2>العشر الأواخر</h2></div>'+
    '<div class="wird-hero">'+mosqueMarkup('khatma')+
      '<div class="lab">ليلة القدر</div>'+
      '<div class="juz"><b class="ph">خيرٌ من ألف شهر</b></div>'+
      '<div class="plan">العشر الأواخر تبدأ من ليلة ٢١ رمضان. النبي ﷺ كان يجتهد فيها ما لا يجتهد في غيرها، وقال: «تحرَّوا ليلةَ القدرِ في العشرِ الأواخرِ من رمضان» (البخاري ٢٠٢٠). وأرجى لياليها الأوتار: ٢١، ٢٣، ٢٥، ٢٧، ٢٩.</div>'+
    '</div>'+
    '<div class="card">'+
      '<div class="dua-h"><h3>أعمال العشر</h3><i></i></div>'+
      QADR_ACTS.map(function(a){return '<div class="set-row"><div class="t"><small>'+esc(a)+'</small></div></div>'}).join('')+
    '</div>'+
    '<div class="dua-h"><h3>أدعية</h3><i></i></div>'+
    QADR_DUAS.map(function(d){
      return '<article class="dua"><p>'+esc(d.t)+'</p><span class="rep">'+esc(d.src)+'</span></article>';
    }).join('')+
    '<div class="dua-src">الدعاء في العشر الأواخر مفتوح، وأفضل ما تُلحّ فيه دعاء العفو. اجتهد وأكثر من الاستغفار.</div>';
}

/* ---------- hadith of the day + fasting fiqh ---------- */
var HADITHS=[
  {t:'مَن صامَ رمضانَ إيمانًا واحتسابًا، غُفِرَ له ما تقدَّمَ من ذنبِه',src:'متفق عليه — البخاري ٣٨، مسلم ٧٦٠'},
  {t:'مَن قامَ رمضانَ إيمانًا واحتسابًا، غُفِرَ له ما تقدَّمَ من ذنبِه',src:'متفق عليه — البخاري ٣٧، مسلم ٧٥٩'},
  {t:'قال اللهُ: كلُّ عملِ ابنِ آدمَ له، إلا الصيامَ فإنه لي وأنا أجزي به، والصيامُ جُنَّةٌ',src:'متفق عليه — البخاري ١٨٩٤، مسلم ١١٥١'},
  {t:'للصائمِ فرحتانِ: فرحةٌ حين يُفطِر، وفرحةٌ حين يلقى ربَّه',src:'متفق عليه'},
  {t:'تسحَّروا، فإنَّ في السَّحورِ بركةً',src:'متفق عليه — البخاري ١٩٢٣'},
  {t:'إنَّ في الجنةِ بابًا يقال له الرَّيَّان، يدخُلُ منه الصائمون يومَ القيامة',src:'البخاري ١٨٩٦'},
  {t:'مَن لم يَدَعْ قولَ الزُّورِ والعملَ به، فليس لله حاجةٌ في أن يَدَعَ طعامَه وشرابَه',src:'البخاري ١٩٠٣'},
  {t:'إذا كان أحدُكم صائمًا فليُفطِرْ على التمر، فإن لم يجدِ التمرَ فعلى الماء',src:'سنن أبي داود ٢٣٥٥'}
];
var FIQH=[
  {q:'إمتى يبدأ الصيام وينتهي؟',a:'من طلوع الفجر الثاني (أذان الفجر) إلى غروب الشمس (أذان المغرب). الإمساك قبل الفجر بعشر دقايق احتياط مستحب.'},
  {q:'النية',a:'النية شرط، ومحلها الليل قبل الفجر. نية واحدة تكفي لكل الشهر عند كثير من الفقهاء، والأفضل تجديدها كل ليلة.'},
  {q:'اللي ياكل أو يشرب ناسيًا',a:'صومه صحيح ويُتمّه، ولا قضاء عليه؛ لأن الله أطعمه وسقاه.'},
  {q:'اللي يفطر الصائم',a:'الأكل والشرب والجماع عمدًا، والقيء المتعمد، وخروج دم الحيض أو النفاس.'},
  {q:'السواك ومعجون الأسنان',a:'يجوز السواك، ويجوز تفريش الأسنان مع الحذر من بلع المعجون. ولو دخل شيء من غير قصد ومن غير اختياره فلا يفطر.'},
  {q:'الإبر والقطرة والبخاخ',a:'الإبر غير المغذية (دواء أو فيتامين في العضل أو الوريد) لا تفطر عند الجمهور، والإبر المغذية تفطر. قطرة العين والأذن وبخاخ الربو محل خلاف، والأحوط تأخيرها لليل لو تقدر.'},
  {q:'المسافر',a:'يجوز له الفطر لو سافر سفرًا يبيح القصر، وعليه القضاء بعد رمضان.'},
  {q:'المريض',a:'المرض المؤقت يبيح الفطر مع القضاء. المرض المزمن اللي مفيش رجاء شفاء فيه: يفدي بإطعام مسكين عن كل يوم.'},
  {q:'الحائض والنفساء',a:'تفطران وتقضيان الصيام بعد رمضان، ولا فدية عليهما.'},
  {q:'زكاة الفطر',a:'صاع من طعام أهل البلد (حوالي ٢.٥ كجم) عن كل فرد، ويجوز إخراجها قيمةً نقدية، ووقتها قبل صلاة العيد.'}
];
function renderHadith(){
  var el=$('#s-hadith');
  var idx=dayKey()%HADITHS.length;
  var h=HADITHS[idx];
  var iso=todayIso(state.tz);
  el.innerHTML=
    '<div class="sub-head"><button class="btn ghost" data-act="goto-more">رجوع</button><h2>حديث اليوم</h2></div>'+
    '<div class="wird-hero">'+mosqueMarkup('khatma')+
      '<div class="lab">'+weekdayAr(iso)+' '+hijriAr(iso)+'</div>'+
      '<div class="had-txt">«'+esc(h.t)+'»</div>'+
      '<div class="plan">'+esc(h.src)+'</div>'+
    '</div>'+
    '<div class="card">'+
      '<div class="dua-h"><h3>فقه الصيام</h3><i></i></div>'+
      FIQH.map(function(f){ return '<details class="fiqh"><summary>'+esc(f.q)+'</summary><p>'+esc(f.a)+'</p></details>' }).join('')+
    '</div>'+
    '<div class="dua-src">الملخص ده على مذهب الجمهور ويساعدك في الأساسيات، ومش بديل عن سؤال أهل العلم في الحالات الخاصة. الأحاديث من الصحيحين والسنن بمصادرها.</div>';
}

/* ---------- suhoor alarm ---------- */
function suhoorMins(){ var m=parseInt(S('suhoorMin'),10); if(!(m>0)) m=15; return m }
function suhoorImsak(){
  var iso=todayIso(state.tz), row=ramadanRow(iso);
  if(!row) return null;
  return {date:zoned(iso,row.t[6],C.tz),hm:row.t[6],iso:iso};
}
function suhoorTarget(){
  var s=suhoorImsak(); if(!s) return null;
  var t=new Date(s.date.getTime()-suhoorMins()*60000);
  var now=nowT();
  if(t<=now){
    var iso=todayIso(state.tz), nx=ramadanRow(addDays(iso,1));
    if(!nx) return null;
    t=new Date(zoned(addDays(iso,1),nx.t[6],C.tz).getTime()-suhoorMins()*60000);
  }
  return t;
}
var _suhoorTimer=null;
function scheduleSuhoor(){
  if(_suhoorTimer){ clearTimeout(_suhoorTimer); _suhoorTimer=null }
  if(S('suhoorOn')!=='1') return;
  if(!('Notification' in window)||Notification.permission!=='granted') return;
  var t=suhoorTarget(); if(!t) return;
  var ms=t-nowT();
  if(ms<0||ms>2147483000) return;
  _suhoorTimer=setTimeout(function(){ notifySuhoor() },ms);
}
function notifySuhoor(){
  if(S('suhoorOn')!=='1') return;
  if(!('Notification' in window)||Notification.permission!=='granted') return;
  var iso=todayIso(state.tz);
  if(S('suh-notified:'+iso)==='1') return;
  S('suh-notified:'+iso,'1');
  var s=suhoorImsak();
  var body='باقي '+ar(suhoorMins())+' دقيقة على الإمساك'+(s?(' ('+ar(s.hm)+')'):'')+' — كل واشرب قبل الفجر.';
  navigator.serviceWorker.ready.then(function(r){
    r.showNotification('منبه السحور',{body:body,icon:'./icon-192.png',badge:'./icon-192.png',tag:'suhoor',dir:'rtl',lang:'ar'});
  }).catch(function(){ try{ new Notification('منبه السحور',{body:body,icon:'./icon-192.png'}) }catch(e){} });
}
function catchUpSuhoor(){
  if(S('suhoorOn')!=='1') return;
  var s=suhoorImsak(); if(!s) return;
  var t=new Date(s.date.getTime()-suhoorMins()*60000), now=nowT();
  if(now>=t&&now<s.date) notifySuhoor();
}
async function enableSuhoor(){
  if(!('Notification' in window)){ toast('المتصفح ده مش بيدعم الإشعارات'); return false }
  var p=await Notification.requestPermission();
  if(p!=='granted'){ toast('لازم توافق على الإشعارات من المتصفح'); return false }
  S('suhoorOn','1');
  try{
    var reg=await navigator.serviceWorker.ready;
    if('periodicSync' in reg){
      var st=await navigator.permissions.query({name:'periodic-background-sync'});
      if(st.state==='granted') await reg.periodicSync.register('suhoor-reminder',{minInterval:12*60*60*1000});
    }
  }catch(e){}
  scheduleSuhoor(); catchUpSuhoor();
  toast('اتفعّل منبه السحور');
  return true;
}
function renderSuhoor(){
  var el=$('#s-suhoor');
  var on=S('suhoorOn')==='1', m=suhoorMins(), s=suhoorImsak(), t=suhoorTarget();
  var hh=t?('0'+t.getHours()).slice(-2)+':'+('0'+t.getMinutes()).slice(-2):'';
  el.innerHTML=
    '<div class="sub-head"><button class="btn ghost" data-act="goto-more">رجوع</button><h2>منبه السحور</h2></div>'+
    '<div class="wird-hero">'+mosqueMarkup('khatma')+
      '<div class="lab">الإمساك النهاردة</div>'+
      '<div class="juz"><b class="num">'+(s?ar(s.hm):'—')+'</b><span>'+(s?('تنبيه قبلها بـ '+ar(m)+' دقيقة'):'مفيش إمساكية النهاردة')+'</span></div>'+
      '<div class="plan">'+(t?('التنبيه الجاي: '+ar(hh)):'منبه السحور بيشتغل خلال رمضان')+'</div>'+
    '</div>'+
    '<div class="card">'+
      '<div class="set-row"><div class="t"><b>منبه السحور</b><small>إشعار قبل الإمساك</small></div>'+
        '<button class="switch'+(on?' on':'')+'" data-act="suh-toggle" aria-label="منبه السحور"><i></i></button></div>'+
      '<div class="set-row"><div class="t"><b>قبل الإمساك بـ</b><small>وقت التنبيه</small></div>'+
        '<select id="suhMin"><option value="10"'+(m===10?' selected':'')+'>١٠ دقايق</option><option value="15"'+(m===15?' selected':'')+'>١٥ دقيقة</option><option value="20"'+(m===20?' selected':'')+'>٢٠ دقيقة</option><option value="30"'+(m===30?' selected':'')+'>٣٠ دقيقة</option></select></div>'+
      '<div class="set-row"><div class="t"><b>الإشعارات</b><small>على أندرويد لازم تثبّت التطبيق وتوافق على الإشعارات. لو التطبيق مقفول خالص، التنبيه بيظهر أول ما تفتحه.</small></div></div>'+
    '</div>'+
    '<div class="dua-src">الوقت محسوب من إمساكية اليوم بنفس بيانات التطبيق، وبيتقدّم تلقائيًا لبكرة لو النهاردة فات.</div>';
}


/* ---------- mushaf (Quran reader) ---------- */
var QURAN=null, _qLoading=false, _qCbs=[];
function loadQuran(cb){
  if(QURAN){ cb(); return }
  _qCbs.push(cb);
  if(_qLoading) return;
  _qLoading=true;
  Promise.all([fetch('./quran-a.json',{cache:'force-cache'}).then(function(r){return r.json()}),fetch('./quran-b.json',{cache:'force-cache'}).then(function(r){return r.json()})]).then(function(ps){var j=ps[0];j.pages=j.pages.concat(ps[1].pages);for(var _k in ps[1].lines){j.lines[_k]=ps[1].lines[_k]}return j}).then(function(j){
    QURAN=j; _qLoading=false;
    var cbs=_qCbs; _qCbs=[];
    cbs.forEach(function(f){ try{f()}catch(e){} });
  }).catch(function(){
    _qLoading=false;
    var cbs=_qCbs; _qCbs=[];
    cbs.forEach(function(f){ try{f()}catch(e){} });
  });
}
function qPos(){ var p=SJ('qpos',null); if(!p||!p.s) return {s:1,a:1}; return {s:+p.s,a:+p.a||1} }
function qSetPos(s,a){ S('qpos',JSON.stringify({s:s,a:a})) }
function qFontSize(){ var f=parseInt(S('qfs'),10); if(!(f>=18&&f<=44)) f=26; return f }
var _qSurah=0;   /* 0 = list */
function qSuraMeta(n){ if(!QURAN) return null; for(var i=0;i<QURAN.suras.length;i++) if(QURAN.suras[i].n===n) return QURAN.suras[i]; return null }
function qAyahs(n){ var out=[],c=QURAN.suras[n-1].ayas; for(var a=1;a<=c;a++) out.push(qAyahText(n,a)); return out }

function renderQuran(){
  var el=$('#s-quran');
  if(!QURAN){
    el.innerHTML='<div class="sub-head"><h2>المصحف</h2></div><div class="card"><div class="skel"></div><div class="skel" style="margin-top:10px"></div></div>';
    loadQuran(function(){ renderQuran() });
    return;
  }
  if(_qListOpen){ el.innerHTML=quranList(); return }
  if(_qMode==='page'){
    el.innerHTML=quranPageView(_qPage);
    fitMushaf(); bindMushafSwipe();
    return;
  }
  if(!_qSurah){ _qListOpen=true; el.innerHTML=quranList(); return }
  el.innerHTML=quranReader(_qSurah);
  var pos=qPos();
  if(pos.s===_qSurah){
    var node=el.querySelector('[data-ayah="'+pos.a+'"]');
    if(node) setTimeout(function(){ node.scrollIntoView({block:'center'}) },60);
  }
}
function quranList(){
  var pos=qPos();
  var cont=qSuraMeta(pos.s);
  var rows=QURAN.suras.map(function(s){
    var on=(s.n===pos.s);
    return '<button class="q-row'+(on?' on':'')+'" data-act="q-open" data-s="'+s.n+'">'+
      '<span class="q-num">'+ar(s.n)+'</span>'+
      '<span class="q-info2"><b>سورة '+esc(s.name)+'</b><small>'+(s.type==='Meccan'?'مكية':'مدنية')+' · '+ar(s.ayas)+' آية</small></span>'+
      (on?'<span class="q-tag">آخر موضع</span>':'')+
    '</button>';
  }).join('');
  return '<div class="sub-head"><h2>المصحف</h2><span class="num">١١٤ سورة</span></div>'+
    '<div class="card q-resume">'+
      '<div class="t"><b>آخر موضع وقفت عنده</b><small>سورة '+esc(cont?cont.name:'')+' — الآية '+ar(pos.a)+'</small></div>'+
      '<button class="btn" data-act="q-resume">افتح</button>'+
    '</div>'+
    '<div class="q-list">'+rows+'</div>'+
    '<div class="dua-src">النص: Tanzil Quran Text (Uthmani) — النسخة ١.١، مطابق لعدد الآيات المعتمد (١١٤ سورة / ٦٢٣٦ آية).</div>';
}
function quranReader(n){
  var m=qSuraMeta(n), ayahs=qAyahs(n), pos=qPos();
  var fs=qFontSize();
  var html='<div class="sub-head"><button class="btn ghost" data-act="q-back">السور</button><h2>سورة '+esc(m.name)+'</h2></div>'+
    '<div class="card q-card2">'+
      '<div class="q-meta"><span>'+(m.type==='Meccan'?'مكية':'مدنية')+'</span><span>'+ar(m.ayas)+' آية</span></div>'+
      '<div class="q-tools">'+
        '<button class="btn ghost" data-act="q-fs" data-d="-1" aria-label="تصغير الخط">أ−</button>'+
        '<button class="btn ghost" data-act="q-fs" data-d="1" aria-label="تكبير الخط">أ+</button>'+
        '<button class="btn ghost" data-act="q-prev"'+(n<=1?' disabled':'')+'>السابقة</button>'+
        '<button class="btn ghost" data-act="q-next"'+(n>=114?' disabled':'')+'>التالية</button>'+
      '</div>'+
      (n!==1&&n!==9?'<div class="q-bism">بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ</div>':'')+
      '<div class="q-text" style="font-size:'+fs+'px">'+
        ayahs.map(function(t,i){
          var a=i+1, cur=(pos.s===n&&pos.a===a);
          return '<span class="q-ayah'+(cur?' cur':'')+'" data-act="q-mark" data-ayah="'+a+'">'+esc(t)+'<i class="q-a">'+ar(a)+'</i></span> ';
        }).join('')+
      '</div>'+
    '</div>'+
    '<div class="dua-src">دوس على أي آية عشان التطبيق يحفظ وقفتك عليها. النص عثماني من Tanzil (v1.1).</div>';
  return html;
}


/* ---------- mushaf page mode (printed layout) ---------- */
var _qMode=S('qmode')||'page';
var _qPage=parseInt(S('qpage'),10)||1;
var _qListOpen=false;
var MARK='\u0001';
function qPageRow(p){ return QURAN&&QURAN.pages?QURAN.pages[p-1]:null }
function qPageOfSurah(n){
  if(!QURAN||!QURAN.pages) return 1;
  for(var i=0;i<QURAN.pages.length;i++){
    var r=QURAN.pages[i];
    if(r[0]<n&&r[2]>=n) return i+1;
    if(r[0]===n&&r[1]===1) return i+1;
  }
  return 1;
}
function qBuildAyahs(){
  if(QURAN.ayahs) return QURAN.ayahs;
  var counts={}; QURAN.suras.forEach(function(s){counts[s.n]=s.ayas});
  var ay={}, s=1, a=1, buf=[];
  var re=new RegExp(MARK+'([0-9\u0660-\u0669]+)'+MARK);
  for(var p=1;p<=604;p++){
    var lines=QURAN.lines[String(p)]||[];
    for(var li=0;li<lines.length;li++){
      var parts=lines[li].split(re);
      for(var k=0;k<parts.length;k++){
        if(k%2===1){
          ay[s+'|'+a]=buf.join(' ').trim(); buf=[];
          if(a>=counts[s]){ s++; a=1 } else a++;
        }else{
          var t=parts[k].trim(); if(t) buf.push(t);
        }
      }
    }
  }
  QURAN.ayahs=ay; return ay;
}
function qAyahText(s,a){ var ay=qBuildAyahs(); return ay[s+'|'+a]||'' }
function qLineHtml(line,state){
  var re=new RegExp(MARK+'([0-9\u0660-\u0669]+)'+MARK);
  var parts=line.split(re), out='';
  for(var k=0;k<parts.length;k++){
    if(k%2===1){
      var num=parts[k];
      out+='<span class="ros">'+num+'</span>';
      if(num==='١'&&state.notFirst){ state.newSurah=true }
    }else{
      var t=parts[k];
      if(t) out+=(out?' ':'')+esc(t);
    }
  }
  return out;
}
function quranPageView(p){
  var r=qPageRow(p); if(!r||!QURAN.lines) return '';
  var lines=QURAN.lines[String(p)]||[];
  var juz=r[5];
  var s1=QURAN.suras[r[0]-1].name, s2=(r[2]!==r[0])?QURAN.suras[r[2]-1].name:'';
  var head='<div class="mush-top"><span class="mt-sura">'+esc(s1)+(s2?' · '+esc(s2):'')+'</span><span class="mt-juz">الجزء '+ar(juz)+'</span></div>';
  var body='';
  var nums=lines.map(function(l,i){return i+1});
  /* lines 1-2 of a surah-opening page hold the surah name + basmala */
  var startsWithSurah=(r[1]===1);
  if(startsWithSurah){
    body+='<div class="mline mline-sura"><span>سورة '+esc(s1)+'</span></div>';
    if(r[0]!==1&&r[0]!==9) body+='<div class="mline mline-bism">بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ</div>';
  }
  var curS=r[0], first=true;
  var re2=new RegExp(MARK+'([0-9\u0660-\u0669]+)'+MARK);
  for(var i=0;i<lines.length;i++){
    var parts=lines[i].split(re2);
    var html='', startsNew=false;
    for(var k=0;k<parts.length;k++){
      if(k%2===1){
        var num=parts[k];
        if(num==='\u0661'&&!first) startsNew=true;
        html+='<span class="ros">'+num+'</span>';
      }else{
        var t=parts[k];
        if(t) html+=(html?' ':'')+esc(t);
      }
    }
    if(startsNew){
      curS++;
      body+='<div class="mline mline-sura"><span>سورة '+esc(QURAN.suras[curS-1].name)+'</span></div>';
      if(curS!==9) body+='<div class="mline mline-bism">بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ</div>';
    }
    first=false;
    body+='<div class="mline">'+html+'</div>';
  }
  var foot='<div class="mush-bot"><span class="pg">'+ar(p)+'</span></div>';
  return '<div class="sub-head"><button class="btn ghost" data-act="q-list">السور</button><h2>'+esc(s1)+'</h2></div>'+
    '<div class="mush-paper" id="mushPage">'+
      '<div class="mush-frame">'+
        head+
        '<div class="mush-lines" id="mushBody">'+body+'</div>'+
        foot+
      '</div>'+
    '</div>'+
    '<div class="mush-nav">'+
      '<button class="btn ghost" data-act="q-pprev"'+(p<=1?' disabled':'')+'>السابقة</button>'+
      '<button class="btn ghost" data-act="q-mode">وضع السكرول</button>'+
      '<button class="btn ghost" data-act="q-pnext"'+(p>=604?' disabled':'')+'>التالية</button>'+
    '</div>';
}
function fitMushaf(){
  var body=$('#mushBody'); if(!body) return;
  var fs=parseInt(S('qpsize'),10)||22;
  body.style.fontSize=fs+'px';
  var guard=0;
  while(guard<30){
    var over=false, lines=body.querySelectorAll('.mline');
    for(var i=0;i<lines.length;i++){
      if(lines[i].scrollWidth>body.clientWidth+1){ over=true; break }
    }
    if(!over||fs<=11) break;
    fs-=1; body.style.fontSize=fs+'px'; guard++;
  }
  S('qpsize',String(fs));
}
function qGoPage(p){
  p=Math.max(1,Math.min(604,p));
  _qPage=p; S('qpage',String(p));
  renderQuran(); window.scrollTo(0,0);
}
function bindMushafSwipe(){
  var el=$('#mushPage'); if(!el) return;
  var x0=null,y0=null;
  el.addEventListener('touchstart',function(e){
    if(!e.touches||!e.touches[0]) return;
    x0=e.touches[0].clientX; y0=e.touches[0].clientY;
  },{passive:true});
  el.addEventListener('touchend',function(e){
    if(x0===null||!e.changedTouches||!e.changedTouches[0]) return;
    var dx=e.changedTouches[0].clientX-x0, dy=e.changedTouches[0].clientY-y0;
    x0=null;
    if(Math.abs(dx)<45||Math.abs(dy)>Math.abs(dx)) return;
    if(dx>0) qGoPage(_qPage-1); else qGoPage(_qPage+1);
  },{passive:true});
  var mx=null;
  el.addEventListener('mousedown',function(e){ mx=e.clientX });
  el.addEventListener('mouseup',function(e){
    if(mx===null) return; var dx=e.clientX-mx; mx=null;
    if(Math.abs(dx)<60) return;
    if(dx>0) qGoPage(_qPage-1); else qGoPage(_qPage+1);
  });
}

/* ---------- actions ---------- */
document.addEventListener('click',function(ev){
  var t=ev.target.closest?ev.target.closest('[data-act]'):null;
  if(!t) return;
  var act=t.getAttribute('data-act');
  if(act==='k-toggle'){
    var j=+t.getAttribute('data-j'), kd=khatmaData();
    if(kd.done.indexOf(j)>-1){ kd.done=kd.done.filter(function(x){return x!==j}) }
    else { kd.done.push(j); kd.done.sort(function(a,b){return a-b}); if(!kd.start) kd.start=todayIso(state.tz) }
    khatmaSave(kd); renderKhatma();
    if(kd.done.length===30) toast('مبروك! ختمت القرآن 🎉');
    return;
  }
  if(act==='k-reset'){ khatmaSave({done:[],start:null}); renderKhatma(); toast('ابدأ ختمة جديدة'); return }
  if(act==='k-wird'){
    var kiso=todayIso(state.tz), krow=ramadanRow(kiso), kon=S(wirdKey(kiso))==='1';
    S(wirdKey(kiso),kon?'0':'1');
    if(!kon){
      var kd2=khatmaData(), juzs=[];
      if(krow){ var pl=wirdPlan(krow.h); for(var z=pl.from;z<=pl.to;z++) juzs.push(z) } else juzs=[khatmaCur(kd2)];
      juzs.forEach(function(x){ if(kd2.done.indexOf(x)<0) kd2.done.push(x) });
      kd2.done.sort(function(a,b){return a-b}); if(!kd2.start) kd2.start=kiso;
      khatmaSave(kd2); toast('تم ✓ الورد والجزء محسوبين');
    } else toast('اتشال ورد النهاردة');
    renderKhatma(); return;
  }
  if(act==='sb-add'){
    var sd=sebhaData(), sit=sebhaItem(sd.k), sv=+(sd.n[sd.k]||0)+1;
    sd.n[sd.k]=sv; sebhaSave(sd);
    haptic(sv===sit.target?70:12);
    renderSebha();
    if(sv===sit.target) toast('كمّلت '+ar(sit.target)+' — تقبّل الله');
    return;
  }
  if(act==='sb-pick'){ var sd2=sebhaData(); sd2.k=t.getAttribute('data-k'); sebhaSave(sd2); renderSebha(); return }
  if(act==='sb-reset'){ var sd3=sebhaData(); sd3.n[sd3.k]=0; sebhaSave(sd3); renderSebha(); haptic(30); toast('اتصفّر العدّاد'); return }
  if(act==='q-open'){
    var qs=+t.getAttribute('data-s'), qp=qPos();
    _qListOpen=false;
    if(_qMode==='page'){ _qPage=qPageOfSurah(qs); S('qpage',String(_qPage)); renderQuran(); window.scrollTo(0,0); return }
    _qSurah=qs;
    if(qp.s!==qs) qSetPos(qs,1);
    renderQuran(); window.scrollTo(0,0); return;
  }
  if(act==='q-resume'){
    var rp=qPos(); _qListOpen=false;
    if(_qMode==='page'){ _qPage=qPageOfSurah(rp.s); S('qpage',String(_qPage)); renderQuran(); window.scrollTo(0,0); return }
    _qSurah=rp.s; renderQuran(); window.scrollTo(0,0); return;
  }
  if(act==='q-list'){ _qListOpen=true; renderQuran(); window.scrollTo(0,0); return }
  if(act==='q-pprev'){ qGoPage(_qPage-1); return }
  if(act==='q-pnext'){ qGoPage(_qPage+1); return }
  if(act==='q-mode'){
    _qMode=(_qMode==='page')?'scroll':'page'; S('qmode',_qMode);
    if(_qMode==='page'){ _qListOpen=false; _qPage=qPageOfSurah(qPos().s) }
    renderQuran(); window.scrollTo(0,0);
    toast(_qMode==='page'?'وضع الصفحات':'وضع السكرول'); return;
  }
  if(act==='q-back'){ _qSurah=0; _qListOpen=true; renderQuran(); window.scrollTo(0,0); return }
  if(act==='q-prev'){ if(_qSurah>1){ _qSurah--; qSetPos(_qSurah,1); renderQuran(); window.scrollTo(0,0) } return }
  if(act==='q-next'){ if(_qSurah<114){ _qSurah++; qSetPos(_qSurah,1); renderQuran(); window.scrollTo(0,0) } return }
  if(act==='q-fs'){ var f=qFontSize()+(+t.getAttribute('data-d'))*2; f=Math.max(18,Math.min(44,f)); S('qfs',String(f)); renderQuran(); return }
  if(act==='q-mark'){ var ay=+t.getAttribute('data-ayah'); qSetPos(_qSurah,ay); renderQuran(); toast('حفظت موضعك: '+esc(qSuraMeta(_qSurah).name)+' — آية '+ar(ay)); return }
  if(act==='q-enable'){ qiblaEnable(); return }
  if(act==='z-n'){
    var zd=zakatData(); zd.n=Math.max(1,Math.min(50,zd.n+(+t.getAttribute('data-d'))));
    zakatSave(zd); renderZakat(); return;
  }
  if(act==='suh-toggle'){
    if(S('suhoorOn')==='1'){ S('suhoorOn','0'); scheduleSuhoor(); renderSuhoor(); toast('اتقفل منبه السحور'); }
    else enableSuhoor().then(function(){ renderSuhoor(); });
    return;
  }
  if(act==='goto-sebha'){ location.hash='#sebha'; return }
  if(act==='goto-qibla'){ location.hash='#qibla'; return }
  if(act==='goto-more'){ location.hash='#more'; return }
  if(act==='goto-zakat'){ location.hash='#zakat'; return }
  if(act==='goto-qadr'){ location.hash='#qadr'; return }
  if(act==='goto-hadith'){ location.hash='#hadith'; return }
  if(act==='goto-suhoor'){ location.hash='#suhoor'; return }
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
  if(t&&t.id==='zPrice'){
    var zv=parseFloat(t.value);
    if(zv>0){ var zz=zakatData(); zz.price=zv; zakatSave(zz); }
    renderZakat(); return;
  }
  if(t&&t.id==='suhMin'){ S('suhoorMin',t.value); scheduleSuhoor(); renderSuhoor(); return }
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
document.addEventListener('visibilitychange',function(){ if(!document.hidden){ route(); catchUpRemind(); scheduleRemind(); catchUpSuhoor(); scheduleSuhoor(); } });
window.addEventListener('online',function(){document.body.classList.remove('offline');toast('رجعت الشبكة')});
window.addEventListener('offline',function(){document.body.classList.add('offline')});
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__deferredPrompt=e});
window.addEventListener('hashchange',route);

if(!navigator.onLine) document.body.classList.add('offline');
if('serviceWorker' in navigator){
  window.addEventListener('load',function(){navigator.serviceWorker.register('./sw.js').catch(function(){})});
}
setHeader(); route(); tick(); scheduleRemind(); scheduleSuhoor(); setTimeout(catchUpRemind,1200); setTimeout(catchUpSuhoor,1600);
})();
