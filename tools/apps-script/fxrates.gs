/**
 * 관세법인 더블유 홈페이지: 관세청 주간 고시환율 + 항만·공항 날씨
 * - 공공데이터포털 '관세청_관세환율정보(GW)'에서 환율을 받아 두고, 홈페이지 fx.js에 JSON으로 내보냅니다.
 * - 공공데이터포털 '기상청_단기예보 조회서비스'에서 항만·공항 5곳의 날씨를 매시간 받아 같은 JSON(wx)에 담습니다. 화면은 wx.js가 그립니다.
 * - 처음 한 번:
 *   1. 프로젝트 설정 > 스크립트 속성에 CUSTOMS_FX_KEY = 공공데이터포털 인증키 추가(코드에는 적지 않습니다)
 *   2. setup 실행(권한 허용). 실행 로그에 이번 주 환율이 보이면 정상입니다.
 *   3. 배포 > 새 배포 > 웹 앱(실행: 나, 액세스: 모든 사용자). 주소를 fx.js의 FX_API에 넣습니다.
 * - 날씨를 더할 때: 이 코드로 전체를 바꾸고 setupWeather 실행 후 배포 관리 > 수정 > 새 버전. 인증키는 환율과 같은 것을 씁니다.
 *   날씨를 신청한 공공데이터포털 계정이 다르면 스크립트 속성 KMA_KEY에 그 계정의 인증키를 넣습니다.
 * - 이후 환율은 매일, 날씨는 매시간 자동으로 확인합니다. 코드를 고치면 배포 관리 > 수정 > 새 버전(주소 유지).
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
  return ContentService.createTextOutput(JSON.stringify({ weeks: weeks_(), wx: ports_() })).setMimeType(ContentService.MimeType.JSON);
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

/* ---------- 항만·공항 날씨 ---------- */
const KMA = 'https://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/';
// 기상청 예보 격자(5km). 부산항·인천항은 신항 기준입니다.
const PORTS = { busan: [94, 73], incheon: [54, 122], pyeongtaek: [58, 114], gwangyang: [73, 69], icn: [51, 124] };
const WIND = 14;       // 강풍 표시 기준(m/s). 기상청 강풍주의보의 풍속 기준과 같습니다.
const AHEAD = 12;      // 몇 시간 뒤까지의 강풍·눈·비를 미리 알릴지
const KEEP = 3 * 36e5; // 이보다 오래된 값은 내보내지 않습니다.
const HOUR = 36e5;

/** 날씨를 처음 켤 때 한 번 실행합니다. 실행 로그에 5곳의 날씨가 보이면 정상입니다. */
function setupWeather() {
  updateWeather();
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'updateWeather').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('updateWeather').timeBased().everyHours(1).create();
  ports_().forEach(p => console.log(`${p.id} ${p.t}도 ${p.sky} 바람 ${p.wind}m/s ${p.al ? `예상: ${p.al.k} ${p.al.d ? '내일 ' : ''}${p.al.h}시` : ''}`));
}

/** 한 곳이 실패하면 그곳만 이전 값을 둡니다. 보여 줄 값이 하나도 없으면 오류로 끝나 구글이 메일로 알려 줍니다. */
function updateWeather() {
  const props = PropertiesService.getScriptProperties();
  const key = decodeURIComponent((props.getProperty('KMA_KEY') || props.getProperty('CUSTOMS_FX_KEY') || '').trim());
  if (!key) throw new Error('스크립트 속성 CUSTOMS_FX_KEY가 없습니다.');
  const problems = [];
  Object.keys(PORTS).forEach(id => {
    try {
      props.setProperty('port_' + id, JSON.stringify(port_(id, key, Date.now())));
    } catch (e) {
      problems.push(`${id}: ${e.message}`);
      console.warn(`${id}: ${e.message}`);
    }
  });
  if (!ports_().length) throw new Error('날씨를 받지 못했습니다. ' + problems.join(' / '));
}

function ports_() {
  const props = PropertiesService.getScriptProperties().getProperties();
  return Object.keys(PORTS).map(id => JSON.parse(props['port_' + id] || 'null')).filter(p => p && Date.now() - Date.parse(p.time) < KEEP);
}

function port_(id, key, now) {
  const xy = PORTS[id];
  // 실황은 매시 정각 값이 10분 뒤쯤, 예보는 2시부터 3시간 간격 발표가 10분 뒤쯤 나옵니다. 아직 없으면 바로 앞 발표를 씁니다.
  const obsAt = Math.floor((now - 12 * 6e4) / HOUR) * HOUR;
  const obs = first_([obsAt, obsAt - HOUR], t => kma_('getUltraSrtNcst', t, xy, key, 100));
  const kst = new Date(now - 12 * 6e4 + 9 * HOUR).getUTCHours(), fcAt = obsAt - ((kst + 1) % 3) * HOUR;
  const fc = first_([fcAt, fcAt - 3 * HOUR], t => kma_('getVilageFcst', t, xy, key, 500));

  const cur = {};
  obs.items.forEach(i => { cur[i.category] = Number(i.obsrValue); });
  const ok = (v, lo, hi) => typeof v === 'number' && v >= lo && v <= hi;
  if (!ok(cur.T1H, -40, 50) || !ok(cur.WSD, 0, 90) || !ok(cur.PTY, 0, 7)) throw new Error('실황 값이 없거나 범위를 벗어났습니다');

  const hours = {};
  fc.items.forEach(i => {
    const t = Date.parse(`${i.fcstDate.replace(/(\d{4})(\d\d)(\d\d)/, '$1-$2-$3')}T${i.fcstTime.slice(0, 2)}:00:00+09:00`);
    (hours[t] = hours[t] || {})[i.category] = Number(i.fcstValue);
  });
  const coming = Object.keys(hours).map(Number).sort((a, b) => a - b).filter(t => t > now - HOUR && t <= now + AHEAD * HOUR);
  if (!coming.length) throw new Error('예보 값이 없습니다');

  const sky = wet_(cur.PTY) || { 1: 'sun', 3: 'part', 4: 'cloud' }[hours[coming[0]].SKY];
  if (!sky) throw new Error('하늘상태 값이 없습니다');
  const out = { id: id, time: new Date(obs.at).toISOString(), t: Math.round(cur.T1H) || 0, sky: sky, wind: Math.round(cur.WSD), al: null };
  // 하역에 영향이 큰 순서(강풍, 눈, 비)로 하나만 알립니다. 지금 이미 그런 날씨면 알리지 않습니다.
  const snowy = k => k === 'snow' || k === 'sleet';
  const later = coming.filter(t => t > now);
  const find = test => later.find(t => test(hours[t]));
  const alerts = [
    ['wind', cur.WSD >= WIND ? 0 : find(h => ok(h.WSD, WIND, 90))],
    ['snow', snowy(sky) ? 0 : find(h => snowy(wet_(h.PTY)))],
    ['rain', wet_(cur.PTY) ? 0 : find(h => wet_(h.PTY) === 'rain')]
  ].filter(a => a[1]);
  if (alerts.length) {
    const day = t => Math.floor((t + 9 * HOUR) / 864e5);
    out.al = { k: alerts[0][0], h: new Date(alerts[0][1] + 9 * HOUR).getUTCHours(), d: day(alerts[0][1]) - day(now) };
  }
  return out;
}

/** 강수형태 코드: 1 비, 2 비/눈, 3 눈, 4 소나기, 5 빗방울, 6 빗방울·눈날림, 7 눈날림. 강수가 없으면 빈 글자. */
function wet_(pty) {
  return { 1: 'rain', 2: 'sleet', 3: 'snow', 4: 'rain', 5: 'rain', 6: 'sleet', 7: 'snow' }[pty] || '';
}

function first_(times, get) {
  let problem;
  for (const t of times) {
    try { return { at: t, items: get(t) }; } catch (e) { problem = e; }
  }
  throw problem;
}

function kma_(name, at, xy, key, rows) {
  const k = new Date(at + 9 * HOUR).toISOString();
  const url = `${KMA}${name}?serviceKey=${encodeURIComponent(key)}&dataType=JSON&pageNo=1&numOfRows=${rows}&base_date=${k.slice(0, 10).replace(/-/g, '')}&base_time=${k.slice(11, 13)}00&nx=${xy[0]}&ny=${xy[1]}`;
  let res;
  try {
    res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  } catch (e) {
    throw new Error('기상청 API 연결 실패'); // 오류 원문에는 인증키가 든 주소가 있어 남기지 않습니다.
  }
  const code = res.getResponseCode(), text = res.getContentText('UTF-8');
  if (code === 401 || code === 403 || /SERVICE_KEY_IS_NOT_REGISTERED|SERVICE_ACCESS_DENIED/.test(text)) throw new Error("인증 오류. 공공데이터포털에서 '기상청_단기예보 조회서비스' 활용신청이 된 계정의 인증키인지 확인해 주세요");
  let body;
  try { body = JSON.parse(text).response; } catch (e) { throw new Error(`기상청 API 응답을 읽지 못했습니다(HTTP ${code})`); }
  if (!body || !body.header || body.header.resultCode !== '00') throw new Error(`기상청 API 오류 ${body && body.header ? body.header.resultCode + ' ' + body.header.resultMsg : code}`);
  return body.body.items.item;
}
