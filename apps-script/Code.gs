// ============================================================
//  바른걸음연구소 청주지웰점 — 신청 접수 API
//  Google Apps Script Web App
// ============================================================

const SHEET_ID   = '18bEs-I6xVsCR-S0nqDvvevR5j54Ho8u0ZQDZKxXxYQY';
const SHEET_NAME = '신청자 목록';

const HEADERS = ['접수 일시', '이름', '연락처', '주요 고민', '자유 입력'];

// ── 스프레드시트 & 시트 초기화 ──────────────────────────────
function getSheet_() {
  const ss    = SpreadsheetApp.openById(SHEET_ID);
  let   sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  // 첫 행이 비어 있으면 헤더 생성
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);

    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setBackground('#6B4C2A');   // 우드 다크
    headerRange.setFontColor('#FFFFFF');
    headerRange.setFontWeight('bold');
    headerRange.setHorizontalAlignment('center');

    // 열 너비 조정
    sheet.setColumnWidth(1, 160); // 접수 일시
    sheet.setColumnWidth(2, 100); // 이름
    sheet.setColumnWidth(3, 130); // 연락처
    sheet.setColumnWidth(4, 250); // 주요 고민
    sheet.setColumnWidth(5, 300); // 자유 입력

    sheet.setFrozenRows(1);
  }

  return sheet;
}

// ── POST 요청 처리 (폼 제출) ─────────────────────────────────
function doPost(e) {
  try {
    // form-urlencoded → e.parameter 로 읽기 (no-cors fetch와 호환)
    const p = e.parameter;

    const name     = (p.name     || '').trim();
    const phone    = (p.phone    || '').trim();
    const concerns = (p.concerns || '').trim();
    const message  = (p.message  || '').trim();

    // 필수 필드 검증
    if (!name || !phone) {
      return jsonResponse_({ success: false, error: '이름과 연락처는 필수입니다.' });
    }

    const sheet   = getSheet_();
    const now     = Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss');

    sheet.appendRow([now, name, phone, concerns, message]);

    // 새 행 배경색 교대 (홀짝 줄무늬)
    const lastRow = sheet.getLastRow();
    if (lastRow % 2 === 0) {
      sheet.getRange(lastRow, 1, 1, HEADERS.length).setBackground('#F8F4EE');
    }

    return jsonResponse_({ success: true, message: '신청이 접수되었습니다.' });

  } catch (err) {
    console.error(err);
    return jsonResponse_({ success: false, error: err.toString() });
  }
}

// ── GET 요청 (동작 확인용) ───────────────────────────────────
function doGet(e) {
  return ContentService
    .createTextOutput('바른걸음연구소 신청 접수 API 정상 작동 중 ✓')
    .setMimeType(ContentService.MimeType.TEXT);
}

// ── 헬퍼 ─────────────────────────────────────────────────────
function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
