// 그린컵 사전예약 신청을 구글 시트에 한 줄씩 저장하는 Apps Script
// 시트의 [확장 프로그램 > Apps Script]에 붙여넣고 웹 앱으로 배포하세요.
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['신청시각', '이름', '이메일', '전화번호']);
  }
  var p = e.parameter;
  // 수식으로 해석되지 않도록 = + - @ 로 시작하면 앞에 ' 를 붙입니다
  var safe = function (v) { v = String(v || '').trim().slice(0, 200); return /^[=+\-@]/.test(v) ? "'" + v : v; };
  sheet.appendRow([new Date(), safe(p.name), safe(p.email), safe(p.phone)]);
  return ContentService.createTextOutput('ok');
}
