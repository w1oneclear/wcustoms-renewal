/* W 소식(회사 소식·보도자료·공지) 데이터
 * NEWS_API: 구글 시트 Apps Script 웹 앱 주소(…/exec). 비어 있거나 응답이 없으면 아래 NEWS_SEED를 보여 줍니다.
 * 시트 열: 게시 | 날짜 | 분류 | 제목 | 요약 | 본문 | 대표 이미지 | 원문 링크 | 제목(영문) | 요약(영문) | 본문(영문) | 제목(일문) | 요약(일문) | 본문(일문)
 */
(()=>{
const NEWS_API='https://script.google.com/macros/s/AKfycbyf-hxUv_tN9tu3CtumryTrWyMxzVvcU_BV-4L42TlniWnZ7MR09F7CmNeTYYOKWhDS/exec';
const CAT={news:{ko:'회사 소식',en:'News',ja:'ニュース'},press:{ko:'보도자료',en:'Press',ja:'プレス'},notice:{ko:'공지',en:'Notice',ja:'お知らせ'}};
const L3=(ko,en,ja)=>({ko,en:en||ko,ja:ja||en||ko});
const SEED=[
 {id:'2026-12-15-renewal',date:'2026-12-15',cat:'notice',
  t:L3('관세법인 더블유 홈페이지 새 단장 안내','Our website has been renewed','ホームページリニューアルのお知らせ'),
  s:L3('관세통상 통합솔루션과 W1 OneClear를 중심으로 홈페이지를 새롭게 열었습니다.','We have relaunched our website around our total customs and trade solution and W1 OneClear.','関税通商トータルソリューションとW1 OneClearを中心にホームページを刷新しました。'),
  b:L3('관세법인 더블유 홈페이지가 새롭게 단장했습니다.\n\n수출입 업종별 기업을 위한 관세통상 통합솔루션, 5대 전문 서비스(수출입통관·관세조사/자율심사·관세환급·FTA·AEO), 고객사와 업무를 실시간으로 공유하는 W1 OneClear를 한눈에 보실 수 있습니다.\n\n국문·영문·일문으로 제공되며, 관세통상 중요공고와 실무 가이드도 꾸준히 업데이트하겠습니다.','Our website has been renewed.\n\nYou can now see our total customs and trade solution by industry, our five specialist services (customs clearance, customs audits, duty refunds, FTA and AEO), and W1 OneClear, which shares project progress with clients in real time.\n\nThe site is available in Korean, English and Japanese, and we will keep updating key notices and practical guides.','関税法人ダブリューのホームページをリニューアルしました。\n\n業種別の関税通商トータルソリューション、5つの専門サービス(輸出入通関・関税調査/自律審査・関税還付・FTA・AEO)、お客様と業務をリアルタイムで共有するW1 OneClearをご覧いただけます。\n\n韓国語・英語・日本語でご案内し、重要公告や実務ガイドも随時更新してまいります。'),img:'',link:''},
 {id:'2024-10-15-10th',date:'2024-10-15',cat:'news',
  t:L3('관세법인 더블유 창립 10주년','W Customs marks its 10th anniversary','関税法人ダブリュー創立10周年'),
  s:L3('함께해 주신 파트너 여러분께 감사드립니다.','Thank you to all our partners.','ご愛顧いただいたパートナーの皆さまに感謝申し上げます。'),
  b:L3('관세법인 더블유가 창립 10주년을 맞았습니다.\n\n그동안 함께해 주신 파트너 여러분께 깊이 감사드리며, 앞으로도 수출입 기업의 든든한 관세통상 파트너가 되겠습니다.','W Customs Advisory has marked its 10th anniversary.\n\nWe thank all the partners who have worked with us and will continue to be a reliable customs and trade partner for importers and exporters.','関税法人ダブリューは創立10周年を迎えました。\n\nこれまでご愛顧いただいたパートナーの皆さまに心より感謝申し上げ、今後も輸出入企業の頼れる関税通商パートナーであり続けます。'),img:'',link:''}
];
const norm=x=>{const l=(k)=>L3(x[k]||'',x[k+'_en']||'',x[k+'_ja']||'');
 return {id:String(x.id||x.date+'-'+x.t),date:String(x.date||'').slice(0,10),cat:CAT[x.cat]?x.cat:'news',t:l('t'),s:l('s'),b:l('b'),img:/^https:\/\//.test(x.img||'')?x.img:'',link:/^https?:\/\//.test(x.link||'')?x.link:''}};
let P=null;
window.NEWS_CAT=CAT;
window.loadNews=()=>P||(P=(NEWS_API?fetch(NEWS_API,{cache:'no-store'}).then(r=>r.json()).then(d=>{const a=(d.items||[]).map(norm).filter(x=>x.t.ko);if(!a.length)throw 0;return a}).catch(()=>SEED):Promise.resolve(SEED)).then(a=>a.slice().sort((p,q)=>q.date.localeCompare(p.date))));
})();
