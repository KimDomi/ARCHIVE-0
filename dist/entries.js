export const CULTURE_TAGS = ['한국', '일본', '중국', '그리스', '북유럽', '유럽', '중동', '아메리카'];
export const TYPE_TAGS = ['신격', '악마', '괴수', '드래곤', '거인', '키메라', '괴조', '수생', '요정', '언데드', '유령', '인물', '유물', '장소'];
export const TRAIT_TAGS = ['자연', '변신', '금기', '괴담'];
export const UNIFIED_TAGS = [...CULTURE_TAGS, ...TYPE_TAGS, ...TRAIT_TAGS];

export const REGIONS = [
  { id: 'all', label: '전체' },
  { id: 'greco-roman', label: '그리스' },
  { id: 'east-asia', label: '동아시아' },
  { id: 'americas-other', label: '아메리카·기타' }
];

export const ENTRIES = [
  {
    id: 'zeus',
    no: 1,
    nameKo: '제우스',
    nameOrig: 'Ζεύς / Zeus',
    region: 'greco-roman',
    regionLabel: 'GREECE',
    tags: ['그리스', '신격', '변신', '자연'],
    summary: '폭풍과 백조·황소의 형상으로 내려와 필멸자의 삶에 개입하는 천공의 신격.',
    relatedIds: ['gumiho'],
    ready: true,
    red: {
      image: 'media/red/zeus.webp',
      epigraph: '필멸의 눈으로 그의 본래 형상을 마주한 자는 단 한 번의 섬광 속에 재가 되어 흩어진다.',
      paragraphs: [
        '자정이 넘은 고속도로 위로 기상 예보에도 없던 적란운이 비정상적으로 낮게 내려앉았다. 라디오 주파수가 일제히 끊기고 가로등 불빛이 떨리던 찰나, 빗줄기 너머 먹구름 한가운데서 거대한 날개와 수염 난 거인의 윤곽이 낙뢰와 함께 드러났다.',
        '고대의 기록들은 하늘을 다스리는 그 존재가 결코 본모습 그대로 지상에 내려오지 않는다고 경고한다. 때로는 순백의 황소로, 때로는 백조나 황금빛 빗줄기로 모습을 감춘 채 필멸자의 곁에 스며든다.',
        '테베의 왕녀 세멜레는 그가 진정한 모습으로 찾아오기를 간청했다. 서약을 거스를 수 없었던 존재가 천둥과 번개를 두른 채 침실 문턱을 넘은 순간, 필멸의 육신은 그 빛을 견디지 못하고 한 줌의 재로 타버렸다.',
        '폭풍이 지나간 아스팔트 위에는 어떤 흔적도 남지 않았다. 다만 블랙박스에 찍힌 0.3초의 섬광 속에서, 구름을 찢고 도로를 내려다보던 거대한 그림자만이 지워지지 않은 채 남아 있다.'
      ]
    },
    blue: {
      image: 'media/blue/zeus.webp',
      caption: '19세기 유럽 고전 신화 사전 동판화 양식 재현 도판',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '그리스 신화의 주신(主神)이자 올림포스 12신의 통치자다. 로마 신화의 유피테르(Jupiter)와 동일시되며, 하늘과 번개·기상 현상뿐 아니라 세계의 질서와 정의, 왕권을 관장한다. 번개와 독수리가 대표적인 상징물이다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이름은 인도유럽조어에서 밝은 하늘을 뜻하는 *dyews에서 유래했으며, 미케네 시대 선형문자 B에서도 di-wo(s) 형태로 확인된다. 크로노스와 레아의 막내아들로 태어나 아버지에게 삼켜진 형제들을 구출한 뒤, 퀴클로페스가 만든 벼락을 앞세워 티탄 신족과의 전쟁(티타노마키아)에서 승리해 신들의 왕이 되었다.'
          ]
        },
        {
          title: '변신과 진신 전승',
          paragraphs: [
            '신화 속 제우스는 에우로페·레다·다나에 등 인간과 님프들에게 접근할 때 황소, 백조, 황금비 등 다양한 형상으로 변신하는 일화로 유명하다. 반면 테베의 공주 세멜레가 본래의 모습을 보여 달라 청하자 벼락을 두른 진신으로 나타났고, 세멜레가 불타 죽은 뒤 태아였던 디오니소스를 자신의 넓적다리에서 마저 길러냈다는 전승이 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '현대 대중문화에서는 절대 권력자이자 오만하고 편집증적인 신격으로 재해석되는 경우가 많다. 게임 《갓 오브 워》 시리즈에서는 주인공 크레토스와 대립하는 최종 흑막으로, 소설·드라마 《퍼시 잭슨과 올림포스의 신》에서는 현대 미국 사회에 정착한 권위적인 하늘의 신으로, 마블 영화 《토르: 러브 앤 썬더》에서는 향락에 빠진 올림푸스의 왕으로 변주되었다.'
          ]
        }
      ],
      refs: [
        { label: '위키백과 — 제우스(Ζεύς)', url: 'https://ko.wikipedia.org/wiki/%EC%A0%9C%EC%9A%B0%EC%8A%A4' },
        { label: '나무위키 — 제우스 어원 및 신화', url: 'https://namu.wiki/w/%EC%A0%9C%EC%9A%B0%EC%8A%A4' },
        { label: '나무위키 — 세멜레 전승', url: 'https://namu.wiki/w/%EC%84%B8%EB%A9%9C%EB%A0%88' }
      ]
    }
  },
  {
    id: 'gumiho',
    no: 9,
    nameKo: '구미호',
    nameOrig: '九尾狐',
    region: 'east-asia',
    regionLabel: 'EAST ASIA',
    tags: ['한국', '중국', '괴수', '변신'],
    summary: '청구산에서 유래한 아홉 꼬리의 여우. 신수와 요호의 양면성을 지닌 동아시아 전승.',
    relatedIds: ['eoduksini', 'zeus'],
    ready: true,
    red: {
      image: 'media/red/gumiho.webp',
      epigraph: '청구산(靑丘山)에 어떤 짐승이 있는데, 생김새는 여우와 같고 꼬리가 아홉이며, 갓난아이 같은 울음소리를 낸다. 사람을 잘 잡아먹는다.',
      paragraphs: [
        '안개가 산허리를 덮는 그믐밤이면, 인적이 끊긴 고갯길 너머에서 아기 우는 소리가 들려온다. 발길을 멈추고 어둠 속을 들여다보면, 등불도 없는 길 한가운데 소복을 입은 여인이 고개를 숙인 채 서 있곤 한다.',
        '옛사람들은 천 년을 묵은 여우가 아홉 개의 꼬리를 감추고 사람의 탈을 쓴다고 전했다. 그녀의 입안에는 차갑고 푸른 여우구슬이 품어져 있어, 입을 맞추는 자의 정기를 빨아들이고 그 대신 천지의 이치를 잠시 엿보게 한다.',
        '어느 집안에 늦둥이 딸이 태어난 뒤로 외양간의 소와 말이 밤마다 피 한 방울 남기지 않고 쓰러졌다. 몰래 문풍지에 구멍을 뚫어 엿본 오라비의 눈에 비친 것은, 어둠 속에서 기름을 바른 손을 짐승의 배 깊숙이 밀어 넣고 웃고 있는 누이의 뒷모습이었다.',
        '백 날을 채워 온전한 사람이 되려던 여우는 마지막 날 밤, 비밀을 들키자 아홉 갈래 흰 꼬리를 펼치며 어둠 속으로 사라졌다. 지금도 비가 갠 깊은 밤 산길을 지날 때면, 전조등 끝자락에 서늘하게 빛나는 두 눈과 마주치게 된다.'
      ]
    },
    blue: {
      image: 'media/blue/gumiho.webp',
      caption: '명·청대 《산해경》 목판화 양식 재현 도판',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '아홉 개의 꼬리를 지닌 동아시아 설화의 여우 괴수이자 신수(神獸)다. 고대 중국에서 신성과 마성을 함께 지닌 영수로 출발했으나, 한반도와 일본으로 전파되며 둔갑술에 능한 요호의 이미지가 강하게 정착했다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '최초 기록은 중국 고대 문헌 《산해경》의 〈남산경〉·〈해외동경〉·〈대황동경〉에 나타난다. 〈남산경〉은 청구산에 살며 어린애 같은 울음소리를 내고 사람을 잡아먹는 짐승으로 적되, 이를 먹으면 요사스러운 기운에 빠지지 않는다고 기록했다.',
            '고대 중국에서는 태평성대에 나타나는 상서로운 짐승이자 한대(漢代) 서왕모 도상의 선계 신수로도 묘사되었으며, 오늘날의 아홉 꼬리 도상은 명·청대 《산해경》 삽화 개편 과정에서 정착했다.'
          ]
        },
        {
          title: '한국 민속 전승',
          paragraphs: [
            '한국 구전에서는 요사스러운 여우 전반을 아우르기도 했다. 여인으로 변한 여우의 구슬을 빼앗은 학동이 땅의 이치만 깨닫게 된 〈여우구슬(狐狸珠子)〉 변신담과 〈여우누이〉 설화가 대표적이며, 조선 후기 《전우치전》·《명정행위록》에도 등장한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '1979년 한혜숙부터 송윤아(1997), 박민영(2008), 2025년 특집까지 이어진 KBS 《전설의 고향》이 \'인간이 되기를 갈망하는 구미호\' 서사를 정립했다. 이후 《구미호: 여우누이뎐》(2010)과 《구미호뎐》 등 21세기 작품에서는 고대의 신성과 초월적 매력을 지닌 입체적 인물로 재해석되고 있다.'
          ]
        }
      ],
      refs: [
        { label: '한국민속대백과사전 — 여우구슬(狐狸珠子)', url: 'https://folkency.nfm.go.kr/topic/detail/5909' },
        { label: '위키백과 — 구미호(九尾狐)', url: 'https://ko.wikipedia.org/wiki/%EA%B5%AC%EB%AF%B8%ED%98%B8' },
        { label: '국립아시아문화전당 아카이브 — 《산해경》', url: 'http://archive.acc.go.kr/infoResManage/infoResManageView.do?ifmrsId=917642' }
      ]
    }
  },
  {
    id: 'eoduksini',
    no: 14,
    nameKo: '어둑시니',
    nameOrig: '어둑서니',
    region: 'east-asia',
    regionLabel: 'KOREA',
    tags: ['한국', '괴수', '금기'],
    summary: '어둠 속에서 올려다볼수록 끝없이 거대해지지만, 내려다보거나 외면하면 사라지는 괴이.',
    relatedIds: ['gumiho'],
    ready: true,
    red: {
      image: 'media/red/eoduksini.webp',
      epigraph: '밤길 끝 어둠 속에서 무언가 꿈틀거리거든 결코 올려다보지 말라. 고개를 젖힐수록 그것은 하늘 끝까지 자라나 너를 덮칠 것이다.',
      paragraphs: [
        '가로등 불빛이 끊기는 골목 막다른 곳에는 늘 평소보다 짙은 그림자가 고여 있다. 처음에는 그저 낡은 전봇대 옆에 기대 선 사람 키만 한 실루엣처럼 보인다.',
        '이상한 낌새에 발걸음을 멈추고 시선을 위로 옮기는 순간, 검은 형체는 소리 없이 전깃줄 너머로 뻗어 오른다. 숨을 삼키며 고개를 더 젖힐수록 어깨는 양쪽 담벼락을 메우고, 머리는 밤하늘을 가릴 만큼 부풀어 오른다.',
        '옛 어른들은 어둑시니와 마주쳤을 때 도망치려 등을 돌리거나 두려움에 쳐다보면 그 거대한 어둠에 깔려 숨이 막힌다고 일렀다. 살아남는 길은 단 하나, 치미는 공포를 누르고 억지로 발끝 쪽으로 시선을 내려 그것을 낮춰 보는 것뿐이다.',
        '무시한 채 고개를 숙이고 지나치면 방금까지 골목 전체를 압도하던 검은 그림자는 거짓말처럼 줄어들어, 마침내 아스팔트 틈새의 평범한 어둠 속으로 스며든다.'
      ]
    },
    blue: {
      image: 'media/blue/eoduksini.webp',
      caption: '고서 목판화 양식 재현 도판',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '한국 민담에 전승되는 어둠의 요괴다. 사람이 주시하고 두려워할수록 몸집이 끝없이 커지지만, 반대로 내려다보거나 관심을 거두면 작아지다 사라지는 독특한 속성을 지닌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '\'제법 어둡다\'는 뜻의 \'어둑하다\'에 귀신·존재를 뜻하는 접미사 \'-시니\'가 결합된 말로, 어덕서니·아둑시니 등으로도 불린다. 표준국어대사전에는 \'어둑서니\'로 등재되어 \'어두운 밤에 보이는 헛것\'을 뜻한다.',
            '어둠 자체에 대한 인간의 공포심이 형상화된 존재로 해석되며, 이효석의 소설 《메밀꽃 필 무렵》에도 \'어둑시니가 깔린 것처럼 어두웠다\'는 비유로 등장한다.'
          ]
        },
        {
          title: '전승과 비교 민속',
          paragraphs: [
            '조선 시대부터 요괴로 정착했으며, 비슷한 한국 요괴인 그슨대와 자주 비교된다. 그슨대가 사람을 직접 해치는 악귀에 가깝다면, 어둑시니는 보는 이의 공포와 시선을 먹고 자라는 허상에 가깝다. 일본의 미코시뉴도(見越し入道)나 서양의 부기맨처럼 관찰자의 태도에 따라 위력이 달라지는 전승과 결이 닮아 있다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            'tvN 드라마 《구미호뎐》에서는 인간의 두려움을 파고들어 환각에 가두는 강대한 요괴로, SBS 드라마 《악귀》 8화에서는 공포와 무력감이 어둠으로 번지는 심리적 장치로 묘사되었다. 이 외에도 영화 《클로젯》, 애니메이션 《신비아파트》, 게임 《검은사막》·《도깨비》 트레일러, MBC 《심야괴담회》의 온라인 방청객 명칭 등으로 폭넓게 재해석되고 있다.'
          ]
        }
      ],
      refs: [
        { label: '나무위키 — 어둑시니 개요 및 미디어믹스', url: 'https://namu.wiki/w/%EC%96%B4%EB%91%91%EC%8B%9C%EB%8B%88' },
        { label: '어둑시니·어둑서니 뜻과 그슨대의 관계', url: 'https://folklore-bestiary.vercel.app/ko/creatures/kr-eoduksini' }
      ]
    }
  },
  {
    id: 'amaterasu',
    no: 15,
    nameKo: '아마테라스',
    nameOrig: '天照大御神',
    region: 'east-asia',
    regionLabel: 'JAPAN',
    tags: ['일본', '신격', '장소', '자연'],
    summary: '바위 동굴(아마노이와토)에 몸을 숨기면 세상의 모든 빛이 꺼진다는 태양의 신격.',
    relatedIds: [],
    ready: false
  },
  {
    id: 'wendigo',
    no: 16,
    nameKo: '웬디고',
    nameOrig: 'Wendigo',
    region: 'americas-other',
    regionLabel: 'NORTH AMERICA',
    tags: ['아메리카', '괴수', '금기', '괴담'],
    summary: '혹한의 숲에서 끝없는 굶주림과 인육의 금기를 품고 배회하는 설원의 괴이.',
    relatedIds: [],
    ready: false
  }
];

export const READY_ENTRIES = ENTRIES.filter((e) => e.ready);
export const ENTRY_MAP = new Map(ENTRIES.map((e) => [e.id, e]));
export const VALID_ENTRY_IDS = new Set(READY_ENTRIES.map((e) => e.id));

export function filterEntries({ region = 'all', tag = 'all', query = '' } = {}) {
  const q = query.trim().toLowerCase();
  return ENTRIES.filter((e) => {
    const regionOk = region === 'all' || e.region === region;
    const tagOk = tag === 'all' || (e.tags || []).includes(tag);
    const qOk = !q
      || e.nameKo.toLowerCase().includes(q)
      || (e.nameOrig || '').toLowerCase().includes(q)
      || (e.summary || '').toLowerCase().includes(q)
      || (e.tags || []).some((t) => t.toLowerCase().includes(q));
    return regionOk && tagOk && qOk;
  });
}
