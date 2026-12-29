/* 관세청 주간 고시환율: 메인 요약(#fxh)과 notices.html 전체 표(#fxt)
 * FX_API: 구글 Apps Script 웹 앱 주소(…/exec, 코드 tools/apps-script/fxrates.gs). 비어 있거나 응답이 없으면 유니패스 안내만 보인다.
 * 오늘(한국 시간)이 적용기간에 들어가는 주만 보여 주고, 없으면 메인 요약은 숨긴다.
 */
(()=>{
const FX_API='https://script.google.com/macros/s/AKfycbybPNLsUgDrB4EyfgmXnSX-04M-XRf4o2SpUFTAjWkRIqA_nrGmbmS6l_ukeaIks_TA/exec';
const L3=window.L3,esc=window.esc;
const box=document.getElementById('fxh'),tbl=document.getElementById('fxt');
if(!box&&!tbl)return;
const UNI='https://unipass.customs.go.kr/csp/index.do?tgMenuId=MYC_MNU_00000339';
const TOP=['USD','EUR','JPY','CNY'],MAIN=['USD','EUR','JPY','CNY','GBP','HKD','TWD','SGD','VND','THB','IDR','MYR','INR','AUD','CAD','CHF'];
const T={t:L3('관세청 고시환율','KCS customs exchange rates','韓国関税庁 告示為替レート'),
 imp:L3('수입','Import','輸入'),exp:L3('수출','Export','輸出'),both:L3('수출입 공통','Import & export','輸出入共通'),
 cur:L3('통화','Currency','通貨'),unit:L3('단위','Unit','単位'),diff:L3('전주 대비','vs. last week','前週比'),
 per:L3('적용기간','Effective','適用期間'),krw:L3('단위: 원','In KRW','単位:ウォン'),all:L3('전체 통화 보기','All currencies','全通貨を見る'),less:L3('주요 통화만 보기','Main currencies only','主要通貨のみ表示'),
 none:L3('이번 주 고시환율을 불러오지 못했습니다.','This week’s rates are not available right now.','今週の告示レートを読み込めませんでした。'),uni:L3('유니패스에서 확인','Check on UNI-PASS','UNI-PASSで確認')};
const g=v=>v[window.W.lang]||v.ko;
const fmt=s=>{const[a,b]=s.split('.');return a.replace(/\B(?=(\d{3})+$)/g,',')+'.'+(b||'').padEnd(2,'0')};
const day=d=>d.replace(/-/g,'.');
const name=c=>{try{return new Intl.DisplayNames([window.W.lang],{type:'currency'}).of(c)}catch(_){return c}};
let now=null,prev=null,ready=false,open=false;
const diff=(k,c)=>{const a=now[k][c],b=prev&&prev[k][c];if(!b||a[1]!==b[1])return'';const n=a[0]-b[0],s=Math.abs(n).toFixed(2);
 return s==='0.00'?'<i class="df">-</i>':`<i class="df ${n>0?'up':'dn'}">${n>0?'▲':'▼'} ${fmt(s)}</i>`};
const same=()=>Object.keys({...now.imp,...now.exp}).every(c=>now.imp[c]&&now.exp[c]&&+now.imp[c][0]===+now.exp[c][0]);
const period=()=>`${g(T.per)} ${day(now.from)} ~ ${day(now.to)}`;
function draw(){
 if(!ready)return;
 if(box){const sec=box.closest('section');box.closest('.dayr').hidden=!now;sec.hidden=[...sec.querySelectorAll('.dayr')].every(r=>r.hidden);
  if(now){const one=same();
   box.innerHTML=`<div class="fxl"><h2>${esc(g(T.t))}</h2><p>${esc(period())}<br>${esc(g(T.krw))}</p><a class="more" href="notices.html#fx">${esc(g(T.all))}</a></div><ul>${TOP.map(c=>`<li><span class="cc"><b>${c}</b>${now.imp[c][1]>1?` ${now.imp[c][1]}`:''}<small>${esc(name(c))}</small></span>${(one?[['imp',T.both]]:[['imp',T.imp],['exp',T.exp]]).map(([k,l])=>`<span class="rt"><small>${esc(g(l))}</small><b>${fmt(now[k][c][0])}</b>${diff(k,c)}</span>`).join('')}</li>`).join('')}</ul>`}}
 if(tbl){
  if(!now){tbl.innerHTML=`<p class="fxn">${esc(g(T.none))} <a class="more" href="${UNI}" target="_blank" rel="noopener">${esc(g(T.uni))}</a></p>`;return}
  const one=same(),every=Object.keys({...now.imp,...now.exp}),main=MAIN.filter(c=>every.includes(c)),rest=every.filter(c=>!main.includes(c)).sort();
  const cols=one?[['imp',T.both]]:[['imp',T.imp],['exp',T.exp]],cell=(k,c)=>now[k][c]?`${fmt(now[k][c][0])}`:'-';
  tbl.innerHTML=`<p class="fxp"><b>${esc(period())}</b><span>${esc(g(T.krw))}</span></p><div class="fxs"><table><thead><tr><th scope="col">${esc(g(T.cur))}</th><th scope="col">${esc(g(T.unit))}</th>${cols.map(([,l])=>`<th scope="col">${esc(g(l))}</th>`).join('')}${prev?`<th scope="col">${esc(g(T.diff))}</th>`:''}</tr></thead><tbody>${(open?[...main,...rest]:main).map(c=>`<tr><th scope="row"><b>${esc(c)}</b><small>${esc(name(c))}</small></th><td>${(now.imp[c]||now.exp[c])[1]}</td>${cols.map(([k])=>`<td class="v">${cell(k,c)}</td>`).join('')}${prev?`<td>${now.imp[c]&&diff('imp',c)||'-'}</td>`:''}</tr>`).join('')}</tbody></table></div>${rest.length?`<button type="button" class="more fxb" aria-expanded="${open}">${esc(g(open?T.less:T.all))}${open?'':` (${every.length})`}</button>`:''}`;
  const b=tbl.querySelector('.fxb');if(b)b.onclick=()=>{open=!open;draw();tbl.querySelector('.fxb').focus()}}
}
const before=window.onLang;
window.onLang=l=>{if(before)before(l);draw()};
// 같은 응답에 항만·공항 날씨(wx)도 들어 있어 wx.js가 함께 쓴다.
window.W_DAY=FX_API?fetch(FX_API,{cache:'no-store'}).then(r=>r.json()):Promise.reject();
window.W_DAY.then(d=>{
 const today=new Date(Date.now()+9*36e5).toISOString().slice(0,10),i=d.weeks.findIndex(w=>w.from<=today&&today<=w.to);
 if(i>=0){now=d.weeks[i];const p=d.weeks[i-1];if(p&&(new Date(now.from)-new Date(p.from))===6048e5)prev=p}
}).catch(()=>{}).then(()=>{ready=true;draw();
 if(tbl&&location.hash==='#fx')document.getElementById('fx').scrollIntoView()});
})();
