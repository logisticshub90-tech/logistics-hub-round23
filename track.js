/* قياس الزيارات والضغط على أزرار الحجز. لا يرسل اسم أو رقم أو أي نص يكتبه الزائر. افتح الصفحة بـ ?me=1 مرة عشان جهازك ما يتحسبش. */
(()=>{
const U='https://logistics-hub-alerts.pplx.app/port/8100/e';
let L,T;try{L=localStorage;T=sessionStorage;if(/[?&]me=1/.test(location.search))L.setItem('lh-me','1');if(L.getItem('lh-me'))return}catch{}
if(navigator.webdriver||location.hostname!=='logisticshub90-tech.github.io')return;
const q=new URLSearchParams(location.search),h=(()=>{try{return new URL(document.referrer).hostname}catch{return''}})(),hint=(q.get('utm_source')||'').toLowerCase()+' '+h;
const find=()=>/insta|^ig\b/.test(hint)?'instagram':/facebook|^fb\b|fb\.com/.test(hint)?'facebook':/whats|wa\.me/.test(hint)?'whatsapp':/google/.test(hint)?'google':q.has('fbclid')?'facebook':h&&h!==location.hostname?'other':'direct';
let s;try{s=T.getItem('lh-s')}catch{}if(!s){s=find();try{T.setItem('lh-s',s)}catch{}}
const done={},send=e=>{try{if(done[e]||T.getItem('lh-'+e))return;T.setItem('lh-'+e,'1')}catch{if(done[e])return}done[e]=1;const b=JSON.stringify({e,s});fetch(U,{method:'POST',body:b,keepalive:true,mode:'no-cors',credentials:'omit'}).catch(()=>{})};
if(document.visibilityState==='visible')send('visit');else document.addEventListener('visibilitychange',()=>send('visit'),{once:true});
document.addEventListener('click',ev=>{const p=ev.composedPath().filter(n=>n instanceof Element);
 if(p.some(n=>n.matches('a[href*="wa.me/"]')))send('whatsapp');else if(p.some(n=>n.matches('a[href="#booking"],[onclick*="selectModeAndScroll"]')))send('book');else if(p.some(n=>n.matches('button.o')&&n.getRootNode().host?.id==='lh-assistant'))send('assistant')},true);
const m=document.getElementById('confirmationModal');if(m)new MutationObserver(()=>{if(!m.classList.contains('hidden'))send('form')}).observe(m,{attributes:true,attributeFilter:['class']});
})();
