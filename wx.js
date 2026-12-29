/* 주요 항만·공항 날씨: 메인 화면 고시환율 아래 줄(#wxh)
 * 값은 fx.js가 받은 응답의 wx(코드 tools/apps-script/fxrates.gs, 기상청 단기예보 조회서비스, 매시간 갱신)를 쓴다.
 * 값이 없거나 3시간 넘게 지난 곳은 보이지 않고, 모두 없으면 날씨 줄을 숨긴다.
 * 주소 뒤에 ?wx=sun|rain|wind|snow 를 붙이면 예시 값으로 화면만 확인한다('예시' 표시가 함께 나온다).
 */
(()=>{
const L3=window.L3,esc=window.esc,box=document.getElementById('wxh');
if(!box)return;
const g=v=>v[window.W.lang]||v.ko;
const PORT={busan:L3('부산항','Busan Port','釜山港'),incheon:L3('인천항','Incheon Port','仁川港'),pyeongtaek:L3('평택항','Pyeongtaek Port','平沢港'),gwangyang:L3('광양항','Gwangyang Port','光陽港'),icn:L3('인천공항','Incheon Airport','仁川空港')};
const SKY={sun:L3('맑음','Clear','晴れ'),part:L3('구름 많음','Mostly cloudy','雲が多い'),cloud:L3('흐림','Overcast','曇り'),rain:L3('비','Rain','雨'),sleet:L3('비 또는 눈','Rain or snow','雨または雪'),snow:L3('눈','Snow','雪')};
const T={t:L3('항만·공항 날씨','Port & airport weather','港湾・空港の天気'),at:t=>L3(`${t} 기준`,`As of ${t}`,`${t} 時点`),src:L3('자료: 기상청','Source: Korea Meteorological Administration','資料:韓国気象庁'),wind:L3('바람','Wind','風'),demo:L3('예시','Sample','サンプル')};
// 바람은 기상청 강풍주의보 기준(풍속 14m/s)과 같은 값부터 알린다. 특보 자체를 뜻하지는 않는다.
const AL={wind:['강풍','Strong wind','強風'],snow:['눈','Snow','雪'],rain:['비','Rain','雨']};
const when=a=>{const[ko,en,ja]=AL[a.k];return L3(`${a.d?'내일 ':''}${a.h}시부터 ${ko} 예상`,`${en} from ${a.h}:00${a.d?' tomorrow':''}`,`${a.d?'明日':''}${a.h}時から${ja}の予想`)};
const NOW=L3('지금 바람이 강해요','Strong wind now','現在 強風');
const list=(a,l)=>a.map(p=>PORT[p][l]).join(l==='ko'?'·':l==='ja'?'・':', ');
const SAY={calm:()=>L3('당분간 항만과 공항에 강풍·비·눈 소식이 없어요.','No strong wind, rain or snow expected at the ports or the airport for now.','当面、港と空港に強風・雨・雪の予報はありません。'),
 sun:()=>L3('지금 항만도 공항도 날씨가 좋아요.','Good weather at the ports and the airport right now.','ただいま港も空港もよいお天気です。'),
 rain:a=>L3(`${list(a,'ko')}에 비 소식이 있어요. 젖으면 안 되는 화물은 미리 확인해 보세요.`,`Rain expected at ${list(a,'en')}. Check cargo that must stay dry.`,`${list(a,'ja')}は雨の予報です。濡れてはいけない貨物は事前にご確認ください。`),
 wind:a=>L3(`${list(a,'ko')}에 강한 바람 소식이 있어요. 하역 일정이 늦어질 수 있으니 확인해 보세요.`,`Strong wind at ${list(a,'en')}. Cargo handling may be delayed, so check your schedule.`,`${list(a,'ja')}は強風の予報です。荷役が遅れる場合があるため、日程をご確認ください。`),
 snow:a=>L3(`${list(a,'ko')}에 눈 소식이 있어요. 운송 일정을 여유 있게 잡아 보세요.`,`Snow expected at ${list(a,'en')}. Allow extra time for transport.`,`${list(a,'ja')}は雪の予報です。輸送日程に余裕をお持ちください。`)};
const CL='M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11.3 1.7A3.2 3.2 0 0 0 7 18z',UP='M7 14h10a3.5 3.5 0 0 0 0-7 5.5 5.5 0 0 0-10.3 1.5A2.8 2.8 0 0 0 7 14z';
const drop='<path d="M8 17l-1 3.5M12.5 17l-1 3.5M17 17l-1 3.5" stroke="#3b7be0"/>',flake='<g fill="#5aa8e6"><circle cx="8" cy="18" r="1.4"/><circle cx="12.5" cy="20.5" r="1.4"/><circle cx="17" cy="18" r="1.4"/></g>',cloud=`<path d="${UP}" fill="#cfd9e8" stroke="#6f86ab"/>`;
const IC={sun:'<circle cx="12" cy="12" r="4.7" fill="#ffc24a" stroke="#f0a020"/><path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7" stroke="#f0a020"/>',
 moon:'<path d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1z" fill="#ffd970" stroke="#e0a83a"/>',
 part:'<circle cx="9" cy="8.5" r="4" fill="#ffc24a" stroke="#f0a020"/><path d="M9 20h9a3.7 3.7 0 0 0 0-7.4 5.3 5.3 0 0 0-9.9 1.6A3 3 0 0 0 9 20z" fill="#eef2f7" stroke="#8fa0b8"/>',
 cloud:`<path d="${CL}" fill="#dfe6f0" stroke="#8fa0b8"/>`,rain:cloud+drop,snow:cloud+flake,sleet:cloud+'<path d="M8 17l-1 3.5M16.5 17l-1 3.5" stroke="#3b7be0"/><circle cx="12" cy="19.5" r="1.5" fill="#5aa8e6"/>'};
const icon=k=>`<svg class="wi" viewBox="0 0 24 24" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
// 위니: 공식 시트의 '맑음 선글라스 / 비 우산 / 눈 목도리' 포즈. 강풍은 기본 모습에 바람결만 더했다.
const B='M574 131C770 131 916 330 916 531C916 690 830 801 768 801C735 801 712 770 683 770C645 770 630 814 574 814C520 814 502 770 465 770C436 770 420 793 385 793C318 793 235 690 235 530C235 330 380 131 574 131Z';
const EYE='<ellipse cx="476" cy="491" rx="38" ry="54" fill="#16224a"/><ellipse cx="647" cy="491" rx="38" ry="54" fill="#16224a"/><circle cx="488" cy="473" r="14" fill="#fff"/><circle cx="659" cy="473" r="14" fill="#fff"/>';
const SMILE='<path d="M522 579Q562 618 604 579" fill="none" stroke="#16224a" stroke-width="21" stroke-linecap="round"/>';
const POSE={calm:[EYE+SMILE,''],sun:['<path d="M360 440H765" stroke="#16224a" stroke-width="26"/><path d="M382 440H546V478Q546 548 464 548Q382 548 382 478Z" fill="#16224a"/><path d="M580 440H744V478Q744 548 662 548Q580 548 580 478Z" fill="#16224a"/><path d="M412 466L452 458M610 466L650 458" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".6"/>'+SMILE,''],
 rain:[EYE+SMILE,'<path d="M574 30V-10" stroke="#8a5a3c" stroke-width="24" stroke-linecap="round"/><path d="M574 10C370 10 236 110 214 232Q258 196 304 232Q350 196 394 232Q440 196 484 232Q530 196 574 232Q620 196 664 232Q710 196 754 232Q800 196 844 232Q890 196 934 232C912 110 778 10 574 10Z" fill="#e8452c"/>'],
 snow:[EYE+SMILE,'<path d="M252 640Q574 770 902 640L912 706Q574 850 244 706Z" fill="#e8452c"/><path d="M700 748L790 730L812 880L728 892Z" fill="#c9341d"/>'],
 wind:[EYE+'<ellipse cx="562" cy="592" rx="22" ry="26" fill="#16224a"/>','<g fill="none" stroke="#7f97bd" stroke-width="26" stroke-linecap="round"><path d="M-20 360H120C190 360 190 262 126 262C96 262 82 284 88 306"/><path d="M-70 450H180"/><path d="M-10 540H110C174 540 174 632 116 632C90 632 76 614 82 594"/></g>']};
const winnie=k=>`<svg viewBox="${k==='wind'?'-90 -50 1030 1030':'94 -20 960 960'}" aria-hidden="true"><defs><radialGradient id="wxb" gradientUnits="userSpaceOnUse" cx="490" cy="333" r="530"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="#bfe9ff"/><stop offset=".62" stop-color="#7f8cff"/><stop offset="1" stop-color="#5b3fd6"/></radialGradient><radialGradient id="wxm" gradientUnits="userSpaceOnUse" cx="712" cy="680" r="430"><stop offset="0" stop-color="#7ff0d8" stop-opacity=".9"/><stop offset="1" stop-color="#7ff0d8" stop-opacity="0"/></radialGradient></defs><ellipse cx="574" cy="880" rx="270" ry="34" fill="#16224a" opacity=".12"/><path d="${B}" fill="url(#wxb)"/><path d="${B}" fill="url(#wxm)"/><ellipse cx="413" cy="293" rx="88" ry="56" transform="rotate(-20 413 293)" fill="#fff" opacity=".75"/><g fill="#ff8fb1" opacity=".7"><ellipse cx="413" cy="563" rx="45" ry="27"/><ellipse cx="710" cy="563" rx="45" ry="27"/></g>${POSE[k].join('')}</svg>`;
// 예시 값(화면 확인용). [기온, 하늘, 풍속, 알림 종류, 시각]
const S={sun:{busan:[7,'sun',3],incheon:[2,'sun',4],pyeongtaek:[2,'sun',3],gwangyang:[6,'part',3],icn:[1,'sun',5]},
 rain:{busan:[9,'rain',6],incheon:[5,'cloud',5],pyeongtaek:[5,'cloud',4],gwangyang:[8,'rain',5],icn:[4,'cloud',6]},
 wind:{busan:[6,'part',9,'wind',15],incheon:[1,'cloud',7],pyeongtaek:[2,'cloud',5,'snow',21],gwangyang:[6,'sun',6],icn:[0,'cloud',8]},
 snow:{busan:[4,'cloud',4],incheon:[-2,'snow',5],pyeongtaek:[-1,'cloud',4,'snow',15],gwangyang:[3,'part',3],icn:[-3,'snow',6]}};
const q=new URLSearchParams(location.search).get('wx'),demo=Object.hasOwn(S,q||'');
const kst=t=>new Date(Date.parse(t)+9*36e5).toISOString();
let d=null;
const kind=p=>p.wind>=14||p.al?.k==='wind'?'wind':/snow|sleet/.test(p.sky)||p.al?.k==='snow'?'snow':p.sky==='rain'||p.al?.k==='rain'?'rain':'sun';
function draw(){
 const sec=box.closest('section');box.closest('.dayr').hidden=!d;sec.hidden=[...sec.querySelectorAll('.dayr')].every(r=>r.hidden);if(!d)return;
 const hr=+d.at.slice(-5,-3),night=hr<6||hr>=19;
 // 여러 곳의 날씨가 다르면 하역에 영향이 큰 순서(바람, 눈, 비)로 위니의 모습과 말을 고른다.
 const ks=d.ports.map(kind),top=['wind','snow','rain'].find(k=>ks.includes(k))||(!night&&d.ports.filter(p=>p.sky==='sun'||p.sky==='part').length*2>d.ports.length?'sun':'calm'),who=d.ports.filter((p,i)=>ks[i]===top).map(p=>p.id);
 box.innerHTML=`<div class="fxl"><h2>${esc(g(T.t))}${demo?`<em class="wd">${esc(g(T.demo))}</em>`:''}</h2><p>${esc(g(T.at(d.at)))}<br>${esc(g(T.src))}</p></div><div><p class="wxs"><span>${winnie(top)}</span><b>${esc(g(SAY[top](who)))}</b></p><ul>${d.ports.map(p=>{const al=p.al?when(p.al):p.wind>=14?NOW:null;return `<li${al?` class="al"`:''}><b class="wn1">${esc(g(PORT[p.id]))}</b><span class="wt">${icon(night&&p.sky==='sun'?'moon':p.sky)}<b>${p.t}°</b><small>${esc(g(SKY[p.sky]))}</small></span><span class="ww">${esc(g(T.wind))} ${p.wind}m/s</span>${al?`<span class="wa">${esc(g(al))}</span>`:''}</li>`}).join('')}</ul></div>`;
}
const before=window.onLang;
window.onLang=l=>{if(before)before(l);draw()};
const load=(ports,at)=>{d={at,ports};draw()};
if(demo)load(Object.keys(PORT).map(id=>{const[t,sky,wind,k,h]=S[q][id];return{id,t,sky,wind,al:k?{k,h,d:0}:null}}),'2026.12.29 13:00');
else if(window.W_DAY)window.W_DAY.then(x=>{
 const ports=(x.wx||[]).filter(p=>PORT[p.id]&&SKY[p.sky]&&(!p.al||AL[p.al.k])&&Date.now()-Date.parse(p.time)<108e5);
 if(!ports.length)return;
 const at=kst(ports.map(p=>p.time).sort()[0]);
 load(ports,at.slice(0,10).replace(/-/g,'.')+' '+at.slice(11,16));
}).catch(()=>{});
})();
