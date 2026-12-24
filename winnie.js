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
const HELLO=art('wnA','60 100 890 810','','<path d="M503 572H619Q561 632 503 572Z" fill="#16224a"/><path d="M529 598Q561 621 594 598" fill="none" stroke="#ff8fb1" stroke-width="17" stroke-linecap="round"/>','<g class="wn-w"><path d="M270 545Q172 465 163 335" fill="none" stroke="#7f8cff" stroke-width="63" stroke-linecap="round"/><circle cx="162" cy="302" r="63" fill="#929cff"/></g>');
const IDEA=art('wnB','200 0 910 910','<path d="M952 24V60M826 77L854 105M1078 77L1050 105" stroke="#ffb545" stroke-width="22" stroke-linecap="round"/><rect x="900" y="284" width="98" height="54" rx="16" fill="#c8b07a"/><circle cx="952" cy="185" r="116" fill="#ffd970"/><circle cx="916" cy="149" r="36" fill="#fff6b8"/>','<path d="M522 579Q562 618 604 579" fill="none" stroke="#16224a" stroke-width="21" stroke-linecap="round"/>','<path d="M842 384Q885 350 917 302" fill="none" stroke="#7f8cff" stroke-width="50" stroke-linecap="round"/>');

const X={
 name:L3('위니','Winnie','ウィニー'),
 open:L3('안내 도우미 위니 열기','Open Winnie, the site guide','案内役ウィニーを開く'),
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
// 페이지별 첫 인사말. 없는 페이지에서는 말풍선을 띄우지 않습니다.
const TIP={
 index:L3('처음 오셨나요? 필요한 메뉴를 찾아드릴게요.','New here? I can point you to the right page.','初めてですか? 必要なページをご案内します。'),
 solution:L3('우리 회사에 맞는 서비스가 궁금하시면 눌러 주세요.','Wondering which service fits? Tap me.','自社に合うサービスを知りたい方はこちら。'),
 services:L3('어떤 업무가 필요한지 고민되시면 눌러 주세요.','Not sure which service you need? Tap me.','どの業務が必要かお悩みの方はこちら。'),
 notices:L3('공고가 우리 회사에 해당하는지 궁금하시면 관세사에게 연결해 드릴게요.','Unsure if a notice affects you? I’ll point you to a customs attorney.','公告が自社に該当するか気になる方は、関税士におつなぎします。')
};

const st=document.createElement('style');
st.textContent=`.wn{position:fixed;right:clamp(14px,2vw,32px);bottom:calc(18px + env(safe-area-inset-bottom));z-index:45;display:flex;flex-direction:column;align-items:flex-end;gap:10px;pointer-events:none}
.wn>*{pointer-events:auto}.wn [hidden]{display:none!important}
.wn-f{width:88px;height:88px;padding:0;border:0;background:none;filter:drop-shadow(0 8px 16px rgb(40 40 120/.28))}
.wn svg{display:block;width:100%;height:100%;overflow:visible}
.wn-b{animation:wnF 3.6s ease-in-out infinite}.wn-e{transform-box:fill-box;transform-origin:center;animation:wnE 5s infinite}
@keyframes wnF{50%{transform:translateY(-22px)}}@keyframes wnE{0%,95%,100%{transform:none}97.5%{transform:scaleY(.12)}}
.wn-w{transform-box:fill-box;transform-origin:85% 90%;animation:wnW 6s ease-in-out infinite}
@keyframes wnW{0%,76%,100%{transform:none}80%,88%{transform:rotate(-9deg)}84%,92%{transform:rotate(6deg)}}
.wn-t{position:relative;display:flex;align-items:flex-start;max-width:min(290px,calc(100vw - 28px));background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:16px 16px 4px 16px;box-shadow:0 14px 34px -14px rgb(11 37 86/.45)}
.wn-t button{border:0;background:none;color:inherit}.wn-t .wn-g{padding:12px 0 12px 16px;text-align:left;font-size:14.5px;line-height:1.5;font-weight:500}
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
@media(min-width:601px){.wn-t{position:absolute;right:102px;bottom:22px;width:max-content;border-radius:16px 16px 4px 16px}}
@media(max-width:600px){.wn-f{width:70px;height:70px}}
@media(prefers-reduced-motion:reduce){.wn-b,.wn-e,.wn-w{animation:none}}
@media print{.wn{display:none}}`;
document.head.appendChild(st);

const box=document.createElement('aside');box.className='wn';
box.innerHTML=`<div class="wn-p" id="wnPanel" role="dialog" hidden></div><div class="wn-t" hidden><button type="button" class="wn-g"></button><button type="button" class="wn-x">×</button></div><button type="button" class="wn-f" aria-expanded="false" aria-controls="wnPanel">${HELLO}</button>`;
document.body.appendChild(box);
const [panel,tip,face]=box.children;
let view='',seen=false;
try{seen=!!sessionStorage.getItem('w-winnie')}catch(_){}
const quiet=()=>{tip.hidden=true;seen=true;try{sessionStorage.setItem('w-winnie','1')}catch(_){}};
const row=([t,d,h,k])=>{const c=T(t)+(d?`<small>${T(d)}</small>`:'');return `<li${k?' class="k"':''}>${h[0]==='@'?`<button type="button" data-v="${h.slice(1)}">${c}</button>`:`<a href="${h}">${c}</a>`}</li>`};
const draw=()=>{
 const s=view==='svc';
 box.setAttribute('aria-label',(X.name[window.W.lang]||X.name.ko));
 panel.setAttribute('aria-label',(X.name[window.W.lang]||X.name.ko));
 face.setAttribute('aria-label',(X.open[window.W.lang]||X.open.ko));
 panel.innerHTML=`<div class="wn-h"><span>${IDEA}</span><p>${T(s?X.svc:X.hi)}</p><button type="button" class="wn-x" data-x aria-label="${T(X.close)}">×</button></div><ul>${(s?SVC:MENU).map(row).join('')}${s?`<li><button type="button" data-v="">← ${T(X.back)}</button></li>`:''}</ul><p class="wn-n">${T(X.note)}</p>`;
 if(TIP[page])tip.querySelector('.wn-g').textContent=TIP[page][window.W.lang]||TIP[page].ko;
 tip.querySelector('.wn-x').setAttribute('aria-label',X.close[window.W.lang]||X.close.ko);
};
const show=on=>{if(on){view='';draw();quiet()}panel.hidden=!on;face.setAttribute('aria-expanded',String(on));if(on)panel.querySelector('li a,li button').focus({preventScroll:true})};
face.addEventListener('click',()=>show(panel.hidden));
tip.querySelector('.wn-g').addEventListener('click',()=>show(true));
tip.querySelector('.wn-x').addEventListener('click',quiet);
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
if(TIP[page]&&!seen)setTimeout(()=>{if(panel.hidden&&!seen)tip.hidden=false},2500);
})();
