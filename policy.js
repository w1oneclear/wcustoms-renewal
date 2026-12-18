{
const L3=window.L3,esc=window.esc;
// 경영방침: [번호, 제목, 요약, 실천 항목[]]
const P=[
 [L3('윤리경영 방침','Ethics policy','倫理経営方針'),
  L3('정직과 공정을 모든 판단의 기준으로 삼습니다.','Honesty and fairness guide every decision we make.','誠実と公正をすべての判断の基準とします。'),
  [L3('관세사로서의 품위와 직업윤리를 지키고, 고객의 정당한 이익을 성실하게 대변합니다.','We uphold the dignity and professional ethics of licensed customs attorneys and faithfully represent our clients’ legitimate interests.','関税士としての品位と職業倫理を守り、お客様の正当な利益を誠実に代弁します。'),
   L3('금품·향응 등 부당한 이익을 주거나 받지 않으며, 이해상충이 생길 수 있는 업무는 미리 알리고 관리합니다.','We neither offer nor accept money, entertainment or any other improper benefit, and we disclose and manage any work that may involve a conflict of interest.','金品・接待などの不当な利益を授受せず、利益相反が生じうる業務は事前に開示して管理します。'),
   L3('모든 구성원은 직급과 관계없이 서로를 존중하며, 차별과 괴롭힘이 없는 일터를 만듭니다.','Everyone respects one another regardless of rank, and we keep our workplace free of discrimination and harassment.','すべての構成員は職位に関係なく互いを尊重し、差別やハラスメントのない職場をつくります。')]],
 [L3('수출입 안전관리 방침 (AEO)','Supply chain security policy (AEO)','輸出入安全管理方針(AEO)'),
  L3('수출입 안전관리 우수업체(AEO) 공인기준을 지키고, 안전하고 신속한 공급망을 만듭니다.','We meet the Authorized Economic Operator (AEO) criteria and help build a safe, fast supply chain.','輸出入安全管理優秀業者(AEO)の公認基準を守り、安全で迅速なサプライチェーンをつくります。'),
  [L3('법규준수, 내부통제, 재무건전성, 안전관리 등 AEO 공인기준을 지속적으로 유지하고 정기적으로 자율평가합니다.','We maintain the AEO criteria on legal compliance, internal control, financial soundness and security, and carry out regular self-evaluations.','法令遵守、内部統制、財務健全性、安全管理などのAEO公認基準を継続的に維持し、定期的に自律評価を行います。'),
   L3('수출입신고 정보와 관련 서류를 정확하게 작성하고, 허가받지 않은 접근과 변조로부터 보호합니다.','We prepare import and export declarations and supporting documents accurately and protect them from unauthorized access and alteration.','輸出入申告の情報と関連書類を正確に作成し、許可のないアクセスや改ざんから保護します。'),
   L3('거래처와 협력사의 안전관리 수준을 확인하고, 위험 요소를 발견하면 세관과 고객에 즉시 알립니다.','We check the security practices of clients and partners, and promptly notify customs and our clients when we find a risk.','取引先と協力会社の安全管理水準を確認し、リスクを発見した場合は税関とお客様に直ちにお知らせします。'),
   L3('모든 구성원에게 수출입 안전관리 교육을 정기적으로 실시합니다.','We regularly train everyone at W in supply chain security.','すべての構成員に輸出入安全管理の教育を定期的に実施します。')]],
 [L3('법규준수 방침','Compliance policy','法令遵守方針'),
  L3('관세법 등 관련 법령과 세관 고시를 성실히 지킵니다.','We faithfully comply with the Customs Act, related laws and customs notices.','関税法などの関連法令と税関の告示を誠実に遵守します。'),
  [L3('신고 전 품목분류, 과세가격, 원산지 등 주요 사항을 검토하는 내부 절차를 운영합니다.','We run internal checks on key items such as classification, customs value and origin before every filing.','申告前に品目分類、課税価格、原産地などの主要事項を確認する内部手続きを運用します。'),
   L3('법령 개정 사항을 신속하게 파악해 업무 기준과 고객 안내에 반영합니다.','We track changes in the law quickly and reflect them in our procedures and client guidance.','法令改正を迅速に把握し、業務基準とお客様へのご案内に反映します。'),
   L3('위반 사항을 발견하면 숨기지 않고 바로잡으며, 재발 방지 대책을 마련합니다.','When we find a violation, we correct it openly and put measures in place to prevent it from happening again.','違反を発見した場合は隠さずに是正し、再発防止策を講じます。')]],
 [L3('고객정보 보호 방침','Client data protection policy','顧客情報保護方針'),
  L3('업무로 알게 된 고객의 정보와 영업비밀을 철저히 보호합니다.','We strictly protect the information and trade secrets our clients entrust to us.','業務上知り得たお客様の情報と営業秘密を徹底して保護します。'),
  [L3('고객 정보는 업무에 필요한 범위에서만 수집·이용하고, 권한이 있는 담당자만 접근합니다.','We collect and use client information only as far as the work requires, and only authorized staff can access it.','お客様の情報は業務に必要な範囲でのみ収集・利用し、権限を持つ担当者のみがアクセスします。'),
   L3('관세사법상 비밀유지 의무를 지키며, 퇴직 후에도 업무상 알게 된 비밀을 누설하지 않습니다.','We observe the duty of confidentiality under the Licensed Customs Brokers Act, and keep it even after leaving the firm.','関税士法上の守秘義務を守り、退職後も業務上知り得た秘密を漏らしません。')]]
];
// 내부고발제도
const R={
 what:[L3('신고 대상','What to report','通報の対象'),[
  L3('관세법 등 법령 위반, 허위·부정 신고, 밀수 등 불법 수출입 행위','Violations of the Customs Act or other laws, false or fraudulent filings, smuggling and other illegal trade','関税法などの法令違反、虚偽・不正申告、密輸などの違法な輸出入行為'),
  L3('금품·향응 수수, 횡령, 회계 부정 등 부패 행위','Bribery, entertainment, embezzlement, accounting fraud and other corruption','金品・接待の授受、横領、会計不正などの腐敗行為'),
  L3('고객 정보 유출, 화물·서류의 무단 반출 등 보안 위반','Leaks of client information, unauthorized removal of cargo or documents and other security breaches','顧客情報の流出、貨物・書類の無断持ち出しなどのセキュリティ違反'),
  L3('직장 내 괴롭힘, 성희롱, 차별 등 인권 침해','Workplace harassment, sexual harassment, discrimination and other human rights violations','職場内のハラスメント、セクシュアルハラスメント、差別などの人権侵害')]],
 how:[L3('신고 방법','How to report','通報の方法'),[
  L3('전용 메일: <b>[신고 전용 메일 주소 확인 필요]</b>','Dedicated email: <b>[address to be confirmed]</b>','専用メール:<b>[通報専用アドレス要確認]</b>'),
  L3('우편: 서울특별시 강남구 학동로 209 나동 4층, 관세법인 더블유 경영지원그룹 윤리경영 담당자 앞 (친전)','Post: Ethics Officer (confidential), Management Support Group, W Customs, 4F Bldg B, 209 Hakdong-ro, Gangnam-gu, Seoul','郵送:ソウル特別市江南区鶴洞路209 ナ棟4階 関税法人ダブリュー 経営支援グループ 倫理経営担当者 宛(親展)'),
  L3('실명 또는 익명으로 신고할 수 있으며, 사실 확인을 위해 일시·장소·관련자·증빙자료를 함께 알려 주시면 좋습니다.','You may report under your name or anonymously. Including the date, place, people involved and any evidence helps us verify the facts.','実名でも匿名でも通報できます。事実確認のため、日時・場所・関係者・証拠資料をあわせてお知らせください。')]],
 protect:[L3('신고자 보호','Protecting reporters','通報者の保護'),[
  L3('신고자의 신원과 신고 내용은 비밀로 관리하며, 본인 동의 없이 공개하지 않습니다.','The identity of the reporter and the content of the report are kept confidential and are never disclosed without consent.','通報者の身元と通報内容は秘密として管理し、本人の同意なく公開しません。'),
  L3('신고를 이유로 한 징계, 인사상 불이익, 계약상 불이익 등 어떠한 보복도 금지합니다.','Any retaliation for reporting, including disciplinary action or disadvantages in employment or contracts, is prohibited.','通報を理由とする懲戒、人事上・契約上の不利益など、いかなる報復も禁止します。'),
  L3('신고자 보호를 위반한 사람은 사규에 따라 엄중히 조치합니다.','Anyone who breaches these protections is dealt with strictly under company rules.','通報者保護に違反した者は、社内規程に基づき厳正に対処します。')]],
 steps:[L3('처리 절차','How reports are handled','処理の流れ'),[
  [L3('접수','Received','受付'),L3('윤리경영 담당자가 접수하고 신고자에게 접수 사실을 알립니다.','The ethics officer logs the report and confirms receipt.','倫理経営担当者が受け付け、通報者に受付をお知らせします。')],
  [L3('조사','Investigation','調査'),L3('독립적으로 사실관계를 조사합니다. 관련자는 조사에서 제외됩니다.','Facts are investigated independently, and anyone involved is excluded from the investigation.','独立して事実関係を調査します。関係者は調査から除外されます。')],
  [L3('조치','Action','措置'),L3('위반이 확인되면 사규와 법령에 따라 조치하고 재발 방지 대책을 세웁니다.','Confirmed violations are dealt with under company rules and the law, with measures to prevent recurrence.','違反が確認された場合は社内規程と法令に基づき措置し、再発防止策を講じます。')],
  [L3('결과 통보','Outcome','結果のお知らせ'),L3('처리 결과를 신고자에게 알려 드립니다.','We let the reporter know the outcome.','処理結果を通報者にお知らせします。')]]]
};
window.addEventListener('DOMContentLoaded',()=>{});
const prev=window.onLang;
window.onLang=l=>{if(prev)prev(l);const g=v=>v[l];
 document.getElementById('pols').innerHTML=P.map((p,i)=>`<div class="blk"><div><span class="k">0${i+1}</span><h2>${esc(g(p[0]))}</h2></div><div><p class="pl">${esc(g(p[1]))}</p><ul class="ck">${p[2].map(x=>`<li>${esc(g(x))}</li>`).join('')}</ul></div></div>`).join('');
 const box=k=>`<div class="rb"><h3>${esc(g(R[k][0]))}</h3><ul class="ck">${R[k][1].map(x=>`<li>${g(x)}</li>`).join('')}</ul></div>`;
 document.getElementById('rep').innerHTML=`<div class="rgrid">${box('what')}${box('how')}${box('protect')}</div><h3 class="rst">${esc(g(R.steps[0]))}</h3><ol class="rsteps">${R.steps[1].map((s,i)=>`<li><b><i>${i+1}</i>${esc(g(s[0]))}</b><span>${esc(g(s[1]))}</span></li>`).join('')}</ol>`;
};
window.onLang(window.W.lang);
}
