/* লোগো, ফেভিকন ও পেজ বদলের অ্যানিমেশন (সব পেজে একই) */
(function(){
var css='.logo,.core{background:url(logo.svg) center/contain no-repeat !important;color:transparent !important;font-size:0 !important;box-shadow:0 6px 16px rgba(7,26,69,.35) !important;border-radius:50% !important;box-shadow:0 6px 16px rgba(7,26,69,.35) !important}'
+'#pt{position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at 50% 40%,#0b2a6f,#050f2e);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;opacity:1;visibility:visible;transition:opacity .45s ease,visibility .45s}'
+'#pt.out{opacity:0;visibility:hidden;pointer-events:none}'
+'#pt img{width:104px;height:104px;animation:ptSpin 1.1s cubic-bezier(.2,.8,.2,1) both}'
+'#pt b{color:#fff;font-family:inherit;font-size:20px;letter-spacing:.5px;animation:ptUp .7s .15s both}'
+'#pt i{display:block;width:120px;height:3px;border-radius:3px;background:rgba(255,255,255,.18);overflow:hidden}'
+'#pt i:after{content:"";display:block;height:100%;width:40%;background:#f5b83d;animation:ptBar 1s ease-in-out infinite}'
+'@keyframes ptSpin{from{transform:scale(.4) rotate(-120deg);opacity:0}to{transform:none;opacity:1}}'
+'@keyframes ptUp{from{transform:translateY(12px);opacity:0}to{transform:none;opacity:1}}'
+'@keyframes ptBar{0%{margin-left:-40%}100%{margin-left:100%}}'
+'@media(prefers-reduced-motion:reduce){#pt,#pt *{animation:none !important;transition:none !important}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
if(!document.querySelector('link[rel=icon]')){var l=document.createElement('link');l.rel='icon';l.href='logo.svg';document.head.appendChild(l)}
var o=document.createElement('div');o.id='pt';o.innerHTML='<img src="logo.svg" alt=""><b>কমল কলি স্পোর্টিং ক্লাব</b><i></i>';
document.documentElement.appendChild(o);
window.ptGo=function(fn){var im=o.querySelector('img');o.style.transition='opacity .22s ease,visibility .22s';im.style.animation='none';void im.offsetWidth;im.style.animation='';o.className='';
 setTimeout(function(){try{fn()}catch(e){}setTimeout(function(){o.className='out';setTimeout(function(){o.style.transition=''},400)},420)},260)};

/* সব পেজে ক্লাবের ছবি ব্যাকগ্রাউন্ডে (অ্যাডমিন ও হিসাব প্যানেল বাদে) */
if(!/(admin|organization)\.html/.test(location.pathname)){
 var bs=document.createElement('style');
 bs.textContent='#bgp{position:fixed;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(244,247,252,.55),rgba(244,247,252,.35)),url(images/bg-colony.jpg) center/cover no-repeat;background-color:#dfe8f5}@media(max-aspect-ratio:1/1){#bgp{overflow:hidden;background:#dfe8f5}#bgp:before{content:"";position:absolute;inset:-24px;background:url(images/bg-colony.jpg) center/cover;filter:blur(16px);opacity:.55}#bgp:after{content:"";position:absolute;left:0;right:0;top:76px;height:75vw;background:url(images/bg-colony.jpg) center/100% auto no-repeat}}'
 +'section.s{background:rgba(255,255,255,.74) !important;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}'
 +'section.s.alt{background:rgba(238,244,252,.72) !important}'
 +'@media(max-aspect-ratio:1/1){section.s{background:rgba(255,255,255,.64) !important;-webkit-backdrop-filter:none;backdrop-filter:none}section.s.alt{background:rgba(238,244,252,.64) !important}}'
 +'@media print{#bgp{display:none}}';
 document.head.appendChild(bs);
 var bg=document.createElement('div');bg.id='bgp';
 function addBg(){document.body.insertBefore(bg,document.body.firstChild)}
 if(document.body)addBg();else document.addEventListener('DOMContentLoaded',addBg);
}
var shown=Date.now();
function hide(){var w=Math.max(0,700-(Date.now()-shown));setTimeout(function(){o.className='out'},w)}
if(document.readyState==='complete')hide();else window.addEventListener('load',hide);
setTimeout(hide,3000);
window.addEventListener('pageshow',function(e){if(e.persisted)o.className='out'});
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
 var h=a.getAttribute('href');if(!h||h.charAt(0)==='#'||a.target==='_blank'||a.hasAttribute('download')||/^(mailto:|tel:|javascript:|https?:|\/\/)/i.test(h))return;
 if(!/\.html?($|[?#])/i.test(h))return;
 e.preventDefault();o.className='';
 setTimeout(function(){location.href=h},520);
});
})();
/* ভাষা বদল (বাংলা/English) শুধু জনসাধারণের পাতায় */
if(!/(admin|organization|inbox|member|tournament-admin)\.html/.test(location.pathname)){var _l=document.createElement('script');_l.src='i18n.js?v=1';_l.defer=true;document.head.appendChild(_l)}
