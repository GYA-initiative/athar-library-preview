window.__ADMIN_ONLY__=false;window.__ATHAR_DB_CFG__={mode:"local",url:"https://jedjixrybyxhanaqokre.supabase.co",key:"sb_publishable_J00gQX7kqi9ZHxg5pWShdA_TOM6ECSm"};
(function(){
'use strict';
var TYPES=[{k:'scholarship',l:'منحة'},{k:'course',l:'كورس'},{k:'training',l:'تدريب'},{k:'competition',l:'مسابقة'},{k:'volunteering',l:'تطوع'},{k:'forum',l:'منتدى أو مؤتمر'}];
var TSPEC={
 scholarship:[{k:'org',l:'الجهة المانحة',t:'text',ph:'اسم الجهة كما هو على الصفحة الرسمية'},{k:'degree',l:'الدرجة',t:'select',o:['بكالوريوس','ماجستير','دكتوراه','أخرى']},{k:'funding',l:'التمويل',t:'select',o:['تمويل كامل','تمويل جزئي']},{k:'country',l:'الدولة',t:'text',ph:'مثال: ألمانيا، مصر، أونلاين'},{k:'deadline',l:'آخر موعد للتقديم',t:'date'},{k:'lang',l:'اللغة',t:'select',o:['العربية','الإنجليزية','الفرنسية','الألمانية','أخرى']}],
 course:[{k:'platform',l:'المنصة',t:'text',ph:'مثال: Coursera، edX، رواق'},{k:'lang',l:'اللغة',t:'select',o:['العربية','الإنجليزية','الفرنسية','الألمانية','أخرى']},{k:'level',l:'المستوى',t:'select',o:['مبتدئ','متوسط','متقدم']},{k:'paid',l:'التكلفة',t:'select',o:['مجاني','مدفوع']},{k:'cert',l:'الشهادة',t:'select',o:['شهادة مجانية','شهادة مدفوعة','بدون شهادة']},{k:'duration',l:'المدة',t:'text',ph:'مثال: 6 أسابيع، 20 ساعة'},{k:'field',l:'المجال',t:'text',ph:'مثال: تحليل البيانات، التسويق الرقمي'}],
 training:[{k:'org',l:'الجهة',t:'text',ph:'اسم الجهة المنظِّمة'},{k:'duration',l:'المدة',t:'text',ph:'مثال: 3 أشهر، 40 ساعة'},{k:'mode',l:'طريقة التدريب',t:'select',o:['عن بعد','حضوري','هجين']},{k:'paid',l:'المقابل',t:'select',o:['مجاني','مدفوع']},{k:'deadline',l:'آخر موعد للتقديم',t:'date'},{k:'country',l:'الدولة',t:'text',ph:'مثال: مصر، ألمانيا، أونلاين'}],
 competition:[{k:'org',l:'الجهة',t:'text',ph:'اسم الجهة المنظِّمة'},{k:'prize',l:'الجائزة',t:'text',ph:'مثال: 5000 دولار وتدريب'},{k:'team',l:'نوع المشاركة',t:'select',o:['فردي','فريق']},{k:'deadline',l:'آخر موعد للتقديم',t:'date'},{k:'mode',l:'مكان المشاركة',t:'select',o:['عن بعد','حضوري']}],
 volunteering:[{k:'org',l:'الجهة',t:'text',ph:'اسم الجهة المنظِّمة'},{k:'hours',l:'عدد الساعات',t:'text',ph:'مثال: 20 ساعة'},{k:'mode',l:'طريقة التطوّع',t:'select',o:['عن بعد','حضوري','هجين']},{k:'place',l:'المكان/الدولة',t:'text',ph:'مثال: القاهرة، مصر'},{k:'deadline',l:'آخر موعد للتقديم',t:'date'}],
 forum:[{k:'org',l:'الجهة',t:'text',ph:'اسم الجهة المنظِّمة'},{k:'venue',l:'مكان الانعقاد',t:'text',ph:'مثال: القاهرة، مصر / أونلاين'},{k:'eventDate',l:'تاريخ الانعقاد',t:'date'},{k:'coverage',l:'التغطية',t:'select',o:['مجاني','رسوم رمزية','تغطية كاملة','رسوم كاملة']},{k:'deadline',l:'آخر موعد للتقديم',t:'date'}]
};

/* حقول الإثراء لكل نوع — أمين المكتبة بيكمّلها من المصدر الرسمي.
   k: مفتاح التخزين · l: العنوان · t: text|list|date|money|enum · o: خيارات · sect: القسم في نافذة التفاصيل */
var DSECT={about:'عن الفرصة',facts:'الأساسيات',money:'التغطية والرسوم',cond:'الشروط والأهلية',docs:'الوثائق المطلوبة',steps:'خطوات التقديم',dates:'المواعيد',contact:'الجهة والتواصل'};
var DSPEC={
 scholarship:[
  {k:'about',l:'عن المنحة',t:'text',sect:'about',big:1},
  {k:'coverage',l:'التغطية والقيمة',t:'list',sect:'money'},
  {k:'duration',l:'مدة المنحة',t:'text',sect:'facts'},
  {k:'awards',l:'عدد الجوائز',t:'text',sect:'facts'},
  {k:'target',l:'الفئة المستهدفة',t:'text',sect:'cond'},
  {k:'nationalities',l:'الجنسيات المؤهلة',t:'text',sect:'cond'},
  {k:'age',l:'شرط العمر',t:'text',sect:'cond'},
  {k:'lang',l:'شرط اللغة',t:'text',sect:'cond'},
  {k:'criteria',l:'معايير الاختيار',t:'list',sect:'cond'},
  {k:'conditions',l:'الشروط والأهلية',t:'list',sect:'cond'},
  {k:'docs',l:'الوثائق المطلوبة',t:'list',sect:'docs'},
  {k:'steps',l:'خطوات التقديم',t:'list',sect:'steps'},
  {k:'openDate',l:'فتح التقديم',t:'date',sect:'dates'},
  {k:'resultsDate',l:'إعلان النتائج',t:'text',sect:'dates'},
  {k:'fees',l:'رسوم التقديم',t:'text',sect:'money'}
 ],
 course:[
  {k:'about',l:'عن الكورس',t:'text',sect:'about',big:1},
  {k:'duration',l:'المدة',t:'text',sect:'facts'},
  {k:'level',l:'المستوى',t:'text',sect:'facts'},
  {k:'lang',l:'اللغة',t:'text',sect:'facts'},
  {k:'field',l:'المجال',t:'text',sect:'facts'},
  {k:'cost',l:'التكلفة',t:'text',sect:'money'},
  {k:'cert',l:'الشهادة',t:'text',sect:'money'},
  {k:'prereq',l:'متطلبات سابقة',t:'text',sect:'cond'},
  {k:'syllabus',l:'المحاور أو المنهج',t:'list',sect:'steps'},
  {k:'enroll',l:'طريقة التسجيل',t:'text',sect:'steps'},
  {k:'access',l:'مدة الوصول للمحتوى',t:'text',sect:'facts'},
  {k:'provider',l:'المزوّد الرسمي',t:'text',sect:'contact'}
 ],
 volunteering:[
  {k:'about',l:'عن التطوع',t:'text',sect:'about',big:1},
  {k:'roles',l:'الأدوار المتاحة',t:'list',sect:'facts'},
  {k:'hoursWeek',l:'الساعات الأسبوعية',t:'text',sect:'facts'},
  {k:'hoursTotal',l:'إجمالي الساعات',t:'text',sect:'facts'},
  {k:'commitment',l:'مدة الالتزام',t:'text',sect:'facts'},
  {k:'training',l:'التدريب المقدَّم',t:'text',sect:'cond'},
  {k:'certificate',l:'شهادة إتمام',t:'text',sect:'cond'},
  {k:'age',l:'شرط العمر',t:'text',sect:'cond'},
  {k:'conditions',l:'الشروط',t:'list',sect:'cond'},
  {k:'docs',l:'الوثائق',t:'list',sect:'docs'},
  {k:'steps',l:'خطوات الانضمام',t:'list',sect:'steps'},
  {k:'branches',l:'الفروع أو الأماكن',t:'list',sect:'contact'},
  {k:'freeApply',l:'مجاني للتقديم',t:'text',sect:'money'},
  {k:'mena',l:'متاح للمصريين والعرب',t:'text',sect:'cond'},
  {k:'contact',l:'جهة الاتصال الرسمية',t:'text',sect:'contact'}
 ],
 competition:[
  {k:'about',l:'عن المسابقة',t:'text',sect:'about',big:1},
  {k:'prizes',l:'الجوائز',t:'list',sect:'money'},
  {k:'tracks',l:'الفئات والمراحل',t:'list',sect:'facts'},
  {k:'conditions',l:'شروط المشاركة',t:'list',sect:'cond'},
  {k:'age',l:'العمر أو الدرجة الدراسية',t:'text',sect:'cond'},
  {k:'teamSize',l:'حجم الفريق',t:'text',sect:'cond'},
  {k:'docs',l:'الوثائق',t:'list',sect:'docs'},
  {k:'steps',l:'خطوات التقديم',t:'list',sect:'steps'},
  {k:'timeline',l:'مواعيد المراحل',t:'list',sect:'dates'},
  {k:'venue',l:'مكان الانعقاد',t:'text',sect:'facts'},
  {k:'fees',l:'رسوم المشاركة',t:'text',sect:'money'},
  {k:'organizer',l:'الجهة المنظمة',t:'text',sect:'contact'}
 ],
 training:[
  {k:'about',l:'عن التدريب',t:'text',sect:'about',big:1},
  {k:'duration',l:'المدة',t:'text',sect:'facts'},
  {k:'hoursWeek',l:'الساعات الأسبوعية',t:'text',sect:'facts'},
  {k:'stipend',l:'المكافأة',t:'text',sect:'money'},
  {k:'coverage',l:'التغطية',t:'list',sect:'money'},
  {k:'target',l:'الفئة المستهدفة',t:'text',sect:'cond'},
  {k:'conditions',l:'الشروط',t:'list',sect:'cond'},
  {k:'docs',l:'الوثائق',t:'list',sect:'docs'},
  {k:'steps',l:'خطوات التقديم',t:'list',sect:'steps'},
  {k:'place',l:'المكان',t:'text',sect:'facts'},
  {k:'lang',l:'اللغة',t:'text',sect:'facts'},
  {k:'certificate',l:'شهادة إتمام',t:'text',sect:'cond'},
  {k:'startDate',l:'موعد البدء',t:'text',sect:'dates'}
 ],
 forum:[
  {k:'about',l:'عن المنتدى',t:'text',sect:'about',big:1},
  {k:'coverage',l:'التغطية',t:'list',sect:'money'},
  {k:'fees',l:'رسوم المشاركة',t:'text',sect:'money'},
  {k:'target',l:'الفئة المستهدفة',t:'text',sect:'cond'},
  {k:'conditions',l:'الشروط',t:'list',sect:'cond'},
  {k:'docs',l:'الوثائق',t:'list',sect:'docs'},
  {k:'steps',l:'خطوات التقديم',t:'list',sect:'steps'},
  {k:'program',l:'البرنامج أو المحاور',t:'list',sect:'facts'},
  {k:'speakers',l:'المتحدثون',t:'list',sect:'facts'},
  {k:'lang',l:'اللغة',t:'text',sect:'facts'},
  {k:'dates',l:'مواعيد مهمة',t:'list',sect:'dates'}
 ]
};
var NOTSTATED='غير مذكور';

function newCode(){var A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',s='';for(var i=0;i<5;i++)s+=A[Math.floor(Math.random()*A.length)];return 'ATH-'+s}
var TL={};TYPES.forEach(function(t){TL[t.k]=t.l});
var PTS=10,KEY='athar_library_v2';
var MON=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
var STL={new:'قيد المراجعة',approved:'منشورة',rejected:'مرفوضة'};

function iso(days){var t=new Date(Date.now()-days*86400000);return t.toISOString();}
var SEED={seq:40,items:[{"id": "demo-card-1", "type": "scholarship", "title": "منحة تشيفنينغ — ماجستير ممول بالكامل في المملكة المتحدة", "org": "Chevening — الحكومة البريطانية", "url": "https://www.chevening.org/scholarships/", "desc": "منحة حكومية بريطانية ممولة بالكامل لدراسة ماجستير سنة واحدة في المملكة المتحدة.", "country": "المملكة المتحدة", "deadline": null, "field": "جميع التخصصات", "meta": {"funding": "تمويل كامل", "mode": "ميداني"}, "details": {}, "code": "ATH-DEMO001", "submitter": {"name": "سارة أحمد", "contact": "demo@example.com"}, "anon": false, "submittedAt": "2026-12-20T10:00:00Z", "status": "approved", "reviewedAt": "2026-12-21T10:00:00Z", "publishedAt": "2026-12-21T10:00:00Z", "points": 10, "views": 0, "featured": false, "verifiedAt": "2026-12-21T10:00:00Z"}]};

function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function normUrl(u){return String(u||'').trim().toLowerCase().replace(/^https?:\/\//,'').replace(/^www\./,'').replace(/[?#].*$/,'').replace(/\/+$/,'')}
function normTitle(t){return String(t||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/\s+/g,' ')}
function normContact(c){var s=String(c||'').trim().toLowerCase();if(/^[+\d][\d\s\-()]{6,}$/.test(s)){return s.replace(/[^\d]/g,'')}return s}
function fmtDate(v){if(!v)return '';var m=/^(\d{4})-(\d{2})-(\d{2})/.exec(v);if(!m)return v;var d=+m[3],mo=+m[2]-1,y=m[1];if(mo<0||mo>11)return v;return d+' '+MON[mo]+' '+y}
function ago(v){if(!v)return '';var t=new Date(v).getTime();if(isNaN(t))return '';var s=Math.floor((Date.now()-t)/1000);if(s<3600)return 'منذ قليل';var h=Math.floor(s/3600);if(h<24)return 'منذ '+h+' ساعة';var dd=Math.floor(h/24);if(dd===1)return 'منذ يوم';if(dd<30)return 'منذ '+dd+' أيام';return fmtDate(new Date(t).toISOString().slice(0,10))}
function daysLeft(v){if(!v)return null;var t=new Date(v+'T23:59:59').getTime();if(isNaN(t))return null;return Math.ceil((t-Date.now())/86400000)}
function soon(n){return published().filter(function(x){var d=daysLeft(x.deadline);return d!==null&&d>=0&&d<=n}).sort(function(a,b){return daysLeft(a.deadline)-daysLeft(b.deadline)})}
function uid(){return 'n'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}

var mem=null;
function normItem(x){
  if(!x.submitter)x.submitter={name:x.sub||x.name||'مساهم',contact:x.contact||''};
  if(x.days!=null){var d=+x.days;if(!x.submittedAt)x.submittedAt=iso(d);if(x.status==='approved'){if(!x.publishedAt)x.publishedAt=iso(Math.max(0,d-1));if(!x.reviewedAt)x.reviewedAt=iso(Math.max(0,d-1))}else if(x.status==='rejected'&&!x.reviewedAt)x.reviewedAt=iso(Math.max(0,d-1));delete x.days}
  if(x.views==null)x.views=0;
  return x;
}
function load(){if(mem)return mem;try{var raw=localStorage.getItem(KEY);if(raw){var p=JSON.parse(raw);if(p&&Array.isArray(p.items)){mem=p;mem.items=mem.items.map(normItem);return mem}}}catch(e){}mem=JSON.parse(JSON.stringify(SEED));mem.items=mem.items.map(normItem);return mem}
function save(){try{localStorage.setItem(KEY,JSON.stringify(mem))}catch(e){}}
function items(){return load().items}
function byId(id){return items().filter(function(x){return x.id===id})[0]}
function published(){return items().filter(function(x){return x.status==='approved'}).sort(function(a,b){return String(b.publishedAt).localeCompare(String(a.publishedAt))})}
function dupOf(title,url,skipId){var nu=normUrl(url),nt=normTitle(title);return items().filter(function(x){return x.id!==skipId&&x.status!=='rejected'}).filter(function(x){return (nu&&normUrl(x.url)===nu)||(nt&&normTitle(x.title)===nt)})[0]||null}
function contributors(){
  var map={};
  published().forEach(function(x){
    var nm=String(x.submitter.name||'').trim();
    if(nm==='أثر')return; /* إضافات المنصة لا تُحسب في ترتيب المساهمين */
    var k=nm?('n:'+normTitle(nm)):('c:'+normContact(x.submitter.contact));
    if(!map[k])map[k]={name:nm,contact:x.submitter.contact,points:0,count:0,allAnon:true};
    if(!x.anon)map[k].allAnon=false;
    if(nm)map[k].name=nm;
    map[k].points+=PTS;map[k].count++;
  });
  return Object.keys(map).map(function(k){var v=map[k];if(v.allAnon||!v.name)v.name='مساهم مجهول';return v}).sort(function(a,b){return b.points-a.points||b.count-a.count||a.name.localeCompare(b.name,'ar')});
}
function hostOf(u){try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return String(u||'').replace(/^https?:\/\//,'').split('/')[0]}}
function typeLabel(k){return TL[k]||k}
function toast(msg){var t=document.getElementById('toast');t.textContent=msg;t.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(function(){t.classList.remove('on')},2600)}
window.__ATHAR_LIB__={DSPEC:DSPEC,DSECT:DSECT,NOTSTATED:NOTSTATED,TSPEC:TSPEC,newCode:newCode,daysLeft:daysLeft,soon:soon,TYPES:TYPES,TL:TL,PTS:PTS,STL:STL,esc:esc,normUrl:normUrl,normTitle:normTitle,normContact:normContact,fmtDate:fmtDate,ago:ago,uid:uid,load:load,save:save,items:items,byId:byId,published:published,dupOf:dupOf,contributors:contributors,hostOf:hostOf,typeLabel:typeLabel,toast:toast,SEED:SEED};
})();
/* طبقة البيانات — مكتبة الفرص
   mode:'local'  = المعاينة الحالية (localStorage) — الافتراضي
   mode:'remote' = قاعدة أثر على Supabase عبر الدوال المحمية (opp_public / opp_submit / opp_track / opp_review)
   التبديل: __ATHAR_DB__.configure({mode:'remote', url:'https://<project>.supabase.co', key:'<anon>'}) قبل تحميل الصفحة. */
(function(){
'use strict';
var L=window.__ATHAR_LIB__;
var CFG={mode:'local',url:'',key:'',librarianToken:''};
if(window.__ATHAR_DB_CFG__){for(var c0 in window.__ATHAR_DB_CFG__)if(c0 in CFG)CFG[c0]=window.__ATHAR_DB_CFG__[c0]}
try{var st=sessionStorage.getItem('athar_lib_jwt');if(st)CFG.librarianToken=st}catch(e){}
var cache={items:null,at:0};

function on(){return CFG.mode==='remote'&&!!CFG.url&&!!CFG.key}
function hdr(extra){
  var h={'apikey':CFG.key,'Authorization':'Bearer '+(CFG.librarianToken||CFG.key),'Content-Type':'application/json'};
  if(extra)for(var k in extra)h[k]=extra[k];
  return h;
}
function api(path,opt){
  opt=opt||{};
  return fetch(CFG.url.replace(/\/$/,'')+'/rest/v1/'+path,{method:opt.method||'GET',headers:hdr(opt.headers),body:opt.body?JSON.stringify(opt.body):undefined})
    .then(function(r){
      return r.text().then(function(t){
        var j=null;try{j=t?JSON.parse(t):null}catch(e){j=null}
        if(!r.ok){
          var msg=(j&&(j.message||j.error_description||j.hint))||('HTTP '+r.status);
          var e=new Error(msg);e.status=r.status;e.code=(j&&j.code)||'';throw e;
        }
        return j;
      });
    });
}
function typeMeta(m){m=m||{};return {org:m.org||m.platform||'',country:m.country||m.place||'',deadline:m.deadline||'',field:m.field||'',mode:m.mode||'',funding:m.funding||'',paid:m.paid||'',cert:m.cert||'',level:m.level||'',lang:m.lang||'',degree:m.degree||'',duration:m.duration||'',hours:m.hours||'',prize:m.prize||'',team:m.team||'',venue:m.venue||'',eventDate:m.eventDate||'',coverage:m.coverage||''}}
/* صف opp_public → شكل العنصر اللي الواجهة بتستخدمه */
function toItem(r){
  var m=r.meta||{},x=typeMeta(m);
  return {id:r.id,type:r.type,title:r.title,url:r.url,org:x.org||L.hostOf(r.url),country:r.country||x.country,
    deadline:r.deadline||x.deadline||'',field:r.field||x.field||'',desc:r.description||'',views:r.views||0,
    mode:x.mode,funding:x.funding,paid:x.paid,cert:x.cert,level:x.level,lang:x.lang,meta:m,
    submitter:{name:r.submitter_display||'مساهم مجهول',contact:''},
    anon:(r.submitter_display||'')==='مساهم مجهول',
    featured:!!r.featured,status:'approved',reviewedAt:r.published_at,publishedAt:r.published_at,reason:'',code:'',points:(r.points==null?null:r.points),
    details:r.details||{},sourceUrl:r.source_url||'',verifiedAt:r.verified_at||''};
}
function adminItem(r){
  var m=r.meta||{};
  return {id:r.id,type:r.type,title:r.title,url:r.url,org:m.org||m.platform||L.hostOf(r.url),
    country:r.country||'',deadline:r.deadline||'',field:r.field||'',desc:r.description||'',
    meta:m,details:r.details||{},sourceUrl:r.source_url||'',verifiedAt:r.verified_at||'',
    submitter:{name:r.submitter_name||'',contact:r.submitter_contact||''},
    anon:!!r.anon,status:r.status,reason:r.reason||'',points:r.points||0,featured:!!r.featured,
    code:r.track_code||'',submittedAt:r.submitted_at||'',publishedAt:r.published_at||'',reviewedAt:r.reviewed_at||''};
}
var DB={
  configure:function(c){for(var k in c)if(k in CFG)CFG[k]=c[k];cache={items:null,at:0};return CFG},
  config:function(){return {mode:CFG.mode,url:CFG.url,hasKey:!!CFG.key}},
  on:on,
  /* قراءة الفرص المنشورة */
  fetchPublished:function(force){
    if(!on())return Promise.resolve(null);
    if(!force&&cache.items&&Date.now()-cache.at<60000)return Promise.resolve(cache.items);
    return api('opp_public?select=id,type,title,url,country,deadline,field,description,meta,details,source_url,verified_at,submitter_display,featured,views,published_at&order=published_at.desc&limit=500')
      .then(function(rows){cache={items:(rows||[]).map(toItem),at:Date.now()};DB.hydrate(cache.items);return cache.items});
  },
  /* ترتيب المساهمين من الـview */
  fetchContributors:function(){
    if(!on())return Promise.resolve(null);
    return api('opp_contributors?select=display_name,published_count,points').then(function(rows){
      return (rows||[]).map(function(r){return {name:r.display_name,count:r.published_count,points:r.points,contact:'',allAnon:r.display_name==='مساهم مجهول'}});
    });
  },
  /* يحمّل الفرص المنشورة جوّه مخزن الواجهة عشان كل الشاشات تشتغل زي ما هي */
  hydrate:function(items){
    var db=L.load();
    db.items=(items||[]).map(function(x){x.status='approved';return x});
    try{L.save()}catch(e){}
    return db.items.length;
  },
  /* تقديم فرصة → {id, code} */
  submit:function(v){
    if(!on())return Promise.reject(new Error('local_mode'));
    return api('rpc/opp_submit',{method:'POST',body:{
      p_type:v.type,p_title:v.title,p_url:v.url,p_desc:v.desc||'',
      p_country:v.country||null,p_deadline:v.deadline||null,p_field:v.field||null,
      p_meta:v.meta||{},p_name:v.name,p_contact:v.contact,p_anon:!!v.anon
    }}).then(function(res){return res||{}});
  },
  /* متابعة بالرقم + الكود */
  track:function(contact,code){
    if(!on())return Promise.reject(new Error('local_mode'));
    return api('rpc/opp_track',{method:'POST',body:{p_contact:contact,p_code:code}}).then(function(rows){return rows||[]});
  },
  /* إثراء وتحقّق — أمين المكتبة */
  enrich:function(id,details,sourceUrl){
    if(!on())return Promise.reject(new Error('local_mode'));
    return api('rpc/opp_enrich',{method:'POST',body:{p_id:id,p_details:details||{},p_source:sourceUrl||null}});
  },
  /* تسجيل دخول أمين المكتبة — الباسورد بيروح لـSupabase مباشرة، مش بيتخزن عندنا */
  login:function(email,password){
    if(!CFG.url||!CFG.key)return Promise.reject(new Error('not_configured'));
    return fetch(CFG.url.replace(/\/$/,'')+'/auth/v1/token?grant_type=password',{method:'POST',headers:{'apikey':CFG.key,'Content-Type':'application/json'},body:JSON.stringify({email:email,password:password})})
      .then(function(r){return r.json().then(function(j){if(!r.ok){var e=new Error((j&&(j.error_description||j.msg||j.error))||'login_failed');e.status=r.status;throw e}return j})})
      .then(function(j){CFG.librarianToken=j.access_token;try{sessionStorage.setItem('athar_lib_jwt',j.access_token)}catch(e){}return {ok:true,email:(j.user&&j.user.email)||email}});
  },
  setPassword:function(token,pw){
    if(!CFG.url||!CFG.key)return Promise.reject(new Error('not_configured'));
    return fetch(CFG.url.replace(/\/$/,'')+'/auth/v1/user',{method:'PUT',headers:{'apikey':CFG.key,'Authorization':'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({password:pw})})
      .then(function(r){return r.json().then(function(j){if(!r.ok){var e=new Error((j&&(j.msg||j.error_description||j.message))||'set_failed');e.status=r.status;throw e}CFG.librarianToken=token;try{sessionStorage.setItem('athar_lib_jwt',token)}catch(e){}return {ok:true}}) });
  },
  logout:function(){CFG.librarianToken='';try{sessionStorage.removeItem('athar_lib_jwt')}catch(e){}},
  loggedIn:function(){return !!CFG.librarianToken},
  /* مراجعة المكتبة */
  reviewQueue:function(){
    if(!on())return Promise.reject(new Error('local_mode'));
    return api('rpc/opp_review_queue',{method:'POST',body:{}}).then(function(rows){return (rows||[]).map(adminItem)});
  },
  review:function(id,action,reason,points){
    if(!on())return Promise.reject(new Error('local_mode'));
    return api('rpc/opp_review',{method:'POST',body:{p_id:id,p_action:action,p_reason:reason||null,p_points:points==null?10:points}});
  },
  view:function(id){
    if(!on())return Promise.resolve();
    return api('rpc/opp_view',{method:'POST',body:{p_id:id}}).catch(function(){});
  },
  /* رسالة الخطأ بالعربي */
  errText:function(e){
    var m=(e&&e.message)||'';
    if(/duplicate/.test(m)||e.code==='P0002'||e.status===409)return 'هذه الفرصة موجودة بالفعل في المكتبة (نفس الرابط).';
    if(/rate_limited/.test(m)||e.status===429)return 'محاولات كثيرة في وقت قصير. انتظر قليلًا ثم أعد المحاولة.';
    if(/bad_url/.test(m))return 'الرابط غير صالح. اكتب رابط الصفحة الرسمية كاملًا.';
    if(/forbidden/.test(m)||e.status===401||e.status===403)return 'هذه العملية لأمين المكتبة فقط.';
    if(/not_found_or_wrong_state/.test(m))return 'الفرصة تغيّرت حالتها. حدّث الصفحة ثم أعد المحاولة.';
    return 'تعذّر إتمام العملية الآن. تحقّق من الاتصال وأعد المحاولة.';
  }
};
window.__ATHAR_DB__=DB;
})();
(function(){
'use strict';
var L=window.__ATHAR_LIB__,esc=L.esc,TL=L.TL,TYPES=L.TYPES;
var state={type:'all',field:'all',country:'all',q:''};
var app=document.getElementById('app');

function icoStar(){return '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.6 5.6 6.1.8-4.5 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.3 9.4l6.1-.8z"/></svg>'}
function icoCheck(){return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>'}
function icoClock(){return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'}
function icoLink(){return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>'}
function icoSearch(){return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3f2a47" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>'}
function logoHtml(url,org){
  var h=L.hostOf(url),letter=String(org||h||'?').trim().charAt(0);
  return '<span class="logo" data-l="'+esc(letter)+'"><img src="https://www.google.com/s2/favicons?domain='+encodeURIComponent(h)+'&sz=64" alt="" loading="lazy" data-fb="1"></span>';
}
function daysWord(d){if(d===1)return 'يوم واحد';if(d===2)return 'يومان';return d<=10?d+' أيام':d+' يومًا'}
function hasDeadline(x){
  var spec=(L.TSPEC&&L.TSPEC[x.type])||[];
  return spec.some(function(f){return f.k==='deadline'});
}
function dlText(x){
  if(!hasDeadline(x)||!x.deadline)return '';
  var d=L.daysLeft(x.deadline);
  if(d!==null&&d<0)return '<span class="dl2 over">انتهى التقديم</span>';
  if(d!==null&&d<=30)return '<span class="dl2 soon">'+icoClock()+' آخر موعد: '+esc(L.fmtDate(x.deadline))+' · يتبقى '+daysWord(d)+'</span>';
  return '<span class="dl2">آخر موعد: '+esc(L.fmtDate(x.deadline))+'</span>';
}
function metaTags(x){
  var m=x.meta||{},out=[];
  ['level','lang','cert','paid','funding','degree','duration','hours','prize','team','coverage'].forEach(function(k){
    var v=m[k];if(!v)return;
    v=String(v);out.push(v.length>24?v.slice(0,24)+'…':v);
  });
  return out;
}
function tagsHtml(x){
  var t=[];
  if(x.field){var f=String(x.field).split(/[،,]/)[0].trim();t.push(f.length>26?f.slice(0,26)+'…':f)}
  if(x.mode)t.push(x.mode);
  if(x.type!=='course'&&x.funding)t.push(String(x.funding).indexOf('جزئي')>-1?'تمويل جزئي':'ممولة');
  metaTags(x).forEach(function(v){if(t.indexOf(v)<0)t.push(v)});
  return t.slice(0,4).map(function(v){return '<span class="tg">'+esc(v)+'</span>'}).join('');
}
function cardHtml(x,i){
  return '<article class="card2" style="--i:'+(i||0)+'">'+
    '<div class="c2top"><span class="bdg b-'+x.type+'">'+esc(L.typeLabel(x.type))+'</span>'+(x.featured?'<span class="feat">مميزة</span>':'')+'</div>'+
    '<div class="c2org">'+logoHtml(x.url,x.org)+'<span>'+esc(x.org||L.hostOf(x.url))+'</span></div>'+
    '<h3>'+esc(x.title)+'</h3>'+
    (x.desc?'<p class="c2desc">'+esc(x.desc)+'</p>':'')+
    '<div class="c2tags">'+tagsHtml(x)+'</div>'+
    '<div class="c2by">'+icoStar()+'<span>أضافها: '+(x.anon?'مساهم مجهول':esc(x.submitter.name))+(x.points?' · +'+esc(String(x.points))+' نقطة':'')+'</span></div>'+
    '<div class="c2foot">'+dlText(x)+'<div class="c2acts"><button class="btn sm ghost" data-open="'+esc(x.id)+'">تفاصيل</button><a class="btn sm" href="'+esc(x.url)+'" target="_blank" rel="noopener">افتح</a></div></div>'+
  '</article>';
}
function gridHtml(rows){
  return '<div class="grid2 anim">'+rows.map(function(x,i){return cardHtml(x,i)}).join('')+'</div>';
}
function heroHtml(){
  return '<section class="hero">'+
   '<span class="hpill sm">فرص تستحق أن تُكتشف</span>'+
   '<p class="hline" style="text-align:center;margin-inline:auto">كل فرصة قد تكون <em class="hl">بداية جديدة</em>.</p>'+
   '<p class="htypes" style="text-align:center;margin-inline:auto">منح · كورسات · تدريبات · مسابقات · تطوّع · منتديات — مرتبة لتصل إلى ما يناسبك.</p>'+
   '<div class="hlinks" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:14px 0 0"><a href="#/submit" class="hlink">أضف فرصة</a><a href="#/track" class="hlink">تابع فرصك</a><a href="#/leaderboard" class="hlink">ترتيب المساهمين</a></div>'+'<div class="hsearch" style="justify-content:center;text-align:center"><input id="q" type="search" placeholder="عن ماذا تبحث؟ منحة، تدريب، مسابقة..." aria-label="بحث" value="'+esc(state.q)+'"><button class="btn" id="qgo" type="button">بحث</button></div>'+
  '</section>';
}
function decoHtml(){
  var B=[[6,30,'#e6dcc6',1],[34,18,'#d9c9a6',1],[62,36,'#e6dcc6',1],[90,10,'#3f2a47',.85],[118,26,'#d9c9a6',1],[146,34,'#e6dcc6',1],[174,14,'#7c5f86',1],[202,28,'#d9c9a6',1],[230,38,'#e6dcc6',1],[258,20,'#3f2a47',.7],[286,32,'#d9c9a6',1],[314,24,'#e6dcc6',1]];
  var bars=B.map(function(b,i){
    return '<rect class="b" x="'+b[0]+'" y="'+b[1]+'" width="22" height="'+(64-b[1])+'" rx="4" fill="'+b[2]+'"'+(b[3]<1?' opacity="'+b[3]+'"':'')+'/>';
  }).join('');
  return '<div class="deco" aria-hidden="true"><svg viewBox="0 0 360 64" preserveAspectRatio="none">'+bars+
   '<rect x="0" y="60" width="360" height="4" rx="2" fill="#3f2a47" opacity=".25"/></svg></div>';
}
function statsHtml(){
  var pub=L.published(),c=L.contributors();
  var fields={};pub.forEach(function(x){if(x.field)fields[String(x.field).split(/[،,]/)[0].trim()]=1});
  var nf=Object.keys(fields).length;
  return '<div class="stats3">'+
   '<div class="st3"><b data-n="'+pub.length+'">'+pub.length+'+</b><span>فرصة منشورة</span></div>'+
   '<div class="st3"><b data-n="'+c.length+'">'+c.length+'+</b><span>شاركوا معنا</span></div>'+
   '<div class="st3"><b data-n="'+nf+'">'+nf+'+</b><span>قسم</span></div>'+
  '</div>'+decoHtml();
}
var RM=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
function revealAll(g){Array.prototype.forEach.call(g.querySelectorAll('.card2'),function(c){c.classList.add('in')})}
function animateCards(root){
  var scope=root||document;
  var grids=Array.prototype.slice.call(scope.querySelectorAll('.grid2'));
  if(!grids.length)return;
  if(RM||!('IntersectionObserver' in window)){
    grids.forEach(function(g){revealAll(g)});
    return;
  }
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(!en.isIntersecting)return;
      var c=en.target;
      c.style.transitionDelay=(Math.min(c.__i||0,8)*70)+'ms';
      c.classList.add('in');
      io.unobserve(c);
    })
  },{rootMargin:'0px 0px -8% 0px',threshold:0.08});
  if(!window.__ATHAR_SWEEP__){
    window.__ATHAR_SWEEP__=1;
    var tick=false;
    window.addEventListener('scroll',function(){
      if(tick)return;tick=true;
      requestAnimationFrame(function(){
        tick=false;var vh=window.innerHeight;
        Array.prototype.forEach.call(document.querySelectorAll('.grid2.anim .card2:not(.in)'),function(c){
          if(c.getBoundingClientRect().top<vh-40)c.classList.add('in');
        });
      });
    },{passive:true});
  }
  grids.forEach(function(g){
    g.classList.add('anim');
    Array.prototype.forEach.call(g.querySelectorAll('.card2'),function(c,i){c.__i=i;io.observe(c)});
    /* شبكة أمان: لو المراقب ما اشتغلش خالص (مشكلة متصفح)، كل الكروت تظهر */
    if(!window.__ATHAR_REVEAL_GUARD__){
      window.__ATHAR_REVEAL_GUARD__=1;
      setTimeout(function(){
        if(!document.querySelector('.card2.in')){
          Array.prototype.forEach.call(document.querySelectorAll('.grid2'),revealAll);
        }
      },2600);
    }
  });
}
function countUp(){
  var els=document.querySelectorAll('.st3 b[data-n]');
  Array.prototype.forEach.call(els,function(el){
    var t=parseInt(el.getAttribute('data-n'),10)||0,sfx=el.getAttribute('data-plus')==='0'?'':'+';
    if(RM){el.textContent=t+sfx;return;}
    var start=null,dur=1600;
    el.textContent='0'+sfx;
    function step(ts){
      if(start===null)start=ts;
      var p=Math.min(1,(ts-start)/dur),e=p*(2-p);
      el.textContent=Math.round(t*e)+sfx;
      if(p<1)requestAnimationFrame(step);else el.textContent=t+sfx;
    }
    requestAnimationFrame(step);
  });
}
function opts(values,cur){
  return values.map(function(v){return '<option value="'+esc(v.v)+'"'+(cur===v.v?' selected':'')+'>'+esc(v.l)+'</option>'}).join('');
}
function filtersHtml(){
  var pub=L.published();
  var types=[{v:'all',l:'كل الأنواع'}].concat(TYPES.map(function(t){return {v:t.k,l:t.l}}));
  var fields=[{v:'all',l:'كل المجالات'}];var seen={};
  pub.forEach(function(x){var f=x.field?String(x.field).split(/[،,]/)[0].trim():'';if(f&&!seen[f]){seen[f]=1;fields.push({v:f,l:f})}});
  var countries=[{v:'all',l:'كل الدول'}];var sc={};
  pub.forEach(function(x){if(x.country&&!sc[x.country]){sc[x.country]=1;countries.push({v:x.country,l:x.country})}});
  return '<div class="filters">'+
   '<select id="f-type" aria-label="النوع">'+opts(types,state.type)+'</select>'+
   '<select id="f-field" aria-label="المجال">'+opts(fields,state.field)+'</select>'+
   '<select id="f-country" aria-label="الدولة">'+opts(countries,state.country)+'</select>'+
  '</div>';
}
function filtered(){
  var q=state.q.trim().toLowerCase();
  var base=L.published();
  return base.filter(function(x){
    if(state.type!=='all'&&x.type!==state.type)return false;
    if(state.field!=='all'&&String(x.field||'').split(/[،,]/)[0].trim()!==state.field)return false;
    if(state.country!=='all'&&x.country!==state.country)return false;
    if(!q)return true;
    return (x.title+' '+x.org+' '+x.country+' '+x.field+' '+(x.desc||'')).toLowerCase().indexOf(q)>-1;
  });
}
function sectionHtml(title,sub,rows,extra){
  if(!rows.length)return '';
  return '<section class="sec2"><div class="sec2h"><h2>'+esc(title)+'</h2>'+(sub?'<span>'+esc(sub)+'</span>':'')+(extra||'')+'</div>'+gridHtml(rows)+'</section>';
}
function resultsHtml(){
  var rows=filtered();
  if(!rows.length)return '<div class="empty"><b>لا توجد فرص مطابقة</b>جرّب كلمة أخرى أو غيّر عوامل التصفية.</div>';
  return '<p class="cnt">'+rows.length+' فرصة</p><div class="grid2">'+rows.map(cardHtml).join('')+'</div>';
}
function sectionsHtml(){
  if(!L.published().length)return '<section class="sec2"><div class="sec2h"><h2>المكتبة</h2><span>فرص مُراجَعة على مصدرها الرسمي</span></div><div class="empty" style="background:#fff;border:1px dashed #C9B98A;border-radius:14px;padding:34px 18px;text-align:center;color:#6B6070;font-weight:700">لا توجد فرص منشورة بعد · أول ما تُنشر فرصة هتظهر هنا.</div></section>';
  var soon=L.soon(45).slice(0,6);
  var newest=L.published().slice().sort(function(a,b){return String(b.publishedAt).localeCompare(String(a.publishedAt))}).slice(0,6);
  var hot=L.published().slice().sort(function(a,b){return (b.views||0)-(a.views||0)}).slice(0,6);
  var feat=L.published().filter(function(x){return x.featured}).slice(0,6);
  return '<section class="sec2"><div class="sec2h"><h2>مواعيد قريبة</h2><span>فرص تقترب مواعيدها النهائية</span></div>'+(soon.length?gridHtml(soon):'<div class="empty">لا توجد مواعيد قريبة حاليًا.</div>')+'</section>'+
   '<section class="sec2"><div class="sec2h"><h2>أحدث الفرص</h2><span>أحدث ما أُضيف إلى المكتبة</span></div><div class="grid2">'+newest.map(cardHtml).join('')+'</div></section>'+
   (feat.length?'<section class="sec2"><div class="sec2h"><h2>فرص مميزة</h2><span>اختيار آمين المكتبة</span></div><div class="grid2">'+feat.map(cardHtml).join('')+'</div></section>':'')+
   '<section class="sec2"><div class="sec2h"><h2>الأكثر قراءة</h2><span>الأكثر اطلاعًا من الزوار</span></div><div class="grid2">'+hot.map(cardHtml).join('')+'</div></section>';
}
function renderLibrary(){
  var active=state.q||state.type!=='all'||state.field!=='all'||state.country!=='all';
  app.innerHTML=heroHtml()+'<div class="wrap">'+statsHtml()+filtersHtml()+(active?'<div id="body">'+resultsHtml()+'</div>':'<div id="body">'+sectionsHtml()+'</div>')+
   '<div class="rulebar">'+icoCheck()+'<span>تُراجع كل فرصة على مصدرها الرسمي قبل النشر · ١٠ نقاط لكل فرصة تُنشر</span></div>'+
   '</div>';
  var q=document.getElementById('q');
  q.addEventListener('input',function(){state.q=q.value;refresh(false)});
  document.getElementById('qgo').addEventListener('click',function(){state.q=q.value;refresh(true)});
  ['type','field','country'].forEach(function(k){
    var el=document.getElementById('f-'+k);
    if(el)el.addEventListener('change',function(){state[k]=el.value;refresh(true)});
  });
  animateCards();countUp();
  function refresh(anim){var act=state.q||state.type!=='all'||state.field!=='all'||state.country!=='all';var b=document.getElementById('body');b.innerHTML=act?resultsHtml():sectionsHtml();if(anim!==false)animateCards(b);}
}
function detailSections(x){
  var spec=(L.DSPEC&&L.DSPEC[x.type])||[],d=x.details||{};
  var order=['about','facts','money','cond','docs','steps','dates','contact'],out='';
  order.forEach(function(sec){
    var fs=spec.filter(function(f){return f.sect===sec}),body='';
    fs.forEach(function(f){
      var v=d[f.k];
      if(v==null||v===''||(Array.isArray(v)&&!v.length))v=L.NOTSTATED;
      if(Array.isArray(v))body+='<div class="mrow"><b>'+esc(f.l)+'</b><span>'+(v.length?v.map(function(i){return '<span class="dline">'+esc(i)+'</span>'}).join(''):esc(L.NOTSTATED))+'</span></div>';
      else body+='<div class="mrow"><b>'+esc(f.l)+'</b><span'+(v===L.NOTSTATED?' class="na"':'')+'>'+esc(v)+'</span></div>';
    });
    if(body)out+='<div class="dsec"><div class="dsech">'+esc(L.DSECT[sec]||sec)+'</div>'+body+'</div>';
  });
  return out;
}
function openItem(id){
  var x=L.byId(id);if(!x)return;
  x.views=(x.views||0)+1;L.save();
  if(window.__ATHAR_DB__&&window.__ATHAR_DB__.on&&window.__ATHAR_DB__.on())window.__ATHAR_DB__.view(id);
  document.getElementById('mt').textContent=x.title;
  var rows='';
  rows+='<div class="mrow"><b>النوع</b><span>'+esc(L.typeLabel(x.type))+'</span></div>';
  rows+='<div class="mrow"><b>الجهة</b><span>'+esc(x.org||L.hostOf(x.url))+'</span></div>';
  if(x.country)rows+='<div class="mrow"><b>الدولة</b><span>'+esc(x.country)+'</span></div>';
  if(x.field)rows+='<div class="mrow"><b>المجال</b><span>'+esc(x.field)+'</span></div>';
  if(x.mode)rows+='<div class="mrow"><b>المكان</b><span>'+esc(x.mode)+'</span></div>';
  if(hasDeadline(x))rows+='<div class="mrow"><b>آخر موعد</b><span>'+(x.deadline?esc(L.fmtDate(x.deadline)):'غير منشور على المصدر')+'</span></div>';
  var secs=detailSections(x);
  var ver='<div class="verify">'+(x.verifiedAt?'تم التحقق من المصدر الرسمي · آخر تحديث '+esc(L.ago(x.verifiedAt)):'لم يُتحقَّق بعد')+'</div>';
  var src='<div class="srcnote">راجع الشروط والمواعيد على الصفحة الرسمية قبل التقديم.<br><a href="'+esc(x.sourceUrl||x.url)+'" target="_blank" rel="noopener" dir="ltr">'+esc(x.sourceUrl||x.url)+'</a></div>';
  document.getElementById('mb').innerHTML=rows+secs+ver+src+'<div style="margin-top:14px"><a class="btn" href="'+esc(x.url)+'" target="_blank" rel="noopener">الانتقال إلى الفرصة</a></div>';
  document.getElementById('mv').classList.add('on');
}
function medal(i){
  var c=['#c9a227','#b9b3a6','#c08a5a'][i]||'';
  if(!c)return '<span class="rk">'+(i+1)+'</span>';
  return '<span class="medal" style="--mc:'+c+'"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="14" r="6.2" fill="'+c+'" opacity=".95"/><path d="M8 3l3 6M16 3l-3 6" stroke="'+c+'" stroke-width="2.2" stroke-linecap="round"/><text x="12" y="17" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fff" font-family="Cairo,sans-serif">'+(i+1)+'</text></svg></span>';
}
function renderLeaderboard(){
  var DBx=window.__ATHAR_DB__;
  if(DBx&&DBx.on&&DBx.on()){
    app.innerHTML='<section class="ph"><h1>ترتيب المساهمين</h1><p>يُحسب الترتيب من الفرص المنشورة فقط، لا من المقدَّمة. كل فرصة تُنشر = '+L.PTS+' نقاط.</p><small>ATHAR Contributors</small></section><div class="wrap"><div class="note">جارٍ التحميل…</div></div>';
    DBx.fetchContributors().then(function(c){
      var pub=L.published();
      var rows=(c||[]).map(function(p,i){return '<div class="lrow'+(i<3?' top'+(i+1):'')+'">'+medal(i)+'<span class="nm"><b>'+esc(p.name)+'</b><small>'+p.count+' فرصة منشورة</small></span><span class="pt"><b>'+p.points+'</b><small>نقطة</small></span></div>'}).join('');
      app.innerHTML='<section class="ph"><h1>ترتيب المساهمين</h1><p>يُحسب الترتيب من الفرص المنشورة فقط، لا من المقدَّمة. كل فرصة تُنشر = '+L.PTS+' نقاط.</p><small>ATHAR Contributors</small></section>'+
       '<div class="wrap"><div class="stats3"><div class="st3"><b data-n="'+pub.length+'">'+pub.length+'</b><span>فرصة منشورة</span></div><div class="st3"><b data-n="'+(c||[]).length+'">'+(c||[]).length+'</b><span>مساهم</span></div><div class="st3"><b data-n="'+((c||[]).reduce(function(a,b){return a+b.points},0))+'" data-plus="0">'+((c||[]).reduce(function(a,b){return a+b.points},0))+'</b><span>إجمالي النقاط</span></div></div>'+
       '<div class="lb">'+(rows||'<div class="empty"><b>لا يوجد مساهمون بعد</b>ستظهر هنا أول فرصة تُنشر.</div>')+'</div>'+
       '<div class="note">تُحتسب النقاط على الفرص المختلفة المنشورة، لا على كل تقديم. ولا تظهر وسيلة التواصل لأي زائر — للإدارة فقط.</div>'+
       '<div class="cta"><a class="btn" href="#/submit">أضف فرصة وابدأ بجمع النقاط</a><a class="btn ghost" href="#/">رجوع للمكتبة</a></div></div>';
      var lb=app.querySelector('.lb');if(lb&&!RM)lb.classList.add('anim');
      countUp();
    }).catch(function(){});
    return;
  }
  var c=L.contributors(),pub=L.published();
  var rows=c.map(function(p,i){
    return '<div class="lrow'+(i<3?' top'+(i+1):'')+'">'+medal(i)+'<span class="nm"><b>'+esc(p.name)+'</b><small>'+p.count+' فرصة منشورة</small></span><span class="pt"><b>'+p.points+'</b><small>نقطة</small></span></div>';
  }).join('');
  app.innerHTML='<section class="ph"><h1>ترتيب المساهمين</h1><p>يُحسب الترتيب من الفرص المنشورة فقط، لا من المقدَّمة. كل فرصة تُنشر = '+L.PTS+' نقاط.</p><small>ATHAR Contributors</small></section>'+
   '<div class="wrap"><div class="stats3"><div class="st3"><b data-n="'+pub.length+'">'+pub.length+'</b><span>فرصة منشورة</span></div><div class="st3"><b data-n="'+c.length+'">'+c.length+'</b><span>مساهم</span></div><div class="st3"><b data-n="'+(c.reduce(function(a,b){return a+b.points},0))+'" data-plus="0">'+(c.reduce(function(a,b){return a+b.points},0))+'</b><span>إجمالي النقاط</span></div></div>'+
   '<div class="lb">'+(rows||'<div class="empty"><b>لا يوجد مساهمون بعد</b>ستظهر هنا أول فرصة تُنشر.</div>')+'</div>'+
   '<div class="note">تُحتسب النقاط على الفرص المختلفة المنشورة، لا على كل تقديم. ولا تظهر وسيلة التواصل لأي زائر — للإدارة فقط.</div>'+
   '<div class="cta"><a class="btn" href="#/submit">أضف فرصة وابدأ بجمع النقاط</a><a class="btn ghost" href="#/">رجوع للمكتبة</a></div></div>';
  var lb=app.querySelector('.lb');if(lb&&!RM)lb.classList.add('anim');
  countUp();
}
window.__ATHAR_VIEWS__={renderLibrary:renderLibrary,renderLeaderboard:renderLeaderboard,openItem:openItem};
document.addEventListener('click',function(e){
  var o=e.target.closest('[data-open]');if(o){openItem(o.getAttribute('data-open'))}
  if(e.target.closest('#mx')){document.getElementById('mv').classList.remove('on')}
  if(e.target.id==='mv'){e.target.classList.remove('on')}
});
document.addEventListener('keydown',function(e){if(e.key==='Escape')document.getElementById('mv').classList.remove('on')});
})();
(function(){
'use strict';
var L=window.__ATHAR_LIB__,DB=window.__ATHAR_DB__||{on:function(){return false}},esc=L.esc,app=document.getElementById('app'),V=window.__ATHAR_VIEWS__;
var lastContact='';

function jump(el){try{el.scrollIntoView({behavior:'smooth',block:'center'})}catch(e){}}
function fieldHtml(id,label,inner,hint,req){
  return '<div class="fld" id="w-'+id+'"><label for="'+id+'">'+label+(req?' <span>*</span>':' <span>(اختياري)</span>')+'</label>'+inner+(hint?'<div class="hint">'+hint+'</div>':'')+'<div class="emsg"></div></div>';
}
function typeOptions(){
  return L.TYPES.map(function(t){return '<option value="'+t.k+'">'+esc(t.l)+'</option>'}).join('');
}
function renderSubmit(){
  app.innerHTML=
  '<section class="ph"><h1>أضف فرصة للمكتبة</h1><p>أرسل الفرصة من مصدرها الرسمي، ويراجعها أمين المكتبة قبل نشرها باسمك.</p><small>ATHAR Opportunity Library</small></section>'+
  '<div class="wrap">'+
  '<div id="sub-msg"></div>'+
  '<form class="form" id="sf" novalidate>'+
    fieldHtml('f-type','نوع الفرصة','<select id="f-type"><option value="">اختر النوع</option>'+typeOptions()+'</select>','يُحدَّد النوع أولًا، فتظهر بعده الحقول الخاصة به.',true)+
    '<div id="typeblock"></div>'+
    '<div class="two">'+
      fieldHtml('f-title','اسم الفرصة','<input id="f-title" type="text" maxlength="160" placeholder="مثال: منحة إيراسموس موندوس - ماجستير">','اكتب الاسم كما هو على الصفحة الرسمية.',true)+
    '</div>'+
    fieldHtml('f-url','رابط المصدر الرسمي','<input id="f-url" type="url" inputmode="url" dir="ltr" placeholder="https://..." >','يجب أن يكون رابط الصفحة الرسمية للجهة المانحة، لا منشورًا أو صفحة وسيطة.',true)+
    fieldHtml('f-desc','تفاصيل أو وصف','<textarea id="f-desc" maxlength="400" placeholder="اكتب سطرين عن الفرصة: التمويل والشروط والفئة المستهدفة..."></textarea>','يظهر تحت العنوان على البطاقة.',true)+
    '<div class="sec" style="margin:18px 0 4px"><h2 style="font-size:16px">بياناتك</h2><span class="sub">تظهر للإدارة فقط</span></div>'+
    '<div class="two">'+
      fieldHtml('f-name','الاسم','<input id="f-name" type="text" maxlength="60" placeholder="اسمك كما يظهر على البطاقة">','',true)+
      fieldHtml('f-contact','وسيلة تواصل','<input id="f-contact" type="text" maxlength="80" dir="ltr" placeholder="البريد الإلكتروني أو رقم واتساب">','',true)+
    '</div>'+
    '<div class="fld" style="margin-top:22px"><label>الظهور للزوار</label><div style="display:flex;flex-direction:column;gap:10px;margin-top:6px">'+
      '<label style="display:flex;gap:8px;align-items:center;font-weight:600;font-size:14px"><input type="radio" name="anon" id="f-anon0" value="0" checked style="width:auto"> <span>يظهر اسمي على الفرصة وفي الترتيب</span></label>'+
      '<label style="display:flex;gap:8px;align-items:center;font-weight:600;font-size:14px"><input type="radio" name="anon" id="f-anon1" value="1" style="width:auto"> <span>يظهر «مساهم مجهول»</span></label>'+
    '</div><div class="hint">وسيلة تواصلك للإدارة فقط.</div></div>'+
    '<div class="note" style="margin:18px 0 12px">بالضغط على «إرسال الفرصة» توافق على مراجعة الفرصة على مصدرها الرسمي ونشرها باسمك عند التأكد.</div>'+
    '<button class="btn" type="submit" id="sfb" style="width:100%">إرسال الفرصة</button>'+
  '</form>'+
  '<div class="form" id="track">'+
    '<div class="sec" style="margin:0 0 8px"><h2 style="font-size:16px">تابع فرصك</h2><span class="sub">تابع حالة كل فرصة أرسلتها</span></div>'+'<p style="margin:0 0 8px;font-size:13px;color:#6B6070;line-height:1.7">اكتب اسمك أو وسيلة التواصل التي استخدمتها، لعرض كل فرصة أرسلتها وحالتها وآخر تحديث.</p>'+
    '<div style="display:flex;flex-direction:column;gap:8px"><input id="t-contact" type="text" placeholder="رقم الهاتف أو البريد الذي أرسلت به" style="width:100%;padding:12px 14px;border:1px solid #DDD3BB;border-radius:12px;font:inherit;font-size:15px;background:#fffdf8"><div style="display:flex;gap:8px;flex-wrap:wrap"><input id="t-code" type="text" maxlength="12" dir="ltr" placeholder="ATH-XXXXX" style="flex:1 1 160px;padding:12px 14px;border:1px solid #DDD3BB;border-radius:12px;font:inherit;font-size:15px;background:#fffdf8;text-transform:uppercase"><button class="btn ghost" type="button" id="tb">عرض</button></div></div>'+
    '<div id="t-out" style="margin-top:12px"></div>'+
  '</div>'+
  '</div>';
  var sf=document.getElementById('sf');
  sf.addEventListener('submit',function(e){e.preventDefault();submitForm()});
  document.getElementById('f-type').addEventListener('change',renderTypeBlock);
  renderTypeBlock();
  document.getElementById('tb').addEventListener('click',function(){showTrack(document.getElementById('t-contact').value,document.getElementById('t-code').value)});
  if(lastContact){document.getElementById('t-contact').value=lastContact}
}
function setErr(id,msg){
  var w=document.getElementById('w-'+id);if(!w)return;
  if(msg){w.classList.add('err');w.querySelector('.emsg').textContent=msg}else{w.classList.remove('err')}
}
function typeSpec(type){
  var arr=(L.TSPEC&&L.TSPEC[type])||[];
  return arr.map(function(f){return {k:f.k,l:f.l,t:f.t,o:f.o||[],ph:f.ph||''}});
}
function typeFieldInner(f){
  if(f.t==='select')return '<select id="tf-'+f.k+'"><option value="">اختر</option>'+f.o.map(function(v){return '<option value="'+esc(v)+'">'+esc(v)+'</option>'}).join('')+'</select>';
  if(f.t==='date')return '<input id="tf-'+f.k+'" type="date">';
  return '<input id="tf-'+f.k+'" type="text" maxlength="80" placeholder="'+esc(f.ph)+'">';
}
var PH={scholarship:{t:'مثال: منحة إيراسموس موندوس - ماجستير'},course:{t:'مثال: مقدمة في تحليل البيانات — كورسيرا'},training:{t:'مثال: تدريب صيفي في هندسة البرمجيات'},competition:{t:'مثال: هاكاثون الذكاء الاصطناعي 2027'},volunteering:{t:'مثال: التطوّع في مستشفى 57357'},forum:{t:'مثال: منتدى شباب العالم 2027'}};
function renderTypeBlock(){
  var box=document.getElementById('typeblock');if(!box)return;
  var type=document.getElementById('f-type').value;
  var ph=PH[type]||{t:'اكتب اسم الفرصة كما هو على الصفحة الرسمية'};
  var ti=document.getElementById('f-title');
  if(ti)ti.setAttribute('placeholder',ph.t);

  var spec=typeSpec(type);
  if(!spec.length){box.innerHTML='<div class="note" style="margin:0 0 4px">اختر نوع الفرصة أولًا لتظهر الحقول الخاصة به.</div>';return}
  box.innerHTML='<div class="sec" style="margin:6px 0 4px"><h2 style="font-size:15px">حقول «'+esc(L.typeLabel(type))+'»</h2><span class="sub">خاصة بهذا النوع</span></div>'+spec.map(function(f){
    return fieldHtml('tf-'+f.k,f.l,typeFieldInner(f),'',true);
  }).join('');
}
function showSubmitted(v,code){
  document.getElementById('sub-msg').innerHTML='<div class="okbox"><div class="ic" style="color:#3d5c2c">'+'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>'+'</div><h3>تم إرسال الفرصة</h3><p>سيراجعها أمين المكتبة على المصدر الرسمي. وإذا تأكدت تُنشر في المكتبة '+(v.anon?'من دون اسمك (مساهم مجهول)':'باسم «'+esc(v.name)+'»')+' وتحصل على '+L.PTS+' نقاط، وإلا يصلك سبب الرفض.</p>'+
    '<div style="margin:12px 0 4px;padding:12px 14px;border:1px dashed #c9b98d;border-radius:12px;background:#fdf8ea;text-align:center"><div style="font-size:12.5px;font-weight:800;color:#6B6070;margin-bottom:6px">كود المتابعة — احفظه الآن</div><div style="font-family:monospace;font-size:26px;font-weight:800;letter-spacing:3px;direction:ltr">'+esc(code)+'</div><div style="font-size:12px;color:#6B6070;margin-top:6px;line-height:1.7">هذا الكود الوحيد الذي يفتح متابعة فرصك. لن يظهر لك مرة أخرى، ولا يراه أحد غيرك.</div></div>'+
    '<div style="margin-top:14px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><a class="btn" href="#/">العودة إلى المكتبة</a><button class="btn ghost" type="button" id="again">إضافة فرصة أخرى</button></div></div>';
  jump(document.getElementById('sub-msg'));
  var ag=document.getElementById('again');if(ag)ag.addEventListener('click',function(){document.getElementById('sub-msg').innerHTML='';document.getElementById('sf').reset();renderTypeBlock();window.scrollTo({top:0,behavior:'smooth'})});
}
function submitForm(){
  var v={
    type:document.getElementById('f-type').value,
    title:document.getElementById('f-title').value.trim(),
    url:document.getElementById('f-url').value.trim(),
    desc:document.getElementById('f-desc').value.trim(),
    name:document.getElementById('f-name').value.trim(),
    contact:document.getElementById('f-contact').value.trim(),
    anon:document.getElementById('f-anon1').checked
  };
  var spec=typeSpec(v.type),meta={};
  spec.forEach(function(f){var el=document.getElementById('tf-'+f.k);meta[f.k]=el?String(el.value||'').trim():''});
  v.meta=meta;
  var ok=true;
  ['f-type','f-title','f-url','f-desc','f-name','f-contact'].forEach(function(id){setErr(id,'')});
  spec.forEach(function(f){setErr('tf-'+f.k,'')});
  if(!v.type){setErr('f-type','اختر نوع الفرصة');ok=false}
  if(v.title.length<4){setErr('f-title','اكتب اسم الفرصة (٤ حروف على الأقل)');ok=false}
  if(!/^https?:\/\/[^\s.]+\.[^\s]{2,}/i.test(v.url)){setErr('f-url','يجب أن يكون رابطًا كاملًا يبدأ بـ http أو https');ok=false}
  if(v.desc.length<10){setErr('f-desc','اكتب تفاصيل أو وصف للفرصة (١٠ حروف على الأقل)');ok=false}
  if(!spec.length){setErr('f-type','اختر نوع الفرصة أولًا');ok=false}
  spec.forEach(function(f){if(!meta[f.k]){setErr('tf-'+f.k,'هذا الحقل مطلوب');ok=false}});
  if(v.name.length<3){setErr('f-name','اكتب اسمك');ok=false}
  var isMail=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.contact);
  var isPhone=/^\+?[\d\s\-()]{8,}$/.test(v.contact)&&v.contact.replace(/\D/g,'').length>=8;
  if(!isMail&&!isPhone){setErr('f-contact','اكتب بريدًا إلكترونيًا صحيحًا أو رقم واتساب');ok=false}
  if(!ok){document.getElementById('sub-msg').innerHTML='';return}
  var dup=L.dupOf(v.title,v.url,null);
  if(dup){
    document.getElementById('sub-msg').innerHTML='<div class="alert bad"><b>هذه الفرصة موجودة بالفعل</b>وُجدت فرصة بالرابط نفسه أو بالاسم نفسه في المكتبة: «'+esc(dup.title)+'». حالتها الآن '+esc(L.STL[dup.status])+'. وإذا كانت لديك فرصة أخرى فأرسلها من هنا.</div>';
    jump(document.getElementById('sub-msg'));
    return;
  }
  var meta=v.meta||{};
  var orgName0=meta.org||meta.platform||L.hostOf(v.url);
  if(DB.on()){
    var sfb=document.getElementById('sfb');
    if(sfb){sfb.disabled=true;sfb.textContent='جارٍ الإرسال...'}
    DB.submit({type:v.type,title:v.title,url:v.url,desc:v.desc,country:meta.country||meta.place||'',deadline:meta.deadline||'',field:meta.field||'',meta:meta,name:v.name,contact:v.contact,anon:!!v.anon,org:orgName0})
      .then(function(res){
        if(sfb){sfb.disabled=false;sfb.textContent='إرسال الفرصة'}
        showSubmitted(v,(res&&res.code)||'');
        DB.fetchPublished(true);
      })
      .catch(function(e){
        if(sfb){sfb.disabled=false;sfb.textContent='إرسال الفرصة'}
        document.getElementById('sub-msg').innerHTML='<div class="alert bad"><b>لم تُرسل الفرصة</b>'+esc(DB.errText(e))+'</div>';
        jump(document.getElementById('sub-msg'));
      });
    return;
  }
  var db=L.load();
  var code=L.newCode();var dbx=L.items();while(dbx.some(function(y){return y.code===code}))code=L.newCode();
  var orgName=meta.org||meta.platform||L.hostOf(v.url);
  var item={id:L.uid(),type:v.type,title:v.title,org:orgName,url:v.url,country:meta.country||meta.place||'',deadline:meta.deadline||'',field:meta.field||'',desc:v.desc,views:0,mode:meta.mode||'',funding:meta.funding||'',paid:meta.paid||'',cert:meta.cert||'',level:meta.level||'',lang:meta.lang||'',meta:meta,code:code,submitter:{name:v.name,contact:v.contact},anon:!!v.anon,submittedAt:new Date().toISOString(),status:'new',reviewedAt:'',publishedAt:'',reason:''};
  db.items.push(item);L.save();
  lastContact=v.contact;
  document.getElementById('sf').reset();renderTypeBlock();
  showSubmitted(v,item.code);
  var tc=document.getElementById('t-code');if(tc)tc.value=item.code;
  var tn=document.getElementById('t-contact');if(tn)tn.value=v.contact;
  showTrack(v.contact,item.code);
}
function showTrack(q,code){
  var out=document.getElementById('t-out');if(!out)return;
  var raw=String(q||'').trim(), cd=String(code||'').trim().toUpperCase();
  if(!raw&&!cd){out.innerHTML='<div class="note">أدخل رقمك وكود المتابعة لعرض حالة فرصك.</div>';return}
  if(DB.on()){
    out.innerHTML='<div class="note">جارٍ البحث…</div>';
    DB.track(raw,cd).then(function(rows){
      if(!rows||!rows.length){out.innerHTML='<div class="note">لا توجد بيانات مطابقة. تأكد من الرقم وكود المتابعة ثم أعد المحاولة.</div>';return}
      var st={new:0,approved:0,rejected:0};rows.forEach(function(r){st[r.status]=(st[r.status]||0)+1});
      var head='<div class="alert ok" style="margin:0 0 10px"><b>عندك '+rows.length+' فرصة</b>'+st.new+' قيد المراجعة · '+st.approved+' منشورة · '+st.rejected+' مرفوضة</div>';
      out.innerHTML=head+rows.map(function(r){
        var last=r.status==='new'?r.submitted_at:(r.published_at||r.submitted_at);
        var link=r.status==='approved'?'<button class="btn sm ghost" data-open="'+esc(r.id)+'">عرض البطاقة</button>':'';
        var why=r.status==='rejected'&&r.reason?'<div style="font-size:12.5px;color:#8d2f3f;margin-top:6px;line-height:1.7">سبب الرفض: '+esc(r.reason)+'</div>':'';
        return '<div class="trow2"><div style="flex:1;min-width:0"><b style="display:block;font-size:14px;line-height:1.5">'+esc(r.title)+'</b><small>قُدِّمت '+esc(L.ago(r.submitted_at))+' · آخر تحديث '+esc(L.ago(last))+'</small><div style="margin-top:6px"><span class="st '+r.status+'">'+esc(L.STL[r.status])+'</span> '+link+'</div>'+why+'</div></div>';
      }).join('');
    }).catch(function(e){out.innerHTML='<div class="note">'+esc(DB.errText(e))+'</div>'});
    return;
  }
  var k=L.normContact(raw);
  var mine=(k&&cd)?L.items().filter(function(x){
    return L.normContact(x.submitter.contact)===k && String(x.code||'').toUpperCase()===cd;
  }).sort(function(a,b){return String(b.submittedAt).localeCompare(String(a.submittedAt))}):[];
  if(!mine.length){out.innerHTML='<div class="note">لا توجد بيانات مطابقة. تأكد من الرقم وكود المتابعة ثم أعد المحاولة.</div>';return}
  var st={new:0,approved:0,rejected:0};mine.forEach(function(x){st[x.status]++});
  var head='<div class="alert ok" style="margin:0 0 10px"><b>عندك '+mine.length+' فرصة</b>'+st.new+' قيد المراجعة · '+st.approved+' منشورة · '+st.rejected+' مرفوضة</div>';
  var rows=mine.map(function(x){
    var last=x.status==='new'?x.submittedAt:(x.reviewedAt||x.publishedAt||x.submittedAt);
    var link=x.status==='approved'?'<button class="btn sm ghost" data-open="'+esc(x.id)+'">عرض البطاقة</button>':'';
    var why=x.status==='rejected'&&x.reason?'<div style="font-size:12.5px;color:#8d2f3f;margin-top:6px;line-height:1.7">سبب الرفض: '+esc(x.reason)+'</div>':'';
    return '<div class="trow2"><div style="flex:1;min-width:0"><b style="display:block;font-size:14px;line-height:1.5">'+esc(x.title)+'</b><small>قُدِّمت '+esc(L.ago(x.submittedAt))+' · آخر تحديث '+esc(L.ago(last))+' · <span style="font-family:monospace;direction:ltr">'+esc(x.code||'')+'</span></small>'+
      '<div style="margin-top:6px"><span class="st '+x.status+'">'+esc(L.STL[x.status])+'</span> '+link+'</div>'+why+'</div></div>';
  }).join('');
  out.innerHTML=head+rows;
}

function renderTrack(){
  app.innerHTML='<section class="ph"><h1>تابع فرصك</h1><p>لمعرفة حالة كل فرصة أرسلتها، أدخل الرقم الذي أرسلت به وكود المتابعة الذي ظهر لك بعد الإرسال.</p><small>ATHAR Opportunity Library</small></section>'+
  '<div class="wrap"><div class="form">'+
    '<div style="display:flex;flex-direction:column;gap:8px"><input id="t-contact" type="text" placeholder="رقم الهاتف أو البريد الذي أرسلت به" style="width:100%;padding:12px 14px;border:1px solid #DDD3BB;border-radius:12px;font:inherit;font-size:15px;background:#fffdf8"><div style="display:flex;gap:8px;flex-wrap:wrap"><input id="t-code" type="text" maxlength="12" dir="ltr" placeholder="ATH-XXXXX" style="flex:1 1 160px;padding:12px 14px;border:1px solid #DDD3BB;border-radius:12px;font:inherit;font-size:15px;background:#fffdf8;text-transform:uppercase"><button class="btn ghost" type="button" id="tb">عرض</button></div></div>'+
    '<div id="t-out" style="margin-top:12px"></div>'+
  '</div>'+
  '<div class="note">كود المتابعة يُصدر مرة واحدة عند إرسال الفرصة ويبقى ثابتًا. من دون مطابقة الرقم والكود لا تظهر أي بيانات.</div>'+
  '<div class="cta"><a class="btn" href="#/submit">أضف فرصة جديدة</a><a class="btn ghost" href="#/">رجوع للمكتبة</a></div>'+
  '</div>';
  document.getElementById('tb').addEventListener('click',function(){showTrack(document.getElementById('t-contact').value,document.getElementById('t-code').value)});
  if(lastContact){document.getElementById('t-contact').value=lastContact}
}
/* ---------- admin ---------- */
var adminTab='new',adminQ='';
function renderDash(){
  var all=L.items();
  var nw=all.filter(function(x){return x.status==='new'}).length;
  var ap=all.filter(function(x){return x.status==='approved'}).length;
  var rj=all.filter(function(x){return x.status==='rejected'}).length;
  var ft=all.filter(function(x){return x.featured}).length;
  var cr=L.contributors().length;
  app.innerHTML=
  '<section class="ph"><h1>لوحة التحكم</h1><p>مساحات مستقلة داخل لوحة التحكم: بيانات المنصة في مساحة، ومكتبة الفرص في مساحة خاصة بها.</p><small>ATHAR Dashboard</small></section>'+
  '<div class="wrap">'+
  '<div class="sec2" style="margin-top:0"><div class="sec2h"><h2>مكتبة الفرص</h2><span>مساحة مستقلة عن بيانات المنصة</span></div>'+
  '<div class="stats"><div class="stat"><b>'+nw+'</b><span>قيد المراجعة</span></div><div class="stat"><b>'+ap+'</b><span>منشورة</span></div><div class="stat"><b>'+rj+'</b><span>مرفوضة</span></div><div class="stat"><b>'+ft+'</b><span>مميزة</span></div><div class="stat"><b>'+cr+'</b><span>مساهمون</span></div></div>'+
  '<div class="cta" style="justify-content:flex-start"><a class="btn" href="#/admin">طابور المراجعة</a><a class="btn ghost" href="#/admin">الفرص المقدَّمة وحالتها</a><a class="btn ghost" href="#/leaderboard">ترتيب المساهمين والنقاط</a><a class="btn ghost" href="#/track">البحث بالرقم والكود</a></div>'+
  '<div class="note">المكتبة مساحة منفصلة تمامًا عن بيانات المنصة الأساسية: تقديم الفرص، مراجعتها، تمييزها، نقاط المساهمين، والبحث برقم أو كود.</div></div>'+
  '<div class="sec2"><div class="sec2h"><h2>بيانات المنصة</h2><span>منفصلة عن المكتبة</span></div>'+
  '<div class="stats"><div class="stat"><b>—</b><span>زيارات المنصة</span></div><div class="stat"><b>—</b><span>المنح</span></div><div class="stat"><b>—</b><span>الكورسات</span></div></div>'+
  '<div class="note">هذه المساحة مخصّصة لبيانات أثر الأساسية، ولا تتأثر ببيانات مكتبة الفرص. الأرقام تظهر بعد الربط بالنسخة الحقيقية.</div></div>'+
  '</div>';
}

var enrichId=null;
function dval(x,k){var d=x.details||{};var v=d[k];if(v==null)return '';return Array.isArray(v)?v.join('\n'):String(v)}
function missingCount(x){
  var spec=(L.DSPEC&&L.DSPEC[x.type])||[],d=x.details||{},n=0;
  spec.forEach(function(f){var v=d[f.k];if(v==null||v===''||(Array.isArray(v)&&!v.length))n++});
  return {n:n,total:spec.length};
}
function renderEnrich(id){
  var x=L.byId(id);
  if(!x){app.innerHTML='<div class="wrap"><div class="empty"><b>الفرصة غير موجودة</b><a href="#/admin">رجوع للمراجعة</a></div></div>';return}
  enrichId=id;
  var spec=(L.DSPEC&&L.DSPEC[x.type])||[],secs=['about','facts','money','cond','docs','steps','dates','contact'];
  var mc=missingCount(x);
  var body='';
  secs.forEach(function(sec){
    var fs=spec.filter(function(f){return f.sect===sec});
    if(!fs.length)return;
    body+='<div class="esec"><div class="esech">'+esc(L.DSECT[sec]||sec)+'</div>';
    fs.forEach(function(f){
      var v=dval(x,f.k),isList=f.t==='list';
      body+='<div class="efld" data-k="'+esc(f.k)+'">'+
        '<label for="ef-'+esc(f.k)+'">'+esc(f.l)+'</label>'+
        (isList?'<textarea id="ef-'+esc(f.k)+'" data-k="'+esc(f.k)+'" rows="3" placeholder="كل بند في سطر">'+esc(v)+'</textarea>':'<input id="ef-'+esc(f.k)+'" data-k="'+esc(f.k)+'" type="text" value="'+esc(v)+'"'+(f.t==='date'?' inputmode="numeric" placeholder="YYYY-MM-DD"':'')+'>')+
        '<button class="nabtn'+(v===L.NOTSTATED?' on':'')+'" type="button" data-na="'+esc(f.k)+'">غير مذكور</button>'+
      '</div>';
    });
    body+='</div>';
  });
  app.innerHTML=
  '<section class="ph"><div style="margin-bottom:8px"><a class="btn ghost sm" href="#/admin">طابور المراجعة ‹</a></div><h1>إثراء وتحقّق</h1><p>املأ تفاصيل الفرصة من مصدرها الرسمي. أي حقل مش مذكور على المصدر اضغط «غير مذكور» — مفيش تخمين.</p><small>Librarian Enrichment</small></section>'+
  '<div class="wrap">'+
   '<div class="ecard">'+
    '<div class="ehead"><div><b>'+esc(x.title)+'</b><div class="esub">'+esc(L.typeLabel(x.type))+' · أضافها '+esc(x.anon?'مساهم مجهول':x.submitter.name)+' · '+esc(L.ago(x.submittedAt))+'</div></div>'+
     '<a class="btn ghost sm" href="'+esc(x.url)+'" target="_blank" rel="noopener">افتح المصدر</a></div>'+
    '<div class="emiss" id="emiss">'+(mc.n?('ناقص '+mc.n+' من '+mc.total+' حقل'):'كل الحقول اتغطّت ✓')+'</div>'+
    '<div class="efld" data-k="__src"><label for="ef-src">رابط المصدر الرسمي</label><input id="ef-src" type="url" dir="ltr" value="'+esc(x.sourceUrl||x.url)+'"><span></span></div>'+
    body+
    '<div class="eacts"><button class="btn" type="button" id="esave">حفظ (Ctrl+Enter)</button><button class="btn ghost" type="button" id="esavenext">حفظ والتالي</button><button class="btn ghost" type="button" id="eapprove">حفظ وقبول ونشر</button></div>'+
    '<div class="enote">اختصارات: Enter ينقلك للحقل اللي بعده · Ctrl+Enter يحفظ.</div>'+
   '</div>'+
  '</div>';
  wireEnrich(x);
}
function collectEnrich(){
  var out={},src='';
  document.querySelectorAll('#app .efld').forEach(function(w){
    var k=w.getAttribute('data-k'),el=w.querySelector('input,textarea');
    if(!k||!el)return;
    var v=el.value;
    if(k==='__src'){src=v.trim();return}
    var isList=el.tagName==='TEXTAREA';
    out[k]=isList?v.split('\n').map(function(s){return s.trim()}).filter(Boolean):v.trim();
  });
  return {details:out,source:src};
}
function saveEnrich(x,then){
  var c=collectEnrich();
  var doLocal=function(){
    var it=L.byId(x.id);if(it){it.details=c.details;it.sourceUrl=c.source;it.verifiedAt=new Date().toISOString();L.save()}
    if(then)then();else{L.toast('اتحفظ');renderEnrich(x.id)}
  };
  if(DB.on()){
    DB.enrich(x.id,c.details,c.source).then(function(){DB.fetchPublished(true);doLocal()}).catch(function(e){L.toast(DB.errText(e))});
  }else doLocal();
}
function nextPending(){
  var rows=L.items().filter(function(y){return y.status==='new'&&y.id!==enrichId});
  return rows.length?rows[0].id:null;
}
function wireEnrich(x){
  var inputs=[...document.querySelectorAll('#app .efld input,#app .efld textarea')];
  inputs.forEach(function(el,i){
    el.addEventListener('keydown',function(e){
      if(e.key==='Enter'&&!e.shiftKey&&el.tagName!=='TEXTAREA'){e.preventDefault();var nx=inputs[i+1];if(nx)nx.focus()}
      if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();saveEnrich(x)}
    });
  });
  document.querySelectorAll('#app [data-na]').forEach(function(b){
    b.addEventListener('click',function(){
      var k=b.getAttribute('data-na'),w=document.querySelector('#app .efld[data-k="'+k+'"]'),el=w.querySelector('input,textarea');
      var on=!b.classList.contains('on');
      b.classList.toggle('on',on);
      if(el){el.value=on?L.NOTSTATED:'';el.disabled=on}
      var c=collectEnrich(),spec=(L.DSPEC&&L.DSPEC[x.type])||[],n=0;
      spec.forEach(function(f){var v=c.details[f.k];if(v==null||v===''||(Array.isArray(v)&&!v.length))n++});
      var m=document.getElementById('emiss');if(m)m.textContent=n?('ناقص '+n+' من '+spec.length+' حقل'):'كل الحقول اتغطّت ✓';
    });
  });
  var s=document.getElementById('esave');if(s)s.addEventListener('click',function(){saveEnrich(x)});
  var sn=document.getElementById('esavenext');
  if(sn)sn.addEventListener('click',function(){saveEnrich(x,function(){var nx=nextPending();if(nx){location.hash='#/enrich/'+nx}else{L.toast('مفيش حاجة تانية في الطابور');location.hash='#/admin'}})});
  var ap=document.getElementById('eapprove');
  if(ap)ap.addEventListener('click',function(){
    saveEnrich(x,function(){
      if(DB.on()){DB.review(x.id,'approve','',L.PTS).then(function(){DB.fetchPublished(true);L.toast('اتنشرت · +'+L.PTS+' نقطة');var nx=nextPending();location.hash=nx?'#/enrich/'+nx:'#/admin'}).catch(function(e){L.toast(DB.errText(e))})}
      else{var it=L.byId(x.id);if(it){it.status='approved';it.reviewedAt=new Date().toISOString();it.publishedAt=it.reviewedAt;it.points=L.PTS;L.save()}L.toast('اتنشرت');location.hash='#/admin'}
    });
  });
  var f=inputs[0];if(f)f.focus();
}


function recoveryToken(){
  var h=location.hash||'';
  var m=/access_token=([^&]+)/.exec(h);
  return m?decodeURIComponent(m[1]):'';
}
function renderSetPassword(){
  var tok=recoveryToken();
  app.innerHTML='<section class="ph"><h1>تعيين كلمة المرور</h1><p>اختر كلمة مرور جديدة لحساب أمين المكتبة.</p><small>Librarian Access</small></section>'+
  '<div class="wrap"><div class="ecard" style="max-width:460px;margin:14px auto">'+
   (tok?'':'<div class="alert bad" style="margin-bottom:10px">الرابط غير صالح أو انتهت صلاحيته. اطلب رابطًا جديدًا.</div>')+
   '<div class="efld"><label for="sp1">كلمة المرور الجديدة</label><input id="sp1" type="password" dir="ltr" autocomplete="new-password"></div>'+
   '<div class="efld"><label for="sp2">تأكيد كلمة المرور</label><input id="sp2" type="password" dir="ltr" autocomplete="new-password"></div>'+
   '<div class="eacts"><button class="btn" type="button" id="sp-go"'+(tok?'':' disabled')+'>حفظ ودخول</button><a class="btn ghost" href="#/admin">دخول</a></div>'+
   '<div class="enote">٨ حروف على الأقل. كلمة المرور تروح لـSupabase مباشرة ومش بتتخزن في الصفحة.</div>'+
  '</div></div>';
  var b=document.getElementById('sp-go');if(!b)return;
  b.addEventListener('click',function(){
    var a=document.getElementById('sp1').value,c=document.getElementById('sp2').value;
    if(a.length<8){L.toast('٨ حروف على الأقل');return}
    if(a!==c){L.toast('كلمتا المرور غير متطابقتين');return}
    b.disabled=true;b.textContent='جارٍ الحفظ...';
    DB.setPassword(tok,a).then(function(){L.toast('اتحفظت كلمة المرور');location.hash='#/admin';route()}).catch(function(e){b.disabled=false;b.textContent='حفظ ودخول';L.toast(DB.errText(e))});
  });
  var f=document.getElementById('sp1');if(f)f.focus();
}

function loginHtml(msg){
  return '<section class="ph"><div style="margin-bottom:8px"><a class="btn ghost sm" href="#/">‹ المكتبة</a></div><h1>دخول أمين المكتبة</h1><p>طابور المراجعة محمي. سجّل الدخول بحساب أمين المكتبة لعرض الفرص المقدَّمة.</p><small>Librarian Access</small></section>'+
  '<div class="wrap"><div class="ecard" style="max-width:460px;margin:14px auto">'+
   (msg?'<div class="alert bad" style="margin-bottom:10px">'+esc(msg)+'</div>':'')+
   '<div class="efld"><label for="lg-email">البريد الإلكتروني</label><input id="lg-email" type="email" dir="ltr" autocomplete="username"></div>'+
   '<div class="efld"><label for="lg-pass">كلمة المرور</label><input id="lg-pass" type="password" dir="ltr" autocomplete="current-password"></div>'+
   '<div class="eacts"><button class="btn" type="button" id="lg-go">دخول</button><a class="btn ghost" href="#/">رجوع للمكتبة</a></div>'+
   '<div class="enote">الحساب مخصص لأمين المكتبة فقط. كلمة المرور تروح لـSupabase مباشرة ومش بتتخزن في الصفحة.</div>'+
  '</div></div>';
}
function wireLogin(){
  var b=document.getElementById('lg-go');if(!b)return;
  var go=function(){
    var e=document.getElementById('lg-email').value.trim(),pw=document.getElementById('lg-pass').value;
    if(!e||!pw){L.toast('اكتب البريد وكلمة المرور');return}
    b.disabled=true;b.textContent='جارٍ الدخول...';
    DB.login(e,pw).then(function(){L.toast('أهلًا بك');renderAdmin()}).catch(function(err){b.disabled=false;b.textContent='دخول';renderAdmin();document.getElementById('app').innerHTML=loginHtml(err&&err.status===400?'البريد أو كلمة المرور غير صحيحة':'تعذّر تسجيل الدخول الآن')});
  };
  b.addEventListener('click',go);
  ['lg-email','lg-pass'].forEach(function(id){var el=document.getElementById(id);if(el)el.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();go()}})});
  var f=document.getElementById('lg-email');if(f)f.focus();
}
function renderAdminRemote(){
  if(!DB.loggedIn()){app.innerHTML=loginHtml('');wireLogin();return}
  app.innerHTML='<section class="ph"><h1>طابور مراجعة المكتبة</h1><p>جارٍ تحميل التقديمات…</p></section><div class="wrap"><div class="note">تحميل…</div></div>';
  DB.reviewQueue().then(function(rows){
    var nw=rows.filter(function(x){return x.status==='new'}).length;
    var body=rows.length?rows.map(qHtml).join(''):'<div class="empty"><b>لا يوجد شيء في الطابور</b>كل التقديمات اتراجعت.</div>';
    app.innerHTML='<section class="ph"><div style="margin-bottom:8px"><a class="btn ghost sm" href="#/">‹ المكتبة</a></div><h1>طابور مراجعة المكتبة</h1><p>تُراجع كل فرصة مقدَّمة هنا على مصدرها المصدري الرسمي، وتُثرى تفاصيلها قبل النشر.</p><small>Librarian Review</small></section>'+
     '<div class="wrap"><div class="stats"><div class="stat"><b>'+nw+'</b><span>في الطابور</span></div><div class="stat"><b>'+rows.length+'</b><span>إجمالي المقدَّم</span></div></div>'+
     '<div id="qout">'+body+'</div>'+
     '<div class="note">وسيلة التواصل تظهر هنا للإدارة فقط.<br><br><button class="btn ghost sm" type="button" id="lgout">تسجيل الخروج</button></div></div>';
    var o=document.getElementById('lgout');if(o)o.addEventListener('click',function(){DB.logout();renderAdmin()});
  }).catch(function(e){
    app.innerHTML=loginHtml(DB.errText(e));wireLogin();
  });
}
function renderAdmin(){
  if(DB.on&&DB.on())return renderAdminRemote();
  var all=L.items();
  var nw=all.filter(function(x){return x.status==='new'}).length;
  var ap=all.filter(function(x){return x.status==='approved'}).length;
  var rj=all.filter(function(x){return x.status==='rejected'}).length;
  var rows=all.filter(function(x){return adminTab==='all'?true:x.status===adminTab}).sort(function(a,b){return String(b.submittedAt).localeCompare(String(a.submittedAt))});
  if(adminQ){var qq=adminQ.trim().toLowerCase(),qk=L.normContact(qq);rows=rows.filter(function(x){return String(x.title||'').toLowerCase().indexOf(qq)>-1||String(x.code||'').toLowerCase().indexOf(qq)>-1||L.normContact(x.submitter.contact)===qk})}
  app.innerHTML=
  '<section class="ph"><div style="margin-bottom:8px"><a class="btn ghost sm" href="#/">‹ المكتبة</a></div><h1>طابور مراجعة المكتبة</h1><p>تُراجع كل فرصة مقدَّمة هنا على مصدرها الرسمي قبل النشر. القبول يعني نشرها كبطاقة في المكتبة باسم المُقدِّم.</p><small>Librarian Review</small></section>'+
  '<div class="wrap">'+
  '<div class="stats"><div class="stat"><b>'+nw+'</b><span>جديدة</span></div><div class="stat"><b>'+ap+'</b><span>مقبولة</span></div><div class="stat"><b>'+rj+'</b><span>مرفوضة</span></div></div>'+
  '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:0 0 10px"><input id="aq" type="text" placeholder="ابحث برقم المتقدم أو كود المتابعة أو اسم الفرصة" value="'+esc(adminQ)+'" style="flex:1 1 240px;padding:11px 13px;border:1px solid #DDD3BB;border-radius:12px;font:inherit;font-size:14px;background:#fffdf8"></div>'+
  '<div class="tabs">'+
    '<button class="tab'+(adminTab==='new'?' on':'')+'" data-at="new">جديدة ('+nw+')</button>'+
    '<button class="tab'+(adminTab==='approved'?' on':'')+'" data-at="approved">مقبولة ('+ap+')</button>'+
    '<button class="tab'+(adminTab==='rejected'?' on':'')+'" data-at="rejected">مرفوضة ('+rj+')</button>'+
    '<button class="tab'+(adminTab==='all'?' on':'')+'" data-at="all">الكل ('+all.length+')</button>'+
  '</div>'+
  '<div id="qout">'+(rows.length?rows.map(qHtml).join(''):'<div class="empty"><b>لا يوجد شيء هنا</b>قائمة المراجعة فارغة.</div>')+'</div>'+
  '<div class="note">تظهر وسيلة التواصل هنا للإدارة فقط. في النسخة النهائية ستكون هذه الصفحة خلف تسجيل دخول المدير عبر رابط مستقل.<br><br><button class="btn ghost sm" type="button" id="reset">إعادة ضبط البيانات التجريبية</button></div>'+
  '</div>';
  var rt=document.getElementById('reset');
  if(rt)rt.addEventListener('click',function(){try{localStorage.removeItem('athar_library_v2')}catch(e){}location.reload()});
  var aq=document.getElementById('aq');
  if(aq)aq.addEventListener('input',function(){adminQ=aq.value;var pos=aq.selectionStart;renderAdmin();var n=document.getElementById('aq');if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}}});
}
function qHtml(x){
  var dup=L.dupOf(x.title,x.url,x.id);
  var meta='<span class="tag">'+esc(L.typeLabel(x.type))+'</span>'+(x.country?'<span class="tag">'+esc(x.country)+'</span>':'')+(x.deadline?'<span class="tag dl">آخر موعد '+esc(L.fmtDate(x.deadline))+'</span>':'<span class="tag">بدون موعد</span>')+'<span class="tag">'+esc(L.ago(x.submittedAt))+'</span>';
  var acts='';
  if(x.status==='new'){
    acts='<div class="qacts"><a class="btn sm" href="#/enrich/'+esc(x.id)+'">إثراء وتحقّق</a><button class="btn sm ghost" data-act="approve" data-id="'+esc(x.id)+'">قبول مباشر</button><button class="btn sm danger" data-act="reject-open" data-id="'+esc(x.id)+'">رفض</button><a class="btn sm ghost" href="'+esc(x.url)+'" target="_blank" rel="noopener">افتح المصدر</a></div><div id="rj-'+esc(x.id)+'"></div>';
  }else if(x.status==='approved'){
    acts='<div class="qacts"><button class="btn sm ghost" data-act="feature" data-id="'+esc(x.id)+'">'+(x.featured?'شيل التمييز':'تمييز')+'</button><button class="btn sm ghost" data-act="unpublish" data-id="'+esc(x.id)+'">إلغاء النشر</button><a class="btn sm" href="#/" data-act="goto" data-id="'+esc(x.id)+'">عرضها في المكتبة</a></div>';
  }else{
    acts='<div class="qacts"><button class="btn sm ghost" data-act="reopen" data-id="'+esc(x.id)+'">إرجاع للمراجعة</button><a class="btn sm ghost" href="'+esc(x.url)+'" target="_blank" rel="noopener">افتح المصدر</a></div>';
  }
  return '<div class="q '+x.status+'">'+
   '<div class="qtop"><span class="st '+x.status+'">'+esc(L.STL[x.status])+'</span>'+(x.featured?'<span class="tag" style="background:#f6efdf;color:#8a6a1f;font-weight:800">مميزة</span>':'')+(x.anon?'<span class="tag">مجهول للزوار</span>':'')+(dup?'<span class="st rejected">مكررة؟ '+esc(dup.title.slice(0,28))+'…</span>':'')+'</div>'+
   '<h4>'+esc(x.title)+'</h4>'+
   '<div class="qmeta">'+meta+'</div>'+
   '<div class="src" style="font-size:11.5px;color:#8b7a94;direction:ltr;text-align:right;word-break:break-all">'+esc(x.url)+'</div>'+
   (x.desc?'<div style="font-size:13.5px;color:#4b3a52;margin-top:6px;line-height:1.7">'+esc(x.desc)+'</div>':'')+
   (x.status==='rejected'&&x.reason?'<div class="alert bad" style="margin:8px 0 0;padding:10px 12px;font-size:13px"><b>سبب الرفض</b>'+esc(x.reason)+'</div>':'')+
   '<div class="qsub"><b>كود المتابعة:</b> <span style="font-family:monospace;direction:ltr">'+esc(x.code||'—')+'</span> · <b>المُقدِّم:</b> '+esc(x.submitter.name)+' · <b>تواصل:</b> <span dir="ltr">'+esc(x.submitter.contact)+'</span></div>'+
   acts+
  '</div>';
}
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-at]');
  if(t){adminTab=t.getAttribute('data-at');renderAdmin();return}
  var a=e.target.closest('[data-act]');
  if(!a)return;
  var act=a.getAttribute('data-act'),id=a.getAttribute('data-id'),x=L.byId(id);
  if(DB.on()&&(act==='approve'||act==='reject'||act==='feature'||act==='unpublish')){
    var reasonR='';
    if(act==='reject'){var ta2=document.getElementById('rs-'+id);reasonR=ta2?ta2.value.trim():'';if(reasonR.length<5){L.toast('اكتب سبب الرفض أولًا');return}}
    var mapR={approve:'approve',reject:'reject',feature:'feature',unpublish:'unpublish'};
    DB.review(id,mapR[act],reasonR,L.PTS).then(function(){
      L.toast(act==='approve'?'نُشرت الفرصة · +'+L.PTS+' نقطة':(act==='reject'?'تم الرفض وسُجّل السبب':'تم التحديث'));
      DB.fetchPublished(true);renderAdmin();
    }).catch(function(e){L.toast(DB.errText(e))});
    return;
  }
  if(act==='goto'){e.preventDefault();location.hash='#/';setTimeout(function(){V.openItem(id)},120);return}
  if(!x)return;
  if(act==='approve'){
    var d=L.dupOf(x.title,x.url,x.id);
    if(d&&!confirm('توجد فرصة قريبة منها: '+d.title+' — هل تريد النشر على أي حال؟'))return;
    x.status='approved';x.reviewedAt=new Date().toISOString();x.publishedAt=x.reviewedAt;x.reason='';L.save();
    L.toast('نُشرت باسم '+x.submitter.name+' · +'+L.PTS+' نقطة');renderAdmin();return;
  }
  if(act==='reject-open'){
    var box=document.getElementById('rj-'+id);
    box.innerHTML='<textarea class="reason" id="rs-'+esc(id)+'" placeholder="اكتب سبب الرفض للمُقدِّم (مثال: الرابط غير رسمي، أو الموعد غير مطابق)"></textarea><div class="qacts"><button class="btn sm danger" data-act="reject" data-id="'+esc(id)+'">تأكيد الرفض</button><button class="btn sm ghost" data-act="cancel" data-id="'+esc(id)+'">إلغاء</button></div>';
    return;
  }
  if(act==='reject'){
    var ta=document.getElementById('rs-'+id);var reason=ta?ta.value.trim():'';
    if(reason.length<5){L.toast('اكتب سبب الرفض أولًا');return}
    x.status='rejected';x.reason=reason;x.reviewedAt=new Date().toISOString();L.save();
    L.toast('تم الرفض وسُجّل السبب');renderAdmin();return;
  }
  if(act==='cancel'){var b=document.getElementById('rj-'+id);if(b)b.innerHTML='';return}
  if(act==='feature'){x.featured=!x.featured;L.save();L.toast(x.featured?'أصبحت الفرصة مميزة':'أُزيل التمييز');renderAdmin();return}
  if(act==='unpublish'){x.status='new';x.publishedAt='';L.save();L.toast('أُزيلت من المكتبة وأُعيدت إلى المراجعة');renderAdmin();return}
  if(act==='reopen'){x.status='new';x.reason='';L.save();L.toast('أُعيدت إلى المراجعة');renderAdmin();return}
});

/* بديل onerror داخل HTML (ممنوع بـCSP): أي لوجو يفشل تحميله يتحول لحرف الجهة */
document.addEventListener('error',function(e){
  var t=e.target;
  if(t&&t.tagName==='IMG'&&t.getAttribute('data-fb')){var p=t.parentNode;if(p&&p.getAttribute('data-l')!=null){p.textContent=p.getAttribute('data-l')}}
},true);

/* ---------- router ---------- */
function route(){
  if(/access_token=/.test(location.hash||'')){renderSetPassword();return}
  var h=(location.hash||'#/').replace(/^#/,'');
  document.getElementById('mv').classList.remove('on');
  if(h.indexOf('/submit')===0){renderSubmit()}
  else if(h.indexOf('/track')===0){renderTrack()}
  else if(h.indexOf('/leaderboard')===0){V.renderLeaderboard()}
  else if(h.indexOf('/admin')===0){if(window.__ADMIN_ONLY__){renderAdmin()}else{location.replace('#/');return}}
  else if(h.indexOf('/dash')===0){if(window.__ADMIN_ONLY__){renderAdmin()}else{location.replace('#/');return}}
  else if(h.indexOf('/enrich')===0){if(window.__ADMIN_ONLY__){renderEnrich(h.split('/')[2]||'')}else{location.replace('#/');return}}
  else{if(window.__ADMIN_ONLY__){renderAdmin()}else{V.renderLibrary()}}
  var map={'/':'lib','/submit':'submit','/track':'track','/leaderboard':'board','/admin':'lib','/dash':'dash'};
  var key=map[h]||'lib';
  document.querySelectorAll('#subnav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('data-r')===key)});
  window.scrollTo(0,0);
  var mn=document.getElementById('mn'),dd=document.getElementById('dd');
  if(dd)dd.classList.remove('on');if(mn)mn.setAttribute('aria-expanded','false');
}
window.addEventListener('hashchange',route);
document.getElementById('mn').addEventListener('click',function(){
  var dd=document.getElementById('dd');dd.classList.toggle('on');this.setAttribute('aria-expanded',dd.classList.contains('on')?'true':'false');
});
window.__ATHAR_ROUTE__=route;
route();
if(DB.on&&DB.on()){
  DB.fetchPublished(true).then(function(items){DB.hydrate(items);route()}).catch(function(){});
}
})();