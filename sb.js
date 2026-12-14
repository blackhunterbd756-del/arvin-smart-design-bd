/* Supabase সাহায্যকারী (লাইব্রেরি ছাড়া, সরাসরি fetch) */
(function(){
var C=window.KK_SB||{},url=String(C.url||'').replace(/\/+$/,''),key=C.key||'';
var ok=/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)&&!!key;
var S=null;try{S=JSON.parse(sessionStorage.getItem('kk_sb')||'null')}catch(e){}
function H(auth){var h={'apikey':key,'Content-Type':'application/json'};if(auth)h['Authorization']='Bearer '+auth;return h}
function chk(r){if(r.ok)return r;return r.text().then(function(t){var m='';try{m=JSON.parse(t).message||JSON.parse(t).msg||JSON.parse(t).error_description||''}catch(e){}var e=new Error(m||('কোড '+r.status));e.status=r.status;throw e})}
window.KKsb={
 enabled:ok,
 submit:function(kind,message){return fetch(url+'/rest/v1/applications',{method:'POST',headers:Object.assign(H(),{'Prefer':'return=minimal'}),body:JSON.stringify({kind:String(kind).slice(0,40),message:String(message).slice(0,4000)})}).then(chk)},
 login:function(user,pass){var em=user.indexOf('@')>-1?user:user.toLowerCase()+'@komolkoli.club';
  return fetch(url+'/auth/v1/token?grant_type=password',{method:'POST',headers:H(),body:JSON.stringify({email:em,password:pass})}).then(function(r){if(r.status===400||r.status===401)throw new Error('ইউজারনেম বা পাসওয়ার্ড ভুল।');return chk(r)}).then(function(r){return r.json()}).then(function(j){S={t:j.access_token,u:user};try{sessionStorage.setItem('kk_sb',JSON.stringify(S))}catch(e){}return S})},
 logout:function(){S=null;try{sessionStorage.removeItem('kk_sb')}catch(e){}},
 user:function(){return S},
 list:function(){return fetch(url+'/rest/v1/applications?select=*&order=created_at.desc&limit=200',{headers:H(S&&S.t)}).then(function(r){if(r.status===401){KKsb.logout();throw new Error('আবার লগইন করুন।')}return chk(r)}).then(function(r){return r.json()})},
 setStatus:function(id,st){return fetch(url+'/rest/v1/applications?id=eq.'+encodeURIComponent(id),{method:'PATCH',headers:Object.assign(H(S&&S.t),{'Prefer':'return=minimal'}),body:JSON.stringify({status:st})}).then(chk)},
 site:function(){var st=fetch('site-data.json?v='+Date.now()).then(function(r){return r.ok?r.json():null}).catch(function(){return null});
  if(!ok)return st;
  var rw=fetch(url+'/rest/v1/site_content?key=eq.site&select=value',{headers:H()}).then(function(r){return r.ok?r.json():[]}).then(function(a){return a&&a[0]&&a[0].value&&typeof a[0].value==='object'?a[0].value:null}).catch(function(){return null});
  return Promise.all([st,rw]).then(function(x){var f=x[0],r=x[1];if(!r)return f;
   /* site-data.json-এ নতুন rev থাকলে force-এ উল্লেখ করা অংশ ফাইল থেকে নেওয়া হয় (একবারই; এডমিন সংরক্ষণ করলে rev মিলে যায়) */
   if(f&&typeof f.rev==='number'&&f.rev>(Number(r.rev)||0)&&Array.isArray(f.force)){var o={};for(var k in r)o[k]=r[k];f.force.forEach(function(k){if(f[k]!==undefined)o[k]=f[k]});o.rev=f.rev;return o}
   return r})},
 saveSite:function(obj){return fetch(url+'/rest/v1/site_content?on_conflict=key',{method:'POST',headers:Object.assign(H(S&&S.t),{'Prefer':'resolution=merge-duplicates,return=minimal'}),body:JSON.stringify({key:'site',value:obj,updated_at:new Date().toISOString()})}).then(function(r){if(r.status===401){KKsb.logout();throw new Error('আবার লগইন করুন।')}return chk(r)})},
 isApprover:function(){return fetch(url+'/rest/v1/rpc/is_approver',{method:'POST',headers:H(S&&S.t),body:'{}'}).then(function(r){if(!r.ok)return true;return r.json()}).then(function(v){return v!==false}).catch(function(){return true})},
 propose:function(title,body){return fetch(url+'/rest/v1/notice_proposals',{method:'POST',headers:Object.assign(H(S&&S.t),{'Prefer':'return=minimal'}),body:JSON.stringify({title:String(title).slice(0,150),body:String(body).slice(0,4000)})}).then(function(r){if(r.status===401){KKsb.logout();throw new Error('আবার লগইন করুন।')}return chk(r)})},
 proposals:function(){return fetch(url+'/rest/v1/notice_proposals?select=*&order=created_at.desc&limit=100',{headers:H(S&&S.t)}).then(function(r){if(r.status===401){KKsb.logout();throw new Error('আবার লগইন করুন।')}return chk(r)}).then(function(r){return r.json()})},
 setProposal:function(id,st){return fetch(url+'/rest/v1/notice_proposals?id=eq.'+encodeURIComponent(id),{method:'PATCH',headers:Object.assign(H(S&&S.t),{'Prefer':'return=minimal'}),body:JSON.stringify({status:st})}).then(chk)},
 removeProposal:function(id){return fetch(url+'/rest/v1/notice_proposals?id=eq.'+encodeURIComponent(id),{method:'DELETE',headers:H(S&&S.t)}).then(chk)},
 remove:function(id){return fetch(url+'/rest/v1/applications?id=eq.'+encodeURIComponent(id),{method:'DELETE',headers:H(S&&S.t)}).then(chk)}
};
})();
