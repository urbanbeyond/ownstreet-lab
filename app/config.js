/*
 * ============================================================
 *  OWN STREET 설정 파일 (config.js)
 * ============================================================
 *  이 파일에 들어가는 값은 모두 "공개되어도 괜찮은 값"입니다.
 *  (Firebase 웹 설정값은 원래 웹사이트에 공개되도록 만들어진 값입니다.)
 *  비밀번호, Client Secret, 서비스 계정 키 같은 비밀 값은
 *  이 서비스에는 필요 없고, 여기에 넣으면 안 됩니다.
 *
 *  따옴표 '  ' 안의 내용만 바꾸세요. 따옴표와 쉼표는 지우지 마세요.
 * ============================================================
 */
window.OWN_STREET_CONFIG = {

  // ① Firebase 웹 앱 설정값
  //    Firebase 콘솔 > 프로젝트 설정 > 일반 > 내 앱 > "firebaseConfig" 에서 복사
  firebase: {
    apiKey: 'AIzaSyClgBwgP-zB8xXGuIIaFrvdu1U4jqq-sfY',
    authDomain: 'ownstreet-4b808.firebaseapp.com',
    projectId: 'ownstreet-4b808',
    appId: '1:668124817282:web:c300fb41ce007c6edfd19b'
  },

  // ② 접수 서버(Apps Script 웹 앱) 주소 — /exec 로 끝나는 주소
  //    Apps Script를 "새 배포"로 올려 주소가 바뀌었다면 여기를 바꾸세요.
  requestEndpoint: 'https://script.google.com/macros/s/AKfycbxmtj6Pi5mBlwZSBJdD5247W6U5aOU_-sHmoalYTQQT6dVNzW80seV7m2NvHo0OSkgM_Q/exec',

  // ③ 문의 (하단 Contact를 누르면 이 주소로 이동 — 카카오톡 채널 채팅)
  contactUrl: 'https://pf.kakao.com/_nxaEJG/chat',

  // ④ 개인정보 보유 기간 (예: '요청 처리 완료 후 1년' 처럼 운영 방침에 맞게 직접 작성)
  privacyRetention: '접수일로부터 1년',

  // ⑤ 사이즈표 (단위 cm) — Half Sleeve (R-049, 2026-12-11 의장이 준 표)
  //    값을 바꿀 때는 '' 안의 숫자만 고치세요. 줄(사이즈) 이름 S·M·L·XL·2XL·3XL 은 접수 서버와 맞춰야 하니 바꾸지 마세요
  //    (의장 표의 XXL = 2XL, XXXL = 3XL).
  sizeTable: {
    title: 'Half Sleeve',
    columns: ['사이즈 No.', '기장', '가슴', '어깨', '소매길이'],
    rows: {
      'S':   ['02', '65', '49', '42', '19'],
      'M':   ['03', '69', '52', '46', '20'],
      'L':   ['04', '73', '55', '50', '22'],
      'XL':  ['05', '77', '58', '54', '24'],
      '2XL': ['06', '81', '63', '57', '25'],
      '3XL': ['07', '84', '68', '60', '26']
    },
    note: '단위 cm · 옆구리 사양: 봉제선 없음 · 측정 방식에 따라 1~3cm 정도 차이가 생길 수 있으며, 제품의 단면을 기준으로 측정했습니다. 모니터 사양 또는 해상도에 따라 색상 차이가 있을 수 있습니다.'
  },

  // ⑦ 가격 · 결제 (카카오페이 송금)
  //    kakaopayLink: [카카오페이로 결제하기] 버튼이 여는 주소
  //    kakaopayQr:   완료 화면에 보이는 QR 그림 파일 (site 폴더 안의 kakaopay-qr.svg)
  payment: {
    productName: 'STANDARD',
    description: '',
    price: 35000,
    kakaopayLink: 'https://qr.kakaopay.com/Ej9FTP16i445c08554',
    kakaopayQr: 'kakaopay-qr.svg'
  },

  // ⑥ 안내 문구 (아코디언). 한 줄이 목록 한 칸입니다. 줄을 추가·삭제해도 됩니다.
  quality: [
    '소재: 면 100%',
    '원단: 내구성 높은 신축성 니트 원단, 촉감 부드러움',
    '프린팅 방식: DTF(전사지) only (뒷면 프린트 기준)'
  ],
  care: [
    '30도 이하 미지근한 물에 뒤집어서 단독 세탁',
    '표백제 사용 금지 / 드라이클리닝 금지',
    '직사광선 건조 피함, 그늘에서 건조 권장',
    '다림질 시 프린트 부분 피하기'
  ],
  guide: [
    'URL 제출: 생성한 이미지가 있는 채팅 링크(공개)만 전달 (불펌 이미지 불가)',
    '권장 품질: 1500px 이상, 300dpi, 실제 크기(cm) 권장 / PNG포맷 Only',
    '제작 범위: 뒷면 단일 프린트, 최대 A3 사이즈'
  ],
  notice: [
    '사용 권한: 제출한 이미지의 사용 권한은 신청자에게 있으며, 타인 저작권 침해 시 책임은 신청자에게 있습니다.',
    '교환/환불: 주문 제작 상품 특성상 단순 변심 불가, 불량 시 재제작 또는 환불',
    '제작 불가 시: 이미지 확인 후 제작이 어려운 경우 연락드리며, 결제 금액은 전액 환불해드립니다.',
    '제작 시 오차: 인쇄 위치·색상 ±5% 내외, 원단 봉제 미세 오차 발생 가능'
  ]
};
