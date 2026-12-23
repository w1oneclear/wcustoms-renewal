/**
 * 관세법인 더블유 뉴스레터 PDF 신청 → 메일 발송
 * - 홈페이지 신청을 이 스프레드시트의 '뉴스레터신청' 시트에 기록하고, 해당 호 PDF를 신청자 메일로 첨부 발송합니다.
 * - PDF는 회사 드라이브의 비공개 폴더 '홈페이지 뉴스레터 PDF'에 둡니다. 파일 이름에 '2027-01' 또는 '2027년 1월'이 들어 있어야 합니다.
 * - 처음 한 번: setup 실행(권한 허용) → 배포 > 새 배포 > 웹 앱(실행: 나, 액세스: 모든 사용자)
 * - 코드를 고치면 배포 관리 > 수정 > 새 버전 (주소 유지)
 */
const TEAM = 'aeo@wcustoms.com';
const BRAND = '관세법인 더블유';
const SHEET = '뉴스레터신청';
const FOLDER = '홈페이지 뉴스레터 PDF';
const HEAD = ['신청 시각', '회사명', '성함', '이메일', '신청 호', '개인정보 동의', '뉴스레터 수신 동의', '화면 언어', '발송 상태', '수신거부일'];
const COL = { at: 0, email: 3, issue: 4, news: 6, status: 8, optout: 9 };
const WAIT = '대기';                       // 이 글자로 시작하는 줄은 [미발송 다시 보내기] 대상
const PER_EMAIL = 6, PER_DAY = 60;         // 같은 주소 6시간당 / 전체 하루 신청 한도(남용 방지)
const RESERVE = 20;                        // 이 계정의 하루 메일 한도(100통)를 상담 신청 알림과 함께 쓰므로 남겨 두는 몫
// 이미 발행한 호는 setup이 저장소 기록에서 드라이브로 옮겨 담습니다.
const SEED = 'https://raw.githubusercontent.com/w1oneclear/wcustoms-renewal/8acd65b/newsletter/';
const SEED_ISSUES = ['2026-10', '2026-11', '2026-12'];

function onOpen() {
  SpreadsheetApp.getUi().createMenu('뉴스레터').addItem('미발송 다시 보내기', 'resendWaiting').addToUi();
}

function setup() {
  sheet_();
  const folder = folder_();
  SEED_ISSUES.forEach(id => {
    if (findPdf_(id)) return;
    folder.createFile(UrlFetchApp.fetch(SEED + pdfName_(id)).getBlob().setName(pdfName_(id)));
  });
  console.log('준비된 호: ' + issues_().join(', ') + ' / 폴더: ' + folder.getUrl() + ' / 오늘 남은 메일: ' + MailApp.getRemainingDailyQuota());
}

/** 발송 준비가 된 호 목록 확인용. 신청자 정보는 내보내지 않습니다. */
function doGet() { return out_({ success: true, issues: issues_() }); }

function doPost(e) {
  let lock;
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d._honey) return out_({ success: true });
    const company = clip_(d.company, 100), name = clip_(d.name, 50), email = clip_(d.email, 200).toLowerCase(), issue = String(d.issue || '');
    if (!company || !name || !isEmail_(email) || !/^20\d\d-(0[1-9]|1[0-2])$/.test(issue)) return out_({ success: false, message: 'invalid' });
    if (d.privacy !== true) return out_({ success: false, message: 'consent' });

    lock = LockService.getScriptLock();
    lock.waitLock(25000);
    const cache = CacheService.getScriptCache();
    const emailKey = 'e_' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, email));
    const dayKey = 'd_' + Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyyMMdd');
    const byEmail = +cache.get(emailKey) || 0;
    if (byEmail >= PER_EMAIL) return out_({ success: false, message: 'too_many' });
    const props = PropertiesService.getScriptProperties();
    const today = JSON.parse(props.getProperty('sent') || '{}');
    const count = today.day === dayKey ? today.n : 0;
    if (count >= PER_DAY) return out_({ success: false, message: 'too_many' });
    cache.put(emailKey, String(byEmail + 1), 21600);
    props.setProperty('sent', JSON.stringify({ day: dayKey, n: count + 1 }));

    const sh = sheet_();
    if (today.day !== dayKey) purge_(sh);
    const row = [now_(), company, name, email, issue, '동의', d.news === true ? '동의' : '미동의', clip_(d.lang, 2), WAIT, ''];
    const at = sh.getLastRow() + 1;
    if (at > sh.getMaxRows()) sh.insertRowAfter(at - 1);
    // appendRow는 '2026-12'를 날짜로 바꾸므로 글자 형식을 지정해 넣습니다.
    sh.getRange(at, 1, 1, HEAD.length).setNumberFormat('@').setValues([row.map(cell_)]);
    const status = deliver_(row);
    sh.getRange(at, COL.status + 1).setValue(status);
    if (status.indexOf(WAIT) === 0) { alert_(issue, status, cache); return out_({ success: true, pending: true }); }
    return out_({ success: true });
  } catch (err) {
    console.error(err);
    return out_({ success: false, message: 'server' });
  } finally {
    if (lock) lock.releaseLock();
  }
}

/** 메뉴: PDF를 늦게 올렸거나 메일 한도에 걸려 못 보낸 신청을 다시 보냅니다. */
function resendWaiting() {
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    const sh = sheet_();
    let sent = 0, left = 0;
    sh.getDataRange().getDisplayValues().forEach((r, i) => {
      if (!i || r[COL.status].indexOf(WAIT) !== 0) return;
      const status = deliver_(r);
      sh.getRange(i + 1, COL.status + 1).setValue(status);
      status.indexOf(WAIT) === 0 ? left++ : sent++;
    });
    SpreadsheetApp.getActive().toast(`발송 ${sent}건, 남은 대기 ${left}건`, '뉴스레터');
  } finally { lock.releaseLock(); }
}

function deliver_(r) {
  try {
    const file = findPdf_(r[COL.issue]);
    if (!file) return WAIT + ': 드라이브에 PDF 없음';
    if (MailApp.getRemainingDailyQuota() <= RESERVE) return WAIT + ': 오늘 메일 발송 한도 초과';
    const [y, m] = r[COL.issue].split('-'), label = `${y}년 ${+m}월호`;
    // 신청자가 적은 글은 메일 본문에 넣지 않습니다(남의 주소로 임의 문구를 보내는 악용 방지).
    const lines = ['안녕하세요, 관세법인 더블유입니다.', `신청하신 관세·통상 뉴스레터 'W Customs Insight' ${label}를 첨부해 드립니다.`,
      '본 자료는 발행 당시 기준의 일반 정보이며, 무단 전재 및 재배포를 금합니다.'];
    if (r[COL.news] === '동의') lines.push(`[수신 동의 안내] ${r[COL.at].slice(0, 10)}에 관세법인 더블유의 뉴스레터(광고성 정보) 이메일 수신에 동의하셨습니다. 수신을 원하지 않으시면 이 메일에 '수신거부'라고 회신해 주세요.`);
    lines.push('직접 신청하지 않으셨다면 이 메일에 회신해 주세요. 신청 정보를 바로 삭제하겠습니다.', '관세법인 더블유 · 02-541-5444 · https://wcustoms.com');
    MailApp.sendEmail({
      to: r[COL.email], replyTo: TEAM, name: BRAND, subject: `[${BRAND}] ${label} 관세·통상 뉴스레터 PDF`,
      body: lines.join('\n\n'),
      htmlBody: '<div style="font-family:Malgun Gothic,sans-serif;font-size:15px;line-height:1.7;color:#1b2433">' + lines.map(x => `<p>${x}</p>`).join('') + '</div>',
      attachments: [file.getBlob().setName(`W Customs Insight ${label}.pdf`)]
    });
    return '발송 ' + now_();
  } catch (err) {
    console.error(err);
    return WAIT + ': 발송 오류';
  }
}

function alert_(issue, status, cache) {
  try {
    if (cache.get('a_' + issue)) return;
    cache.put('a_' + issue, '1', 21600);
    MailApp.sendEmail(TEAM, `[홈페이지] 뉴스레터 ${issue}호 미발송 신청이 있습니다`,
      `${status}\n\nPDF를 '${FOLDER}' 폴더에 올린 뒤 시트 메뉴 [뉴스레터] > [미발송 다시 보내기]를 눌러 주세요.\n${SpreadsheetApp.getActive().getUrl()}`);
  } catch (err) { console.error(err); }
}

/** 안내한 보유 기간(1년)이 지난 신청을 지웁니다. 수신에 동의하고 거부하지 않은 분은 남깁니다. */
function purge_(sh) {
  const limit = Utilities.formatDate(new Date(Date.now() - 365 * 864e5), 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss');
  const v = sh.getDataRange().getDisplayValues();
  for (let i = v.length - 1; i > 0; i--) {
    const keep = v[i][COL.news] === '동의' && !v[i][COL.optout];
    if (/^20\d\d-/.test(v[i][COL.at]) && v[i][COL.at] < limit && !keep) sh.deleteRow(i + 1);
  }
}

function sheet_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET);
    sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}
function folder_() {
  const props = PropertiesService.getScriptProperties(), id = props.getProperty('folder');
  if (id) return DriveApp.getFolderById(id);
  const f = DriveApp.createFolder(FOLDER);
  props.setProperty('folder', f.getId());
  return f;
}
function pdfs_() {
  const it = folder_().getFilesByType('application/pdf'), a = [];
  while (it.hasNext()) a.push(it.next());
  return a.sort((x, y) => y.getLastUpdated() - x.getLastUpdated());        // 수정본을 다시 올리면 최신 파일 사용
}
function issueOf_(name) {
  const m = name.normalize('NFC').match(/(20\d\d)(?:-|년\s*)(0?[1-9]|1[0-2])(?!\d)/);
  return m ? m[1] + '-' + ('0' + m[2]).slice(-2) : '';
}
function issues_() { return [...new Set(pdfs_().map(f => issueOf_(f.getName())).filter(Boolean))].sort(); }
function findPdf_(id) { return pdfs_().find(f => issueOf_(f.getName()) === id) || null; }
function pdfName_(id) { return `w-newsletter-${id}.pdf`; }
function now_() { return Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss'); }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function clip_(v, n) { return String(v == null ? '' : v).trim().slice(0, n); }
function cell_(v) { return /^[=+\-@]/.test(v) ? "'" + v : v; }            // 입력값이 수식으로 실행되지 않게
function isEmail_(s) { return /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(s); }
