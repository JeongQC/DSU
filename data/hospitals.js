/* =====================================================================
   병원 데이터 — 이 파일만 고치면 지도와 목록이 함께 바뀝니다.
   GitHub에서 이 파일을 열고 연필(✏️) 버튼 → 수정 → Commit changes.
   QR 주소는 그대로라서 QR 코드를 다시 만들 필요가 없습니다.
   ===================================================================== */

const SITE = {
  // 지도 중심이 되는 학교 위치 (tools.html 에서 지도를 눌러 좌표 확인)
  school: { name: "동서대학교", nameVi: "Đại học Dongseo", lat: 35.1453, lng: 129.0077 },

  // 처음 지도 확대 수준 (숫자가 클수록 가까이)
  zoom: 15,

  // 지도 검색 기준 지역 (카카오맵 검색에 쓰임)
  area: "부산 사상구 주례동",

  // 의견 보내기 구글폼 주소. 비워 두면 '준비 중'으로 표시됩니다.
  feedbackUrl: ""
};

/* ---------------------------------------------------------------------
   병원 목록 작성법
   name        병원 이름 (간판 그대로)
   dept        진료과: 내과 / 이비인후과 / 피부과 / 정형외과 / 치과 / 안과 /
               산부인과 / 정신건강의학과 / 가정의학과 / 약국  (여러 개면 ["내과","가정의학과"])
   lat, lng    좌표 — 구글맵에서 병원 위치를 오른쪽 클릭하면 맨 위에 나오는 숫자
               (예: 35.15081, 129.01182) 또는 tools.html 지도에서 클릭
   address     도로명 주소
   phone       전화번호 ("051-000-0000")
   hours       진료 시간 (한국어)
   hoursVi     진료 시간 (베트남어, 선택)
   booking     "walkin" 예약 없이 방문 / "recommended" 예약 권장 / "required" 예약 필수
   saturday    토요일 진료하면 true
   vietnamese  베트남어 통역·직원이 '확인된' 곳만 true
   checked     팀원이 확인한 날짜 ("2026-12-01")
   example     예시 데이터면 true → 화면에 '예시' 표시. 실제 확인 후 지우세요.
   --------------------------------------------------------------------- */

const HOSPITALS = [
  {
    name: "○○내과의원",
    dept: ["내과"],
    lat: 35.1508, lng: 129.0118,
    address: "부산 사상구 ○○로 00",
    phone: "",
    hours: "평일 9:00–18:00 · 토 9:00–13:00",
    hoursVi: "T2–T6 9:00–18:00 · T7 9:00–13:00",
    booking: "walkin",
    saturday: true,
    vietnamese: false,
    checked: "",
    example: true
  },
  {
    name: "○○이비인후과의원",
    dept: ["이비인후과"],
    lat: 35.1503, lng: 129.0107,
    address: "부산 사상구 ○○로 00",
    phone: "",
    hours: "평일 9:00–18:30 · 토 9:00–13:00",
    hoursVi: "T2–T6 9:00–18:30 · T7 9:00–13:00",
    booking: "walkin",
    saturday: true,
    vietnamese: false,
    checked: "",
    example: true
  },
  {
    name: "○○정형외과의원",
    dept: ["정형외과"],
    lat: 35.1496, lng: 129.0131,
    address: "부산 사상구 ○○로 00",
    phone: "",
    hours: "평일 9:00–18:00",
    hoursVi: "T2–T6 9:00–18:00",
    booking: "recommended",
    saturday: false,
    vietnamese: false,
    checked: "",
    example: true
  },
  {
    name: "○○약국",
    dept: ["약국"],
    lat: 35.1510, lng: 129.0122,
    address: "부산 사상구 ○○로 00",
    phone: "",
    hours: "평일 9:00–19:00",
    hoursVi: "T2–T6 9:00–19:00",
    booking: "walkin",
    saturday: true,
    vietnamese: false,
    checked: "",
    example: true
  }
];
