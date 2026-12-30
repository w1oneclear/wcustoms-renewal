{
const L3=(ko,en,ja)=>({ko,en,ja});
window.L3=L3;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.esc=esc;
const menu=[
 {h:'company.html',k:L3('회사소개','About','会社案内'),d:L3('W는 관세통상 전 분야에 능통한 2세대 관세법인입니다.','A second-generation customs firm fluent in every field of customs and trade.','関税・通商の全分野に精通した第二世代の関税法人です。'),i:[[L3('인사말·비전','Message & vision','ご挨拶・ビジョン'),'company.html#greeting'],[L3('W의 경쟁력','Why W','Wの強み'),'company.html#why'],[L3('오시는 길','Locations','アクセス'),'company.html#loc']]},
 {h:'solution.html',k:L3('통합솔루션','Total Solution','トータルソリューション'),d:L3('수출입 업종별 기업을 위한 관세통상 통합솔루션.','Integrated customs and trade solutions by industry.','輸出入の業種別企業のための関税・通商トータルソリューション。'),i:[[L3('통합솔루션 개요','Overview','概要'),'solution.html#overview'],[L3('업종별 솔루션','By industry','業種別ソリューション'),'solution.html#industry'],[L3('AI 통합 사전진단','AI pre-diagnosis','AI総合事前診断'),'index.html#diag']]},
 {h:'services.html',k:L3('주요 서비스','Services','主要サービス'),d:L3('통합솔루션을 이루는 5대 전문 서비스.','Five specialist services behind the solution.','ソリューションを支える5つの専門サービス。'),i:[[L3('수출입 통관','Import & export clearance','輸出入通関'),'services.html#customs'],[L3('관세조사·자율심사','Customs audit & self-assessment','関税調査・自律審査'),'services.html#audit'],[L3('관세환급','Duty refund','関税還付'),'services.html#refund'],[L3('FTA','FTA','FTA'),'services.html#fta'],[L3('AEO','AEO','AEO'),'services.html#aeo']]},
 {h:'oneclear.html',k:L3('W1 OneClear','W1 OneClear','W1 OneClear'),d:L3('통관부터 관세환급·FTA·AEO까지 프로젝트별로 실시간 공유하는 파트너 맞춤 플랫폼.','A partner platform that shares every project, from clearance to duty refunds, FTA and AEO, in real time.','通関から関税還付・FTA・AEOまで、プロジェクトごとにリアルタイムで共有するパートナー専用プラットフォーム。'),i:[[L3('플랫폼 소개','Platform','プラットフォーム紹介'),'oneclear.html#about'],[L3('주요 기능','Features','主な機能'),'oneclear.html#features'],[L3('도입 절차','Onboarding','導入の流れ'),'oneclear.html#steps'],[L3('파트너 도입 문의','Partner inquiry','パートナー導入のお問い合わせ'),'contact.html?type=oneclear']]},
 {h:'experts.html',k:L3('전문가','People','専門家'),d:L3('대표관세사, 고문단, W의 주요 전문가를 소개합니다.','Meet our Representative Customs Attorney, advisory board and key members.','代表関税士、顧問団、Wの主要メンバーをご紹介します。'),i:[[L3('대표관세사','Representative Customs Attorney','代表関税士'),'experts.html#ceo'],[L3('고문단','Advisory board','顧問団'),'experts.html#advisors'],[L3('주요 전문가','Key members','主要メンバー'),'experts.html#members']]},
 {h:'notices.html',k:L3('인사이트·문의','Insights & Contact','インサイト・お問い合わせ'),d:L3('관세통상 뉴스와 상담 신청.','Customs news and consultations.','関税・通商ニュースとご相談。'),i:[[L3('관세통상 중요공고','Key notices','重要公告'),'notices.html'],[L3('관세통상 뉴스레터','Newsletter','ニュースレター'),'notices.html#news'],[L3('제도 해설·실무 가이드','Guides','制度解説・実務ガイド'),'notices.html#guide'],[L3('W 소식·보도자료','W news & press','Wニュース・プレス'),'news.html'],[L3('관세청 고시환율','Customs exchange rates','告示為替レート'),'notices.html#fx'],[L3('상담 신청','Contact us','ご相談お申込み'),'contact.html']]}
];
const OFF=[
 {n:L3('본사(강남)','Head Office (Gangnam)','本社(江南)'),a:L3('서울특별시 강남구 학동로 209, 나동 4층(논현동)','4F, Bldg. Na, 209 Hakdong-ro, Gangnam-gu, Seoul','ソウル特別市江南区鶴洞路209 ナ棟4階(論峴洞)'),t:'02-541-5444',f:'02-541-5441',c:'SEOUL',lo:127.03,la:37.51},
 {n:L3('경인지역본부(송도)','Gyeongin Regional Office (Songdo)','京仁地域本部(松島)'),a:L3('인천광역시 연수구 인천타워대로 323, 에이동 1618호(송도동, 송도센트로드)','#1618, Bldg. A, Songdo Centroad, 323 Incheon Tower-daero, Yeonsu-gu, Incheon','仁川広域市延寿区仁川タワー大路323 A棟1618号(松島洞、松島セントロード)'),t:'032-833-5444',f:'032-832-5444',c:'INCHEON',lo:126.64,la:37.39},
 {n:L3('영남지역본부(창원)','Yeongnam Regional Office (Changwon)','嶺南地域本部(昌原)'),a:L3('경상남도 창원시 의창구 용동로83번안길 7, 5층 507호(사림동, 미래드림)','#507, 5F, Miraedream, 7 Yongdong-ro 83beonan-gil, Uichang-gu, Changwon, Gyeongsangnam-do','慶尚南道昌原市義昌区龍洞路83番アンギル7 5階507号(士林洞、ミレドリーム)'),t:'055-289-5444',f:'055-289-5441',c:'CHANGWON',lo:128.68,la:35.24},
 {n:L3('호남지역본부(광주)','Honam Regional Office (Gwangju)','湖南地域本部(光州)'),a:L3('광주광역시 북구 일곡로 48, 3층(일곡동)','3F, 48 Ilgok-ro, Buk-gu, Gwangju','光州広域市北区一谷路48 3階(一谷洞)'),c:'GWANGJU',lo:126.9,la:35.2},
 {n:L3('호남지역본부(여수)','Honam Regional Office (Yeosu)','湖南地域本部(麗水)'),a:L3('전라남도 여수시 공화남1길 33, 3층(공화동, 대원빌딩)','3F, Daewon Bldg., 33 Gonghwanam 1-gil, Yeosu, Jeollanam-do','全羅南道麗水市共和南1ギル33 3階(共和洞、大院ビル)'),c:'YEOSU',lo:127.66,la:34.76}
];
const tf=o=>o.t?`<span class="tf"><i>T <a href="tel:${o.t}">${o.t}</a></i> ${o.f?`<i>F ${o.f}</i>`:''}</span>`:'';
const C={
 
 cta:L3('상담 신청','Contact us','ご相談'),ocq:L3('OneClear 로그인','OneClear login','OneClear ログイン'),more:L3('자세히 보기','Learn more','詳しく見る'),home:L3('홈','Home','ホーム'),
 f1:L3('회사','Company','会社'),f2:L3('서비스','Services','サービス'),f3:L3('고객지원','Support','サポート'),f4:L3('전문가','People','専門家'),
 aeo_t:L3('AEO 공인 관세법인','AEO-certified customs firm','AEO公認 関税法人'),aeo_d:L3('인증번호 KRAEO3317015','Certificate No. KRAEO3317015','証書番号 KRAEO3317015'),
 fam_b:L3('관세법인 더블유 블로그','W Customs blog','関税法人ダブリュー ブログ'),fam_y:L3('유튜브 WTV','YouTube WTV','YouTube WTV'),
 pp:L3('개인정보처리방침','Privacy policy','個人情報保護方針'),tos:L3('이용약관','Terms of use','利用規約'),brand:L3('관세법인 더블유','W Customs Advisory, LLC','関税法人ダブリュー')
};
let lang='ko';
try{const s=localStorage.getItem('w-lang');if(s==='en'||s==='ja')lang=s}catch(_){}
const g=v=>v==null?'':typeof v==='string'?v:v[lang];
window.W={get lang(){return lang},g,render:()=>render()};
const hd=document.getElementById('hd'),ft=document.getElementById('ft');
hd.innerHTML=`<div class="wrap bar"><a class="logo" href="index.html"><img class="lc" src="logo.png" alt="관세법인 더블유" width="211" height="30"><img class="lw" src="logo-w.png" alt="관세법인 더블유" width="211" height="30"></a><nav class="gnb" id="gnb" aria-label="Menu"></nav><div class="tools"><div class="lang" role="group" aria-label="Language"><button id="l-ko" data-l="ko">KOR</button><button id="l-en" data-l="en">ENG</button><button id="l-ja" data-l="ja">JPN</button></div><a class="ocq" href="https://w1oneclear.github.io/oneclear/" target="_blank" rel="noopener" title="W1 OneClear"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM8 12l3 3 5-6"/></svg><span data-c="ocq"></span></a><a class="btn p" href="contact.html" data-c="cta"></a><button class="burger" id="burger" aria-expanded="false" aria-controls="drawer" aria-label="Menu">☰</button></div></div><div class="drawer" id="drawer"><div class="wrap" id="drawerIn"></div></div>`;
ft.innerHTML=`<div class="wrap"><div class="fg"><div><img src="logo-w.png" alt="관세법인 더블유" width="211" height="30" style="height:28px;width:auto"><div class="addr" id="fad"></div></div><div><h5 data-c="f1"></h5><ul id="fl1"></ul></div><div><h5 data-c="f4"></h5><ul id="fl4"></ul></div><div><h5 data-c="f2"></h5><ul id="fl2"></ul></div><div><h5 data-c="f3"></h5><ul id="fl3"></ul></div></div><div class="fam"><a href="https://w1oneclear.github.io/oneclear/">W1 OneClear</a><a href="https://blog.naver.com/wcustoms1" target="_blank" rel="noopener" data-c="fam_b"></a><a href="https://www.youtube.com/@WCUSTOMS-uj4kh" target="_blank" rel="noopener" data-c="fam_y"></a><a class="aeo" href="services.html#aeo"><img src="media/aeo-circle.png" alt="Korea AEO 공인표지" width="52" height="52"><span><b data-c="aeo_t"></b><small data-c="aeo_d"></small></span></a></div><div class="copy"><span>© 2026 W Customs Advisory, LLC. All rights reserved.</span><a href="privacy.html" data-c="pp" style="font-weight:700"></a><a href="#top" data-c="tos"></a></div></div>`;

const ko={};
document.querySelectorAll('[data-k]').forEach(e=>{ko[e.dataset.k]=e.innerHTML});
const gnb=document.getElementById('gnb');
const here=(location.pathname.split('/').pop()||'index.html');
const pg=u=>u.split(/[#?]/)[0];
const curI=(()=>{let i=menu.findIndex(m=>pg(m.h)===here);if(i<0)i=menu.findLastIndex(m=>m.i.some(x=>pg(x[1])===here&&pg(x[1])!=="index.html"));return here==='index.html'?-1:i})();
const cur=m=>menu.indexOf(m)===curI;
function li(a){return `<li><a href="${a[1]}">${esc(g(a[0]))}</a></li>`}
function render(){
 gnb.innerHTML=menu.map((m,i)=>`<div><a class="tm${cur(m)?' cur':''}" href="${m.h}" aria-haspopup="true" aria-expanded="false" aria-controls="mega${i}">${esc(g(m.k))}</a><div class="mega" id="mega${i}"><div class="wrap"><div><h4>${esc(g(m.k))}</h4><p>${esc(g(m.d))}</p><p style="margin-top:18px"><a class="more" href="${m.h}">${esc(g(C.more))}</a></p></div><ul>${m.i.map(li).join('')}</ul></div></div></div>`).join('');
 document.getElementById('drawerIn').innerHTML=menu.map(m=>`<details><summary>${esc(g(m.k))}</summary><ul>${m.i.map(li).join('')}</ul></details>`).join('')+`<a class="ocq-m" href="https://w1oneclear.github.io/oneclear/" target="_blank" rel="noopener">${esc(g(C.ocq))}</a>`;
 document.getElementById('fl1').innerHTML=menu[0].i.map(li).join('');
 document.getElementById('fl4').innerHTML=menu[4].i.map(li).join('');
document.getElementById('fl2').innerHTML=menu[2].i.map(li).join('');
 document.getElementById('fl3').innerHTML=menu[5].i.map(li).join('')+li(menu[1].i[2]);
 document.getElementById('fad').innerHTML=OFF.map(o=>`<span><b>${esc(g(o.n))}</b> ${esc(g(o.a))}${o.t?`<i class="nw">T ${o.t}</i>`:''}</span>`).join('');
 {const isn=document.getElementById('isnav');if(isn){const m=menu.find(x=>x.h==='notices.html');isn.innerHTML=m.i.map(x=>`<a href="${x[1]}"${x[1]===here?' class="on" aria-current="page"':''}>${esc(g(x[0]))}</a>`).join('')}}
 {const el=document.getElementById('offices');if(el){const ml=L3('지도 보기','View map','地図を見る');el.innerHTML=OFF.map((o,i)=>`<div class="of" data-i="${i}"><em class="rc"><i>0${i+1}</i>${o.c}</em><b>${esc(g(o.n))}</b>${tf(o)}<span class="ad">${esc(g(o.a))}</span><a class="mp" href="https://map.naver.com/p/search/${encodeURIComponent(o.a.ko)}" target="_blank" rel="noopener">${esc(g(ml))} ↗</a></div>`).join('')}
 const mp=document.getElementById('locmap');if(mp&&!mp.dataset.on){mp.dataset.on=1;const P=OFF.map(o=>[70+(o.lo-126.5)*100,30+(37.7-o.la)*110]),h=P[0];
 let dots='';for(let y=12;y<380;y+=14)for(let x=12;x<340;x+=14)dots+=`<circle cx="${x}" cy="${y}" r="1"/>`;
 mp.innerHTML=`<svg viewBox="0 0 340 380" role="img" aria-label="W offices network"><defs><radialGradient id="lmg"><stop offset="0" stop-color="#7fd6ff"/><stop offset="1" stop-color="#7fd6ff" stop-opacity="0"/></radialGradient><linearGradient id="lma" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fd6ff"/><stop offset="1" stop-color="#ff7a5c"/></linearGradient></defs><g class="dg">${dots}</g>${P.slice(1).map(p=>{const mx=(h[0]+p[0])/2+(p[0]>h[0]?40:-40),my=(h[1]+p[1])/2;return `<path class="arc" d="M${h[0]} ${h[1]} Q${mx} ${my} ${p[0]} ${p[1]}"/>`}).join('')}${P.map((p,i)=>`<g class="nd${i?'':' hq'}" data-i="${i}"><circle cx="${p[0]}" cy="${p[1]}" r="18" fill="url(#lmg)" class="gl"/><circle cx="${p[0]}" cy="${p[1]}" r="${i?4.5:6.5}" class="pt"/><text x="${p[0]+(i===1?-12:i===2?0:12)}" y="${p[1]+(i===1?16:i===2?26:4)}" text-anchor="${i===1?'end':i===2?'middle':'start'}">${OFF[i].c}</text></g>`).join('')}</svg>`;
 const hl=(i,on)=>{mp.querySelectorAll('.nd').forEach(n=>n.classList.toggle('on',on&&n.dataset.i==i));document.querySelectorAll('#offices .of').forEach(n=>n.classList.toggle('on',on&&n.dataset.i==i))};
 document.getElementById('offices').addEventListener('mouseover',e=>{const c=e.target.closest('.of');if(c)hl(c.dataset.i,1)});document.getElementById('offices').addEventListener('mouseleave',()=>hl(0,0));
 mp.addEventListener('mouseover',e=>{const c=e.target.closest('.nd');if(c)hl(c.dataset.i,1)});mp.addEventListener('mouseleave',()=>hl(0,0))}}
 document.querySelectorAll('[data-c]').forEach(e=>{e.textContent=g(C[e.dataset.c])});

 const P=window.PAGE||(typeof PAGE!=='undefined'?PAGE:{});
 document.querySelectorAll('[data-k]').forEach(e=>{const k=e.dataset.k,v=lang==='ko'?ko[k]:(P[lang]||{})[k];if(v!==undefined)e.innerHTML=v});
 document.documentElement.lang=lang;
 document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.l===lang)));
 if(window.onLang)window.onLang(lang);
}
function closeAll(){gnb.querySelectorAll(':scope>div').forEach(d=>{d.classList.remove('open');d.firstElementChild.setAttribute('aria-expanded','false')})}
gnb.addEventListener('mouseover',e=>{const d=e.target.closest('nav.gnb>div');if(d&&!d.classList.contains('open')){closeAll();d.classList.add('open');d.firstElementChild.setAttribute('aria-expanded','true')}});
let gT;gnb.addEventListener('mouseleave',()=>{gT=setTimeout(closeAll,300)});gnb.addEventListener('mouseenter',()=>clearTimeout(gT));
const touch=matchMedia('(hover:none)');
const openD=d=>{closeAll();d.classList.add('open');d.firstElementChild.setAttribute('aria-expanded','true')};
gnb.addEventListener('click',e=>{const a=e.target.closest('nav.gnb>div>a.tm');if(a&&touch.matches&&!a.parentElement.classList.contains('open')){e.preventDefault();openD(a.parentElement);return}if(e.target.closest('a'))closeAll()});
gnb.addEventListener('focusin',e=>{const a=e.target.closest('nav.gnb>div>a.tm');if(a&&!a.parentElement.classList.contains('open'))openD(a.parentElement)});
document.addEventListener('click',e=>{if(!e.target.closest('nav.gnb'))closeAll()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
document.querySelector('.lang').addEventListener('click',e=>{const b=e.target.closest('button');if(b){lang=b.dataset.l;try{localStorage.setItem('w-lang',lang)}catch(_){}render()}});
const burger=document.getElementById('burger'),drawer=document.getElementById('drawer');
burger.addEventListener('click',()=>{const on=drawer.classList.toggle('on');burger.setAttribute('aria-expanded',String(on))});
drawer.addEventListener('click',e=>{if(e.target.closest('a')){drawer.classList.remove('on');burger.setAttribute('aria-expanded','false')}});
const onScroll=()=>hd.classList.toggle('scrolled',scrollY>24);addEventListener('scroll',onScroll,{passive:true});onScroll();
render();
addEventListener('load',()=>{const h=location.hash.slice(1),t=h&&document.getElementById(h);if(t)t.scrollIntoView()});
}

// sub-hero video (class has-video is set in markup so the poster shows at once)
document.querySelectorAll('.sh .shv video').forEach(v=>{const sh=v.closest('.sh');sh.classList.add('has-video');const ss=v.querySelectorAll('source');if(ss.length)ss[ss.length-1].addEventListener('error',()=>sh.classList.remove('has-video'));if(matchMedia('(prefers-reduced-motion: reduce)').matches){v.removeAttribute('autoplay');v.pause();return}const p=v.play();if(p)p.catch(()=>{})});

// CTA band enhancement: eyebrow + action group with phone
(()=>{const lab={e:L3('GET STARTED','GET STARTED','GET STARTED'),t:L3('전화 상담','Call us','お電話'),h:L3('평일 09:00–18:00','Weekdays 09:00–18:00','平日 09:00–18:00')};
 const draw=()=>{const g=v=>v[window.W.lang]||v.ko;document.querySelectorAll('.cta2 .wrap').forEach(w=>{let a=w.querySelector('.cta-act');const btn=w.querySelector(':scope>.btn, .cta-act>.btn');
  if(!a){a=document.createElement('div');a.className='cta-act';w.appendChild(a);a.appendChild(btn);a.insertAdjacentHTML('beforeend','<a class="cta-tel" href="tel:02-541-5444"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg><span><small></small><b>02-541-5444</b></span></a><p class="cta-h"></p>');
   const h=w.querySelector('h2');if(h&&!w.querySelector('.cta-e'))h.insertAdjacentHTML('beforebegin','<span class="cta-e"></span>')}
  w.querySelector('.cta-e').textContent=g(lab.e);w.querySelector('.cta-tel small').textContent=g(lab.t);w.querySelector('.cta-h').textContent=g(lab.h)})};
 const orig=window.W.render;window.W.render=()=>{orig();draw()};draw();
 document.addEventListener('click',e=>{if(e.target.closest('.lang button'))setTimeout(draw,0)})})();

// 위니 그림: 안내 도우미(winnie.js)와 항만·공항 날씨(wx.js)가 함께 씁니다. 공식 캐릭터 시트의 모습과 색 그대로이며 몸 색 변경·늘리기는 금지입니다.
// 화면 왼쪽 손에는 늘 W로고 서류 가방(로고의 모양·비율·남색은 logo.png 그대로), 화면 오른쪽 손에는 상황에 맞는 소품(hold)을 듭니다.
window.winnieArt=(()=>{
const BODY='M574 131C770 131 916 330 916 531C916 690 830 801 768 801C735 801 712 770 683 770C645 770 630 814 574 814C520 814 502 770 465 770C436 770 420 793 385 793C318 793 235 690 235 530C235 330 380 131 574 131Z';
const BAG='<path d="M279 540Q206 540 148 492" fill="none" stroke="#7f8cff" stroke-width="56" stroke-linecap="round"/><g transform="translate(-859 0)"><g class="wn-k"><path d="M940 572V538Q940 502 976 502H1034Q1070 502 1070 538V572" fill="none" stroke="#fff" stroke-width="48"/><rect x="841" y="546" width="328" height="250" rx="46" fill="#fff"/><path d="M940 572V538Q940 502 976 502H1034Q1070 502 1070 538V572" fill="none" stroke="#0b2556" stroke-width="26"/><rect x="855" y="560" width="300" height="222" rx="34" fill="#0e326f"/><path d="M896 560h36v26h-36zM1078 560h36v26h-36z" fill="#ffc24a"/><path transform="translate(1005 678) scale(.37) translate(-493 -466)" d="M208 334H316Q324 345 322 361H290Q274 362 276 375L332 543Q341 566 350 543L414 402L408 378Q402 362 380 361H360Q350 352 348 334H549L556 350V361H510Q494 362 496 375L552 543Q561 566 571 543L655 345Q690 262 778 242V354Q690 378 645 465L545 682Q542 690 535 690H511Q505 690 502 682L437 483Q428 458 418 483L325 682Q321 690 315 690H291Q285 690 282 682L208 455Z" fill="#fff"/></g></g><circle cx="146" cy="496" r="50" fill="#929cff"/>';
const EYES='<g class="wn-e"><ellipse cx="476" cy="491" rx="38" ry="54" fill="#16224a"/><ellipse cx="647" cy="491" rx="38" ry="54" fill="#16224a"/><circle cx="488" cy="473" r="14" fill="#fff"/><circle cx="659" cy="473" r="14" fill="#fff"/></g>';
const SMILE='<path d="M522 579Q562 618 604 579" fill="none" stroke="#16224a" stroke-width="21" stroke-linecap="round"/>';
const LAUGH='<path d="M503 572H619Q561 632 503 572Z" fill="#16224a"/><path d="M529 598Q561 621 594 598" fill="none" stroke="#ff8fb1" stroke-width="17" stroke-linecap="round"/>';
const ray=(n,a,b)=>Array.from({length:n},(_,i)=>`<path d="M0 ${-a}V${-b}" transform="rotate(${i*360/n})"/>`).join('');
const HOLD={
 none:'',
 sun:`<g transform="translate(999 172)"><g stroke="#ffb545" stroke-width="18" stroke-linecap="round">${ray(8,90,112)}</g><circle r="70" fill="#ffc24a"/><circle cx="-22" cy="-22" r="18" fill="#fff6b8"/></g>`,
 moon:'<path transform="translate(1001 172)" d="M34 -84A88 88 0 1 0 84 34A70 70 0 0 1 34 -84Z" fill="#ffd970"/>',
 bulb:'<g transform="translate(999 158)"><path d="M0 -116V-98M-86 -80L-72 -67M86 -80L72 -67" stroke="#ffb545" stroke-width="18" stroke-linecap="round"/><rect x="-36" y="62" width="72" height="50" rx="14" fill="#c8b07a"/><circle r="82" fill="#ffd970"/><circle cx="-26" cy="-26" r="25" fill="#fff6b8"/></g>',
 umbrella:'<path d="M961 70L987 330" stroke="#8a5a3c" stroke-width="20" stroke-linecap="round"/><path transform="translate(951 56) rotate(6) scale(.56) translate(-574 -10)" d="M574 10C370 10 236 110 214 232Q258 196 304 232Q350 196 394 232Q440 196 484 232Q530 196 574 232Q620 196 664 232Q710 196 754 232Q800 196 844 232Q890 196 934 232C912 110 778 10 574 10Z" fill="#e8452c"/>',
 snow:`<g transform="translate(999 166)" stroke="#5aa8e6" stroke-width="20" stroke-linecap="round" fill="none">${Array.from({length:6},(_,i)=>`<path d="M0 0V-100M-26 -84L0 -60L26 -84" transform="rotate(${i*60})"/>`).join('')}</g>`,
 pinwheel:`<path d="M999 165L991 320" stroke="#c8b07a" stroke-width="18" stroke-linecap="round"/><g transform="translate(999 165)"><g>${['#e8452c','#ffc24a','#7ff0d8','#5b3fd6'].map((f,i)=>`<path d="M0 0L0 -108Q66 -104 72 -40Z" fill="${f}" transform="rotate(${i*90})"/>`).join('')}</g><circle r="17" fill="#fff"/></g>`
};
const FACE={laugh:EYES+LAUGH,smile:EYES+SMILE,
 shades:'<path d="M360 440H765" stroke="#16224a" stroke-width="26"/><path d="M382 440H546V478Q546 548 464 548Q382 548 382 478Z" fill="#16224a"/><path d="M580 440H744V478Q744 548 662 548Q580 548 580 478Z" fill="#16224a"/><path d="M412 466L452 458M610 466L650 458" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".6"/>'+SMILE,
 oh:EYES+'<ellipse cx="562" cy="592" rx="22" ry="26" fill="#16224a"/>'};
const SCARF='<path d="M252 640Q574 770 902 640L912 706Q574 850 244 706Z" fill="#e8452c"/><path d="M700 748L790 730L812 880L728 892Z" fill="#c9341d"/>';
return (id,face,hold,scarf)=>`<svg viewBox="0 0 1190 900" preserveAspectRatio="xMidYMin" aria-hidden="true"><defs><radialGradient id="${id}b" gradientUnits="userSpaceOnUse" cx="490" cy="333" r="530"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="#bfe9ff"/><stop offset=".62" stop-color="#7f8cff"/><stop offset="1" stop-color="#5b3fd6"/></radialGradient><radialGradient id="${id}m" gradientUnits="userSpaceOnUse" cx="712" cy="680" r="430"><stop offset="0" stop-color="#7ff0d8" stop-opacity=".9"/><stop offset="1" stop-color="#7ff0d8" stop-opacity="0"/></radialGradient></defs><g transform="translate(39 -40)"><ellipse cx="595" cy="868" rx="270" ry="36" fill="#16224a" opacity=".12"/><g class="wn-b"><path d="${BODY}" fill="url(#${id}b)"/><path d="${BODY}" fill="url(#${id}m)"/><ellipse cx="413" cy="293" rx="88" ry="56" transform="rotate(-20 413 293)" fill="#fff" opacity=".75"/><g fill="#ff8fb1" opacity=".7"><ellipse cx="413" cy="563" rx="45" ry="27"/><ellipse cx="710" cy="563" rx="45" ry="27"/></g>${FACE[face]}${scarf?SCARF:''}<g class="wn-w">${HOLD[hold]}<path d="M881 545Q979 465 988 335" fill="none" stroke="#7f8cff" stroke-width="63" stroke-linecap="round"/><circle cx="989" cy="302" r="63" fill="#929cff"/></g>${BAG}</g></g></svg>`;
})();
