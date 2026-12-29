const toggle=document.querySelector('#lang')
function show(ko){
 document.documentElement.lang=ko?'ko':'en'
 toggle.textContent=ko?'English':'한국어'
 toggle.lang=ko?'en':'ko'
 for(const a of document.querySelectorAll('article')) a.hidden=a.lang!==document.documentElement.lang
 document.title=document.querySelector('article:not([hidden]) h1').textContent+' | PatchCheck'
 for(const a of document.querySelectorAll('header a,footer a[href^="."]'))a.hash=ko?'ko':''
 document.querySelectorAll('footer a').forEach((a,i)=>{if(i<3)a.textContent=[['Terms','이용약관'],['Privacy','개인정보 처리방침'],['Refunds','환불 안내']][+ko]})
}
toggle.onclick=()=>show(document.documentElement.lang!=='ko')
show(location.hash==='#ko')
