/**
 * 관세법인 더블유 홈페이지: 관세청 주간 고시환율
 * - 공공데이터포털 '관세청_관세환율정보(GW)'에서 환율을 받아 두고, 홈페이지 fx.js에 JSON으로 내보냅니다.
 * - 처음 한 번:
 *   1. 프로젝트 설정 > 스크립트 속성에 CUSTOMS_FX_KEY = 공공데이터포털 인증키 추가(코드에는 적지 않습니다)
 *   2. setup 실행(권한 허용). 실행 로그에 이번 주 환율이 보이면 정상입니다.
 *   3. 배포 > 새 배포 > 웹 앱(실행: 나, 액세스: 모든 사용자). 주소를 fx.js의 FX_API에 넣습니다.
 * - 이후 매일 아침 자동으로 확인합니다. 코드를 고치면 배포 관리 > 수정 > 새 버전(주소 유지).
 */
const API = 'https://apis.data.go.kr/1220000/retrieveTrifFxrtInfo/getRetrieveTrifFxrtInfo';
const KIND = { exp: '1', imp: '2' };
// 1단위 금액이 너무 작아 100단위로 보여 주는 통화. 값이 기준보다 작으면 1단위 고시로 보고 100을 곱합니다.
const PER100 = { JPY: 50, VND: 1, IDR: 1 };
// 응답이 엉뚱할 때 잘못된 환율을 싣지 않기 위한 범위
const SANE = { USD: [500, 3000], EUR: [500, 4000], JPY: [300, 3000], CNY: [50, 500] };

function setup() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'update').forEach(t => ScriptApp.deleteTrigger(t));
  [0, 6].forEach(h => ScriptApp.newTrigger('update').timeBased().inTimezone('Asia/Seoul').everyDays(1).atHour(h).create());
  update();
  weeks_().forEach(w => console.log(`${w.from} ~ ${w.to} 수입 USD ${w.imp.USD[0]}, JPY(100) ${w.imp.JPY[0]} / 수출 USD ${w.exp.USD[0]}, JPY(100) ${w.exp.JPY[0]}`));
}

/** 이번 주와 다음 주는 정정 고시에 대비해 매번 다시 받고, 지난주(전주 대비용)는 없을 때만 받습니다. 받기에 실패하면 기존 값을 둡니다. 이번 주가 없으면 오류로 끝나 구글이 메일로 알려 줍니다. */
function update() {
  const props = PropertiesService.getScriptProperties();
  const key = decodeURIComponent((props.getProperty('CUSTOMS_FX_KEY') || '').trim());
  if (!key) throw new Error('스크립트 속성 CUSTOMS_FX_KEY가 없습니다.');
  const sunday = sunday_(new Date()), problems = [];
  [-7, 0, 7].forEach(n => {
    const from = addDays_(sunday, n);
    if (n < 0 && props.getProperty('week_' + from)) return;
    try {
      const w = { from: from, to: addDays_(from, 6) };
      Object.keys(KIND).forEach(k => { w[k] = parse_(request_(from, KIND[k], key), from); });
      if (w.exp && w.imp) props.setProperty('week_' + from, JSON.stringify(w));
    } catch (e) {
      problems.push(`${from}: ${e.message}`);
      console.warn(`${from}: ${e.message}`);
    }
  });
  props.getKeys().filter(k => k.indexOf('week_') === 0 && k < 'week_' + addDays_(sunday, -7)).forEach(k => props.deleteProperty(k));
  if (!props.getProperty('week_' + sunday)) throw new Error('이번 주 고시환율을 받지 못했습니다. ' + problems.join(' / '));
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({ weeks: weeks_() })).setMimeType(ContentService.MimeType.JSON);
}

function weeks_() {
  const all = PropertiesService.getScriptProperties().getProperties();
  return Object.keys(all).filter(k => k.indexOf('week_') === 0).sort().map(k => JSON.parse(all[k]));
}

function request_(from, kind, key) {
  const url = `${API}?serviceKey=${encodeURIComponent(key)}&aplyBgnDt=${from.replace(/-/g, '')}&weekFxrtTpcd=${kind}`;
  let problem = '';
  for (let i = 0; i < 3; i++) {
    if (i) Utilities.sleep(3000 * i);
    try {
      const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
      if (res.getResponseCode() === 200) return res.getContentText('UTF-8');
      problem = 'HTTP ' + res.getResponseCode();
    } catch (e) {
      problem = '연결 실패'; // 오류 원문에는 인증키가 든 주소가 있어 남기지 않습니다.
    }
  }
  throw new Error(`관세청 API에 연결하지 못했습니다(${problem})`);
}

/** 응답을 {통화: [환율, 단위]}로 바꿉니다. 아직 고시되지 않은 주는 null. */
function parse_(xml, from) {
  const tag = (s, name) => { const m = s.match(new RegExp(`<${name}>([^<]*)</${name}>`)); return m ? m[1].trim() : ''; };
  const auth = tag(xml, 'returnAuthMsg'), code = tag(xml, 'resultCode');
  if (auth) throw new Error('인증 오류 ' + auth);
  if (code !== '00' && code !== '0') throw new Error(`API 오류 ${code} ${tag(xml, 'resultMsg')}`);
  const rates = {};
  (xml.match(/<item>[\s\S]*?<\/item>/g) || []).forEach(item => {
    const cur = tag(item, 'currSgn'), start = tag(item, 'aplyBgnDt').replace(/-/g, '');
    let value = tag(item, 'fxrt').replace(/,/g, '');
    if (!/^[A-Z]{3}$/.test(cur) || !/^\d+(\.\d+)?$/.test(value) || cur === 'KRW') return;
    if (start !== from.replace(/-/g, '')) throw new Error(`적용개시일이 다릅니다(요청 ${from}, 응답 ${start})`);
    if (PER100[cur] && +value < PER100[cur]) value = times100_(value);
    rates[cur] = [value, PER100[cur] ? 100 : 1];
  });
  if (!Object.keys(rates).length) return null;
  Object.keys(SANE).forEach(c => {
    if (!rates[c] || !(+rates[c][0] > SANE[c][0] && +rates[c][0] < SANE[c][1])) throw new Error(`${c} 환율이 없거나 예상 범위를 벗어났습니다(${rates[c] || '-'})`);
  });
  return rates;
}

/** 소수점만 두 자리 옮깁니다(반올림 오차 없이). */
function times100_(s) {
  const p = s.split('.'), d = (p[1] || '').padEnd(2, '0');
  return (p[0] + d.slice(0, 2)).replace(/^0+(?=\d)/, '') + (d.length > 2 ? '.' + d.slice(2) : '');
}

function sunday_(now) {
  const today = Utilities.formatDate(now, 'Asia/Seoul', 'yyyy-MM-dd');
  return addDays_(today, -new Date(today + 'T00:00:00Z').getUTCDay());
}

function addDays_(day, n) {
  return new Date(Date.parse(day + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
}
