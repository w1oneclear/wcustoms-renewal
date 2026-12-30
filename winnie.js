// 위니: 모든 페이지 오른쪽 아래의 안내 도우미.
// 정해 둔 메뉴로만 안내합니다. 답을 만들어 내는 AI가 아니며, 입력을 받거나 저장·전송하지 않습니다.
(()=>{
const L3=window.L3,esc=window.esc;if(!L3||!window.W)return;
const T=o=>esc(o[window.W.lang]||o.ko);
const page=location.pathname.split('/').pop().replace(/\.html$/,'')||'index';

// 공식 캐릭터 시트의 모습과 색을 그대로 따릅니다. 몸 색 변경·늘리기 금지, 최소 48px.
// 인사 포즈(닫힌 버튼)와 전구 포즈(열린 안내창)가 몸을 함께 씁니다.
const BODY='M574 131C770 131 916 330 916 531C916 690 830 801 768 801C735 801 712 770 683 770C645 770 630 814 574 814C520 814 502 770 465 770C436 770 420 793 385 793C318 793 235 690 235 530C235 330 380 131 574 131Z';
const art=(id,box,under,mouth,over)=>`<svg viewBox="${box}" aria-hidden="true"><defs><radialGradient id="${id}b" gradientUnits="userSpaceOnUse" cx="490" cy="333" r="530"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="#bfe9ff"/><stop offset=".62" stop-color="#7f8cff"/><stop offset="1" stop-color="#5b3fd6"/></radialGradient><radialGradient id="${id}m" gradientUnits="userSpaceOnUse" cx="712" cy="680" r="430"><stop offset="0" stop-color="#7ff0d8" stop-opacity=".9"/><stop offset="1" stop-color="#7ff0d8" stop-opacity="0"/></radialGradient></defs><ellipse cx="557" cy="868" rx="270" ry="36" fill="#16224a" opacity=".12"/><g class="wn-b">${under}<path d="${BODY}" fill="url(#${id}b)"/><path d="${BODY}" fill="url(#${id}m)"/><ellipse cx="413" cy="293" rx="88" ry="56" transform="rotate(-20 413 293)" fill="#fff" opacity=".75"/><g class="wn-e"><ellipse cx="476" cy="491" rx="38" ry="54" fill="#16224a"/><ellipse cx="647" cy="491" rx="38" ry="54" fill="#16224a"/><circle cx="488" cy="473" r="14" fill="#fff"/><circle cx="659" cy="473" r="14" fill="#fff"/></g><g fill="#ff8fb1" opacity=".7"><ellipse cx="413" cy="563" rx="45" ry="27"/><ellipse cx="710" cy="563" rx="45" ry="27"/></g>${mouth}${over}</g></svg>`;
// 더블유 W로고 서류 가방(로고는 가운데 하나). 로고의 모양·비율·남색(#0e326f)은 logo.png를 그대로 따릅니다.
// 이름표에 가려지지 않게 살짝 들어 올려 듭니다.
const BAG='<path d="M872 540Q945 540 1003 492" fill="none" stroke="#7f8cff" stroke-width="56" stroke-linecap="round"/><g class="wn-k"><path d="M940 572V538Q940 502 976 502H1034Q1070 502 1070 538V572" fill="none" stroke="#fff" stroke-width="48"/><rect x="841" y="546" width="328" height="250" rx="46" fill="#fff"/><path d="M940 572V538Q940 502 976 502H1034Q1070 502 1070 538V572" fill="none" stroke="#0b2556" stroke-width="26"/><rect x="855" y="560" width="300" height="222" rx="34" fill="#0e326f"/><path d="M896 560h36v26h-36zM1078 560h36v26h-36z" fill="#ffc24a"/><path transform="translate(1005 678) scale(.37) translate(-493 -466)" d="M208 334H316Q324 345 322 361H290Q274 362 276 375L332 543Q341 566 350 543L414 402L408 378Q402 362 380 361H360Q350 352 348 334H549L556 350V361H510Q494 362 496 375L552 543Q561 566 571 543L655 345Q690 262 778 242V354Q690 378 645 465L545 682Q542 690 535 690H511Q505 690 502 682L437 483Q428 458 418 483L325 682Q321 690 315 690H291Q285 690 282 682L208 455Z" fill="#fff"/></g><circle cx="1005" cy="496" r="50" fill="#929cff"/>';
const HELLO=art('wnA','60 90 1120 840','','<path d="M503 572H619Q561 632 503 572Z" fill="#16224a"/><path d="M529 598Q561 621 594 598" fill="none" stroke="#ff8fb1" stroke-width="17" stroke-linecap="round"/>','<g class="wn-w"><path d="M270 545Q172 465 163 335" fill="none" stroke="#7f8cff" stroke-width="63" stroke-linecap="round"/><circle cx="162" cy="302" r="63" fill="#929cff"/></g>'+BAG);
const IDEA=art('wnB','200 0 910 910','<path d="M952 24V60M826 77L854 105M1078 77L1050 105" stroke="#ffb545" stroke-width="22" stroke-linecap="round"/><rect x="900" y="284" width="98" height="54" rx="16" fill="#c8b07a"/><circle cx="952" cy="185" r="116" fill="#ffd970"/><circle cx="916" cy="149" r="36" fill="#fff6b8"/>','<path d="M522 579Q562 618 604 579" fill="none" stroke="#16224a" stroke-width="21" stroke-linecap="round"/>','<path d="M842 384Q885 350 917 302" fill="none" stroke="#7f8cff" stroke-width="50" stroke-linecap="round"/>');

const X={
 name:L3('위니','Winnie','ウィニー'),
 open:L3('안내 도우미 위니 열기','Open Winnie, the site guide','案内役ウィニーを開く'),
 tag:L3('도와드릴까요?','Need help?','お手伝いします'),
 close:L3('닫기','Close','閉じる'),back:L3('처음으로','Back','最初に戻る'),
 hi:L3('안녕하세요, 위니예요. 무엇을 찾고 계세요?','Hi, I’m Winnie. What brings you here?','こんにちは、ウィニーです。どのようなご用件でしょうか?'),
 svc:L3('어떤 업무가 궁금하세요?','Which area would you like to know about?','どの業務についてお知りになりたいですか?'),
 note:L3('위니는 길 안내를 도와드려요. 관세 판단은 관세사가 직접 답해 드려요.','Winnie only helps you find your way. Customs questions are answered by our customs attorneys.','ウィニーはご案内のみを担当します。関税に関する判断は関税士が直接お答えします。')
};
const MENU=[
 [L3('우리 회사에 필요한 서비스 찾기','Find the right service','自社に必要なサービスを探す'),L3('AI 사전진단으로 이동','Go to the AI pre-diagnosis','AI事前診断へ'),'index.html#diag'],
 [L3('업무별 안내 보기','Browse by service','業務別の案内を見る'),L3('통관·관세조사·환급·FTA·AEO','Clearance, audit, refund, FTA, AEO','通関・関税調査・還付・FTA・AEO'),'@svc'],
 [L3('최근 관세 공고 확인하기','See recent customs notices','最近の関税公告を確認する'),L3('관세통상 중요공고','Key customs & trade notices','関税・通商の重要公告'),'notices.html'],
 [L3('가까운 사무소 찾기','Find an office','最寄りの事務所を探す'),L3('강남·송도·창원·광주·여수','Gangnam, Songdo, Changwon, Gwangju, Yeosu','江南・松島・昌原・光州・麗水'),'company.html#loc'],
 [L3('관세사에게 상담 신청하기','Ask a customs attorney','関税士に相談を申し込む'),L3('온라인 상담 신청서','Online request form','オンライン相談フォーム'),'contact.html',1]
];
const SVC=[
 [L3('수출입 통관','Import & export clearance','輸出入通関'),'customs'],
 [L3('관세조사·자율심사','Customs audit & self-assessment','関税調査・自律審査'),'audit'],
 [L3('관세환급(경정청구)','Duty refund claims','関税還付(更正請求)'),'refund'],
 [L3('FTA 원산지','FTA origin','FTA原産地'),'fta'],
 [L3('AEO 인증','AEO certification','AEO認証'),'aeo']
].map(([t,h])=>[t,null,'services.html#'+h]);
// 페이지에 맞춰 위니가 먼저 건네는 말과 바로가기. 없는 페이지에서는 이름표만 보입니다.
// t: 말, b: [글자, 주소, 강조 여부]
const DIAG=[L3('AI 사전진단 해보기','Try the AI pre-diagnosis','AI事前診断を試す'),'index.html#diag'];
const ask=(ko,en,ja,svc)=>[L3(ko,en,ja),'contact.html'+(svc?'?svc='+svc:''),1];
const TIP={
 index:{t:L3('어떤 업무로 오셨어요? 바로 안내해 드려요.','What do you need help with? I’ll take you there.','どの業務でお越しですか? すぐにご案内します。'),
  b:[[L3('통관','Clearance','通関'),'services.html#customs'],[L3('관세조사','Audit','関税調査'),'services.html#audit'],[L3('관세환급','Refund','関税還付'),'services.html#refund'],[L3('FTA','FTA','FTA'),'services.html#fta'],[L3('AEO','AEO','AEO'),'services.html#aeo'],[L3('잘 모르겠어요','Not sure','よく分からない'),'index.html#diag',1]]},
 solution:{t:L3('어떤 서비스부터 봐야 할지 고민이세요? 질문 몇 가지로 찾아 드려요.','Not sure where to start? A few questions will point you to the right service.','どのサービスから見ればよいかお悩みですか? いくつかの質問でお探しします。'),b:[[...DIAG,1]]},
 experts:{t:L3('누구에게 상담해야 할지 고민이세요? 문의 내용을 보고 담당 관세사가 연락드려요.','Not sure whom to ask? Tell us your question and the right customs attorney will contact you.','どなたに相談すべきかお悩みですか? 内容に応じて担当の関税士がご連絡します。'),b:[ask('상담 신청하기','Contact us','相談を申し込む')]},
 notices:{t:L3('이 공고가 우리 회사에도 해당될까요? 관세사가 확인해 드려요.','Does this notice affect your company? Our customs attorneys can check.','この公告は自社にも該当しますか? 関税士が確認します。'),b:[ask('관세사에게 물어보기','Ask a customs attorney','関税士に聞いてみる')]}
};
// 주요 서비스 페이지는 지금 보고 있는 업무에 맞춰 말이 바뀝니다.
const SEC={
 customs:{t:L3('통관이 자주 늦어지나요? 어디서 막히는지 관세사가 살펴봐 드려요.','Shipments often delayed? Our customs attorneys can find out where they get stuck.','通関がよく遅れますか? どこで止まっているか関税士が確認します。'),b:[ask('통관 상담하기','Ask about clearance','通関を相談する','customs'),DIAG]},
 audit:{t:L3('세관에서 연락을 받으셨나요? 답변하시기 전에 관세사와 먼저 확인해 보세요.','Contacted by customs? Check with our customs attorneys before you reply.','税関から連絡がありましたか? 回答の前に関税士とご確認ください。'),b:[ask('관세조사 상담하기','Ask about an audit','関税調査を相談する','audit'),DIAG]},
 refund:{t:L3('혹시 더 낸 관세가 있을까요? 돌려받을 수 있는지 확인해 드려요.','Could you have overpaid duty? We can check whether it is refundable.','納めすぎた関税はありませんか? 還付を受けられるか確認します。'),b:[ask('환급 상담하기','Ask about a refund','還付を相談する','refund'),DIAG]},
 fta:{t:L3('거래처가 원산지 서류를 요청했나요? 무엇부터 준비할지 알려 드려요.','Asked for origin documents? We’ll tell you what to prepare first.','取引先から原産地書類を求められましたか? 準備の手順をご案内します。'),b:[ask('FTA 상담하기','Ask about FTA','FTAを相談する','fta'),DIAG]},
 aeo:{t:L3('우리 회사도 AEO를 받을 수 있을까요? 준비 상태부터 확인해 드려요.','Could your company become AEO certified? Let’s check how ready you are.','自社もAEO認証を取得できますか? 準備状況から確認します。'),b:[ask('AEO 상담하기','Ask about AEO','AEOを相談する','aeo'),DIAG]}
};

const st=document.createElement('style');
st.textContent=`.wn{position:fixed;right:clamp(14px,2vw,32px);bottom:calc(20px + env(safe-area-inset-bottom));z-index:45;display:flex;flex-direction:column;align-items:flex-end;gap:10px;pointer-events:none}
.wn>*{pointer-events:auto}.wn [hidden]{display:none!important}
.wn-f{position:relative;width:108px;height:108px;padding:0;border:0;background:none;filter:drop-shadow(0 8px 16px rgb(40 40 120/.28))}
.wn svg{display:block;width:100%;height:100%;overflow:visible}
.wn-b{animation:wnF 3.6s ease-in-out infinite}.wn-e{transform-box:fill-box;transform-origin:center;animation:wnE 5s infinite}
@keyframes wnF{50%{transform:translateY(-22px)}}@keyframes wnE{0%,95%,100%{transform:none}97.5%{transform:scaleY(.12)}}
.wn-w{transform-box:fill-box;transform-origin:85% 90%;animation:wnW 6s ease-in-out infinite}
@keyframes wnW{0%,76%,100%{transform:none}80%,88%{transform:rotate(-9deg)}84%,92%{transform:rotate(6deg)}}
.wn-t{position:relative;width:min(330px,calc(100vw - 28px));padding:14px 16px 16px;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:18px 18px 4px 18px;box-shadow:0 14px 34px -14px rgb(11 37 86/.45);animation:wnI .3s ease-out}
@keyframes wnI{from{opacity:0;transform:translateY(8px)}}
.wn-t p{padding-right:34px;font-size:15px;line-height:1.5;font-weight:600}
.wn-t .wn-x{position:absolute;right:2px;top:2px}
.wn-c{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.wn-c a{display:inline-flex;align-items:center;min-height:44px;padding:0 15px;border:1px solid var(--line);border-radius:999px;font-size:14.5px;font-weight:600}
.wn-c a:hover{background:var(--soft)}.wn-c a.k{background:var(--deep2);border-color:var(--deep2);color:#fff}.wn-c a.k:hover{background:var(--deep)}
.wn-l{position:absolute;right:-6px;bottom:-8px;width:max-content;white-space:nowrap;padding:4px 11px;border-radius:999px;background:#0b2556;color:#fff;font-size:12.5px;line-height:1.4;font-weight:700;box-shadow:0 0 0 2px #fff}
.wn-x{flex:none;width:44px;height:44px;border:0;background:none;color:inherit;font-size:20px;line-height:1}
.wn-p{width:min(370px,calc(100vw - 28px));max-height:calc(100vh - 210px);max-height:calc(100dvh - 210px);overflow:auto;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:22px;box-shadow:0 26px 60px -20px rgb(11 37 86/.5)}
.wn-h{display:flex;align-items:center;gap:10px;padding:10px 8px 10px 14px;background:light-dark(#ecebff,#1b2850)}
.wn-h span{flex:none;width:60px;height:60px}.wn-h p{flex:1;font-weight:700;font-size:16px;line-height:1.4}
.wn-p ul{list-style:none;margin:0;padding:10px}
.wn-p li :is(a,button){display:block;width:100%;padding:11px 12px;border:0;border-radius:12px;background:none;color:inherit;text-align:left;font-weight:600;font-size:15px;line-height:1.4}
.wn-p li small{display:block;font-weight:400;font-size:13px;color:var(--mute)}
.wn-p li :is(a,button):hover{background:var(--soft)}
.wn-p li.k a{background:var(--deep2);color:#fff;margin-top:6px}.wn-p li.k small{color:#c8d6e6}.wn-p li.k a:hover{background:var(--deep)}
.wn-n{padding:0 22px 16px;font-size:12.5px;line-height:1.5;color:var(--mute)}
@media(min-width:601px){.wn-t{position:absolute;right:132px;bottom:0;width:max-content;max-width:min(580px,calc(100vw - 180px))}}
@media(max-width:600px){.wn-f{width:86px;height:86px}}
.wn-k{transform-box:view-box;transform-origin:1005px 496px;animation:wnK 3.6s ease-in-out infinite}
@keyframes wnK{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@media(prefers-reduced-motion:reduce){.wn-b,.wn-e,.wn-w,.wn-k,.wn-t{animation:none}}
@media print{.wn{display:none}}`;
document.head.appendChild(st);

const box=document.createElement('aside');box.className='wn';
box.innerHTML=`<div class="wn-p" id="wnPanel" role="dialog" hidden></div><div class="wn-t" hidden><p></p><button type="button" class="wn-x">×</button><div class="wn-c"></div></div><button type="button" class="wn-f" aria-expanded="false" aria-controls="wnPanel">${HELLO}<span class="wn-l"></span></button>`;
document.body.appendChild(box);
const [panel,tip,face]=box.children;
let view='',cur=null,timer=0;
// ×를 누르면 그 방문 동안 먼저 말을 걸지 않습니다. 같은 페이지에서는 한 번만 말합니다.
const mem={x:0,p:[]};
try{Object.assign(mem,JSON.parse(sessionStorage.getItem('w-winnie-tip')||'{}'))}catch(_){}
const save=()=>{try{sessionStorage.setItem('w-winnie-tip',JSON.stringify(mem))}catch(_){}};
const hideTip=()=>{clearTimeout(timer);tip.hidden=true};
// 15초 동안 쓰지 않으면 접힙니다. 마우스나 초점이 올라와 있으면 기다립니다.
const later=()=>{clearTimeout(timer);timer=setTimeout(()=>tip.matches(':hover,:focus-within')?later():hideTip(),15000)};
const drawTip=()=>{if(!cur)return;
 const n=page==='notices'&&/^#(n\d+)$/.exec(location.hash);
 tip.querySelector('p').textContent=cur.t[window.W.lang]||cur.t.ko;
 tip.querySelector('.wn-c').innerHTML=cur.b.map(([t,h,k])=>`<a href="${n?h+'?notice='+n[1]:h}"${k?' class="k"':''}>${T(t)}</a>`).join('')};
const say=d=>{if(mem.x||mem.p.includes(page)||!panel.hidden)return;cur=d;drawTip();tip.hidden=false;mem.p.push(page);save();later()};
const row=([t,d,h,k])=>{const c=T(t)+(d?`<small>${T(d)}</small>`:'');return `<li${k?' class="k"':''}>${h[0]==='@'?`<button type="button" data-v="${h.slice(1)}">${c}</button>`:`<a href="${h}">${c}</a>`}</li>`};
const draw=()=>{
 const s=view==='svc';
 box.setAttribute('aria-label',(X.name[window.W.lang]||X.name.ko));
 panel.setAttribute('aria-label',(X.name[window.W.lang]||X.name.ko));
 face.setAttribute('aria-label',(X.open[window.W.lang]||X.open.ko));
 panel.innerHTML=`<div class="wn-h"><span>${IDEA}</span><p>${T(s?X.svc:X.hi)}</p><button type="button" class="wn-x" data-x aria-label="${T(X.close)}">×</button></div><ul>${(s?SVC:MENU).map(row).join('')}${s?`<li><button type="button" data-v="">← ${T(X.back)}</button></li>`:''}</ul><p class="wn-n">${T(X.note)}</p>`;
 face.querySelector('.wn-l').textContent=X.tag[window.W.lang]||X.tag.ko;
 drawTip();
 tip.querySelector('.wn-x').setAttribute('aria-label',X.close[window.W.lang]||X.close.ko);
};
const show=on=>{if(on){view='';draw();hideTip()}panel.hidden=!on;face.setAttribute('aria-expanded',String(on));if(on)panel.querySelector('li a,li button').focus({preventScroll:true})};
face.addEventListener('click',()=>show(panel.hidden));
tip.querySelector('.wn-x').addEventListener('click',()=>{mem.x=1;save();hideTip();face.focus({preventScroll:true})});
tip.addEventListener('click',e=>{if(e.target.closest('a'))hideTip()});
addEventListener('hashchange',drawTip);
panel.addEventListener('click',e=>{
 const v=e.target.closest('[data-v]');
 if(v){view=v.dataset.v;draw();panel.querySelector('li a,li button').focus({preventScroll:true});return}
 if(e.target.closest('[data-x]')){show(false);face.focus();return}
 if(e.target.closest('a'))show(false);
});
document.addEventListener('click',e=>{if(!panel.hidden&&!e.composedPath().includes(box))show(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){show(false);face.focus()}});
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
draw();
if(page==='services'){
 // 한 업무를 3초 넘게 보고 있을 때 말을 걸고, 말풍선이 떠 있는 동안 다른 업무로 넘어가면 내용을 바꿉니다.
 let id='',t=0;
 const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting||!SEC[e.target.id])return;
  id=e.target.id;clearTimeout(t);
  if(!tip.hidden){cur=SEC[id];drawTip();later()}else t=setTimeout(()=>say(SEC[id]),3000);
 }),{rootMargin:'-45% 0px -45% 0px'});
 const watch=()=>Object.keys(SEC).forEach(k=>{const el=document.getElementById(k);if(el)io.observe(el)});
 watch();new MutationObserver(watch).observe(document.getElementById('svcs'),{childList:true});
}else if(TIP[page]){
 // 휴대폰에서는 첫 화면을 가리지 않도록 조금 내려 읽기 시작한 뒤에 말을 겁니다.
 if(innerWidth>600)setTimeout(()=>say(TIP[page]),2500);
 else{const go=()=>{if(scrollY>innerHeight*.6){removeEventListener('scroll',go);setTimeout(()=>say(TIP[page]),800)}};addEventListener('scroll',go,{passive:true})}
}
})();
