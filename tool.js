'use strict'
const el=id=>document.getElementById(id)
const words={
 details:['Scan HTML files or folders locally. Get the full report and five patches for Open Graph, JSON-LD, llms.txt, meta tags and mobile viewport.','내 컴퓨터에서 HTML 파일이나 폴더를 점검합니다. 전체 보고서와 함께 공유 정보, 구조화 데이터, llms.txt, 메타 태그, 모바일 화면 설정에 관한 수정안 5종을 받을 수 있습니다.'],
 price:['$19 one-time purchase. Requires Node.js 22 or later.','19달러 한 번 결제. Node.js 22 이상이 필요합니다.'],
 buy:['Purchase unavailable','현재 구매할 수 없습니다'],
 headline:['Check your HTML for up to 3 issues.','HTML에서 빠진 항목을 최대 3개까지 확인하세요.'],
 paste:['Paste HTML','HTML 붙여넣기'],pick:['Or choose an HTML file','또는 HTML 파일 선택'],check:['Check my page','무료 진단하기'],
 initial:['Your HTML stays on this device.','입력한 HTML은 이 기기에서만 처리합니다.'],
 bad:['Choose a UTF-8 HTML file up to 2 MiB.','2MB 이하의 UTF-8 HTML 파일을 선택해 주세요.'],
 empty:['Paste HTML or choose a file.','HTML을 붙여넣거나 파일을 선택해 주세요.'],
 busy:['Reading…','읽는 중입니다.'],ok:['No missing items found.','누락된 항목이 없습니다.'],
 found:['Missing items','누락된 항목'],title:['Page title','페이지 제목'],description:['Page description','페이지 설명'],
 'action-link-or-button':['Action link or button','이동 링크 또는 버튼'],viewport:['Mobile width setting','모바일 화면 폭 설정'],h1:['Main heading','본문 제목'],
 'json-ld':['Structured data','구조화 데이터'],'og:title':['Share title','공유 제목'],'og:description':['Share description','공유 설명'],'og:image':['HTTPS share image','공유 이미지 HTTPS 주소'],
 invalid:['Check the markup and file size (up to 2 MiB).','HTML 형식과 크기(2MB 이하)를 확인해 주세요.']
}
let ko=+(location.hash==='#ko'),state='initial',items=[],revision=0
function show(next,results=[]){
 state=next;items=results
 const label=k=>words[k][ko]
 document.documentElement.lang=ko?'ko':'en'
 for(const k of ['headline','paste','pick','check','details','price','buy'])el(k).textContent=label(k)
 el('lang').textContent=ko?'English':'한국어'
 el('lang').lang=ko?'en':'ko'
 document.querySelectorAll('footer a').forEach((a,i)=>{if(i<3)a.hash=ko?'ko':'';if(i<3)a.textContent=[['Terms','이용약관'],['Privacy','개인정보 처리방침'],['Refunds','환불 안내']][i][ko]})
 el('status').textContent=label(state)
 el('list').replaceChildren(...items.map(k=>{const li=document.createElement('li');li.textContent=label(k);return li}))
}
el('lang').onclick=()=>{ko=1-ko;show(state,items)}
el('source').oninput=()=>{revision++;el('file').value='';show('initial')}
el('file').onchange=()=>{revision++;if(el('file').files.length)el('source').value='';show('initial')}
el('check').onclick=async()=>{
 const file=el('file').files[0],id=++revision
 let html=el('source').value
 try{
  if(file){
   if(!/\.html?$/i.test(file.name)||file.size>2097152)return show('bad')
   show('busy')
   html=new TextDecoder('utf8',{fatal:true}).decode(await file.arrayBuffer())
   if(id!==revision)return
  }
  if(!html.trim())return show('empty')
  if(html.length>2097152||new TextEncoder().encode(html).length>2097152||!/<[a-z][^>]*>/i.test(html))return show('invalid')
  const results=PatchCheck.audit(html,new URL('https://local.invalid/'))
  show(results.length?'found':'ok',results)
 }catch{if(id===revision)show(file?'bad':'invalid')}
}
show('initial')
