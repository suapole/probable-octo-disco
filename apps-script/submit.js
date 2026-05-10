// ============================================================
//  바른걸음연구소 — 폼 제출 유틸
//  index.html 에 <script src="apps-script/submit.js"> 로 추가
// ============================================================

// 배포 후 Apps Script 웹 앱 URL 로 교체하세요
const SUBMIT_URL = 'https://script.google.com/macros/s/AKfycbziO2c8SgmuGFwIcLv2LJbCGEqcefnDQC4rn1Tv1ho4GXseqO12Z5Vh8MGSR9pVnU_f/exec';

/**
 * 폼 데이터를 Google Sheets 로 전송
 * @param {{ name: string, phone: string, concerns: string[], message: string }} data
 * @returns {Promise<boolean>}
 */
async function submitToSheets(data) {
  // URLSearchParams → e.parameter 로 읽힘 (no-cors 호환)
  const params = new URLSearchParams();
  params.append('name',     data.name    || '');
  params.append('phone',    data.phone   || '');
  params.append('concerns', Array.isArray(data.concerns)
    ? data.concerns.join(', ')
    : (data.concerns || ''));
  params.append('message',  data.message || '');

  try {
    // no-cors: 응답을 읽을 수 없지만 데이터는 정상 전송됨
    await fetch(SUBMIT_URL, {
      method:  'POST',
      mode:    'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body:    params.toString(),
    });
    return true;
  } catch (err) {
    console.error('[submitToSheets] 전송 실패:', err);
    return false;
  }
}
