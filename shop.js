/**
 * 🛍️ VP 상점 · 🏠 방 꾸미기 · 🎨 캐릭터 꾸미기
 *  - 소품은 VP로 사서 산스장 내 짐(방)에 놓음
 *  - 생김새(피부·머리·눈·옷 색)는 무료, 모자·얼굴 소품은 상점에서 구매
 *  - 내 방/캐릭터는 board.char 에 실려 친구들 산스장에도 보임
 */
const LOOK = {
  skin: ['#f3cfb0', '#e9b994', '#c98f62', '#8d5a3b'],
  hair: ['#1c140e', '#5a3a1e', '#c98a3c', '#e8d07a', '#d9d9df', '#e0457b', '#3a7bff'],
  hairName: ['검정', '갈색', '오렌지', '금발', '은발', '핑크', '파랑'],
  style: ['기본', '스포츠컷', '장발', '민머리', '모히칸', '뽀글'],
  eyes: ['점눈', '똘망', '웃는눈', '졸린눈'],
  shirt: ['', '#ef4444', '#f59e0b', '#22c55e', '#0ea5e9', '#7c3aed', '#111827', '#f8fafc'],
};

/* slot: L/R = 바닥 소품(왼쪽·오른쪽), rug 러그, wall 벽, pet 펫, wp 벽지, fl 바닥, hat 모자, face 얼굴 */
const SHOP = [
  { id: 'plant', slot: 'floor', name: '몬스테라 화분', icon: '🪴', price: 300 },
  { id: 'lamp', slot: 'floor', name: '스탠드 조명', icon: '💡', price: 500 },
  { id: 'beanbag', slot: 'floor', name: '빈백 소파', icon: '🛋️', price: 800 },
  { id: 'bag', slot: 'floor', name: '샌드백', icon: '🥊', price: 1200 },
  { id: 'fridge', slot: 'floor', name: '프로틴 냉장고', icon: '🧃', price: 1500 },
  { id: 'tree', slot: 'floor', name: '크리스마스 트리', icon: '🎄', price: 2000 },
  { id: 'arcade', slot: 'floor', name: '오락기', icon: '🕹️', price: 2500 },
  { id: 'statue', slot: 'floor', name: '황금 덤벨 동상', icon: '🏆', price: 5000 },
  { id: 'rug_check', slot: 'rug', name: '체크 러그', icon: '🟫', price: 400 },
  { id: 'rug_round', slot: 'rug', name: '동그라미 러그', icon: '🟠', price: 400 },
  { id: 'rug_rainbow', slot: 'rug', name: '무지개 러그', icon: '🌈', price: 900 },
  { id: 'poster', slot: 'wall', name: '근육 포스터', icon: '🖼️', price: 300 },
  { id: 'clock', slot: 'wall', name: '벽시계', icon: '🕰️', price: 400 },
  { id: 'neon', slot: 'wall', name: '네온 NO PAIN NO GAIN', icon: '🌟', price: 1500 },
  { id: 'tv', slot: 'wall', name: '벽걸이 TV', icon: '📺', price: 2000 },
  { id: 'duck', slot: 'pet', name: '고무 오리', icon: '🦆', price: 1000 },
  { id: 'cat', slot: 'pet', name: '고양이', icon: '🐈', price: 2000 },
  { id: 'dog', slot: 'pet', name: '강아지', icon: '🐕', price: 2000 },
  { id: 'wp_mint', slot: 'wp', name: '민트 벽지', icon: '🟩', price: 300, color: '#bfe9d6' },
  { id: 'wp_pink', slot: 'wp', name: '핑크 벽지', icon: '🩷', price: 300, color: '#f7c6d9' },
  { id: 'wp_navy', slot: 'wp', name: '네이비 벽지', icon: '🟦', price: 500, color: '#24325a' },
  { id: 'wp_wood', slot: 'wp', name: '원목 패널', icon: '🪵', price: 700, color: '#a8754a' },
  { id: 'fl_wood', slot: 'fl', name: '원목 바닥', icon: '🪵', price: 500, color: '#b98552' },
  { id: 'fl_tile', slot: 'fl', name: '체크 타일', icon: '🏁', price: 700, color: '#e8e8ee' },
  { id: 'fl_grass', slot: 'fl', name: '잔디 바닥', icon: '🌿', price: 700, color: '#5fae4e' },
  { id: 'cap', slot: 'hat', name: '야구 모자', icon: '🧢', price: 500 },
  { id: 'beanie', slot: 'hat', name: '비니', icon: '🎿', price: 500 },
  { id: 'straw', slot: 'hat', name: '밀짚모자', icon: '👒', price: 700 },
  { id: 'party', slot: 'hat', name: '고깔모자', icon: '🥳', price: 300 },
  { id: 'phones', slot: 'hat', name: '헤드폰', icon: '🎧', price: 1200 },
  { id: 'shades', slot: 'face', name: '선글라스', icon: '🕶️', price: 600 },
  { id: 'glasses', slot: 'face', name: '동그란 안경', icon: '👓', price: 400 },
  { id: 'stache', slot: 'face', name: '콧수염', icon: '🥸', price: 300 },
];
const SHOP_BY_ID = Object.fromEntries(SHOP.map((x) => [x.id, x]));
const SHOP_SLOTS = [
  { k: 'floor', name: '바닥 소품' }, { k: 'rug', name: '러그' }, { k: 'wall', name: '벽 장식' }, { k: 'pet', name: '펫' },
  { k: 'wp', name: '벽지' }, { k: 'fl', name: '바닥재' }, { k: 'hat', name: '모자' }, { k: 'face', name: '얼굴' },
];
