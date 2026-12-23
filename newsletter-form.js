// 뉴스레터 PDF 신청 폼. 받는 쪽: tools/apps-script/newsletter.gs
{
const f=document.getElementById('nf'),r=document.getElementById('nres'),L3=window.L3;
const M={
 err:L3('회사명, 성함, 이메일과 개인정보 동의를 확인해 주세요.','Please check your company, name, email and consent.','会社名、お名前、メールアドレスと同意をご確認ください。'),
 sending:L3('PDF를 보내고 있습니다…','Sending the PDF…','PDFを送信しています…'),
 ok:L3('입력하신 주소로 PDF를 보냈습니다. 몇 분 안에 보이지 않으면 스팸함을 확인해 주세요.','We have emailed you the PDF. If it does not arrive within a few minutes, please check your spam folder.','ご入力のアドレスにPDFをお送りしました。数分経っても届かない場合は迷惑メールフォルダをご確認ください。'),
 pending:L3('신청이 접수되었습니다. PDF가 준비되는 대로 메일로 보내드리겠습니다.','Your request has been received. We will email the PDF as soon as it is ready.','お申込みを受け付けました。PDFの準備ができ次第メールでお送りします。'),
 many:L3('신청이 많아 지금은 보내드리지 못했습니다. 나중에 다시 시도하시거나 aeo@wcustoms.com으로 연락 주세요.','Too many requests right now. Please try again later or write to aeo@wcustoms.com.','現在お申込みが集中しています。後ほど再度お試しいただくか、aeo@wcustoms.comまでご連絡ください。'),
 fail:L3('전송에 실패했습니다. 잠시 후 다시 시도하시거나 aeo@wcustoms.com으로 연락 주세요.','Sending failed. Please try again later or write to aeo@wcustoms.com.','送信に失敗しました。時間をおいて再度お試しいただくか、aeo@wcustoms.comまでご連絡ください。')};
const draw=()=>{const s=r.dataset.s;f.lang=window.W.lang;r.innerHTML=s?`<div class="ok${s==='ok'||s==='pending'||s==='sending'?'':' bad'}">${window.esc(M[s][window.W.lang])}</div>`:''};
const show=s=>{r.dataset.s=s;draw()};
window.onLang=draw;draw();
f.addEventListener('submit',async e=>{e.preventDefault();
 if(!f.checkValidity()){show('err');(f.querySelector('input:invalid')||f).focus();return}
 const v=n=>f.elements[n].value.trim(),b=f.querySelector('button');
 b.disabled=true;show('sending');
 try{
  const res=await fetch(f.dataset.api,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({_honey:v('_honey'),company:v('co'),name:v('nm'),email:v('em'),issue:f.dataset.issue,privacy:f.elements.ag.checked,news:f.elements.ad.checked,lang:window.W.lang})});
  const j=await res.json();
  if(j.success!==true){show(j.message==='too_many'?'many':j.message==='invalid'||j.message==='consent'?'err':'fail');return}
  show(j.pending?'pending':'ok');f.reset();
 }catch(x){console.warn(x);show('fail')}finally{b.disabled=false}
});
}
