export type FactionId = 'all' | 'pajama' | 'council' | 'faculty' | 'abyss';

export type ExpressionScope = 'all' | 'day' | 'night';

export interface EmotionOption {
  num: number;
  shortLabel: string;
  fullLabel: string;
  phase: 'day' | 'night';
}

export interface CharacterProfile {
  id: string;
  /** Internal asset folder key for https://gosomi.bid/{imageCode}/{num}.png (not displayed in UI) */
  imageCode: string;
  name: string;
  role: string;
  faction: Exclude<FactionId, 'all'>;
  ability: string;
  tier: string;
  desc: string;
  tmi: string;
  expressionScope: ExpressionScope;
  defaultState: number;
}

export interface MonsterEntry {
  id: string;
  imageNum: number;
  gradeLabel: string;
  riskLabel: string;
  category: string;
  name: string;
  form: string;
  description: string;
  countermeasure: string;
  accent: 'slate' | 'cyan' | 'purple' | 'red';
}

export const IMAGE_BASE_URL = 'https://gosomi.bid';

export function getAssetImageUrl(code: string, num: number): string {
  return `${IMAGE_BASE_URL}/${code}/${num}.png`;
}

export const DAY_EMOTIONS: EmotionOption[] = [
  { num: 1, shortLabel: '기본', fullLabel: '낮 · 기본', phase: 'day' },
  { num: 2, shortLabel: '미소', fullLabel: '낮 · 미소', phase: 'day' },
  { num: 3, shortLabel: '슬픔', fullLabel: '낮 · 슬픔', phase: 'day' },
  { num: 4, shortLabel: '화남', fullLabel: '낮 · 화남', phase: 'day' },
  { num: 5, shortLabel: '당황', fullLabel: '낮 · 당황', phase: 'day' },
  { num: 6, shortLabel: '피곤', fullLabel: '낮 · 피곤', phase: 'day' },
  { num: 7, shortLabel: '진지', fullLabel: '낮 · 진지', phase: 'day' },
  { num: 8, shortLabel: '놀람', fullLabel: '낮 · 놀람', phase: 'day' },
  { num: 9, shortLabel: '싸늘', fullLabel: '낮 · 싸늘', phase: 'day' },
  { num: 10, shortLabel: '멍때림', fullLabel: '낮 · 멍때림', phase: 'day' },
];

export const NIGHT_EMOTIONS: EmotionOption[] = [
  { num: 11, shortLabel: '기본', fullLabel: '딥나이트 · 기본', phase: 'night' },
  { num: 12, shortLabel: '자신감', fullLabel: '딥나이트 · 자신감', phase: 'night' },
  { num: 13, shortLabel: '공포', fullLabel: '딥나이트 · 불안/공포', phase: 'night' },
  { num: 14, shortLabel: '분노', fullLabel: '딥나이트 · 분노', phase: 'night' },
  { num: 15, shortLabel: '당황', fullLabel: '딥나이트 · 당황', phase: 'night' },
  { num: 16, shortLabel: '침식', fullLabel: '딥나이트 · 침식/피폐', phase: 'night' },
  { num: 17, shortLabel: '냉철', fullLabel: '딥나이트 · 냉철/집중', phase: 'night' },
  { num: 18, shortLabel: '경악', fullLabel: '딥나이트 · 경악', phase: 'night' },
  { num: 19, shortLabel: '각성', fullLabel: '딥나이트 · 자각 각성', phase: 'night' },
  { num: 20, shortLabel: '신비', fullLabel: '딥나이트 · 나른/신비', phase: 'night' },
  { num: 21, shortLabel: '공격', fullLabel: '전투 · 공격/스킬', phase: 'night' },
  { num: 22, shortLabel: '방어', fullLabel: '전투 · 방어/대치', phase: 'night' },
  { num: 23, shortLabel: '패배', fullLabel: '전투 · 패배/실신', phase: 'night' },
];

export const ALL_EMOTIONS_MAP: Record<number, EmotionOption> = Object.fromEntries(
  [...DAY_EMOTIONS, ...NIGHT_EMOTIONS].map((item) => [item.num, item])
);

export const FACTION_TABS: { id: FactionId; label: string }[] = [
  { id: 'all', label: '전체보기' },
  { id: 'pajama', label: '파자마 (4)' },
  { id: 'council', label: '학생회 (3)' },
  { id: 'faculty', label: '교내 조력자 (2)' },
  { id: 'abyss', label: '경계 & 딥나이트 (2)' },
];

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'seoyoonseul',
    imageCode: 'AA',
    name: '서윤슬',
    role: '파자마 부장 (3학년)',
    faction: 'pajama',
    ability: '초승달의 날 · 꿈의 실 절단',
    tier: '최상급 (루시드 에이스)',
    desc: '낮에는 빈백에서 하루 종일 잠만 자는 나른한 잠꾸러기지만, 딥나이트에서는 전황을 지휘하는 팀의 절대 에이스.',
    tmi: '수업 시간에 자면서도 전교 상위권을 유지한다. 딸기우유 광팬이며 깊이 잠들면 잠꼬대로 전술 지시를 내리고, 자고 일어나면 늘 뒷머리가 까치집이 된다.',
    expressionScope: 'all',
    defaultState: 1,
  },
  {
    id: 'kangchaerin',
    imageCode: 'BB',
    name: '강채린',
    role: '파자마 부부장 · 조향 (2학년)',
    faction: 'pajama',
    ability: '아로마 안개 결계 · 자각 유지',
    tier: '상급 (전략 참모)',
    desc: '단정한 포니테일과 안경이 돋보이는 깐깐한 모범생. 아로마 향수를 조향해 동아리 다이브를 총괄하는 엄마 같은 존재.',
    tmi: '라벤더 외 강한 냄새에 예민해 향신료 음식을 질색한다. 비밀 취미로 귀여운 미니어처를 수집하며, 윤슬이 잠들면 잔소리하면서도 꼭 담요를 덮어준다.',
    expressionScope: 'all',
    defaultState: 1,
  },
  {
    id: 'leesomi',
    imageCode: 'CC',
    name: '이소미',
    role: '파자마 행동대장 (1학년)',
    faction: 'pajama',
    ability: '애착 인형 거대화 (배틀 해머 & 방패)',
    tier: '상급 (괴력 전위 딜러)',
    desc: '항상 애착 곰인형 몽실이를 품에 안고 다니는 파자마의 막내. 상상력 하나로 거대 해머를 휘두르는 반전의 파괴자.',
    tmi: '애착 곰인형 이름은 "몽실이"이며 세탁하는 날엔 불안해서 잠을 못 잔다. 편의점 한정판 푸딩과 매운 떡볶이 광팬이자 부실 간식 창고의 실질적 지배자.',
    expressionScope: 'all',
    defaultState: 1,
  },
  {
    id: 'yoonharin',
    imageCode: 'DD',
    name: '윤하린',
    role: '파자마 정찰 · 저격 (2학년)',
    faction: 'pajama',
    ability: '악몽 기운 추적 · 빛/그림자 저격',
    tier: '상급 (원거리 스나이퍼)',
    desc: '무선 이어폰과 옅은 다크서클이 트레이드마크인 쿨뷰티. 과거 악몽과 불면증에서 파자마에게 구원받은 뒤 합류해 몽괴수의 급소를 꿰뚫는 신뢰 깊은 탐색자.',
    tmi: '이어폰으로 노래 대신 빗소리 ASMR만 듣는다. 고양이 알레르기가 있으면서도 길고양이에게 몰래 간식을 챙겨주며, 부실 구석 빈백에서만 유일하게 숙면한다.',
    expressionScope: 'all',
    defaultState: 1,
  },
  {
    id: 'hanseoa',
    imageCode: 'EE',
    name: '한서아',
    role: '학생회장 (3학년)',
    faction: 'council',
    ability: '없음 (일반인)',
    tier: '일반인 (불면증 타깃)',
    desc: '철두철미한 완벽주의 학생회장. 파자마를 불량 동아리로 규정해 폐부를 밀어붙이지만, 남모를 극심한 불면증에 시달리는 몽괴수의 잠재적 타깃.',
    tmi: '책상 서랍 깊숙이 수면안대와 허브티를 숨겨두고 있으며 필기구 각도까지 맞추는 강박이 있다. 혼자 있을 땐 고양이 영상을 보며 힐링하고, 사실 파자마 부실 빈백에 딱 한 번 누워보고 싶어 한다.',
    expressionScope: 'day',
    defaultState: 1,
  },
  {
    id: 'dohyunwoo',
    imageCode: 'FF',
    name: '도현우',
    role: '학생회 부회장 (3학년)',
    faction: 'council',
    ability: '없음 (일반인)',
    tier: '일반인 (예리한 중재자)',
    desc: '온화하고 유능한 훈남 부회장. 한서아의 소꿉친구로 그녀의 불면증을 걱정하며 파자마의 피로와 교내 몽괴수 사건의 연관성을 어렴풋이 눈치채고 있음.',
    tmi: '한서아와 초등학생 때부터 소꿉친구이며 교내 인기투표 상위권 단골이다. 단 음식에 약해 아메리카노만 마시고, 손재주가 좋아 고장 난 물건을 잘 고친다.',
    expressionScope: 'day',
    defaultState: 1,
  },
  {
    id: 'jungdaeun',
    imageCode: 'GG',
    name: '정다은',
    role: '학생회 회계 · 감사 (2학년)',
    faction: 'council',
    ability: '없음 (일반인)',
    tier: '일반인 (열혈 감사)',
    desc: '계산기와 장부를 무기처럼 휘두르는 똑 부러진 2학년. 아로마 영수증과 활동비로 파자마(특히 강채린)를 괴롭히는 천적.',
    tmi: '영수증 정리가 스트레스 해소법이지만 이소미가 건네는 한정판 푸딩 앞에서는 무장해제된다. 평소엔 렌즈를 끼고 집에선 안경을 쓰며, 강채린을 라이벌로 여기면서도 실력은 내심 인정한다.',
    expressionScope: 'day',
    defaultState: 1,
  },
  {
    id: 'chayujin',
    imageCode: 'HH',
    name: '차유진',
    role: '보건교사 · 파자마 지도교사',
    faction: 'faculty',
    ability: '꿈의 메스 · 치유/절단의 은실',
    tier: '상급 (초대 파자마 부장 은퇴)',
    desc: '늘 아이스 아메리카노를 마시는 털털하고 능글맞은 보건교사. 초대 파자마 출신으로 정체를 아는 유일한 교사이자 위기 시 후배들을 구하는 전직 에이스.',
    tmi: '아이스 아메리카노 하루 4잔이 필수다. 현역 시절엔 전설의 초대 부장이었으나 은퇴 이유는 비밀이며, 보건실 맨 끝 침대를 은근히 파자마 전용으로 비워둔다.',
    expressionScope: 'all',
    defaultState: 1,
  },
  {
    id: 'moontaesung',
    imageCode: 'II',
    name: '문태성',
    role: '소미고등학교 교장 선생님',
    faction: 'faculty',
    ability: '천원의 은하 격자망 · 성석 결계',
    tier: '특급 (원로 수호자)',
    desc: '따뜻한 미소의 노신사지만 학교가 몽계 특이점임을 알고 있는 비밀의 수호자. 학생회의 폐부 건의를 번번이 기묘하게 반려해 주는 든든한 방패막이.',
    tmi: '교장실 허브티는 직접 블렌딩한 딥나이트 안정용 특수차다. 바둑 애호가이며 학생들 앞에선 허허 웃지만 혼자 남으면 눈빛이 서늘해진다. 과거 특이점 폭발로 소중한 이를 잃은 사연이 있다.',
    expressionScope: 'all',
    defaultState: 1,
  },
  {
    id: 'baekhayeon',
    imageCode: 'JJ',
    name: '백하연',
    role: '2학년 전학생 (경계의 생령)',
    faction: 'abyss',
    ability: '무매개 딥나이트 출입 · 공간 거울 파편',
    tier: '최상급 (수수께끼의 관찰자)',
    desc: '존재감 옅은 은발과 연보라 눈동자를 지닌 조용한 전학생. 아로마 향수 없이도 꿈과 현실의 경계를 자유롭게 찢고 넘나드는 의문의 인물.',
    tmi: '실제로는 10년 전 소미고 특이점 폭발 사건 당시 혼수상태(코마)에 빠져 육신이 대학병원 중환자실에 잠들어 있는 "생령(生靈)". 여름에도 손이 얼음장처럼 차갑고 거울에 비친 상이 흐릿하게 일렁이며, 녹턴의 "영원한 꿈" 최초 피험자였기에 그의 악몽 패턴을 꿰뚫고 있다.',
    expressionScope: 'all',
    defaultState: 1,
  },
  {
    id: 'nocturne',
    imageCode: 'KK',
    name: '녹턴',
    role: '악몽의 지휘자 (메인 빌런)',
    faction: 'abyss',
    ability: '몽괴수 조련 · 시간과 악몽 지휘',
    tier: '초월급 (악몽의 마에스트로)',
    desc: '현실에는 육체가 없으며 오직 딥나이트에서만 존재하는 우아하고 잔혹한 신사. 멈춘 회중시계와 지휘봉으로 몽괴수와 악몽을 지휘한다.',
    tmi: '멈춰 있는 은빛 회중시계는 누군가 영원히 잠든 시각에 고정되어 있다. 쇼팽의 야상곡을 자주 흥얼거리며 기묘할 정도로 예절과 약속은 철저히 지킨다.',
    expressionScope: 'night',
    defaultState: 11,
  },
];

export const MONSTERS: MonsterEntry[] = [
  {
    id: 'slump',
    imageNum: 1,
    gradeLabel: '4등급: 슬럼프 (Slump)',
    riskLabel: '위험도 ★☆☆☆',
    category: '잔존체',
    name: '슬럼프',
    form: '형태: 검은 타르 젤리 & 그림자 벌레',
    description:
      '일상적 잡념, 시험 스트레스, 만성 피로의 찌꺼기에서 빚어진 하급 개체. 전투력은 약하나 군집을 이뤄 숙면을 방해하고 꿉꿉한 가위눌림을 유발합니다.',
    countermeasure: '대응: 이소미의 몽실이 해머 한 방으로 대량 소탕 가능',
    accent: 'slate',
  },
  {
    id: 'haze',
    imageNum: 2,
    gradeLabel: '3등급: 헤이즈 (Haze)',
    riskLabel: '위험도 ★★☆☆',
    category: '침식체',
    name: '헤이즈',
    form: '형태: 뼈만 남은 잿빛 안개 늑대 / 까마귀',
    description:
      '피해자의 억눌린 불안과 원망을 먹고 자란 맹수형 몽괴수. 시야를 가리는 짙은 안개 환각을 뿌려 파자마 부원들의 자각력을 흔들고 각개격파를 시도합니다.',
    countermeasure: '대응: 강채린의 아로마 결계로 안개 중화 후 윤하린의 저격',
    accent: 'cyan',
  },
  {
    id: 'nightmare',
    imageNum: 3,
    gradeLabel: '2등급: 나이트메어 (Nightmare)',
    riskLabel: '위험도 ★★★☆',
    category: '포식체',
    name: '나이트메어',
    form: '형태: 매끄러운 흑요석 갑주를 두른 칠흑의 그림자 기사',
    description:
      '매끄러운 흑요석 갑주를 두른 칠흑의 그림자 기사 (서늘한 은빛 투구 가면, 검은 깃털 날개, 대검 형상). 깊은 트라우마가 응집된 지능형 포식자로, 절도 있는 대검 참격과 그림자 깃털 폭풍으로 자각을 베어냅니다.',
    countermeasure: '대응: 서윤슬의 꿈의 실 절단 및 4인 합동 연계 전투 필요',
    accent: 'purple',
  },
  {
    id: 'phantomlord',
    imageNum: 4,
    gradeLabel: '1등급: 팬텀로드 (Phantom Lord)',
    riskLabel: '재앙급 ★★★★',
    category: '재앙체',
    name: '팬텀로드',
    form: '형태: 찢긴 밤하늘의 붉은 눈 & 시계태엽 거신',
    description:
      '녹턴의 지휘를 받거나 심층에서 스스로 자아를 확립한 군주급 몽괴수. 꿈의 물리법칙을 통째로 붕괴시키며 대상자를 즉시 영구 수면(코마)에 빠뜨리는 도시 재앙급 존재입니다.',
    countermeasure: '대응: 교장 문태성의 천원 결계 및 은퇴 교사 차유진 참전 필수',
    accent: 'red',
  },
];
