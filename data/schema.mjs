export const CULTURE_TAGS = ['한국', '일본', '중국', '인도', '동남아', '이집트', '그리스', '북유럽', '유럽', '중동', '아메리카', '아프리카', '오세아니아'];
export const TYPE_TAGS = ['신격', '악마', '괴수', '드래곤', '거인', '키메라', '괴조', '수생', '정령', '식생', '언데드', '유령', '유물'];
export const TRAIT_TAGS = ['변신', '괴담'];
export const UNIFIED_TAGS = [...CULTURE_TAGS, ...TYPE_TAGS, ...TRAIT_TAGS];

export const REGIONS = [
  { id: 'all', label: '전체' },
  { id: 'asia', label: '아시아' },
  { id: 'europe', label: '유럽' },
  { id: 'middle-east', label: '중동' },
  { id: 'africa', label: '아프리카' },
  { id: 'americas', label: '아메리카' },
  { id: 'oceania', label: '오세아니아' }
];

export const REGION_CULTURES = Object.freeze({
  asia: ['한국', '일본', '중국', '인도', '동남아'],
  europe: ['그리스', '북유럽', '유럽'],
  'middle-east': ['중동'],
  africa: ['이집트', '아프리카'],
  americas: ['아메리카'],
  oceania: ['오세아니아']
});

export const CULTURE_DISPLAY_LABELS = Object.freeze({
  유럽: '기타 유럽',
  아프리카: '사하라 이남'
});

export const LEGACY_REGION_MAP = Object.freeze({
  'east-asia': 'asia',
  'south-asia': 'asia',
  'southeast-asia': 'asia',
  'greco-roman': 'europe',
  nordic: 'europe',
  egypt: 'africa',
  'americas-other': 'americas'
});

export const RELATION_TYPES = Object.freeze({
  origin: '기원·원형',
  derived_from: '직접 파생',
  influenced_by: '문화·문헌 영향',
  variant_of: '지역 변형',
  similar_to: '유사 모티프',
  syncretized_with: '전승 융합'
});

export const CERTAINTY_LEVELS = Object.freeze({
  confirmed: '근거 명확',
  probable: '유력 추정',
  uncertain: '다설·불확실',
  unknown: '기원 미상'
});

export const CASE_TYPES = [
  { id: 'entity', label: '개체' },
  { id: 'phenomenon', label: '현상' },
  { id: 'site', label: '장소' },
  { id: 'artifact', label: '유물' },
  { id: 'remnant', label: '잔해' }
];
export const VALID_CASE_TYPE_IDS = new Set(CASE_TYPES.map((t) => t.id));

export const LEGACY_ENTRY_ID_MAP = Object.freeze({
  xiezhi: 'haetae'
});
