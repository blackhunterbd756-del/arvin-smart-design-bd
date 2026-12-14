/* দিবস: নির্দিষ্ট তারিখের জাতীয় ও দলীয় দিবস নিজে নিজে সাইটে আসে। কমিটি চাইলে admin থেকে নিজের দিবস/সভা যোগ করতে পারে। */
(function(){
var MN=['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
var KIND={national:{n:'জাতীয় দিবস',c:'#0a7a4b,#0f9d63',e:'🇧🇩'},party:{n:'দলীয় দিবস',c:'#b8860b,#e0a526',e:'🌾'},mourn:{n:'স্মরণ ও শোক',c:'#37474f,#546e7a',e:'🕯️'},club:{n:'ক্লাবের কর্মসূচি',c:'#1565c0,#1e88e5',e:'📌'}};
var PR={
 national:['সকালে ক্লাব কার্যালয়ে জাতীয় পতাকা উত্তোলন','দিবসের তাৎপর্য নিয়ে সংক্ষিপ্ত আলোচনা সভা','শহীদদের স্মরণে দোয়া ও এক মিনিট নীরবতা','তরুণদের নিয়ে প্রীতি খেলা বা র‍্যালি'],
 party:['ক্লাব কার্যালয়ে আলোচনা সভা ও দোয়া মাহফিল','র‍্যালিতে অংশগ্রহণ','রক্তদান ও সেবামূলক কর্মসূচি'],
 mourn:['কালো ব্যাজ ধারণ ও এক মিনিট নীরবতা','কোরআনখানি ও দোয়া মাহফিল','স্মরণ সভা'],
 club:['সদস্যদের উপস্থিতি নিশ্চিত করুন']
};
var BASE=[
 {m:1,d:19,k:'party',t:'জিয়াউর রহমানের জন্মদিন',x:'বাংলাদেশের সাবেক রাষ্ট্রপতি ও বিএনপির প্রতিষ্ঠাতা জিয়াউর রহমানের জন্মদিন (১৯৩৬)।'},
 {m:2,d:21,k:'national',t:'শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস',x:'১৯৫২ সালের ভাষা আন্দোলনের শহীদদের স্মরণ। ভোর থেকে শহীদ বেদিতে পুষ্পস্তবক অর্পণ।'},
 {m:3,d:8,k:'national',t:'আন্তর্জাতিক নারী দিবস',x:'নারীর অধিকার ও সমঅংশগ্রহণের দিন।'},
 {m:3,d:25,k:'mourn',t:'গণহত্যা দিবস',x:'১৯৭১ সালের ২৫ মার্চ কালরাতে নিহত শহীদদের স্মরণ। রাত ৯টা থেকে ১ মিনিট প্রতীকী ব্ল্যাক আউট পালিত হয়।'},
 {m:3,d:26,k:'national',t:'স্বাধীনতা ও জাতীয় দিবস',x:'১৯৭১ সালের ২৬ মার্চ স্বাধীনতার ঘোষণার দিন। সরকারি ছুটি।'},
 {m:4,d:14,k:'national',t:'পহেলা বৈশাখ (বাংলা নববর্ষ)',x:'বাংলা নতুন বছরের প্রথম দিন।'},
 {m:5,d:1,k:'national',t:'মে দিবস (আন্তর্জাতিক শ্রমিক দিবস)',x:'শ্রমজীবী মানুষের অধিকার ও মর্যাদার দিন।'},
 {m:5,d:30,k:'party',t:'জিয়াউর রহমানের শাহাদাত বার্ষিকী',x:'১৯৮১ সালের ৩০ মে চট্টগ্রামে নিহত হন সাবেক রাষ্ট্রপতি জিয়াউর রহমান। বিএনপি দিনটি শাহাদাত বার্ষিকী হিসেবে পালন করে।'},
 {m:8,d:5,k:'national',t:'জুলাই গণঅভ্যুত্থান দিবস',x:'২০২৪ সালের জুলাই-আগস্টের গণঅভ্যুত্থানে শহীদ ও আহতদের স্মরণ।'},
 {m:8,d:12,k:'national',t:'আন্তর্জাতিক যুব দিবস',x:'তরুণদের অধিকার ও ভূমিকার দিন — আমাদের ক্লাবের জন্য বিশেষ দিন।'},
 {m:8,d:15,k:'party',t:'খালেদা জিয়ার জন্মদিন',x:'বিএনপির সাবেক চেয়ারপারসন ও সাবেক প্রধানমন্ত্রী বেগম খালেদা জিয়ার জন্মদিন।'},
 {m:9,d:1,k:'party',t:'বিএনপির প্রতিষ্ঠাবার্ষিকী',x:'১৯৭৮ সালের ১ সেপ্টেম্বর জিয়াউর রহমান বাংলাদেশ জাতীয়তাবাদী দল (বিএনপি) প্রতিষ্ঠা করেন।'},
 {m:11,d:7,k:'party',t:'জাতীয় বিপ্লব ও সংহতি দিবস',x:'১৯৭৫ সালের ৭ নভেম্বরের সিপাহি-জনতার অভ্যুত্থান স্মরণে বিএনপি দিনটি পালন করে।'},
 {m:12,d:10,k:'national',t:'আন্তর্জাতিক মানবাধিকার দিবস',x:'মানুষের মৌলিক অধিকার ও মর্যাদার দিন।'},
 {m:12,d:14,k:'mourn',t:'শহীদ বুদ্ধিজীবী দিবস',x:'১৯৭১ সালের মুক্তিযুদ্ধের শেষ দিকে নিহত বুদ্ধিজীবীদের স্মরণ। রায়েরবাজার ও মিরপুর বধ্যভূমিতে শ্রদ্ধা।'},
 {m:12,d:16,k:'national',t:'মহান বিজয় দিবস',x:'১৯৭১ সালের ১৬ ডিসেম্বর পাকিস্তানি বাহিনীর আত্মসমর্পণ ও বিজয়ের দিন। সরকারি ছুটি।'},
 {m:12,d:30,k:'mourn',t:'খালেদা জিয়ার মৃত্যুবার্ষিকী',x:'বিএনপির সাবেক চেয়ারপারসন ও সাবেক প্রধানমন্ত্রী বেগম খালেদা জিয়ার মৃত্যুবার্ষিকী।'}
];
function bn(n){return String(n).replace(/\d/g,function(c){return '০১২৩৪৫৬৭৮৯'[c]})}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
/* custom: [{date:'MM-DD' বা 'YYYY-MM-DD', title, kind, text, programs, time, place}] */
function all(custom){
 var out=BASE.map(function(b){return {m:b.m,d:b.d,y:0,k:b.k,t:b.t,x:b.x,p:PR[b.k],auto:1}});
 (Array.isArray(custom)?custom:[]).forEach(function(c){
  if(!c||typeof c!=='object'||!String(c.title||'').trim())return;
  var r=/^(?:(\d{4})-)?(\d\d)-(\d\d)$/.exec(String(c.date||'').trim());if(!r)return;
  var m=+r[2],d=+r[3];if(m<1||m>12||d<1||d>31)return;
  var k=KIND[c.kind]?c.kind:'club';
  var p=String(c.programs||'').split(/\n+/).map(function(s){return s.trim()}).filter(Boolean).slice(0,12);
  /* একই দিনের নিজস্ব তথ্য থাকলে (শিরোনাম মিললে) স্বয়ংক্রিয় দিবসের কর্মসূচি বদলে দেয় */
  var hit=null;if(!r[1])out.forEach(function(o){if(o.auto&&o.m===m&&o.d===d&&o.t===String(c.title).trim())hit=o});
  if(hit){if(p.length)hit.p=p;if(c.text)hit.x=String(c.text);hit.time=c.time;hit.place=c.place;return}
  out.push({m:m,d:d,y:r[1]?+r[1]:0,k:k,t:String(c.title).trim().slice(0,120),x:String(c.text||'').slice(0,600),p:p.length?p:PR[k],time:String(c.time||'').slice(0,60),place:String(c.place||'').slice(0,120),auto:0});
 });
 return out;
}
/* from থেকে n দিনের মধ্যের দিবস, কাছেরটা আগে */
function upcoming(custom,from,n){
 var f=new Date(from.getFullYear(),from.getMonth(),from.getDate()),res=[];
 all(custom).forEach(function(o){
  var y=f.getFullYear(),dt;
  if(o.y){dt=new Date(o.y,o.m-1,o.d)}else{dt=new Date(y,o.m-1,o.d);if(dt<f)dt=new Date(y+1,o.m-1,o.d)}
  var diff=Math.round((dt-f)/864e5);
  if(diff>=0&&diff<=n){var c={};for(var k in o)c[k]=o[k];c.when=dt;c.diff=diff;res.push(c)}
 });
 return res.sort(function(a,b){return a.diff-b.diff});
}
function card(o){
 var K=KIND[o.k]||KIND.club,c=K.c.split(','),lab=o.diff===0?'আজ':o.diff===1?'আগামীকাল':bn(o.diff)+' দিন পর';
 var pr=(o.p||[]).map(function(s){return '<li>'+esc(s)+'</li>'}).join('');
 return '<article class="dv'+(o.diff===0?' dvt':'')+'"><div class="dvh" style="background:linear-gradient(135deg,'+c[0]+','+c[1]+')"><span class="dve">'+K.e+'</span><div class="dvd"><b>'+bn(o.when.getDate())+'</b><small>'+MN[o.when.getMonth()]+(o.y?' '+bn(o.y):'')+'</small></div><span class="dvl">'+lab+'</span></div>'+
 '<div class="dvb"><span class="dvk">'+K.n+'</span><h3>'+esc(o.t)+'</h3>'+(o.x?'<p>'+esc(o.x)+'</p>':'')+
 (o.time||o.place?'<p class="dvm">'+(o.time?'🕒 '+esc(o.time):'')+(o.place?' 📍 '+esc(o.place):'')+'</p>':'')+
 (pr?'<details><summary>প্রস্তাবিত কর্মসূচি</summary><ul>'+pr+'</ul></details>':'')+'</div></article>';
}
var CSS='.dvg{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}.dv{background:#fff;border:1px solid #e3e8e5;border-radius:16px;overflow:hidden;box-shadow:0 4px 14px rgba(0,0,0,.05)}.dvt{box-shadow:0 0 0 3px #f5b83d,0 8px 22px rgba(0,0,0,.12)}.dvh{position:relative;display:flex;align-items:center;gap:12px;padding:16px;color:#fff}.dve{font-size:34px;line-height:1}.dvd b{font-size:34px;line-height:1;display:block}.dvd small{font-size:13px;opacity:.95}.dvl{margin-left:auto;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.5);padding:3px 10px;border-radius:99px;font-size:12px;font-weight:700;white-space:nowrap}.dvb{padding:14px 16px 16px}.dvb h3{margin:4px 0 6px;font-size:17px;line-height:1.35}.dvb p{margin:0 0 8px;font-size:14px;color:#44514b;line-height:1.6}.dvb .dvm{font-weight:600;color:#0a5a3a}.dvk{font-size:12px;font-weight:700;color:#0a7a4b;background:#e6f4ec;padding:2px 9px;border-radius:99px}.dvb details{margin-top:6px;font-size:14px}.dvb summary{cursor:pointer;font-weight:700;color:#0a5a3a}.dvb ul{margin:8px 0 0;padding-left:20px;line-height:1.7}';
window.KKdays={all:all,upcoming:upcoming,card:card,css:CSS,bn:bn,esc:esc,MN:MN,KIND:KIND};
})();
