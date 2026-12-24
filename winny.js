// 위니: 모든 페이지 오른쪽 아래의 안내 도우미.
// 정해 둔 메뉴로만 안내합니다. 답을 만들어 내는 AI가 아니며, 입력을 받거나 저장·전송하지 않습니다.
(()=>{
const L3=window.L3,esc=window.esc;if(!L3||!window.W)return;
const T=o=>esc(o[window.W.lang]||o.ko);
const page=location.pathname.split('/').pop().replace(/\.html$/,'')||'index';

const SVG=`<svg viewBox="10 6 100 98" aria-hidden="true"><defs><radialGradient id="wnB" gradientUnits="userSpaceOnUse" cx="44" cy="43" r="58"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="#bfeaff"/><stop offset=".62" stop-color="#7f8cff"/><stop offset="1" stop-color="#5540d8"/></radialGradient><radialGradient id="wnM" gradientUnits="userSpaceOnUse" cx="67" cy="79" r="46"><stop offset="0" stop-color="#78e6d6"/><stop offset=".45" stop-color="#78dfe0" stop-opacity=".62"/><stop offset="1" stop-color="#78d0e6" stop-opacity="0"/></radialGradient><linearGradient id="wnL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset="1" stop-color="#ffc24a"/></linearGradient></defs><ellipse cx="51" cy="99" rx="28" ry="3.6" fill="#1c2a66" opacity=".13"/><g class="wn-b"><g fill="none" stroke="#ffb136" stroke-width="2.3" stroke-linecap="round"><path d="M92.700 11v3.500M79.500 16.200l2.800 3M105.900 16.200l-2.800 3"/></g><rect x="88" y="37" width="9.500" height="7" rx="1.500" fill="#c8b070"/><circle cx="92.700" cy="27.800" r="12.200" fill="url(#wnL)"/><g id="wnP"><path d="M53 22C73 22 89 42 89 64C89 80 81 92.500 73 92.500C70 92.500 67 89 64 89C61 89 58 94 53 94C48 94 45 89 41.500 89C38.500 89 36 91.300 32.500 91.300C25 91.300 17.300 79 17.300 63C17.300 41 33 22 53 22Z" fill="url(#wnB)"/><path d="M53 22C73 22 89 42 89 64C89 80 81 92.500 73 92.500C70 92.500 67 89 64 89C61 89 58 94 53 94C48 94 45 89 41.500 89C38.500 89 36 91.300 32.500 91.300C25 91.300 17.300 79 17.300 63C17.300 41 33 22 53 22Z" fill="url(#wnM)"/></g><path d="M81 49.200l8.700-10" stroke="#7f8cff" stroke-width="4.600" stroke-linecap="round"/><ellipse cx="36.200" cy="39" rx="9.300" ry="5.900" transform="rotate(-20 36.200 39)" fill="#fff" opacity=".88"/><g class="wn-e"><ellipse cx="42.900" cy="59.800" rx="4" ry="5.800" fill="#141d4a"/><ellipse cx="60.800" cy="59.800" rx="4" ry="5.800" fill="#141d4a"/><circle cx="44" cy="57.800" r="1.500" fill="#fff"/><circle cx="62" cy="57.800" r="1.500" fill="#fff"/></g><g fill="#ff8fb4" opacity=".65"><ellipse cx="36.200" cy="67.300" rx="4.700" ry="2.800"/><ellipse cx="67.400" cy="67.300" rx="4.700" ry="2.800"/></g><path d="M47.200 69.200q4.500 4.300 9 0" fill="none" stroke="#141d4a" stroke-width="2.200" stroke-linecap="round"/></g></svg>`;

const X={
 name:L3('위니','Winny','ウィニー'),
 open:L3('안내 도우미 위니 열기','Open Winny, the site guide','案内役ウィニーを開く'),
 close:L3('닫기','Close','閉じる'),back:L3('처음으로','Back','最初に戻る'),
 hi:L3('안녕하세요, 위니예요. 어떤 일로 오셨나요?','Hi, I’m Winny. What brings you here?','こんにちは、ウィニーです。どのようなご用件でしょうか?'),
 svc:L3('어떤 업무가 궁금하세요?','Which area would you like to know about?','どの業務についてお知りになりたいですか?'),
 note:L3('위니는 길 안내만 도와드려요. 관세 관련 판단은 관세사가 직접 답변드립니다.','Winny only helps you find your way. Customs questions are answered by our customs attorneys.','ウィニーはご案内のみを担当します。関税に関する判断は関税士が直接お答えします。')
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
@keyframes wnF{50%{transform:translateY(-3px)}}@keyframes wnE{0%,95%,100%{transform:none}97.5%{transform:scaleY(.12)}}
.wn-t{position:relative;display:flex;align-items:flex-start;max-width:min(290px,calc(100vw - 28px));background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:16px 16px 4px 16px;box-shadow:0 14px 34px -14px rgb(11 37 86/.45)}
.wn-t button{border:0;background:none;color:inherit}.wn-t .wn-g{padding:12px 0 12px 16px;text-align:left;font-size:14.5px;line-height:1.5;font-weight:500}
.wn-x{flex:none;width:44px;height:44px;border:0;background:none;color:inherit;font-size:20px;line-height:1}
.wn-p{width:min(370px,calc(100vw - 28px));max-height:calc(100vh - 210px);max-height:calc(100dvh - 210px);overflow:auto;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:22px;box-shadow:0 26px 60px -20px rgb(11 37 86/.5)}
.wn-h{display:flex;align-items:center;gap:10px;padding:14px 8px 14px 18px;background:light-dark(#ecebff,#1b2850)}
.wn-h p{flex:1;font-weight:700;font-size:16px;line-height:1.4}
.wn-p ul{list-style:none;margin:0;padding:10px}
.wn-p li :is(a,button){display:block;width:100%;padding:11px 12px;border:0;border-radius:12px;background:none;color:inherit;text-align:left;font-weight:600;font-size:15px;line-height:1.4}
.wn-p li small{display:block;font-weight:400;font-size:13px;color:var(--mute)}
.wn-p li :is(a,button):hover{background:var(--soft)}
.wn-p li.k a{background:var(--deep2);color:#fff;margin-top:6px}.wn-p li.k small{color:#c8d6e6}.wn-p li.k a:hover{background:var(--deep)}
.wn-n{padding:0 22px 16px;font-size:12.5px;line-height:1.5;color:var(--mute)}
@media(min-width:601px){.wn-t{position:absolute;right:102px;bottom:22px;width:max-content;border-radius:16px 16px 4px 16px}}
@media(max-width:600px){.wn-f{width:70px;height:70px}}
@media(prefers-reduced-motion:reduce){.wn-b,.wn-e{animation:none}}
@media print{.wn{display:none}}`;
document.head.appendChild(st);

const box=document.createElement('aside');box.className='wn';
box.innerHTML=`<div class="wn-p" id="wnPanel" role="dialog" hidden></div><div class="wn-t" hidden><button type="button" class="wn-g"></button><button type="button" class="wn-x">×</button></div><button type="button" class="wn-f" aria-expanded="false" aria-controls="wnPanel">${SVG}</button>`;
document.body.appendChild(box);
const [panel,tip,face]=box.children;
let view='',seen=false;
try{seen=!!sessionStorage.getItem('w-winny')}catch(_){}
const quiet=()=>{tip.hidden=true;seen=true;try{sessionStorage.setItem('w-winny','1')}catch(_){}};
const row=([t,d,h,k])=>{const c=T(t)+(d?`<small>${T(d)}</small>`:'');return `<li${k?' class="k"':''}>${h[0]==='@'?`<button type="button" data-v="${h.slice(1)}">${c}</button>`:`<a href="${h}">${c}</a>`}</li>`};
const draw=()=>{
 const s=view==='svc';
 box.setAttribute('aria-label',(X.name[window.W.lang]||X.name.ko));
 panel.setAttribute('aria-label',(X.name[window.W.lang]||X.name.ko));
 face.setAttribute('aria-label',(X.open[window.W.lang]||X.open.ko));
 panel.innerHTML=`<div class="wn-h"><p>${T(s?X.svc:X.hi)}</p><button type="button" class="wn-x" data-x aria-label="${T(X.close)}">×</button></div><ul>${(s?SVC:MENU).map(row).join('')}${s?`<li><button type="button" data-v="">← ${T(X.back)}</button></li>`:''}</ul><p class="wn-n">${T(X.note)}</p>`;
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
