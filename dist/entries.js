export const CULTURE_TAGS = ['한국', '일본', '중국', '인도', '동남아', '이집트', '그리스', '북유럽', '유럽', '중동', '아메리카', '아프리카', '오세아니아'];
export const TYPE_TAGS = ['신격', '악마', '괴수', '드래곤', '거인', '키메라', '괴조', '수생', '정령', '식생', '언데드', '유령', '유물'];
export const TRAIT_TAGS = ['변신', '괴담'];
export const UNIFIED_TAGS = [...CULTURE_TAGS, ...TYPE_TAGS, ...TRAIT_TAGS];

export const REGIONS = [
  { id: 'all', label: '전체' },
  { id: 'east-asia', label: '동아시아' },
  { id: 'south-asia', label: '인도' },
  { id: 'southeast-asia', label: '동남아' },
  { id: 'egypt', label: '이집트' },
  { id: 'greco-roman', label: '그리스' },
  { id: 'nordic', label: '북유럽' },
  { id: 'europe', label: '유럽' },
  { id: 'middle-east', label: '중동' },
  { id: 'americas', label: '아메리카' },
  { id: 'africa', label: '아프리카' },
  { id: 'oceania', label: '오세아니아' }
];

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

export const ENTRIES = [
  {
    id: 'zeus',
    no: 1,
    nameKo: '제우스',
    nameEn: 'ZEUS',
    nameOrig: 'Zeus / Ζεύς',
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '신격', '변신'],
    summary: '폭풍과 백조·황소의 형상으로 내려와 필멸자의 삶에 개입하는 천공의 신격.',
    culture: ['고대 그리스'],
    origin: {
      firstRecorded: '미케네 문명 선형문자 B (di-wo)',
      culture: '인도유럽어족 천공신 계보 → 고대 그리스',
      spread: '그리스·로마 지중해권 전역',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'pandoras-box', type: 'origin', confidence: 'confirmed', note: '인류를 시험하기 위해 봉인 용기를 내려보낸 주체로 동일 서사의 원천을 이룸' },
      { targetId: 'medusa', type: 'influenced_by', confidence: 'confirmed', note: '헤시오도스 《신통기》 등 동일 올림포스 신화 계보 및 아이기스 방패 상징을 공유함' },
      { targetId: 'necklace-of-harmonia', type: 'influenced_by', confidence: 'confirmed', note: '테베 왕가 카드모스와 하르모니아의 신성 혼례 선물로 저주가 얽히며 제우스·올림포스 신계의 파국 서사로 이어짐' }
    ],
    relatedIds: ['pandoras-box', 'medusa', 'necklace-of-harmonia'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/zeus.webp',
      epigraph: '진신을 본 자는 한순간에 재가 되었다.',
      paragraphs: [
        '장마철 고속도로에서 천둥 대신 대기 전체가 찢어지는 저주파를 들었다며 제보자는 두 손을 떨었다. 회수한 블랙박스 0.3초 정지 컷엔 구름 대신 한 점에 꽂혀 흩어지지 않는 거대한 백색 방전 기둥이 도로를 태우고 있었고, 아스팔트가 유리질로 녹은 그날 이후 낮에도 눈을 감으면 시야 안쪽에서 그 눈부신 섬광의 잔상이 지워지지 않는다고 했다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Le_Jupiter_Olympien_ou_l%27art_de_la_sculpture_antique_1.jpg (Public domain)
      image: 'media/blue/zeus.webp',
      caption: '카트르메르 드 캥시 《올림피아의 유피테르》(1814–1815) 채색 동판화 — 페이디아스의 제우스 신상 복원도 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '그리스 신화의 주신(主神)이자 올림포스 12신의 통치자다. 로마 신화의 유피테르(Jupiter)와 동일시되며, 하늘과 번개·기상 현상뿐 아니라 세계의 질서와 정의, 왕권을 관장한다.',
            '번개와 독수리·참나무를 대표적인 상징으로 지니며, 필멸자 앞에 다가갈 때는 백조·황소·황금비 등으로 변신하지만 신성한 본래 모습(진신)으로 드러나면 그 섬광과 벼락만으로도 인간을 재로 만든다고 묘사된다.'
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
    "id": "gumiho",
    "no": 9,
    "nameKo": "구미호",
    "nameEn": "GUMIHO",
    "nameOrig": "Gumiho / 九尾狐",
    "region": "east-asia",
    "regionLabel": "KOREA",
    "caseType": "entity",
    "tags": [
      "한국",
      "괴수",
      "변신"
    ],
    "summary": "청구산에서 유래한 아홉 꼬리의 여우. 신수와 요호의 양면성을 지닌 동아시아 전승.",
    "culture": [
      "한국 민속",
      "동아시아 한자 문화권"
    ],
    "origin": {
      "firstRecorded": "중국 《산해경》 구미호 문헌 / 한국 구전·야담",
      "culture": "동아시아 여우 설화권 내 한국 토착 민속",
      "spread": "한반도 전역 및 동아시아",
      "certainty": "probable"
    },
    "relations": [
      {
        "targetId": "kitsune",
        "type": "variant_of",
        "confidence": "probable",
        "note": "고대 동아시아 아홉 꼬리 여우(구미호·호리정) 문헌권에서 분화하여 한·일 각지의 독자적 변신 요괴 전승으로 발전함"
      }
    ],
    "relatedIds": [
      "kitsune"
    ],
    "ready": true,
    "red": {
      "image": "media/red/gumiho.webp",
      "epigraph": "아홉 꼬리가 다 자란 밤, 사람 목소리로 이름을 부른다.",
      "paragraphs": [
        "축사에서 가축들이 사흘 연속 외상 없이 간만 비워진 채 발견되자, 막내아들이 한밤중 헛간 문틈으로 카메라를 들이밀었다.",
        "젖은 흰 잠옷 뒤로 아홉 갈래 흰 꼬리가 흙바닥을 쓸고 있었고, 피 묻은 손으로 돌아본 것은 안방에 있어야 할 누이였다. 아침이 되자 누이는 국을 끓였고, 그날 밤 촬영 기록만 사라진 채 장독대 아래 젖은 흰 털만 남았다."
      ]
    },
    "blue": {
      "image": "media/blue/gumiho.webp",
      "caption": "청대 《고금도서집성》(古今圖書集成, 1726) 금충전 〈구미호도(九尾狐圖)〉 목판화 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "아홉 개의 꼬리를 지닌 동아시아 설화의 여우 괴수이자 신수(神獸)다. 고대 중국에서 신성과 마성을 함께 지닌 영수로 출발했으나, 한반도와 일본으로 전파되며 둔갑술에 능한 요호의 이미지가 강하게 정착했다.",
            "붉거나 희고 금빛을 띤 여우의 몸에 꼬리 아홉 개를 달았으며, 한국 전승에서는 아름다운 여인으로 둔갑해 인간 세상에 섞여 살며 여우구슬이나 사람의 간을 노리는 존재로 묘사된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "최초 기록은 중국 고대 문헌 《산해경》의 〈남산경〉·〈해외동경〉·〈대황동경〉에 나타난다. 〈남산경〉은 청구산에 살며 어린애 같은 울음소리를 내고 사람을 잡아먹는 짐승으로 적되, 이를 먹으면 요사스러운 기운에 빠지지 않는다고 기록했다.",
            "고대 중국에서는 태평성대에 나타나는 상서로운 짐승이자 한대(漢代) 서왕모 도상의 선계 신수로도 묘사되었으며, 오늘날의 아홉 꼬리 도상은 명·청대 《산해경》 삽화 개편 과정에서 정착했다."
          ]
        },
        {
          "title": "한국 민속 전승",
          "paragraphs": [
            "한국 구전에서는 요사스러운 여우 전반을 아우르기도 했다. 여인으로 변한 여우의 구슬을 빼앗은 학동이 땅의 이치만 깨닫게 된 〈여우구슬(狐狸珠子)〉 변신담과 〈여우누이〉 설화가 대표적이며, 조선 후기 《전우치전》·《명정행위록》에도 등장한다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "1979년 한혜숙부터 송윤아(1997), 박민영(2008), 2025년 특집까지 이어진 KBS 《전설의 고향》이 '인간이 되기를 갈망하는 구미호' 서사를 정립했다. 이후 《구미호: 여우누이뎐》(2010)과 《구미호뎐》 등 21세기 작품에서는 고대의 신성과 초월적 매력을 지닌 입체적 인물로 재해석되고 있다."
          ]
        }
      ],
      "refs": [
        {
          "label": "한국민속대백과사전 — 여우구슬(狐狸珠子)",
          "url": "https://folkency.nfm.go.kr/topic/detail/5909"
        },
        {
          "label": "위키백과 — 구미호(九尾狐)",
          "url": "https://ko.wikipedia.org/wiki/%EA%B5%AC%EB%AF%B8%ED%98%B8"
        },
        {
          "label": "국립아시아문화전당 아카이브 — 《산해경》",
          "url": "http://archive.acc.go.kr/infoResManage/infoResManageView.do?ifmrsId=917642"
        }
      ]
    },
    "hidden": false,
    "aliases": []
  },
  {
    id: 'eoduksini',
    no: 14,
    nameKo: '어둑시니',
    nameEn: 'EODUKSINI',
    nameOrig: 'Eoduksini / 어둑서니',
    region: 'east-asia',
    regionLabel: 'KOREA',
    caseType: 'entity',
    tags: ['한국', '괴수'],
    summary: '어둠 속에서 올려다볼수록 끝없이 거대해지지만, 내려다보거나 외면하면 사라지는 괴이.',
    culture: ['한국 민속'],
    origin: {
      firstRecorded: '조선 후기 구전 민담 · 근현대 어휘 문헌',
      culture: '한국 고유 구전 민속',
      spread: '한반도 전역',
      certainty: 'probable'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/eoduksini.webp',
      epigraph: '밤길 그림자가 전봇대보다 높아지거든, 고개를 들지 말고 발끝만 보며 지나쳐라.',
      paragraphs: [
        '“전봇대보다 커지는데 별빛까지 뒤로 밀려납니다.” 실종 직전 제보자가 공중전화 너머로 남긴 마지막 문장이었다.',
        '골목 끝에서 수습한 필름을 인화하자 2층 지붕 너머까지 치솟아 밤공기를 짓누르는 검은 인영이 드러났다. 발끝을 내려다보고 지나쳐야 사라진다는 옛 일침이 떠올라, 담당자는 사진 위쪽을 보려던 시선을 거두고 봉투를 닫았다.'
      ]
    },
    blue: {
      image: null,
      caption: '',
      missingReason: '구전 설화를 통해 전해진 한국 민속 요괴로, 당대를 대표하는 검증된 고전 화보·판화나 실물 유물 도판이 남아 있지 않아 도판을 수록하지 않았습니다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '어둑시니(어둑서니)는 한국어 어휘에서 비롯되어 현대 요괴 담론과 대중매체를 통해 널리 알려진 어둠의 괴이 전승이다.',
            '본래 어두운 밤에 보이는 헛것을 가리키는 말이었으나, 시선을 줄수록 끝없이 거대해지고 내려다보거나 외면하면 사라지는 칠흑 같은 어둠의 형상으로 알려져 있다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '\'제법 어둡다\'는 뜻의 \'어둑하다\'에 귀신·존재를 뜻하는 접미사 \'-시니\'가 결합된 말로, 어덕서니·아둑시니 등으로도 불린다. 표준국어대사전에는 \'어둑서니\'로 등재되어 \'어두운 밤에 보이는 헛것\'을 뜻한다.',
            '이효석의 소설 《메밀꽃 필 무렵》에 등장하는 \'어둑시니\'는 겉은 멀쩡하나 앞을 보지 못하는 눈(청맹과니)을 뜻하는 어휘로 쓰였으며, 어둠의 비유로 인용되는 문장은 인터넷에서 와전된 것이다.'
          ]
        },
        {
          title: '전승과 비교 민속',
          paragraphs: [
            '전통 문헌에서 조선 시대 고유 요괴로 체계화된 기록은 확인되지 않으며, 올려다볼수록 커지고 내려다보면 사라진다는 속성은 일본의 미코시뉴도(見越し入道)·미아게뉴도(見上げ入道) 모티프 및 제주 민속의 그슨대 전승이 현대에 결합·확산된 설정으로 구분된다.'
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
        { label: '국립국어원 표준국어대사전 — 어둑서니', url: 'https://stdict.korean.go.kr/search/searchView.do?word_no=227128' },
        { label: '위키백과 — 어둑시니', url: 'https://ko.wikipedia.org/wiki/%EC%96%B4%EB%91%91%EC%8B%9C%EB%8B%88' }
      ]
    }
  },
  {
    id: 'amaterasu',
    no: 15,
    nameKo: '아마테라스',
    nameEn: 'AMATERASU',
    nameOrig: 'Amaterasu / 天照大御神',
    region: 'east-asia',
    regionLabel: 'JAPAN',
    caseType: 'entity',
    tags: ['일본', '신격'],
    summary: '바위 동굴 뒤로 숨는 순간 세상의 모든 빛을 거두어 암흑으로 가두는 태양의 주재신.',
    culture: ['일본 신토'],
    origin: {
      firstRecorded: '《고사기》(712) · 《일본서기》(720)',
      culture: '일본 야마토·신토 신화',
      spread: '일본 열도 전역',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'kusanagi', type: 'origin', confidence: 'confirmed', note: '스사노오가 야마타노오로치에서 꺼내 아마테라스에게 헌상한 삼종신기 신검의 원천 신격' },
      { targetId: 'yamata-no-orochi', type: 'influenced_by', confidence: 'confirmed', note: '스사노오가 퇴치한 오로치에서 나온 신검을 누이 아마테라스에게 헌상한 동일 기키(記紀) 신화 계보' },
      { targetId: 'yomotsu-hirasaka', type: 'influenced_by', confidence: 'confirmed', note: '《고사기》에서 이자나기가 황천비량사에서 도망쳐 나와 정화 의식을 행할 때 왼쪽 눈에서 아마테라스가 탄생한 직접 계보' },
      { targetId: 'samjogo', type: 'influenced_by', confidence: 'confirmed', note: '동아시아 태양 숭배 신화권에서 태양 속에 깃든 신성한 세 발 까마귀와 태양 여신·천조 신격 도상을 역사적으로 공유함' }
    ],
    relatedIds: ['kusanagi', 'yamata-no-orochi', 'yomotsu-hirasaka', 'samjogo'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/amaterasu.webp',
      epigraph: '동굴 문이 닫히자 세상이 밤으로 굳었다.',
      paragraphs: [
        '일식 없이 오후 두 시에 계곡이 밤처럼 암전됐다는 제보를 받고 산속 안내인이 남긴 필름을 현상했다. 금줄 감긴 바위 틈새에선 노출계를 뚫고 나온 백색 광선이 모든 그림자를 지워 버릴 듯 뿜어져 나오고 있었는데, 정작 거울 대신 맨눈으로 그 틈을 마주한 안내인은 대낮에도 바위 안쪽의 영원한 어둠 속에 갇혀 있다고 중얼거릴 뿐이었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Origin_of_the_Cave_Door_Dance_(Amaterasu)_by_Shunsai_Toshimasa_1889.jpg (Public domain)
      image: 'media/blue/amaterasu.webp',
      caption: '슌사이 도시마사 〈이와토 신악의 기원〉(1889) 우키요에 3매속 목판화 — 아마노이와토를 나서는 아마테라스 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '아마테라스 오미카미(天照大御神)는 일본 신토에서 가장 높은 지위를 차지하는 태양신이자 다카마가하라(高天原)의 주재신이다.',
            '광명과 농업·직물을 관장하는 최고신이자 황조신으로, 분노와 두려움으로 바위 동굴(아마노이와토)에 숨어 문을 닫으면 세상의 모든 빛이 거두어져 온 천지가 암흑에 잠긴다는 신화적 권능을 지녔다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘아마테라스(天照)’라는 이름은 문자 그대로 ‘하늘을 비추며 빛난다’는 뜻을 지니며, 오히루메노 무치(大日孁貴) 등의 별칭으로도 불린다. 《고사기》에 따르면 이자나기가 황천국에서 돌아와 부정함을 씻는 의식(미소기)을 행할 때 왼쪽 눈을 씻으며 태어났고, 오른쪽 눈에서 달의 신 쓰쿠요미, 코에서 폭풍의 신 스사노오가 태어났다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '가장 널리 알려진 신화는 ‘아마노이와토(天岩戸) 은둔’ 일화다. 남동생 스사노오의 난폭한 행패에 분노하고 두려움을 느낀 아마테라스가 바위 동굴 속에 숨어 문을 닫자, 천지가 영원한 어둠에 잠기고 온갖 재앙과 요괴가 들끓게 된다. 이에 팔백만 신들이 동굴 앞에 모여 아메노우즈메의 춤으로 웃음을 터뜨리고, 호기심에 문을 살짝 연 아마테라스 앞에 성스러운 거울(야타노카가미)을 비추어 빛을 되찾았다고 전해진다. 오늘날 미야자키현 다카치호의 아마노이와토 신사와 미에현 이세 신궁(내궁)이 대표적 신앙 거점으로 남아 있다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '현대 대중문화에서는 빛·태양·절대적 화염의 상징으로 폭넓게 변주된다. 캡콤의 액션 어드벤처 게임 《오오카미(大神)》(2006)에서는 흰 늑대의 모습으로 강림해 어둠에 잠긴 대지를 수묵화 붓질로 정화하는 주인공으로 그려졌고, 만화 《나루토》에서는 대상이 완전히 소멸할 때까지 꺼지지 않는 검은 불꽃을 일으키는 최상위 화둔 동술의 이름으로 차용되었다.'
          ]
        }
      ],
      refs: [
        { label: '위키백과 — 아마테라스 오미카미', url: 'https://ko.wikipedia.org/wiki/%EC%95%84%EB%A7%88%ED%85%8C%EB%9D%BC%EC%8A%A4_%EC%98%A4%EB%AF%B8%EC%B9%B4%EB%AF%B8' },
        { label: '다카치호초 관광 협회 — 아마노이와토 신사', url: 'https://ko-62123.site-translation.com/sightseeing/6/' },
        { label: '나무위키 — 아마테라스(나루토)', url: 'https://namu.wiki/w/%EC%95%84%EB%A7%88%ED%85%8C%EB%9D%BC%EC%8A%A4(%EB%82%98%EB%A3%A8%ED%86%A0)' }
      ]
    }
  },
  {
    id: 'wendigo',
    no: 16,
    nameKo: '웬디고',
    nameEn: 'WENDIGO',
    nameOrig: 'Wendigo / Wetiko',
    region: 'americas',
    regionLabel: 'NORTH AMERICA',
    caseType: 'entity',
    tags: ['아메리카', '괴수', '괴담'],
    summary: '끝없는 굶주림과 식인의 금기 속에서 태어나 겨울 숲을 배회하는 북미 원주민 전승의 기아 괴수.',
    culture: ['북미 알곤킨어족 원주민'],
    origin: {
      firstRecorded: '19세기 민속 채록 · 오지브와·크리족 구전',
      culture: '북미 알곤킨어족 원주민 전승',
      spread: '오대호·캐나다 북부 삼림 및 현대 북미 괴담',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/wendigo.webp',
      epigraph: '먹을수록 허기와 키만 불어났다.',
      paragraphs: [
        "눈보라 속에서 구조된 조난자는 저체온증 상태에서도 식사를 밀어내며 “이건 살코기가 아니다”만 되풀이했다.",
        "수색대가 돌아간 야영지에선 앙상하고 키 큰 인영이 숲 뒤로 물러났고, 눈밭엔 보폭 3미터짜리 맨발 자국 몇 걸음이 찍히다 허공에서 뚝 끊겨 있었다."
      ]
    },
    blue: {
      // 확인된 고전·역사 삽화가 없어 이미지 칸을 비워 둠 (규칙: 검증된 고전 도판 부재 시 null)
      image: null,
      caption: '',
      missingReason: '알곤킨어족 원주민의 구전 전승으로만 이어져 당대의 검증된 역사 삽화가 남아 있지 않으며, 널리 알려진 사슴 뿔 괴수 도상은 20세기 현대 대중문화에서 창작된 이미지라 수록하지 않았습니다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '웬디고(Wendigo 또는 Wetiko)는 미국 북부와 캐나다 오대호·북부 삼림 지대의 알곤킨어족 원주민(오지브와족, 크리족, 소토족, 나스카피족, 인누족 등) 전승에 등장하는 초자연적 존재다. 혹한, 기근, 탐욕, 그리고 식인의 금기와 깊이 결부된 악령이자 괴수로 전해진다.',
            '원전 구전에서는 사슴 뿔이 아니라 앙상하게 야윈 거인이나 동상에 그을린 해골 같은 인간의 형상으로 묘사되며, 얼음 심장과 끝없이 굶주리는 식욕을 지녀 먹을수록 몸집과 허기가 함께 커진다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '윈디고(Windigo), 위티코(Witiko·Wihtikow) 등 부족에 따라 다양한 표기로 불리며, 알곤킨어에서 유래한 명칭은 부엉이나 굶주린 악령을 가리키는 어근과 연결해 해석되기도 한다. 오지브와족 교사 바실 존스턴의 기록에 따르면, 전통적 웬디고는 사슴 뿔이 달린 짐승이 아니라 잿빛 피부가 뼈에 팽팽히 달라붙고 눈알이 깊숙이 함몰된 채 부패한 악취를 풍기는 극도로 수척한 인간형 거인으로 묘사된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '전승 속에서 웬디고는 겨울과 결핍, 과도한 탐욕의 화신이다. 눈 속에 고립되어 식인의 금기를 어긴 인간이 웬디고로 변하거나, 눈과 얼음의 악령이 인간에게 빙의해 폭력성과 식인 충동을 일으킨다고 믿어졌다. 먹이를 삼킬수록 몸집이 비례해 커지기 때문에 영원히 허기를 채울 수 없다는 모티프는, 혹독한 겨울철 공동체의 협동과 절제를 강조하는 사회적 금기 장치로 기능했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '알곤킨 전설을 서구 대중문학에 널리 알린 대표작은 영국 작가 앨저넌 블랙우드의 고전 공포 중편 《웬디고(The Wendigo)》(1910)다. 이후 현대 대중문화에서는 원전 전승의 수척한 인간형 거인 외에도 사슴 해골과 뿔을 지닌 크리처 이미지가 널리 퍼지며, 공포 문학·드라마·생존 공포 게임 등 다양한 작품에서 겨울 숲의 대표적 괴수로 재해석되고 있다.'
          ]
        }
      ],
      refs: [
        { label: 'Encyclopædia Britannica — Wendigo', url: 'https://www.britannica.com/topic/wendigo' },
        { label: '위키백과 — 웬디고', url: 'https://ko.wikipedia.org/wiki/%EC%9B%AC%EB%94%94%EA%B3%A0' }
      ]
    }
  },
  {
    "id": "pazuzu",
    "no": 17,
    "nameKo": "파주주",
    "nameEn": "PAZUZU",
    "nameOrig": "Pazuzu",
    "region": "middle-east",
    "regionLabel": "MIDDLE EAST",
    "caseType": "entity",
    "tags": [
      "중동",
      "악마"
    ],
    "summary": "열병과 모래폭풍을 몰고 오면서도 더 흉악한 악귀를 쫓는 부적으로 숭배된 메소포타미아 바람의 악마.",
    "culture": [
      "고대 메소포타미아 (아시리아·바빌로니아)"
    ],
    "origin": {
      "firstRecorded": "기원전 1천년기 신아시리아 청동상 비문 (루브르 MNB 467)",
      "culture": "고대 메소포타미아",
      "spread": "아시리아·바빌로니아·레반트 일대",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "lamashtu",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "신아시리아·바빌로니아 청동 호부에서 라마슈투를 쫓기 위해 맞세워 불러내던 직접 대립 쌍"
      },
      {
        "targetId": "lilith",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "메소포타미아 바람·역병 악령학에서 파주주와 더불어 밤바람과 어둠의 재앙을 상징하며 부적과 주술의 대척·대상에 오름"
      }
    ],
    "relatedIds": [
      "lamashtu",
      "lilith"
    ],
    "ready": true,
    "red": {
      "image": "media/red/pazuzu.webp",
      "epigraph": "더 흉한 것을 막으려 문설주에 매단 얼굴이다.",
      "paragraphs": [
        "흙벽 문설주에 박혀 있던 청동 두상을 떼어 낸 순간 발굴지를 휩쓸던 모래바람이 단번에 멎었다. 인부들은 두상을 수송 상자에 서둘러 봉인했다.",
        "그날 밤 보안 화면엔 아치 입구 너머로 네 날개와 발톱을 단 그림자가 섰다. 아침이 되자 상자는 비어 있었고, 두상은 원래 문턱에 되박혀 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/pazuzu.webp",
      "caption": "루브르 박물관 소장 신아시리아 기원전 1천년기 파주주 청동상(MNB 467) 실물 유물 사진 (Rama 촬영, CC BY-SA 2.0 FR)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "파주주(Pazuzu)는 기원전 1천년경 고대 메소포타미아(아시리아·바빌로니아)에서 널리 알려진 바람의 악마이자 악령들의 왕이다.",
            "사자나 개를 닮은 흉측한 머리와 비늘 덮인 몸, 독수리의 발톱, 네 장의 날개, 전갈의 꼬리를 결합한 도상으로 새겨졌으며, 파괴적인 서풍과 역병을 몰고 오는 한편 산모와 신생아를 노리는 여악마 라마슈투를 쫓아내는 호신 부적의 수호령으로도 쓰였다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "루브르 박물관에 소장된 기원전 7세기 청동상 비문에는 ‘악한 바람 요괴의 왕, 한비(Hanbi)의 아들 파주주’라고 기록되어 있다. 단일한 서사 신화보다는 고대 우루크와 아시리아 일대에서 발굴된 주술 비문, 의례 문서, 호신용 청동·석제 부적을 통해 전승의 실체가 확인된다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "파주주는 사막에서 불어오는 뜨거운 남서풍과 함께 가뭄·메뚜기 떼·열병을 몰고 오는 두려움의 대상이었다. 그러나 동시에 임산부와 신생아를 해치는 악귀 라마슈투(Lamashtu)의 천적이었기 때문에, 고대인들은 악으로 악을 물리치는 주술적 원리에 따라 파주주의 두상 부적을 집안과 산모의 침상에 걸어 수호신처럼 활용했다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "현대 대중문화에서는 윌리엄 피터 블래티의 소설(1971)과 영화 《엑소시스트》(1973)에 등장하는 빙의 악마로 전 세계에 각인되었다. 영화 도입부 이라크 발굴 현장에서 파주주 석상이 발견되는 장면은 고대 메소포타미아의 악마를 현대 오컬트 호러의 상징으로 끌어올리는 계기가 되었다."
          ]
        }
      ],
      "refs": [
        {
          "label": "The Metropolitan Museum of Art — Pazuzu",
          "url": "https://www.metmuseum.org/art/collection/search/322618"
        },
        {
          "label": "Wikipedia — Pazuzu",
          "url": "https://en.wikipedia.org/wiki/Pazuzu"
        }
      ]
    },
    "hidden": false,
    "aliases": []
  },
  {
    id: 'fafnir',
    no: 18,
    nameKo: '파프니르',
    nameEn: 'FAFNIR',
    nameOrig: 'Fafnir / Fáfnir',
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '드래곤', '변신'],
    summary: '저주받은 황금에 대한 탐욕 끝에 독을 품은 거대한 용으로 변모해 보물을 지키는 북유럽 신화의 악룡.',
    culture: ['북유럽·게르만 신화'],
    origin: {
      firstRecorded: '《고 에다》 · 《볼숭 일족의 사가》(13세기)',
      culture: '북유럽·게르만 영웅 사가',
      spread: '아이슬란드·스칸디나비아·독일권',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'ymir', type: 'influenced_by', confidence: 'confirmed', note: '《고 에다》·《산문 에다》 문헌군 기반의 동일 북유럽 신화 우주관을 공유함' },
      { targetId: 'fenrir', type: 'influenced_by', confidence: 'confirmed', note: '동일 북유럽 에다·사가 전승권에 수록된 대표적 종말·파멸의 괴수 계보' },
      { targetId: 'andvaranaut', type: 'derived_from', confidence: 'confirmed', note: '《볼숭그 일족의 사가》에서 로키에게 강탈당한 저주의 반지 안드바라나우트를 차지하려 파프니르가 부친을 살해하고 용으로 변이하는 직접 발단' },
      { targetId: 'nidhogg', type: 'influenced_by', confidence: 'confirmed', note: '고전 노르드 문헌과 아이슬란드 에다 전승에서 저주와 부패·악의를 품고 꿈틀거리는 대표적인 독룡 계보를 공유함' }
    ],
    relatedIds: ['ymir', 'fenrir', 'andvaranaut', 'nidhogg'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/fafnir.webp',
      epigraph: '황금을 쥔 손은 끝내 비늘로 덮였다.',
      paragraphs: [
        '빛을 피해 암반 틈으로 기어들어가던 동료 조사원을 뒤쫓아 던진 손전등과 현장 카메라 컷엔, 낡은 금붙이와 반지를 끌어안고 웅크린 인간의 등이 찍혀 있었다. 찢긴 작업복 틈으로 드러난 그의 팔뚝과 손끝은 이미 짐승처럼 검고 두꺼운 비늘 모양 각질로 굳어 가며 쇳내 섞인 숨을 토해내고 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Siegfried_and_the_Twilight_of_the_Gods_p_022.jpg (Public domain)
      image: 'media/blue/fafnir.webp',
      caption: '아서 래컴 삽화 〈황금을 지키는 용 파프니르〉 — 바그너 《지크프리트와 신들의 황혼》(1911) 도판 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '파프니르(Fáfnir)는 《고 에다》와 13세기 아이슬란드 산문 《볼숭 일족의 사가》에 등장하는 북유럽 신화의 대표적인 악룡이다. 저주받은 황금에 눈이 멀어 스스로 괴물로 타락한 탐욕의 상징으로 꼽힌다.',
            '본래 드워프·거인 일족의 장남이었으나 공포의 투구를 쓰고 보물 위에 웅크린 채 독기와 화염을 내뿜는 거대한 용(비름)으로 변모했으며, 그 피를 맛보면 새의 언어를 알아듣는다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이름 ‘파프니르’는 고대 노르드어로 ‘포옹하는 자, 끌어안는 자(the embracer)’를 뜻하며, 보물을 몸으로 감싸 안고 놓지 않는 성격을 암시한다. 원래는 마법사 흐레이드마르의 장남이었으나, 오딘·로키·회니르가 차남 오트르를 실수로 죽인 대가로 난쟁이 안드바리의 저주받은 황금과 반지(안드바라나우트)를 배상받으면서 비극이 시작된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '황금을 독차지하고자 아버지 흐레이드마르를 살해하고 동생 레긴을 쫓아낸 파프니르는, 공포의 투구를 쓰고 보물 위에 웅크린 채 독을 뿜는 거대한 용(비름)으로 변모했다. 훗날 레긴의 사주를 받은 영웅 시구르드가 구덩이에 숨어 파프니르의 심장을 찔러 처치했고, 용의 피를 맛본 시구르드는 새들의 언어를 이해하게 되지만 결국 안드바리의 저주는 볼숭 일족 전체의 파멸로 이어진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '파프니르 전승은 리하르트 바그너의 대작 오페라 《니벨룽의 반지》에서 거인에서 용으로 변신하는 ‘파프너(Fafner)’로 각색되었고, J. R. R. 톨킨이 《호빗》의 용 스마우그와 《반지의 제왕》의 절대반지 서사를 구상하는 데 결정적인 영감을 제공했다. 현대 판타지 게임과 문학에서도 보물을 지키는 탐욕의 고룡 원형으로 끊임없이 변주된다.'
          ]
        }
      ],
      refs: [
        { label: '나무위키 — 파프니르', url: 'https://namu.wiki/w/%ED%8C%8C%ED%94%84%EB%8B%88%EB%A5%B4' },
        { label: '위키백과 — 볼숭 일족의 사가', url: 'https://ko.wikipedia.org/wiki/%EB%B3%BC%EC%88%AD_%EC%9D%BC%EC%A1%B1%EC%9D%98_%EC%82%AC%EA%B0%80' }
      ]
    }
  },
  {
    id: 'ymir',
    no: 19,
    nameKo: '이미르',
    nameEn: 'YMIR',
    nameOrig: 'Ymir / Aurgelmir',
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'remnant',
    tags: ['북유럽', '거인'],
    summary: '얼음과 불의 틈새에서 태어나 죽음 이후 그 육신 자체가 대지와 바다, 하늘이 된 북유럽 신화의 태초 거인.',
    culture: ['북유럽 신화'],
    origin: {
      firstRecorded: '《고 에다》 · 스노리 《산문 에다》(13세기)',
      culture: '원시 인도유럽(*Yemo) 창세 계보 → 북유럽 신화',
      spread: '아이슬란드·스칸디나비아 전역',
      certainty: 'probable'
    },
    relations: [
      { targetId: 'fafnir', type: 'influenced_by', confidence: 'confirmed', note: '《고 에다》·《산문 에다》 문헌군 내 북유럽 신화 체계와 거인·괴수 전승을 공유함' },
      { targetId: 'fenrir', type: 'influenced_by', confidence: 'confirmed', note: '《에다》 문헌군 속 서리 거인 혈통과 라그나로크 종말 계보를 함께 이룸' },
      { targetId: 'jormungandr', type: 'influenced_by', confidence: 'confirmed', note: '《에다》 우주론에서 세계 규모의 신체와 우주적 해체를 공유하는 원초적 계보' },
      { targetId: 'mjolnir', type: 'influenced_by', confidence: 'confirmed', note: '《산문 에다》 서리 거인들을 타도하고 북유럽 세계 질서를 지키는 동일 에다 계보를 공유함' }
    ],
    relatedIds: ['fafnir', 'fenrir', 'jormungandr', 'mjolnir'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/ymir.webp',
      epigraph: '태초의 서리 거인이 쓰러지자 살은 대지가, 피는 바다가, 두개골은 하늘이 되었다.',
      paragraphs: [
        '수중 음향기가 사 분 넘게 느린 심장 박동 같은 저주파를 잡아내지 않았다면, 수백 미터 얼음 절벽을 단순한 빙산으로 보고했을 것이다. 빙하 틈에서 새어 나온 검붉은 염수가 바다로 번지는 가운데, 서리 안개가 걷힌 빙벽 측면엔 잠든 거대한 두개골과 갈비뼈 같은 융기가 파도 위로 서서히 모습을 드러냈다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Audhumla_by_Abildgaard.jpg (Public domain)
      image: 'media/blue/ymir.webp',
      caption: '니콜라이 아빌고르 〈태초의 암소 아우둠블라의 젖을 먹는 이미르〉(c. 1777) 유화 — 덴마크 국립미술관 소장 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '이미르(Ymir)는 북유럽 신화에서 가장 먼저 탄생한 태초의 존재이자 모든 서리 거인(요툰)의 조상이다. 《고 에다》와 《산문 에다》에서는 아우르겔미르(Aurgelmir) 등의 이명으로도 불린다.',
            '얼음과 불의 틈새 긴눙가가프에서 태어난 거대한 원초 거인으로, 잠든 사이 몸에서 거인 종족이 생겨났으며 죽은 뒤에는 살·피·뼈·두개골이 각각 대지·바다·산맥·하늘이 된 창세의 근원 잔해다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '역사언어학과 비교신화학에서는 ‘이미르’의 어원을 원시 인도유럽 신화의 태초 쌍둥이 존재 ‘예모(*Yemo)’와 연결해 ‘쌍둥이’라는 뜻으로 해석한다. 《산문 에다》에 따르면 니플헤임의 얼어붙은 강 엘리바가르에서 떨어진 독기 어린 서리(에이트)가 공허한 심연 긴눙가가프에서 무스펠헤임의 열기를 만나 녹아내리며 이미르가 탄생했고, 함께 태어난 태초의 암소 아우둠블라의 젖을 먹고 자랐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '이미르가 잠든 사이 양쪽 겨드랑이에서 남녀 거인이, 두 발 사이에서 머리가 여섯 달린 거인이 태어나 요툰 족속이 번성했다. 훗날 아우둠블라가 소금 바위를 핥아 태어난 신들의 후손 오딘·빌리·베이 삼형제가 이미르를 살해하자, 쏟아진 피의 대홍수로 대부분의 거인이 휩쓸려 죽었다. 삼형제는 이미르의 살로 대지를, 피로 바다를, 뼈로 산맥을, 머리카락으로 숲을, 뇌로 구름을, 두개골로 하늘을 만들어 세계를 창조했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '거대한 육신으로 세계를 이루는 ‘시체 화생 창세 신화’의 대표적 원형으로서 현대 창작물에서도 자주 차용된다. 대표적으로 만화 《진격의 거인》에서는 모든 거인의 기원이 되는 ‘시조의 거인 유미르 프리츠’의 이름과 신화적 모티프가 이미르에서 유래했으며, 각종 북유럽 신화 기반 게임과 판타지 소설에서도 얼음과 태초의 거인 신격으로 등장한다.'
          ]
        }
      ],
      refs: [
        { label: '위키백과 — 위미르', url: 'https://ko.wikipedia.org/wiki/%EC%9C%84%EB%AF%B8%EB%A5%B4' },
        { label: '나무위키 — 위미르', url: 'https://namu.wiki/w/%EC%9C%84%EB%AF%B8%EB%A5%B4' },
        { label: '나무위키 — 유미르(진격의 거인)', url: 'https://namu.wiki/w/%EC%9C%A0%EB%AF%B8%EB%A5%B4(%EC%A7%84%EA%B2%A9%EC%9D%98%20%EA%B1%B0%EC%9D%B8)' }
      ]
    }
  },
  {
    id: 'manticore',
    no: 20,
    nameKo: '만티코어',
    nameEn: 'MANTICORE',
    nameOrig: 'Manticore / Martiya-Khwar',
    region: 'middle-east',
    regionLabel: 'MIDDLE EAST',
    caseType: 'entity',
    tags: ['중동', '키메라', '괴수'],
    summary: '사자의 몸통에 사람의 얼굴과 전갈의 독침 꼬리를 결합한 페르시아 기원의 식인 괴수.',
    culture: ['고대 페르시아', '그리스·로마 박물지'],
    origin: {
      firstRecorded: '크테시아스 《인디카》(기원전 5~4세기)',
      culture: '고대 페르시아 전승 → 그리스·로마 수용',
      spread: '페르시아·그리스·중세 서유럽 동물우화집',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'sphinx', type: 'influenced_by', confidence: 'probable', note: '사자 몸통과 인간 얼굴을 결합한 고대 근동-지중해권 키메라 도상 교류' },
      { targetId: 'basilisk', type: 'influenced_by', confidence: 'confirmed', note: '대 플리니우스 《박물지》와 중세 유럽 베스티아리 동일 문헌 계보를 공유함' },
      {
        targetId: 'griffin',
        type: 'influenced_by',
        confidence: 'probable',
        note: '고대 그리스 문헌(크테시아스·헤로도토스)과 중세 베스티아리에서 동방·인도 변방의 사자형 합성 맹수로 나란히 수록됨'
      }
    ],
    relatedIds: ['sphinx', 'basilisk', 'griffin'],
    ready: true,
    red: {
      image: 'media/red/manticore.webp',
      epigraph: '맑은 피리 소리가 멎자 사냥감은 뼈째 사라졌다.',
      paragraphs: [
        '야생 보호구역에서 찢긴 사냥복과 부러진 엽총만 남기고 사망 처리된 밀렵꾼의 야간 카메라 마지막 컷이다. 녹음된 소리는 짐승의 포효가 아니라 피리와 트럼펫을 겹친 듯 맑은 화음이었고, 적외선 플래시가 터진 마른 덤불 너머 사자 몸 위로 사람 얼굴과 전갈처럼 말린 꼬리가 이쪽을 노려보고 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Martigora_ca_1652_(21203315).jpg (Public domain)
      image: 'media/blue/manticore.webp',
      caption: '얀 욘스톤 《네발짐승 박물지》(c. 1652) 〈마르티고라(만티코어)〉 동판화 — 폴란드 국립도서관 소장본 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '만티코어(Manticore)는 고대 페르시아 전승에서 기원해 그리스·로마 박물지와 중세 유럽 동물우화집(베스티아리)을 통해 널리 퍼진 전설의 키메라 괴수다.',
            '진홍빛 털로 덮인 사자의 몸통에 인간의 얼굴과 푸른 눈, 삼중으로 배열된 날카로운 이빨을 지녔으며, 피리와 나팔이 섞인 듯한 울음소리를 내고 전갈이나 호저 같은 꼬리에서 독가시를 쏘는 식인 포식자로 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '명칭은 고대 페르시아어로 ‘사람을 잡아먹는 자’를 뜻하는 ‘마르티야흐와르(martiya-khwar)’에서 유래했다. 기원전 5~4세기 페르시아 궁정 의사였던 그리스 역사가 크테시아스의 《인디카(Indica)》에 ‘마르티코라스(Martikhoras)’라는 이름으로 처음 기록되었으며, 이후 대 플리니우스의 《박물지》를 통해 라틴어권에 정착했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '대 플리니우스의 《박물지》에 따르면 만티코어는 톱니처럼 맞물리는 날카로운 이빨이 세 줄로 늘어서 있고, 회색 눈과 피처럼 붉은 가죽을 지녔으며, 판의 피리와 트럼펫을 섞은 듯한 기묘한 울음소리를 낸다. 꼬리의 독가시를 화살처럼 발사해 먹이를 제압한 뒤 뼈까지 남김없이 삼킨다고 전해져, 중세 서유럽에서는 사악한 식인 괴물의 전형으로 여겨졌다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '현대 판타지에서는 《던전 앤 드래곤》 시리즈의 몬스터 매뉴얼을 계기로 박쥐 날개가 추가된 형태가 대중화되었으며, 각종 RPG·문학·영화에서 맹독 가시를 날리는 상위 키메라 몬스터로 꾸준히 등장한다.'
          ]
        }
      ],
      refs: [
        { label: '위키백과 — 만티코어', url: 'https://ko.wikipedia.org/wiki/%EB%A7%8C%ED%8B%B0%EC%BD%94%EC%96%B4' },
        { label: 'Encyclopædia Britannica — Manticore', url: 'https://www.britannica.com/topic/manticore' },
        { label: '위키백과 — 크테시아스', url: 'https://ko.wikipedia.org/wiki/%ED%81%AC%ED%85%8C%EC%8B%9C%EC%95%84%EC%8A%A4' }
      ]
    }
  },
  {
    id: 'thunderbird',
    no: 21,
    nameKo: '선더버드',
    nameEn: 'THUNDERBIRD',
    nameOrig: 'Thunderbird',
    region: 'americas',
    regionLabel: 'NORTH AMERICA',
    caseType: 'entity',
    tags: ['아메리카', '괴조'],
    summary: '거대한 날갯짓으로 천둥과 폭풍을 일으키며 하늘을 수호하는 북미 원주민 신화의 전설적 거대 맹금.',
    culture: ['북미 원주민 공통 전승'],
    origin: {
      firstRecorded: '북미 원주민 구전 · 19세기 민족학국 도판 기록',
      culture: '북아메리카 원주민 신화',
      spread: '태평양 북서부 연안·대평원·오대호',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'roc', type: 'similar_to', confidence: 'probable', note: '하늘을 뒤덮을 만큼 거대한 맹금류 괴조라는 핵심 외형·전승 도상이 겹쳐 서로 혼동·병치되기 쉬움' }
    ],
    relatedIds: ['roc'],
    ready: true,
    red: {
      image: 'media/red/thunderbird.webp',
      epigraph: '날갯짓 한 번에 고래가 산꼭대기로 올라왔다.',
      paragraphs: [
        "바다가 보이지 않는 내륙 정상 숲에서 젖은 해조류와 고래 뼈가 수거된 밤, 능선을 따라 마른번개가 연쇄로 내리꽂혔다. 산불 감시탑 당직자는 굉음에 밖을 내다보았다.",
        "보랏빛 번개가 먹구름을 가른 찰나, 산등성이 전체를 덮을 검은 맹금의 두 날개가 구름 아래 펼쳐져 있었다. 폭풍은 십 분 만에 멎었으나 무전기는 잡음만 내뱉었다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Haida_double_thunderbird_1880.jpg (Public domain / No restrictions)
      image: 'media/blue/thunderbird.webp',
      caption: '하이다족 쌍두 선더버드 전통 문양 도판 — 스미스소니언 민족학국 연보(1888) 수록 원주민 미술 기록 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '선더버드(Thunderbird, 천둥새)는 북아메리카 전역의 여러 원주민 부족(태평양 북서부 연안, 대평원, 오대호 일대 등) 신화에 공통적으로 등장하는 거대한 영적 조류다. 단순한 괴수를 넘어 하늘과 폭풍, 비를 관장하는 강력한 신격이자 수호령으로 숭배된다.',
            '거대한 독수리나 매를 닮은 형상에 부족에 따라 뿔이나 깃털 장식을 더한 모습으로 토템 기둥 꼭대기에 새겨지며, 날갯짓으로 천둥과 먹구름을 일으키고 눈이나 부리에서 번개를 뿜는다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘선더버드’라는 이름은 날갯짓 소리에서 천둥이 울리고 눈을 깜빡이거나 부리를 열 때 번개가 뿜어져 나온다는 원주민 전승에서 비롯되었다. 태평양 북서부 부족의 토템폴 최상단에 새겨지는 대표적 상징 가운데 하나이며, 지역에 따라 폭풍을 부르는 거대한 독수리나 매의 형상으로 묘사된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '전승 속에서 선더버드는 하늘의 질서를 지키며 땅과 물 아래에 도사린 사악한 정령·괴수들과 맞서는 존재다. 19세기 이후 미국과 캐나다 각지에서 하늘을 가리는 초대형 새를 보았다는 목격담이 이어지면서, 신화적 존재인 동시에 현대 미확인생물학(크립티드) 영역에서도 널리 거론된다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '현대 대중문화에서는 《포켓몬스터》의 전설의 포켓몬 ‘썬더’와 토템 모티프의 ‘네이티오’, 《디지몬》 시리즈의 ‘선더버드몬’, 그리고 게임 《레인보우 식스 시즈》의 원주민 출신 오퍼레이터 코드명 ‘선더버드’ 등 수많은 작품에 번개와 수호의 상징으로 변주되었다.'
          ]
        }
      ],
      refs: [
        { label: 'The Canadian Encyclopedia — Thunderbird', url: 'https://www.thecanadianencyclopedia.ca/en/article/thunderbird' },
        { label: 'Wikipedia — Thunderbird (mythology)', url: 'https://en.wikipedia.org/wiki/Thunderbird_(mythology)' }
      ]
    }
  },
  {
    id: 'kraken',
    no: 22,
    nameKo: '크라켄',
    nameEn: 'KRAKEN',
    nameOrig: 'Kraken',
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '수생', '괴수'],
    summary: '섬처럼 거대한 몸체와 수많은 촉수로 북대서양의 선박을 심해로 끌어내리는 북유럽 항해 전설의 바다 괴수.',
    culture: ['북유럽 항해 민속'],
    origin: {
      firstRecorded: '13세기 《왕의 거울》 · 폰토피단 《노르웨이 박물지》(1752)',
      culture: '노르웨이·아이슬란드 선원 전승',
      spread: '북대서양 및 근현대 서구 해양 문학',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/kraken.webp',
      epigraph: '지도에 없는 섬에 닻을 내리지 마라.',
      paragraphs: [
        '수심 이천 미터 원양 해역 한복판에서 어군탐지기가 돌연 십오 미터를 가리키자 선원들은 해도에 없는 새 섬이 솟았다고 여겼다. 기관을 세우고 닻을 내린 지 삼 분도 채 지나지 않아 선체가 알 수 없는 조류에 기울기 시작했다.',
        '갑판 난간 너머 안개를 뚫고 집채만 한 검은 촉수 여럿이 수면 위로 치솟은 순간, 방금까지 암초라 믿었던 등줄기가 천천히 심연 아래로 가라앉았다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Le_Poulpe_Colossal.jpg (Public domain)
      image: 'media/blue/kraken.webp',
      caption: '피에르 드니 드 몽포르·에티엔 클로드 부아사르 《연체동물 박물지》(1801) 제26도판 〈거대 문어(Le Poulpe Colossal)〉 동판화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '크라켄(Kraken)은 노르웨이와 아이슬란드 등 북유럽 해역의 선원들 사이에서 전해 내려온 초대형 해양 괴물이다. 흔히 그리스 신화의 괴물로 오해되기도 하지만, 본래는 북대서양 항해 민속에서 형성된 북유럽 고유의 전설이다.',
            '울퉁불퉁한 등과 촉수 덩어리가 해수면 위로 떠오르면 한 섬처럼 보일 만큼 거대해 어부들이 대어(大魚) 떼를 따라 접근하곤 했으며, 다시 심해로 가라앉을 때 일으키는 거대한 소용돌이로 선박까지 집어삼키는 공포의 대상으로 그려진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '명칭 ‘크라켄’은 노르웨이어에서 비틀리거나 기형적으로 거대한 존재를 가리키는 어근 ‘krake’에 정관사가 붙은 형태에서 유래했다. 13세기 노르웨이 문헌 《왕의 거울(Konungs skuggsjá)》에 등장하는 거대 바다 괴물 ‘하프구파(Hafgufa)’ 전승과 맞닿아 있으며, 18세기 베르겐의 주교 에리크 폰토피단이 《노르웨이 박물지》에 상세히 기록하면서 유럽 전역에 알려졌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '폰토피단의 기록과 북방 뱃사람들의 구전에 따르면 크라켄은 등껍질이 하나의 섬처럼 보일 만큼 거대해, 수면 위로 떠오르면 선원들이 섬으로 착각하고 상륙했다가 바다 속으로 가라앉는 소용돌이에 휘말렸다고 한다. 현대 해양생물학에서는 북대서양 심해에 서식하는 실존 생물인 대왕오징어(Architeuthis dux)의 목격담이 전설의 원형이 되었을 가능성이 높다고 본다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '19세기 박물학자 피에르 드니 드 몽포르의 동판화와 알프레드 테니슨의 시 〈크라켄〉, 쥘 베른의 《해저 2만 리》를 거쳐 거대한 촉수로 배를 휘감는 두족류 이미지가 확립되었다. 이후 《캐리비안의 해적》과 《타이탄》 시리즈 등 수많은 영화와 게임에서 심해를 지배하는 대표적 괴수로 자리 잡았다.'
          ]
        }
      ],
      refs: [
        { label: 'Encyclopædia Britannica — Kraken', url: 'https://www.britannica.com/topic/kraken' },
        { label: 'Wikipedia — Kraken', url: 'https://en.wikipedia.org/wiki/Kraken' }
      ]
    }
  },
  {
    "id": "banshee",
    "no": 23,
    "nameKo": "밴시",
    "nameEn": "BANSHEE",
    "nameOrig": "Banshee / Bean Sí",
    "region": "europe",
    "regionLabel": "IRELAND",
    "caseType": "entity",
    "tags": [
      "유럽",
      "정령",
      "괴담"
    ],
    "summary": "고대 아일랜드 게일 혈통의 죽음을 앞두고 밤새 비통하게 곡을 하며 예고하는 여성 요정.",
    "culture": [
      "아일랜드·스코틀랜드 게일(켈트) 민속"
    ],
    "origin": {
      "firstRecorded": "아일랜드 곡비(bean chaointe) 장례 풍습 · 18~19세기 민속 채록",
      "culture": "게일·켈트 민속",
      "spread": "아일랜드·스코틀랜드 하이랜드",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "kelpie",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "아일랜드·스코틀랜드 게일(켈트) 민속권의 수변·죽음 예고 전승을 공유함"
      },
      {
        "targetId": "dullahan",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "아일랜드 민속에서 죽음이 임박한 개인이나 가문 앞에 밤중에 나타나 죽음을 고지하는 요정(아오스 시) 계보를 공유함"
      }
    ],
    "relatedIds": [
      "kelpie",
      "dullahan"
    ],
    "ready": true,
    "hidden": true,
    "red": {
      "image": "media/red/banshee.webp",
      "epigraph": "새벽 냇가의 빨래 소리가 수의를 가리킨다.",
      "paragraphs": [
        "늪지 끝 허물어진 석조 성채 일대의 들개들이 한꺼번에 짖기를 멈춘 새벽, 채집된 음향 파형은 사람의 성대 음역을 한참 벗어나 있었다.",
        "고사목 아래로 손전등을 비추자 긴 머리로 얼굴을 가린 여인이 물에 젖은 흰 천을 두드리며 흐느끼고 있었다. 형체가 안개 속으로 물러난 이튿날, 성채 가문의 마지막 남은 이마저 침상에서 차갑게 식은 채 발견됐다."
      ]
    },
    "blue": {
      "image": "media/blue/banshee.webp",
      "caption": "토머스 크로프턴 크로커 《아일랜드 남부의 요정 전설과 구전》(1825·1834) W. H. 브룩 삽화 〈번워스의 밴시〉 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "밴시(Banshee)는 아일랜드와 스코틀랜드 게일 문화권에서 특정 가문의 죽음을 통곡으로 예고한다고 전해지는 여성 요정(아오스 시)이다.",
            "초록 드레스와 회색 망토의 노파, 혹은 수의를 두른 창백한 처녀나 붉은 머리 여인 모습으로 밤중 냇가나 고사목·성터에 나타나 비통하게 곡을 하며 임박한 부고를 알린다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "명칭은 고대 아일랜드어로 ‘요정 언덕의 여인’을 뜻하는 ‘벤 시데(ben síde)’가 현대 아일랜드어 ‘반 시(bean sí)’를 거쳐 영어화된 것이다. 아일랜드 장례 풍습에서 시신을 앞에 두고 슬픈 곡을 하던 전문 곡비 ‘반 킨터(bean chaointe)’의 전통이 요정 전승과 결합해 형성된 것으로 본다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "전승에 따라 초록 드레스에 회색 망토를 걸친 노파, 혹은 수의를 두른 창백한 처녀나 붉은 머리의 여인 등 다양한 모습으로 묘사된다. 주로 밤중에 냇가나 고사목 아래, 성터 부근에 나타나 비통하게 울부짖으며, 여러 명의 밴시가 함께 나타나면 위대한 인물이나 성자의 죽음을 뜻한다고 전해진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "19세기 낭만주의 민속 수집과 W. B. 예이츠의 저술을 통해 널리 알려진 뒤, 현대 판타지 소설과 RPG에서는 비명으로 적을 무력화하는 언데드형 몬스터로 자주 재해석되었다. 《던전 앤 드래곤》, 《워크래프트》 시리즈의 실바나스 윈드러너, 《페이트》 시리즈 등 수많은 작품에 차용되었다."
          ]
        }
      ],
      "refs": [
        {
          "label": "위키백과 — 반시 (요정)",
          "url": "https://ko.wikipedia.org/wiki/%EB%B0%98%EC%8B%9C_(%EC%9A%94%EC%A0%95)"
        },
        {
          "label": "Encyclopædia Britannica — Banshee",
          "url": "https://www.britannica.com/topic/banshee"
        }
      ]
    }
  },
  {
    id: 'jiangshi',
    no: 24,
    nameKo: '강시',
    nameEn: 'JIANGSHI',
    nameOrig: 'Jiangshi / 殭屍',
    region: 'east-asia',
    regionLabel: 'CHINA',
    caseType: 'entity',
    tags: ['중국', '언데드', '괴담'],
    summary: '사후 넋(魄)이 육신에 남아 뻣뻣이 굳은 채 움직이며 산 자의 기운을 탐한다는 중국 민간의 시귀(屍鬼).',
    culture: ['중국 민간·필기소설 전승'],
    origin: {
      firstRecorded: '청대 원매 《자불어》 · 기윤 《열미초당필기》(18세기)',
      culture: '명·청대 중국 설화 및 상서간시 운구 풍습',
      spread: '중국 전역 및 동아시아 대중문화',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/jiangshi.webp',
      epigraph: '썩지 않은 관 뚜껑 아래선 밤마다 찬 숨이 샌다.',
      paragraphs: [
        '오래된 회곽묘 이장 작업이 해 질 녘 중단됐다. 파낸 목관 안 시신은 백 년 넘게 썩지 않은 채 회백색 털이 성기게 돋아 있었고, 밤사이 뚜껑이 안쪽에서 밀려 열려 있었다.',
        '이튿날 새벽 능선 아래 축사 담장 밖에서 관절이 꺾이지 않은 채 뻣뻣이 서 있는 인영이 목격됐다. 문턱 바로 앞 흙바닥에는 질질 끌린 발자국과 마른 핏자국만 길게 이어져 있었다.'
      ]
    },
    blue: {
      image: null,
      caption: '',
      missingReason: '《자불어》 등 청대 필기소설의 문자 기록으로만 전해져 당대를 대표하는 검증된 고전 단독 삽화가 확인되지 않았으며, 청나라 관복·부적 형상은 1980년대 홍콩 영화에서 정립된 이미지라 수록하지 않았습니다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '강시(殭屍·僵屍)는 중국 민간 전승과 필기소설에서 기원한 시귀(屍鬼)이자 언데드 전설이다. 죽은 지 오래되었으나 썩지 않고 뻣뻣이 굳은 채 되살아나 산 자를 해치는 시체 괴수로, 이름의 ‘강(殭)’은 딱딱하게 굳음을 뜻한다.',
            '창백하거나 푸르스름한 피부에 관절이 굽지 않으며, 오래 묵을수록 온몸에 길고 거친 백모나 녹모가 돋고 손톱이 날카롭게 자라나 밤마다 살아 있는 사람의 생기나 피를 빨아들인다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '명나라 중엽 이후 민간 설화와 청대의 필기소설을 통해 널리 기록되었으며, 원매(袁枚)의 《자불어(子不語)》와 기윤(紀昀)의 《열미초당필기(閱微草堂筆記)》가 대표적 문헌으로 꼽힌다. 객지에서 숨진 시신을 대나무 장대에 매달아 고향까지 야간 운구하던 ‘상서간시(湘西趕屍)’ 풍습이 멀리서 시체가 뛰어오는 듯한 괴담의 원형이 되었다는 해석이 유력하다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '청대 원전 필기소설(《자불어》·《열미초당필기》)에서는 사후 혼(魂)이 떠난 뒤 남은 백(魄)이 시신을 움직이거나 매장되지 못한 시신이 썩지 않고 털이 돋아(백강·모강 등) 야간에 산 자의 혈기와 정기를 노리는 시귀로 묘사되며, 닭 울음·복숭아나무·문턱·화장 등이 대항 수단으로 등장한다. 두 팔을 뻗고 깡충뛰며 도약하는 동작, 숨을 참아 피하는 규칙, 이마에 노란 도교 부적을 붙이는 설정은 1985년 홍콩 영화 《강시선생》에서 확립된 현대적 변주다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '1985년 홍콩 영화 《강시선생(Mr. Vampire)》이 폭발적 인기를 끌면서 청나라 관복과 부적, 숨을 참는 설정이 동아시아 대중문화의 상징으로 굳어졌다. 이후 《영환도사》 시리즈를 비롯해 게임 《원신》의 ‘치치’, 《뱀파이어 세이비어》의 ‘레이레이’, 《동방프로젝트》 등 수많은 작품에서 재해석되었다.'
          ]
        }
      ],
      refs: [
        { label: '위키백과 — 강시', url: 'https://ko.wikipedia.org/wiki/%EA%B0%95%EC%8B%9C' },
        { label: 'Wikipedia — Jiangshi', url: 'https://en.wikipedia.org/wiki/Jiangshi' }
      ]
    }
  },
  {
    "id": "bloody-mary",
    "no": 25,
    "nameKo": "블러디 메리",
    "nameEn": "BLOODY MARY",
    "nameOrig": "Bloody Mary",
    "region": "americas",
    "regionLabel": "WEST",
    "caseType": "entity",
    "tags": [
      "아메리카",
      "유럽",
      "유령",
      "괴담"
    ],
    "summary": "불을 끈 방에서 촛불을 들고 어두운 거울을 향해 이름을 세 번 부르면 나타난다는 서양 거울 괴담의 원령.",
    "culture": [
      "영미권 도시전설",
      "유럽 거울 점술 민속"
    ],
    "origin": {
      "firstRecorded": "20세기 중후반 영미권 구전 · 민속학 보고",
      "culture": "유럽 거울 점술 풍습 → 현대 북미 도시전설",
      "spread": "영국·북미 및 전 세계 현대 괴담",
      "certainty": "probable"
    },
    "relations": [],
    "relatedIds": [],
    "ready": true,
    "red": {
      "image": "media/red/bloody-mary.webp",
      "epigraph": "어두운 유리 안쪽은 닦아도 먼저 웃는다.",
      "paragraphs": [
        "얼굴에 손톱 자국이 깊게 난 시신을 옮긴 뒤에도 욕실 불은 켜지지 않았다. 세면대 모서리엔 반쯤 녹은 초와 멈춘 녹음기가 놓여 있고, 거울 왼쪽엔 네 줄기 핏자국이 말라붙어 있었다.",
        "거울을 떼어 내려던 작업자는 아무도 없는 유리 안쪽에서 퀭한 눈이 먼저 웃는 것을 보고 작업을 중단했다."
      ]
    },
    "blue": {
      "image": null,
      "caption": "",
      "missingReason": "20세기 중반 이후 현대 구전·도시전설 형태로 형성되어 퍼블릭 도메인에 속하는 고전·역사 삽화나 실물 유물 도판이 존재하지 않아 수록하지 않았습니다.",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "블러디 메리(Bloody Mary)는 불을 끈 어두운 방이나 욕실의 거울 앞에서 이름을 여러 차례 불러내면 거울 속에 모습을 드러낸다는 서양의 대표적 도시전설이자 구전 유령이다. 거울을 매개로 하는 금기 놀이와 담력 시험의 형태로 영미권을 비롯해 세계 각국으로 퍼졌다.",
            "전승에 따라 피투성이가 된 창백한 여인이나 음산한 마녀의 얼굴로 유리 너머에 나타나며, 부른 이의 얼굴을 할퀴거나 눈을 파내고 거울 안쪽 어둠으로 끌어당긴다는 이야기가 전해진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "기원에 대해서는 잉글랜드 여왕 메리 1세(재위 1553~1558)가 개신교도를 대거 처형하며 얻은 별칭 ‘피의 메리(Bloody Mary)’와의 연관설, 혹은 미국 민속의 ‘메리 워스(Mary Worth)’ 전설 등이 거론된다. 민속학계에서는 20세기 초까지 성행했던 할로윈 거울 점술(catoptromancy) 풍습이 1960년대 후반 현대적 공포 의식으로 변모한 것으로 본다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "촛불을 켜거나 불을 완전히 끈 채 거울 앞에서 이름을 세 번·열세 번·마흔일곱 번 외치는 등 지역마다 다양한 변주가 존재한다. 소환에 응해 나타난 존재는 피투성이 유령이나 노파·마녀의 형상을 띠며 호출자의 얼굴을 할퀴거나 거울 안으로 끌고 간다고 전해져, 동아시아의 화장실·거울 괴담과도 맥을 같이한다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "1992년 클라이브 바커 원작 영화 《캔디맨》이 거울 앞 이름 호명 모티프를 본격적으로 영화화하며 대중적 파급력을 키웠고, 드라마 《슈퍼내추럴》, 게임 《더 울프 어몽 어스》, 《파즈모포비아》 등 수많은 공포 미디어에서 거울 소환 괴이의 원형으로 반복 차용되었다."
          ]
        }
      ],
      "refs": [
        {
          "label": "위키백과 — 블러디 메리 (전설)",
          "url": "https://ko.wikipedia.org/wiki/%EB%B8%94%EB%9F%AC%EB%94%94_%EB%A9%94%EB%A6%AC_(%EC%A0%84%EC%84%A4)"
        },
        {
          "label": "Wikipedia — Bloody Mary (folklore)",
          "url": "https://en.wikipedia.org/wiki/Bloody_Mary_(folklore)"
        }
      ]
    },
    "hidden": false,
    "aliases": []
  },
  {
    id: 'pandoras-box',
    no: 26,
    nameKo: '판도라의 상자',
    nameEn: "PANDORA'S BOX",
    nameOrig: 'Pandora\'s Box / Πανδώρας πίθος',
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'artifact',
    tags: ['그리스', '유물'],
    summary: '금기를 어기고 봉인을 여는 순간 세상의 온갖 재앙이 쏟아져 나왔다는 그리스 신화의 저주받은 용기.',
    culture: ['고대 그리스 신화'],
    origin: {
      firstRecorded: '헤시오도스 《일과 날》(기원전 700년경)',
      culture: '고대 그리스 서사시 신화',
      spread: '그리스·로마 및 르네상스 이후 서구 전역',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'zeus', type: 'derived_from', confidence: 'confirmed', note: '제우스가 인류를 시험하기 위해 내려보낸 봉인 용기라는 직접 서사에서 파생됨' },
      { targetId: 'wings-of-icarus', type: 'influenced_by', confidence: 'confirmed', note: '동일 고대 그리스 신화 문헌군 내 금기와 경계 침범의 비극 서사를 공유함' },
      { targetId: 'tamatebako', type: 'similar_to', confidence: 'probable', note: '열지 말라는 금기를 어기고 상자를 연 순간 재앙이나 세월의 저주가 한꺼번에 분출되는 대표적 금기 함 모티프' }
    ],
    relatedIds: ['zeus', 'wings-of-icarus', 'tamatebako'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/pandoras-box.webp',
      epigraph: '뚜껑을 열자 재앙이 흩어지고 희망만 남았다.',
      paragraphs: [
        '도굴 흔적을 쫓아 내려간 지하 석실의 기록 사진엔 봉인이 뜯긴 채 가루로 바스러진 토기 자리만 찍혀 있었다. 사방으로 탄화된 파편과 검은 그을음이 흩어져 용기는 사라졌으나, 측정기마저 수치를 잃던 빈 재 한가운데서만 희미한 백색 잔류물과 이유 모를 기이한 안도감이 식지 않은 채 피어오르고 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:John_William_Waterhouse_-_Pandora,_1896.jpg (Public domain)
      image: 'media/blue/pandoras-box.webp',
      caption: '존 윌리엄 워터하우스 유화 〈판도라(Pandora)〉 (1896, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '판도라의 상자(Pandora\'s Box)는 그리스 신화에서 최초의 인간 여성 판도라가 신들의 경고를 어기고 열자 세상의 온갖 재앙이 쏟아져 나왔다는 신화적 유물이다.',
            '원전 《일과 날》에서는 큰 저장용 토기 항아리(피토스)로 기록되었으나 후대 작은 함 이미지로 굳어졌으며, 질병·고통·전쟁 등 모든 화근을 봉인해 담고 바닥에 희망(엘피스)만 남긴 용기다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '기원전 700년경 헤시오도스의 서사시 《일과 날》 원전에서는 곡물이나 포도주를 담는 큰 저장용 토기 항아리 ‘피토스(πίθος, pithos)’로 기록되었다. 훗날 16세기 네덜란드 인문학자 에라스뮈스가 이를 라틴어 격언집에 옮기며 작은 함을 뜻하는 ‘픽시스(pyxis)’로 번역하면서, 후대 미술과 문학에서는 ‘상자’의 이미지로 굳어졌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '프로메테우스가 하늘의 불을 훔쳐 인간에게 전하자, 제우스는 대장장이 신 헤파이스토스에게 진흙으로 아름다운 여인 판도라를 빚게 한 뒤 봉인된 항아리와 함께 지상으로 보냈다. 경고를 억누르지 못한 판도라가 뚜껑을 여는 순간 온갖 악덕과 재앙이 사방으로 날아갔고, 급히 닫은 용기 바닥에는 끝내 밖으로 나오지 못한 ‘엘피스(Elpis, 희망 또는 예기)’만이 남았다고 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '19세기 라파엘전파 화가 존 윌리엄 워터하우스와 단테 가브리엘 로세티의 회화로 대중적 도상이 정착되었으며, 이후 게임 《갓 오브 워》 시리즈와 영화 《툼 레이더 2》, 애니메이션 《페이트》 시리즈 등에서 세상의 파멸과 구원을 동시에 품은 금단의 유물로 반복 재해석되고 있다.'
          ]
        }
      ],
      refs: [
        { label: '위키백과 — 판도라의 상자', url: 'https://ko.wikipedia.org/wiki/%ED%8C%90%EB%8F%84%EB%9D%BC%EC%9D%98_%EC%83%81%EC%9E%90' },
        { label: 'Wikipedia — Pandora\'s box', url: 'https://en.wikipedia.org/wiki/Pandora%27s_box' }
      ]
    }
  },
  {
    "id": "gashadokuro",
    "no": 27,
    "nameKo": "가샤도쿠로",
    "nameEn": "GASHADOKURO",
    "nameOrig": "Gashadokuro / 餓者髑髏",
    "region": "east-asia",
    "regionLabel": "JAPAN",
    "caseType": "entity",
    "tags": [
      "일본",
      "거인",
      "언데드",
      "괴담"
    ],
    "summary": "매장되지 못한 아사자와 전사자의 백골·원념이 한데 뭉쳐 밤들판을 배회하는 거대한 해골 요괴.",
    "culture": [
      "일본 근현대 요괴 도감",
      "에도 우키요에 도상"
    ],
    "origin": {
      "firstRecorded": "우타가와 구니요시 우키요에(1844) → 1960년대 일본 요괴 도감 정립",
      "culture": "일본 에도 회화 도상 + 전후 요괴 도감 창작 결합",
      "spread": "일본 전역 및 현대 대중문화",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "hyakki-yagyo",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "일본 백귀야행 요괴 에마키·도감 계보에서 밤중에 출몰하는 해골 귀괴 전승을 공유함"
      }
    ],
    "relatedIds": [
      "hyakki-yagyo"
    ],
    "ready": true,
    "red": {
      "image": "media/red/gashadokuro.webp",
      "epigraph": "이가 부딪치는 소리가 들릴 땐 이미 그림자가 사라진 뒤다.",
      "paragraphs": [
        "야간 산행 중 실종된 등산객은 머리가 뜯겨 나간 채 능선 바위 틈에서 발견됐다. 손에 쥔 기기에는 안개 낀 산마루 너머로 솟아오른 거대한 인골의 두개골과 갈비뼈 윤곽이 마지막 컷으로 남아 있었다.",
        "셔터가 눌리기 직전 녹음된 4초 분량의 음성에는 고막을 찌르는 이명 사이로 무언가 턱을 맞부딪치는 딱딱한 마찰음이 겹쳐 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/gashadokuro.webp",
      "caption": "우타가와 구니요시 〈소마의 고내리에서 다키야샤히메가 불러낸 해골 요괴〉(1844) 3매속 우키요에 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "가샤도쿠로(餓者髑髏)는 매장되지 못한 굶주린 자와 전사자들의 해골·원한이 하나로 뭉쳐 거대한 인골 형상을 이룬다는 일본의 요괴다. 이름의 ‘가샤’는 이가 맞부딪치는 소리(‘가치가치’) 또는 굶어 죽은 아사자(餓死者)에서 유래했다고 풀이된다.",
            "사람 키의 열댓 배에 달하는 거대한 백골로 밤길을 배회하며, 가까이 다가서기 전까지는 눈에 보이지 않고 귀 울림이나 ‘가치가치’ 하는 뼈 맞부딪치는 소리만 들리다가 인간을 붙잡아 머리부터 물어뜯는다고 묘사된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "고전 민간 전승에서 직접 유래한 존재라기보다 1960년대 후반~1970년대 일본 아동·요괴 도감(사토 아리후미, 미즈키 시게루 등)에서 확립된 현대 요괴다. 당시 삽화가들이 우타가와 구니요시의 1844년 우키요에 《소마의 고내리》에 등장한 초대형 해골 그림을 대표 도상으로 차용하면서 널리 정착했다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "밤중 들판이나 황무지를 배회하며 다가올 때 귓속에서 종이 울리는 듯한 이명과 뼈 마디·턱이 부딪치는 ‘가치가치’ 소리가 들린다고 전해진다. 먹이를 발견하면 거대한 손으로 움켜쥐어 뼈째 으깨 삼키지만, 원전 독본에서 인용되던 《일본영이기》의 눈 아픈 해골 설화와도 자주 혼동되어 구전된다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "구니요시의 거대 해골 구도를 오마주해 동양 요괴물에서 가장 자주 등장하는 보스급 거대 언데드 중 하나로 자리 잡았다. 만화 《누라리횬의 손자》, 게임 《음양사》·《인왕》·《진 여신전생》 시리즈 등 수많은 작품에서 압도적인 크기의 해골 괴수로 변주된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "위키백과 — 가샤도쿠로",
          "url": "https://ko.wikipedia.org/wiki/%EA%B0%80%EC%83%A4%EB%8F%84%EC%BF%A0%EB%A1%9C"
        },
        {
          "label": "Wikipedia — Gashadokuro",
          "url": "https://en.wikipedia.org/wiki/Gashadokuro"
        }
      ]
    }
  },
  {
    id: 'flying-dutchman',
    no: 28,
    nameKo: '플라잉 더치맨',
    nameEn: 'FLYING DUTCHMAN',
    nameOrig: 'Flying Dutchman / De Vliegende Hollander',
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'phenomenon',
    tags: ['유럽', '유령', '괴담'],
    summary: '폭풍 속 곶을 넘으려다 저주받아 끝내 기항하지 못한 채 대양을 영원히 떠도는 유령선 전설.',
    culture: ['근세 유럽 해양 민속'],
    origin: {
      firstRecorded: '존 맥도널드 항해기(1790) · 조지 배링턴 저술(1795)',
      culture: '17~18세기 희망봉 항해 선원 전설',
      spread: '유럽 해상 전승 전반',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/flying-dutchman.webp',
      epigraph: '그 뱃머리와 마주친 배는 끝내 항구를 찾지 못한다.',
      paragraphs: [
        '레이더 화면이 완전히 비어 있던 폭풍 해역 한밤중, 뱃머리 난간 바로 앞 파도를 가르고 썩은 목조 범선 한 척이 튀어나왔다. 찢어진 돛과 뒤엉킨 밧줄이 충돌할 듯 뱃머리를 스쳤다.',
        '급히 기관을 역회전시켰으나 부딪히는 충격은 없었다. 파도 너머 낡은 선미 등불이 어둠에 삼켜진 뒤, 선교 나침반은 항구 대신 먼바다 쪽으로만 바늘을 고정한 채 멈췄다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:The_Flying_Dutchman_by_Charles_Temple_Dix.jpg (Public domain)
      image: 'media/blue/flying-dutchman.webp',
      caption: '찰스 템플 딕스 유화 〈플라잉 더치맨(The Flying Dutchman)〉 (19세기, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '플라잉 더치맨(Flying Dutchman, 방황하는 네덜란드인)은 어떤 항구에도 정박하지 못한 채 망망대해를 영원히 항해해야 하는 저주에 걸린 유령선 전설이다. 서구 해양 민속에서 가장 유명한 불길한 전조로 손꼽힌다.',
            '주로 거센 폭풍우나 짙은 안개 속에서 낡은 범선의 돛을 가득 편 채 물 위를 미끄러지듯 스쳐 지나가며, 창백한 인광을 띤 선체와 닿지 않는 구조 신호의 환영은 곧 닥칠 난파와 재앙의 징조로 여겨졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '17세기 대항해시대 네덜란드 동인도회사 선박들의 원양 항해와 희망봉 해역의 험난한 기상에서 비롯된 선원 전설로 본다. 18세기 후반 존 맥도널드의 항해기(1790)와 조지 배링턴의 저술(1795)에 초기 문헌 기록이 남았으며, 판 데르 데켄 선장이 최후의 심판날까지 돌아서지 않겠다고 신성모독적 맹세를 해 저주받았다는 서사가 굳어졌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '목격담에 따르면 거친 폭풍우 속에서도 돛을 가득 편 채 물 위를 스치듯 날아가며, 선체 전체가 으스스한 인광을 발한다. 조우한 다른 배에 이미 오래전 사망한 이들에게 전할 편지를 넘기려 하며, 선상에서 이를 목격하거나 편지를 받아 들면 곧 난파·파멸을 맞는다고 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '리하르트 바그너의 오페라 《방황하는 네덜란드인》(1843)이 예술적 원형을 세웠으며, 현대 대중문화에서는 영화 《캐리비안의 해적》 시리즈의 데비 존스가 이끄는 심해 유령선, 애니메이션 《스폰지밥 네모바지》의 유령 선장 등으로 폭넓게 변주되었다.'
          ]
        }
      ],
      refs: [
        { label: '위키백과 — 방황하는 네덜란드인', url: 'https://ko.wikipedia.org/wiki/%EB%B0%A9%ED%99%A9%ED%95%98%EB%8A%94_%EB%84%A4%EB%8D%9C%EB%9E%80%EB%93%9C%EC%9D%B8' },
        { label: 'Wikipedia — Flying Dutchman', url: 'https://en.wikipedia.org/wiki/Flying_Dutchman' }
      ]
    }
  },
  {
    "id": "kelpie",
    "no": 29,
    "nameKo": "켈피",
    "nameEn": "KELPIE",
    "nameOrig": "Kelpie / Each-uisge",
    "region": "europe",
    "regionLabel": "SCOTLAND",
    "caseType": "entity",
    "tags": [
      "유럽",
      "수생",
      "변신",
      "괴수"
    ],
    "summary": "호숫가에서 매혹적인 검은 말이나 인간으로 변신해 올라탄 자의 살을 붙인 채 물밑으로 끌고 가는 물의 정령.",
    "culture": [
      "스코틀랜드·게일 민속"
    ],
    "origin": {
      "firstRecorded": "18세기 스코틀랜드 문헌·민속 채록 (게일어 수마 전승)",
      "culture": "스코틀랜드 게일(켈트)·북유럽 수마 전승 접점",
      "spread": "스코틀랜드 호수 지대 및 브리튼 제도",
      "certainty": "probable"
    },
    "relations": [
      {
        "targetId": "banshee",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "스코틀랜드·아일랜드 게일 민속권의 냇가·익사·죽음 예고 전승을 공유함"
      },
      {
        "targetId": "nuckelavee",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "스코틀랜드 본토와 오크니 제도 해안·수변 민속에서 밤바다나 강에서 올라와 인간을 위협하는 치명적인 말 형상 수생 악령 계보를 공유함"
      }
    ],
    "relatedIds": [
      "banshee",
      "nuckelavee"
    ],
    "ready": true,
    "red": {
      "image": "media/red/kelpie.webp",
      "epigraph": "젖은 등에 손을 얹는 순간 놓아 주지 않는다.",
      "paragraphs": [
        "실종된 낚시꾼을 찾던 수색대가 저수지 진흙 둑에서 끊어진 가죽 굴레와 물 위에 뜬 검은 기름 띠를 수거했다.",
        "갈대숲에 떨어져 있던 녹음기 끝에는 물장구 소리와 함께 “손이 떨어지지 않는다”는 짧은 비명이 남았고, 현장의 말발굽 자국은 물 안쪽이 아니라 둑을 향한 채 뚝 끊겨 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/kelpie.webp",
      "caption": "워릭 고블 〈코리브레칸의 켈피〉 — 《요정 시집》(1920) 삽화 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "켈피(Kelpie)는 스코틀랜드의 강과 호수(로크, Loch)에 깃든다고 전해지는 변신 수생 괴물이자 물의 정령이다.",
            "주로 젖어 번들거리는 검은 말이나 아름다운 인간의 모습으로 나타나 방심한 나그네를 태운 뒤 끈적한 가죽으로 떨어지지 못하게 묶어 물밑으로 끌고 가며, 인간으로 변할 때도 발굽이나 수초가 엉킨 머리카락 같은 흔적을 남기고 마법 굴레를 씌우면 제압할 수 있다고 전해진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "스코트어 ‘kelpie’의 어원은 게일어로 수망아지·암송아지를 뜻하는 ‘칼파(calpa)’·‘카일페크(cailpeach)’ 등에서 유래했다는 설이 유력하다. 고대 스칸디나비아·켈트 문화의 수마(水馬) 제의나 급류·익사 사고의 위험을 아이들에게 경고하려던 실용적 민속 금기가 결합해 형성된 것으로 본다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "피부가 접착제처럼 변해 한 번 등에 올라타거나 만지면 손이 떨어지지 않은 채 깊은 물로 끌려 들어가지만, 발굽이 뒤로 향해 있거나 인간으로 변했을 때도 머리카락에 물풀이 섞여 있어 정체가 탄로 난다. 생명과 힘의 원천이 ‘마구(굴레)’에 깃들어 있어, 굴레를 빼앗기면 꼼짝없이 복종하거나 24시간 내에 죽는다는 약점이 전해진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "스코틀랜드 폴커크 운하의 높이 30m 거대 말 조각상 《켈피스》가 대표적 현대 조형물로 유명하며, 판타지 소설 《신비한 동물사전》 시리즈의 수생 말 크리처와 《던전 앤 드래곤》·《위쳐》 등 여러 RPG에서 변신형 수생 마수로 재해석되었다."
          ]
        }
      ],
      "refs": [
        {
          "label": "위키백과 — 켈피",
          "url": "https://ko.wikipedia.org/wiki/%EC%BC%88%ED%94%BC"
        },
        {
          "label": "Wikipedia — Kelpie",
          "url": "https://en.wikipedia.org/wiki/Kelpie"
        }
      ]
    },
    "hidden": false,
    "aliases": []
  },
  {
    id: 'medusa',
    no: 30,
    nameKo: '메두사',
    nameEn: 'MEDUSA',
    nameOrig: 'Medusa / Μέδουσα',
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '키메라', '괴수'],
    summary: '무수한 독사의 머리카락과 상대를 돌로 굳게 만드는 시선을 지닌 그리스 신화 고르곤 세 자매 중 유일한 필멸자.',
    culture: ['고대 그리스 신화'],
    origin: {
      firstRecorded: '호메로스 · 헤시오도스 《신통기》(기원전 8~7세기)',
      culture: '고대 지중해·그리스 신화',
      spread: '그리스·로마 및 서양 미술 전반',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'zeus', type: 'influenced_by', confidence: 'confirmed', note: '헤시오도스 《신통기》 등 동일 그리스 올림포스 신화 및 아이기스 방패 계보를 공유함' },
      { targetId: 'sphinx', type: 'influenced_by', confidence: 'confirmed', note: '헤시오도스 《신통기》 동일 고대 그리스 신화의 대표적 여성형·재앙 괴수 계보' },
      { targetId: 'cerberus', type: 'influenced_by', confidence: 'confirmed', note: '헤시오도스 《신통기》 동일 고대 그리스 저승·괴수 계보를 공유함' },
      { targetId: 'hecate', type: 'influenced_by', confidence: 'confirmed', note: '고대 그리스 밤과 저승·주술·문턱 공포 도상에서 뱀·횃불·검은 개를 동반하는 기괴한 여신 및 괴수 제의 계보를 공유함' }
    ],
    relatedIds: ['zeus', 'sphinx', 'cerberus', 'hecate'],
    ready: true,
    red: {
      image: 'media/red/medusa.webp',
      epigraph: '뱀 머리 아래의 눈을 마주친 자는 그 자리에서 돌이 됐다.',
      paragraphs: [
        '폐쇄된 지하 석조 회랑에서 들짐승 사체가 통째로 석회질로 굳는 이상이 잇따르자 조사팀은 원격 내시경을 먼저 밀어 넣었다.',
        '어둠 속에서 혀를 날름거리는 낮은 마찰음 뒤로 뱀 비늘이 엉킨 두상 윤곽이 스쳤고, 화면이 하얗게 무너지는 동시에 지상의 모니터 유리 바깥부터 차가운 돌가루가 맺히기 시작했다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Caravaggio_-_Medusa_-_Google_Art_Project.jpg (Public domain)
      image: 'media/blue/medusa.webp',
      caption: '미켈란젤로 메리시 다 카라바조 유화 〈메두사(Medusa)〉 (c. 1597, 우피치 미술관 소장, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '메두사(Medusa)는 그리스 신화에 등장하는 고르곤(Gorgon) 세 자매 중 불사신인 두 언니와 달리 유일하게 필멸의 몸을 지녔으며, 직시한 자를 그 자리에서 석화시키는 시선을 가진 괴수다.',
            '고대 초기 도상에서는 멧돼지 송곳니와 청동 날개, 뻗은 혀를 지닌 흉측한 괴물로 묘사되었으나 후대에는 아름다운 여인의 얼굴에 살아 꿈틀대는 독사 머리카락을 두른 형상으로 정착했으며, 베인 뒤에도 그 머리의 석화 능력은 고스란히 남아 방패의 부적(고르고네이온)이 되었다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이름 ‘메두사(Μέδουσα)’는 고대 그리스어로 ‘여왕’ 또는 ‘수호자’를 뜻하는 분사에서 유래했다. 본래 그리스 선주민과 지중해권에서 숭배되던 대지·수호 여신이 헬레네스 신화 체계로 편입되면서 두려운 괴물로 재편되었고, 오비디우스의 《변신 이야기》에 이르러 아테나의 저주를 받아 괴물이 된 비극적 여인 서사가 굳어졌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '영웅 페르세우스는 세 마녀 그라이아이에게서 은신처를 알아낸 뒤, 하데스의 투명 투구와 헤르메스의 날개 달린 샌들을 착용하고 아테나의 거울처럼 닦은 청동 방패에 비친 상만을 보며 잠든 메두사의 목을 베었다. 잘린 목에서 솟구친 피에서 날개 달린 말 페가수스와 크리사오르가 태어났으며, 머리는 사후에도 석화의 힘을 잃지 않아 아테나의 방패 아이기스 중앙에 박혔다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '카라바조·루벤스의 명화를 거쳐 패션 브랜드 베르사체의 로고 엠블럼으로 상징화되었으며, 영화 《타이탄》 시리즈, 소설 《퍼시 잭슨》, 게임 《갓 오브 워》·《페이트》 시리즈 등 고대 신화를 다룬 거의 모든 작품에서 석화 능력의 원형으로 등장한다.'
          ]
        }
      ],
      refs: [
        { label: '위키백과 — 메두사', url: 'https://ko.wikipedia.org/wiki/%EB%A9%94%EB%91%90%EC%82%AC' },
        { label: 'Wikipedia — Medusa', url: 'https://en.wikipedia.org/wiki/Medusa' }
      ]
    }
  },
  {
    id: 'basilisk',
    no: 31,
    nameKo: '바실리스크',
    nameEn: 'BASILISK',
    nameOrig: 'Basilisk / Βασιλίσκος',
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'entity',
    tags: ['유럽', '드래곤', '키메라', '괴수'],
    summary: '시선과 숨결만으로 생명을 끊고 바위마저 부수지만 수탉 울음과 족제비·거울을 두려워하는 ‘뱀의 왕’.',
    culture: ['고대 로마 박물지', '중세 유럽 베스티아리'],
    origin: {
      firstRecorded: '대 플리니우스 《박물지》(기원후 1세기)',
      culture: '고대 로마(북아프리카 독사 전승) → 중세 유럽 수탉-뱀 키메라 융합',
      spread: '유럽 전역',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'manticore', type: 'influenced_by', confidence: 'confirmed', note: '대 플리니우스 《박물지》와 중세 동물우화집 동일 문헌 계보를 함께 거침' }
    ],
    relatedIds: ['manticore'],
    ready: true,
    red: {
      image: 'media/red/basilisk.webp',
      epigraph: '왕관 쓴 작은 뱀의 시선 앞에선 바위도 부서졌다.',
      paragraphs: [
        '동굴 어귀의 잡초와 관목이 불탄 듯 하얗게 말라 죽은 원형 지대 한가운데서 생태 사진가가 숨진 채 발견됐다. 바닥에 엎드려 손을 짚은 채 찍힌 마지막 컷의 마른 덤불 왼쪽 틈에는 팔뚝 한 뼘 남짓한 작은 검은 독사가 정수리에 창백한 뿔 돌기를 세우고 고개를 비스듬히 치켜든 채 입을 벌리고 렌즈 쪽을 노려보고 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Basilic_Harley_3244.jpg (Public domain)
      image: 'media/blue/basilisk.webp',
      caption: '영국 도서관 《할리 베스티아리(Harley MS 3244)》(13세기) 채색 사본 속 왕관 쓴 뱀형 바실리스크 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '바실리스크(Basilisk)는 고대 로마의 박물지부터 중세·르네상스 유럽의 동물우화집(베스티아리)에 이르기까지 ‘뱀들의 왕’으로 불린 전설의 파충류 괴수다. 마주치는 것만으로 상대를 죽이는 치명적인 시선과 맹독을 지녔다.',
            '고대 문헌에서는 머리에 왕관 모양의 흰 무늬가 돋은 작은 독사로 기록되었으나, 중세 이후 수탉의 머리와 날개, 뱀의 꼬리를 합친 괴조형 도상으로 굳어졌으며, 독기 어린 숨결과 시선으로 초목을 말리고 바위까지 갈라지게 만든다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이름은 고대 그리스어로 ‘작은 왕(왕자)’을 뜻하는 ‘바실리스코스(βασιλίσκος)’에서 왔다. 대 플리니우스의 《박물지》에서는 머리 위에 왕관처럼 하얀 띠가 있는 북아프리카의 작은 독사로 묘사되었으나(실존 코브라의 특징에서 유래했다는 설이 있음), 중세 유럽으로 건너오며 코카트리스 전승과 섞여 수탉과 뱀을 합친 날개 달린 괴수로 확장되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '중세 전승에 따르면 7년 된 수탉이 낳은 둥근 알을 두꺼비나 뱀이 9년간 품어 부화한다고 전해진다. 지나간 자리의 초목이 말라 죽고 숨결로 돌을 깨뜨릴 만큼 막강하지만, 유일한 천적인 족제비(운향 잎으로 해독하며 덤빔), 수탉의 울음소리, 그리고 자기 자신의 모습을 비춘 거울에 치명적으로 약하다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '소설 《해리 포터와 비밀의 방》에서 비밀의 방에 서식하는 초대형 거대 뱀으로 등장해 현대 대중에게 강렬히 각인되었으며, 《던전 앤 드래곤》, 《위쳐》 시리즈 등 수많은 판타지 게임에서는 석화 브레스나 시선을 쏘는 파충류·도마뱀형 마수로 재해석된다.'
          ]
        }
      ],
      refs: [
        { label: '위키백과 — 바실리스크', url: 'https://ko.wikipedia.org/wiki/%EB%B0%94%EC%8B%A4%EB%A6%AC%EC%8A%A4%ED%81%AC' },
        { label: 'Wikipedia — Basilisk', url: 'https://en.wikipedia.org/wiki/Basilisk' }
      ]
    }
  },
  {
    "id": "philosophers-stone",
    "no": 32,
    "nameKo": "현자의 돌",
    "nameEn": "PHILOSOPHER'S STONE",
    "nameOrig": "Philosopher's Stone / Lapis Philosophorum",
    "region": "europe",
    "regionLabel": "EUROPE",
    "caseType": "artifact",
    "tags": [
      "유럽",
      "유물"
    ],
    "summary": "비금속을 황금으로 바꾸고 불로장생의 영약을 만든다고 믿어진 서양 중세·르네상스 연금술의 궁극 물질.",
    "culture": [
      "헬레니즘·이슬람 연금술",
      "중세·르네상스 유럽 연금술"
    ],
    "origin": {
      "firstRecorded": "알렉산드리아·이슬람 연금술(알익시르) → 12세기 라틴 유럽 문헌",
      "culture": "헬레니즘-이슬람-유럽 연금술 전통",
      "spread": "서유럽 전역 및 근대 화학사",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "ouroboros",
        "type": "derived_from",
        "confidence": "confirmed",
        "note": "헬레니즘·유럽 연금술 문헌에서 물질의 순환과 대업(Magnum Opus)을 뜻하는 핵심 도상으로 결합"
      }
    ],
    "relatedIds": [
      "ouroboros"
    ],
    "ready": true,
    "hidden": true,
    "red": {
      "image": "media/red/philosophers-stone.webp",
      "epigraph": "붉은 재가 엉기자 쇳덩이가 맥동했다.",
      "paragraphs": [
        "밀폐 실험실 후드를 비추던 닷새 치 타임랩스 감시 영상에는 도가니 바닥의 짙은 붉은 가루를 핀셋으로 건드린 뒤 옆에 놓인 납 조각 모서리가 거울처럼 노랗게 변색되는 과정이 고스란히 담겼다. 유리 플라스크 안쪽에선 가루 한 톨을 삼킨 수은 방울이 검었다가 희게, 다시 붉게 굳어지며 심장처럼 부풀었다."
      ]
    },
    "blue": {
      "image": "media/blue/philosophers-stone.webp",
      "caption": "조지프 라이트 오브 더비 〈현자의 돌을 찾다 인(燐)을 발견한 연금술사〉 (1771·1795, 더비 박물관 소장, Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "현자의 돌(Philosopher's Stone, 라틴어 Lapis Philosophorum)은 비금속을 순금으로 변환하고 불로장생의 영약(엘릭시르)을 만든다고 믿어진 중세·르네상스 연금술 최고의 성물이다.",
            "연금술 문헌에서는 흑·백·황·적 네 색채 단계를 거쳐 ‘위대한 작업(Magnum Opus)’ 끝에 얻는 붉은 가루나 결정체로 묘사되며, 금속 변성과 질병 치유는 물론 정신적 완성까지 상징한다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "기원후 헬레니즘 시기 알렉산드리아의 연금술 전통과 이슬람 연금술(자비르 이븐 하이얀의 ‘불멸의 물약 알익시르’)을 거쳐 12세기 이후 중세 라틴 유럽에서 ‘철학자의 돌’이라는 개념으로 집대성되었다. 물질적 황금 제조뿐 아니라 영혼을 불순물에서 해방하는 정신적 완성을 상징하기도 했다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "연금술 문헌에서는 원초 물질(프리마 마테리아)을 아타노르 화로에 넣고 부패(니그레도, 흑) → 정화(알베도, 백) → 숙성(치트리니타스, 황) → 완성(루베도, 적)의 네 색채 단계를 거쳐 ‘위대한 작업(Magnum Opus)’ 끝에 얻는 붉은 가루나 결정체로 묘사된다. 실제 1669년 함부르크의 연금술사 헤니히 브란트가 현자의 돌을 찾으려다 인(Phosphorus)을 발견한 일화도 유명하다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "소설 《해리 포터와 마법사의 돌》에서는 니콜라 플라멜이 만든 영생과 황금의 붉은 돌로 대중화되었고, 만화·애니메이션 《강철의 연금술사》에서는 수많은 인간 생명을 대가로 연성하는 금기의 적색 촉매로 재해석되며 작품 전체를 관통하는 핵심 유물로 쓰였다."
          ]
        }
      ],
      "refs": [
        {
          "label": "위키백과 — 현자의 돌",
          "url": "https://ko.wikipedia.org/wiki/%ED%98%84%EC%9E%90%EC%9D%98_%EB%8F%8C"
        },
        {
          "label": "Wikipedia — Philosopher's stone",
          "url": "https://en.wikipedia.org/wiki/Philosopher%27s_stone"
        }
      ]
    }
  },
  {
    id: 'leviathan',
    no: 33,
    nameKo: '리바이어던',
    nameEn: 'LEVIATHAN',
    nameOrig: 'Leviathan / לִוְיָתָן',
    region: 'middle-east',
    regionLabel: 'MIDDLE EAST',
    caseType: 'entity',
    tags: ['중동', '수생', '괴수'],
    summary: '깊은 바다를 솥처럼 끓게 하는 고대 히브리 전승의 거대한 바다 뱀이자 혼돈의 수중 괴수.',
    culture: ['고대 히브리·레반트 전승'],
    origin: {
      firstRecorded: '구약성경 《욥기》·《시편》·《이사야서》',
      culture: '고대 근동·히브리 신화 (가나안 로타누 병행 전승)',
      spread: '고대 근동 및 유대·기독교 문화권',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'behemoth', type: 'influenced_by', confidence: 'confirmed', note: '구약성경 《욥기》 40~41장과 유대 묵시 문학에서 바다와 땅의 거대한 혼돈 괴수 한 쌍으로 함께 서술됨' }
    ],
    relatedIds: ['behemoth'],
    ready: true,
    red: {
      image: 'media/red/leviathan.webp',
      epigraph: '바람 없는 바다가 끓어오를 때 수면 아래 길이 열린다.',
      paragraphs: [
        "바람 한 점 없는 오후, 정찰 헬기 아래 회색 수면 한가운데가 솥처럼 부글거리며 물거품을 뿜어 올렸다. 동시에 음파 탐지기가 고음을 지르며 먹통이 됐다.",
        "끓는 물거품 아래로 쇠비늘 같은 검은 등줄기가 해안선 끝까지 길게 굽이치는 장면이 육안과 렌즈에 동시에 잡혔고, 물밑에서 섬광이 번뜩인 뒤 계기판 전원이 내려갔다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:122.The_Destruction_of_Leviathan.jpg (Public domain)
      image: 'media/blue/leviathan.webp',
      caption: '귀스타브 도레 《도레 성경 삽화》(1866) 〈리바이어던의 파멸(The Destruction of Leviathan)〉 목판화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '리바이어던(Leviathan)은 구약성경 《욥기》·《시편》·《이사야서》 등에 등장하는 거대한 바다 괴수로, 고대 근동의 혼돈의 바다 신화를 배경으로 한 히브리 전승의 상징적 존재이다. 신이 창조하고 제어하는 압도적 힘의 상징이자 인간이 길들일 수 없는 심해의 공포로 그려진다.',
            '방패처럼 단단히 맞물린 겹비늘로 몸을 감싸 칼과 작살이 통하지 않으며, 콧구멍에서는 연기를, 아가리에서는 불꽃과 불똥을 내뿜고 지나가는 물결을 끓는 가마솥처럼 소용돌이치게 만드는 거대 해룡으로 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '히브리어 ‘리브야탄(לִוְיָתָן)’은 ‘꼬이다, 감다’를 뜻하는 어근과 관련되어 ‘똬리를 튼 자’로 풀이되는 경우가 많다. 고대 우가리트 문헌에 바알에게 패하는 일곱 머리 바다뱀 ‘로타누(Lôtan)’가 등장해 가나안 신화와의 연관성이 자주 논의된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《욥기》 41장은 입에서 불꽃이 튀고 콧구멍에서 연기가 나며 깊은 물을 솥처럼 끓게 하는 괴수로 묘사한다. 《이사야서》 27장은 신이 날랜 뱀 리바이어던을 칼로 벌하리라 예언하고, 후대 유대 전승에서는 종말의 날 메시아의 잔치에 오를 존재로 이야기된다. 중세 기독교 도상에서는 지옥의 입과 결합되기도 했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '토머스 홉스의 《리바이어던》(1651)에서 절대 국가를 가리키는 은유로 쓰였고, 허먼 멜빌의 《모비 딕》과 도레의 판화를 거치며 거대한 해양 괴수의 이미지가 굳어졌다. 이후 《슈퍼내추럴》, 판타지 계열 게임과 영화에서 심해의 군주 또는 대재앙급 괴수로 널리 변주되었다.'
          ]
        }
      ],
      refs: [
        { label: '위키백과 — 리워야단', url: 'https://ko.wikipedia.org/wiki/%EB%A6%AC%EC%9B%8C%EC%95%BC%EB%8B%A8' },
        { label: 'Wikipedia — Leviathan', url: 'https://en.wikipedia.org/wiki/Leviathan' }
      ]
    }
  },
  {
    "id": "anubis",
    "no": 34,
    "nameKo": "아누비스",
    "nameEn": "ANUBIS",
    "nameOrig": "Anubis / Ἄνουβις",
    "region": "egypt",
    "regionLabel": "EGYPT",
    "caseType": "entity",
    "tags": [
      "이집트",
      "신격"
    ],
    "summary": "죽은 자의 심장을 깃털과 저울에 달아 내세로 들일지 가리는 고대 이집트의 자칼 머리 장례·방부의 신.",
    "culture": [
      "고대 이집트 신화"
    ],
    "origin": {
      "firstRecorded": "고왕국 피라미드 텍스트 · 《사자의 서》 파피루스",
      "culture": "고대 이집트 장례·내세 신앙",
      "spread": "이집트 전역 및 헬레니즘 지중해권",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "ra",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "고왕국 《피라미드 텍스트》·《사자의 서》 두아트 지하세계 신화권을 함께 이룸"
      },
      {
        "targetId": "ammit",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "《사자의 서》 심장의 무게 달기 장면에서 심판 집행(아누비스)과 소멸 집행(아미트)의 짝을 이룸"
      },
      {
        "targetId": "eye-of-horus",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "《사자의 서》와 미라 장례 봉인 의례에서 망자를 수호하는 핵심 부적·신앙 맥락을 공유함"
      },
      {
        "targetId": "canopic-jars",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "《사자의 서》 제151장 및 미라 방부 처리 의례에서 자칼 신 아누비스의 감독 아래 호루스의 네 아들이 장기를 봉인·수호하는 핵심 쌍"
      }
    ],
    "relatedIds": [
      "ra",
      "ammit",
      "eye-of-horus",
      "canopic-jars"
    ],
    "ready": true,
    "hidden": true,
    "red": {
      "image": "media/red/anubis.webp",
      "epigraph": "죽은 자의 심장은 깃털과 함께 저울에 올랐고, 가벼워야만 문턱을 넘을 수 있었다.",
      "paragraphs": [
        "발굴팀 바디캠은 막 봉인을 푼 석실 들보에 매달린 청동 저울을 비췄다. 한쪽 접시에 말라붙은 심장 덩어리가, 반대편에 흰 깃털이 놓였는데도 수평을 이룬 대궁은 누구의 손길 없이 미동조차 하지 않았다. 잠시 뒤 석실 벽면의 자칼 머리 부조 그림자가 저울 뒤로 겹치듯 길게 늘어지며 무거운 석문 봉인 소리가 회랑 너머로 울렸다."
      ]
    },
    "blue": {
      "image": "media/blue/anubis.webp",
      "caption": "《아니의 사자의 서》 파피루스 중 〈심장의 무게 달기〉 장면, 대영박물관 소장 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "아누비스(Anubis)는 고대 이집트 신화에서 장례와 방부, 사자(死者)의 내세 인도를 관장하는 신이다. 미라 제작자의 수호신이자 사후 심판의 집행자로 숭배되었다.",
            "검은 자칼 그 자체나 자칼 머리를 한 건장한 인간의 형상으로 묘사되며, 저승 재판에서 진리의 여신 마아트의 깃털과 망자의 심장을 저울에 달아 내세 입장을 판가름하는 역할을 맡는다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "이집트어 이름은 ‘인푸(Inpu)’이며, 아누비스는 그리스어 ‘아노우비스(Ἄνουβις)’에서 온 표기이다. 초기에는 무덤을 지키는 신으로 숭배되었으나 중왕국 이후 오시리스 신앙이 확산되면서 오시리스의 장례를 돌본 신으로 편입되었다. 자칼이 묘지 주변을 배회하던 습성이 도상에 영향을 주었다고 흔히 해석된다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "《사자의 서》 125장에 따르면 죽은 자의 심장은 아누비스가 진리의 여신 마아트의 깃털과 함께 저울에 올린다. 심장이 깃털보다 가벼우면 오시리스 앞으로 나아가 내세를 얻고, 무거우면 곁에서 기다리던 괴수 암무트에게 삼켜져 영원히 소멸한다고 전해진다. 토트 신은 그 결과를 기록한다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "근대 이집트학 열풍과 투탕카멘 무덤 발굴 이후 자칼 머리 신의 도상은 영화 《미이라》 시리즈, 만화·애니메이션 《유희왕》, 게임 《어쌔신 크리드 오리진스》와 《문 나이트》 등에서 저승의 심판자로 거듭 차용되었다."
          ]
        }
      ],
      "refs": [
        {
          "label": "위키백과 — 아누비스",
          "url": "https://ko.wikipedia.org/wiki/%EC%95%84%EB%88%84%EB%B9%84%EC%8A%A4"
        },
        {
          "label": "Wikipedia — Anubis",
          "url": "https://en.wikipedia.org/wiki/Anubis"
        }
      ]
    }
  },
  {
    "id": "ouroboros",
    "no": 35,
    "nameKo": "우로보로스",
    "nameEn": "OUROBOROS",
    "nameOrig": "Ouroboros / οὐροβόρος",
    "region": "greco-roman",
    "regionLabel": "EGYPT · GREECE",
    "caseType": "phenomenon",
    "tags": [
      "그리스",
      "드래곤",
      "변신"
    ],
    "summary": "자신의 꼬리를 삼키며 끝없는 순환과 재생을 상징하는 고대 그리스·이집트 연금술의 뱀.",
    "culture": [
      "고대 이집트",
      "헬레니즘 그리스 연금술"
    ],
    "origin": {
      "firstRecorded": "투탕카멘 황금 사당(기원전 14세기) · 헬레니즘 《크리소포이아》",
      "culture": "고대 이집트 내세 도상 → 헬레니즘·그리스 연금술 정착",
      "spread": "이집트·지중해·유럽 연금술 전반",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "ra",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "투탕카멘 황금 사당 등 고대 이집트 태양신·내세 뱀 도상에서 선행 원형이 확인됨"
      },
      {
        "targetId": "philosophers-stone",
        "type": "origin",
        "confidence": "confirmed",
        "note": "헬레니즘 연금술 도상에서 출발해 서양 연금술의 현자의 돌·대업 핵심 상징으로 계승됨"
      },
      {
        "targetId": "jormungandr",
        "type": "similar_to",
        "confidence": "probable",
        "note": "자신의 꼬리를 물고 고리를 이루어 세계 외곽 전체를 감싸 안는 원형 뱀 도상이 직접 겹침"
      }
    ],
    "relatedIds": [
      "ra",
      "philosophers-stone",
      "jormungandr"
    ],
    "ready": true,
    "red": {
      "image": "media/red/ouroboros.webp",
      "epigraph": "눈이 닿기도 전에 풀잎부터 재처럼 마른다.",
      "paragraphs": [
        "동굴 어귀 반경 몇 미터의 잡초만 하얗게 말라 죽은 자리에서 사진가가 숨진 채 발견됐다. 외상은 없었으나 몸을 낮추고 찍은 마지막 컷의 덤불 틈에 정수리가 도드라진 손바닥만 한 검은 뱀 윤곽이 남아 있었다.",
        "감식팀은 시선 방향과 렌즈 각도가 정확히 일치한다는 점 외에는 특이사항을 적지 않았다."
      ]
    },
    "blue": {
      "image": "media/blue/ouroboros.webp",
      "caption": "후기 비잔틴 그리스 연금술 필사본 속 우로보로스 삽화 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "우로보로스(Ouroboros)는 자신의 꼬리를 입에 문 채 원을 이루는 뱀 또는 용의 도상으로, 영원회귀와 순환, 죽음과 재생의 상징이다. 고대 이집트에서 비롯되어 그리스 연금술과 영지주의를 거쳐 유럽 전반의 상징 체계로 전해졌다.",
            "이음새 없이 닫힌 고리 형태로 스스로를 삼키며 유지되는 모습은 시작과 끝의 일치를 시각화한 도상이며, 후대 연금술 필사본에서는 빛과 어둠이 얽힌 이색 용이나 기하학적 순환 문양으로 변주되어 물질의 영원한 순환을 뜻하게 되었다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "그리스어 ‘우로보로스’는 ‘꼬리(ourá)’와 ‘삼키는(-boros)’의 합성으로 ‘꼬리를 먹는 자’를 뜻한다. 가장 이른 사례는 투탕카멘의 황금 사당에 새겨진 《죽은 자의 서》 계열 《지하세계의 수수께끼 서》 도상으로 알려져 있으며, 헬레니즘기 이집트의 연금술 문헌 《클레오파트라의 크리소포이아》에서 ‘하나는 전부(헨 토 판)’라는 문구와 함께 정착되었다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "연금술에서는 물질이 소멸과 재생을 되풀이하며 하나의 원질로 돌아간다는 뜻으로 쓰였고, 영지주의에서는 우주의 순환과 닫힌 세계를 가리켰다. 북유럽 신화의 요르문간드가 몸으로 세계를 둘러 꼬리를 문다는 전승과 자주 비교되나 기원은 서로 별개로 본다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "심리학자 카를 융은 우로보로스를 자기 완결적 원형 이미지로 해석했고, 만화·애니메이션 《강철의 연금술사》에서는 호문쿨루스의 문양으로, 소설과 영화 곳곳에서는 끝없는 반복의 상징으로 널리 변주되었다."
          ]
        }
      ],
      "refs": [
        {
          "label": "위키백과 — 우로보로스",
          "url": "https://ko.wikipedia.org/wiki/%EC%9A%B0%EB%A1%9C%EB%B3%B4%EB%A1%9C%EC%8A%A4"
        },
        {
          "label": "Wikipedia — Ouroboros",
          "url": "https://en.wikipedia.org/wiki/Ouroboros"
        }
      ]
    },
    "hidden": false,
    "aliases": []
  },
  {
    id: 'baba-yaga',
    no: 36,
    nameKo: '바바 야가',
    nameEn: 'BABA YAGA',
    nameOrig: 'Baba Yaga / Баба-яга',
    region: 'europe',
    regionLabel: 'EASTERN EUROPE',
    caseType: 'entity',
    tags: ['유럽', '괴수', '괴담'],
    summary: '닭다리 위에 선 오두막에 살며 절구를 타고 숲을 날아다니는 슬라브 민담의 마녀.',
    culture: ['동슬라브 민담'],
    origin: {
      firstRecorded: '18~19세기 러시아·동슬라브 구전 민담 채록',
      culture: '동슬라브 민속',
      spread: '러시아·우크라이나·벨라루스 등 동유럽',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'leshy', type: 'influenced_by', confidence: 'confirmed', note: '동일 동슬라브 삼림 민속권에서 숲의 경계와 입문 시련을 체현하는 존재' }
    ],
    relatedIds: ['leshy'],
    ready: true,
    red: {
      image: 'media/red/baba-yaga.webp',
      epigraph: '불 켜진 오두막을 보거든 말뚝 수부터 세어 보라.',
      paragraphs: [
        '해 진 뒤 눈숲에서 길을 잃은 등산객은 침엽수 너머 굴뚝 연기와 노란 창불을 보고 빈터로 다가갔다. 손전등을 들어 올렸을 때, 통나무 오두막은 비늘 돋은 굵은 새 다리 두 개 위에 솟아 있었다.',
        '울타리 말뚝마다 하얀 해골이 꽂혀 있었고, 열린 입구 옆 말뚝 하나만 비어 있었다. 발을 빼려 돌아서는 등 뒤로 오두막이 삐걱이며 닫힌 문짝을 이쪽으로 천천히 돌렸다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Bilibin._Baba_Yaga.jpg (Public domain)
      image: 'media/blue/baba-yaga.webp',
      caption: '이반 빌리빈 《아름다운 바실리사》(1899) 삽화 〈바바 야가의 오두막과 해골 울타리〉 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '바바 야가(Baba Yaga)는 동슬라브 민담에 등장하는 노파 모습의 마녀로, 길손을 잡아먹기도 하고 지혜로운 주인공에게는 조언과 마법 도구를 내려 주기도 하는 양면적 존재다.',
            '뼈만 앙상하게 드러난 다리와 쇠나 돌 같은 이빨을 지녔고, 커다란 절구통을 타고 절굿공이로 노를 저으며 빗자루로 흔적을 지우며 날아다니며, 해골 울타리로 둘러싸인 닭다리 위의 오두막에 기거한다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘바바’는 슬라브어로 노파를, ‘야가’의 어원은 학자마다 달라 뱀·공포·병 등을 뜻하는 어근과 연결하는 설이 있으나 확정되지 않았다. 이 인물이 이교 시대의 죽음과 입문 의례, 숲의 여신 신앙에서 비롯되었다는 해석이 널리 논의된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '민담에서 오두막은 해골 울타리와 뼈로 만든 문 걸쇠로 둘러싸여 있고, 주문을 외워야 비로소 길손 쪽으로 돌아서 문을 연다고 한다. 《아름다운 바실리사》에서는 바바 야가가 주인공에게 어려운 과제를 내리고, 해낸 이에게는 불붙은 해골 등불을 건넨다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '무소륵스키의 《전람회의 그림》 중 〈바바 야가의 오두막〉과 이반 빌리빈의 삽화로 도상이 굳어졌고, 이후 영화 《헬보이》, 《존 윅》 시리즈 속 암시와 게임 《위쳐》, 《하데스》 등 다양한 작품에서 숲의 마녀로 변주되었다.'
          ]
        }
      ],
      refs: [
        { label: '위키백과 — 바바 야가', url: 'https://ko.wikipedia.org/wiki/%EB%B0%94%EB%B0%94_%EC%95%BC%EA%B0%80' },
        { label: 'Wikipedia — Baba Yaga', url: 'https://en.wikipedia.org/wiki/Baba_Yaga' }
      ]
    }
  },
  {
    id: 'naga',
    no: 37,
    nameKo: '나가',
    nameEn: 'NAGA',
    nameOrig: 'Naga / नाग',
    region: 'south-asia',
    regionLabel: 'INDIA',
    caseType: 'entity',
    tags: ['인도', '수생', '괴수'],
    summary: '물속 보석 궁전에 살며 비와 강물을 다스리는 인도 신화의 다두(多頭) 코브라 종족.',
    culture: ['인도 힌두·불교·자이나교 전승'],
    origin: {
      firstRecorded: '베다 후기 · 《마하바라타》 · 푸라나 문헌',
      culture: '인도 아대륙 뱀 숭배 신앙',
      spread: '인도·네팔·동남아시아 불교/힌두 문화권',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'garuda', type: 'influenced_by', confidence: 'confirmed', note: '《마하바라타》 등 힌두·베다 신화에서 비나타의 속박과 암리타를 두고 대립하는 숙적 쌍' },
      { targetId: 'vetala', type: 'influenced_by', confidence: 'probable', note: '《카타사리트사가》 등 고대·중세 인도 산스크리트 설화·힌두 민속 문헌권을 공유함' },
      { targetId: 'rahu', type: 'influenced_by', confidence: 'confirmed', note: '《마하바라타》 유해(乳海) 교반과 암리타 서사 계보를 공유함' }
    ],
    relatedIds: ['garuda', 'vetala', 'rahu'],
    ready: true,
    red: {
      image: 'media/red/naga.webp',
      epigraph: '지하 물맥의 보물을 건드리면 마른하늘에서 비가 터진다.',
      paragraphs: [
        '가뭄으로 바닥이 드러난 계단식 석조 우물에서 도굴꾼들이 낡은 청동 함을 건드린 밤, 마른 하늘에 돌연 폭우가 쏟아졌다. 빗물은 이십 분 만에 우물을 끝까지 채웠다.',
        '두고 간 작업등 영상엔 물밑 기둥을 감은 거대한 뱀 위로 부채처럼 펼쳐진 코브라 목덜미 여럿이 고개를 드는 순간이 남았다. 이튿날 마을 노인들은 말없이 우물 턱에 우유 그릇만 놓아두었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Maninaga_and_Svastika._Kushan_period,_2nd_century_CE,_Rajgir.jpg (CC0)
      image: 'media/blue/naga.webp',
      caption: '인도 라지기르 출토 2세기 쿠샨 왕조 〈마니나가(Maninaga)〉 사암 부조 — 머리 뒤로 일곱 갈래 코브라 두건을 펼친 인도 원전 나가 도상, 인도 국립박물관 소장 (CC0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '나가(Nāga)는 인도 신화와 불교·자이나교 전승에 등장하는 뱀 또는 코브라 형상의 반신적 존재다. 강과 호수, 지하 세계에 살며 비와 풍요를 관장하고 보물을 지키는 수호자로 숭배되었다.',
            '여러 개의 머리와 부채처럼 넓게 펼친 목덜미를 지닌 거대한 코브라나, 상반신은 인간이고 하반신은 뱀인 반인반사 도상으로 묘사되며, 정수리에 보주를 품고 물길과 날씨를 좌우하는 힘을 지닌다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '산스크리트어 ‘나가(nāga)’는 본래 뱀, 특히 코브라를 뜻하는 말이다. 인도 전역의 뱀 숭배 신앙에서 비롯되어 《마하바라타》와 푸라나 문헌에서 파타라 세계에 사는 종족으로 체계화되었고, 불교와 함께 동남아시아로 전해져 용 신앙과도 맞물렸다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '나가의 왕 셰샤(아난타)는 천 개의 머리로 세계를 떠받치며 비슈누의 침상이 되고, 바수키는 신과 아수라가 바다를 휘저을 때 밧줄이 된다. 붓다가 깨달음을 얻은 뒤 비바람 속에서 나가왕 무찰린다가 몸으로 감싸 지켰다는 이야기도 전해진다. 해마다 나가 판차미 축일에 뱀에게 우유를 바친다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '앙코르와트와 동남아 사원의 일곱 머리 나가 난간 조각을 통해 도상이 널리 알려졌으며, 《던전 앤 드래곤》과 《스타크래프트》 등 게임, 《해리 포터》의 나기니를 비롯한 대중문화에서 뱀 인간 또는 수호 괴수로 변주되었다.'
          ]
        }
      ],
      refs: [
        { label: '위키백과 — 나가', url: 'https://ko.wikipedia.org/wiki/%EB%82%98%EA%B0%80' },
        { label: 'Wikipedia — Nāga', url: 'https://en.wikipedia.org/wiki/N%C4%81ga' }
      ]
    }
  },
  {
    id: 'sphinx',
    no: 38,
    nameKo: '스핑크스',
    nameEn: 'SPHINX',
    nameOrig: 'Sphinx / Σφίγξ',
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '키메라', '괴수'],
    summary: '사자의 몸과 날개, 여인의 얼굴로 길목에서 수수께끼를 내고 틀린 자를 삼키는 그리스 신화의 괴물.',
    culture: ['고대 근동·이집트 수호상', '고대 그리스 신화'],
    origin: {
      firstRecorded: '헤시오도스 《신통기》 (그리스) / 고대 이집트·근동 사자 수호상 선행',
      culture: '고대 이집트·근동 도상 → 고대 그리스 괴물 서사 재편',
      spread: '이집트·그리스·지중해 및 근대 유럽 미술',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'medusa', type: 'influenced_by', confidence: 'confirmed', note: '헤시오도스 《신통기》 동일 고대 그리스 신화의 대표적 재앙 괴수 계보를 공유함' },
      { targetId: 'siren', type: 'influenced_by', confidence: 'probable', note: '여인의 머리와 짐승·새의 신체가 결합돼 인간을 시험·파멸시키는 그리스 도상 전통을 공유함' },
      { targetId: 'manticore', type: 'influenced_by', confidence: 'probable', note: '사자 몸통과 인간 얼굴을 결합한 고대 근동-지중해권 키메라 도상 교류' },
      { targetId: 'cerberus', type: 'influenced_by', confidence: 'confirmed', note: '헤시오도스 《신통기》 동일 에키드나·튀폰 혈통 계열 괴수 계보를 공유함' }
    ],
    relatedIds: ['medusa', 'siren', 'manticore', 'cerberus'],
    ready: true,
    red: {
      image: 'media/red/sphinx.webp',
      epigraph: '절벽 위 질문에 답하지 못한 자들은 어디로 갔는가?',
      paragraphs: [
        '협곡 자갈밭에 풀린 자일과 배낭만 남긴 채 사라진 조난자의 음성 기록에는 거친 숨소리 사이로 어미를 물고 끊어지는 낯선 질문이 남아 있었다.',
        '플래시 불빛 너머 맞은편 바위 봉우리 위에 웅크린 날개 짐승은 두 눈만 번득이고 있었으며, 연속으로 찍힌 두 장의 사진 사이에서 바닥에 흩어진 뼈와 배낭 위치가 한 뼘씩 옮겨져 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Jean-Auguste-Dominique_Ingres_-_Oedipus_and_the_Sphinx_-_Walters_379.jpg (Public domain)
      image: 'media/blue/sphinx.webp',
      caption: '장 오귀스트 도미니크 앵그르 〈오이디푸스와 스핑크스〉(1864, 월터스 미술관 소장) (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '스핑크스(Sphinx)는 그리스 신화에서 테베로 가는 길목을 지키며 지나가는 이에게 수수께끼를 내고 풀지 못하면 잡아먹었다고 전하는 괴물이다. 왕권의 수호자로 날개 없이 세워진 이집트의 스핑크스와는 형상과 성격이 다른 별개 전승으로 구분된다.',
            '사자의 몸통과 매의 날개, 여인의 얼굴과 가슴을 결합한 암컷 괴수로 묘사되며, 높은 바위 위에서 행인을 내려다보며 앞발로 붙잡거나 목을 졸라 사냥하는 매복형 포식자로 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '그리스어 ‘스핑크스(Σφίγξ)’는 흔히 ‘목을 조르다’를 뜻하는 동사 ‘스핑게인’과 연결되나 확정된 어원은 아니다. 이집트와 근동의 사자 몸 합성 수호상이 그리스에 전해져 날개 달린 여성형 괴물로 재해석되었다는 설명이 널리 받아들여진다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '헤시오도스는 스핑크스를 에키드나와 튀폰의 자손으로 전한다. 헤라의 명으로 테베를 괴롭힌 스핑크스는 ‘아침에는 네 발, 낮에는 두 발, 저녁에는 세 발로 걷는 것은?’이라는 수수께끼를 냈고, 오이디푸스가 ‘인간’이라고 답하자 절벽에서 몸을 던졌다고 한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '앵그르와 귀스타브 모로의 회화 이래 오이디푸스 장면은 서양 미술의 상징적 주제가 되었고, 소포클레스의 《오이디푸스 왕》과 프로이트의 해석으로 문학·심리학에도 영향을 미쳤다. 《해리 포터》, 《퍼시 잭슨》 등 현대 판타지 작품에서 수수께끼를 내는 수문장으로 변주된다.'
          ]
        }
      ],
      refs: [
        { label: '위키백과 — 스핑크스', url: 'https://ko.wikipedia.org/wiki/%EC%8A%A4%ED%95%91%ED%81%AC%EC%8A%A4' },
        { label: 'Wikipedia — Sphinx', url: 'https://en.wikipedia.org/wiki/Sphinx' }
      ]
    }
  },
  {
    "id": "kappa",
    "no": 39,
    "nameKo": "갓파",
    "nameEn": "KAPPA",
    "nameOrig": "Kappa / 河童",
    "region": "east-asia",
    "regionLabel": "JAPAN",
    "caseType": "entity",
    "tags": [
      "일본",
      "수생",
      "괴수",
      "괴담"
    ],
    "summary": "머리 위 접시의 물이 힘의 근원이며 강가에서 사람과 말을 물속으로 끌어들이는 일본 민담의 물귀신.",
    "culture": [
      "일본 민속"
    ],
    "origin": {
      "firstRecorded": "에도 시대 문헌·도감 (도리야마 세키엔 1781 등)",
      "culture": "일본 수변·물의 신 신앙 및 익사 경계 민속",
      "spread": "일본 열도 전역",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "hyakki-yagyo",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "에도 시대 도리야마 세키엔 《화도백귀야행》 등 일본 요괴 도감 문헌 계보를 공유함"
      }
    ],
    "relatedIds": [
      "hyakki-yagyo"
    ],
    "ready": true,
    "red": {
      "image": "media/red/kappa.webp",
      "epigraph": "정수리의 물만 마르지 않으면 발목을 놓지 않았다.",
      "paragraphs": [
        "지난 장마 기간 돌계단 아래서 익사자 세 명이 나온 뒤로는 산책로 철제 난간 위의 오이를 아무도 치우지 않는다. 관리사무소 현장 사진 속 계단 위 젖은 개체는 야생 수달로 분류되어 민원이 종결됐으며, 정수리가 움푹 팬 두개골 형태에 대해서는 별도 소견이 달리지 않았다."
      ]
    },
    "blue": {
      "image": "media/blue/kappa.webp",
      "caption": "도리야마 세키엔 《금석화도속백귀》(1781) 삽화 〈가와타로(河太郎)〉 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "갓파(河童)는 일본 전역의 강·늪·연못에 산다고 전해지는 수생 요괴로, 사람과 가축을 물속으로 끌어들이는 위험한 존재이자 약방문과 농사를 돕는 영물로도 전해진다.",
            "어린아이 크기 몸에 녹색이나 푸른 비늘 피부, 거북 등딱지, 짧은 부리 모양의 입과 물갈퀴를 지녔으며, 정수리에 늘 물이 담긴 접시가 있어 그 물이 쏟아지면 초자연적 괴력을 한순간에 잃고 씨름과 오이를 즐긴다고 묘사된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "‘갓파’는 ‘강(川·河)의 아이(童)’라는 뜻의 ‘가와와라와’가 변한 말로 알려져 있으며 가와타로, 히효스베 등 지역별 이름이 많다. 익사 사고에 대한 경계와 물의 신 신앙, 인형을 물에 흘려 보내던 풍습 등에서 비롯되었다는 해석이 논의된다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "갓파는 머리 접시의 물이 마르거나 쏟아지면 힘을 잃는다고 하며, 그래서 정중히 인사하면 같이 고개를 숙이다 물을 흘린다는 이야기가 전해진다. 오이를 던져 주면 얌전해지고, 엉덩이의 구슬(시리코다마)을 뽑아 간다는 이야기도 있다. 규슈와 도호쿠 등에는 갓파의 미라나 손이라고 전하는 물건을 모신 사찰이 남아 있다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "아쿠타가와 류노스케의 소설 《갓파》와 만화·애니메이션 《게게게의 키타로》, 《나츠메 우인장》 등에서 친숙한 요괴로 자리 잡았다. 오이 속을 김으로 만 김밥을 ‘갓파마키’라 부르는 등 일상 문화에도 스며 있다."
          ]
        }
      ],
      "refs": [
        {
          "label": "위키백과 — 갓파",
          "url": "https://ko.wikipedia.org/wiki/%EA%B0%93%ED%8C%8C"
        },
        {
          "label": "Wikipedia — Kappa (folklore)",
          "url": "https://en.wikipedia.org/wiki/Kappa_(folklore)"
        }
      ]
    }
  },
  {
    id: 'haetae',
    no: 40,
    nameKo: '해치·해태',
    nameEn: 'XIEZHI · HAETAE',
    nameOrig: 'Haetae / 獬豸',
    aliases: ['해태', '해치', 'Xiezhi', 'Haetae', '시에즈'],
    region: 'east-asia',
    regionLabel: 'EAST ASIA',
    caseType: 'entity',
    tags: ['중국', '한국', '괴수'],
    summary: '이마의 외뿔로 시비와 선악을 가려 부정한 자를 들이받고, 한반도로 전래되어 궁궐 수호와 화재 예방의 신수로 뿌리내린 동아시아의 상상 속 법수(法獸).',
    culture: ['중국(춘추·한대 《이물지》·《논형》 사법 신수 전통)', '한국(조선 사헌부 관복 흉배 및 궁궐 화기 방지 수호 신앙)'],
    origin: {
      firstRecorded: '한대 《논형》 〈시응〉·《신이기》·《이물지》(중국 해치) → 조선 시대 사헌부 흉배·광화문 석상 정착(한국 해태)',
      culture: '고대 중국 사법·감찰 신수 전승 유래 → 조선 궁궐 수호·방화 신앙으로 토착화',
      spread: '중국(어사대·도찰원) · 한국(조선 사헌부·경복궁) · 일본(가이치) 등 동아시아 전역',
      certainty: 'confirmed'
    },
    traditions: [
      {
        culture: '중국',
        names: ['해치', '獬豸', '시에즈(Xièzhì)', '신양(神羊)'],
        image: 'media/blue/xiezhi.webp',
        caption: '일본 에도 시대 《금몽도회》 계통 1875년 프랑스판에 수록된 해치(獬豸) 목판 도판 (Public Domain)',
        appearance: '산양·기린 또는 사자를 닮은 굵은 몸체에 이마 한가운데 날카로운 외뿔 하나가 솟아 있는 짐승.',
        characteristics: '인간의 선악과 시비·곡직을 본능적으로 꿰뚫어 보고 거짓을 말하거나 불의한 자를 뿔로 들이받아 물고 삼키는 사법(司法)의 신수.',
        folklore: '한대 왕충의 《논형》과 《신이기》에 요순 시대 대법관 고요(皐陶)가 옥사를 가릴 때 풀어 판결을 돕게 했다고 전해지며, 한대 어사의 ‘해치관(獬豸冠)’부터 명·청 도찰원 감찰 관리의 흉배까지 법과 감찰의 최고 상징으로 쓰였다.',
        refs: [
          { label: '維基文庫 — 山海經', url: 'https://zh.wikisource.org/wiki/%E5%B1%B1%E6%B5%B7%E7%B6%93' },
          { label: 'Wikipedia — Xiezhi', url: 'https://en.wikipedia.org/wiki/Xiezhi' }
        ]
      },
      {
        culture: '한국',
        names: ['해태', '해치', '獬豸'],
        image: 'media/blue/haetae.webp',
        caption: '조선 경복궁 광화문 앞 해태 석상 (사진: 쉰지식인, Wikimedia Commons, CC BY-SA 3.0)',
        appearance: '사자형 몸체에 온몸을 감싼 비늘 문양과 목의 방울 장식이 두드러지며, 조선 후기 석상에서는 외뿔이 퇴화하거나 둥근 갈기로 변용된 형태가 많다.',
        characteristics: '사헌부 대관의 공정함을 상징하는 동시에, 불의 기운을 눌러 화재와 재앙을 막고 궁궐·도성을 수호하는 영물.',
        folklore: '조선 시대 관원의 비리를 감찰하던 사헌부 대관의 관복 흉배에 수놓였으며, 경복궁 중건 당시 맞은편 관악산의 화기(火氣)를 누르기 위해 광화문 앞에 거대한 해태 석상 한 쌍을 세워 화재 예방과 수호의 상징으로 굳어졌다.',
        refs: [
          { label: '위키백과 — 해태', url: 'https://ko.wikipedia.org/wiki/%ED%95%B4%ED%83%9C' },
          { label: 'Wikipedia — Haetae', url: 'https://en.wikipedia.org/wiki/Haetae' }
        ]
      }
    ],
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/haetae.webp',
      epigraph: '거짓된 불길 앞에서 돌짐승이 좌대를 내려온다.',
      paragraphs: [
        '건조주의보가 내린 강풍의 밤, 광장 뒤편 상가 불길이 소방차 도착 전에 돌연 멎었다. 그을음은 바람과 반대로 광장 한복판 받침돌을 향해 뻗어 있었다.',
        '주차 차량 블랙박스엔 비어 있던 받침돌 위로 돌짐승이 돌아와 앉는 순간이 찍혀 있었다. 아침에 살핀 석상은 제자리에 있었고, 입가에만 그을음이 남아 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Haetae_In_Gyeongbokgung_Palace.JPG (CC BY-SA 3.0, 쉰지식인)
      // Regional source (China): https://commons.wikimedia.org/wiki/File:Kaichi_encyclop%C3%A9die_japonaise_(1875),_illustration_from_kinm%C5%8D_zui.jpg (Public domain)
      image: 'media/blue/haetae.webp',
      caption: '경복궁 광화문 앞 해태 석상 (사진: 쉰지식인, Wikimedia Commons, CC BY-SA 3.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '해치·해태(獬豸)는 고대 중국 문헌에서 출발해 한국과 일본까지 전승된 동아시아의 상상 속 수호 신수(神獸)다. 한반도에 수용된 뒤에는 사헌부 감찰의 표상이자 화재와 재앙을 막는 궁궐 수호신으로 독자적인 신앙 층위를 더했다.',
            '사자나 산양을 닮은 몸에 비늘과 이마의 외뿔을 지니고(조선 후기에는 갈기가 말린 사자형 석상으로 발전), 인간의 시비와 선악을 가려 부정한 자를 들이받으며 물의 기운을 머금어 불길을 제압하는 법수(法獸)로 그려진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '원래 한자 표기는 ‘해치(獬豸·獬廌)’ 또는 ‘신양(神羊)’이며 중국어로는 ‘시에즈(Xièzhì)’로 읽는다. 한대 왕충의 《논형(論衡)》과 《이물지》, 《신이기》에서는 요순 시대의 대법관 고요(皐陶)가 재판할 때 거짓된 자를 뿔로 가려내도록 도운 영물로 등장하며, 이 전승이 사법(法)의 고자 ‘灋’의 기원으로 풀이되기도 한다. 한국에서는 구개음화와 음운 변화를 거쳐 ‘해태’라는 표기가 널리 정착했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '중국에서는 한대 어사(御史)들이 착용한 ‘해치관’부터 명·청 도찰원 문관의 흉배까지 부정을 감찰하는 사법 권위의 상징으로 이어졌다. 이 제도와 도상이 고려·조선으로 전래되면서 사헌부 대관의 흉배 무늬로 채택되었고, 조선 후기 경복궁 중건 시에는 관악산의 강한 화기를 다스리고 궁궐을 수호한다는 풍수·방화 신앙과 결합해 광화문 앞 석상으로 확고히 자리매김했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '중화권과 동아시아 법조계에서는 오늘날에도 법원·검찰청 정문 석상과 법조 배지 문양으로 쓰이며, 한국에서는 서울특별시 공식 상징 캐릭터 ‘해치’와 각종 기업·구단 마스코트로 친숙하다. 현대 웹툰·판타지·게임에서는 거짓을 간파하고 화마를 잠재우는 정의의 신수로 꾸준히 재해석된다.'
          ]
        }
      ],
      refs: [
        { label: '維基文庫 — 山海經', url: 'https://zh.wikisource.org/wiki/%E5%B1%B1%E6%B5%B7%E7%B6%93' },
        { label: '위키백과 — 해태', url: 'https://ko.wikipedia.org/wiki/%ED%95%B4%ED%83%9C' },
        { label: 'Wikipedia — Xiezhi', url: 'https://en.wikipedia.org/wiki/Xiezhi' },
        { label: 'Wikipedia — Haetae', url: 'https://en.wikipedia.org/wiki/Haetae' },
        { label: 'Wikimedia Commons — 해치(獬豸) 목판 도판(1875)', url: 'https://commons.wikimedia.org/wiki/File:Kaichi_encyclop%C3%A9die_japonaise_(1875),_illustration_from_kinm%C5%8D_zui.jpg' }
      ]
    }
  },
  {
    "id": "ra",
    "no": 41,
    "nameKo": "라",
    "nameEn": "RA",
    "nameOrig": "Ra / Rꜥ",
    "region": "egypt",
    "regionLabel": "EGYPT",
    "caseType": "entity",
    "tags": [
      "이집트",
      "신격"
    ],
    "summary": "낮에는 하늘 배로 천공을, 밤에는 지하세계를 건너며 매일 태양을 되살리는 고대 이집트의 태양신.",
    "culture": [
      "고대 이집트 신화"
    ],
    "origin": {
      "firstRecorded": "고왕국 제5왕조 《피라미드 텍스트》 · 헬리오폴리스 신학",
      "culture": "고대 이집트 헬리오폴리스 태양 신앙",
      "spread": "이집트 전역 및 누비아·헬레니즘 지중해권",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "apep",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "《암두앗》·〈아펩 타도의 서〉에서 매일 밤 두아트를 항해하며 격돌하는 태양과 혼돈의 대립 쌍"
      },
      {
        "targetId": "anubis",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "고왕국 《피라미드 텍스트》·《사자의 서》 두아트 내세 신화권의 핵심 주신격"
      },
      {
        "targetId": "ouroboros",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "투탕카멘 황금 사당의 태양신을 두른 뱀 도상 등 이집트 내세 뱀 도상이 후대 우로보로스 형성에 선행함"
      },
      {
        "targetId": "eye-of-horus",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "고대 이집트 태양신 라의 눈과 호루스의 우제트 눈 신화가 밀접히 연결됨"
      }
    ],
    "relatedIds": [
      "apep",
      "anubis",
      "ouroboros",
      "eye-of-horus"
    ],
    "ready": true,
    "hidden": true,
    "red": {
      "image": "media/red/ra.webp",
      "epigraph": "지평선 아래 뱀이 태양의 뱃길을 끊었다.",
      "paragraphs": [
        "사막 기상 감시탑의 정오 프레임에서 빛나던 태양이 항로를 잃은 듯 아래로 처지며, 검붉은 뱀처럼 굽이치는 대기 띠가 태양 원반을 지평선 쪽으로 끌어당겼다. 같은 시각 관측 마스트의 그림자는 두 방향으로 찢어져 흔들렸고, 태양이 어둠을 뚫고 다시 솟아오르기 전까지 사막 기온은 한밤의 수치 아래로 얼어붙었다."
      ]
    },
    "blue": {
      "image": "media/blue/ra.webp",
      "caption": "E. A. 월리스 버지 《이집트인의 신들》(1904) 수록 〈라-호라크티〉 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "라(Ra)는 고대 이집트 신화의 태양신으로, 헬리오폴리스 신학에서 세계와 신들을 낳은 창조의 근원으로 숭배되었다.",
            "매의 머리 위에 붉은 태양 원반과 성스러운 코브라(우라에우스)를 얹은 모습으로 그려지며, 낮에는 만제트 배로 하늘을 건너고 밤에는 메센케트 배로 지하세계를 건너며 매일 태양을 되살린다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "이집트어 이름 ‘레(Rꜥ)’는 태양 자체를 뜻하는 말로 알려져 있다. 고왕국 제5왕조 왕들이 ‘라의 아들’ 칭호를 쓰며 국가 신앙의 중심으로 올라섰고, 이후 중왕국과 신왕국을 거치며 아몬과 결합해 제국의 최고신이 되었다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "라는 낮에는 만제트 배, 밤에는 메센케트 배를 타고 하늘과 지하세계를 건넌다고 전해진다. 밤의 항해에서 혼돈의 뱀 아포피스가 배를 덮치지만 신들이 이를 물리치고, 라는 새벽에 다시 떠오른다. 이 이야기는 《암두앗》과 《사자의 서》 등 장례 문헌에 상세히 실려 있다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "영화 《스타게이트》(1994)에서 라는 외계 지배자로 재해석되었고, 만화·카드게임 《유희왕》의 신 카드 〈라의 익신룡〉 등으로 대중에 알려졌다. 태양 원반과 매 머리 도상은 이집트를 상징하는 이미지로 널리 쓰인다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Mercer — The Pyramid Texts (Sacred Texts Archive)",
          "url": "https://sacred-texts.com/egy/pyt/index.htm"
        },
        {
          "label": "E. A. Wallis Budge — The Gods of the Egyptians (1904, Internet Archive)",
          "url": "https://archive.org/details/cu31924092320518"
        },
        {
          "label": "위키백과 — 라",
          "url": "https://ko.wikipedia.org/wiki/%EB%9D%BC_(%EC%9D%B4%EC%A7%91%ED%8A%B8_%EC%8B%A0%ED%99%94)"
        },
        {
          "label": "Wikipedia — Ra",
          "url": "https://en.wikipedia.org/wiki/Ra"
        }
      ]
    }
  },
  {
    id: 'roc',
    no: 42,
    nameKo: '로크',
    nameEn: 'ROC',
    nameOrig: 'Roc / رخ',
    region: 'middle-east',
    regionLabel: 'MIDDLE EAST',
    caseType: 'entity',
    tags: ['중동', '괴조', '괴수'],
    summary: '코끼리를 발톱에 쥐고 날며 새끼의 먹이로 삼는 아랍 항해 설화 속 초대형 맹금.',
    culture: ['아랍 민속', '페르시아 민속'],
    origin: {
      firstRecorded: '《천일야화》 신드바드 항해담과 마르코 폴로 여행기(13세기)의 거대 맹금 기록',
      culture: '아랍·페르시아 인도양 항해 설화 (페르시아 설화 속 거대 새의 영향 가능성)',
      spread: '아라비아해·인도양·지중해 세계와 마다가스카르 전승',
      certainty: 'uncertain'
    },
    relations: [
      { targetId: 'thunderbird', type: 'similar_to', confidence: 'probable', note: '하늘을 뒤덮을 만큼 거대한 맹금류 괴조라는 핵심 외형·전승 도상이 겹쳐 서로 혼동·병치되기 쉬움' }
    ],
    relatedIds: ['thunderbird'],
    ready: true,
    red: {
      image: 'media/red/roc.webp',
      epigraph: '날개가 구름을 찢기 전에 어둠부터 쏟아졌다.',
      paragraphs: [
        "모래폭풍 벽이 밀려오기도 전에 하늘이 황혼처럼 어두워지며 사막 도로가 그림자에 잠겼다. 길가의 낙타 떼가 비명을 지르며 사방으로 흩어졌다.",
        "모래먼지 벽 너머로 산등성이만 한 날개 윤곽이 스친 찰나, 내리꽂힌 발톱이 낙타 한 마리를 마른 가지처럼 낚아채 올라갔다. 폭풍 뒤 노견에는 사람 키만 한 검은 칼깃 하나만 깊게 박혀 있었다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Edward_Julius_Detmold49.jpg (Public domain)
      image: 'media/blue/roc.webp',
      caption: '에드워드 줄리어스 데트몰드 《아라비안 나이트》 삽화 〈코끼리와 코뿔소를 새끼에게 먹이는 로크〉 (신드바드의 두 번째 항해, Hodder & Stoughton, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '로크(Roc, 아랍어 Rukh)는 중동의 민간 설화와 아랍 지리지·항해담에 등장하는 거대한 맹금으로, 《천일야화》의 신드바드 이야기로 널리 알려졌다.',
            '날개를 펴면 해를 가려 하늘이 어두워질 만큼 거대하며, 거친 맹금의 부리와 발톱으로 코끼리까지 낚아채 날아올라 산처럼 거대한 둥지에 돔 지붕만한 흰 알을 품는다고 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘루크(rukh)’라는 이름의 기원은 확실하지 않아 페르시아어에서 왔다는 설과 거대한 새를 가리키는 다른 설화 어휘와 연결하는 설이 함께 거론된다. 13세기 말 마르코 폴로는 마다가스카르 부근의 ‘루크’ 전승을 기록했고, 이를 마다가스카르에 실존했던 날지 못하는 거대 조류 코끼리새(Aepyornis)와 연관 짓는 해석이 있으나 확정된 것은 아니다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '신드바드는 두 번째 항해에서 무인도에서 하얀 돔 같은 거대한 알을 발견하고, 곧 하늘을 가리며 내려앉은 로크를 만난다. 그는 터번으로 자신을 새의 발에 묶어 골짜기를 빠져나온다. 다섯 번째 항해에서는 선원들이 알을 깨뜨려 어미 새들의 보복으로 배가 바위에 맞아 부서진다. 중세 아랍 여행기에도 거대한 새의 기록이 반복된다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '신드바드를 다룬 영화·애니메이션과 에드워드 줄리어스 데트몰드 등 삽화가의 도판을 통해 도상이 널리 퍼졌고, 《던전 앤 드래곤》과 《파이널 판타지》 시리즈 등 판타지 게임에서는 거대한 비행 괴수나 탈것으로 반복 등장한다.'
          ]
        }
      ],
      refs: [
        { label: '위키백과 — 로크 (신화)', url: 'https://ko.wikipedia.org/wiki/%EB%A1%9C%ED%81%AC_(%EC%8B%A0%ED%99%94)' },
        { label: 'Wikipedia — Roc (mythology)', url: 'https://en.wikipedia.org/wiki/Roc_(mythology)' }
      ]
    }
  },
  {
    "id": "taotie",
    "no": 43,
    "nameKo": "도철",
    "nameEn": "TAOTIE",
    "nameOrig": "Taotie / 饕餮",
    "region": "east-asia",
    "regionLabel": "CHINA",
    "caseType": "entity",
    "tags": [
      "중국",
      "괴수"
    ],
    "summary": "양의 몸과 호랑이 이빨, 겨드랑이의 눈을 지닌 채 만물을 집어삼키다 제 몸까지 해쳤다는 고대 중국의 탐식 흉수.",
    "culture": [
      "중국 고대 《산해경》·청동기 신화 계보"
    ],
    "origin": {
      "firstRecorded": "선진 문헌 《좌전》·《여씨춘추》·《산해경》 북산경(포효) 및 상·주 청동기 도철문",
      "culture": "고대 중국 상·주대 제사 도상 및 사흉(四凶) 설화",
      "spread": "중국 전역 및 동아시아 한자 문화권",
      "certainty": "probable"
    },
    "relations": [
      {
        "targetId": "xingtian",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "《산해경》·선진 문헌 계보 속에서 머리·몸통이 전복된 기괴 신체 도상(무신/무두)을 공유함"
      },
      {
        "targetId": "hundun",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "《춘추좌씨전》과 고대 중국 전승에서 도철·혼돈·궁기·도올이 세상을 어지럽히는 ‘사흉(四凶)’ 계보로 묶여 전해짐"
      },
      {
        "targetId": "xiwangmu",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "동일한 《산해경》 고대 반인반수 신격·괴수 문헌 계보를 공유함"
      }
    ],
    "relatedIds": [
      "xingtian",
      "hundun",
      "xiwangmu"
    ],
    "ready": true,
    "red": {
      "image": "media/red/taotie.webp",
      "epigraph": "만물을 삼키고도 모자라 제 아랫몸마저 먹었다.",
      "paragraphs": [
        "폐쇄된 광산 갱도 안쪽에서 끊어질 듯 우는 아기 소리가 들린다는 신고에, 조사팀은 사람 대신 탐사 로버를 먼저 들여보냈다.",
        "약한 작업등 불빛 끝 바위 모서리 뒤로 거대한 짐승의 윗턱과 겨드랑이 위치에서 번득이는 두 눈이 찰나 스쳤다. 통신이 끊기기 직전 화면 바닥에는 제 살점이 뜯긴 듯 부서진 바위와 짐승 뼈가 사방으로 흩어져 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/taotie.webp",
      "caption": "서주(西周) 시대 청동 정(鼎)에 새겨진 도철문(饕餮紋), 뤄양 박물관 소장 (CC0 1.0)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "도철(饕餮)은 고대 중국 전설에서 혼돈·궁기·도올과 함께 ‘사흉(四凶)’으로 꼽히는 탐욕의 흉수다. 상(商)·주(周) 시대 청동 제기에 새겨진 도철문과 결부되며 끝없는 식탐과 그로 인한 자멸을 상징한다.",
            "문헌에서는 양의 몸에 사람의 얼굴을 하고 겨드랑이 밑에 두 눈이 달렸으며 호랑이 이빨과 아기 울음소리를 지녔다고 기록되고, 청동기 도상에서는 아래턱 없이 거대한 눈과 뿔·발톱만 좌우 대칭으로 강조된 짐승 얼굴 문양으로 나타난다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "《좌전》에서는 재물과 음식을 탐하는 불초한 악신으로 적혔고, 《여씨춘추》는 “주나라 솥에 새긴 도철은 머리는 있으나 몸이 없고, 사람을 삼키려다 삼키기도 전에 제 몸까지 해쳤다”고 풀이했다. 《산해경》 북산경의 포효(狍鴞) 역시 양의 몸에 사람 얼굴, 겨드랑이 아래 눈, 호랑이 이빨과 아기 울음소리를 지닌 식인 짐승으로 기록돼 도철의 원형으로 본다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "명대의 《승암집》 등에서는 도철을 용의 아홉 아들(용생구자) 가운데 음식과 술을 좋아하는 존재로 편입시켜 솥 뚜껑에 새기는 장식의 유래로 설명했다. 송대 이후 학자들은 청동기에 새긴 무서운 얼굴이 사악한 기운을 물리치는 벽사이자, 탐욕을 경계하라는 경고의 표식이었다고 해석했다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "현대 대중문화에서는 무엇이든 집어삼키는 폭식과 탐욕의 화신으로 자주 변주된다. 영화 《그레이트 월》(2016)에서는 60년마다 떼를 지어 침공하는 괴수 군단으로 등장했으며, 《여신전생》·《동방강욕이문》·《원신》 등 게임과 애니메이션에서도 대죄나 흉수의 대표 격으로 활용된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "中國哲學書電子化計劃 — 《산해경》 북산경(포효)",
          "url": "https://ctext.org/shan-hai-jing/bei-shan-jing/zh"
        },
        {
          "label": "Encyclopaedia Britannica — Taotie",
          "url": "https://www.britannica.com/art/taotie"
        },
        {
          "label": "Wikipedia — Taotie",
          "url": "https://en.wikipedia.org/wiki/Taotie"
        }
      ]
    }
  },
  {
    id: 'garuda',
    no: 44,
    nameKo: '가루다',
    nameEn: 'GARUDA',
    nameOrig: 'Garuda / गरुड',
    region: 'south-asia',
    regionLabel: 'INDIA',
    caseType: 'entity',
    tags: ['인도', '괴조'],
    summary: '눈부신 금빛 날개로 하늘을 가르며 불멸의 감로수를 빼앗고 뱀 종족의 천적으로 군림하는 인도 신화의 거대 신조.',
    culture: ['인도 힌두·베다 신화', '불교·동남아 전승'],
    origin: {
      firstRecorded: '《리그베다》(가루트만) 및 서사시 《마하바라타》 아디파르바',
      culture: '고대 인도 베다·힌두 신화',
      spread: '인도 아대륙과 티베트·동남아시아 전역',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'naga', type: 'influenced_by', confidence: 'confirmed', note: '《마하바라타》에서 어머니 비나타의 속박과 암리타를 둘러싸고 대립하는 숙적 관계' },
      { targetId: 'rahu', type: 'influenced_by', confidence: 'confirmed', note: '《마하바라타》 아디파르바 동일 불멸 감로수(암리타) 쟁탈 서사에 함께 등장함' }
    ],
    relatedIds: ['naga', 'rahu'],
    ready: true,
    red: {
      image: 'media/red/garuda.webp',
      epigraph: '독사의 사슬을 끊은 날개 아래 비늘만 흩어졌다.',
      paragraphs: [
        '폭풍우가 지나간 열대 늪지 수풀에서 수색대가 찾아낸 것은 추락한 측량 기체 대신 반쯤 찢긴 성인 팔뚝 굵기의 비단구렁이 허물뿐이었다.',
        '기체가 끊기기 직전 전송한 저고도 영상에는 우림 계곡과 비구름 사이를 가르며 스치는 거대한 황갈색 날개 끝자락과 갈고리 발톱 일부가 찰나 잡혀 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Garuda_returning_with_the_vase_of_Amrita.jpg (Public domain)
      image: 'media/blue/garuda.webp',
      caption: '남인도 세밀화 〈불멸의 감로수 항아리를 들고 돌아오는 가루다〉(약 1825), 빅토리아 앨버트 박물관 소장 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '가루다(Garuḍa)는 힌두교와 불교 신화에서 새들의 왕이자 비슈누 신의 탈것(바하나)으로 추앙받는 거대한 반인반조(半人半鳥)다. 뱀 종족인 나가(Nāga)를 사냥하는 영원한 숙적으로 전승된다.',
            '눈부신 금빛 깃털과 날카로운 매의 부리·발톱, 거대한 날개에 근육질의 인간 몸통과 팔을 갖춘 모습으로 묘사되며, 날갯짓으로 폭풍을 일으킬 만큼 강대한 힘과 독사에 맞서는 영험한 능력을 지녔다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '산스크리트어 ‘가루다’는 “삼키는 자”라는 뜻과 연결되며, 초기 베다 문헌인 《리그베다》에서 날개 달린 태양의 신격 가루트만(Garutman)으로 원형이 등장한다. 이후 《마하바라타》에서는 현자 카샤파와 비나타 사이에서 알로 태어나 천지를 뒤흔드는 눈부신 빛을 발하며 탄생한 이야기가 정립되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '계모 카드루와 그 자식들인 나가에게 종속된 어머니 비나타를 풀어주기 위해 가루다는 천상의 신들과 맞서 불멸의 영약 암리타를 탈취해 왔다. 돌아오는 길에 만난 비슈누의 공명정대함에 감복해 그의 탈것이 되었고, 이후 나가와 뱀들을 가차 없이 잡아먹는 조류의 수호신이자 불교의 팔부신중(금시조)으로도 자리 잡았다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '인도네시아와 태국의 국장(國章)이자 항공사의 상징으로 쓰일 만큼 남아시아·동남아시아의 대표 문화 아이콘이다. 게임 《파이널 판타지》 시리즈에서는 거센 바람을 다루는 소환수로, 특촬·괴수물과 《여신전생》·《메이플스토리》 등 현대 서브컬처에서도 고속 비행과 폭풍을 다루는 신수로 널리 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Victoria and Albert Museum — Garuda returning with the vase of Amrita', url: 'https://collections.vam.ac.uk/item/O68216/painting-garuda-returning-with-the-vase/' },
        { label: 'Encyclopaedia Britannica — Garuda', url: 'https://www.britannica.com/topic/Garuda' },
        { label: 'Wikipedia — Garuda', url: 'https://en.wikipedia.org/wiki/Garuda' }
      ]
    }
  },
  {
    id: 'golem',
    no: 45,
    nameKo: '골렘',
    nameEn: 'GOLEM',
    nameOrig: 'Golem / גולם',
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'entity',
    tags: ['유럽', '거인'],
    summary: '강가의 진흙으로 빚고 이마에 신성한 문자를 새겨 숨을 불어넣으면 주인의 명을 따르다 통제를 벗어나 폭주하는 유대 민속의 인공 피조물.',
    culture: ['유대 카발라 민속', '중부유럽 프라하 유대인 전승'],
    origin: {
      firstRecorded: '《탈무드》(산헤드린) 및 중세 카발라 《예치라의 서》 주석 → 16~19세기 프라하 랍비 뢰브 전승',
      culture: '고대 유대 문헌 어원 · 중세~근세 유럽 아슈케나즈 카발라 민속',
      spread: '중부·동부 유럽 유대인 공동체 및 서구 문학·영화 전반',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/golem.webp',
      epigraph: '이마의 첫 획을 지우기 전까진 진흙도 멈추지 않는다.',
      paragraphs: [
        '안식일이 오기 전에 이마의 첫 획을 지웠어야 했다. 문틀을 가득 메우고 서 있는 저 진흙 덩어리는 이제 내 목소리에 멈추지 않는다.',
        '혹시 내일 아침 공방 바닥에 젖은 흙무더기만 남아 있다면, 내가 끝내 손이 떨리기 전에 그 글자를 지웠다고 생각해 달라.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Golem_%E2%80%93_Mikol%C3%A1%C5%A1_Ale%C5%A1_(Star%C3%A9_pov%C4%9Bsti_%C4%8Desk%C3%A9).jpg (Public domain)
      image: 'media/blue/golem.webp',
      caption: '미콜라슈 알레슈 〈골렘과 랍비 뢰브〉 — 《체코 고전 전설》(1899) 삽화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '골렘(Golem)은 유대교 민속과 카발라 신비주의 전승에 등장하는 진흙 인형 형태의 인공 존재다. 성직자나 현자가 진흙을 빚어 생명을 불어넣어 공동체를 지키는 수호자이자 통제 불능의 괴물로 변모하는 존재로 전해진다.',
            '투박한 인간 형상의 흙덩어리 이마나 입속에 신의 비밀 이름·성스러운 문자를 새겨 움직이며, 말없이 묵묵히 육체적 명령을 수행하다가 글자를 지우면 다시 흙더미로 돌아가는 특징을 지닌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '히브리어 ‘골렘(גולם)’은 《시편》 139편 16절과 《탈무드》에서 아직 형태를 다 갖추지 못한 ‘미완성의 덩어리’나 배아를 가리키는 말이었다. 중세 아슈케나즈 유대교 공동체에서는 신비 문헌 《예치라의 서》에 담긴 히브리 문자 조합의 힘으로 흙에 생명을 불어넣을 수 있다는 설화로 발전했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '가장 널리 알려진 16세기 프라하의 랍비 유다 뢰브 벤 베찰렐(마하랄) 전승에서, 골렘은 이마에 히브리어로 ‘진실’을 뜻하는 ‘에메트(אמת)’를 새기면 움직이고, 맨 앞 글자 알레프(א)를 지워 ‘죽음’을 뜻하는 ‘메트(מת)’로 바꾸면 다시 흙더미로 무너진다. 안식일에 쉬게 하지 않거나 명령이 어긋나면 거칠게 폭주해 시내를 부수는 금기가 뒤따랐다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '구스타프 마이링크의 소설 《골렘》(1915)과 파울 베게너의 무성 영화 《골렘》(1920)은 이후 《프랑켄슈타인》 등 서구 호러 영화 속 인조 괴물의 전형을 세웠다. 현대 판타지 소설과 《던전 앤 드래곤》·《마인크래프트》·《포켓몬스터》 등 게임에서는 돌·철·점토 등 무기물로 움직이는 파수꾼 몬스터의 대명사가 되었다.'
          ]
        }
      ],
      refs: [
        { label: 'Jewish Encyclopedia — Golem', url: 'https://jewishencyclopedia.com/articles/6777-golem' },
        { label: 'Encyclopaedia Britannica — Golem', url: 'https://www.britannica.com/topic/golem-Jewish-folklore' },
        { label: 'Wikipedia — Golem', url: 'https://en.wikipedia.org/wiki/Golem' }
      ]
    }
  },
  {
    id: 'ahuizotl',
    no: 46,
    nameKo: '아후이조틀',
    nameEn: 'AHUIZOTL',
    nameOrig: 'Ahuizotl / Āhuitzotl',
    region: 'americas',
    regionLabel: 'MESOAMERICA',
    caseType: 'entity',
    tags: ['아메리카', '수생', '괴수'],
    summary: '아기 울음소리로 행인을 물가로 유인한 뒤 꼬리 끝의 사람 손으로 붙잡아 물속으로 끌고 간다는 아즈텍 신화의 수생 괴수.',
    culture: ['아즈텍·메소아메리카 나와(Nahua) 신화'],
    origin: {
      firstRecorded: '베르나르디노 데 사아군 《플로렌스 코덱스》(1577년 완간) 제11권 및 16세기 테포스틀란 부조',
      culture: '고대 중앙 멕시코 아즈텍 수계·비의 신(틀랄록) 신앙',
      spread: '멕시코 계곡 텍스코코 호수 일대 및 메소아메리카 전승',
      certainty: 'probable'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/ahuizotl.webp',
      epigraph: '물가에서 아기 울음소리가 들리거든 발목부터 살펴라.',
      paragraphs: [
        "야간 수로 순찰 중 실종된 대원이 하류에서 인양됐다. 두 눈과 치아, 열 개의 손톱이 감쪽같이 비어 있었다.",
        "갈대밭의 방수 기록엔 탁한 수면 위로 젖은 털 꼬리 끝이 사람의 다섯 손가락처럼 뻗어 말뚝을 움켜쥐었다가 잠기는 장면이 남았다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:AhuitzotlGlyphHarvard.jpg (Public domain)
      image: 'media/blue/ahuizotl.webp',
      caption: '테포스틀란 신전 석조 부조(약 1500년) 복제본의 아후이조틀 도상 — 말린 꼬리 끝의 사람 손과 물결 문양이 새겨져 있다, 하버드 피바디 박물관 소장 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '아후이조틀(Āhuitzotl)은 아즈텍 신화에서 텍스코코 호수와 수로에 서식하며 물가로 다가온 사람을 익사시킨다고 전해진 수생 괴수다.',
            '작은 개나 수달을 닮은 젖고 뾰족한 검은 털에 원숭이 같은 손발을 지녔으며, 무엇보다 길게 뻗은 꼬리 끝에 다섯 손가락을 갖춘 사람의 손이 달려 있어 물속에서 사람을 낚아채고 아기 울음소리로 먹이를 꾀어낸다고 기록됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '나와틀어 ‘아후이초틀(āhuitzotl)’은 ‘물(ātl)’과 ‘가시(huitztli)’가 결합해 ‘물의 가시 돋친 존재’라는 뜻을 지니며, 물에서 나와 몸을 털면 젖은 털이 가시처럼 뾰족하게 뭉친다고 묘사된 데서 비롯했다. 16세기 프란치스코회 수도사 베르나르디노 데 사아군이 나와족 원로들의 구술을 묶은 《플로렌스 코덱스》 제11권과 테포스틀란 석조 부조 등에 상세히 전하며, 아즈텍 제8대 황제 아우이초틀의 이름이자 상징 문장으로도 쓰였다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '전승에 따르면 아후이조틀은 비와 물의 신 틀랄록과 물의 여신 찰치우틀리쿠에의 사자로 여겨졌다. 아기 울음소리를 흉내 내거나 물고기와 개구리를 수면 위로 몰아 어부를 유인한 뒤 꼬리 끝의 손으로 발목을 낚아채 물속으로 끌고 갔다고 한다. 시신은 눈·치아·손톱만 사라진 채 떠올랐고 신들의 선택을 받아 틀랄로칸 낙원으로 갔다고 믿었기에 사제만 수습할 수 있었다는 금기가 따랐다. 현대 생물학에서는 열대 수달이나 물주머니쥐(야폭)의 특징이 구술 과정에서 과장·신화화됐다고 보기도 한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '메소아메리카를 대표하는 수생 괴수 도상으로서 판타지 소설과 테이블탑 RPG, 게임 등에서 독특한 신체 구조를 지닌 습지·강가 몬스터로 자주 차용된다. 《던전 앤 드래곤》과 《패스파인더》 RPG의 괴물 도감에 수록됐으며, 《마이 리틀 포니: 우정은 마법》과 《신비아파트》 등 애니메이션·창작물에서도 아즈텍 계통의 괴수나 캐릭터 모티프로 재해석됐다.'
          ]
        }
      ],
      refs: [
        { label: 'Digital Florentine Codex (Getty) — Book 11 Folio 72v', url: 'https://florentinecodex.getty.edu/en/book/11/folio/72v' },
        { label: 'Wikimedia Commons — Tepoztlán Ahuizotl Relief Cast', url: 'https://commons.wikimedia.org/wiki/File:AhuitzotlGlyphHarvard.jpg' },
        { label: 'Wikipedia — Ahuizotl (mythology)', url: 'https://en.wikipedia.org/wiki/Ahuizotl_(mythology)' }
      ]
    }
  },
  {
    id: 'fenrir',
    no: 47,
    nameKo: '펜리르',
    nameEn: 'FENRIR',
    nameOrig: 'Fenrir / Fenrisúlfr',
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '괴수'],
    summary: '신들의 기만으로 쇠사슬과 마법 끈에 묶였으나 라그나로크의 날 풀려나 최고신 오딘을 삼킨다는 북유럽 신화의 거대 늑대.',
    culture: ['북유럽·노르드 에다(Edda) 신화 계보'],
    origin: {
      firstRecorded: '《고 에다》(무녀의 예언 등 9~13세기 전승) 및 스노리 스투를루손 《산문 에다》 〈길피의 속임수〉(약 1220년)',
      culture: '중세 아이슬란드·스칸디나비아 게르만·노르드 종말 신화',
      spread: '북유럽 전역 및 현대 게르만·영미권 문헌 전승',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'ymir', type: 'influenced_by', confidence: 'confirmed', note: '《고 에다》·《산문 에다》 북유럽 우주론 및 거인·괴수 혈통 맥락을 공유함' },
      { targetId: 'fafnir', type: 'influenced_by', confidence: 'confirmed', note: '동일 북유럽 에다·사가 전승에 수록된 대표적 종말·파멸의 괴수 계보' },
      { targetId: 'jormungandr', type: 'influenced_by', confidence: 'confirmed', note: '로키와 앙그르보다의 자식으로 라그나로크에서 나란히 신들과 맞서는 형제 흉수' },
      { targetId: 'wild-hunt', type: 'influenced_by', confidence: 'probable', note: '북유럽 오딘 신화와 폭풍 밤의 늑대·사냥 행렬 모티프를 공유함' }
    ],
    relatedIds: ['ymir', 'fafnir', 'jormungandr', 'wild-hunt'],
    ready: true,
    red: {
      image: 'media/red/fenrir.webp',
      epigraph: '여섯 재료의 끈마저 끝내 그 턱을 묶지 못했다.',
      paragraphs: [
        '폭설과 지반 진동이 겹친 밤, 빙하 협곡 안쪽 암반 앵커에 매여 있던 얇은 회색 합성 끈이 팽팽한 소리를 내며 끊어졌다.',
        '삼십 년 전부터 통로 입구를 가로질러 두었던 그 매듭선은 결국 끝까지 버티지 못했다. 끊긴 줄 너머 눈보라 속으로 턱에 젖은 거품을 문 거대한 늑대가 비탈을 넘어 사라졌고, 다음 날 아침 당국은 낙석 사고를 이유로 협곡을 메워 버렸다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:S%C3%81M_66,_78v,_Fenrir_and_T%C3%BDr.jpg (Public domain)
      image: 'media/blue/fenrir.webp',
      caption: '아이슬란드 필사본 SÁM 66(78v, 1765~1766년, 야코프 시구르드손)에 묘사된 펜리르와 티르 — 늑대의 입 안에 오른손을 넣은 티르가 그려져 있다 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '펜리르(Fenrir) 또는 펜리스울프르(Fenrisúlfr)는 북유럽 신화에서 로키와 여거인 앙그르보다 사이에서 태어난 거대한 늑대다. 라그나로크가 도래하면 속박을 끊고 최고신 오딘을 삼키는 종말 서사의 핵심 파멸수로 전승된다.',
            '날이 갈수록 감당할 수 없을 만큼 거대하게 자라 입을 벌리면 아래턱은 땅에 닿고 위턱은 하늘에 닿는다고 묘사되며, 어떤 쇠사슬도 끊어 버리는 괴력과 송곳니 사이에 검을 물려 고정된 입에서 강줄기를 이루며 흐르는 거품을 지닌 것으로 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 노르드어 ‘펜리르’는 ‘늪(fen)에 사는 자’라는 뜻으로 해석되며, 문헌에서는 ‘명성 높은 늑대’를 뜻하는 흐로드비트니르(Hróðvitnir)나 ‘반(Ván) 강의 괴물’을 가리키는 바나간드르(Vánagandr)로도 불린다. 《고 에다》의 〈무녀의 예언〉과 〈바프스루드니르가 말하기를〉에 예언의 일부가 전하며, 스노리 스투를루손이 1220년경 집필한 《산문 에다》 〈길피의 속임수〉에서 포박과 최후가 가장 상세히 체계화됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '아스가르드의 신들은 펜리르가 하루가 다르게 거대해지고 불길한 예언이 따르자, 힘겨루기 놀이로 속여 쇠사슬 레딩그와 드로미를 차례로 채웠으나 펜리르는 모두 손쉽게 끊어 버렸다. 결국 난쟁이들이 고양이 발소리·여자의 수염·산의 뿌리 등 존재하지 않는 여섯 가지 재료로 벼린 마법의 비단 끈 글레이프니르가 동원됐고, 의심을 품은 펜리르를 안심시키려 전쟁신 티르가 오른손을 입 안에 담보로 넣었다가 맹약이 깨지자 손목을 잃고 말았다. 입에 칼이 괴어진 채 바위 깊이 묶인 펜리르는 입에서 거품과 강물 ‘반’을 흘리다 라그나로크의 대지진과 함께 풀려나 오딘을 쓰러뜨린 뒤 비다르에게 턱이 찢겨 최후를 맞는다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '막강한 힘과 배신의 상처, 종말을 예고하는 속박된 야수라는 서사 덕분에 판타지 문학과 게임에서 가장 널리 재해석되는 신화 괴수 중 하나다. 《파이널 판타지》 시리즈의 소환수와 《갓 오브 워 라그나로크》의 거대 늑대, 마블 코믹스 및 《페이트》 시리즈의 영령·마수 설정 등 수많은 현대 매체에서 강렬한 원형으로 자리 잡았다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — The Prose Edda (Gylfaginning)', url: 'https://en.wikisource.org/wiki/The_Prose_Edda_(1916_translation_by_Arthur_Gilchrist_Brodeur)/Gylfaginning' },
        { label: 'MyNDIR (UVic) — SÁM 66, f. 78v The Binding of Fenrir', url: 'https://myndir.uvic.ca/SAM66-078v.html' },
        { label: '위키백과 — 펜리르', url: 'https://ko.wikipedia.org/wiki/%ED%8E%9C%EB%A6%AC%EB%A5%B4' },
        { label: 'Wikipedia — Fenrir', url: 'https://en.wikipedia.org/wiki/Fenrir' }
      ]
    }
  },
  {
    "id": "ammit",
    "no": 48,
    "nameKo": "아미트",
    "nameEn": "AMMIT",
    "nameOrig": "Ammit / ꜥm-mwt",
    "region": "egypt",
    "regionLabel": "EGYPT",
    "caseType": "entity",
    "tags": [
      "이집트",
      "괴수",
      "키메라"
    ],
    "summary": "사후 심판에서 깃털보다 무거운 죄인의 심장을 삼켜 두 번째 죽음으로 영원히 소멸시키는 고대 이집트의 합성 괴수.",
    "culture": [
      "고대 이집트 《사자의 서》·내세 심판 신앙"
    ],
    "origin": {
      "firstRecorded": "신왕국 제18왕조 《사자의 서》(아멘호테프 3세·후네페르 파피루스 등)",
      "culture": "고대 이집트 두아트(지하세계) 마아트 법정 전승",
      "spread": "이집트 전역 장례 파피루스 및 지중해 박물관 소장 유물",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "anubis",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "《사자의 서》 심장의 무게 달기 장면에서 심판 집행(아누비스)과 소멸 집행(아미트)의 짝을 이룸"
      },
      {
        "targetId": "heart-scarab",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "《사자의 서》 두아트 심판에서 심장이 마아트 깃털보다 무겁다고 증언해 괴수 아미트에게 영혼을 삼키게 만드는 치명적 배반을 막고자 제작한 침묵 호부"
      },
      {
        "targetId": "osiris",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "두 마트의 홀 사후 심판정에서 오시리스가 심판을 주재하고 아미트가 죄인의 심장을 대기하는 동일 내세 심판 의례에 속함"
      },
      {
        "targetId": "taweret",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "하마·악어·사자 세 맹수의 해부학을 결합한 고대 이집트 대표 삼중 키메라 도상 계보를 공유함"
      }
    ],
    "relatedIds": [
      "anubis",
      "heart-scarab",
      "osiris",
      "taweret"
    ],
    "ready": true,
    "red": {
      "image": "media/red/ammit.webp",
      "epigraph": "깃털보다 무거운 마음은 두 번의 침묵을 맞는다.",
      "paragraphs": [
        "무너진 석실 내부 수색 기록에 남은 짧은 바디캠 클립이다. 유물 상자만 들고 먼저 빠져나가려던 침입자의 생체 신호가 외상 없이 갑자기 멎었고, 곧 부조 틈 너머에서 돌을 긁는 마찰음이 이어졌다.",
        "손전등 끝엔 악어 주둥이와 사자 갈기, 하마 몸통이 겹친 윤곽이 비쳤으며 구조팀 도착 뒤엔 상자만 그대로 남겨져 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/ammit.webp",
      "caption": "아멘호테프 3세 시기(기원전 14세기) 《사자의 서》 파피루스에 그려진 초기 아미트 도상 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "아미트(Ammit, 암무트)는 고대 이집트 장례 문헌 《사자의 서》에서 죽은 자의 영혼이 오시리스의 법정에 섰을 때 심판의 저울 아래 웅크리고 기다리는 괴수다. 죄가 무거운 심장을 먹어 치워 영혼을 소멸시키는 역할을 맡는다.",
            "나일강의 가장 치명적인 세 맹수를 결합해 악어의 머리, 사자 또는 표범의 상반신과 갈기, 하마의 엉덩이와 뒷다리를 한 몸에 지닌 합성 괴수 도상으로 그려진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "이집트어 ‘아므-무트(ꜥm-mwt)’는 ‘죽은 자를 삼키는 자’ 또는 ‘심장을 먹는 자’라는 뜻이다. 고대 이집트인들이 나일강 유역에서 가장 두려워하던 세 맹수인 악어·사자·하마의 신체 부위를 결합해, 인간이 마주할 수 있는 가장 치명적인 위협을 형상화한 도상으로 신왕국 시대 파피루스부터 본격적으로 등장한다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "사후 심판에서 아누비스가 진실의 여신 마아트의 깃털과 망자의 심장을 저울에 달 때, 심장이 깃털보다 무겁거나 균형을 잃으면 아미트가 즉시 그 심장을 삼킨다고 믿었다. 심장을 잃은 영혼은 오시리스의 영원한 낙원 아아루에 들지 못한 채 불길의 호수에서 ‘두 번째 죽음’을 맞아 존재 자체가 영원히 소멸된다고 전해진다. 신으로 숭배받기보다는 내세의 공포를 일깨우는 경계자였다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "고대 이집트의 심장 저울 도상과 함께 각종 다큐멘터리와 판타지 작품에 널리 등장한다. 마블 코믹스 및 드라마 《문 나이트》에서는 악어 머리의 여신으로 각색되어 주요 적대자 아서 해로우가 섬기는 심판자로 그려졌으며, 《유희왕》·《페르소나》 등 게임에서도 이집트 계열 소환수·악마로 활용된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikimedia Commons — Early Ammit (Book of the Dead)",
          "url": "https://commons.wikimedia.org/wiki/File:Early_Ammit.jpg"
        },
        {
          "label": "Internet Archive — E. A. W. Budge, The Book of the Dead (1895)",
          "url": "https://archive.org/stream/TheBookOfTheDead-Budge-1895/TheBookOfTheDead-Budge-1895_djvu.txt"
        },
        {
          "label": "Wikipedia — Ammit",
          "url": "https://en.wikipedia.org/wiki/Ammit"
        }
      ]
    },
    "hidden": false,
    "aliases": []
  },
  {
    "id": "vetala",
    "no": 49,
    "nameKo": "베탈라",
    "nameEn": "VETALA",
    "nameOrig": "Vetala / वेताल",
    "region": "south-asia",
    "regionLabel": "INDIA",
    "caseType": "entity",
    "tags": [
      "인도",
      "언데드",
      "유령",
      "괴담"
    ],
    "summary": "화장터의 시신에 깃들어 나무에 거꾸로 매달린 채 산 자에게 도덕적 난제를 던진다는 인도 설화의 시귀(屍鬼).",
    "culture": [
      "인도 산스크리트 문학·힌두 민속 설화"
    ],
    "origin": {
      "firstRecorded": "소마데바 《카타사리트사가》(11세기) 수록 《베탈라판차빈샤티》 및 산스크리트 설화집",
      "culture": "고대·중세 인도 화장터 영혼·시귀 민속",
      "spread": "인도 전역 및 티베트·히말라야 불교 설화권",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "naga",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "《카타사리트사가》를 비롯한 고대·중세 인도 산스크리트 설화·힌두 민속 문헌권을 공유함"
      },
      {
        "targetId": "rakshasa",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "고대·중세 인도 문헌 및 화장터·야간 악귀 민속권을 공유함"
      }
    ],
    "relatedIds": [
      "naga",
      "rakshasa"
    ],
    "ready": true,
    "red": {
      "image": "media/red/vetala.webp",
      "epigraph": "거꾸로 매달린 입술이 열리면 넋이 어깨를 파고든다.",
      "paragraphs": [
        "바람 한 점 없던 자정, 마을 외곽 고목의 굵은 가지 아래로 수의에 싸인 인영 하나가 거꾸로 매달린 채 천천히 흔들리고 있었다.",
        "조명을 비추자 찢어진 옷자락 사이로 흰자위가 드러나며 거친 쇳소리가 겹쳐졌고, 눈을 깜박인 사이 나뭇가지 아래에는 밧줄 흔적조차 없이 빈 어둠만 남았다."
      ]
    },
    "blue": {
      "image": "media/blue/vetala.webp",
      "caption": "인도 고아(Goa) 사르조라 출토 중세 베탈(Vetal) 석상 — 고아 주립박물관 소장 (CC BY-SA 4.0)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "베탈라(Vetāla)는 힌두 신화와 인도 민간 설화에서 묘지나 화장터에 버려진 시체에 깃들어 활동하는 초자연적 존재다.",
            "시신의 부패를 멈춘 채 박쥐처럼 나무에 거꾸로 매달려 지내며, 기괴하게 뒤틀리거나 빛나는 눈을 한 시체 형상으로 나타나 생전 이상의 지혜와 과거·미래를 꿰뚫는 수수께끼로 인간과 지략을 겨룬다고 전해진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "산스크리트어 ‘베탈라(वेताल)’는 ‘시신을 차지해 움직이는 영’을 가리키며, 근대 영어권 번역 과정에서 뱀파이어(Vampire)나 구울(Ghoul)에 빗대어 소개되기도 했다. 가장 이른 문학적 결실로는 11세기 카슈미르의 시인 소마데바가 엮은 설화 대집 《카타사리트사가(이야기의 바다)》 속 《베탈라판차빈샤티(베탈라의 25가지 이야기)》가 꼽힌다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "전설에 따르면 비크라마디티야 왕은 한 주술사의 부탁을 받고 화장터의 시리샤 나무에 거꾸로 매달린 시신을 등에 업어 옮기려 했다. 그러나 시신 속 베탈라는 묵언의 계율을 틈타 기묘한 이야기를 들려준 뒤 마지막마다 도덕적 수수께끼를 던졌고, 왕이 답을 말하는 순간 시신은 다시 나무 위로 날아가 매달리곤 했다. 스물다섯 번째 질문 끝에 왕이 침묵하자 베탈라는 왕의 지혜를 인정하고 주술사의 흉계를 미리 일러주었다고 한다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "리처드 프랜시스 버턴의 영문 번역본 《비크람과 뱀파이어》(1870)를 통해 서구에도 널리 알려졌고, 인도에서는 1985년 인기 TV 드라마 《비크람 아우르 베탈》로 방영돼 국민적 설화로 자리 잡았다. 《던전 앤 드래곤》과 《여신전생》·《페이트》 등 현대 게임에서도 시체에 깃든 영적 언데드나 지적인 요괴로 등장한다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikimedia Commons — Medieval Vetal sculpture from Sarzora, Goa",
          "url": "https://commons.wikimedia.org/wiki/File:Vetal,_epoca_medievale,_da_sarzora,_goa.jpg"
        },
        {
          "label": "Project Gutenberg — Vikram and the Vampire (Burton, 1870)",
          "url": "https://www.gutenberg.org/files/2400/2400-h/2400-h.htm"
        },
        {
          "label": "Wikipedia — Vetala",
          "url": "https://en.wikipedia.org/wiki/Vetala"
        },
        {
          "label": "Wikipedia — Vetala Panchavimshati",
          "url": "https://en.wikipedia.org/wiki/Vetala_Panchavimshati"
        }
      ]
    }
  },
  {
    "id": "lamashtu",
    "no": 50,
    "nameKo": "라마슈투",
    "nameEn": "LAMASHTU",
    "nameOrig": "Lamashtu / Lamaštu",
    "region": "middle-east",
    "regionLabel": "MESOPOTAMIA",
    "caseType": "entity",
    "tags": [
      "중동",
      "악마",
      "키메라"
    ],
    "summary": "사자의 머리와 당나귀의 이빨, 맹금류의 발톱을 지니고 산모와 갓난아기를 노려 파주주 부적으로 퇴치하던 고대 메소포타미아의 여악마.",
    "culture": [
      "고대 수메르·바빌로니아·아시리아 메소포타미아 신화"
    ],
    "origin": {
      "firstRecorded": "고바빌로니아 시대 설형문자 주술 서판 및 신아시리아 청동 호신 부적(기원전 1천년기)",
      "culture": "고대 메소포타미아 역병·출산 수호 및 구마 주술 전통",
      "spread": "메소포타미아 전역(수메르·아카드·아시리아)",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "pazuzu",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "메소포타미아 청동 부적에서 라마슈투를 쫓기 위해 맞세워 불러내던 대립 악령 계보"
      },
      {
        "targetId": "lilith",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "고대 메소포타미아에서 밤에 찾아와 산모와 갓난아이를 위협하던 여악마 라마슈투와 릴리투·아르닷 릴리 계보를 역사적으로 공유함"
      }
    ],
    "relatedIds": [
      "pazuzu",
      "lilith"
    ],
    "ready": true,
    "red": {
      "image": "media/red/lamashtu.webp",
      "epigraph": "산모 곁 어둠에 당나귀 귀가 보이면 빈 요람부터 숨겨라.",
      "paragraphs": [
        "임산부와 신생아가 잇따라 숨지며 폐쇄가 결정된 산부인과 병동이다. 마지막 환자가 이송된 밤, 복도 CCTV에는 빈 아기 침대들이 통로로 끌려 나와 나뒹구는 장면이 찍혔다.",
        "복도 끝에서 당나귀 귀를 세우고 긴 발톱으로 문틀을 짚은 형체가 드러났으나, 당국은 공조 오염에 따른 원내 감염으로 사건을 종결하고 병동을 영구 폐쇄했다."
      ]
    },
    "blue": {
      "image": "media/blue/lamashtu.webp",
      "caption": "고대 아시리아 청동 퇴마 부적 〈지하세계의 서판(AO 22205)〉에 새겨진 라마슈투 — 상단에는 이를 물리치는 파주주의 머리가 솟아 있다, 루브르 박물관 소장 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "라마슈투(Lamaštu)는 고대 메소포타미아 신화에서 하늘의 신 아누의 딸이자 스스로의 의지로 재앙을 몰고 다니던 여악마(반신격 악령)다. 산모와 신생아의 생명을 앗아 가는 역병의 화신으로 두려움의 대상이 됐다.",
            "사자나 맹금의 얼굴, 당나귀의 귀와 이빨, 얼룩덜룩하고 털 돋친 몸에 맹금류 발톱을 지닌 합성 흉수로 새겨지며, 양손에 뱀을 쥐고 가슴에 검은 개와 돼지 새끼를 물려 젖을 먹이는 도상으로 유명하다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "수메르어로는 ‘딤메(Dimme)’로, 아카드어로는 ‘라마슈투’로 불렸으며 기원전 2천년기 고바빌로니아 시대 설형문자 주문 서판에서 이미 독자적 신격을 지닌 마녀·악령으로 확인된다. 다른 악령들이 상위 신의 명을 받아 재앙을 내렸던 것과 달리, 라마슈투는 신들의 허락 없이 스스로 역병과 유산·영아 급사를 일으키는 존재로 기록됐다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "도판과 주문에서는 주로 나귀나 지하세계의 강 위 배를 탄 채 양손에 뱀을 쥐고 가슴에는 개와 돼지에게 젖을 물린 기괴한 모습으로 새겨졌다. 메소포타미아인들은 산실 벽에 청동·돌 부적을 걸어 라마슈투를 쫓았는데, 특히 바람의 악신 파주주에게 “내 어미를 닮은 여악마를 서쪽 사막 너머로 몰아내 달라”고 빌어 악으로 악을 제압하는 의식을 치렀다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "유대 전승의 릴리트 연구와 함께 고대 근동의 원형적 밤의 여악마로 자주 인용된다. 미국 드라마 《콘스탄틴》과 게임 《패스파인더》·《던전 앤 드래곤》·《여신전생》 등에서 사자 머리와 짐승의 모성을 지닌 고대 마신·악마로 재해석됐다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Musée du Louvre — Plaque des Enfers (AO 22205)",
          "url": "https://collections.louvre.fr/ark:/53355/cl010120479"
        },
        {
          "label": "Wikimedia Commons — Plaque de protection contre Lamashtu",
          "url": "https://commons.wikimedia.org/wiki/File:Plaque_de_protection_contre_Lamashtu.jpg"
        },
        {
          "label": "Wikipedia — Lamashtu",
          "url": "https://en.wikipedia.org/wiki/Lamashtu"
        }
      ]
    }
  },
  {
    id: 'leshy',
    no: 51,
    nameKo: '레시',
    nameEn: 'LESHY',
    nameOrig: 'Leshy / Леший',
    region: 'europe',
    regionLabel: 'SLAVIC',
    caseType: 'entity',
    tags: ['유럽', '정령', '변신'],
    summary: '숲 안에서는 나무만큼 커지고 풀밭에서는 풀잎만큼 작아지며 휘파람과 지인의 목소리로 길손을 유인해 길을 잃게 만드는 슬라브 숲의 정령.',
    culture: ['슬라브·러시아 민간 숲 정령 전승'],
    origin: {
      firstRecorded: '러시아·슬라브 구전 민속 채록집 및 19세기 민족지 문헌(달·아파나시예프 등)',
      culture: '동슬라브 수렵·삼림 수호 정령 신앙',
      spread: '러시아·벨라루스·우크라이나 및 동유럽 삼림 지대',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'baba-yaga', type: 'influenced_by', confidence: 'confirmed', note: '동일 동슬라브 삼림 민속권에서 숲의 경계와 미지의 위험을 체현하는 존재' },
      { targetId: 'rusalka', type: 'influenced_by', confidence: 'confirmed', note: '동일 동슬라브 민간 신앙권에서 숲과 물가를 각각 지배하며 인간의 길을 현혹하는 자연 정령 계보를 공유함' }
    ],
    relatedIds: ['baba-yaga', 'rusalka'],
    ready: true,
    red: {
      image: 'media/red/leshy.webp',
      epigraph: '아는 목소리로 들린 숲속 휘파람은 누구의 길인가?',
      paragraphs: [
        "길을 잃은 등산객의 음성 기록엔 동료의 이름을 부르는 휘파람과 웃음소리가 번갈아 남았다. 일행은 모두 산 아래 대피소에 있었다.",
        "손전등이 나무줄기 뒤를 스친 찰나, 이끼 낀 수피처럼 길게 늘어난 회색 손가락과 눈썹 없는 측면이 스치며 화면이 녹색 잡음으로 덮였다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Leshy_(1906).jpg (Public domain)
      image: 'media/blue/leshy.webp',
      caption: '이반 빌리빈 삽화 〈레시〉(1906, 풍자 잡지 《레시》 제1호 표지) (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '레시(Leshy, 레시이)는 슬라브 민속에서 숲과 야생동물을 다스리는 수호 정령이다.',
            '나무 꼭대기만큼 거대해지거나 풀잎 높이까지 줄어드는 변신 능력을 지녔고, 이끼와 나무껍질 수염을 기른 노인 모습이지만 오른쪽 귀와 눈썹·속눈썹이 없으며 옷깃을 반대로 여미거나 신발을 짝짝이로 신은 채 사람 목소리를 흉내 내어 숲의 나그네를 홀린다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '러시아어 ‘레시(Леший)’는 ‘숲(лес, les)’에서 파생해 문자 그대로 ‘숲의 존재’를 뜻한다. 19세기 블라디미르 달과 알렉산드르 아파나시예프 등의 민속학 채록을 통해 슬라브 전역의 민간 신앙이 정리됐으며, 겉옷의 앞섬을 왼쪽과 오른쪽 반대로 여미거나 신발을 짝짝이로 신는 기이한 식별 특징으로 기록됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '민담 속 레시는 겉모습을 사냥꾼이나 동행인으로 둔갑하고 휘파람과 박수, 메아리를 흉내 내 여행자가 방향을 잃고 숲 깊은 곳에서 맴돌게 만든다. 눈썹과 속눈썹, 오른쪽 귀가 없고 그림자를 남기지 않으며, 사냥꾼이 정중한 예의를 갖추면 사냥감을 몰아 주지만 숲을 훼손하거나 욕심을 부리면 무섭게 골탕을 먹인다. 레시의 장난에서 벗어나려면 신발을 좌우로 바꿔 신거나 겉옷을 뒤집어 입고 웃어야 한다는 민속이 전한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '이반 빌리빈의 상징적인 1906년 삽화 이후 동유럽 민속 환상 문학의 대표 캐릭터가 됐다. 안제이 삽코프스키의 소설과 게임 《더 위쳐 3》에서는 사슴 뿔 두개골을 쓰고 까마귀와 늑대를 부리는 음산한 고대 삼림 괴수 ‘레센(Leshen)’으로 강렬하게 각색되어 널리 알려졌다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikimedia Commons — Ivan Bilibin, Leshy (1906)', url: 'https://commons.wikimedia.org/wiki/File:Leshy_(1906).jpg' },
        { label: '위키백과 — 레시', url: 'https://ko.wikipedia.org/wiki/%EB%A0%88%EC%8B%9C' },
        { label: 'Wikipedia — Leshy', url: 'https://en.wikipedia.org/wiki/Leshy' }
      ]
    }
  },
  {
    "id": "jormungandr",
    "no": 52,
    "nameKo": "요르문간드",
    "nameEn": "JORMUNGANDR",
    "nameOrig": "Jormungandr / Jǫrmungandr",
    "region": "nordic",
    "regionLabel": "NORDIC",
    "caseType": "entity",
    "tags": [
      "북유럽",
      "드래곤",
      "수생"
    ],
    "summary": "심해에 던져진 뒤 세계의 바다를 한 바퀴 두를 만큼 거대해져 라그나로크 때 토르와 최후의 사투를 벌인다는 북유럽 신화의 바다 뱀.",
    "culture": [
      "북유럽·노르드 에다(Edda) 신화 계보"
    ],
    "origin": {
      "firstRecorded": "《고 에다》 〈휘미르의 노래〉 · 〈무녀의 예언〉 및 《산문 에다》(약 1220년)",
      "culture": "중세 아이슬란드·스칸디나비아 게르만·노르드 우주론",
      "spread": "북유럽 전역(아이슬란드 필사본 및 브리튼 고스포스 십자가 부조 등)",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "ymir",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "《에다》 문헌군 내 북유럽 우주론과 거인·괴수 혈통 맥락을 공유함"
      },
      {
        "targetId": "fenrir",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "로키와 앙그르보다의 자식으로 라그나로크를 부르는 형제 흉수"
      },
      {
        "targetId": "ouroboros",
        "type": "similar_to",
        "confidence": "probable",
        "note": "자신의 꼬리를 물고 고리를 이루어 세계 외곽 전체를 감싸 안는 원형 뱀 도상이 직접 겹침"
      },
      {
        "targetId": "mjolnir",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "《고 에다》·《산문 에다》에서 토르가 묠니르를 휘둘러 요르문간드와 라그나로크까지 격돌하는 직접 대립 숙적 무기"
      }
    ],
    "relatedIds": [
      "ymir",
      "fenrir",
      "ouroboros",
      "mjolnir"
    ],
    "ready": true,
    "red": {
      "image": "media/red/jormungandr.webp",
      "epigraph": "바다를 감은 뱀이 꼬리를 놓는 날 해안이 잠긴다.",
      "paragraphs": [
        "수심 사천 미터 해구 경계에서 외해 통신 케이블이 단선되자 점검 잠수정이 내려갔다. 탐조등이 닿은 해저 바닥에는 지층처럼 솟아오른 거대한 비늘 벽면이 끝이 보이지 않는 녹색 독무 속으로 이어져 있었다.",
        "음향 측심기가 해구를 가로질러 거대한 고리 모양으로 닫힌 단일 생체 반향음을 잡은 직후, 해류 급변 경보와 함께 수면 위 폭풍이 동시에 터졌다."
      ]
    },
    "blue": {
      "image": "media/blue/jormungandr.webp",
      "caption": "아이슬란드 필사본 SÁM 66(79v, 1765~1766년, 야코프 시구르드손)에 묘사된 황소 머리로 요르문간드를 낚아 올리는 토르와 휘미르 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "요르문간드(Jǫrmungandr)는 북유럽 신화에서 로키와 여거인 앙그르보다 사이에서 태어난 거대한 바다 뱀으로, ‘미드가르드의 뱀(Miðgarðsormr)’이라고도 불린다. 천둥의 신 토르의 숙적으로 전해진다.",
            "인간 세계 미드가르드를 둘러싼 대양을 한 바퀴 휘감고 제 꼬리를 물고 있을 만큼 헤아릴 수 없이 거대하며, 몸을 뒤척이면 바다 전체가 들끓고 토해 내는 맹독 숨결로 하늘과 대지를 검게 물들이는 파멸수로 묘사된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "고대 노르드어 ‘요르문간드’는 ‘거대한(jǫrmun-) 지팡이·괴수(gandr)’라는 뜻을 지닌다. 9~10세기 스칼드 시가 〈라그나르스드라파〉와 《고 에다》의 〈휘미르의 노래〉·〈무녀의 예언〉, 그리고 스노리 스투를루손의 《산문 에다》에 상세히 기록됐으며, 잉글랜드 고스포스 십자가 등 바이킹 시대 석조 유물에도 낚시 장면이 새겨졌다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "오딘은 태어난 요르문간드가 신들에게 화를 부를 것임을 예견하고 인간 세상 밖 깊은 바다로 내던졌으나, 뱀은 바다를 다 채울 만큼 자라 자기 꼬리를 물었다. 거인 휘미르와 함께 배를 탄 토르가 거대한 황소 머리를 미끼로 던져 요르문간드를 낚아 올렸다가 휘미르가 겁에 질려 낚싯줄을 끊어 놓쳤다는 일화가 유명하다. 결국 라그나로크가 오면 요르문간드는 꼬리를 놓고 뭍으로 올라 대지를 독으로 물들이며, 토르는 망치 묠니르로 이를 물리치지만 독기에 아홉 걸음을 걷고 쓰러진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "세계를 두른 거대 해사라는 압도적 스케일 덕분에 현대 창작물에서도 자주 등장한다. 게임 《갓 오브 워》(2018)에서는 9개 호수를 뒤덮은 거대한 ‘세계의 뱀’이자 주인공의 조력자로 주요 서사를 이끌었으며, 《파이널 판타지》와 각종 북유럽 기반 RPG에서도 초거대 수생 드래곤으로 활용된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikisource — The Prose Edda (Gylfaginning)",
          "url": "https://en.wikisource.org/wiki/The_Prose_Edda_(1916_translation_by_Arthur_Gilchrist_Brodeur)/Gylfaginning"
        },
        {
          "label": "MyNDIR (UVic) — SÁM 66, f. 79v Thor and Jörmungandr",
          "url": "https://myndir.uvic.ca/SAM66-079v.html"
        },
        {
          "label": "위키백과 — 요르문간드",
          "url": "https://ko.wikipedia.org/wiki/%EC%9A%94%EB%A5%B4%EB%AC%B8%EA%B0%84%EB%93%9C"
        },
        {
          "label": "Wikipedia — Jörmungandr",
          "url": "https://en.wikipedia.org/wiki/J%C3%B6rmungandr"
        }
      ]
    }
  },
  {
    id: 'siren',
    no: 53,
    nameKo: '세이렌',
    nameEn: 'SIREN',
    nameOrig: 'Siren / Σειρήν',
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '괴조', '유령'],
    summary: '여인의 얼굴에 거대한 새의 날개와 발톱을 지니고 감미로운 노랫소리로 항해자들을 바위섬 뼈 무더기로 이끌던 그리스 신화의 괴조.',
    culture: ['고대 그리스 서사시·도기 미술 및 중세 유럽 전승'],
    origin: {
      firstRecorded: '호메로스 《오디세이아》 제12권(기원전 8~7세기) 및 아티카 적회식 도기',
      culture: '고대 지중해·그리스 항해 금기 및 망자 위령 도상',
      spread: '그리스·로마 지중해권 및 중세 유럽(후대 인어 이미지와 혼용)',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'sphinx', type: 'influenced_by', confidence: 'probable', note: '여인의 머리와 날개·짐승 신체가 결합돼 인간을 시험·파멸시키는 그리스 도상 전통을 공유함' },
      { targetId: 'charybdis', type: 'influenced_by', confidence: 'confirmed', note: '호메로스 《오디세이아》 제12권에서 키르케의 예언에 따라 오디세우스가 세이렌의 바다를 벗어난 직후 마주해야 하는 연쇄 해양 관문 재앙' },
      { targetId: 'harpy', type: 'similar_to', confidence: 'confirmed', note: '여인의 머리에 맹금·새의 날개와 발톱이 결합된 고대 그리스·로마의 조류형 반인반수 괴조 도상을 직접 공유함' },
      {
        targetId: 'mami-wata',
        type: 'syncretized_with',
        confidence: 'confirmed',
        note: '대서양 항해기 유럽 선박의 인어·세이렌 선수상 도상이 서아프리카 토착 물의 영령 신앙과 결합해 현대 마미 와타의 반인반어 이미지를 형성함'
      }
    ],
    relatedIds: ['sphinx', 'charybdis', 'harpy', 'mami-wata'],
    ready: true,
    red: {
      image: 'media/red/siren.webp',
      epigraph: '안개 너머 노래가 들리면 귀부터 막아라.',
      paragraphs: [
        '“기관실 소음 때문에 나만 그 노래를 못 들었습니다. 올라가 보니 선원 넷이 난간에 매달린 채 암초 위를 넋 놓고 보고 있었어요.”',
        '선미 감시 컷에는 해무 속 바위 위에 깃털 날개와 발톱을 접고 앉은 여인 얼굴의 괴조가 찍혀 있었다. 기관사가 엔진을 최대로 올린 뒤에도 갑판 위 네 사람은 끝내 뒤를 돌아보지 않았다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Odysseus_Sirens_BM_E440_n2.jpg (Public domain)
      image: 'media/blue/siren.webp',
      caption: '기원전 480~470년경 아티카 적회식 스탐노스(대영박물관 E440) — 돛대에 묶인 오디세우스 주변을 날아다니는 고전 새-여인 형상의 세이렌들 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '세이렌(Siren, 그리스어 Σειρήν)은 그리스 신화에서 황홀한 노랫소리로 항해자들을 바위섬으로 유인해 죽음에 이르게 하는 치명적 존재다.',
            '후대 중세·근대 유럽에서는 물고기 꼬리를 지닌 인어와 자주 혼동되었으나, 고대 그리스 원전과 도기·묘비 미술에서는 여인의 머리와 상체에 거대한 새의 몸·날개·발톱을 가진 반조반인 괴조로 묘사됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘세이렌’의 어원은 ‘끈으로 묶어 얽매는 자’ 또는 ‘가뭄·작열(세이리오스)’과 연결하는 가설 등이 있으나 단정하기 어렵다. 호메로스의 《오디세이아》 제12권에서 키르케의 경고와 함께 가장 이른 문헌 기록이 전하며, 기원전 5세기 아티카 도기와 케라메이코스 묘역에서는 망자의 영혼을 애도하고 저승으로 인도하는 날개 달린 위령 조각으로도 널리 세워졌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '오디세우스는 세이렌의 섬을 지날 때 선원들의 귀를 밀랍으로 막고 자신만 돛대에 밧줄로 묶인 채 노래를 들었으며, 모든 진실을 알려 주겠다는 유혹에도 무사히 해역을 벗어났다. 《아르고나우티카》에서는 오르페우스가 더 아름다운 리라 연주로 세이렌의 노랫소리를 덮어 아르고호 선원들을 구했고, 세이렌들은 자신들의 노래가 패배하면 바다에 몸을 던진다는 예언대로 절벽에서 떨어졌다고 전한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '중세 동물우화집 이후 하반신이 물고기로 변하면서 오늘날 ‘사이렌(Siren)’ 경보음 어원과 치명적 바다 요괴 이미지의 원형이 되었다. 영화 《캐리비안의 해적》과 게임 《더 위쳐 3》·《갓 오브 워》 등에서는 고전 날개형 괴수와 현대 인어형 해괴 두 계열이 모두 다양하게 변주된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — Homer, The Odyssey (Book 12)', url: 'https://en.wikisource.org/wiki/The_Odyssey_of_Homer,_with_the_Hymns,_Epigrams,_and_Battle_of_the_Frogs_and_Mice/The_Odyssey/Book_12' },
        { label: 'Wikimedia Commons — Attic Red-Figure Stamnos BM E440', url: 'https://commons.wikimedia.org/wiki/File:Odysseus_Sirens_BM_E440_n2.jpg' },
        { label: '위키백과 — 세이렌', url: 'https://ko.wikipedia.org/wiki/%EC%84%B8%EC%9D%B4%EB%A0%8C' },
        { label: 'Wikipedia — Siren (mythology)', url: 'https://en.wikipedia.org/wiki/Siren_(mythology)' }
      ]
    }
  },
  {
    id: 'excalibur',
    no: 54,
    nameKo: '엑스칼리버',
    nameEn: 'EXCALIBUR',
    nameOrig: 'Excalibur / Caliburnus',
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'artifact',
    tags: ['유럽', '유물'],
    summary: '호수의 여인에게서 건네받아 왕권의 정통성을 증명했으나 최후에는 반드시 물속으로 돌려보내야 했던 아서왕 전설의 신검.',
    culture: ['영국·켈트·아서왕 전설 문학 계보'],
    origin: {
      firstRecorded: '제프리 오브 먼머스 《브리타니아 열왕사》(칼리부르누스, 1136년경) 및 토머스 말로리 《아서왕의 죽음》(1485년)',
      culture: '중세 웨일스·브리튼 아서왕 기사 로망스 및 호수 제의 전통',
      spread: '브리튼 제도 및 서유럽 중세 문헌 전반',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'avalon', type: 'influenced_by', confidence: 'confirmed', note: '《브리타니아 열왕사》에서 성검 엑스칼리버(칼리부르누스)가 아발론에서 벼려졌으며 아서왕 역시 최후에 이 섬으로 실려 간 직접 무대' }
    ],
    relatedIds: ['avalon'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/excalibur.webp',
      epigraph: '호수에서 솟은 손이 검을 거두어 갔다.',
      paragraphs: [
        '수심 측정 잠수정이 안개 낀 담수호 바닥 진흙 속에서 비정상적인 자기장 이상 지점을 찾아냈다. 탐사 집게가 뻘 속에 절반쯤 잠긴 녹슨 장검의 코등이를 붙잡아 끌어올리려 했으나, 수중 카메라 위로 하얀 소매 같은 부유물 그림자가 팔목처럼 감기며 유압 장치가 역방향으로 꺾여 검을 다시 바닥으로 떨어뜨렸다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Excalibur_the_Sword,_Howard_Pyle_1902.jpg (Public domain)
      image: 'media/blue/excalibur.webp',
      caption: '하워드 파일 《아서왕과 원탁의 기사 이야기》(1902) 수록 〈검 엑스칼리버〉 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '엑스칼리버(Excalibur)는 브리튼의 전설적인 군주 아서왕이 호수의 여인에게서 건네받아 왕권의 정통성을 증명했던 신화 속 성검이다.',
            '어떤 강철도 가르는 눈부신 칼날과 차고 있는 동안 피를 흘리지 않게 해 주는 마법 칼집을 지녔으며, 주인이 쓰러진 뒤에는 반드시 호수로 던져 돌려보내야 하는 반환의 금기가 따른다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '초기 웨일스 전승에서는 ‘칼레드불흐(Caledfwlch, 단단한 틈·벼락)’로 불렸고, 12세기 제프리 오브 먼머스의 라틴어 연대기 《브리타니아 열왕사》에서 ‘칼리부르누스(Caliburnus)’로 적히며 아발론 섬에서 벼려졌다고 소개됐다. 이후 프랑스어 로망스와 토머스 말로리의 《아서왕의 죽음》을 거치며 ‘엑스칼리버’라는 이름이 정착했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '말로리의 판본에 따르면 아서는 펠리노어 왕과의 결투에서 바위 검이 부러진 뒤 마법사 멀린의 안내로 호수의 여인에게서 눈부신 엑스칼리버와 칼집을 얻는다. 검 자체도 강철을 가르지만 칼집을 찬 동안에는 상처에서 피가 흐르지 않아 죽지 않는다고 전해졌다. 캄란 전투 뒤 치명상을 입은 아서는 베디비어 경에게 검을 호수에 던지라 명했고, 두 번 망설인 끝에 세 번째로 던지자 수면에서 뻗은 팔이 검을 받아 세 번 흔든 뒤 물밑으로 사라졌다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '하워드 파일과 아서 래컴 등 19~20세기 삽화가들의 작품을 통해 서구 판타지 성검의 원형이 되었다. 영화 《엑스칼리버》(1981), 《킹 아서》 시리즈뿐 아니라 애니메이션·게임 《페이트》 시리즈의 보구 ‘약속된 승리의 검’에 이르기까지 왕권과 성검을 다루는 거의 모든 창작물에 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — Thomas Malory, Le Morte d\'Arthur', url: 'https://en.wikisource.org/wiki/Le_Morte_d%27Arthur' },
        { label: 'Wikimedia Commons — Howard Pyle, Excalibur the Sword (1902)', url: 'https://commons.wikimedia.org/wiki/File:Excalibur_the_Sword,_Howard_Pyle_1902.jpg' },
        { label: '위키백과 — 엑스칼리버', url: 'https://ko.wikipedia.org/wiki/%EC%97%91%EC%8A%A4%EC%B9%BC%EB%A6%AC%EB%B2%84' },
        { label: 'Wikipedia — Excalibur', url: 'https://en.wikipedia.org/wiki/Excalibur' }
      ]
    }
  },
  {
    id: 'kusanagi',
    no: 55,
    nameKo: '쿠사나기노쓰루기',
    nameEn: 'KUSANAGI',
    nameOrig: 'Kusanagi / 草薙剣',
    region: 'east-asia',
    regionLabel: 'JAPAN',
    caseType: 'artifact',
    tags: ['일본', '유물', '드래곤'],
    summary: '야마타노오로치의 꼬리에서 발견돼 아마테라스에게 바쳐졌으며 바람과 불길을 다스렸다고 전해지는 일본 삼종신기의 신검.',
    culture: ['일본 고대 《고사기》·《일본서기》 신화'],
    origin: {
      firstRecorded: '일본 고대 사서 《고사기》(712년) 및 《일본서기》(720년)',
      culture: '일본 야마토 왕권 삼종신기·아쓰타 신궁 신앙',
      spread: '일본 열도 전역(이세 신궁·아쓰타 신궁 전승)',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'amaterasu', type: 'derived_from', confidence: 'confirmed', note: '스사노오가 여덟 머리 뱀의 꼬리에서 얻어 누이 아마테라스에게 바친 삼종신기 신검에서 유래' },
      { targetId: 'yamata-no-orochi', type: 'derived_from', confidence: 'confirmed', note: '스사노오가 야마타노오로치를 베어 마지막 꼬리 속에서 꺼낸 신검에서 직접 유래함' }
    ],
    relatedIds: ['amaterasu', 'yamata-no-orochi'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/kusanagi.webp',
      epigraph: '칼날이 풀을 베자 불길이 바람을 거슬렀다.',
      paragraphs: [
        '산불 저지선을 순찰하던 현장 감시 드론이 거센 맞바람 속에서도 잿더미 한가운데만 타지 않고 남는 이상 구역을 잡아냈다. 현장 소방대원의 바디캠이 엉킨 마른 풀뿌리 틈에 꽂힌 낡은 검신 조각을 비춘 찰나, 열기류 방향이 거꾸로 꺾이며 카메라 마이크 너머로 뱀이 쉿 소리를 내듯 거센 강풍이 몰아쳤다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Susanoo-no-Mikoto-slays-Yamata-no-Orochi-in-Izumo-By-Tsukioka-Yoshitoshi.png (Public domain)
      image: 'media/blue/kusanagi.webp',
      caption: '쓰키오카 요시토시 우키요에 〈이즈모 히카와 상류에서 야마타노오로치를 베는 스사노오〉 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '쿠사나기노쓰루기(草薙剣)는 야타노카가미(거울)·야사카니노마가타마(곡옥)와 함께 일본 왕실의 삼종신기를 이루는 전설의 보검이다.',
            '야마타노오로치의 꼬리 속에서 발견되어 ‘아메노무라쿠모(하늘의 뭉친 구름)’라 불렸고, 위기 때 풀을 베어 바람과 불길을 되돌리는 영험한 힘을 발휘했으며, 일반에 공개되지 않는 비공개 신물로 봉안되어 있다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《고사기》와 《일본서기》에 따르면 폭풍의 신 스사노오가 독한 술로 취하게 만든 여덟 머리 거대 뱀 야마타노오로치를 베다가 꼬리 중간에서 칼날이 이가 빠지자, 꼬리를 갈라 그 안에서 나온 신검을 꺼내 하늘의 아마테라스에게 바쳤다고 전한다. 뱀이 있던 곳 위로 항상 구름이 모여 있어 ‘아메노무라쿠모(天叢雲)’라 불렀다는 설명이 전한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '후대 야마토타케루 노 미코토가 동국 정벌에 나섰을 때, 적이 마른 들판에 불을 놓아 그를 가두자 이 검으로 불탄 풀을 베고 부싯돌로 맞불을 놓았다. 그러자 바람이 적진 쪽으로 역류하며 불길을 되돌렸고, 이때부터 ‘쿠사나기(초치검)’라는 이름을 얻었다. 이후 나고야의 아쓰타 신궁에 신령한 신체로 봉안되었다고 전해지며, 실물은 일반에 공개되지 않는 엄격한 비공개 금기 유물로 남아 있다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '일본 신화의 대표 보검으로서 만화·애니메이션과 격투·롤플레잉 게임 전반에서 광범위하게 인용된다. 《더 킹 오브 파이터즈》의 주인공 쿠사나기 쿄 일족의 불꽃 기술명과 《나루토》의 마검, 《오오카미》·《여신전생》 시리즈의 핵심 무기로도 널리 알려졌다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — Nihongi (Book I)', url: 'https://en.wikisource.org/wiki/Nihongi/Book_I' },
        { label: 'Wikisource — Kojiki / The Eight-Forked Serpent', url: 'https://en.wikisource.org/wiki/Shinto:_The_Way_of_the_Gods/Chapter_6' },
        { label: '위키백과 — 쿠사나기노쓰루기', url: 'https://ko.wikipedia.org/wiki/%EC%BF%A0%EC%82%AC%EB%82%98%EA%B8%B0%EB%85%B8%EC%93%B0%EB%A3%A8%EA%B8%B0' },
        { label: 'Wikipedia — Kusanagi no Tsurugi', url: 'https://en.wikipedia.org/wiki/Kusanagi_no_Tsurugi' }
      ]
    }
  },
  {
    id: 'tower-of-babel',
    no: 56,
    nameKo: '바벨탑',
    nameEn: 'TOWER OF BABEL',
    nameOrig: 'Tower of Babel / מִגְדַּל בָּבֶל',
    region: 'middle-east',
    regionLabel: 'MIDDLE EAST',
    caseType: 'remnant',
    tags: ['중동'],
    summary: '인류가 하늘에 닿으려 시날 평야에 쌓아 올렸으나 신의 개입으로 언어가 흩어지며 미완의 폐허로 남았다는 구약성경 속 거대 탑 잔해.',
    culture: ['고대 근동 메소포타미아 지구라트 건축', '구약성경 창세기 전승'],
    origin: {
      firstRecorded: '구약성경 《창세기》 제11장 및 요세푸스 《유대 고대사》',
      culture: '고대 바빌론 에테메난키 지구라트 전승 및 히브리 성서 서사',
      spread: '고대 근동 및 유대·기독교·서양 미술 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/tower-of-babel.webp',
      epigraph: '구름 닿는 곳까지 쌓아 올리려던 돌탑은 무너진 자리에 흩어진 말소리만 남겼다.',
      paragraphs: [
        '황무지 지하 레이더 탐사에서 거대한 나선형 경사로와 구운 벽돌 기초가 지층 아래 수십 층 깊이까지 묻혀 있는 것이 확인됐다. 발굴팀 헬멧 무전기를 통해 내부 계단부로 내려간 순간, 같은 모국어를 쓰던 대원들의 음성 채널이 각기 알아들을 수 없는 낯선 억양과 끊어진 음절로 뒤섞여 통신 자체가 먹통이 됐다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_the_Elder_-_The_Tower_of_Babel_(Vienna)_-_Google_Art_Project_-_edited.jpg (Public domain)
      image: 'media/blue/tower-of-babel.webp',
      caption: '피터 브뢰겔 〈바벨탑〉(1563, 빈 미술사 박물관 소장) (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '바벨탑(Tower of Babel)은 구약성경 《창세기》 11장에 기록된 거대한 미완의 건축물이다. 인류가 하늘에 닿는 탑을 쌓으려 하자 신이 언어를 뒤섞어 공사를 중단시킨 사건의 상징이다.',
            '고대 바빌론의 계단식 지구라트 ‘에테메난키’가 실재 모델로 꼽히며, 후대 회화에서는 끝없이 솟은 나선형 거대 석조 탑이 붕괴하거나 미완의 폐허로 버려진 잔해로 그려진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '성서에서는 히브리어 동사 ‘발랄(뒤섞다·혼란시키다)’과 연관 지어 ‘바벨’이라는 이름의 유래를 설명한다. 반면 아카드어 원명 ‘밥-일리(Bāb-ili)’는 본래 ‘신의 문’이라는 뜻이며, 고고학적으로는 고대 바빌론 한가운데 높이 90m 넘게 세워졌던 계단식 신전 지구라트 ‘에테메난키(하늘과 땅의 기초의 집)’의 웅장한 모습과 반복적인 붕괴·재건 역사가 설화의 실재 모델로 꼽힌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '성서 본문에는 인명이 명시되지 않지만, 유대 역사가 플라비우스 요세푸스와 탈무드·후대 외경에서는 사냥꾼 왕 니므롯이 신에게 맞서 바벨탑 공사를 주도했다는 서사가 덧붙었다. 어떤 이는 신의 천벌과 강풍으로 탑 꼭대기가 무너졌다고, 또 어떤 전승은 탑 일부가 땅속으로 꺼지거나 불에 타 버려 오직 어지러운 폐허와 수많은 방언만이 남았다고 해석한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '1563년 피터 브뢰겔이 콜로세움을 본떠 그린 유화가 오늘날 나선형 거대 탑의 대표 시각 이미지로 굳어졌다. 테드 창의 소설 〈바빌론의 탑〉과 호르헤 루이스 보르헤스의 〈바벨의 도서관〉 등 문학뿐 아니라 수많은 SF·게임에서 인간의 오만과 거대 아키텍처의 상징으로 활용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — Book of Genesis (Chapter 11)', url: 'https://en.wikisource.org/wiki/Bible_(King_James)/Genesis#Chapter_11' },
        { label: 'Wikimedia Commons — Pieter Bruegel, The Tower of Babel (1563)', url: 'https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_the_Elder_-_The_Tower_of_Babel_(Vienna)_-_Google_Art_Project_-_edited.jpg' },
        { label: '위키백과 — 바벨탑', url: 'https://ko.wikipedia.org/wiki/%EB%B0%94%EB%B2%A8%ED%83%91' },
        { label: 'Wikipedia — Tower of Babel', url: 'https://en.wikipedia.org/wiki/Tower_of_Babel' }
      ]
    }
  },
  {
    id: 'wings-of-icarus',
    no: 57,
    nameKo: '이카루스의 날개',
    nameEn: 'WINGS OF ICARUS',
    nameOrig: 'Wings of Icarus / Πτέρυγες Ἰκάρου',
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'remnant',
    tags: ['그리스'],
    summary: '크레타 미궁을 탈출하려 새 깃털과 밀랍으로 빚었으나 태양 가까이 날아오른 오만 끝에 바다 위로 녹아 흩어졌다는 인공 날개 잔해.',
    culture: ['고대 그리스·로마 신화(오비디우스 《변신 이야기》)'],
    origin: {
      firstRecorded: '아폴로도로스 《비블리오테케》 · 오비디우스 《변신 이야기》 제8권(기원전후 1세기)',
      culture: '고대 지중해 에게해 지명 기원 및 인간 한계 경계 신화',
      spread: '그리스·로마 및 르네상스 이후 서양 미술·문학 전반',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'pandoras-box', type: 'influenced_by', confidence: 'confirmed', note: '동일 고대 그리스 신화권에서 인간의 경계 침범과 금기 위반이 비극을 부르는 모티프' },
      { targetId: 'labyrinth', type: 'influenced_by', confidence: 'confirmed', note: '다이달로스가 크레타 왕 미노스의 명으로 미궁을 짓고, 그 감금에서 탈출하려 밀랍 날개를 만든 동일 크레타 서사' }
    ],
    relatedIds: ['pandoras-box', 'labyrinth'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/wings-of-icarus.webp',
      epigraph: '밀랍이 녹자 바다 위로 깃털만 흩어졌다.',
      paragraphs: [
        '원격 해저 인양기가 암초 틈에서 엉긴 밀랍 덩어리와 깃털 다발을 건져 올리자, 차가운 밤공기 아래 갑판 위에서도 밀랍이 스스로 끓어오르듯 끈적하게 녹아내렸다. 작업등 아래 깃대마다 그을린 끈 매듭이 드러나는 사이, 인양을 기록하던 선원의 녹음기를 되감을 때마다 거친 물보라 너머로 고공 추락의 거센 바람 소리와 비명이 겹쳐 들렸다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_the_Elder_-_Landscape_with_the_Fall_of_Icarus_-_Brussels,_Royal_Museums_of_Fine_Arts_of_Belgium_-_Google_Arts_%26_Culture.jpg (Public domain)
      image: 'media/blue/wings-of-icarus.webp',
      caption: '피터 브뢰겔 작(또는 16세기 모작) 〈이카루스의 추락이 있는 풍경〉 — 오른쪽 아래 바다에 빠져 허우적거리는 두 다리와 흩날리는 깃털이 보인다, 벨기에 왕립미술관 소장 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '이카루스의 날개(Wings of Icarus)는 그리스 신화 속 장인 다이달로스가 크레타 섬 유폐에서 탈출하기 위해 만든 인공 비행 도구다.',
            '크기가 다른 새의 깃털을 순서대로 배열해 삼베실과 밀랍으로 이어 붙인 한 쌍의 날개로, 습기에 무거워지거나 태양 열기에 밀랍이 녹으면 해체되어 추락하는 정교하면서도 위태로운 구조를 지녔다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '기원후 1세기 로마 시인 오비디우스의 《변신 이야기》 제8권에 가장 생생한 제작 과정과 비행 묘사가 전한다. 다이달로스는 큰 깃털에서 작은 깃털 순으로 판파이프처럼 배열한 뒤 가운데를 실로 묶고 밑동을 밀랍으로 고정해 새 날개의 곡률을 재현했으며, 바다 습기에도 무거워지지 않고 태양 열기에도 녹지 않는 중간 항로를 당부했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '하늘을 나는 쾌감에 취한 이카루스는 아버지를 뒤로하고 점점 더 높이 솟구쳤다. 작열하는 태양열이 깃털을 붙잡던 향긋한 밀랍을 녹이자 날개는 순식간에 풀려 나갔고, 이카루스는 아버지의 이름을 부르며 푸른 바다로 추락했다. 다이달로스는 수면 위에 떠다니는 깃털들을 보고 아들의 죽음을 깨달은 뒤 가까운 섬에 시신을 묻어 주었으며, 이후 그 섬과 바다는 이카리아라 불렸다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '오른쪽 아래 물보라 속 두 다리만 겨우 그려 넣은 브뢰겔의 16세기 회화와 W. H. 오든의 시로 재조명되며 무관심과 인간 한계의 비유로 자리 잡았다. 항공·우주 공학의 경구부터 《키드 이카루스》·《갓 오브 워》 등 게임에서 도전과 추락의 모티프로 자주 쓰인다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — Ovid, Metamorphoses (Daedalus and Icarus)', url: 'https://en.wikisource.org/wiki/Translation:Metamorphoses/Daedalus_and_Icarus' },
        { label: 'Wikimedia Commons — Landscape with the Fall of Icarus', url: 'https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_the_Elder_-_Landscape_with_the_Fall_of_Icarus_-_Brussels,_Royal_Museums_of_Fine_Arts_of_Belgium_-_Google_Arts_%26_Culture.jpg' },
        { label: '위키백과 — 이카루스', url: 'https://ko.wikipedia.org/wiki/%EC%9D%B4%EC%B9%B4%EB%A3%A8%EC%8A%A4' },
        { label: 'Wikipedia — Icarus', url: 'https://en.wikipedia.org/wiki/Icarus' }
      ]
    }
  },
  {
    "id": "hyakki-yagyo",
    "no": 58,
    "nameKo": "백귀야행",
    "nameEn": "HYAKKI YAGYO",
    "nameOrig": "Hyakki Yagyo / 百鬼夜行",
    "region": "east-asia",
    "regionLabel": "JAPAN",
    "caseType": "phenomenon",
    "tags": [
      "일본",
      "유령",
      "괴담"
    ],
    "summary": "한밤중 교토의 빈 거리를 수백의 요괴와 오래된 사물의 정령들이 떼를 지어 행진하며 마주친 자를 화에 빠뜨린다는 일본 민속 현상.",
    "culture": [
      "일본 헤이안·무로마치 귀괴 설화 및 에마키 도상"
    ],
    "origin": {
      "firstRecorded": "헤이안 말기 설화집 《곤자쿠모노가타리슈》·《우지슈이모노가타리》 및 무로마치 《백귀야행 에마키》",
      "culture": "일본 쓰쿠모가미(기물 영혼) 및 음양도 야행 금기 민속",
      "spread": "일본 전역 및 에도 시대 도감 문헌",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "gashadokuro",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "일본 백귀야행 요괴 에마키·도감 계보에서 밤중에 출몰하는 귀괴 전승을 공유함"
      },
      {
        "targetId": "kappa",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "에도 시대 《화도백귀야행》 등 일본 요괴 도감 문헌 계보를 공유함"
      },
      {
        "targetId": "wild-hunt",
        "type": "similar_to",
        "confidence": "probable",
        "note": "한밤중 초자연적 망령·요괴 무리가 떼 지어 지나가며 목격자에게 대면·시선 금기를 강요하는 야행 행렬로 직접 겹침"
      },
      {
        "targetId": "tengu",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "일본 《화도백귀야행》 및 요괴 에마키 계보 속에서 대표적인 산악 야행 요괴 무리 가운데 하나로 자리잡음"
      }
    ],
    "relatedIds": [
      "gashadokuro",
      "kappa",
      "wild-hunt",
      "tengu"
    ],
    "ready": true,
    "red": {
      "image": "media/red/hyakki-yagyo.webp",
      "epigraph": "자정의 행렬 소리가 나면 눈을 감아라.",
      "paragraphs": [
        "0시 14분부터 29분 사이 상점가 방범 카메라 열한 대가 일제히 신호를 잃었다. 유일하게 살아남은 4번 화면 역시 거센 가로 노이즈 틈으로 처마를 메운 수십의 이형 그림자만 번졌다.",
        "야간 관제사는 되감기를 멈추고 전원을 내렸다. 그날 밤 셔터를 올린 상가는 한 곳도 없었다."
      ]
    },
    "blue": {
      "image": "media/blue/hyakki-yagyo.webp",
      "caption": "무로마치 시대 진주안 소장 《백귀야행 에마키》 두루마리 일부 — 쓰쿠모가미와 기이한 요괴 무리의 행진 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "백귀야행(百鬼夜行)은 음력 특정한 날의 한밤중에 온갖 요괴와 기이한 생물들이 무리를 지어 거리를 행진한다는 일본의 민속 현상이다. 부적이나 불경의 힘 없이 정면으로 마주치면 그대로 죽거나 병을 얻는 엄격한 금기로 여겨졌다.",
            "수많은 도깨비와 오래된 가구·기물이 변한 츠쿠모가미들이 북과 피리, 기괴한 웃음소리를 앞세워 줄지어 지나가며, 행렬의 기운을 피하기 위해 문틈이나 대들보에 몸을 숨겨야 한다고 전해진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "헤이안 시대 말기의 《곤자쿠모노가타리슈》와 《우지슈이모노가타리》 등 설화집에서 이미 귀족들이 야간 통행을 삼가고 음양사가 점쳐 준 ‘백귀야행일’을 피하려 애쓴 기록이 전한다. 무로마치 시대에 제작된 《백귀야행 에마키》 두루마리에 이르러서는 100년 넘게 낡은 우산·거문고·솥 등이 요괴로 변한 ‘쓰쿠모가미’ 대열이 춤추며 달리는 독창적 도상으로 정립됐다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "전승에 따르면 백귀야행의 기척은 멀리서 들리는 북과 퉁소 소리, 기괴한 웃음소리로 먼저 알 수 있다. 길에서 행렬을 마주쳤을 때는 다리 밑이나 처마 그늘에 몸을 숨긴 채 눈을 감아야 했으며, 《우지슈이모노가타리》에는 소지하고 있던 불승의 소매 끝 진언과 부적 빛 덕분에 요괴 무리가 “무서운 것이 있다”고 비명을 지르며 물러났다는 일화가 실려 있다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "에도 시대 도리야마 세키엔의 백과 도감을 거쳐 현대 일본 만화·애니메이션의 ‘요괴 총출동’ 구도로 정착했다. 이마 이치코의 만화 《백귀야행》과 영화 《폼포코 너구리 대작전》, 게임 《음양사》·《인왕》 시리즈 등에서 일본 요괴 세계관을 대표하는 사건명으로 널리 쓰인다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikimedia Commons — Hyakki Yagyō Emaki (Shinju-an)",
          "url": "https://commons.wikimedia.org/wiki/File:Hyakki-Yagyo-Emaki_Tsukumogami_1.jpg"
        },
        {
          "label": "위키백과 — 백귀야행",
          "url": "https://ko.wikipedia.org/wiki/%EB%B0%B1%EA%B7%80%EC%95%BC%ED%96%89"
        },
        {
          "label": "Wikipedia — Hyakki Yagyō",
          "url": "https://en.wikipedia.org/wiki/Hyakki_Yagy%C5%8D"
        }
      ]
    },
    "hidden": false,
    "aliases": []
  },
  {
    "id": "wild-hunt",
    "no": 59,
    "nameKo": "와일드 헌트",
    "nameEn": "WILD HUNT",
    "nameOrig": "Wild Hunt / Åsgårdsreien",
    "region": "nordic",
    "regionLabel": "NORDIC",
    "caseType": "phenomenon",
    "tags": [
      "북유럽",
      "유령",
      "괴담"
    ],
    "summary": "폭풍우 몰아치는 겨울 밤하늘을 가르며 죽은 자들의 기마대와 검은 사냥개가 질주해 목격자에게 재앙이나 납치를 부른다는 북·서유럽 폭풍 행렬 현상.",
    "culture": [
      "북유럽·게르만·켈트 민간 폭풍 행렬 전승"
    ],
    "origin": {
      "firstRecorded": "중세 《피터버러 연대기》(1127년) 및 야코프 그림 《독일 신화학》(1835년)",
      "culture": "고대 게르만 오딘/보탄 폭풍 행렬 및 북유럽 오스코레이아(Oskoreia) 민속",
      "spread": "스칸디나비아·독일·브리튼 제도 및 북유럽 전역",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "fenrir",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "북유럽 오딘 신화 및 폭풍 밤의 종말 사냥 무리 모티프를 공유함"
      },
      {
        "targetId": "hyakki-yagyo",
        "type": "similar_to",
        "confidence": "probable",
        "note": "한밤중 초자연적 망령·요괴 무리가 떼 지어 지나가며 목격자에게 대면·시선 금기를 강요하는 야행 행렬로 직접 겹침"
      },
      {
        "targetId": "perchta",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "겨울 폭풍 밤하늘을 가로지르는 영혼 행렬을 이끄는 존재로 와일드 헌트 전승과 깊이 연결됨"
      }
    ],
    "relatedIds": [
      "fenrir",
      "hyakki-yagyo",
      "perchta"
    ],
    "ready": true,
    "red": {
      "image": "media/red/wild-hunt.webp",
      "epigraph": "겨울 폭풍 속 행렬이 지나가면 지상의 문이 흔들린다.",
      "paragraphs": [
        "폭풍이 지나간 고지대 관측소 마당 눈 위에는 말굽 자국 대신 검은 재만 길게 흩어져 있었다. 전날 밤 먹구름층 한복판에서는 지표를 스치듯 저공 비행하는 수십 개의 저고도 반사체 무리가 잡혔다.",
        "벼락이 치던 찰나 야외 화면에 남은 것은 말발굽과 사냥개 울음 같은 굉음 너머로 구름 속에 엉켜 달리는 기수들의 검은 그림자였다."
      ]
    },
    "blue": {
      "image": "media/blue/wild-hunt.webp",
      "caption": "페터 니콜라이 아르보 〈오딘의 와일드 헌트(Åsgårdsreien)〉(1872, 노르웨이 국립미술관 소장) (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "와일드 헌트(Wild Hunt)는 북유럽과 게르만·켈트 민속에서 폭풍우 치는 밤하늘을 가로질러 질주하는 초자연적인 사냥 행렬 현상이다. 전쟁이나 전염병 등 거대한 재앙의 불길한 징조로 전해졌다.",
            "불타는 눈을 번뜩이는 사냥개 떼와 날개 없는 검은 말에 탄 망령·요정·신들의 무리가 뿔피리 소리와 천둥 바람을 몰고 밤하늘을 가르며, 우연히 마주치거나 눈길을 빼앗긴 산 자는 행렬 속으로 끌려간다고 묘사된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "19세기 민속학자 야코프 그림이 《독일 신화학》(1835)에서 ‘사나운 무리(Wütendes Heer)’라는 이름과 함께 북유럽의 폭풍신 보탄(오딘)을 이 행렬의 우두머리로 연결하며 널리 학계에 정립됐다. 노르웨이 민속에서는 ‘오스코레이아(Oskoreia)’ 또는 ‘오스가르스레이엔(아스가르드의 질주)’이라 불렀고, 1127년 영국의 《피터버러 연대기》에도 검은 사냥꾼과 사냥개 떼 목격담이 기록돼 있다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "지역에 따라 선두에 서는 존재는 북유럽의 오딘, 아서왕, 켈트의 구인 압 누드, 혹은 죽은 기사들로 달라진다. 겨울철 성탄 무렵 폭풍이 몰아칠 때 밖을 내다보거나 호각을 불어 행렬을 부르는 것은 금기였으며, 마당에 엎드려 얼굴을 땅에 묻어야만 망령 사냥꾼들의 시선과 납치를 피할 수 있다는 방어 민속이 전한다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "1872년 페터 니콜라이 아르보의 장엄한 유화가 현대 대중문화의 시각적 기준이 됐다. 판타지 소설과 게임 《더 위쳐 3: 와일드 헌트》에서는 차원을 건너와 세계를 얼려 버리는 불길한 유령 기사단으로 핵심 서사를 맡았고, 수많은 헤비메탈 음반과 판타지 작품의 모티프로 활용된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Nasjonalmuseet Oslo — Peter Nicolai Arbo, Åsgårdsreien (1872)",
          "url": "https://www.nasjonalmuseet.no/en/collection/object/NG.M.00258"
        },
        {
          "label": "위키백과 — 와일드 헌트",
          "url": "https://ko.wikipedia.org/wiki/%EC%99%80%EC%9D%BC%EB%93%9C_%ED%97%8C%ED%8A%B8"
        },
        {
          "label": "Wikipedia — Wild Hunt",
          "url": "https://en.wikipedia.org/wiki/Wild_Hunt"
        }
      ]
    }
  },
  {
    id: 'xingtian',
    no: 60,
    nameKo: '형천',
    nameEn: 'XINGTIAN',
    nameOrig: 'Xingtian / 刑天',
    region: 'east-asia',
    regionLabel: 'CHINA',
    caseType: 'entity',
    tags: ['중국', '거인', '괴수'],
    summary: '천제와 겨루다 목이 잘린 뒤에도 양 젖꼭지를 눈으로, 배꼽을 입으로 삼아 방패와 도끼를 휘두르며 계속 싸웠다는 중국 《산해경》의 거인.',
    culture: ['중국 고대 《산해경》 신화 계보'],
    origin: {
      firstRecorded: '선진·한대 지리 신화서 《산해경》 해외서경(海外西經) 및 《회남자》',
      culture: '고대 중국 염제-황제 신화 및 굴하지 않는 저항 정신 서사',
      spread: '중국 전역(도연명 시·곽박 찬 및 명·청대 목판 삽화)',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'taotie', type: 'influenced_by', confidence: 'confirmed', note: '《산해경》·선진 문헌 계보 속에서 머리·몸통이 전복된 기괴 신체 도상(무두/무신)을 공유함' },
      { targetId: 'zhulong', type: 'influenced_by', confidence: 'confirmed', note: '《산해경》 해외경·대황경 계열의 고대 중국 신화 속에서 초자연적 신체 척도와 세계의 원리를 체현한 거대 신격 계보를 공유함' }
    ],
    relatedIds: ['taotie', 'zhulong'],
    ready: true,
    red: {
      image: 'media/red/xingtian.webp',
      epigraph: '머리를 잃은 거인은 가슴의 두 눈으로 도끼를 쥐었다.',
      paragraphs: [
        "야간 종주 중 구조된 등산객은 쫓긴 게 아니라고 했다. 능선 풀숲 한가운데 무언가가 서서 허공을 향해 묵직한 도끼와 방패를 번갈아 휘두르고 있었다는 말만 되풀이했다.",
        "캠코더 마지막 구간에는 조명 너머 목이 없는 거구가 잡혀 있었다. 방패를 든 흉부 한가운데가 가로로 갈라지며 벌어지는 순간, 렌즈가 처박히며 녹화가 끊겼다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Jiang_Yinghao_-_Xingtian.jpg (Public domain)
      image: 'media/blue/xingtian.webp',
      caption: '청대 장응호(蔣應鎬) 판본 《산해경》 목판 삽화 〈형천〉 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '형천(刑天)은 고대 중국 지리·신화서 《산해경》에 실린 머리 없는 거인 신이자 전사다. 최고의 지위를 두고 천제와 싸우다 목을 잃었으나 죽지 않고 끝없는 항전을 이어 간 존재로 전해진다.',
            '잘린 목 대신 가슴의 양 젖꼭지가 두 눈으로 뜨이고 배꼽이 입으로 벌어져 포효하며, 왼손에는 방패, 오른손에는 큰 도끼 간척(干戚)을 쥔 채 춤추듯 싸움을 멈추지 않는 강렬한 형상으로 기록됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘형천(刑天)’이라는 이름은 본래 천제(황제)에게 목 베이는 형벌을 받았다 하여 붙여졌으며, 한대 문헌 《회남자》에서는 ‘형잔지시(형벌로 몸이 상한 시신)’로도 기록된다. 가장 이른 정전 문헌인 《산해경》 해외서경에는 단 몇 줄의 간결하면서도 강렬한 기록으로 남아 후대 시인과 주석가들의 찬탄을 받았다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《산해경》에 따르면 형천은 염제(또는 황제)와 지위를 다투다 천제가 그의 머리를 베어 상양산(常羊之山) 아래에 묻어 버렸다. 그러자 형천은 머리가 묻힌 산을 뒤로한 채 양 젖꼭지를 두 눈으로 삼고 배꼽을 입으로 변형시켜(以乳為目, 以臍為口), 방패와 도끼를 휘두르며 맹렬히 춤추고 싸웠다고 전한다. 진(晉)나라 시인 도연명은 〈독산해경〉에서 정위새와 함께 끝내 뜻을 꺾지 않는 기개의 상징으로 노래했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '도철·사흉과 함께 《산해경》을 대표하는 가장 파격적인 실루엣 덕분에 중국·동아시아 판타지 매체에서 널리 재해석된다. 《여신전생》과 《스마이트》·《페이트》 시리즈 및 무협·선협 게임에서 불굴의 광전사나 머리 없는 거인 보스 몬스터로 꾸준히 등장한다.'
          ]
        }
      ],
      refs: [
        { label: '中國哲學書電子化計劃 — 《산해경》 해외서경(형천)', url: 'https://ctext.org/shan-hai-jing/hai-wai-xi-jing/zh' },
        { label: 'Wikimedia Commons — Jiang Yinghao, Xingtian', url: 'https://commons.wikimedia.org/wiki/File:Jiang_Yinghao_-_Xingtian.jpg' },
        { label: '위키백과 — 형천', url: 'https://ko.wikipedia.org/wiki/%ED%98%95%EC%B2%9C' },
        { label: 'Wikipedia — Xingtian', url: 'https://en.wikipedia.org/wiki/Xingtian' }
      ]
    }
  },
  {
    id: 'apep',
    no: 61,
    nameKo: '아펩',
    nameEn: 'APEP',
    nameOrig: 'Apep / ꜥꜣpp',
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '드래곤'],
    summary: '매일 밤 태양의 배가 지나가는 지하세계를 가로막고 빛을 삼켜 어둠과 혼돈을 부르려 싸웠다는 고대 이집트의 거대한 혼돈 뱀.',
    culture: ['고대 이집트 《암두앗》·《관문의 서》·신왕국 신화'],
    origin: {
      firstRecorded: '중왕국 장례 문헌(《관의 텍스트》) 및 신왕국 《암두앗》·《관문의 서》·〈아펩 타도의 서〉',
      culture: '고대 이집트 마아트(질서) 대 이스페트(혼돈) 이원론 신앙',
      spread: '이집트 전역(왕가의 계곡 무덤 벽화 및 신전 주술 파피루스)',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'ra', type: 'influenced_by', confidence: 'confirmed', note: '《암두앗》·〈아펩 타도의 서〉에서 매일 밤 라의 태양선을 습격해 빛의 질서(마아트)와 맞서는 숙적 관계' },
      { targetId: 'duat', type: 'influenced_by', confidence: 'confirmed', note: '《암두앗》과 《관문의 서》에서 두아트의 12시간 지하 동굴 항로를 항해하는 태양신 라를 혼돈의 뱀 아펩이 매일 밤 습격해 가로막는 직접 무대' },
      { targetId: 'set', type: 'influenced_by', confidence: 'confirmed', note: '매일 밤 태양신 라의 배 선두에서 어둠의 뱀 아펩을 창으로 막아 서던 수호자였으나 후대 아펩과 같은 혼돈·외적 파괴 세력으로 동일시됨' }
    ],
    relatedIds: ['ra', 'duat', 'set'],
    ready: true,
    red: {
      image: 'media/red/apep.webp',
      epigraph: '지평선 아래 어둠의 뱀이 틀 때마다 빛이 흔들렸다.',
      paragraphs: [
        '침수된 지하 수직갱도에서 인양된 잠수 장비의 케이블은 본래의 주황색 대신 빛을 전혀 반사하지 않을 만큼 검게 변색돼 있었다.',
        '통신이 끊기기 직전 수중 화면에서는 강력한 탐조등을 비출수록 부유물과 낡은 갱도 철제 구조물만 하얗게 떠오른 채, 그 측면 뒤편에 똬리를 튼 거대한 윤곽 경계로 빛 자체가 빨려 들며 어둠이 번져 나갔다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Cat_Killing_a_Serpent_MET_eg30.4.1.jpg (CC0 1.0)
      image: 'media/blue/apep.webp',
      caption: '데이르 엘 메디나 인헤르카우 무덤(TT359) 벽화 모사본 — 거대한 고양이 형상의 라(Ra)가 성스러운 나무 아래에서 아펩을 단검으로 베는 장면, 메트로폴리탄 미술관 소장 (CC0 1.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '아펩(Apep, 그리스어 표기 아포피스 Apophis)은 고대 이집트 신화에서 우주 질서(마아트)를 위협하는 원초적 혼돈(이스페트)과 암흑의 화신인 거대한 뱀이다. 신격으로서 숭배받기보다는 매일 밤 태양신 라가 이끄는 태양선을 습격해 세상을 영원한 어둠에 가두려는 파괴적 적으로 묘사됐다.',
            '지하세계 두아트의 물길을 가로막을 만큼 헤아릴 수 없이 길고 칠흑 같은 몸을 똬리 틀고 있으며, 최면을 거는 듯한 굉음과 강물·피를 삼켜 내는 기이한 힘으로 밤마다 태양선의 항해를 위협한다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이집트어 ‘아페프(ꜥꜣpp)’는 ‘기어가는 자’ 또는 ‘거대한 뱀’에서 유래한 것으로 보며, 후대 그리스어로 ‘아포피스’라 불렸다. 고왕국 초기 문헌에는 보이지 않다가 중왕국의 《관의 텍스트》에서 처음 등장한 뒤, 신왕국의 《암두앗》·《관문의 서》와 왕가의 계곡 무덤 벽화에서 거대한 뱀 형상으로 정립됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '신화에 따르면 해가 지고 라의 배가 지하세계 두아트(Duat)를 지날 때마다, 길이를 헤아릴 수 없는 아펩이 모래톱을 가로막고 거대한 똬리로 배를 묶으려 했다. 이때 뱃머리에 탄 세트와 호루스·이시스 등 여러 신들이 창과 마법으로 아펩을 물리치거나, 라 스스로 거대한 야생 고양이 모습으로 변해 단검으로 아펩의 머리를 베어 냈다. 사제들은 신전에서 매일 촛불이나 밀랍 인형으로 아펩을 태우며 태양의 승리를 기원하는 의식을 올렸다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '아포피스라는 이름 덕분에 드라마 《스타게이트 SG-1》의 주적 외계 지배자와 게임 《유희왕》·《스마이트》·《페르소나》 시리즈에 자주 등장한다. 2004년 발견된 실제 지구 위협 소행성 ‘99942 아포피스’ 역시 이 혼돈의 뱀 이름에서 따왔다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikimedia Commons — Cat Killing a Serpent (TT359, MET)', url: 'https://commons.wikimedia.org/wiki/File:Cat_Killing_a_Serpent_MET_eg30.4.1.jpg' },
        { label: 'Internet Archive — E. A. W. Budge, The Gods of the Egyptians (1904)', url: 'https://archive.org/details/cu31924092320518' },
        { label: '위키백과 — 아펩', url: 'https://ko.wikipedia.org/wiki/%EC%95%84%ED%8E%A9' },
        { label: 'Wikipedia — Apophis', url: 'https://en.wikipedia.org/wiki/Apophis' }
      ]
    }
  },
  {
    id: 'yamata-no-orochi',
    no: 62,
    nameKo: '야마타노오로치',
    nameEn: 'YAMATA NO OROCHI',
    nameOrig: 'Yamata no Orochi / 八岐大蛇',
    region: 'east-asia',
    regionLabel: 'JAPAN',
    caseType: 'entity',
    tags: ['일본', '드래곤', '괴수'],
    summary: '여덟 머리와 여덟 꼬리를 끌고 강 범람과 인신 공양을 부르다 스사노오에게 베여 꼬리 속에서 신검을 남겼다는 일본 신화의 거대 뱀.',
    culture: ['일본 고대 《고사기》·《일본서기》 이즈모 신화'],
    origin: {
      firstRecorded: '《고사기》(712년) 상권 및 《일본서기》(720년) 권1 신대(神代) 상',
      culture: '일본 고대 이즈모 수해·제철(다타라) 신화',
      spread: '일본 전역 신토 제의·카구라(신악)·요괴 민속',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'kusanagi', type: 'origin', confidence: 'confirmed', note: '스사노오가 여덟 머리 뱀을 베어 꼬리 속에서 쿠사나기노쓰루기를 꺼낸 직접 원형' },
      { targetId: 'amaterasu', type: 'influenced_by', confidence: 'confirmed', note: '스사노오가 퇴치한 오로치에서 나온 신검을 누이 아마테라스에게 헌상한 동일 기키(記紀) 신화 계보' }
    ],
    relatedIds: ['kusanagi', 'amaterasu'],
    ready: true,
    red: {
      image: 'media/red/yamata-no-orochi.webp',
      epigraph: '강물에서 묵은 술 냄새가 나면 물가엔 발을 들이지 마라.',
      paragraphs: [
        "폭우가 이어진 밤 상류 수위가 두 차례 급등했고, 하류에선 붉은 흙탕물에서 짙은 발효주 악취가 풍긴다는 신고가 잇따랐다. 순찰 대원은 빗물 맺힌 유리 너머로 계곡 건너편을 촬영했다.",
        "잠긴 소나무 숲 안개 위로 검은 뱀 목 여덟 갈래가 제각각 솟아오른 장면이 남았다. 날이 밝은 뒤 모래톱엔 황갈색 점액과 썩은 술 찌꺼기만 거둬들여졌다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:YamataNoOrochi.jpg (Public domain)
      image: 'media/blue/yamata-no-orochi.webp',
      caption: '요슈 치카노부(楊洲周延)의 메이지 시대 우키요에 3매속 〈이즈모국 히노카와 야마타노오로치 퇴치〉 — 술독과 여덟 머리 뱀, 스사노오가 묘사돼 있다 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '야마타노오로치(八岐大蛇)는 일본 고대 신화에서 이즈모 지역 히이(肥) 강 상류에 출몰해 해마다 처녀를 제물로 삼다가 폭풍의 신 스사노오에게 퇴치당한 전설의 큰 뱀이다.',
            '머리 여덟 개와 꼬리 여덟 개를 지녀 여덟 계곡과 여덟 봉우리에 걸칠 만큼 거대하며, 꽈리처럼 붉게 빛나는 눈과 이끼·삼나무·노송나무가 자란 등줄기, 피로 붉게 젖은 배를 지닌 모습으로 《고사기》에 묘사됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘야마타(八岐)’는 여덟 갈래로 나뉜 것을, ‘오로치’는 고대 일본어로 거대한 뱀이나 영물 뱀을 뜻한다. 《고사기》(712)와 《일본서기》(720)에 실려 있으며, 여덟 갈래 강줄기가 범람하던 히이강의 치수(治水) 기억과 아울러 ‘붉은 배’·꼬리 속 철검이 시사하는 고대 이즈모 지역의 사철 제련(다타라 제철) 문화가 신화로 응집된 것으로 해석된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '신화에 따르면 노부부 아시나즈치·테나즈치의 여덟 딸 가운데 일곱 명이 차례로 오로치에게 잡혀먹히고 막내 쿠시나다히메만 남았을 때 하늘에서 내려온 스사노오가 나타났다. 스사노오는 여덟 개의 문마다 독한 술(야시오리노사케)을 담은 큰 통을 두어 오로치가 여덟 머리를 모두 들이켜고 잠든 틈을 타 토막 냈다. 이때 마지막 꼬리를 베자 칼날이 이가 나갈 정도로 단단한 보검 아메노무라쿠모노쓰루기(후일의 쿠사나기노쓰루기)가 나왔고, 스사노오는 이를 아마테라스 오미카미에게 바쳤다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '여덟 머리 거대 용·뱀이라는 강렬한 시각 이미지 덕분에 일본 현대 대중문화에서 가장 빈번히 변주되는 신수다. 게임 《오오카미》의 핵심 보스와 《더 킹 오브 파이터즈》 시리즈의 오로치 일족 서사, 만화 《나루토》의 팔기(八岐) 술법 등 다수 작품이 야마타노오로치의 봉인과 술, 신검 전승을 직접 차용했다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — Nihongi (Book I)', url: 'https://en.wikisource.org/wiki/Nihongi/Book_I' },
        { label: 'Wikimedia Commons — Toyohara Chikanobu, Yamata no Orochi', url: 'https://commons.wikimedia.org/wiki/File:YamataNoOrochi.jpg' },
        { label: '위키백과 — 야마타노오로치', url: 'https://ko.wikipedia.org/wiki/%EC%95%BC%EB%A7%88%ED%83%80%EB%85%B8%EC%98%A4%EB%A1%9C%EC%B9%98' },
        { label: 'Wikipedia — Yamata no Orochi', url: 'https://en.wikipedia.org/wiki/Yamata_no_Orochi' }
      ]
    }
  },
  {
    id: 'quetzalcoatl',
    no: 63,
    nameKo: '케찰코아틀',
    nameEn: 'QUETZALCOATL',
    nameOrig: 'Quetzalcoatl / Quetzalcōātl',
    region: 'americas',
    regionLabel: 'MESOAMERICA',
    caseType: 'entity',
    tags: ['아메리카', '신격', '드래곤'],
    summary: '케찰 새의 초록 깃털을 두른 뱀의 형상으로 바람·새벽별·인류 재창조를 관장하던 메소아메리카의 대표 신격.',
    culture: ['아즈텍·톨텍·마야 등 메소아메리카 신화'],
    origin: {
      firstRecorded: '테오티우아칸 깃털 달린 뱀 신전(기원후 2~3세기) 및 《코덱스 라우드》·《플로렌스 코덱스》',
      culture: '고대 중부 멕시코·메소아메리카 바람·새벽별(금성) 신앙',
      spread: '멕시코 계곡·유카탄(쿠쿨칸)·과테말라 고지대(구쿠마츠) 전역',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'tzitzimime', type: 'influenced_by', confidence: 'confirmed', note: '《플로렌스 코덱스》 등 아즈텍 5대 태양 우주관에서 케찰코아틀이 창조·수호한 현 시대 질서와 일식 종말 때 내려오는 별 악령 치치미메가 직접 대립함' },
      { targetId: 'cipactli', type: 'influenced_by', confidence: 'confirmed', note: '《메시카 연대기》에서 창세신 케찰코아틀과 테스카틀리포카가 협력해 거대 수생 괴물 시파크틀리를 찢어 대지와 하늘을 세우는 직접 창세 서사' },
      { targetId: 'smoking-mirror', type: 'influenced_by', confidence: 'confirmed', note: '톨텍·아즈텍 전승에서 테스카틀리포카가 연기의 거울로 케찰코아틀의 추한 늙은 모습을 비춰 타락·추방시킨 직접적 숙적 매개물' },
      { targetId: 'tezcatlipoca', type: 'influenced_by', confidence: 'confirmed', note: '아즈텍 창조 신화에서 다섯 번의 세계(태양)를 창조하고 파괴하며 대립과 합력을 반복하는 검은/흰 숙명의 쌍신' }
    ],
    relatedIds: ['tzitzimime', 'cipactli', 'smoking-mirror', 'tezcatlipoca'],
    ready: true,
    red: {
      image: 'media/red/quetzalcoatl.webp',
      epigraph: '초록 깃털 뱀이 지나가면 마른 땅에 구름이 열렸다.',
      paragraphs: [
        "새벽별이 밝던 동틀 녘, 가뭄 든 계단식 유적 광장 위로 비구름도 없이 굵은 회오리바람이 내리꽂혔다.",
        "타임랩스 카메라엔 날개 없이 초록 깃털을 두른 거대한 방울뱀이 회오리를 감듯 솟구치는 찰나가 잡혔다. 바람이 멎은 돌계단엔 초록 꽁지깃과 마른 핏자국, 낡은 뼈 조각들이 흩어져 있었다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Quetzalc%C3%B3atl_como_la_serpiente_emplumada_y_el_dios_del_viento_Eh%C3%A9catl,_en_el_folio_19.jpg (Public domain)
      image: 'media/blue/quetzalcoatl.webp',
      caption: '15세기 스페인 정복 이전 그림문서 《코덱스 라우드》(Codex Laud) 19면 — 왼쪽의 깃털 달린 뱀 케찰코아틀과 오른쪽의 바람 신 에헤카틀이 함께 그려져 있다 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '케찰코아틀(Quetzalcōātl)은 아즈텍을 비롯한 메소아메리카 여러 문명이 널리 숭배한 ‘깃털 달린 뱀(Feathered Serpent)’ 신격이다. 바람과 비·새벽별(금성)·학문·달력, 그리고 현세대 인류의 창조와 깊이 연결됐다.',
            '땅을 기는 방울뱀의 몸에 하늘을 나는 에메랄드빛 케찰 새의 화려한 깃털을 두른 신수로 조각되거나, 바람의 신 에헤카틀 양상에서는 새 부리 모양 가면과 고둥 껍데기 가슴 장식을 찬 인간 형상으로 나타난다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '나와틀어 ‘케찰리(quetzalli, 화려한 꼬리 깃털 또는 귀한 케찰 새)’와 ‘코아틀(cōātl, 뱀)’이 합쳐져 ‘귀한 깃털을 지닌 뱀’을 뜻한다. 도상 자체는 테오티우아칸의 ‘깃털 달린 뱀 신전’(3세기경)과 올메크 문화까지 거슬러 올라가며, 마야 문명의 쿠쿨칸(Kukulkan) 및 키체 마야의 구쿠마츠(Qʼuqʼumatz)와 동일한 메소아메리카 원형을 공유한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '아즈텍 창세 신화 〈다섯 개의 태양〉에 따르면, 케찰코아틀은 검은 테스카틀리포카의 경쟁자이자 세계가 멸망한 뒤 지하세계 믹틀란으로 내려가 죽은 자들의 뼈를 가져와 자신의 피를 뿌려 새 인류를 빚어낸 신이었다. 또한 톨텍의 통치자 토필친 케찰코아틀 전설과 맞물려 동쪽 바다로 뗏목을 타고 떠났다가 언젠가 돌아온다는 전승이 스페인 정복기 문헌에 기록되기도 했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '라틴아메리카 신화를 대표하는 상징으로서 《여신전생》·《페이트》 시리즈와 RPG·비디오 게임에서 거대한 깃털 뱀 또는 바람·태양 권능을 지닌 초월적 존재로 자주 등장한다. 멕시코·미국 남부에서 발견된 거대 익룡 케찰코아틀루스(Quetzalcoatlus)의 학명 역시 이 신격의 이름에서 유래했다.'
          ]
        }
      ],
      refs: [
        { label: 'Digital Florentine Codex (Getty) — Book 1 Folio 3r', url: 'https://florentinecodex.getty.edu/en/book/1/folio/3r' },
        { label: 'Wikimedia Commons — Codex Laud Folio 19 (Quetzalcoatl)', url: 'https://commons.wikimedia.org/wiki/File:Quetzalc%C3%B3atl_como_la_serpiente_emplumada_y_el_dios_del_viento_Eh%C3%A9catl,_en_el_folio_19.jpg' },
        { label: '위키백과 — 케찰코아틀', url: 'https://ko.wikipedia.org/wiki/%EC%BC%80%EC%B0%B0%EC%BD%94%EC%95%84%ED%8B%80' },
        { label: 'Wikipedia — Quetzalcóatl', url: 'https://en.wikipedia.org/wiki/Quetzalc%C3%B3atl' }
      ]
    }
  },
  {
    id: 'cerberus',
    no: 64,
    nameKo: '케르베로스',
    nameEn: 'CERBERUS',
    nameOrig: 'Cerberus / Κέρβερος',
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '괴수', '키메라'],
    summary: '죽은 자들이 지하세계에서 빠져나오지 못하도록 세 개의 머리와 뱀 꼬리로 저승 문을 지키던 그리스 신화의 사냥개.',
    culture: ['고대 그리스·로마 신화'],
    origin: {
      firstRecorded: '호메로스 《일리아스》·《오디세이아》 및 헤시오도스 《신통기》(기원전 8~7세기)',
      culture: '고대 그리스 하데스·타르타로스 내세 문지기 전승',
      spread: '그리스·로마 및 중세 단테 《신곡》 지옥편으로 계승',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'medusa', type: 'influenced_by', confidence: 'confirmed', note: '헤시오도스 《신통기》 동일 고대 그리스 저승·괴수 계보를 공유함' },
      { targetId: 'sphinx', type: 'influenced_by', confidence: 'confirmed', note: '헤시오도스 《신통기》 동일 에키드나·튀폰 혈통 계열 괴수 계보를 공유함' },
      { targetId: 'typhon', type: 'influenced_by', confidence: 'confirmed', note: '헤시오도스 《신통기》 등에서 거인 괴수 티폰과 에키드나 사이에서 태어나 저승 관문을 지키는 자손 케르베로스의 직접 혈통 계보' },
      { targetId: 'lake-avernus', type: 'influenced_by', confidence: 'confirmed', note: '베르길리우스 《아에네이스》 제6권에서 아이네이아스가 아베르누스 호수 입구를 거쳐 저승에 내려가 케르베로스를 마주함' }
    ],
    relatedIds: ['medusa', 'sphinx', 'typhon', 'lake-avernus'],
    ready: true,
    red: {
      image: 'media/red/cerberus.webp',
      epigraph: '들어올 땐 꼬리를 쳐도 돌아설 땐 발목을 놓지 않았다.',
      paragraphs: [
        "폐쇄된 탄광 입구의 철제 격자가 바깥쪽으로 꺾여 있었다.",
        "탐사자의 헬멧 영상엔 어둠 속에서 굵은 목 셋에 달린 검은 개 머리들과 살아 움직이는 독사 꼬리가 나란히 고개를 드는 순간이 남았다. 짖는 소리보다 쇠창살을 긁는 발톱 소리가 길었다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Herakles_Kerberos_Louvre_A481.jpg (Public domain)
      image: 'media/blue/cerberus.webp',
      caption: '기원전 510년경 로도스 카메이로스 출토 아티카 흑회식 암포라(루브르 박물관 A481) — 아테나와 헤라클레스 앞에 묶인 케르베로스 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '케르베로스(Cerberus, 그리스어 Κέρβερος)는 그리스 신화에서 저승 신 하데스가 다스리는 지하세계 입구를 지키는 거대한 파수견이다. 들어가는 망자는 반기되 밖으로 도망치려는 자는 결코 놓아 보내지 않았다.',
            '보통 사납게 짖는 세 개의 머리(헤시오도스 문헌에서는 쉰 개)에 살아 꿈틀대는 뱀의 꼬리, 등줄기와 목덜미를 따라 솟은 독사 갈기를 지닌 거대한 검은 개로 묘사되며, 입에서 떨어지는 침이 맹독 풀 투구꽃을 피운다는 전승을 지닌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '가장 이른 문헌은 호메로스 《일리아스》·《오디세이아》에서 ‘하데스의 개’로 언급된 대목이며, 헤시오도스 《신통기》(310~312행)는 괴수 에키드나와 튀폰 사이에서 태어나 ‘청동 목소리를 내는 쉰 개의 머리’를 가졌다고 적었다. 후대 서사와 도기 미술에서 세 개의 머리 도상으로 정립됐으며, 인도유럽어족의 개 형태 저승 수호신(*ḱérberos, ‘얼룩진 자’)에서 유래했다는 비교언어학 가설도 제기된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '산 자 가운데 케르베로스를 통과한 사례는 극소수였다. 오르페우스는 리라 연주로 짐승을 잠재웠고, 프시케와 아이네이아스는 꿀이 섞인 수면 과자를 던져 재웠다. 가장 유명한 일화는 헤라클레스의 열두 번째 과업으로, 하데스의 허락 아래 무기 없이 맨손으로 케르베로스의 목을 제압해 지상으로 끌고 나갔다 돌아온 전승이다. 이때 케르베로스가 지상 햇빛을 보며 흘린 침에서 맹독 식물 투구꽃(아코니툼)이 자라났다고 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '단테의 《신곡》 지옥편(탐식 지옥의 괴수)과 밀턴의 문학을 거쳐 오늘날까지 ‘삼두(三頭) 지옥견’의 원형으로 확고하다. 《해리 포터와 마법사의 돌》의 세 머리 개 ‘플러피’부터 《데빌 메이 크라이》·《하데스》·《갓 오브 워》 등 여러 게임과 판타지 작품에서 저승이나 금역의 문지기로 끊임없이 재등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — Hesiod, Theogony', url: 'https://en.wikisource.org/wiki/Theogony' },
        { label: 'Wikimedia Commons — Herakles & Cerberus (Louvre A481)', url: 'https://commons.wikimedia.org/wiki/File:Herakles_Kerberos_Louvre_A481.jpg' },
        { label: '위키백과 — 케르베로스', url: 'https://ko.wikipedia.org/wiki/%EC%BC%80%EB%A5%B4%EB%B2%A0%EB%A1%9C%EC%8A%A4' },
        { label: 'Wikipedia — Cerberus', url: 'https://en.wikipedia.org/wiki/Cerberus' }
      ]
    }
  },
  {
    "id": "rakshasa",
    "no": 65,
    "nameKo": "라크샤사",
    "nameEn": "RAKSHASA",
    "nameOrig": "Rakshasa / राक्षस",
    "region": "south-asia",
    "regionLabel": "INDIA",
    "caseType": "entity",
    "tags": [
      "인도",
      "악마",
      "변신",
      "괴담"
    ],
    "summary": "밤이 깊어질수록 기력이 치솟으며 사람과 짐승으로 둔갑해 제사를 방해하고 산 자를 덮친다는 인도 신화의 악귀 종족.",
    "culture": [
      "인도 베다·힌두 서사시 및 불교(나찰) 전승"
    ],
    "origin": {
      "firstRecorded": "《리그베다》·《아타르바베다》 및 서사시 《라마야나》·《마하바라타》",
      "culture": "고대 인도 아대륙 밤의 악령·식인 정령 신앙",
      "spread": "남아시아·동남아시아 힌두-불교 문화권(한역 ‘나찰 羅刹’)",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "vetala",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "고대·중세 인도 문헌 및 화장터·야간 악귀 민속권을 공유함"
      },
      {
        "targetId": "yaksha",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "《아타르바베다》와 《라마야나》·《마하바라타》에서 대자연과 광야의 정령·악귀 쌍으로 나란히 대비되며 왕권·혈통 서사를 공유함"
      },
      {
        "targetId": "kali",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "《데비 마하트먀》에서 아수라·락샤사(나찰) 무리와 피가 땅에 닿을 때마다 분열하는 악마 락타비자의 피를 전부 마셔 정화하는 서사 공유"
      }
    ],
    "relatedIds": [
      "vetala",
      "yaksha",
      "kali"
    ],
    "ready": true,
    "red": {
      "image": "media/red/rakshasa.webp",
      "epigraph": "재가 식지 않은 밤엔 누가 먼저 웃는가.",
      "paragraphs": [
        "“재가 덜 식은 밤이면 담장 밖에 키 큰 손님이 서 있소. 말을 걸면 고개부터 뒤로 젖히며 웃더군.” 화장터 관리인이 사직서 여백에 남긴 메모다.",
        "며칠 뒤 시신 훼손 신고로 출동한 순찰 대원의 마지막 화면에도, 연기 낀 담장 위 허공에 두 발이 뜬 검은 인영이 그대로 찍혀 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/rakshasa.webp",
      "caption": "18세기 인도 파하리(만디) 양식 《라마야나》 채색 세밀화 — 라크샤사 왕 라바나가 악귀 대군과 회의를 여는 장면, 보스턴 미술관 소장 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "라크샤사(Rākṣasa, 여성형 라크샤시)는 힌두교와 불교·자이나교 전승에 두루 등장하는 초자연적 존재로, 불교 한역 경전에서는 ‘나찰(羅刹)’로 음역됐다. 주로 밤과 화장터·어두운 숲에 출몰해 제사의식을 훼방 놓고 인간을 해치는 사나운 종족으로 묘사된다.",
            "험상궂은 얼굴과 밖으로 삐죽 솟은 송곳니, 독이 밴 긴 손톱, 붉은 눈을 지닌 거구로 그려지는 한편, 자유자재로 인간이나 미녀로 둔갑하고 공중을 날며 환술을 부리는 힘이 한밤중에 절정에 달한다고 전해진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "산스크리트어 ‘라크샤스(rakṣas)’는 ‘해치다·파괴하다’ 또는 반대로 ‘경계하며 지키다(rakṣ-)’에서 유래했다는 설이 공존하며, 브라흐마가 태초의 물을 지키기 위해 빚어낸 존재 가운데 굶주림으로 서로를 물려 한 무리가 라크샤사가 되었다는 설화가 《비슈누 푸라나》 등에 전한다. 《리그베다》에서부터 밤에 활동하며 새나 개 모습으로 변신하는 위험한 영적 존재로 기록됐다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "대서사시 《라마야나》는 랑카 섬의 열 머리 왕 라바나와 거인 동생 쿰바카르나, 황금 사슴으로 변해 라마와 시타를 유인한 마리차 등 수많은 라크샤사의 변신술과 무력을 집대성했다. 이들은 해가 진 뒤 자정에 가장 강해지며, 독이 묻은 손톱과 뾰족한 송곳니, 공중 비행 능력과 환술을 부리는 반면 새벽빛과 맹렬한 신성 의례에는 약한 것으로 그려진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "서구 판타지 《던전 앤 드래곤》에서 호랑이 머리와 거꾸로 꺾인 손바닥을 지닌 지능적 환술 악마로 정립되며 전 세계 RPG에 퍼졌고, 드라마 《수퍼내추럴》이나 《여신전생》·《파스모포비아》 같은 게임·호러 매체에서도 변신과 기만으로 사냥하는 괴이로 등장한다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikisource — The Ramayana",
          "url": "https://en.wikisource.org/wiki/The_Ramayana"
        },
        {
          "label": "Project Gutenberg — The Rámáyan of Válmíki (Griffith)",
          "url": "https://www.gutenberg.org/ebooks/24869"
        },
        {
          "label": "Wikimedia Commons — Ravana and the Rakshasas (MFA Boston)",
          "url": "https://commons.wikimedia.org/wiki/File:Army_of_ravana.jpg"
        },
        {
          "label": "위키백과 — 라크샤사",
          "url": "https://ko.wikipedia.org/wiki/%EB%9D%BC%ED%81%AC%EC%83%A4%EC%82%AC"
        }
      ]
    },
    "hidden": false,
    "aliases": []
  },
  {
    id: 'rahu',
    no: 66,
    nameKo: '라후',
    nameEn: 'RAHU',
    nameOrig: 'Rahu / राहु',
    region: 'south-asia',
    regionLabel: 'INDIA',
    caseType: 'entity',
    tags: ['인도', '신격'],
    summary: '불멸의 감로수를 훔쳐 마시다 목이 잘린 뒤에도 허공을 떠돌며 해와 달을 삼켜 일식·월식을 일으킨다는 그림자 존재.',
    culture: ['인도 힌두·베다 천문학(나바그라하) 및 불교(나후라) 전승'],
    origin: {
      firstRecorded: '《아타르바베다》·《마하바라타》 아디파르바(유해 교반 설화)',
      culture: '고대 인도 일식·월식 천문 신화 및 나바그라하(아홉 행성) 신앙',
      spread: '인도 전역 및 티베트·동아시아 불교 천문(나후성 羅睺星)',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'garuda', type: 'influenced_by', confidence: 'confirmed', note: '《마하바라타》 아디파르바 동일 불멸 감로수(암리타) 쟁탈 서사에 함께 등장함' },
      { targetId: 'naga', type: 'influenced_by', confidence: 'confirmed', note: '《마하바라타》 유해(乳海) 교반과 암리타 서사 계보를 공유함' },
      { targetId: 'asura', type: 'influenced_by', confidence: 'confirmed', note: '《마하바라타》 유해(乳海) 교반과 힌두 푸라나 신화에서 아수라 일족의 일원인 라후가 데바들의 감로수를 몰래 훔쳐 마시며 영원한 대립을 이어 감' }
    ],
    relatedIds: ['garuda', 'naga', 'asura'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/rahu.webp',
      epigraph: '목 없는 머리가 해와 달을 입에 가두었다.',
      paragraphs: [
        '천문대 개기월식 고속 관측 망원경 카메라에 예고 시각보다 먼저 붉은 달을 통째로 삼키듯 덮쳐 온 거대한 이빨 모양 암흑이 잡혔다. 감광 필터가 과부하를 일으키는 사이 달빛은 잘린 목 단면처럼 일그러진 어둠 속으로 완전히 사라졌으나, 채 십 초도 지나지 않아 끊긴 목 아래쪽 빈 허공으로 붉은 광채가 찢기듯 토해져 나오며 관측 기록이 끊겼다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Rahu,_one_of_the_heavenly_bodies_of_the_astrology_of_India.jpg (CC BY-SA 4.0)
      image: 'media/blue/rahu.webp',
      caption: '13세기 인도 오디샤(Orissa) 석조 부조의 라후 상 — 양손에 초승달·그믐달을 쥔 반신(半身) 형상, 대영박물관 소장 (1951.7-20.2, CC BY-SA 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '라후(Rāhu)는 힌두교 신화와 인도 점성술(나바그라하)에서 일식과 월식을 일으킨다고 여겨지는 어둠의 천체 존재다.',
            '불멸의 감로수 암리타를 몰래 마시다 비슈누의 원반에 목이 베여 몸통(케투)과 분리된 채 머리만 남아 하늘을 떠돌며, 주기적으로 해와 달을 삼키려 하지만 잘린 목 아래로 빠져나가 식(蝕)이 잠시 뒤 끝난다고 설명된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '산스크리트어 ‘라후’는 ‘붙잡는 자·가리는 자’라는 어근(rabh-)과 연결되며, 일식·월식을 일으키는 마귀 스바르바누(Svarbhānu)에서 출발했다. 《마하바라타》 아디파르바와 푸라나 문헌의 ‘우유 바다(유해) 휘젓기’ 대목에서 스바르바누의 목이 잘려 머리가 라후, 뱀 꼬리 몸통이 케투로 나뉘는 기원이 완성됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '신들과 아수라들이 젖의 바다를 저어 불멸의 감로수(암리타)를 얻었을 때, 라후는 신으로 변장해 몰래 암리타를 들이켰다. 이를 지켜보던 태양신 수리야와 달의 신 찬드라가 비슈누에게 고하자 비슈누가 원반 무기(수다르샤나 차크라)를 던져 라후의 목을 베어 버렸다. 그러나 암리타가 이미 목구멍에 닿았기에 불멸이 된 머리는 죽지 않았고, 원한을 품은 채 주기적으로 해와 달을 삼키려 쫓아다니나 목이 잘려 있어 입으로 삼켜도 아래로 빠져나가기 때문에 식(蝕)이 영구히 이어지지 못한다고 설명된다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '불교를 거쳐 동아시아에 전해진 뒤 ‘나후(羅睺)’ 또는 구요성(九曜星) 중 ‘라후성’이라는 흉성 이름으로 자리 잡았다. 현대 창작물에서는 《그랑블루 판타지》와 인도·아시아 배경 판타지, 《나루토》 등에서 일식·어둠을 부르거나 빛을 삼키는 그림자 괴수·천체 술법의 모티프로 쓰인다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — Mahabharata Book 1, Adi Parva Section XIX', url: 'https://en.wikisource.org/wiki/The_Mahabharata/Book_1:_Adi_Parva/Section_XIX' },
        { label: 'Wikimedia Commons — Rahu Relief (British Museum 1951.7-20.2)', url: 'https://commons.wikimedia.org/wiki/File:Rahu,_one_of_the_heavenly_bodies_of_the_astrology_of_India.jpg' },
        { label: '위키백과 — 라후', url: 'https://ko.wikipedia.org/wiki/%EB%9D%BC%ED%9B%84' },
        { label: 'Wikipedia — Rahu', url: 'https://en.wikipedia.org/wiki/Rahu' }
      ]
    }
  },
  {
    id: 'will-o-the-wisp',
    no: 67,
    nameKo: '윌 오 더 위습',
    nameEn: 'WILL-O\'-THE-WISP',
    nameOrig: 'Will-o\'-the-Wisp / Ignis Fatuus',
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'phenomenon',
    tags: ['유럽', '유령', '괴담'],
    summary: '밤안개 낀 늪과 황무지 위를 떠돌며 등불인 척 행인을 유인해 수렁 속으로 끌어들이는 유럽 민속의 도깨비불 현상.',
    culture: ['영국·독일·북서유럽 민간 전승'],
    origin: {
      firstRecorded: '중세 라틴어 자연지 문헌(이그니스 파투우스, 16세기 이후 기록) 및 17세기 영국 민속 문헌',
      culture: '유럽 늪지대 유령 등불(도깨비불) 민속 및 연소 가스 자연 현상',
      spread: '영국·독일(이르리히트)·스칸디나비아·북미 전역 민속',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/will-o-the-wisp.webp',
      epigraph: '등불을 쫓은 발끝에서 늪이 입을 벌렸다.',
      paragraphs: [
        '늪지 생태 모니터링용 야간 트레일캠이 바람 한 점 없는 습지 수면 위를 떠도는 청백색 발광체 여럿을 잡아냈다. 주변 기온이 영하권으로 떨어지는데도 렌즈 속 불빛들은 마치 누군가 손에 쥔 랜턴처럼 탐방로를 벗어나 깊은 수렁 쪽으로 천천히 멀어졌고, 뒤따른 수색대의 장화만 진흙 턱에 꽂힌 채 회수됐다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Arnold_B%C3%B6cklin_-_Das_Irrlicht_-1882.jpeg (Public domain)
      image: 'media/blue/will-o-the-wisp.webp',
      caption: '아르놀트 뵈클린 작(1862/1882) 〈도깨비불(Das Irrlicht)〉 — 어두운 숲과 습지 가장자리에서 여행자를 유인하는 희미한 빛, 게오르크 셰퍼 미술관 소장 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '윌 오 더 위습(Will-o\'-the-wisp)은 밤에 늪이나 이탄지·공동묘지 위를 낮게 떠돌며 길손을 헷갈리게 만드는 푸르스름한 발광 현상과 그에 얽힌 유럽 민속이다.',
            '‘어리석은 불(이그니스 파투우스)’로도 불리며, 쫓아가려 할수록 멀어지며 안전한 길을 벗어나 깊은 늪으로 유인하고 이름을 부르거나 욕하면 눈앞까지 덮친다는 금기가 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘위습(wisp)’은 옛날 길 안내용 횃불로 묶어 쓰던 마른 짚단이나 막대기를 뜻하며, ‘등불 든 윌(Will of the torch)’이라는 의인화 명칭이 17세기 영국에서 정착했다. 독일에서는 ‘미혹하는 빛’이라는 뜻의 ‘이르리히트(Irrlicht)’, 프랑스에서는 ‘푀 폴레(feu follet)’라 불렀으며, 자연과학적으로는 늪 밑바닥의 유기물 부패로 발생한 메탄·포스핀(PH₃) 가스가 공기 중에서 자연 발화하는 냉광(냉불) 현상으로 설명되곤 한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '민담에서는 생전 죄를 지어 천국에도 지옥에도 가지 못한 ‘대장장이 윌(또는 잭)’이 악마에게서 받은 석탄 불씨 하나를 순무 속에 담아 영원히 늪을 헤매는 이야기(할로윈 잭 오 랜턴 기원담의 일부)나, 세례받지 못한 영혼·장난기 많은 요정이 등불을 흔들어 길손을 조난시키는 전설로 변주됐다. 이 빛을 보고 이름을 부르거나 욕하면 불꽃이 코앞까지 덮친다는 금기도 함께 전해졌다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '한국어의 ‘도깨비불’과 번역어로 자주 대응되며, 판타지와 게임에서 빠지지 않는 유령 불꽃 원형이 됐다. 픽사 애니메이션 《메리다와 마법의 숲》에서 주인공을 운명의 장소로 안내하는 푸른 불빛, 《포켓몬스터》의 기술 ‘도깨비불’, 《엘더 스크롤》과 《던전 앤 드래곤》의 늪지 몬스터로 널리 차용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikimedia Commons — Arnold Böcklin, Das Irrlicht', url: 'https://commons.wikimedia.org/wiki/File:Arnold_B%C3%B6cklin_-_Das_Irrlicht_-1882.jpeg' },
        { label: '위키백과 — 도깨비불', url: 'https://ko.wikipedia.org/wiki/%EB%8F%84%EA%B9%A8%EB%B9%84%EB%B6%88' },
        { label: 'Wikipedia — Will-o\'-the-wisp', url: 'https://en.wikipedia.org/wiki/Will-o%27-the-wisp' }
      ]
    }
  },
  {
    id: 'labyrinth',
    no: 68,
    nameKo: '크노소스 미궁',
    nameEn: 'LABYRINTH',
    nameOrig: 'Labyrinth / Λαβύρινθος',
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'site',
    tags: ['그리스'],
    summary: '반우반인 괴물 미노타우로스를 가두기 위해 장인 다이달로스가 한 번 들어가면 빠져나올 수 없게 지었다는 크레타의 미궁.',
    culture: ['고대 크레타·그리스 신화'],
    origin: {
      firstRecorded: '헤로도토스 《역사》·아폴로도로스 《비블리오테케》·오비디우스 《변신 이야기》 제8권',
      culture: '고대 크레타 미노스 문명(크노소스 궁전) 기억 및 그리스 영웅 신화',
      spread: '그리스·로마 모자이크, 중세 성당 바닥 문양 및 전 세계 미로 상징',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'wings-of-icarus', type: 'influenced_by', confidence: 'confirmed', note: '다이달로스가 크레타 왕 미노스의 명으로 미궁을 짓고, 그 감금에서 탈출하려 밀랍 날개를 만든 동일 크레타 서사' },
      { targetId: 'minotaur', type: 'influenced_by', confidence: 'confirmed', note: '다이달로스가 황소 머리 괴수 미노타우로스를 영원히 가두기 위해 크노소스 궁전 아래 축조한 미궁과 직접 맞물린 핵심 서사' }
    ],
    relatedIds: ['wings-of-icarus', 'minotaur'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/labyrinth.webp',
      epigraph: '실타래 없이 들어간 발걸음은 나오지 못했다.',
      paragraphs: [
        '고대 석조 유적 하부 동굴을 탐사하던 지중 투과 레이더와 원격 주행 로봇이 설계도상 존재하지 않는 직각 복도 층위를 찾아냈다. 좁은 석벽 틈새로 기어든 내시경 카메라가 칠흑 같은 모퉁이를 돌 때마다 자이로 센서가 방향을 잃고 맴돌았으며, 바닥에 끊어진 붉은 실타래 올처럼 낡은 섬유 조각 앞에서 육중한 콧김 소리가 잡힌 직후 교신이 끊겼다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Knosos_-_330-300_BC_-_silver_stater_-_head_of_Ariadne_-_labyrinth_-_Berlin_MK_AM.jpg (CC BY-SA 4.0)
      image: 'media/blue/labyrinth.webp',
      caption: '기원전 330~300년경 크레타 크노소스에서 발행된 은화 스타테르 뒷면 — 정사각 미궁 도안이 새겨져 있다, 베를린 화폐박물관 소장 (CC BY-SA 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '크노소스 미궁(라비린토스)은 그리스 신화에서 크레타 왕 미노스가 괴물 미노타우로스를 가두기 위해 장인 다이달로스에게 지어 올리게 한 거대한 건축물이다.',
            '한 번 들어가면 방향 감각을 완전히 잃고 영원히 출구를 찾을 수 없도록 얽힌 복잡다단한 회랑 구조를 지녀, 이후 모든 ‘미로(labyrinth)’ 개념의 직접적 기원이 됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '그리스어 ‘라비린토스’는 미노아 문명의 의식용 쌍날 도끼를 뜻하는 ‘라브리스(labrys)’와 연관되어 ‘양날 도끼의 집’ 곧 크노소스 궁전의 복잡한 다실 구조를 가리켰다는 설이 유력하다. 고대 크노소스 도시 국가가 발행한 은화 뒷면에는 이미 기원전 5~4세기부터 정교한 미궁 도안이 도시 문장으로 새겨졌으며, 20세기 초 아서 에번스가 발굴한 실제 크노소스 궁전의 방대한 다층 회랑이 신화 형성에 영향을 준 것으로 평가된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '아테네는 해마다 소년·소녀 열네 명을 크레타로 보내 미궁 속 미노타우로스에게 바쳐야 했다. 왕자 테세우스가 공주 아리아드네의 도움으로 붉은 실타래(아리아드네의 실)를 문설주에 매고 안으로 들어가 괴물을 쓰러뜨린 뒤 실을 되감아 탈출하자, 미노스 왕은 비밀이 새어 나간 책임을 물어 설계자 다이달로스와 아들 이카루스를 미궁(또는 높은 탑)에 가뒀고, 두 사람은 새 깃털과 밀랍 날개를 만들어 탈출을 시도했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '끝없이 꺾이는 지하 회랑과 중심부의 괴수라는 공간 구조는 현대 서스펜스·던전 크롤러 장르의 원형이 됐다. 호르헤 루이스 보르헤스의 소설부터 영화 《판의 미로》·《라비린스》, 소설 《퍼시 잭슨》 시리즈, 그리고 게임 《울트라킬》·《페르소나》 등의 ‘미궁/던전’ 설정 전반에 깊은 영향을 미쳤다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — Ovid, Metamorphoses (Daedalus & Labyrinth)', url: 'https://en.wikisource.org/wiki/Translation:Metamorphoses/Daedalus_and_Icarus' },
        { label: 'Wikimedia Commons — Silver Stater of Knossos (Berlin MK)', url: 'https://commons.wikimedia.org/wiki/File:Knosos_-_330-300_BC_-_silver_stater_-_head_of_Ariadne_-_labyrinth_-_Berlin_MK_AM.jpg' },
        { label: '위키백과 — 라비린토스', url: 'https://ko.wikipedia.org/wiki/%EB%9D%BC%EB%B9%84%EB%A6%B0%ED%86%A0%EC%8A%A4' },
        { label: 'Wikipedia — Labyrinth', url: 'https://en.wikipedia.org/wiki/Labyrinth' }
      ]
    }
  },
  {
    id: 'atlantis',
    no: 69,
    nameKo: '아틀란티스',
    nameEn: 'ATLANTIS',
    nameOrig: 'Atlantis / Ἀτλαντὶς νῆσος',
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'remnant',
    tags: ['그리스'],
    summary: '동심원 운하와 오리할콘 성벽을 두른 채 번영하다 오만에 빠져 하룻밤 지진 끝에 대양 밑으로 가라앉았다는 전설의 섬.',
    culture: ['고대 그리스 플라톤 문헌 및 근현대 해양 전승'],
    origin: {
      firstRecorded: '플라톤 대화편 《티마이오스》·《크리티아스》(기원전 360년경)',
      culture: '고대 그리스 철학·정치 우화(미노아 테라/산토리니 분화 기억 반영설)',
      spread: '헬레니즘·르네상스(베이컨·키르허) 및 근대 해저 문명 전설',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/atlantis.webp',
      epigraph: '성벽을 두른 섬이 하룻밤 만에 가라앉았다.',
      paragraphs: [
        '해저 평원 수천 미터 아래를 훑던 음향 측심기가 자연 지질로는 설명할 수 없는 삼중 동심원 성벽과 수로를 포착했다. 무인 잠수정 조명 아래 모서리가 깎인 돌기둥과 산화된 구리빛 금속 판재 틈새만 스친 순간, 수중 마이크에 규칙적인 금속 종소리와 수압을 거스르는 거대한 배수음·군중의 웅성거림이 동시에 찍힌 뒤 진흙 기둥에 렌즈가 덮였다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Atlantis_Kircher_Mundus_subterraneus_1678.jpg (Public domain)
      image: 'media/blue/atlantis.webp',
      caption: '아타나시우스 키르허 《지하세계》(Mundus Subterraneus, 1664/1678)에 실린 아틀란티스 지도 동판화 — 이베리아·아프리카와 아메리카 사이의 거대한 섬으로 그려져 있다 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '아틀란티스(Atlantis)는 고대 그리스 철학자 플라톤의 저작 《티마이오스》와 《크리티아스》에 처음 등장하는 전설의 섬 대륙이다. 오만과 탐욕 끝에 하룻밤 지진과 대홍수로 바다 깊숙이 침몰했다고 기록됐다.',
            '동심원 형태의 물과 육지 고리 세 겹·두 겹으로 설계된 계획도시와 청동·주석·붉은 금속 오리할콘으로 덮인 성벽 구조를 지녔던 해양 문명 유적으로 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘아틀라스의 섬(Atlantis nesos)’이라는 뜻으로, 바다 신 포세이돈이 인간 여인 클레이토와의 사이에서 낳은 열 아들 중 맏이 아틀라스의 이름에서 비롯했다. 현대 고전학계와 고고학계에서는 플라톤이 이상 국가 아테네의 도덕적 우월성을 대비시키기 위해 지어낸 정치적 우화로 보는 견해가 지배적이지만, 청동기 시대 미노아 문명과 테라(산토리니) 화산 대폭발의 기억이 이집트 기록을 거쳐 투영됐을 가능성도 꾸준히 논의된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《크리티아스》의 묘사에 따르면 아틀란티스의 수도는 포세이돈이 언덕 주위를 물과 육지의 고리로 세 겹·두 겹씩 동심원 형태로 둘러 만든 거대 계획도시였다. 성벽은 바깥부터 청동·주석, 그리고 불처럼 붉게 빛나는 미지의 금속 ‘오리할콘(orichalcum)’으로 도금돼 있었다. 그러나 신의 혈통이 옅어지고 정복욕이 커지자 제우스가 징벌을 결정한 대목 직후 플라톤의 대화편이 미완으로 끊기면서 수세기에 걸친 탐험과 상상을 낳았다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '19세기 이그나티우스 도넬리의 저작 이후 실존 잃어버린 초고대 문명의 대명사가 되었고, 쥘 베른 《해저 2만리》의 네모 선장이 잠수함으로 방문하는 장면을 필두로 디즈니 《아틀란티스: 잃어버린 제국》, 《아쿠아맨》, 《유희왕》·《어쌔신 크리드 오디세이》 등 수많은 작품에서 해저 유적·초문명의 원형으로 활용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — Plato, Timaeus (Jowett)', url: 'https://en.wikisource.org/wiki/Timaeus_(Jowett)' },
        { label: 'Wikisource — Plato, Critias (Jowett)', url: 'https://en.wikisource.org/wiki/Critias_(Jowett)' },
        { label: 'Wikimedia Commons — Athanasius Kircher, Map of Atlantis (1678)', url: 'https://commons.wikimedia.org/wiki/File:Atlantis_Kircher_Mundus_subterraneus_1678.jpg' },
        { label: '위키백과 — 아틀란티스', url: 'https://ko.wikipedia.org/wiki/%EC%95%84%ED%8B%80%EB%9E%80%ED%8B%B0%EC%8A%A4' }
      ]
    }
  },
  {
    "id": "eye-of-horus",
    "no": 70,
    "nameKo": "호루스의 눈",
    "nameEn": "EYE OF HORUS",
    "nameOrig": "Eye of Horus / wḏꜣt",
    "region": "egypt",
    "regionLabel": "EGYPT",
    "caseType": "artifact",
    "tags": [
      "이집트",
      "유물"
    ],
    "summary": "세트와의 혈투 중 여섯 조각으로 찢겼으나 토트의 치유로 온전해진 뒤 산 자와 망자를 지키는 호부가 된 고대 이집트의 신성한 눈.",
    "culture": [
      "고대 이집트 장례·호부 신앙"
    ],
    "origin": {
      "firstRecorded": "고왕국 《피라미드 텍스트》 및 신왕국 《사자의 서》·각종 파이앙스 우제트 호부",
      "culture": "고대 이집트 호루스·오시리스 재생 신앙 및 수호 부적 전통",
      "spread": "이집트 전역 무덤 부장품·지중해 항해선 뱃머리 문양",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "ra",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "고대 이집트 태양신 라의 눈과 호루스의 우제트 눈 신화가 밀접히 연결됨"
      },
      {
        "targetId": "anubis",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "《사자의 서》와 미라 장례 봉인 의례에서 망자를 수호하는 핵심 부적·신앙 맥락을 공유함"
      },
      {
        "targetId": "book-of-thoth",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "고대 이집트 《사자의 서》와 내세 마법 문헌에서 토트가 부서진 호루스의 눈을 치유·복원하고 신성 문자의 권능을 주관하는 신앙권을 공유함"
      },
      {
        "targetId": "sekhmet",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "고대 이집트 〈인류 파멸의 서〉 등에서 태양신 라의 분노한 ‘라의 눈(Eye of Ra)’ 화신으로서 호루스·우제트 눈 수호·파괴 신화권을 공유함"
      }
    ],
    "relatedIds": [
      "ra",
      "anubis",
      "book-of-thoth",
      "sekhmet"
    ],
    "ready": true,
    "hidden": true,
    "red": {
      "image": "media/red/eye-of-horus.webp",
      "epigraph": "맞춰진 왼쪽 눈이 산 자와 망자를 지켜본다.",
      "paragraphs": [
        "고고학 수장고의 야간 보안 CCTV 화면에서 유리 진열장 속 청록빛 도자기 눈 부적 위로 적외선 센서가 닿은 순간 모니터 좌측 프레임만 기하학적인 여섯 조각으로 쪼개지며 어긋났다. 비상 확인차 수장고 문턱을 넘은 당직 요원은 복도 바디캠에 “왼쪽 눈앞이 여섯 틈으로 갈라져 보이지 않는다”는 외마디만 남긴 채 주저앉았다."
      ]
    },
    "blue": {
      "image": "media/blue/eye-of-horus.webp",
      "caption": "고대 이집트 제3중간기~후기 왕조 청록 파이앙스 우제트(호루스의 눈) 호부, 메트로폴리탄 미술관 소장 (26.7.1032, CC0 1.0)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "호루스의 눈(우제트 Wedjat, 𓂀)은 매의 머리를 한 하늘의 신 호루스의 왼쪽 눈을 형상화한 고대 이집트 최대의 수호·치유 부적이다.",
            "눈썹과 눈동자 아래로 매의 뺨 무늬와 눈물방울 장식이 더해진 도상을 지녔으며, 사악한 기운을 물리치고 상처를 회복시키며 미라의 절개 부위와 망자의 육신을 온전히 지키는 호부로 쓰였다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "이집트어 ‘우제트(wḏꜣt)’는 ‘온전한 것·건강한 것·치유된 것’을 뜻한다. 《피라미드 텍스트》에서 호루스가 사막과 혼돈의 신 세트와 왕좌를 두고 싸우다 왼쪽 눈을 잃거나 여섯 조각으로 찢겼으나, 지혜의 신 토트가 조각을 모아 다시 맞춰주어 온전해졌다는 신화에서 유래했다. 또한 눈의 각 부위가 1/2, 1/4, 1/8, 1/16, 1/32, 1/64(합 63/64) 분수를 나타낸다는 고대 이집트 곡물 계량 단위의 상징으로도 널리 해석됐다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "치유된 호루스의 눈은 호루스가 죽은 아버지 오시리스에게 바쳐 내세의 생명을 되살린 제물로 여겨졌다. 그 때문에 이집트인들은 미라의 복부 절개 부위 위에 금속·파이앙스 우제트 판을 덮어 썩지 않기를 기원했고, 목관 바깥면과 배의 뱃머리에 두 눈을 그려 망자와 항해자가 앞길을 볼 수 있게 했다. 태양과 결합된 오른쪽 눈은 ‘라의 눈’과 종종 짝을 이뤄 적을 불태우는 권능으로 묘사됐다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "지중해 선박의 이물 눈 장식과 서양 오컬트·미스터리 도상의 핵심 상징으로 살아남았다. 만화·애니메이션 《유희왕》의 ‘천년 아이템’과 어둠의 게임 서사를 비롯해, 《문 나이트》·《어쌔신 크리드 오리진》·《오버워치》 등 이집트 신화 모티프를 다루는 현대 매체에서 감시와 초자연적 각성의 유물로 빠짐없이 등장한다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikimedia Commons — Wedjat Eye Amulet (MET 26.7.1032)",
          "url": "https://commons.wikimedia.org/wiki/File:Wedjat_Eye_Amulet_MET_26.7.1032_EGDP011735.jpg"
        },
        {
          "label": "위키백과 — 호루스의 눈",
          "url": "https://ko.wikipedia.org/wiki/%ED%98%B8%EB%A3%A8%EC%8A%A4%EC%9D%98_%EB%88%88"
        },
        {
          "label": "Wikipedia — Eye of Horus",
          "url": "https://en.wikipedia.org/wiki/Eye_of_Horus"
        }
      ]
    }
  },
  {
    id: 'mjolnir',
    no: 71,
    nameKo: '묠니르',
    nameEn: 'MJOLNIR',
    nameOrig: 'Mjolnir / Mjǫllnir',
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'artifact',
    tags: ['북유럽', '유물'],
    summary: '난쟁이 장인이 벼려낸 짧은 자루의 천둥 망치로, 목표를 부순 뒤 주인의 손으로 되돌아와 아스가르드와 미드가르드를 지켰다는 북유럽 신화의 신기.',
    culture: ['북유럽·노르드 에다(Edda) 신화 및 바이킹 시대 호부'],
    origin: {
      firstRecorded: '《고 에다》 〈스림의 노래〉·〈바프스루드니르가 말하기를〉 및 《산문 에다》 〈시어법〉(약 1220년)',
      culture: '게르만·노르드 천둥신 토르 신앙 및 스칸디나비아 은제 망치 펜던트 전통',
      spread: '아이슬란드·스칸디나비아·영국 데인로(Danelaw) 등 바이킹 문화권 전역',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'jormungandr', type: 'influenced_by', confidence: 'confirmed', note: '《고 에다》·《산문 에다》에서 토르가 묠니르를 휘둘러 요르문간드와 라그나로크까지 격돌하는 직접 대립 숙적 무기' },
      { targetId: 'ymir', type: 'influenced_by', confidence: 'confirmed', note: '《산문 에다》 서리 거인들을 타도하고 북유럽 세계 질서를 지키는 동일 에다 계보를 공유함' }
    ],
    relatedIds: ['jormungandr', 'ymir'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/mjolnir.webp',
      epigraph: '번개를 가른 망치는 어김없이 손으로 돌아왔다.',
      paragraphs: [
        '고위도 고원 지대의 낙뢰 감시 고속 카메라가 마른하늘 한 점에 수십 차례 연속 내리꽂힌 이상 방전 지점을 촬영했다. 현장 드론 카메라가 유리질로 녹아내린 분화구 틈새를 비추자 인력으로 도저히 들 수 없을 만큼 거대하고 묵직한 단조 쇠망치 머리가 암반을 찢고 드러났고, 동시에 폭주한 정전기가 드론 회로를 태우며 일대 나침반을 전부 마비시켰다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Torshammare_fr_Sk%C3%A5ne_(KVHoA_Akademiens_M%C3%A5nadsblad_1895_s102_fig82)_vit_bakgr.jpg (Public domain)
      image: 'media/blue/mjolnir.webp',
      caption: '스웨덴 스코네(Skåne) 출토 바이킹 시대 은제 세공 묠니르 펜던트(스톡홀름 스웨덴 역사박물관 SHM 9822:810)의 1895년 목판 도판 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '묠니르(Mjǫllnir)는 북유럽 신화의 천둥과 폭풍의 신 토르가 지닌 무쇠 망치다. 신들과 인간의 세계를 거인과 괴수로부터 지키는 최강의 무기이자 축복의 의례 도구로 숭배됐다.',
            '난쟁이 장인이 벼려 내던 중 파리의 방해로 자루가 유독 짧게 완성되었으나, 어떤 방패도 부수며 던진 뒤에는 부메랑처럼 반드시 주인의 손으로 되돌아오는 권능을 지녔다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 노르드어 ‘묠니르(Mjǫllnir)’는 ‘부수는 자·분쇄자’ 또는 번개의 섬광(‘빛나는 것’)과 어원이 닿아 있는 것으로 해석된다. 《산문 에다》 〈시어법〉에 따르면 로키의 계략으로 시프의 황금 머리카락을 되갚아야 했을 때, 난쟁이 대장장이 브로크와 에이트리가 목숨을 건 내기 끝에 쇠망치를 벼려냈으나 파리(로키의 변신)가 풀무질하던 브로크의 눈꺼풀을 물어 자루가 유독 짧게 완성됐다고 기록됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '묠니르는 파괴의 무기인 동시에 축복과 정화의 의례 도구이기도 했다. 토르는 자신의 염소 탕그리스니르와 탕그뇨스트의 뼈 위에 묠니르를 휘둘러 되살렸으며, 〈스림의 노래〉에서는 거인 왕 스림이 묠니르를 훔쳐 가자 토르가 여신 프레이야로 여장하고 잠입해 결혼식 축성 순간 망치를 되찾아 거인 일족을 전멸시켰다. 바이킹 시대에는 기독교 십자가에 맞서는 수호 부적으로 스칸디나비아 전역에서 은·청동 묠니르 목걸이를 널리 착용했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '마블 코믹스와 마블 시네마틱 유니버스(MCU)에서 ‘고결한 자격자만 들 수 있는 마법 망치’로 각색되며 현대 대중에게 가장 널리 알려진 신화 무기가 됐다. 이 밖에도 《갓 오브 워 라그나로크》와 《트와일라잇》·《리그 오브 레전드》·《에이지 오브 미쏠로지》 등 수많은 작품에서 번개·천둥 무기의 대표 원형으로 자리 잡았다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — The Prose Edda (Skáldskaparmál)', url: 'https://en.wikisource.org/wiki/The_Prose_Edda_(1916_translation_by_Arthur_Gilchrist_Brodeur)/Sk%C3%A1ldskaparm%C3%A1l' },
        { label: 'Wikimedia Commons — Silver Thor\'s Hammer from Skåne (1895)', url: 'https://commons.wikimedia.org/wiki/File:Torshammare_fr_Sk%C3%A5ne_(KVHoA_Akademiens_M%C3%A5nadsblad_1895_s102_fig82)_vit_bakgr.jpg' },
        { label: '위키백과 — 묠니르', url: 'https://ko.wikipedia.org/wiki/%EB%AC%A0%EB%8B%88%EB%A5%B4' },
        { label: 'Wikipedia — Mjölnir', url: 'https://en.wikipedia.org/wiki/Mj%C3%B6lnir' }
      ]
    }
  },
  {
    "id": "dokkaebi",
    "no": 72,
    "nameKo": "도깨비",
    "nameEn": "DOKKAEBI",
    "nameOrig": "Dokkaebi / 도깨비",
    "region": "east-asia",
    "regionLabel": "KOREA",
    "caseType": "entity",
    "tags": [
      "한국",
      "정령",
      "변신",
      "괴담"
    ],
    "summary": "사람의 손때가 오래 묻은 낡은 기물에서 솟아나 푸른 도깨비불을 피우며, 씨름을 걸거나 요술 방망이로 재물과 흉사를 오가는 한국의 이물 정령.",
    "culture": [
      "한국 구전 설화 및 세시 민속 신앙"
    ],
    "origin": {
      "firstRecorded": "《삼국유사》 권1 〈도화녀 비형랑〉(13세기 후반·비형랑과 길달 전승) 및 조선 후기 《동국세시기》",
      "culture": "고대 한반도 기물 정령 신앙과 방역·재복 기원 민속",
      "spread": "한반도 전역 및 제주 도채비 굿 의례",
      "certainty": "confirmed"
    },
    "relations": [],
    "relatedIds": [],
    "ready": true,
    "red": {
      "image": "media/red/dokkaebi.webp",
      "epigraph": "손때 묻은 빗자루가 밤이면 푸른 불을 피웠다.",
      "paragraphs": [
        "산골 빈집 철거를 맡은 인부들은 처마 밑에 기대어 둔 낡은 빗자루를 치우려다 유족에게 제지당했다. 밤마다 마당에서 묵직한 나무 부딪히는 소리가 들리는데, 빗자루를 태우면 다음 날 꼭 문짝이 뜯겨 나간다는 이유였다.",
        "철거 전날 시험 삼아 설치한 야간 카메라엔 푸른 불빛 몇 점이 마당을 맴도는 사이, 몽둥이를 쥔 검은 인영이 처마 그늘 아래 서서 렌즈를 마주 보는 장면이 남았다. 이튿날 흙바닥엔 외발로 딛고 돈 듯한 둥근 자국만 깊게 패어 있었다."
      ]
    },
    "blue": {
      "image": null,
      "missingReason": "한국 구비 민속의 도깨비 당사자를 독립 묘사한 검증된 조선 이전 고전 단독 삽화가 확인되지 않으며, 흔히 인용되는 백제 ‘산수귀문전’은 귀면 벽사 문양 기와로 한국 민속 도깨비와 직접 일치하지 않아 도판을 비워 두었습니다.",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "도깨비는 한국 민속과 구전 설화를 대표하는 초자연적 이물(異物)이자 정령이다. 사람에게 장난이나 씨름을 걸기도 하지만 때로는 하룻밤 만에 큰 재물을 안겨 주기도 하는 양면적 존재로 전승된다.",
            "인간의 손때와 핏자국이 오래 밴 몽당빗자루·부지깽이·짚신 같은 낡은 기물에서 태어나며, 뿔 달린 일본 오니와 달리 밤산에 일렁이는 푸른 도깨비불이나 한 다리의 기괴한 형상, 혹은 갓 쓰고 도포 입은 거구의 모습으로 나타난다고 전해진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "어원은 중세 국어 ‘돗가비’에서 비롯되었으며 ‘돗(불·씨앗)’과 아비(남성형 접미사)의 결합 또는 고대 ‘독각귀(獨脚鬼)’ 음운 변화 등 여러 설이 제기된다. 문헌상 가장 이른 기원 계보로는 《삼국유사》 〈도화녀 비형랑〉의 비형랑과 귀신 우두머리 ‘길달’ 이야기가 자주 거론되며, 조선 시대 야담집과 민속지에서는 역병을 쫓는 동시에 재복을 부르는 ‘영감’ 또는 제주 지역 ‘도채비’로 다채롭게 분화했다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "전승 속 도깨비는 일본의 뿔 달린 오니와 달리 본래 갓과 도포를 걸치거나 평범한 장정·외다리 형상으로 나타나길 즐겼으며, 팥죽·말피를 두려워하고 메밀묵과 막걸리를 각별히 좋아한다고 여겨졌다. 한밤중 청록빛 도깨비불을 피우며 길손에게 다짜고짜 씨름을 청하는데, 힘을 겨룰 때는 오른쪽 다리나 다리 사이를 걸어야 넘어뜨릴 수 있다는 민간 비법이 널리 구전됐다. 또한 모습을 감추는 도깨비감투와 두드리면 무엇이든 나오는 도깨비방망이의 주인으로 〈혹부리 영감〉과 〈도깨비 방망이〉 등 수많은 민담의 중심을 이뤘다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "근대 일제강점기 교과서와 삽화 과정에서 뿔과 쇠방망이를 든 오니 도상이 덧씌워지기도 했으나, 최근 민속 연구와 대중문화에서는 한국 고유의 기물 정령성과 인간미 넘치는 장난기가 재조명되고 있다. 드라마 《쓸쓸하고 찬란하神 - 도깨비》와 웹툰·애니메이션 《신비아파트》, 각종 판타지 게임 속에서 한국적 수호신이자 이계의 계약자로 폭넓게 변주됐다."
          ]
        }
      ],
      "refs": [
        {
          "label": "위키백과 — 도깨비",
          "url": "https://ko.wikipedia.org/wiki/%EB%8F%84%EA%B9%A8%EB%B9%84"
        },
        {
          "label": "Wikipedia — Dokkaebi",
          "url": "https://en.wikipedia.org/wiki/Dokkaebi"
        },
        {
          "label": "Wikimedia Commons — 백제 산수귀문전(국립중앙박물관)",
          "url": "https://commons.wikimedia.org/wiki/File:%EC%82%B0%EC%88%98%EA%B7%80%EB%AC%B8%EC%A0%84.jpg"
        }
      ]
    },
    "hidden": true,
    "aliases": []
  },
  {
    "id": "kitsune",
    "no": 74,
    "nameKo": "키츠네",
    "nameEn": "KITSUNE",
    "nameOrig": "Kitsune / 狐",
    "region": "east-asia",
    "regionLabel": "JAPAN",
    "caseType": "entity",
    "tags": [
      "일본",
      "정령",
      "변신",
      "괴담"
    ],
    "summary": "세월이 쌓일수록 지혜와 꼬리가 늘어나 마침내 여인과 승려로 둔갑해 인간을 홀리거나 이나리 신의 사자로 추앙받는 일본의 요호.",
    "culture": [
      "일본 이나리 신앙 및 헤이안·에도 시대 요괴 설화"
    ],
    "origin": {
      "firstRecorded": "《일본영이기(日本靈異記)》 권상 제2화(9세기 초·여우 아내 설화) 및 《곤자쿠 모노가타리슈》",
      "culture": "일본 고대 농경·이나리 신앙과 중국 육조·당대 호리정(狐狸精) 설화의 결합",
      "spread": "일본 열도 전역 신사 신앙·노(能)·가부키·우키요에",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "gumiho",
        "type": "variant_of",
        "confidence": "probable",
        "note": "고대 동아시아 아홉 꼬리 여우(구미호·호리정) 문헌권에서 분화하여 한·일 각지의 독자적 변신 요괴 전승으로 발전함"
      },
      {
        "targetId": "sessho-seki",
        "type": "origin",
        "confidence": "confirmed",
        "note": "타마모노마에로 둔갑한 금모구미호(키츠네)가 퇴치된 뒤 원한이 응결해 나스노하라의 독석 살생석이 되었다는 직결 유래"
      }
    ],
    "relatedIds": [
      "gumiho",
      "sessho-seki"
    ],
    "ready": true,
    "red": {
      "image": "media/red/kitsune.webp",
      "epigraph": "마른하늘 여우비 속 등불 행렬을 돌아보지 마라.",
      "paragraphs": [
        "흐린 오후 삼나무 숲에 갑작스런 가랑비가 흩뿌리더니 안개 낀 숲길 너머로 흰 종이 등불 행렬이 스쳐 갔다. 가마 옆의 붉은 짐승이 이쪽을 돌아본 순간 등산객은 셔터를 눌렀다.",
        "한 시간 남짓 헤맨 줄 알았으나 숲을 벗어났을 땐 이미 해가 기운 뒤였다. 사진 속 행렬은 안개에 번져 흐릿했지만, 젖은 흙길 위엔 좁은 발자국만 길게 이어져 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/kitsune.webp",
      "caption": "요슈 치카노부(楊洲周延)의 《타마모노마에(玉藻前)》(1886년 다색 목판 우키요에, Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "키츠네(狐)는 일본 민속과 신토(神道) 전통에서 영험한 힘과 둔갑술을 지닌 여우 정령을 총칭한다. 인간을 보호하는 이나리 신사의 선호(善狐)와 혼을 빼앗거나 장난치는 야코(野狐)로 나뉜다.",
            "나이를 먹고 영력이 깊어질수록 꼬리가 하나씩 갈라져 천 년에 이르면 아홉 꼬리를 지닌 구미호(九尾狐)가 되며, 여우불(기쓰네비)을 피우고 인간 모습으로 둔갑하거나 환각과 빙의를 일으키는 재주를 지닌다고 여겨졌다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "《일본영이기》에 실린 유명한 민간 어원설에 따르면 여우가 사람 여인으로 변해 혼인했다가 정체가 탄로 나 떠날 때, 남편이 ‘언제든 돌아와 잠자리를 같이하자(来つ寝, 기쓰네)’고 부른 말에서 유래했다고 전한다. 역사적으로는 일본 토착의 산신·풍요신 이나리(稲荷)의 사자 신앙에 중국 《산해경》·당대 전기소설 속 요여우 계보가 겹쳐지며 헤이안 시대 궁중 괴담으로 체계화됐다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "선호에 속하는 백여우는 이나리 신사의 수호 사자로 쌀과 상업의 풍요를 가져다주지만, 야코는 길손의 눈을 속여 도깨비불(‘여우불’)을 비추고 마차나 가마를 유령 행렬(‘여우 시집가는 날’)로 환각시킨다. 그 정점에 선 타마모노마에(玉藻前)는 절세 미녀로 둔갑해 도바 천황을 병들게 했다가 음양사 아베노 야스치카에게 정체를 들킨 뒤 나스노하라에서 토벌당해 원한의 바위 살생석으로 남았다고 전한다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "여우 가면과 무녀·요술사 이미지가 결합해 일본 판타지·만화·게임 전반에서 가장 사랑받는 신화적 모티프가 됐다. 《나루토》의 구미호 쿠라마, 《이누야샤》와 《요괴소년 호야》, 《주술회전》과 《오카미》 등 수많은 작품에서 영리한 요술사이자 양면적인 정령 종족으로 재해석된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Kitsune",
          "url": "https://en.wikipedia.org/wiki/Kitsune"
        },
        {
          "label": "위키백과 — 키츠네",
          "url": "https://ko.wikipedia.org/wiki/%ED%82%A4%EC%B8%A0%EB%84%A4"
        },
        {
          "label": "Wikipedia — Tamamo-no-Mae",
          "url": "https://en.wikipedia.org/wiki/Tamamo-no-Mae"
        },
        {
          "label": "Wikimedia Commons — 요슈 치카노부 〈타마모노마에〉(1886)",
          "url": "https://commons.wikimedia.org/wiki/File:Tamamonomae.jpg"
        }
      ]
    }
  },
  {
    "id": "yaksha",
    "no": 75,
    "nameKo": "야크샤",
    "nameEn": "YAKSHA",
    "nameOrig": "Yaksha / यक्ष",
    "region": "south-asia",
    "regionLabel": "INDIA",
    "caseType": "entity",
    "tags": [
      "인도",
      "정령"
    ],
    "summary": "깊은 숲과 연못, 땅속 보물을 지키며 숭배와 두려움을 함께 받다가, 불교의 팔부신중 ‘야차’로까지 이어진 남아시아의 자연 정령.",
    "culture": [
      "고대 인도 베다·힌두·자이나·불교 수목 및 지신 신앙"
    ],
    "origin": {
      "firstRecorded": "《아타르바베다(Atharvaveda)》 및 《마하바라타》 〈아란야카 파르바〉·〈야크샤 프라슈나〉",
      "culture": "인도 아대륙 토착 수목·수원·지하 보물 수호 정령 신앙",
      "spread": "남아시아 전역 및 불교 전파를 따라 동남아·중앙아·한중일(야차 夜叉)로 확산",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "rakshasa",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "《아타르바베다》와 《라마야나》·《마하바라타》에서 대자연과 광야의 정령·악귀 쌍으로 나란히 대비되며 왕권·혈통 서사를 공유함"
      }
    ],
    "relatedIds": [
      "rakshasa"
    ],
    "ready": true,
    "red": {
      "image": "media/red/yaksha.webp",
      "epigraph": "반얀나무 아래선 대답을 내놓지 못한 길손이 멈춰 선다.",
      "paragraphs": [
        "열대림 사찰 폐허를 답사하던 밤, 묵직한 석재 마찰음과 함께 낯선 억양의 짧은 질문이 울리자 숲속 개구리 소리가 일제히 뚝 끊겼다.",
        "바람 한 점 없던 어둠 속에서 고목의 기근들이 뒤로 젖혀졌고, 손전등 불빛이 비춘 반얀나무 둥치는 숨을 들이쉬듯 거대한 흉부처럼 부풀어 오르고 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/yaksha.webp",
      "caption": "기원전 150년경 마투라 파르캄(Parkham) 출토 거대 야크샤 마니바드라(Manibhadra) 사암 석상(마투라 박물관, CC BY 3.0)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "야크샤(Yakṣa, 여성형 야크시니 Yakṣiṇī)는 고대 인도의 숲과 나무, 연못, 그리고 땅속에 묻힌 재보를 수호하는 자연 정령 종족이다. 순수한 경의를 바치는 이에게는 복을 내리지만 금기를 깨고 침범한 자는 시험에 들게 하거나 삼켜 버리는 두 얼굴의 지신(地神)이다.",
            "남성 야크샤는 배가 불룩하고 보석 장식을 두른 강건한 거구로, 여성 야크시니는 풍요로운 나무·물의 정령 모습으로 조각되며, 때로는 날카로운 이빨을 드러낸 야성적 괴수로 변모해 숲과 보물을 수호한다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "산스크리트어 ‘야크샤(यक्ष)’는 ‘경이로운 영적 존재·신속히 나타나는 정령’을 뜻하는 어근에서 비롯됐다. 기원전 베다 문헌 시대부터 《아타르바베다》에 영적 실체로 언급되며, 인도 토착의 수목·연못 숭배가 힌두교·자이나교·불교와 습합되면서 북방 재물신 쿠베라(비사문천)가 다스리는 호법 신중(팔부중의 ‘야차’)으로 격상되기도 했다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "《마하바라타》의 유명한 〈야크샤 프라슈나〉 일화에서 숲속 맑은 연못을 지키던 학 형상의 야크샤(사실은 다르마 신)는 경고에 답하지 않고 물을 마신 판다바 형제들을 쓰러뜨린 뒤, 유디슈티라가 인간 본성과 도덕에 관한 100여 개의 난문을 모두 맞히자 형제들을 소생시켜 준다. 반면 민속과 불교 초기 경전에서는 인간의 정기를 노리거나 밤길을 막아서는 무시무시한 식인 정령으로 그려지기도 해 공경과 경계의 대상이 공존했다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "산치 대탑과 바르후트 난순의 정령 조각들은 인도 고대 조각사의 출발점으로 평가받으며, 오늘날에는 불교계 호법신 ‘야차’와 현대 판타지 RPG 속 광야의 정령·무투가 클래스 이름으로 널리 쓰인다. 칼리다사의 서정시 《메가두타(구름의 사자)》의 주인공이자 《진 여신전생》, 각종 무협·인도 신화물에서도 빠지지 않고 등장한다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Yaksha",
          "url": "https://en.wikipedia.org/wiki/Yaksha"
        },
        {
          "label": "Wikipedia — Atharvaveda",
          "url": "https://en.wikipedia.org/wiki/Atharvaveda"
        },
        {
          "label": "위키백과 — 야크샤",
          "url": "https://ko.wikipedia.org/wiki/%EC%95%BC%ED%81%AC%EC%83%A4"
        },
        {
          "label": "Wikimedia Commons — 파르캄 야크샤 마니바드라 석상",
          "url": "https://commons.wikimedia.org/wiki/File:Yaksha_Manibhadra_-_Parkham_Mathura_circa_150_BCE.jpg"
        }
      ]
    }
  },
  {
    id: 'djinn',
    no: 76,
    nameKo: '진',
    nameEn: 'DJINN',
    nameOrig: 'Djinn / الجن',
    region: 'middle-east',
    regionLabel: 'MIDDLE EAST',
    caseType: 'entity',
    tags: ['중동', '악마', '변신'],
    summary: '연기 없는 불꽃에서 태어나 인간의 눈에 보이지 않는 세계를 거닐며, 맹세와 봉인을 거스른 자에게 화를 부르는 중동 이슬람권의 정령 종족.',
    culture: ['이슬람 이전 아라비아 정령 신앙 및 쿠란·《아라비안 나이트》 전승'],
    origin: {
      firstRecorded: '이슬람 이전 아라비아 구전 시가 및 《쿠란》 제72장 〈알진(Al-Jinn)〉·제55장(7세기)',
      culture: '사막 아라비아의 보이지 않는 정령 숭배와 아브라함계 천사·악마 우주론',
      spread: '중동·북아프리카·페르시아·동남아·유럽(《천일야화》 번역을 통해 ‘지니 Genie’로 정착)',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'solomons-ring', type: 'influenced_by', confidence: 'confirmed', note: '《쿠란》·하가다·《천일야화》 전승에서 솔로몬 왕의 인장 반지가 반역한 진을 제압해 구리 항아리에 봉인하는 직접적 권능 쌍' },
      { targetId: 'ghoul', type: 'influenced_by', confidence: 'confirmed', note: '고대 아라비아 민속과 이슬람 악령학에서 구울은 사막에 출몰하여 변신하고 사람을 해치는 진(Djinn)의 사악한 갈래로 분류됨' }
    ],
    relatedIds: ['solomons-ring', 'ghoul'],
    ready: true,
    red: {
      image: 'media/red/djinn.webp',
      epigraph: '놋쇠 병 속 불꽃은 맹세를 어긴 자를 기다린다.',
      paragraphs: [
        '고대 성채 우물 바닥에서 녹슨 납 봉인이 남은 놋쇠 호리병을 캐내 긁어낸 직후, 작업반 무전기 스피커에서 사람 성대 같지 않게 찢긴 쉰 목소리가 3초간 흘러나왔다.',
        '병목에서는 흰 수증기 대신 주변 공기를 일그러뜨리는 무연의 열기둥이 솟구쳤고, 작업등 불빛 아래 우물 벽면으로 길게 뻗은 검은 그림자가 천천히 고개를 들었다.'
      ]
    },
    blue: {
      image: 'media/blue/djinn.webp',
      caption: '윌리엄 하비의 《천일야화: 어부와 마신》 목판 삽화(1838–1841, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '진(Djinn 또는 Jinn)은 고대 아라비아와 이슬람 우주론에서 빛으로 만들어진 천사, 흙으로 빚어진 인간과 나란히 존재하는 ‘연기 없는 불꽃’의 지성체다.',
            '평소에는 인간의 눈에 보이지 않는 차원에 살지만 자유의지를 지니고 뱀, 검은 개, 모래폭풍 회오리, 혹은 하늘에 닿을 듯 솟구치는 연기와 거인 형상으로 모습을 바꾸어 인간 세계에 개입하고 계약을 맺거나 시험에 들게 한다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '아랍어 어근 ‘j-n-n(숨겨지다·보이지 않다)’에서 유래하여 ‘인간의 시야에서 가려진 존재’를 뜻하며, 서구권 번역어 ‘지니(Genie)’는 라틴어 수호령 ‘게니우스(Genius)’와 음가가 겹치며 정착됐다. 이슬람 이전 아라비아에서는 사막의 시인에게 영감을 주는 정령 또는 역병과 사막 회오리의 주인으로 숭배되었고, 이후 《쿠란》에서 독립된 수라(제72장 〈알진〉)가 할당될 만큼 선악의 선택을 짊어진 피조물로 확립됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '전승에서 진은 계급과 성향에 따라 마리드(Marid·가장 강대한 바다/하늘의 진), 이프리트(Ifrit·맹렬한 불꽃의 악령), 시라·구울 등으로 세분된다. 솔로몬(술라이만) 왕은 신에게 받은 반지의 권능으로 수많은 진을 부려 성전을 세우게 하고 불순종한 무리를 납으로 봉인한 구리 항아리에 가뒀다고 전해지며, 《천일야화》의 〈어부와 마신〉은 바로 그 봉인이 깨져 분노가 터져 나온 대표 설화다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '18세기 앙투안 갈랑의 《천일야화》 불어 번역 이후 서구 동화 속 ‘램프의 소원 들어주는 요정’ 이미지가 널리 퍼졌으나, 현대 호러 문학과 오컬트 영화에서는 소원을 뒤틀어 파국으로 이끄는 원전의 위험한 계약자 면모가 강조된다. 애니메이션 《알라딘》에서 《위시마스터》, 소설 《아메리칸 갓》까지 스펙트럼이 넓다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — One Thousand and One Nights', url: 'https://en.wikipedia.org/wiki/One_Thousand_and_One_Nights' },
        { label: 'Wikipedia — Jinn', url: 'https://en.wikipedia.org/wiki/Jinn' },
        { label: '위키백과 — 진(신화)', url: 'https://ko.wikipedia.org/wiki/%EC%A7%84_(%EC%8B%A0%ED%99%94)' },
        { label: 'Wikimedia Commons — 윌리엄 하비 〈어부와 마신〉(1838)', url: 'https://commons.wikimedia.org/wiki/File:Harvey_W,_1001_nights_(3).jpg' }
      ]
    }
  },
  {
    id: 'tiamat',
    no: 77,
    nameKo: '티아마트',
    nameEn: 'TIAMAT',
    nameOrig: 'Tiamat / Tiāmat',
    region: 'middle-east',
    regionLabel: 'MESOPOTAMIA',
    caseType: 'entity',
    tags: ['중동', '드래곤', '수생', '신격'],
    summary: '태초의 담수 압수와 뒤섞여 우주의 모든 괴물과 신들을 잉태한 뒤, 마르두크와 세계 창세의 일전을 벌였다는 메소포타미아 소금 바다의 원초 여신.',
    culture: ['고대 바빌로니아·아시리아 창세 서사시 신화'],
    origin: {
      firstRecorded: '바빌로니아 창세 서사시 《에누마 엘리시(Enūma Eliš)》(기원전 2천년기 말~1천년기 점토판)',
      culture: '티그리스·유프라테스강 하구 소금 바다(페르시아만)의 혼돈·창조 여신 신화',
      spread: '신바빌로니아·신아시리아 새해 아키투(Akītu) 제의 낭송을 통해 메소포타미아 전역 전파',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'tablets-of-destiny', type: 'influenced_by', confidence: 'confirmed', note: '《에누마 엘리시》에서 원초 여신 티아마트가 사령관 킹구의 가슴에 ‘운명의 서판’을 직접 달아 주며 젊은 신들에 맞서 최고 통수권을 부여함' }
    ],
    relatedIds: ['tablets-of-destiny'],
    ready: true,
    red: {
      image: 'media/red/tiamat.webp',
      epigraph: '짠물의 어머니는 열한 괴수를 낳아 세계를 삼켰다.',
      paragraphs: [
        '심해 암염 돔 아래에서 비정상적 고염도 해류와 다중 음향이 관측돼 무인 잠수정을 투입했다. 탐조등이 비춘 탁류 속에는 칼로 반을 가른 듯 찢긴 거대한 유기 막이 부풀어 있었고, 그 틈에서 서로 다른 기형 음영 열한 갈래가 맥박처럼 흩어진 직후 렌즈가 소금 결정에 파묻혔다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Myths_and_legends_of_Babylonia_and_Assyria_(1916)_(14759101646).jpg (Public domain)
      image: 'media/blue/tiamat.webp',
      caption: '루이스 스펜스 《바빌로니아와 아시리아의 신화와 전설》(1916) 에블린 폴 삽화 — 마르두크가 폭풍 바람으로 거대 바다 용 티아마트를 쓰러뜨리는 장면 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '티아마트(Tiāmat)는 고대 메소포타미아 바빌로니아 창세 서사시 《에누마 엘리시》에 등장하는 태초의 염수(소금 바다) 여신이자 혼돈의 어머니다. 담수의 원초신 압수(Apsū)와 어우러져 최초의 신들을 낳았으나 이후 젊은 신들과 최후의 결전을 벌였다.',
            '원전에서는 거대한 바닷물 그 자체이자 대지와 하늘을 빚을 만큼 압도적인 우주적 신체를 지닌 여성 신격(후대에 뿔과 날개 달린 용형 괴수로 해석)으로 묘사되며, 몸 안에서 독사와 전갈인간 등 열한 종의 괴수 군단을 빚어내는 창조력을 지녔다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '아카드어 ‘티아마트(Tiāmat)’는 ‘바다’를 뜻하는 ‘탐투(tāmtu)’에서 파생되었으며, 구약 창세기의 ‘태초의 깊은 물(테홈, Tehom)’과도 어원적으로 닿아 있다는 비교신화학 해석이 널리 논의된다. 19세기 아시리아학 초창기에는 님루드 신전에서 발굴된 날개 달린 뿔 괴수와 폭풍신 니누르타의 대결 부조가 오랫동안 ‘마르두크 대 티아마트’로 소개되기도 했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《에누마 엘리시》 제4서판에서 젊은 신 마르두크는 사방의 바람과 폭풍우를 몰고 전장에 나서 티아마트가 크게 입을 벌린 틈으로 광풍 ‘임훌루’를 불어넣어 배를 부풀린 뒤 심장에 화살을 쏘아 쓰러뜨린다. 마르두크는 그녀의 거대한 몸뚱이를 조개껍데기처럼 둘로 갈라 위쪽 절반으로 하늘의 궁창을 덮어 물이 쏟아지지 않게 막고, 아래쪽 절반으로 대지를 세웠으며 두 눈에서는 티그리스강과 유프라테스강이 흘러나오게 해 우주의 질서를 세웠다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '원전의 해수 여신이자 11마리 괴수의 어머니라는 상징성이 현대 판타지에서 ‘다섯 머리를 지닌 악룡의 여왕’으로 재창조되며 《던전 앤 드래곤(D&D)》의 대표 신격으로 자리매김했다. 또한 《페이트/그랜드 오더》의 비스트 II와 《파이널 판타지》 소환수 등 수많은 작품에서 태초의 어머니이자 재앙의 용 여신으로 재해석된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Enūma Eliš', url: 'https://en.wikipedia.org/wiki/En%C5%ABma_Eli%C5%A1' },
        { label: 'Wikipedia — Tiamat', url: 'https://en.wikipedia.org/wiki/Tiamat' },
        { label: '위키백과 — 티아마트', url: 'https://ko.wikipedia.org/wiki/%ED%8B%B0%EC%95%84%EB%A7%88%ED%8A%B8' },
        { label: 'Wikimedia Commons — 레야드 〈니네베와 바빌론〉 혼돈 괴수 도판(1853)', url: 'https://commons.wikimedia.org/wiki/File:Chaos_Monster_and_Sun_God.png' }
      ]
    }
  },
  {
    id: 'la-llorona',
    no: 78,
    nameKo: '라 요로나',
    nameEn: 'LA LLORONA',
    nameOrig: 'La Llorona',
    region: 'americas',
    regionLabel: 'LATIN AMERICA',
    caseType: 'entity',
    tags: ['아메리카', '유령', '수생', '괴담'],
    summary: '사랑과 분노 끝에 제 손으로 강물에 가라앉힌 아이들을 찾아, 어둠이 내린 물가를 서성이며 통곡한다는 라틴아메리카의 원혼.',
    culture: ['멕시코 및 히스패닉 아메리카 식민기 이후 구전 민담'],
    origin: {
      firstRecorded: '16세기 스페인 연대기(베르나르디노 데 사아군 《플로렌스 코덱스》 속 아즈텍 여신 시우아코아틀의 밤 울음 징조와 식민기 멕시코시티 전승 결합)',
      culture: '메소아메리카 토착 모성·죽음 여신 신화와 스페인·가톨릭 도덕 민담의 융합',
      spread: '멕시코·중앙아메리카 및 미국 남서부 히스패닉 공동체 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/la-llorona.webp',
      epigraph: '울음소리가 멀어질수록 옷자락은 등 뒤에 온다.',
      paragraphs: [
        '밤안개 낀 운하 둑길에서 아이를 부르는 울음소리가 점점 잦아들어 귓가 속삭임처럼 희미해졌을 때, 순찰 대원은 오히려 발걸음을 멈췄다. 소리가 멀어질수록 가까이 온다는 지역 주민의 경고가 떠올랐기 때문이다.',
        '안개 너머 갈대밭 쪽으로 젖은 흰 드레스 차림의 여인이 서 있었지만, 손전등 불빛을 발밑으로 내린 순간 코앞 검은 수면 위로 창백한 손끝이 불쑥 솟아올랐다.'
      ]
    },
    blue: {
      image: null,
      caption: '',
      missingReason: '식민기 이후 히스패닉 아메리카 구전 민담을 중심으로 형성·전승되어 당대의 검증된 공용 고전 판화·필사본 원전 도판이 남아 있지 않으며, 현대 공원 조각·연극 사진만 확인되어 수록하지 않았습니다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '라 요로나(La Llorona, ‘우는 여인’)는 멕시코와 라틴아메리카 전역에서 한밤중 물가를 떠돌며 통곡한다는 대표적인 여성 유령 전승이다.',
            '흰 옷을 입고 물에 젖은 긴 머리를 늘어뜨린 모습으로 나타나며, 울음소리가 멀게 들릴수록 등 뒤에 가까이 있고 크게 들릴수록 멀리 떨어져 있다는 기이한 청각 역전 규칙으로 밤늦은 아이들을 물속으로 끌고 간다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '식민지 시대 마리아라는 미모의 토착 여성 또는 메스티소 여인이 신분이 높은 스페인 귀족에게 버림받자 절망과 복수심에 사로잡혀 두 아이를 강물에 빠뜨린 뒤 죄책감으로 뒤따라 목숨을 끊었다는 이야기가 핵심 줄거리다. 학계에서는 스페인 정복 직전 테노치티틀란 거리를 밤마다 울며 배회하던 아즈텍 여신 시우아코아틀(Cihuacōātl)과 라 말린체 전승, 가톨릭 식민 사회의 계급·모성 갈등이 복합적으로 얽혀 탄생한 서사로 분석한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '전승의 중요한 공포 규칙은 ‘울음소리가 멀게 들릴수록 바로 등 뒤에 서 있고, 크게 들릴수록 멀리 떨어져 있다’는 청각의 역전이다. 흰 원피스를 입고 베일로 얼굴을 가리거나 물에 젖은 긴 머리를 늘어뜨린 모습으로 목격되며, 주로 아이들이 해가 진 뒤 강이나 도랑 근처에 나가지 않도록 훈육하는 민속 금기와 맞물려 세대를 넘어 구전되었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '1933년 라몬 페온 감독의 동명 고전 영화를 시작으로 《컨저링》 유니버스의 《요로나의 저주》(2019), 하이로 부스타만테 감독의 《라 요로나》(2019) 등 수많은 공포 영화와 문학 작품으로 각색되었다. 또한 유명한 멕시코 민요 〈라 요로나(La Llorona)〉와 디즈니·픽사 영화 《코코》 등을 통해 슬픔과 모성을 품은 라틴아메리카 문화 상징으로도 살아 숨 쉬고 있다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — La Llorona', url: 'https://en.wikipedia.org/wiki/La_Llorona' },
        { label: 'Wikipedia (ES) — La Llorona', url: 'https://es.wikipedia.org/wiki/La_Llorona' }
      ]
    }
  },
  {
    id: 'camazotz',
    no: 79,
    nameKo: '카마소츠',
    nameEn: 'CAMAZOTZ',
    nameOrig: 'Camazotz',
    region: 'americas',
    regionLabel: 'MESOAMERICA',
    caseType: 'entity',
    tags: ['아메리카', '악마', '괴수'],
    summary: '지하세계 시발바의 칠흑 같은 박쥐의 집을 지키며 칼날처럼 날카로운 주둥이로 영웅의 머리를 베어 갔다는 고대 마야의 죽음의 박쥐 신.',
    culture: ['고대 마야 신화 및 《포폴 부(Popol Vuh)》 지하계 전승'],
    origin: {
      firstRecorded: '키체 마야 성전 《포폴 부(Popol Vuh)》(구전 전승·16세기 알파벳 채록 및 프란시스코 히메네스 필사본)',
      culture: '고전기 마야·메소아메리카 동굴·야간·참수 제의와 박쥐 숭배',
      spread: '과테말라·치아파스·온두라스 코판 유적 및 사포텍 박쥐 신 도상권',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/camazotz.webp',
      epigraph: '동굴 천장 날갯짓이 멎거든 목덜미부터 가려라.',
      paragraphs: [
        '석회암 수직 동굴 하층부 바닥으로 굴러떨어진 동료 대원의 노란 헬멧은 예리한 날붙이로 벤 듯 턱끈이 말끔히 절단돼 있었다. 초음파 거리 센서가 0.2미터 오차를 띄우며 멎은 직후였다.',
        '조명이 천장 종유석 틈을 스친 찰나, 날개폭 3미터가 넘는 검은 피막 덩어리가 바위 벽면에 매달린 채 아래를 내려다보고 있었다.'
      ]
    },
    blue: {
      image: 'media/blue/camazotz.webp',
      caption: '독일 마야학자 에두아르트 젤러 《멕시코와 중앙아메리카의 고대 유물·역법 연구》(1904)에 수록된 마야 박쥐 신(소츠) 토기 모사도 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '카마소츠(Camazotz)는 키체 마야족의 신화서 《포폴 부(Popol Vuh)》에 등장하는 밤과 동굴, 희생 제의, 그리고 갑작스러운 죽음을 상징하는 거대 박쥐 괴신이다.',
            '거대한 박쥐의 날개와 칼날 같은 주둥이를 지닌 채 한 손에는 제물용 흑요석 칼, 다른 손에는 인간의 머리를 쥔 모습으로 도자기·부조에 새겨졌으며, 지하세계 ‘시발바(Xibalba)’의 가장 치명적인 관문을 다스렸다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이름은 키체 마야어로 ‘죽음·파멸’을 뜻하는 ‘카메(kame)’와 ‘박쥐’를 뜻하는 ‘소츠(sotz\')’가 합쳐져 ‘죽음의 박쥐(Death Bat)’를 의미한다. 실제로 중남미 서식 대형 육식성 창코박쥐(*Chrotopterus auritus*) 또는 흡혈박쥐에서 모티프를 얻은 것으로 보이며, 오아하카 지역의 사포텍 문명과 코판 마야 유적에서 동굴과 야간 희생의 신으로 오랫동안 숭배됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《포폴 부》에서 마야의 쌍둥이 영웅 후나푸와 슈발란케는 시발바 군주들이 내린 시련을 견디기 위해 좁고 어두운 ‘박쥐의 집(Zotzilaha)’에서 취침용 바람총 속으로 숨어들어 하룻밤을 버틴다. 그러나 동이 트려는지 살피려 후나푸가 바람총 밖으로 머리를 살짝 내민 순간, 어둠 속에서 덮친 카마소츠가 그의 머리를 단숨에 베어 구기 경기장 공으로 걸어 버렸으며, 동생 슈발란케가 거북 등껍질과 호박으로 형의 가짜 머리를 빚어 되살려 냈다는 기이한 일화가 전한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '메소아메리카 신화를 다룬 판타지와 게임에서 거대 박쥐 군주 또는 지하 동굴의 암살자로 폭넓게 등장한다. 온라인 게임 《스마이트(SMITE)》의 플레이어블 신, 《페이트/그랜드 오더》의 묵시록적 존재, 그리고 배트맨의 마야풍 디자인 모티프 등 대중문화 속 박쥐 신화의 대표 원형으로 자리 잡았다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Popol Vuh', url: 'https://en.wikipedia.org/wiki/Popol_Vuh' },
        { label: 'Wikipedia — Camazotz', url: 'https://en.wikipedia.org/wiki/Camazotz' },
        { label: '위키백과 — 카마소츠', url: 'https://ko.wikipedia.org/wiki/%EC%B9%B4%EB%A7%88%EC%86%8C%EC%B8%A0' },
        { label: 'Wikimedia Commons — 젤러 《중앙아메리카 고대 유물》 마야 박쥐 신(1904)', url: 'https://commons.wikimedia.org/wiki/File:Mexican_and_Central_American_antiquities,_calendar_systems,_and_history;_(1904)_(14594695129).jpg' }
      ]
    }
  },
  {
    id: 'doppelganger',
    no: 80,
    nameKo: '도플갱어',
    nameEn: 'DOPPELGANGER',
    nameOrig: 'Doppelganger / Doppelgänger',
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'phenomenon',
    tags: ['유럽', '유령', '변신', '괴담'],
    summary: '산 자의 육체와 똑같은 생김새로 시공간을 어긋나 나타나 본인과 마주치며, 목격자 자신의 임박한 죽음과 파국을 예고한다는 유럽의 분신 현상.',
    culture: ['독일 낭만주의 문학 및 북서유럽 민속 죽음 전조 전승'],
    origin: {
      firstRecorded: '장 파울 소설 《지벤케스(Siebenkäs)》(1796년·조어 ‘Doppeltgänger’ 최초 사용) 및 스코틀랜드 ‘페치(Fetch)’·노르드 ‘바르되거(Vardøger)’ 전승',
      culture: '죽음을 앞둔 자의 영혼이 육체를 빠져나와 미리 배회한다는 유럽 분신·전조 민속',
      spread: '독일·영국 낭만주의·고딕 문학을 거쳐 전 세계 현대 도시괴담·심리학 개념으로 확산',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/doppelganger.webp',
      epigraph: '닮은 그림자와 눈이 마주친 날부터 끝이 온다.',
      paragraphs: [
        '고층 연구소 복도 출입 통제용 CCTV 두 대의 타임스탬프가 완전히 일치한 상태에서 이상 기록이 추출됐다. 3층 계단을 오르는 당직 연구원의 뒷모습이 1번 카메라에 찍힌 같은 시각, 2번 카메라는 1층 로비 문을 열고 나서는 완벽히 똑같은 얼굴과 작업복 차림의 인물을 인식해 안면 인증 녹색 박스를 동시에 띄웠고, 다음 날 아침 당직실 문은 안쪽에서 잠긴 채 발견됐다.'
      ]
    },
    blue: {
      image: 'media/blue/doppelganger.webp',
      caption: '단테 가브리엘 로세티 《그들이 스스로를 마주했을 때》(1864년 수채화, 케임브리지 피츠윌리엄 박물관 소장, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '도플갱어(Doppelgänger)는 살아 있는 인간과 구별할 수 없을 만큼 똑같은 외모와 옷차림을 한 생령 혹은 분신이 나타나 본인과 마주치는 초자연적 현상이다.',
            '거울이나 황혼 무렵 길모퉁이에서 말없이 그림자조차 없이 불쑥 나타나며, 유럽 민속에서는 선한 수호령보다 목격자 자신의 임박한 죽음과 정신 분열을 예고하는 불길한 흉조로 두려워했다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '독일어 ‘이중(Doppel)’과 ‘걷는 자(Gänger)’를 합친 낱말로, 1796년 독일 작가 장 파울(Jean Paul)이 장편 《지벤케스》의 각주에서 ‘스스로를 보는 사람들’을 가리켜 ‘Doppeltgänger’란 단어를 처음 창안했다. 그 민속적 뿌리는 아일랜드·스코틀랜드의 ‘페치(Fetch)’, 잉글랜드의 ‘레이스(Wraith)’, 노르드권의 ‘바르되거(Vardøger·본인보다 먼저 도착하는 유령 발소리)’처럼 임종을 앞둔 산 자의 혼백이 외출한다는 오래된 정령 관념에서 뻗어 나왔다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '민간 전승과 근대 일화 속 도플갱어는 거울이나 황혼 무렵 거리 모퉁이에서 불쑥 마주치는데, 상대는 말을 걸지 않거나 그림자를 드리우지 않는다고 전한다. 퍼시 비시 셸리가 익사 직전 테라스에서 자신을 닮은 형상이 “언제까지 행복할 셈인가?”라고 묻는 것을 보았다는 일화, 에밀리 사제 사건이나 에이브러햄 링컨의 거울 속 이중 환상 기록 등은 19세기 심령학과 문학이 이 현상을 집대성하는 계기가 됐다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '표도르 도스토옙스키의 《분신》, 에드거 앨런 포의 《윌리엄 윌슨》, 스티븐슨의 《지킬 박사와 하이드》를 거쳐 현대 스릴러 영화 《어스(Us)》와 《에너미》의 핵심 모티프로 계승됐다. 또한 신경의학에서는 측두두정접합부 손상으로 자기 모습을 바깥에 투사해 보는 ‘자기환시(Autoscopy)’ 병리 현상을 설명할 때에도 이 용어가 쓰인다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Doppelgänger', url: 'https://en.wikipedia.org/wiki/Doppelg%C3%A4nger' },
        { label: '위키백과 — 도플갱어', url: 'https://ko.wikipedia.org/wiki/%EB%8F%84%ED%94%8C%EA%B0%B1%EC%96%B4' },
        { label: 'Wikimedia Commons — D.G. 로세티 〈그들이 스스로를 마주했을 때〉(1864)', url: 'https://commons.wikimedia.org/wiki/File:Dante_Gabriel_Rossetti_-_How_They_Met_Themselves_(1864).jpg' }
      ]
    }
  },
  {
    id: 'fata-morgana',
    no: 81,
    nameKo: '파타 모르가나',
    nameEn: 'FATA MORGANA',
    nameOrig: 'Fata Morgana',
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'phenomenon',
    tags: ['유럽', '정령', '괴담'],
    summary: '바다와 빙해의 수평선 위로 공중 누각과 거꾸로 매달린 유령 함선을 띄워 선원들을 암초로 유인한다는 요정 여왕 모건의 신기루 현상.',
    culture: ['이탈리아 남부 메시나 해협 뱃사람 민속 및 아서왕 마녀 전설'],
    origin: {
      firstRecorded: '중세 노르만·이탈리아 남부 칼라브리아 연대기(1643년 예수의 안토니오 안젤로치의 메시나 해협 관찰 기록 등 근세 문헌 정립)',
      culture: '시칠리아·메시나 해협 기온 역전 상층 신기루에 켈트·아서왕 전설의 ‘요정 모건(Morgain la Fée)’이 투영된 해양 민속',
      spread: '지중해 항로에서 출발해 대서양·북극해 항해 괴담 및 기상 광학 공식 용어로 전 세계 통용',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'avalon', type: 'influenced_by', confidence: 'probable', note: '중세 아서왕 전설 속 아발론의 요정 여왕 ‘모건 르 페이(이탈리아어 Fata Morgana)’ 이름이 메시나 해협 해면 신기루 호칭으로 차용됨' }
    ],
    relatedIds: ['avalon'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/fata-morgana.webp',
      epigraph: '수면 위 성채에 닿은 뱃머리가 암초에 걸렸다.',
      paragraphs: [
        '무풍지대 해협을 통과하던 연안 경비정의 자동 항해 카메라 망원 렌즈 너머 수평선 허공에 육지 성벽과 거꾸로 매달린 선체들이 층층이 겹쳐 떠올랐다. 그러나 정상 가동 중인 레이더와 선박 식별 장치는 정면 해역을 완벽히 텅 빈 수면으로만 판독했고, 항해사가 거짓 불빛을 피해 타를 꺾기 직전 선체 바닥이 얕은 암초를 긁으며 멈췄다.'
      ]
    },
    blue: {
      image: 'media/blue/fata-morgana.webp',
      caption: '19세기 이탈리아 남부 메시나 해협 위 하늘과 바다 사이에 비친 파타 모르가나 신기루 목판화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '파타 모르가나(Fata Morgana)는 해수면 기온 역전 상태에서 빛이 크게 꺾이며 수평선 너머의 배·섬·절벽이 허공에 공중 누각처럼 떠오르는 복합 상층 신기루 현상이다.',
            '탑과 성벽, 거꾸로 매달린 유령 함선이 수직으로 늘어나며 어른거리는 극적인 기상 광학 양상을 보이며, 옛 선원들은 요정 여왕 모건이 뱃사람을 암초로 유인하려 펼치는 거짓 환상으로 두려워했다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이탈리아어로 ‘요정 모건(Morgan le Fay)’을 의미하며, 시칠리아와 이탈리아 본토 사이의 메시나 해협에서 빈번히 관측되면서 굳어진 명칭이다. 노르만 정복 시절 브리튼의 아서왕 설화가 시칠리아까지 전해지자, 아발론의 여주인이자 에트나 화산 속 수정 궁전에 산다고 믿어졌던 요정 여왕 모건이 지나는 항해자들을 유혹하려 해협 위에 바닷속 궁전을 비춰 올린다는 전설이 탄생했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '옛 지중해 어부들은 해가 막 떠오른 잔잔한 아침나절 레조 칼라브리아 연안 허공에 거대한 탑과 성문, 행진하는 군중 그림자가 솟아오르면 노를 멈추고 입을 다물었다. 이 신기루 궁전을 눈앞의 육지로 착각해 배를 몰면 해류와 암초에 부딪혀 난파당한다고 믿었기 때문이며, 북대서양이나 남극해에서는 배가 허공을 나는 것처럼 보여 ‘플라잉 더치맨’ 같은 유령선 전설의 물리적 토양이 되기도 했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '오늘날 대기광학과 해양 기상학에서 정식 학술 용어로 쓰이는 한편, 1971년 베르너 헤어초크 감독의 다큐멘터리 영화 《파타 모르가나》와 동명의 유럽·일본 추리·판타지 작품에서 ‘손에 잡힐 듯 가까우나 결코 닿을 수 없는 치명적 환상’의 은유로 폭넓게 변주되고 있다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Fata Morgana (mirage)', url: 'https://en.wikipedia.org/wiki/Fata_Morgana_(mirage)' },
        { label: '위키백과 — 파타 모르가나', url: 'https://ko.wikipedia.org/wiki/%ED%8C%8C%ED%83%80_%EB%AA%A8%EB%A5%B4%EA%B0%80%EB%82%98' },
        { label: 'Wikimedia Commons — 메시나 해협의 파타 모르가나 판화', url: 'https://commons.wikimedia.org/wiki/File:The_Fata_Morgana,_As_Observed_In_The_Harbour_Of_Messina.png' }
      ]
    }
  },
  {
    id: 'bifrost',
    no: 82,
    nameKo: '비프로스트',
    nameEn: 'BIFROST',
    nameOrig: 'Bifrost / Bifrǫst',
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'phenomenon',
    tags: ['북유럽'],
    summary: '인간의 땅 미드가르드와 신들의 요새 아스가르드를 잇는 붉은 불꽃의 무지개 다리이자, 종말의 날 무스펠의 자식들 발밑에서 무너져 내리는 우주 경계.',
    culture: ['북유럽 에다(Edda) 우주론 및 라그나로크 종말 전승'],
    origin: {
      firstRecorded: '《고 에다》 〈그림니르가 말하기를〉·〈파프니르가 말하기를〉 및 《산문 에다》 〈귈피의 속임수〉(13세기)',
      culture: '게르만·노르드 신화의 신계·인간계 연결 무지개 다리 우주관',
      spread: '아이슬란드·스칸디나비아 에다 필사본을 거쳐 현대 북유럽 신화 연구 전반으로 전승',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'naglfar', type: 'influenced_by', confidence: 'confirmed', note: '《고 에다》와 《산문 에다》에서 나글파르의 출항과 함께 라그나로크가 도래할 때 불길 속에 붕괴하는 종말의 무대 계보를 함께 이룸' },
      { targetId: 'surtr', type: 'influenced_by', confidence: 'confirmed', note: '《산문 에다》에서 수르트가 무스펠의 아들들을 이끌고 진군하여 말굽으로 무지개 다리 비프로스트를 무너뜨리는 서사' }
    ],
    relatedIds: ['naglfar', 'surtr'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/bifrost.webp',
      epigraph: '삼색 무지개 다리는 발굽 아래 무너질 운명이다.',
      paragraphs: [
        '고위도 기상 관측소의 전천후 광학 카메라가 자정 무렵 지평선 끝에서 천정까지 일직선으로 뻗은 붉은 극광 띠를 포착했다. 일반 오로라와 달리 아치 띠가 걸린 방위에서 이상 대기 복사열이 폭주해 외부 대기 온도 센서가 측정 한계를 넘긴 채 녹아내렸고, 띠 상부가 두 동강 나듯 꺾이는 순간 모든 고압 계전기가 일제히 터졌다.'
      ]
    },
    blue: {
      image: 'media/blue/bifrost.webp',
      caption: '에밀 되플러(Emil Doepler) 《하늘다리 앞의 헤임달》(1905년경 『발할라(Walhall)』 삽화, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '비프로스트(Bifrǫst)는 북유럽 신화에서 인간의 땅 미드가르드와 신들의 거처 아스가르드를 잇는 거대한 무지개 다리다.',
            '불·물·공기의 세 가닥 빛깔 중 붉게 이글거리는 불꽃 방벽으로 거인들의 침입을 막는 우주 경계 구조물이지만, 종말의 날 라그나로크가 닥치면 무스펠의 군세 아래 산산이 무너질 유한한 질서로 예언됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 노르드어 표기는 ‘일렁이는 길(Bifrǫst)’과 ‘신들의 길(Bilrǫst)’ 두 가지가 병존한다. 〈귈피의 속임수〉에서는 신들이 천지창조 때 불(붉은빛)과 물, 공기의 세 가닥 빛깔로 다리를 세웠다고 설명하며, 특히 붉게 이글거리는 대목은 거인 무리(흐림투르사르)가 감히 발을 들이지 못하도록 타오르는 화염의 방벽 구실을 한다고 기록됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '비프로스트 끝자락의 ‘히민뵤르그(하늘산)’에는 잠도 거의 자지 않는 파수꾼 신 헤임달이 걀라르호른을 쥐고 지키며 침입자를 감시한다. 신들은 매일 말을 타고 비프로스트를 건너 우르드 샘의 심판장까지 오갔으나, 천둥의 신 토르만큼은 발걸음이 너무 무겁고 다리 위 불길에 물이 끓어 넘칠 우려가 있어 걸어서 강을 건넜다고 전한다. 그리고 최후의 날 무스펠헤임의 불의 거인들이 말을 타고 돌진하는 순간, 비프로스트는 무게를 견디지 못하고 산산이 무너져 내린다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '마블 시네마틱 유니버스(MCU)의 《토르》 시리즈에서 아홉 왕국을 순식간에 연결하는 양자 광선 다리로 시각화되며 현대 대중에게 각인됐다. 또한 게임 《갓 오브 워 라그나로크》, 《어쌔신 크리드 발할라》, 《발하임》 등 북유럽 신화 기반 판타지에서는 세계와 차원을 잇는 신화적 관문 모티프로 빠짐없이 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — The Prose Edda (Gylfaginning)', url: 'https://en.wikisource.org/wiki/The_Prose_Edda_(1916_translation_by_Arthur_Gilchrist_Brodeur)/Gylfaginning' },
        { label: 'Wikipedia — Bifröst', url: 'https://en.wikipedia.org/wiki/Bifr%C3%B6st' },
        { label: '위키백과 — 비프로스트', url: 'https://ko.wikipedia.org/wiki/%EB%B9%84%ED%94%84%EB%A1%9C%EC%8A%A4%ED%8A%B8' },
        { label: 'Wikimedia Commons — 에밀 되플러 〈하늘다리의 헤임달〉(c.1905)', url: 'https://commons.wikimedia.org/wiki/File:Heimdall_an_der_Himmelsbr%C3%BCcke_by_E._Doepler.jpg' }
      ]
    }
  },
  {
    id: 'tzitzimime',
    no: 83,
    nameKo: '치치미메',
    nameEn: 'TZITZIMIME',
    nameOrig: 'Tzitzimime / Tzitzimimeh',
    region: 'americas',
    regionLabel: 'MESOAMERICA',
    caseType: 'entity',
    tags: ['아메리카', '악마', '언데드'],
    summary: '개기일식으로 태양이 어둠에 갇히거나 52년 주기의 시대가 끝날 때, 깃털과 해골 모습으로 하늘에서 내려와 지상의 인간을 집어삼킨다는 아즈텍의 별 악령.',
    culture: ['아즈텍(메시카) 5대 태양 우주론 및 신성력 새 불(New Fire) 의례'],
    origin: {
      firstRecorded: '16세기 스페인·나후아틀 문헌 《코덱스 마글리아베키아노(Codex Magliabechiano)》 제76엽 및 《플로렌스 코덱스》',
      culture: '아즈텍 52년 주기 멸망 공포와 일식 천문 관측 신앙',
      spread: '멕시코 중앙 고원 테노치티틀란에서 메소아메리카 후고전기 전역으로 전승',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'quetzalcoatl', type: 'influenced_by', confidence: 'confirmed', note: '《플로렌스 코덱스》 등 아즈텍 5대 태양 우주관에서 케찰코아틀이 창조·수호한 현 시대 질서와 일식 종말 때 내려오는 별 악령 치치미메가 직접 대립함' },
      { targetId: 'mictlan', type: 'influenced_by', confidence: 'confirmed', note: '《코덱스 보르기아》·《마글리아베키아노》 등 아즈텍 그림 필사본 내 해골·죽음 도상과 멸망·사후 영계 문헌권을 공유함' },
      { targetId: 'tezcatlipoca', type: 'influenced_by', confidence: 'confirmed', note: '밤하늘과 일식·종말의 어둠을 지배하는 테스카틀리포카와 태양 붕괴 시 하강하는 별 마물 치치미메의 아즈텍 어둠 신학 공유' }
    ],
    relatedIds: ['quetzalcoatl', 'mictlan', 'tezcatlipoca'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/tzitzimime.webp',
      epigraph: '해가 가려지면 별의 뼈들이 지상으로 내려온다.',
      paragraphs: [
        '고원 천문대 외벽에 설치된 태양 코로나 관측용 전천 카메라가 개기일식 개시 직후 비정상적인 하늘 배경 데이터를 기록했다. 가려진 태양 원반 가장자리 주변 밤하늘에서 별빛과 성좌 좌표가 일제히 아래쪽 지평선을 향해 수직 낙하하듯 길게 번졌으며, 망원경 부경 센서에 해골 윤곽을 닮은 차가운 적외선 음영 다발이 스치고 나서야 기온이 급강하했다.'
      ]
    },
    blue: {
      image: 'media/blue/tzitzimime.webp',
      caption: '16세기 아즈텍 그림 필사본 《코덱스 마글리아베키아노》 제76엽에 묘사된 치치미틀(Tzitzimitl) 세밀화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '치치미메(Tzitzimime, 단수형 치치미틀)는 아즈텍 신화에서 개기일식이나 52년 주기의 시대가 끝날 때 지상을 위협하는 하늘의 별 여신이자 해골 악령 무리다.',
            '두개골 머리에 내민 붉은 혀, 깃발 장식과 인간의 심장·손목 목걸이, 독수리 발톱을 갖춘 여성 해골 모습으로 사본에 그려졌으며, 평소 별빛으로 숨어 있다가 태양이 어둠에 갇히면 내려와 인류를 집어삼킨다고 여겨졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '나와틀어 ‘치치미틀’의 어원은 불분명하나 ‘아래로 내려와 인간을 찌르는 자’ 또는 ‘거꾸로 매달린 하늘의 괴물’과 연관 지어 해석된다. 《코덱스 마글리아베키아노》 등 16세기 식민 초기 회화 사본에서는 두개골 머리에 내민 붉은 혀, 깃발 장식과 잘린 인간 심장·손목 목걸이, 독수리 발톱을 갖춘 여성 해골 모습으로 생생하게 그려졌으며, 일식 때 대낮에 실제로 드러나는 밝은 별들과 겹쳐져 인식됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '아즈텍인들은 매 52년 주기가 끝나는 날 밤마다 세상의 모든 불을 끄고 토기 그릇을 부수며, 임신한 여인은 치치미메로 변할까 두려워 얼굴에 마게이 가면을 씌우고 창고에 가두었다. 제사장들이 제물의 가슴 위에서 ‘새 불(Xiuhmolpilli)’을 지펴 올리는 데 성공하면 다섯 번째 태양은 다시 타오르며 치치미메의 강림을 막아냈다. 반면 이들은 산모를 수호하는 영혼이나 비를 부르는 풍요의 신성과도 이중적으로 연결되어 경외와 공포를 동시에 자아냈다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '아즈텍 우주론과 개기일식의 공포를 다룬 현대 판타지와 다크 판타지 RPG, 멕시코 문화권 일러스트에서 해골과 별을 두른 종말의 천체 마녀로 재조명되고 있다. 《진 여신전생》 시리즈의 악마 ‘츠이츠이미틀’, 마블·인디 만화 및 소설 등에서 일식을 타고 내려오는 별들의 괴수로 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Tzitzimitl', url: 'https://en.wikipedia.org/wiki/Tzitzimitl' },
        { label: 'Wikipedia — Codex Magliabechiano', url: 'https://en.wikipedia.org/wiki/Codex_Magliabechiano' },
        { label: 'Wikipedia — Florentine Codex', url: 'https://en.wikipedia.org/wiki/Florentine_Codex' },
        { label: 'Wikimedia Commons — 《코덱스 마글리아베키아노》 제76엽 치치미틀', url: 'https://commons.wikimedia.org/wiki/File:Tzitzimitl.jpg' }
      ]
    }
  },
  {
    id: 'sessho-seki',
    no: 84,
    nameKo: '살생석',
    nameEn: 'SESSHO-SEKI',
    nameOrig: 'Sessho-Seki / 殺生石',
    region: 'east-asia',
    regionLabel: 'JAPAN',
    caseType: 'remnant',
    tags: ['일본', '괴담'],
    summary: '정체를 들킨 구미호의 원념이 뭉쳐 굳어졌다고 전해지며, 다가서는 새와 짐승, 행인의 숨을 앗아 갔다는 나스노하라 화산 지대의 독석.',
    culture: ['일본 도치기현 나스 유황 온천 지대 전승 및 노(能)·가부키 문학'],
    origin: {
      firstRecorded: '무로마치 시대 노(能) 요쿄쿠(謠曲) 〈셋쇼세키(殺生石)〉(15세기) 및 겐노 쇼조(玄翁心昭) 불교 성불 설화',
      culture: '화산 유황 가스 분출 현상과 타마모노마에 토벌 전승의 지형 전설 결합',
      spread: '나스노하라(도치기현)에서 출발해 일본 전역 고승 성불담 및 가부키·우키요에로 확산',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'kitsune', type: 'derived_from', confidence: 'confirmed', note: '조정을 농락하다 토벌당한 금모구미호(키츠네) 타마모노마에의 원념이 화산 바위에 응결해 탄생한 후일담 유적' }
    ],
    relatedIds: ['kitsune'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/sessho-seki.webp',
      epigraph: '검은 바위 곁을 스친 숨은 다시 돌아오지 않았다.',
      paragraphs: [
        '유황 연기가 자욱한 화산 분지 탐사 로봇의 전면 카메라가 두 동강 난 채 금줄이 풀려 있는 시꺼먼 바위 덩어리를 비췄다. 풍속계가 전혀 바람을 감지하지 못한 가운데 바위 균열 틈에서 희뿌연 독기가 카메라 하우징을 감싸자 산소 센서가 경고를 울리며 녹화 영상의 붉은 채널이 모두 뭉개졌고, 뒤따르던 까마귀 한 마리가 바위 앞 3미터 허공에서 날갯짓을 멈추며 추락했다.'
      ]
    },
    blue: {
      image: 'media/blue/sessho-seki.webp',
      caption: '쓰키오카 요시토시(月岡芳年) 《신형삼십육괴선: 나스노하라 살생석지도》(1891년 목판, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '살생석(殺生石)은 일본 도치기현 나스마치 화산 지대에 실존하는 거대한 용암 바위이자, 다가간 생명체를 모두 죽음으로 이끈다는 요석 전승이다.',
            '정체를 들킨 구미호(타마모노마에)의 원념이 돌로 굳었다는 설화와 바위 틈에서 실제로 분출되는 유독 화산 가스(황화수소·아황산가스) 현상이 포개져, 곁을 지나는 새와 벌레·행인까지 질식시키는 독석으로 악명을 얻었다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘살생(殺生)’이란 이름 그대로 곁을 지나가던 나비와 새, 길 잃은 행인까지 숨이 막혀 쓰러진다는 데서 유래했다. 전설에 따르면 고노에 천황과 도바 상황 시절 궁중을 어지럽히다 나스노하라에서 활에 맞아 쓰러진 금모구미호(타마모노마에)의 시신이 원한의 독석을 이루었으며, 마쓰오 바쇼의 기행문 《오쿠노호소미치》(1689)에도 바위 앞을 벌과 나비가 시체로 덮고 있어 소름이 돋았다는 기록이 남아 있다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '무로마치 시대 요쿄쿠(謠曲) 〈셋쇼세키〉에 따르면, 수많은 생명을 해치던 이 바위 앞에 승려 겐노(玄翁)가 찾아와 독경을 외우며 불도를 설파하자 마침내 원혼이 해탈을 약속하며 바위가 조각났다고 전한다. 겐노 스님이 바위를 내려친 큰 쇠망치에서 일본 목수의 장도리인 ‘겐노(玄翁)’라는 명칭이 유래했다는 민속 어원도 함께 전해진다. 한편 2022년 3월 실제로 바위가 풍화·결빙 작용으로 두 동강 나자 봉인이 풀렸다는 화제가 전 세계 뉴스를 장식하기도 했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '우타가와 구니요시와 쓰키오카 요시토시 등 수많은 에도·메이지 우키요에 화가들의 단골 소재였으며, 현대에는 소설 《나루세》와 게임 《페이트/엑스트라》·《인왕》·《진 여신전생》 등에서 요호의 원념이 깃든 저주의 유적으로 꾸준히 인용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Sessho-seki', url: 'https://en.wikipedia.org/wiki/Sessho-seki' },
        { label: '위키백과 — 살생석', url: 'https://ko.wikipedia.org/wiki/%EC%82%B4%EC%83%9D%EC%84%9D' },
        { label: 'Wikimedia Commons — 요시토시 〈나스노하라 살생석지도〉(1891)', url: 'https://commons.wikimedia.org/wiki/File:Tamamo-no-mae-woodblock.jpg' }
      ]
    }
  },
  {
    id: 'avalon',
    no: 85,
    nameKo: '아발론',
    nameEn: 'AVALON',
    nameOrig: 'Avalon / Insula Avallonis',
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'site',
    tags: ['유럽', '정령'],
    summary: '두터운 안개 너머에 가려져 늙음과 굶주림이 없으며, 아서왕의 명검이 벼려진 땅이자 치명상을 입은 왕이 귀환을 기다리며 잠든 사과 섬.',
    culture: ['중세 웨일스·브리튼 아서왕 로망스 및 켈트 이계(Otherworld) 전승'],
    origin: {
      firstRecorded: '몬머스의 제프리 《브리타니아 열왕사》(1136년) 및 《멀린의 생애》(c. 1150년)',
      culture: '브리튼·켈트계 해상의 축복받은 이계 ‘안눈(Annwn)·티르 나 노그’와 글래스턴베리 전승의 융합',
      spread: '영국·프랑스 중세 기사 로망스를 거쳐 범유럽 아서왕 신화의 성지로 확산',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'excalibur', type: 'influenced_by', confidence: 'confirmed', note: '《브리타니아 열왕사》에서 성검 엑스칼리버(칼리부르누스)가 아발론에서 벼려졌으며 아서왕 역시 최후에 이 섬으로 실려 간 직접 무대' },
      { targetId: 'fata-morgana', type: 'influenced_by', confidence: 'probable', note: '《멀린의 생애》에서 아발론 섬을 다스리던 치유 여신·요정 ‘모르겐(모건 르 페이)’의 이름이 이탈리아 해협 신기루 파타 모르가나의 어원이 됨' }
    ],
    relatedIds: ['excalibur', 'fata-morgana'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/avalon.webp',
      epigraph: '안개 너머 섬에서 상처 입은 왕이 잠들었다.',
      paragraphs: [
        '늪지 소택 지대를 측량하던 드론의 하방 열화상 카메라가 지도에도 없는 타원형 섬 위를 지나는 순간 GPS 시각 오차가 천 수백 년 이상 뒤로 튀며 통신이 끊겼다. 송신 복구 직전 짙은 은백색 안개 너머 화면엔 서리 낀 겨울 숲에 과실이 맺힌 고목 아래 미동 없이 누워 있는 온기 띤 인체 열원 하나와 그 둘레를 지키는 차가운 아홉 그림자가 찍혀 있었다.'
      ]
    },
    blue: {
      image: 'media/blue/avalon.webp',
      caption: '에드워드 번존스(Edward Burne-Jones) 《아발론에서 마지막 잠에 든 아서》(1881–1898, 폰세 미술관, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '아발론(Avalon)은 아서왕 전설에서 두터운 물안개 너머에 가려져 필멸자가 마음대로 찾을 수 없는 신비의 사과 섬이다.',
            '밭을 갈지 않아도 곡식과 과실이 자라고 늙음과 굶주림이 없는 영원한 안식처이자, 엑스칼리버가 벼려진 땅이며 치명상을 입은 아서왕이 브리튼의 위기 때 귀환하기 위해 치료받으며 잠든 곳으로 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '웨일스어 ‘인스 아발라흐(Ynys Afallach)’에서 유래하여 고대 켈트어로 ‘사과의 섬(Isle of Apples)’을 뜻하며, 아일랜드 켈트 신화의 바다 너머 별천지(에마인 아블라흐)와 기원이 맞닿아 있다. 1136년 몬머스의 제프리가 라틴어 연대기 《브리타니아 열왕사》에 라틴화 명칭 ‘Insula Avallonis’로 기록하면서 유럽 전역 문학에 확고히 자리 잡았다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《멀린의 생애》에 따르면 모건(모르겐)과 아홉 자매 여인이 다스리는 이 섬은 오직 뱃사공 바린투스가 별을 읽어야만 도달할 수 있었다. 캄란 전투에서 모드레드와 서로 치명타를 주고받은 아서왕이 세 여왕이 탄 검은 조각배에 실려 아발론으로 떠난 이후, 영국 중세 연대기는 “아서가 여기서 잠들어 있으나 브리튼인이 가장 위급할 때 다시 올 것”이라는 ‘희망(Hope of Britain)’ 전승을 품었으며, 1191년 글래스턴베리 수도원 유적과 동일시되기도 했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '라파엘전파 화가 번존스의 대작 이후 테니슨의 서사시와 매리언 지머 브래들리의 소설 《아발론의 안개》, 《페이트(Fate)》 시리즈의 보구 ‘모든 것에서 먼 이상향’, 각종 판타지 게임의 영원한 안식처 지명으로 끊임없이 변주된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — Historia Regum Britanniae', url: 'https://en.wikisource.org/wiki/Historia_Regum_Britanniae' },
        { label: 'Wikipedia — Historia Regum Britanniae', url: 'https://en.wikipedia.org/wiki/Historia_Regum_Britanniae' },
        { label: 'Wikipedia — Avalon', url: 'https://en.wikipedia.org/wiki/Avalon' },
        { label: '위키백과 — 아발론', url: 'https://ko.wikipedia.org/wiki/%EC%95%84%EB%B0%9C%EB%A1%A0' },
        { label: 'Wikimedia Commons — 번존스 〈아발론에서 마지막 잠에 든 아서〉', url: 'https://commons.wikimedia.org/wiki/File:Burne-Jones_Last_Sleep_of_Arthur_in_Avalon_v2.jpg' }
      ]
    }
  },
  {
    id: 'naglfar',
    no: 86,
    nameKo: '나글파르',
    nameEn: 'NAGLFAR',
    nameOrig: 'Naglfar',
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'artifact',
    tags: ['북유럽', '언데드', '수생'],
    summary: '세상을 떠난 자들의 깎이지 않은 손톱과 발톱을 모아 건조되어, 라그나로크의 홍수가 닥칠 때 거인 무리를 싣고 출항한다는 거대한 망자의 전함.',
    culture: ['북유럽 에다(Edda) 종말론 및 장례 손톱 정돈 관습'],
    origin: {
      firstRecorded: '《고 에다》 〈무녀의 예언(Völuspá)〉 제50연 및 《산문 에다》 〈귈피의 속임수〉(13세기)',
      culture: '시신의 손·발톱을 깎아 종말의 배 완성을 늦추려 했던 스칸디나비아·게르만 장례 금기',
      spread: '아이슬란드·스웨덴(툴스토르프 룬스톤 등 바이킹 석각)을 비롯한 북유럽 전역',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'bifrost', type: 'influenced_by', confidence: 'confirmed', note: '《고 에다》와 《산문 에다》에서 라그나로크가 도래할 때 나글파르가 닻을 풀고 무스펠의 자식들이 비프로스트를 무너뜨리며 동시 진격하는 종말 쌍' }
    ],
    relatedIds: ['bifrost'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/naglfar.webp',
      epigraph: '깎지 않은 손발톱으로 엮은 배가 닻을 풀었다.',
      paragraphs: [
        "유빙이 밀려드는 극지 해역의 탐사 잠수정 수중 광학 카메라가 빙하 하부 해저에 좌초된 선체 잔해를 비췄다. 목재나 강철 대신 켜켜이 압착되어 황백색 각질 비늘처럼 중첩된 수백만 조각의 판들이 선체 늑골을 이루고 있었으며, 탐조등 빛이 닿자 선체에 붙은 수많은 손톱 조각들이 물살 없이 동시에 떨리며 수압 센서를 과부하시켰다."
      ]
    },
    blue: {
      image: 'media/blue/naglfar.webp',
      caption: '10세기 말 스웨덴 스코네 툴스토르프 룬스톤(DR 271)에 새겨진 나글파르 추정 늑대·선박 석각 (CC BY-SA 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '나글파르(Naglfar)는 북유럽 신화의 최후 전쟁 라그나로크 때 요툰헤임 혹은 헬헤임에서 거인과 망자 군세를 싣고 아스가르드로 출항하는 신화 속 전함이다.',
            '쇠나 참나무가 아니라 오직 죽은 사람의 잘리지 않은 손톱과 발톱만으로 건조되는 거대한 배이며, 홍수가 닥쳐 닻줄이 풀릴 때까지 신들이 완공을 늦추려 장례 시 손발톱을 깎게 만든 불길한 유물이다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 노르드어 ‘나글(Nagl, 손톱/발톱)’과 ‘파르(Far, 항해선)’가 합쳐져 직역하면 ‘손톱 배(Nail-farer)’가 된다. 스노리 스투를루손의 《산문 에다》 〈귈피의 속임수〉에서는 나글파르의 완공을 늦추기 위해선 사람이 숨을 거두기 전 반드시 손발톱을 짧게 깎아 주어야 한다는 장례 윤리로 연결지었으며, 학계에서는 인도유럽어권 고대 사체 훼손 방지·주술 금기 전통에서 기원했다고 본다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '〈무녀의 예언〉에 따르면 미드가르드 뱀 요르문간드가 몸을 뒤틀어 온 대지에 대홍수를 일으키면 뭍에 묶여 있던 나글파르의 닻줄이 풀리며 물 위로 떠오른다. 〈무녀의 예언〉에서는 거인 흐륌(Hrym)이, 스노리의 《산문 에다》에서는 포박에서 풀려난 로키가 키를 잡고 무스펠과 헬의 전사들을 이끌어 비그리드(Vígríðr) 평원으로 진격한다고 전한다. 스웨덴 스코네에 서 있는 바이킹 시대 툴스토르프 룬스톤의 짐승 뱃머리 선박 부조가 나글파르를 새긴 유적이라는 해석도 널리 알려져 있다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '‘죽은 자의 손톱으로 만든 거대 유령 전함’이라는 기괴하고 강렬한 이미지 덕분에 현대 다크 판타지와 게임에서 단골로 호출된다. 《더 위쳐 3: 와일드 헌트》에서 차원을 넘어오는 와일드 헌트의 해골 기함, 《월드 오브 워크래프트》의 망자의 항해 던전, 《파이어 엠블렘》 및 릭 라이어던의 소설 등에서 공포의 항해선으로 변주된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — The Prose Edda (Gylfaginning)', url: 'https://en.wikisource.org/wiki/The_Prose_Edda_(1916_translation_by_Arthur_Gilchrist_Brodeur)/Gylfaginning' },
        { label: 'Wikisource — Poetic Edda', url: 'https://en.wikisource.org/wiki/Poetic_Edda' },
        { label: 'Wikipedia — Naglfar', url: 'https://en.wikipedia.org/wiki/Naglfar' },
        { label: 'Wikimedia Commons — 툴스토르프 룬스톤 나글파르 추정 부조', url: 'https://commons.wikimedia.org/wiki/File:Tullstorpstenen,_DR_271,Tullstorp_1-1,_Runristning_(Nagelfar).jpg' }
      ]
    }
  },
  {
    id: 'el-dorado',
    no: 87,
    nameKo: '엘도라도',
    nameEn: 'EL DORADO',
    nameOrig: 'El Dorado',
    region: 'americas',
    regionLabel: 'SOUTH AMERICA',
    caseType: 'site',
    tags: ['아메리카', '수생'],
    summary: '원래는 온몸에 금가루를 바르고 신성한 호수로 뛰어들던 무이스카 족장의 의식이었으나, 정복자들의 욕망 속에서 안데스 깊은 곳에 숨겨진 황금 도시로 변모한 신기루 유적.',
    culture: ['콜롬비아 안데스 무이스카(Muisca) 호수 제의 및 대항해시대 탐험 전설'],
    origin: {
      firstRecorded: '16세기 스페인 정복 연대기(곤살로 히메네스 데 케사다 원정대 및 후안 데 카스테야노스·프라이 페드로 시몬 기록)',
      culture: '안데스 산맥 구아타비타(Guatavita) 호수의 무이스카 신성 왕권 정화 의식과 유럽 황금향 환상',
      spread: '남아메리카 안데스·아마존·오리노코 유역 전역의 정복 탐험을 거쳐 세계적 유토피아·탐욕 신화로 확산',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/el-dorado.webp',
      epigraph: '황금 가루 의식은 헛된 도시의 전설이 되었다.',
      paragraphs: [
        '고산 칼데라 호수 바닥을 탐사하던 잠수정 조종석 캠에 퇴적토 사이로 깎은 석재 계단이 찍혔다. 로봇 팔이 황금 뗏목 조각을 건져 선실로 들이자마자 미세한 물방울 틈으로 번진 씻기지 않는 점성 수지와 금분이 잠수정 창과 조종사의 맨손등을 뒤덮었고, 조종사는 심박 경보가 울리는 가운데 방향 감각을 잃은 채 GPS가 가리킨 오지 수심으로 기수를 꺾었다.'
      ]
    },
    blue: {
      image: 'media/blue/el-dorado.webp',
      caption: '테오도르 드 브리(Theodor de Bry)의 《아메리카》 제8부 수록 무이스카 ‘황금 인간(El Dorado)’ 동판화(1599, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '엘도라도(El Dorado)는 본디 장소가 아니라 스페인어로 온몸에 금가루를 바른 ‘황금 인간(도금된 족장)’을 가리키던 호칭이었다.',
            '무이스카 족장이 순금 가루를 바르고 호수로 뛰어들던 의식이 정복자들의 욕망 속에서 부풀어 올라, 결국 안데스와 아마존 정글 어딘가에 순금으로 지어진 미지의 제국과 유적이 숨겨져 있다는 신기루 도시 전설로 변모했다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '역사적 기원은 오늘날 콜롬비아 보고타 북동쪽 안데스 고산의 구아타비타 호수(Laguna de Guatavita)에서 행해진 무이스카 족의 즉위식이었다. 새 족장(지파 Zipa)은 온몸에 송진 기름을 바른 뒤 순금 가루를 뿌려 황금빛 몸을 만들고, 에메랄드와 황금 공물을 가득 실은 갈대 뗏목을 타고 호수 한가운데로 나아가 보물을 물속에 바친 뒤 몸을 씻어 내렸는데, 이 의식을 목격한 스페인 탐험가들의 구전이 신화의 씨앗이 됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '곤살로 피사로, 프란시스코 데 오레야나, 안토니오 데 베리오, 그리고 영국의 월터 롤리 경에 이르기까지 수백 명의 탐험대가 안데스 고원과 오리노코강·아마존 정글을 헤매며 엘도라도의 기원지 ‘마노아(Manoa)’ 혹은 호수 ‘파리메(Parime)’를 찾았으나 수많은 이들이 풍토병과 기아 속에 목숨을 잃었다. 이 과정에서 원래의 족장 의식은 지도 위를 떠다니는 유령 도시 전설로 뒤바뀌었으며, 1969년 보고타 인근 동굴에서 황금 뗏목 유물(‘무이스카 황금 뗏목’)이 출토되며 실제 역사적 의식의 존재가 재확인됐다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '에드거 앨런 포의 시 〈엘도라도〉와 볼테르의 《캉디드》에서 부질없는 욕망의 알레고리로 쓰인 이래, 드림웍스 애니메이션 《엘도라도》, 《언차티드: 엘도라도의 보물》, 《인디아나 존스》 시리즈 등에서 탐험가들이 목숨을 거는 잃어버린 황금 문명의 대명사로 활용되고 있다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — El Dorado', url: 'https://en.wikipedia.org/wiki/El_Dorado' },
        { label: 'Wikipedia — Muisca raft', url: 'https://en.wikipedia.org/wiki/Muisca_raft' },
        { label: '위키백과 — 엘도라도', url: 'https://ko.wikipedia.org/wiki/%EC%97%98%EB%8F%84%EB%9D%BC%EB%8F%84' },
        { label: 'Wikimedia Commons — 테오도르 드 브리 〈황금 인간〉(1599)', url: 'https://commons.wikimedia.org/wiki/File:Theodor_de_Bry%27s_Golden_Man.png' }
      ]
    }
  },
  {
    id: 'book-of-thoth',
    no: 88,
    nameKo: '토트의 서',
    nameEn: 'BOOK OF THOTH',
    nameOrig: 'Book of Thoth / mdꜣt n Ḏḥwtj',
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'artifact',
    tags: ['이집트', '유물', '괴담'],
    summary: '신의 지혜가 담긴 두 개의 주문이 기록되어, 필멸자가 훔쳐 읽으면 만물의 언어를 깨닫는 대신 가문의 멸망을 부른다는 고대 이집트의 금서 두루마리.',
    culture: ['고대 이집트 프톨레마이오스 왕조 민중문자 설화 및 헤르메스 비전 전통'],
    origin: {
      firstRecorded: '프톨레마이오스 시대 민중문자(Demotic) 파피루스 〈세트네 캄와스와 나네페르캅타의 이야기(Setne I)〉(기원전 3세기·카이로 박물관 CG 30646)',
      culture: '고대 이집트 문자·마법의 신 토트(지혜·서기) 신앙과 신적 지식 도용 금기 서사',
      spread: '그리스-로마 시대 이집트 헬레니즘 마법 파피루스 및 근대 오컬트 문헌 전반으로 전승',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'eye-of-horus', type: 'influenced_by', confidence: 'probable', note: '고대 이집트 《사자의 서》와 내세 마법 문헌에서 토트가 부서진 호루스의 눈을 치유·복원하고 신성 문자의 권능을 주관하는 신앙권을 공유함' }
    ],
    relatedIds: ['eye-of-horus'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/book-of-thoth.webp',
      epigraph: '두 줄 주문을 읽은 자는 산 채로 못 돌아왔다.',
      paragraphs: [
        '고서 보존실 저산소 진열장의 야간 고정 CCTV 프레임 안에서 말려 있던 낡은 파피루스 두루마리 끝이 아무 동력 없이 천천히 펼쳐졌다. 관제실에서 확대 화면을 살피던 당직 학예사가 인터콤을 눌러 원격 해독 메모를 녹음한 직후, 진열장 유리 안쪽 표면에 서릿발 같은 균열이 번지며 카메라 적외선 보정 색감이 전부 검붉게 뒤집히기 시작했다.'
      ]
    },
    blue: {
      image: 'media/blue/book-of-thoth.webp',
      caption: '이메넴사우프(Imenemsauf) 《사자의 서》 파피루스 중 태양 배 위의 따오기 머리 신 토트(우측, 제21왕조, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '토트의 서(Book of Thoth)는 고대 이집트 문자와 마법·천문의 신 토트가 직접 썼다고 전해지는 전설의 금서 두루마리다.',
            '두 개의 비밀 주문이 담겨 이를 해독하면 만물의 언어와 신들의 권능을 깨우치지만, 쇠·청동·상아·금 궤 속에 독사와 전갈이 지키는 봉인을 깨고 훔쳐 읽은 자는 반드시 신의 진노와 가문의 멸망을 맞는다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 이집트 전승 문헌 〈세트네 캄와스 이야기(Setne I)〉의 중심 소재로, 역사적 실존 인물인 람세스 2세의 넷째 아들 카엠와세트(Khaemweset) 왕자를 모델로 삼아 창작된 고대 마법 소설에서 비롯되었다. 후대 헬레니즘 시대에는 이집트 사원 사제들이 전수하던 입문 문답 텍스트군과 헤르메스 트리스메기스토스의 비전 서적 전반을 일컫는 대명사로도 쓰였다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '이야기에 따르면 토트의 서는 본래 콥토스 인근 나일강 바닥에 쇠·청동·상아·금 등으로 겹겹이 싼 궤 속에 숨겨져 독사와 전갈들이 지키고 있었다. 왕자 나네페르캅타가 주술로 괴수들을 뚫고 책을 손에 넣었으나, 격노한 토트 신과 라의 뜻에 의해 아내와 아들이 차례로 익사하고 자신마저 비통 속에 생을 마감해 책과 함께 묻혔다. 수 세기 뒤 호기심에 무덤을 도굴해 책을 빼앗은 세트네 역시 끔찍한 환각으로 제 손으로 자녀를 해치는 환상을 겪은 뒤에야 전율하며 무덤에 책을 돌려놓고 봉인했다고 전한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '알레이스터 크롤리의 1944년 오컬트 타로 해설서 《토트의 서》로 근대 신비주의에 강력한 흔적을 남겼으며, 영화 《미이라(1999)》의 ‘태양의 금서’와 ‘죽은 자의 서’, 게임 《에이지 오브 미쏠로지》와 각종 오컬트 추리 소설에서 금지된 고대 이집트 지식의 정점으로 재해석된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Book of Thoth', url: 'https://en.wikipedia.org/wiki/Book_of_Thoth' },
        { label: 'Wikipedia — Setne Khamwas and Si-Osire', url: 'https://en.wikipedia.org/wiki/Setne_Khamwas_and_Si-Osire' },
        { label: 'Wikisource — The Papyrus of Ani', url: 'https://en.wikisource.org/wiki/The_Papyrus_of_Ani' },
        { label: '위키백과 — 토트', url: 'https://ko.wikipedia.org/wiki/%ED%86%A0%ED%8A%B8' },
        { label: 'Wikimedia Commons — 이메넴사우프 파피루스(토트)', url: 'https://commons.wikimedia.org/wiki/File:Thoth_and_Khepri_from_the_Papyrus_of_Imenemsauf.jpg' }
      ]
    }
  },
  {
    id: 'canopic-jars',
    no: 89,
    nameKo: '카노푸스 단지',
    nameEn: 'CANOPIC JARS',
    nameOrig: 'Canopic Jars',
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'artifact',
    tags: ['이집트', '유물', '언데드'],
    summary: '미라 제작 때 적출한 망자의 네 장기를 호루스의 네 아들 형상 뚜껑 아래 봉인해, 사후 부활 때까지 썩지 않게 지켜 주던 고대 이집트 장례 항아리 4구.',
    culture: ['고대 이집트 미라 방부 처리 의례 및 《사자의 서》 제151장 수호 신앙'],
    origin: {
      firstRecorded: '고왕국 제4왕조 왕비 헤테프헤레스 무덤 부장품(기원전 2600년경) 및 《사자의 서》 제151장(신왕국 이후)',
      culture: '육체 장기의 보존 없이는 카(Ka)와 바(Ba)가 내세에 부활할 수 없다는 이집트 영생 사상',
      spread: '이집트 전역 왕실·귀족 무덤 부장품 및 후대 지중해 세계 고고학 전승',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'anubis', type: 'influenced_by', confidence: 'confirmed', note: '《사자의 서》 제151장 및 미라 방부 처리 의례에서 자칼 신 아누비스의 감독 아래 호루스의 네 아들이 장기를 봉인·수호하는 핵심 쌍' }
    ],
    relatedIds: ['anubis'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/canopic-jars.webp',
      epigraph: '네 짐승 뚜껑 아래 망자의 숨결이 잠들었다.',
      paragraphs: [
        '박물관 지하 유물 정리실의 고해상도 CCTV 화면 속에 진열 선반 위로 올려진 석회암 항아리 네 개가 잡혀 있었다. 실내 습도가 최저치로 잠겨 있는데도 항아리 목 틈새로 점성 짙은 붉은 송진액이 한 방울씩 배어 나왔고, 동시에 사람·개코원숭이·자칼·매 머리 모양 뚜껑 네 개의 안구 인각 부위가 한결같이 카메라 렌즈 정면을 응시한 채 겹쳐 보였다.'
      ]
    },
    blue: {
      image: 'media/blue/canopic-jars.webp',
      caption: '호루스의 네 아들(임세티·하피·두아무테프·케베흐세누에프) 뚜껑을 얹은 카노푸스 단지 4구 세트(대영박물관 소장, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '카노푸스 단지(Canopic Jars)는 고대 이집트에서 미라 방부 처리 시 시신에서 적출한 간·폐·위·창자를 각각 보존하던 4개 1조의 장례 항아리다.',
            '신왕국 말기부터 호루스의 네 아들(사람·개코원숭이·자칼·매 머리)을 본뜬 뚜껑을 얹어 사후 부활 때까지 네 장기가 썩지 않도록 지키는 수호 용기로 제작됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 그리스 뱃사람들이 나일강 하구 카노푸스(Canopus) 항구에서 숭배되던, 사람 머리 모양 뚜껑이 달린 항아리형 오시리스 신상을 보고 ‘카노푸스 항아리’라 오인해 부른 데서 서구 명칭이 유래했다. 고왕국 초기에는 밋밋한 원반 뚜껑이었다가 중왕국에 이르러 모두 사람 얼굴을 깎았으며, 제19왕조 신왕국 말기부터 호루스의 네 아들 도상으로 정형화됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '네 개의 항아리는 각각 호루스의 네 아들과 네 수호 여신의 가호 아래 놓였다. 사람 머리의 임세티(이시스 수호)는 간을, 개코원숭이 머리의 하피(네프티스 수호)는 폐를, 자칼 머리의 두아무테프(네이트 수호)는 위장을, 매 머리의 케베흐세누에프(세르케트 수호)는 창자를 지켰으며, 제3중간기 이후 장기 방부 기술이 바뀌어 장기를 다시 복강에 집어넣던 시대에도 의례상 속이 빈 ‘가짜 카노푸스 단지’ 4구만큼은 반드시 무덤에 함께 부장했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '영화 《미이라》 시리즈에서 이모텝의 재생과 연인 아낙수나문의 심장·장기를 소환하는 핵심 고대 의례 소품으로 널리 알려졌으며, 《유희왕》·《문나이트》·《어쌔신 크리드 오리진》 등 이집트 기반 매체에서 봉인된 육체와 저주의 짝 유물로 빈번히 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — The Papyrus of Ani', url: 'https://en.wikisource.org/wiki/The_Papyrus_of_Ani' },
        { label: 'Wikipedia — Canopic jar', url: 'https://en.wikipedia.org/wiki/Canopic_jar' },
        { label: '위키백과 — 카노푸스 단지', url: 'https://ko.wikipedia.org/wiki/%EC%B9%B4%EB%85%B8%ED%91%B8%EC%8A%A4_%EB%8B%A8%EC%A7%80' },
        { label: 'Wikimedia Commons — 대영박물관 카노푸스 단지 4구', url: 'https://commons.wikimedia.org/wiki/File:Canopic_jars_BM_4SoH.jpg' }
      ]
    }
  },
  {
    id: 'andvaranaut',
    no: 90,
    nameKo: '안드바라나우트',
    nameEn: 'ANDVARANAUT',
    nameOrig: 'Andvaranaut / Andvaranautr',
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'artifact',
    tags: ['북유럽', '유물'],
    summary: '난쟁이 안드바리가 강탈당한 끝에 저주를 내린 황금 반지로, 손에 넣은 자마다 탐욕에 미쳐 피붙이까지 살해하고 파멸에 이르게 했다는 북유럽의 마환.',
    culture: ['북유럽·게르만 볼숭 사가 및 니벨룽겐 전승'],
    origin: {
      firstRecorded: '《고 에다》 〈레긴의 노래(Reginsmál)〉, 《산문 에다》 〈시어법〉 및 《볼숭그 일족의 사가》(13세기)',
      culture: '황금의 증식력과 그에 얽힌 혈족 살육·복수 저주를 상징하는 게르만 반지 사가 전통',
      spread: '아이슬란드 에다·사가에서 중세 독일 《니벨룽겐의 노래》·바그너 《니벨룽의 반지》로 전개',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'fafnir', type: 'origin', confidence: 'confirmed', note: '《볼숭그 일족의 사가》에서 로키에게 강탈당한 저주의 반지 안드바라나우트를 차지하려 파프니르가 부친을 살해하고 용으로 변이하는 직접 발단' },
      { targetId: 'tyrfing', type: 'influenced_by', confidence: 'probable', note: '드워프에게 강탈당하자마자 소유자와 가문을 대대로 파멸로 모는 북유럽 사가의 드워프 저주 보물 계보' }
    ],
    relatedIds: ['fafnir', 'tyrfing'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/andvaranaut.webp',
      epigraph: '마지막 금반지는 모든 주인의 목숨을 요구했다.',
      paragraphs: [
        "강바닥 준설 작업 중 인양된 흙더미를 비추던 바지선 갑판 CCTV에 세공 흔적이 낡은 금반지 하나를 주워 든 작업자의 모습이 기록됐다. 장갑을 벗고 손가락에 반지를 꿰는 순간 작업함 속 동전들이 두 배로 불어나는 듯한 착시와 함께 카메라 앞 선원들의 눈빛이 사납게 일그러졌고, 오디오 트랙엔 철제 삽을 치켜들며 서로를 노리는 거친 고함과 쇠 부딪히는 소리만 남았다."
      ]
    },
    blue: {
      image: 'media/blue/andvaranaut.webp',
      caption: '11세기 초 스웨덴 우플란드 드레블레 룬스톤(U 1163)에 새겨진 반지 안드바라나우트를 든 인물과 파프니르 도상 (CC BY 2.5)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '안드바라나우트(Andvaranaut)는 북유럽 신화와 영웅 사가에 등장하는 저주받은 황금 반지다.',
            '황금을 찾아내고 스스로 불어나게 하는 신비한 힘을 지녔지만, 강제로 반지를 빼앗긴 난쟁이 안드바리가 내린 끔찍한 저주 때문에 손에 넣은 주인마다 탐욕과 피붙이 살해·파멸로 치닫게 만든다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 노르드어로 ‘안드바리의 선물·보물(Andvari\'s Gem/Gift)’을 뜻한다. 물고기(창꼬치) 모습으로 폭포 아래 숨어 지내던 난쟁이 장인 안드바리(Andvari, ‘조심스러운 자’)의 보물고에서 비롯됐으며, 이후 게르만 신화권의 알베리히(Alberich)와 라인강 황금 반지 전설로 계승됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '오딘·회니르와 여행하던 로키가 수달로 변신해 있던 오트르를 실수로 죽이자, 아버지 흐레이드마르는 오트르의 가죽을 안팎으로 채울 만큼의 황금으로 목숨값을 물라고 요구했다. 로키는 바다 여신 란의 그물로 안드바리를 잡아 모든 황금을 긁어모은 뒤 그가 마지막까지 쥐고 있던 금반지 하나마저 억지로 빼앗았는데, 분노한 안드바리는 이 반지가 닿는 모든 주인을 죽음으로 이끌리라 저주했다. 그 저주는 흐레이드마르의 아들 파프니르가 반지를 독차지하려 부친을 살해해 용이 되는 것으로 시작해, 용을 죽인 시구르드·브륀힐드·군나르와 부르군트 왕가 몰락까지 피의 연쇄를 불렀다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '리하르트 바그너의 거대 오페라 4부작 《니벨룽의 반지》를 탄생시킨 원형 유물이며, J.R.R. 톨킨이 《호빗》과 《반지의 제왕》의 ‘절대반지(One Ring)’—소유자를 타락시키고 멸망으로 이끄는 마환 모티프—를 구상하는 데 가장 큰 영감을 준 신화 원형으로 널리 연구된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — The Story of the Volsungs', url: 'https://en.wikisource.org/wiki/The_Story_of_the_Volsungs' },
        { label: 'Wikipedia — Andvaranaut', url: 'https://en.wikipedia.org/wiki/Andvaranaut' },
        { label: 'Wikimedia Commons — 드레블레 룬스톤 안드바라나우트 부조(U 1163)', url: 'https://commons.wikimedia.org/wiki/File:U1163_Dr%C3%A4vle_-_KMB_-_16000300012808.jpg' }
      ]
    }
  },
  {
    id: 'solomons-ring',
    no: 91,
    nameKo: '솔로몬의 반지',
    nameEn: 'SOLOMON\'S RING',
    nameOrig: 'Solomon\'s Ring / חֹתָם שְׁלֹמֹה',
    region: 'middle-east',
    regionLabel: 'MIDDLE EAST',
    caseType: 'artifact',
    tags: ['중동', '유물', '악마'],
    summary: '황동과 쇠에 신의 이름이 새겨진 인장 반지로, 이를 낀 왕에게 하늘과 땅의 악령·진을 굴복시켜 사역할 권능을 부여했다는 중세 아브라함계 비전의 인장.',
    culture: ['고대 후기 유대 미드라시·《솔로몬의 유언》 및 중세 이슬람·서구 마법서 전통'],
    origin: {
      firstRecorded: '헬레니즘 유대 외경 《솔로몬의 유언(Testament of Solomon)》(1~5세기경), 바빌로니아 《탈무드》(기틴 68a) 및 중세 이슬람 해설서',
      culture: '성전 건축 설화와 지중해·근동 인장(Seal) 주술·퇴마 비전의 결합',
      spread: '유대교·기독교 외경과 이슬람 설화를 거쳐 중세·르네상스 서유럽 오컬트 마법서(《레메게톤》)로 확산',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'djinn', type: 'influenced_by', confidence: 'confirmed', note: '중세 이슬람 설화와 《천일야화》 등에서 진(Djinn)과 악령을 제압하고 구리 항아리에 봉인하는 권능의 매개인 인장 반지' }
    ],
    relatedIds: ['djinn'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/solomons-ring.webp',
      epigraph: '밀랍 위 인장이 찍힐 때마다 영들이 꿇었다.',
      paragraphs: [
        '고고학 유물 세척실의 좁은 작업대 위 매크로 검사 카메라가 녹슨 청동 인장 반지의 육각별 음각면을 비추는 동안, 작업실 구석 봉인 납단지 뚜껑 틈에서 쇳가루가 기둥처럼 솟구쳤다. 확성기가 연결되지 않았는데도 마이크로폰 오디오 파형에만 일흔두 겹으로 겹친 거친 숨소리가 번졌고, 인장이 거꾸로 회전하자 카메라 화면의 시간 표시가 아예 멎어 버렸다.'
      ]
    },
    blue: {
      image: 'media/blue/solomons-ring.webp',
      caption: '대영도서관 소장 히브리어 마법 필사본 《클라비쿨라 살로모니스(솔로몬의 열쇠)》 제35a엽 인장도(BL Oriental MS 14759, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '솔로몬의 반지(Seal of Solomon)는 지혜로운 왕 솔로몬이 신으로부터 부여받아 악령과 진(Djinn)을 굴복시키고 사역할 수 있게 해 주었다는 전설의 인장 반지다.',
            '신의 이름과 오각성·육각성 인장 문양이 새겨진 황동과 무쇠(두 금속의 결합) 반지로 전해지며, 선한 진과 사악한 악령을 나누어 제어하고 새와 짐승의 언어를 알아듣는 권능을 부여한다고 묘사됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '유대교와 초기 기독교권의 《솔로몬의 유언(Testament of Solomon)》에서는 대천사 미카엘이 솔로몬에게 야훼의 신명(神名)이 새겨진 반지를 건네주어 성전 건축을 방해하는 악령들을 굴복시켰다고 기록된다. 이슬람 전통(‘카탐 술라이만’)에서는 황동과 무쇠 두 금속으로 이루어져 선한 진은 황동 면으로, 사악한 악령은 무쇠 면으로 다스렸다는 설화가 덧붙었으며, 상징 도형으로는 주로 오각성(펜타그램)이나 육각성(헥사그램·훗날 다윗의 별)이 그려졌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '반지에 관한 대표적 구전으로 《탈무드》와 이슬람 주석에 실린 ‘아스모데우스(또는 사크르) 찬탈담’이 유명하다. 솔로몬이 교만해지자 악령 왕이 그를 속여 반지를 빼앗은 뒤 솔로몬 행세를 하며 40일간 왕좌에 앉았고, 왕위를 잃고 떠돌던 솔로몬은 악령이 깊은 바다에 내던진 반지를 삼킨 물고기 배 속에서 기적처럼 되찾아 왕좌를 회복했다. 《천일야화》의 놋쇠 항아리 봉인 역시 바로 이 솔로몬의 납 인장으로 막혀 있었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '중세 마법서 《클라비쿨라 살로모니스》와 17세기 《솔로몬의 작은 열쇠(레메게톤)》를 통해 서구 오컬트 마법진과 72악마 소환술의 근간이 됐으며, 모로코 국기와 오컬트 만화·판타지 《마기》, 《페이트》 시리즈의 72주 마신 소환 모티프로 끊임없이 재창조되고 있다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Testament of Solomon', url: 'https://en.wikipedia.org/wiki/Testament_of_Solomon' },
        { label: 'Wikipedia — Seal of Solomon', url: 'https://en.wikipedia.org/wiki/Seal_of_Solomon' },
        { label: '위키백과 — 솔로몬', url: 'https://ko.wikipedia.org/wiki/%EC%86%94%EB%A1%9C%EB%AA%AC' },
        { label: 'Wikimedia Commons — 《솔로몬의 열쇠》 히브리 필사본 BL Or. 14759', url: 'https://commons.wikimedia.org/wiki/File:Clavicula_Salomonis_BL_Oriental_14759_35a.jpg' }
      ]
    }
  },
  {
    id: 'bulgasari',
    no: 92,
    nameKo: '불가사리',
    nameEn: 'BULGASARI',
    nameOrig: 'Bulgasari / 不可殺伊',
    region: 'east-asia',
    regionLabel: 'KOREA',
    caseType: 'entity',
    tags: ['한국', '괴수', '키메라'],
    summary: '밥알을 뭉쳐 빚은 작은 인형이 바늘과 무쇠를 먹어 치우며 집채만큼 불어난 뒤, 불로도 죽일 수 없어 온 성읍을 태웠다는 한국 설화의 식철 괴수.',
    culture: ['고려 말·조선 시대 한반도 구전 설화 및 한문 야담'],
    origin: {
      firstRecorded: '조재삼 《송남잡지(松南雜識)》(19세기) 및 《청야만집(靑野漫輯)》 등 조선 후기 야담·설화집',
      culture: '고려 말 국운 쇠퇴 징조 및 무쇠·불의 재앙과 결합된 한국 독자 괴수 전승',
      spread: '개성·한반도 전역 구전 민담 및 근대 구전 채록집',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/bulgasari.webp',
      epigraph: '쇠를 씹어 불어난 짐승은 불길째 걸어 나왔다.',
      paragraphs: [
        '폐쇄된 제철소 야적장에서 한밤중 고열 경보가 울렸을 때, 쌓아 둔 두꺼운 H빔 철근 더미는 이미 안쪽으로 굽어지며 무너져 내린 상태였다.',
        '현장에 출동한 소방대원 앞 화염 속에는 코끼리 코와 두꺼운 바늘 털 가죽 같은 검은 덩치가 시뻘건 불길을 온몸에 붙인 채 쇳덩이를 으스러뜨리며 천천히 고개를 돌리고 있었다.'
      ]
    },
    blue: {
      image: null,
      caption: '',
      missingReason: '조선 후기 야담집과 구전 설화로 주로 전해지며, 고려·조선 당대의 검증된 원전 당사자 도판이 확인되지 않아 후대 맥(貘) 도상 등 불확실한 이미지를 임의 대체하지 않고 비워 두었습니다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '불가사리(不可殺伊)는 ‘죽일 수 없다’ 또는 ‘불(火)로 가히 죽일 수 없다’는 뜻을 지닌 한국의 전설적 괴수다.',
            '곰의 몸에 코끼리의 코, 무소의 눈, 소의 꼬리, 호랑이의 다리가 뒤섞인 기이한 모습으로 묘사되며, 오직 쇠만을 먹이로 삼아 바늘에서 시작해 무기까지 먹어 치우며 집채만큼 불어나고 불조차 두려워하지 않는다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '명칭은 한자 음차 ‘불가살(不可殺)’에서 비롯됐으나 후대 ‘화(火)가살’ 즉 불로 죽여야 할 짐승 또는 불을 몰고 다니는 괴수로도 풀이되었다. 19세기 조재삼의 《송남잡지》 등에 따르면 고려 말 승려 사냥 때 피신하던 스님이 밥알을 뭉쳐 작은 짐승을 빚고 바늘을 먹여 키운 데서 유래했다고 기록되며, 혼란기 민심이 투영된 종말론적 설화로 분석된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '고려 조정의 병사들이 아무리 창칼로 베어도 모든 무쇠 무기를 씹어 먹어 치우는 바람에 궁지에 몰린 관군이 마침내 장작더미를 쌓아 불로 태워 죽이려 했다. 그러나 이 괴수는 타오르는 맹화조차 죽지 않고 오히려 몸에 불을 붙인 채 송도 온 시내로 뛰쳐나와 가옥을 전부 불살랐다고 전해지며, 이 설화가 훗날 왕조 교체를 예견한 괴이담으로 남았다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '해양생물 ‘불가사리(별불가사리)’의 국명 어원이 되었으며, 한국·북한 합작 특촬 괴수 영화 《불가사리》(1985)를 비롯해 수많은 판타지 소설·웹툰·게임에서 쇠를 먹고 진화하는 한국적 강철 괴수의 대표 원형으로 자리매김했다.'
          ]
        }
      ],
      refs: [
        { label: '위키백과 — 불가사리 (신화)', url: 'https://ko.wikipedia.org/wiki/%EB%B6%88%EA%B0%80%EC%82%AC%EB%A6%AC' },
        { label: 'Wikipedia — Bulgasari', url: 'https://en.wikipedia.org/wiki/Bulgasari' }
      ]
    }
  },
  {
    id: 'nue',
    no: 93,
    nameKo: '누에',
    nameEn: 'NUE',
    nameOrig: 'Nue / 鵺',
    region: 'east-asia',
    regionLabel: 'JAPAN',
    caseType: 'entity',
    tags: ['일본', '키메라', '괴수', '괴담'],
    summary: '원숭이 머리에 너구리 몸, 호랑이 발과 뱀 꼬리를 달고 한밤중 검은 구름을 몰고 궁궐 지붕 위에 내려앉아 흉조의 울음을 터뜨렸다는 일본의 합체 요괴.',
    culture: ['일본 헤이안·가마쿠라 시대 궁중 괴담 및 군담소설 《헤이케 이야기》'],
    origin: {
      firstRecorded: '《헤이케 이야기(平家物語)》 권4 〈누에〉(13세기 성립) 및 《겐페이 성쇠기》',
      culture: '호랑지빠귀의 밤 울음소리에 대한 공포와 원령·병마 신앙의 결합',
      spread: '교토 궁중 설화에서 오사카 요도가와 하구(‘누에즈카’) 전승 및 노(能)·에도 우키요에로 확산',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/nue.webp',
      epigraph: '검은 구름이 내려앉으면 지붕 위에서 쇳소리가 난다.',
      paragraphs: [
      '그믐밤 전각 지붕에 먹구름이 걸리면 기와 위로 원숭이 얼굴에 뱀 꼬리를 단 형체가 올라온다. 소나무 사이로 찍힌 흑백 사진이 벌써 세 번째다.',
      '지붕 위에서 쇳소리가 울리는 동안엔 문을 걸어 잠그고 누워 있기만 하면 된다. 전임 관리인이 화살을 들다 마당에서 쓰러진 뒤로 아무도 위를 보지 않는다.'
    ]
    },
    blue: {
      image: 'media/blue/nue.webp',
      caption: '쓰키오카 요시토시(月岡芳年) 《신형삼십육괴선: 다이리에서 이노 하야타가 누에를 찌르는 그림》(1890, LACMA 소장, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '누에(鵺)는 일본 문학에 등장하는 대표적인 키메라형 요괴다.',
            '원숭이의 얼굴, 너구리의 몸통, 호랑이의 네 다리, 그리고 살아 움직이는 독사의 꼬리를 지녔으며, 한밤중 칠흑 같은 검은 구름에 싸여 나타나 구슬프고 기괴한 울음소리를 내며 궁정에 병마와 가위를 안긴다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '원래 ‘누에(鵺)’라는 말은 고대 《만엽집》 등에서는 깊은 밤 산속에서 으스스하게 울어 대는 새인 호랑지빠귀(*Zoothera dauma*)를 가리키는 명칭이었다. 헤이안 시대 궁중에 역병과 악몽이 돌던 공포가 《헤이케 이야기》에서 ‘누에의 울음소리를 내는 기형 짐승’으로 실체화되면서 오늘날의 요괴 도상이 확립됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《헤이케 이야기》에 따르면 1153년 고노에 천황이 매일 밤 검은 구름과 괴성에 시달려 병석에 눕자 명궁 미나모토노 요리마사가 부름을 받았다. 요리마사가 구름 한복판을 향해 활을 쏘아 맞히자 지붕에서 기괴한 합체 짐승이 떨어졌고, 시종 이노 하야타가 곧장 덮쳐 단도로 숨통을 끊었다. 시신은 우쓰보배(속이 빈 배)에 실려 가모강을 따라 흘려보냈으며, 오늘날에도 오사카에는 그 사체가 닿아 묻혔다는 ‘누에무덤(鵺塚)’ 전승이 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '‘정체를 종잡을 수 없는 인물을 비유하는 말’로 일본어 관용어에 살아남았으며, 요괴 만화 《누라리횬의 손자》·《지옥선생 누베》·《주술회전》의 식신과 게임 《인왕》·《데빌 서머너》 등에서 번개와 흑운을 몰고 다니는 합체 요수로 즐겨 차용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Nue', url: 'https://en.wikipedia.org/wiki/Nue' },
        { label: '위키백과 — 누에 (요괴)', url: 'https://ko.wikipedia.org/wiki/%EB%88%84%EC%97%90' },
        { label: 'Wikimedia Commons — 요시토시 〈이노 하야타와 누에〉(1890)', url: 'https://commons.wikimedia.org/wiki/File:Ii_No_Hayata_Kills_the_Nue_at_the_Imperial_Palace_LACMA_M.84.31.229.jpg' }
      ]
    }
  },
  {
    id: 'asura',
    no: 94,
    nameKo: '아수라',
    nameEn: 'ASURA',
    nameOrig: 'Asura / असुर',
    region: 'south-asia',
    regionLabel: 'INDIA',
    caseType: 'entity',
    tags: ['인도', '악마', '신격'],
    summary: '신들과 같은 태생이면서도 끊임없는 분노와 시기에 사로잡혀 삼면육비의 모습으로 영원한 전쟁을 벌인다는 베다·힌두·불교의 투쟁 반신 종족.',
    culture: ['고대 인도 베다·푸라나·힌두 신화 및 불교 육도·팔부중 전승'],
    origin: {
      firstRecorded: '《리그베다(Rigveda)》(기원전 1500~1200년경) 및 《마하바라타》·불교 《아함경》',
      culture: '초기 아리아인 천신·영적 힘(‘아수’) 관념에서 힌두 선신 데바와의 대립 및 불교 호법 팔부중으로의 재편',
      spread: '인도 아대륙에서 중앙아시아·티베트·중국·한반도·일본(고후쿠지 아수라 상)까지 확산',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'rahu', type: 'influenced_by', confidence: 'confirmed', note: '《마하바라타》 유해(乳海) 교반과 힌두 푸라나 신화에서 아수라 일족의 일원인 라후가 데바들의 감로수를 몰래 훔쳐 마시며 영원한 대립을 이어 감' }
    ],
    relatedIds: ['rahu'],
    ready: true,
    red: {
      image: 'media/red/asura.webp',
      epigraph: '분노를 버리지 못한 반신은 여섯 팔로 피를 좇았다.',
      paragraphs: [
        "붕괴된 암굴 사원에 진입한 구조대원의 모션 트래커가 오작동했다. 빈 공간 한복판에 사람 하나를 중심으로 여섯 상박과 세 개의 겹친 얼굴 좌표가 동시에 찍혔다.",
        "조명을 비추자 돌벽 사이로 창백한 다완(多腕)의 형체가 스쳤고, 쇠 부딪히는 전장 함성만 남았다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Brooklyn_Museum_-_The_Devi_defeats_Mahasura_Folio_from_a_Dispersed_Devi_Mahatmya_Series.jpg (Public domain)
      image: 'media/blue/asura.webp',
      caption: '18세기 인도 파하리 양식 《데비 마하트먀》 채색 세밀화 — 여신 데비와 격돌하는 인도 신화 원전의 아수라 군세, 브루클린 미술관 소장 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '아수라(Asura)는 고대 인도 신화에서 천상의 선신 데바(Deva)들과 권력 및 불멸의 감로수(암리타)를 두고 끝없이 전쟁을 벌이는 강대한 반신(Demi-god) 종족이다.',
            '분노와 시기심이 극에 달한 투쟁의 화신으로 그려지며, 동아시아 불교 조형 예술에서는 세 개의 얼굴과 여섯 개의 팔을 지닌 삼면육비(三面六臂) 도상으로 널리 알려졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '산스크리트어 ‘아수라(असुर)’는 본래 초기 《리그베다》에서 ‘신성한 생명력·영력을 지닌 자(아수 Asu)’를 뜻하는 존칭으로 아후라 마즈다(고대 페르시아 아베스타)와 어원을 공유했다. 그러나 후기 베다와 브라흐마나 시대에 접어들며 ‘수라(Sura·천신)가 아닌 자(A-sura)’ 또는 술을 멀리한 자라는 민간 어원이 덧씌워지면서, 점차 신들과 대립하는 오만하고 호전적인 악신·거인 집단으로 의미가 뒤집혔다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '힌두 푸라나에서는 발리·브리트라·라후·숨바와 니숨바 등 막강한 아수라 왕들이 세 차례 이상 신계(스바르가)를 정복해 인드라와 비슈누·두르가가 온 힘을 다해 몰아내야 했다고 전한다. 불교에서는 이들이 선행은 쌓았으나 분노와 아집(‘수라심’)을 버리지 못해 인간과 축생 사이의 ‘아수라 도(阿修羅道)’에 떨어졌다고 설명하며, 훗날 부처의 설법을 듣고 귀의해 팔부신중의 하나가 됐다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '나라 고후쿠지의 수려하면서도 고뇌 어린 소년 모습의 아수라 상은 일본 불교 미술의 대표 걸작으로 꼽히며, 현대에는 끝없는 피의 전장 ‘아수라장(阿修羅場)’이라는 일상어와 함께 《아수라의 분노》·《진 여신전생》·《원피스》 등 액션·판타지 작품에서 다완의 투신 모티프로 활발히 변주된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Asura', url: 'https://en.wikipedia.org/wiki/Asura' },
        { label: '위키백과 — 아수라', url: 'https://ko.wikipedia.org/wiki/%EC%95%84%EC%88%98%EB%9D%BC' },
        { label: 'Wikimedia Commons — 고후쿠지 아수라 상(1930s)', url: 'https://commons.wikimedia.org/wiki/File:ASURA_Kohfukuji.jpg' }
      ]
    }
  },
  {
    "id": "sekhmet",
    "no": 95,
    "nameKo": "세크메트",
    "nameEn": "SEKHMET",
    "nameOrig": "Sekhmet / Sḫmt",
    "region": "egypt",
    "regionLabel": "EGYPT",
    "caseType": "entity",
    "tags": [
      "이집트",
      "신격",
      "괴수"
    ],
    "summary": "태양신 라의 눈에서 태어난 사자 머리의 여신으로, 오만한 인류를 피의 강에 잠기게 할 만큼 무섭게 학살하다가 붉은 술에 취해 가까스로 멈췄다는 이집트의 파괴신.",
    "culture": [
      "고대 이집트 멤피스 트리아드(프타-세크메트-네페르템) 및 라의 눈 신화"
    ],
    "origin": {
      "firstRecorded": "신왕국 〈인류 파멸의 서(Book of the Heavenly Cow)〉(세티 1세·투탕카멘 무덤 벽문)",
      "culture": "고대 이집트 사막 열풍(역병의 바람)·왕권 수호 및 사자 여신 제의",
      "spread": "멤피스·카르나크 무트 신전(수백 기 섬록암 석상 봉헌) 등 이집트 전역 숭배",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "eye-of-horus",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "고대 이집트 〈인류 파멸의 서〉 등에서 태양신 라의 분노한 ‘라의 눈(Eye of Ra)’ 화신으로서 호루스·우제트 눈 수호·파괴 신화권을 공유함"
      }
    ],
    "relatedIds": [
      "eye-of-horus"
    ],
    "ready": true,
    "red": {
      "image": "media/red/sekhmet.webp",
      "epigraph": "열풍이 잦아들지 않으면 붉은 단지를 놓아두라.",
      "paragraphs": [
        "사흘째 이어진 붉은 모래바람과 원인 모를 집단 발열 속에서, 방역 반원은 폐채석장에 줄지어 놓인 붉은 발효주 단지 수십 개를 발견했다.",
        "야간 촬영본엔 코브라 원반을 인 암사자 머리의 형상이 깨진 단지 틈에 무릎을 꿇고 웅덩이를 들이키는 장면이 찍혔다. 다음 날 바람과 발열은 동시에 멎었으나, 사건은 무단 투기로만 종결됐다."
      ]
    },
    "blue": {
      "image": "media/blue/sekhmet.webp",
      "caption": "이집트 제18왕조 아멘호테프 3세 시기 제작된 검은 섬록암 세크메트 여신 좌상(루브르 박물관 소장, CC0)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "세크메트(Sekhmet)는 고대 이집트 신화에서 전쟁과 사막의 열풍, 그리고 역병과 치유를 동시에 관장하는 암사자 머리의 여신이다.",
            "암사자의 머리에 코브라(우라에우스)가 감긴 태양 원반을 이고 있으며, 파라오의 적을 불타는 입김으로 태워 버리는 파괴적 전사의 위상과 역병을 일으키고 달래는 이중적 권능을 함께 지닌다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "고대 이집트어 ‘세케메트(Sḫmt)’는 ‘강력한 여인(The Powerful One)’을 뜻하는 여성형 낱말이다. 멤피스 지역에서 창조신 프타(Ptah)의 아내이자 연꽃 신 네페르템의 어머니로 숭배되었으며, 해마다 사막에서 불어오는 뜨거운 모래바람(함신)과 전염병의 계절을 세크메트의 맹렬한 숨결로 여겨 매일 아침저녁 수백 기의 석상 앞에서 진정 제의를 올렸다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "신왕국 왕실 무덤에 새겨진 〈인류 파멸의 서〉에 따르면, 늙은 태양신 라에게 인간들이 반역을 꾀하자 격노한 라가 자신의 눈을 뽑아 사자 여신 세크메트를 만들어 지상으로 보냈다. 그녀는 인류를 무자비하게 도살하며 피 맛에 취해 갔고, 전멸을 걱정한 라가 석류 즙을 섞어 붉게 물들인 맥주 7,000단지를 들판에 쏟아붓자 이를 사람의 피로 착각해 마신 세크메트가 깊은 잠에 빠져 인류가 살아남았다고 전한다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "‘피에 취한 사자 여신’과 ‘맥주 축제로 달래야만 잠드는 파괴신’이라는 강렬한 이중성 덕분에 오늘날 이집트 기반 판타지와 게임에서 널리 다뤄진다. 《스마이트(SMITE)》, 《에이지 오브 미쏠로지》, 《문나이트》 등 수많은 작품에서 태양열과 파괴, 야성의 힘을 휘두르는 여신으로 등장한다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Sekhmet",
          "url": "https://en.wikipedia.org/wiki/Sekhmet"
        },
        {
          "label": "위키백과 — 세크메트",
          "url": "https://ko.wikipedia.org/wiki/%EC%84%B8%ED%81%AC%EB%A9%94%ED%8A%B8"
        },
        {
          "label": "Wikimedia Commons — 루브르 박물관 세크메트 석상(CC0)",
          "url": "https://commons.wikimedia.org/wiki/File:D%C3%A9esse_Sekhmet_-_18%C3%A8_dynastie.jpg"
        }
      ]
    },
    "hidden": false,
    "aliases": []
  },
  {
    id: 'anzu',
    no: 96,
    nameKo: '안주',
    nameEn: 'ANZU',
    nameOrig: 'Anzu / Anzû',
    region: 'middle-east',
    regionLabel: 'MESOPOTAMIA',
    caseType: 'entity',
    tags: ['중동', '괴조', '키메라'],
    summary: '사자의 머리와 거대한 독수리 날개를 갖추고 날갯짓으로 폭풍과 구름을 부르며, 신왕 엔릴의 ‘운명의 서판’을 훔쳐 달아난 메소포타미아의 폭풍 괴조.',
    culture: ['고대 수메르·아카드(바빌로니아) 《안주 서사시》 및 니누르타 신화'],
    origin: {
      firstRecorded: '기원전 3천년기 텔 알우바이드 구리 부조(임두구드) 및 아카드어 《안주 서사시》(기원전 2천년기)',
      culture: '수메르·아카드 지역의 거대 뇌운(임두구드 ‘무거운 바람’) 신격화와 왕권·신위 쟁탈 신화',
      spread: '라가시·니푸르·님루드 등 메소포타미아 전역 신전 장식 및 아시리아 궁정 문학',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'tablets-of-destiny', type: 'influenced_by', confidence: 'confirmed', note: '《안주 서사시》에서 괴조 안주가 엔릴 신이 목욕하는 틈을 타 ‘운명의 서판’을 탈취해 천상의 법도를 마비시키는 핵심 중심 서사' },
      { targetId: 'humbaba', type: 'influenced_by', confidence: 'confirmed', note: '고대 메소포타미아 영웅 서사(길가메시·니누르타) 속에서 문명이 접근할 수 없는 원초적 신성 영역과 권능을 지키는 압도적 수호 괴수 계보를 공유함' }
    ],
    relatedIds: ['tablets-of-destiny', 'humbaba'],
    ready: true,
    red: {
      image: 'media/red/anzu.webp',
      epigraph: '모래폭풍 속 사자 울음에 어떤 기록이 사라졌는가?',
      paragraphs: [
        '사막 풍력 단지 일대에서 돌풍이 불 때마다 인근 유적의 쐐기문자 스캔 파일만 반복 소실되자 관측팀이 고고도 영상을 확대해 살폈다.',
        '단순한 모래폭풍 구름인 줄 알았던 검은 덩어리 속에서 사자 울음 같은 굉음과 함께 거대한 독수리 날개가 터빈 위로 스쳐 지나갔고, 그 직후 단지 내 모든 기압 센서가 일제히 멎어 있었다.'
      ]
    },
    blue: {
      image: 'media/blue/anzu.webp',
      caption: '기원전 2500년경 텔 알우바이드(Tell al-Ubaid) 신전 출토 임두구드(안주) 구리 부조 프리즈(대영박물관 소장, CC BY-SA 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '안주(Anzû, 초기 수메르어 임두구드 Imdugud)는 고대 수메르와 아카드 신화에 등장하는 거대한 폭풍의 괴조다.',
            '사자의 머리와 포효를 지닌 거대 독수리의 모습으로 묘사되며, 한 번 날개를 퍼덕이면 하늘을 뒤덮는 뇌운과 모래폭풍이 휘몰아치고 맹수의 울음소리가 천둥처럼 울려 퍼진다고 전해졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '수메르어 ‘임두구드(IM.DUGUD)’는 직역하면 ‘무거운 바람’ 또는 ‘먹구름 폭풍’을 뜻하며, 땅에 단비를 몰고 오는 동시에 도시를 휩쓰는 파괴적인 뇌운을 의인화한 이름이다. 기원전 2500년경 수메르 도시국가 라가시의 왕들과 엔테메나 왕의 은제 항아리, 텔 알우바이드 신전 정면 동판에서 두 마리의 수사슴을 양발로 움켜쥔 위엄 있는 도상으로 널리 조형됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '아카드 서사시 《안주의 노래》에 따르면 엔릴의 신전 문지기로 일하던 안주는 엔릴이 신성한 물로 목욕하러 들어가 왕관과 ‘운명의 서판(Tablets of Destiny)’을 내려놓은 틈을 타 서판을 훔쳐 산악 거처로 날아올랐다. 서판이 훔쳐지자 신들의 명령권과 우주 법칙이 멈추어 버렸고, 전쟁신 니누르타(또는 닝기르수)가 7대 폭풍과 광풍을 동원해 안주의 날개를 꺾은 뒤에야 서판을 되찾아 올 수 있었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '사자 머리를 한 거대 폭풍 괴조라는 독창적인 외형은 후대 그리스·유럽 그리핀 도상 형성에도 직간접적인 비교 연구 대상이 되며, 현대 판타지 게임 《파이널 판타지 XI》·《페이트》 시리즈와 보드게임 등에서 사자의 턱과 폭풍을 몰고 다니는 고대 신수로 재해석된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Anzû', url: 'https://en.wikipedia.org/wiki/Anz%C3%BB' },
        { label: 'Wikimedia Commons — 텔 알우바이드 임두구드(안주) 구리 부조', url: 'https://commons.wikimedia.org/wiki/File:Frieze_of_Imdugud_(Anzu)_grasping_a_pair_of_deer,_from_Tell_Al-Ubaid..JPG' }
      ]
    }
  },
  {
    id: 'typhon',
    no: 97,
    nameKo: '티폰',
    nameEn: 'TYPHON',
    nameOrig: 'Typhon / Τυφῶν',
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '거인', '괴수'],
    summary: '별들에 머리가 닿을 만큼 거대한 몸에 어깨마다 백 개의 독사 머리가 솟아올라, 화염과 광풍을 내뿜으며 올림포스 신들마저 쫓아낸 그리스 최악의 폭풍 거인.',
    culture: ['고대 그리스 신화(헤시오도스 《신통기》·아폴로도로스 《비블리오테케》)'],
    origin: {
      firstRecorded: '헤시오도스 《신통기(Theogony)》 820~880행(기원전 8~7세기경) 및 호메로스 《일리아스》',
      culture: '지진·화산 폭발(에트나산)·지중해 태풍을 인격화한 그리스 우주 질서 최후의 적대 거인 전승',
      spread: '그리스·시칠리아(에트나 화산 봉인설) 및 로마 제국 문학 전반',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'cerberus', type: 'influenced_by', confidence: 'confirmed', note: '헤시오도스 《신통기》 등에서 거인 괴수 티폰과 에키드나 사이에서 태어나 저승 관문을 지키는 자손 케르베로스의 직접 혈통 계보' },
      { targetId: 'hydra', type: 'origin', confidence: 'confirmed', note: '헤시오도스 《신통기》에 따르면 티폰과 에키드나 사이에서 태어난 괴수 가운데 하나이자 헤라가 길러 낸 괴물' },
      { targetId: 'chimera', type: 'origin', confidence: 'confirmed', note: '헤시오도스 《신통기》에 따르면 티폰과 에키드나 사이에서 태어나 아미소다로스가 기른 불 뿜는 괴수' }
    ],
    relatedIds: ['cerberus', 'hydra', 'chimera'],
    ready: true,
    red: {
      image: 'media/red/typhon.webp',
      epigraph: '백 개의 뱀 입이 불을 토하자 신들도 흩어졌다.',
      paragraphs: [
        '맑은 밤 활화산 분화구 외곽 지진계의 관측 바늘이 한계선 너머에서 부러진 채 멈췄다. 지각 심부에서 거대한 금속이 찢어지는 듯한 굉음과 함께 화산재 기둥이 솟구친 직후였다.',
        '야간 관측 화면 속 연무 한가운데에는 거인의 어깨처럼 솟은 검은 윤곽 양쪽으로 수십 갈래 뱀 모양 화염 혀가 동시에 날름거리며 뻗어 나가고 있었다.'
      ]
    },
    blue: {
      image: 'media/blue/typhon.webp',
      caption: '기원전 540~530년경 제작된 고대 그리스 칼키스식 흑회식 히드리아 도기에 그려진 날개와 뱀 하반신을 지닌 티폰(뮌헨 고대 유물 박물관 596, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '티폰(Typhon, 또는 티포에우스 Typhoeus)은 그리스 신화에서 올림포스의 패권에 마지막으로 도전한 대지 여신 가이아와 나락 타르타로스의 가장 거대하고 흉포한 아들이다.',
            '머리는 하늘의 별들에 닿고 팔은 동서 지평선 끝까지 뻗었으며, 하반신은 똬리를 튼 독사 덩어리로 이루어지고 어깨마다 백 개의 용과 뱀 머리가 번갈아 불꽃과 굉음을 내뿜는 우주적 괴수로 묘사됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 그리스어 ‘튀폰(Τυφῶν)’은 ‘연기를 뿜는 자·소용돌이 열풍’에서 유래했으며 훗날 대서양·태평양의 ‘태풍(Typhoon)’ 어원과 음운적으로 결합해 널리 쓰이게 됐다. 히타이트·근동 신화의 용 괴물 ‘일루얀카’나 폭풍신 대결 신화 계보가 아나톨리아를 거쳐 초기 그리스 문학으로 유입되어 에트나 화산 지진 설화와 융합됐다는 학설이 유력하다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《신통기》와 《비블리오테케》에 따르면 티폰이 맹렬한 화염과 바위를 내던지며 진격하자 제우스를 제외한 모든 올림포스 신들이 공포에 질려 이집트로 도망쳐 동물 모습으로 숨었다. 제우스 역시 첫 교전에서 손발의 힘줄을 빼앗겨 동굴에 갇혔으나, 헤르메스가 힘줄을 되찾아 준 덕분에 마침내 전차를 몰아 벼락을 퍼부었고, 도망치던 티폰을 시칠리아의 에트나 화산 아래 짓눌러 봉인했다. 이후 화산에서 뿜어져 나오는 용암과 연기는 모두 묻힌 티폰의 숨결로 여겨졌다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '괴수의 여왕 에키드나와의 사이에서 케르베로스·히드라·키메라·네메아의 사자 등을 낳아 ‘모든 괴물의 아버지’로 불리며, 《퍼시 잭슨과 올림포스의 신》, 《갓 오브 워》, 《이모탈 피닉스 라이징》 등에서 올림포스 신계를 멸망 직전까지 몰아넣은 최종 재앙 거신으로 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — Theogony (Hesiod)', url: 'https://en.wikisource.org/wiki/Theogony' },
        { label: 'Wikipedia — Typhon', url: 'https://en.wikipedia.org/wiki/Typhon' },
        { label: '위키백과 — 티폰', url: 'https://ko.wikipedia.org/wiki/%ED%8B%B0%ED%8F%B0' },
        { label: 'Wikimedia Commons — 뮌헨 고대 도기 티폰 도판', url: 'https://commons.wikimedia.org/wiki/File:Typhon_Staatliche_Antikensammlungen_596.jpg' }
      ]
    }
  },
  {
    id: 'balor',
    no: 98,
    nameKo: '발로르',
    nameEn: 'BALOR',
    nameOrig: 'Balor / Balor Béimeann',
    region: 'europe',
    regionLabel: 'IRELAND',
    caseType: 'entity',
    tags: ['유럽', '거인', '악마'],
    summary: '네 명의 장정이 갈고리로 무거운 눈꺼풀을 들어 올려야 열리는 이마 한가운데 외눈에서 파멸의 시선을 쏘아, 마주친 군대를 몰살시켰다는 켈트 포모르의 거인 왕.',
    culture: ['고대·중세 아일랜드 켈트 신화 《모이투라 제2차 전투기(Cath Maige Tuired)》'],
    origin: {
      firstRecorded: '아일랜드 중세 신화 《모이투라 제2차 전투기(Cath Maige Tuired)》(9~12세기 필사 전승) 및 토리 섬 구전 민담',
      culture: '게일 켈트족의 바다 거인 종족 ‘포모르(Fomorians)’와 사안(邪眼·Evil Eye) 폭위 신앙',
      spread: '아일랜드 북서부 도네갈 토리 섬 전설 및 브리튼·웨일스 켈트 문학권',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/balor.webp',
      epigraph: '일곱 겹 눈꺼풀이 열리면 닿는 모든 게 재가 된다.',
      paragraphs: [
        '해안 방목지의 양 떼 수백 마리와 생태 연구원 한 명이 외상 없이 안구만 탄 채 시신으로 발견됐다. 주변 풀밭에는 번개나 화재 흔적조차 없었다.',
        '시신 옆에서 회수된 마지막 사진에는 폭풍 치는 해안 절벽 너머 거대한 거인이 이마 눈꺼풀을 들어 올리는 순간이 담겼고, 붉은 섬광이 터진 직후 기록이 끊겼다.'
      ]
    },
    blue: {
      image: null,
      caption: '',
      missingReason: '중세 아일랜드 켈트 신화 문헌과 도네갈 토리 섬 구전 민담으로 이어져 당대의 검증된 단독 고전 삽화·유물이 남아 있지 않아, 연관 인물 삽화로 대체하지 않고 비워 두었습니다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '발로르(Balor)는 아일랜드 켈트 신화에서 신족 투아하 데 다난의 숙적인 바다 괴물·거인 종족 포모르(Fomorians)를 이끌던 잔혹한 왕이다.',
            '이마 한가운데(또는 머리 앞뒤에) 네 명의 부하가 갈고리로 눈꺼풀을 들어 올려야 열리는 치명적인 외눈을 지녀, 그 독기 어린 시선이 닿는 모든 생명체와 군대를 단숨에 잿더미로 만드는 ‘사안(Evil Eye)의 거인’으로 불렸다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 아일랜드어 어원은 ‘불꽃처럼 번뜩이는 자·고통을 주는 자’와 닿아 있는 것으로 해석되며, 아일랜드 서부 토리 섬 민담과 《모이투라 제2차 전투기》를 통해 전해졌다. 전설에 따르면 어린 시절 발로르가 아버지의 드루이드들이 독약을 달이던 창문을 몰래 들여다보다가 독기 연기가 한쪽 눈으로 스며들어 죽음의 사안을 얻게 됐다고 한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '발로르는 자신의 외손자에게 죽을 것이라는 예언을 피해 외동딸 에흐네(Ethniu)를 토리 섬의 유리 탑에 가뒀으나, 투아하 데 다난의 영웅 키안이 변장해 침입하여 태어난 아이가 바로 태양과 광명의 영웅 루(Lugh)였다. 제2차 마그 투이레드 전투에서 발로르는 네 명의 부하가 손잡이로 무거운 눈꺼풀을 들어 올리는 찰나 투아하 데 다난의 왕 누아다를 죽였으나, 눈이 완전히 닫히기 전 루가 던진 투석기 돌팔매(타슬룸)가 외눈을 관통해 뒤통수로 뚫고 나가면서 뒤편에 있던 자신의 포모르 군세마저 함께 전멸했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '눈을 마주치면 즉사하는 거인 왕이라는 독특한 설정으로 《던전 앤 드래곤》의 대악마 ‘발로르(Balor)’, J.R.R. 톨킨의 발록(어원 논의) 및 사우론의 눈 모티프 비교 연구, 그리고 일본 RPG와 《페이트》·《마비노기》 등 수많은 판타지 작품의 핵심 보스로 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Balor', url: 'https://en.wikipedia.org/wiki/Balor' },
        { label: '위키백과 — 발로르', url: 'https://ko.wikipedia.org/wiki/%EB%B0%9C%EB%A1%9C%EB%A5%B4' }
      ]
    }
  },
  {
    id: 'cipactli',
    no: 99,
    nameKo: '시파크틀리',
    nameEn: 'CIPACTLI',
    nameOrig: 'Cipactli',
    region: 'americas',
    regionLabel: 'MESOAMERICA',
    caseType: 'entity',
    tags: ['아메리카', '괴수', '수생', '신격'],
    summary: '태초의 검은 바다에 살며 모든 관절마다 굶주린 입이 달려 닿는 무엇이든 집어삼키다, 창세 신들에게 붙잡혀 대지가 되었다는 아즈텍의 원초 악어 괴물.',
    culture: ['아즈텍(메시카) 창세 신화 《메시카 연대기(Histoyre du Mechique)》 및 《코덱스 보르기아》'],
    origin: {
      firstRecorded: '16세기 프랑스어 초록 아즈텍 창세 문헌 《메시카 연대기》 및 전식민기 《코덱스 보르기아》 제27엽',
      culture: '메소아메리카 아즈텍의 대지·바다 괴수 창세 신화 및 신성력(토날포우알리) 첫째 날 징표',
      spread: '멕시코 중앙 고원 및 믹스텍·마야(‘이트삼 카브 아인’) 비교 신화권 전역',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'quetzalcoatl', type: 'influenced_by', confidence: 'confirmed', note: '《메시카 연대기》에서 창세신 케찰코아틀과 테스카틀리포카가 협력해 거대 수생 괴물 시파크틀리를 찢어 대지와 하늘을 세우는 직접 창세 서사' },
      { targetId: 'smoking-mirror', type: 'influenced_by', confidence: 'confirmed', note: '동일 창세 전투에서 테스카틀리포카가 미끼로 내어준 오른발을 시파크틀리가 물어가면서 그 빈자리에 연기의 거울을 달게 된 직결 기원' }
    ],
    relatedIds: ['quetzalcoatl', 'smoking-mirror'],
    ready: true,
    red: {
      image: 'media/red/cipactli.webp',
      epigraph: '찢겨 대지가 된 뒤에도 흙 아래 허기는 가시지 않았다.',
      paragraphs: [
        '열대 석호 부두에 묶여 있던 관측 뗏목이 쇠밧줄이 단번에 끊긴 채 가라앉았다. 수면 아래로 음향 측심기를 내리자 진흙 바닥 자체가 살아 숨 쉬듯 들썩이는 다중 턱 음영이 잡혔다.',
        '부두 판자 아래 탁한 물속에서 거친 비늘과 벌어진 주둥이가 수면을 스친 직후, 굵은 뼈가 맞물리는 듯한 수십 차례 파열음과 함께 장비가 진창 속으로 빨려 들어갔다.'
      ]
    },
    blue: {
      image: 'media/blue/cipactli.webp',
      caption: '전식민기 아즈텍 그림 필사본 《코덱스 보르기아》에 묘사된 온몸의 관절마다 이빨과 부싯돌 가시가 돋은 시파크틀리(Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '시파크틀리(Cipactli)는 아즈텍 창세 신화에서 천지창조 이전 광활하고 어두운 원초의 바다를 헤엄치던 태초 괴수다.',
            '반 악어·반 물고기·반 두꺼비 형상에 팔꿈치와 무릎, 발목 등 온몸의 마디마다 날카로운 이빨을 드러낸 입과 눈이 달려 있어, 닿는 모든 창조물을 집어삼키는 끝없는 허기를 상징한다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '나와틀어 ‘시파크틀리’는 보통 ‘가시 달린 악어(카이만)’ 또는 ‘황새치’로 번역되며, 아즈텍 신성력(토날포우알리)의 20개 날짜 표지 가운데 제일 첫 번째 날을 상징한다. 고대의 거대한 카이만이나 톱상어에서 도상을 따온 것으로 보이며, 마야 문명의 대지 악어 ‘이트삼 카브 아인’이나 틀랄테쿠틀리 여신과도 신화적 원형을 공유한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《메시카 연대기》에 따르면 창조신 케찰코아틀과 테스카틀리포카는 아무것도 만들 수 없을 만큼 괴물이 창조물을 계속 삼켜 버리자 직접 시파크틀리를 사냥하기로 결심했다. 테스카틀리포카가 자신의 오른발을 물 위에 미끼로 내밀어 괴물이 물어뜯은 틈을 타 두 신이 거대한 몸뚱이를 사방으로 잡아 찢어 하늘과 대지(‘틀랄티파크’)를 세웠다. 그러나 그 이후에도 대지가 된 시파크틀리의 관절 입들은 밤마다 울부짖으며 인간의 심장과 피를 바치지 않으면 곡식을 내어주지 않았다고 전한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '메소아메리카 신화를 다룬 게임 《스마이트》, 소설과 다크 판타지 RPG에서 대지 그 자체로 깔려 희생을 요구하는 태고의 악어 거수로 인용된다. 또한 2010년대 이후 아즈텍 창세 신화와 인신공양 우주론이 재조명되면서 원초 혼돈을 대표하는 거대 수생 괴물로 자주 묘사된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Cipactli', url: 'https://en.wikipedia.org/wiki/Cipactli' },
        { label: 'Wikimedia Commons — 《코덱스 보르기아》 시파크틀리 도상', url: 'https://commons.wikimedia.org/wiki/File:Cipactli_2.jpg' }
      ]
    }
  },
  {
    id: 'fimbulwinter',
    no: 100,
    nameKo: '핌불베트르',
    nameEn: 'FIMBULWINTER',
    nameOrig: 'Fimbulwinter / Fimbulvetr',
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'phenomenon',
    tags: ['북유럽'],
    summary: '중간에 단 한 번의 여름도 끼지 않은 채 세 해의 매서운 겨울이 연달아 몰아쳐, 대지가 얼어붙고 형제끼리 칼을 겨누며 종말을 부른다는 북유럽의 대혹한.',
    culture: ['북유럽 에다(Edda) 라그나로크 종말론 및 스칸디나비아 기후 위기 기억'],
    origin: {
      firstRecorded: '《고 에다》 〈바프스루드니르가 말하기를(Vafþrúðnismál)〉 제44~45연 및 《산문 에다》 〈귈피의 속임수〉(13세기)',
      culture: '기원후 536~540년경 화산 분화 한파 재앙의 집단 기억과 노르드 종말 예언의 결합',
      spread: '아이슬란드·노르웨이·스웨덴 등 북유럽 게르만 문화권 전반',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'niflheim', type: 'influenced_by', confidence: 'confirmed', note: '《에다》 우주론에서 태초의 서리와 안개 세계 니플헤임의 절대 냉기가 라그나로크 직전 대지 전체를 덮는 핌불베트르 혹한 계보와 맞닿음' },
      { targetId: 'surtr', type: 'influenced_by', confidence: 'confirmed', note: '라그나로크 종말 서사에서 3년간 계속되는 대혹한 핌불베트르가 끝나는 시점에 세상을 통째로 불태우는 정반대 종말 열기 재앙' }
    ],
    relatedIds: ['niflheim', 'surtr'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/fimbulwinter.webp',
      epigraph: '세 해 이어진 겨울에 살아남은 칼끝만 남았다.',
      paragraphs: [
        '고위도 산악 지대의 무인 자동 기상 관측 스테이션에서 전송된 타임랩스 카메라 사진이 하짓날 정오임에도 사방이 한겨울 눈보라와 짙은 어둠에 잠긴 풍경을 비췄다. 풍속과 적설량 센서가 3년 치 누적치를 초과한 채 멈춘 화면 속에서 유리창 바깥 서리 결정은 거꾸로 안쪽을 향해 가시처럼 뻗으며 태양 고도계까지 부러뜨렸다.'
      ]
    },
    blue: {
      image: null,
      caption: '',
      missingReason: '여름 없이 삼 년 연속 이어지는 종말의 기후 재앙 현상으로 당대의 검증된 단독 역사 도판이 전하지 않아 비워 두었습니다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '핌불베트르(Fimbulvetr)는 북유럽 신화에서 세계의 종말 라그나로크가 임박했음을 알리는 처절한 대혹한 현상이다.',
            '중간에 단 한 번의 여름도 없이 연속으로 세 해의 매서운 겨울이 몰아쳐 태양의 온기가 식어 가고, 사방의 눈보라 속에서 대지가 얼어붙어 형제끼리 칼을 겨누며 모든 문명과 윤리가 붕괴되는 사건으로 기록됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 노르드어로 ‘위대한·무시무시한(Fimbul)’과 ‘겨울(Vetr)’이 결합해 ‘거대한 겨울(Great Winter)’을 뜻한다. 현대 역사학·고고학에서는 서기 536년 북반구를 덮친 대규모 화산 분화로 수년간 태양이 가려지고 스칸디나비아 인구의 절반 가까이가 굶어 죽은 ‘536년 화산 겨울(한파 재앙)’의 처참한 기억이 신화화됐다는 가설이 유력하게 지지받는다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《산문 에다》 〈귈피의 속임수〉 제51장에 따르면, 핌불베트르에 앞서 먼저 ‘세 해 동안 이어지는 끔찍한 전쟁의 겨울’이 닥쳐 탐욕과 굶주림에 미친 형제들이 서로를 죽이고 아비와 아들이 칼을 맞댄다. 뒤이어 3년 내내 태양빛이 힘없이 식어 가고 폭설이 세계를 뒤덮는 사이 두 늑대 스콜과 하티가 해와 달을 삼키며 대지진 속에 펜리르와 나글파르가 풀려난다. 오직 두 인간 리프와 리프트라시르만이 호드미미르의 숲에 숨어 아침 이슬을 마시며 이 혹한을 버텨 새 세상의 시조가 된다고 전한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '게임 《갓 오브 워(2018)》와 《갓 오브 워 라그나로크》에서 발두르의 죽음 직후 아홉 왕국 전체를 꽁꽁 얼려 버리는 도입 사건으로 핵심 역할을 맡았으며, 기후 종말 SF·핵겨울 담론과 판타지 문학 전반에서 인류 문명을 정지시키는 절대 혹한의 상징으로 쓰인다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — The Prose Edda (Gylfaginning)', url: 'https://en.wikisource.org/wiki/The_Prose_Edda_(1916_translation_by_Arthur_Gilchrist_Brodeur)/Gylfaginning' },
        { label: 'Wikipedia — Fimbulwinter', url: 'https://en.wikipedia.org/wiki/Fimbulwinter' },
        { label: '위키백과 — 핌불베트르', url: 'https://ko.wikipedia.org/wiki/%ED%95%8C%EB%B6%88%EB%B2%A0%ED%8A%B8%EB%A5%B4' }
      ]
    }
  },
  {
    id: 'charybdis',
    no: 101,
    nameKo: '카리브디스',
    nameEn: 'CHARYBDIS',
    nameOrig: 'Charybdis / Χάρυβδις',
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '수생'],
    summary: '좁은 해협의 무화과나무 바위 밑에서 하루 세 차례 거대한 검정 소용돌이를 일으켜, 바닷물과 뱃전을 통째로 빨아들였다가 토해 내는 그리스 해협의 파멸 현상.',
    culture: ['고대 그리스 서사시 호메로스 《오디세이아》 및 메시나 해협 항해 전승'],
    origin: {
      firstRecorded: '호메로스 《오디세이아(Odyssey)》 제12권(기원전 8세기경) 및 아폴로니오스 《아르고나우티카》',
      culture: '시칠리아-이탈리아 본토 사이 메시나 해협의 실제 격렬한 조석 와류 현상 신격화',
      spread: '지중해 항해 민속 및 ‘진퇴양난(Between Scylla and Charybdis)’ 서구 관용 표현 정착',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'siren', type: 'influenced_by', confidence: 'confirmed', note: '호메로스 《오디세이아》 제12권에서 키르케의 예언에 따라 오디세우스가 세이렌의 바다를 벗어난 직후 마주해야 하는 연쇄 해양 관문 재앙' },
      {
        targetId: 'scylla',
        type: 'influenced_by',
        confidence: 'confirmed',
        note: '《오디세이아》 제12권에서 좁은 해협 양쪽을 맞대고 지키며 항해자를 진퇴양난에 빠뜨리는 대표 해협 괴수 쌍을 이룸'
      }
    ],
    relatedIds: ['siren', 'scylla'],
    ready: true,
    red: {
      image: 'media/red/charybdis.webp',
      epigraph: '바다가 바닥 없는 입을 벌리면 배는 돌아오지 못한다.',
      paragraphs: [
        '좁은 해협에서 하루 세 차례 정해진 간격으로 붉은 부표가 수면 아래로 빨려 들어갔다 떠오르는 현상이 반복됐다. 기상 특보가 내려진 오후, 항로를 이탈한 소형 보트 한 척이 그 소용돌이 가장자리에 걸렸다.',
        '거센 물보라 아래 수면 자체가 둥글게 꺼져 내리며 선체가 반쯤 기울어 잠겼고, 수 분 뒤 부서진 선체 파편과 해저 진흙만 거꾸로 뿜어져 나왔다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:F%C3%BCssli_-_Odysseus_zwischen_Skylla_und_Charybdis,_1794_-_1796,_884.jpg (Public domain)
      image: 'media/blue/charybdis.webp',
      caption: '요한 하인리히 퓌슬리 〈스킬라와 카리브디스 사이의 오디세우스〉(1794~1796) 유화 — 아라우 시립미술관 소장, 해협을 삼키는 거대 소용돌이 카리브디스 묘사 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '카리브디스(Charybdis)는 고대 그리스 서사시 《오디세이아》에 등장하는 무시무시한 해협의 괴물이자 거대한 소용돌이 현상이다.',
            '여섯 머리의 괴물 스킬라(Scylla)가 도사린 절벽 맞은편, 커다란 야생 무화과나무 아래 암초 밑에 숨어 하루에 세 번 막대한 양의 바닷물을 들이마셨다가 끓는 가마솥처럼 토해 내며 지나는 모든 배를 수장시켰다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 그리스어로 ‘빨아들이는 자(The Sucker Down)’를 의미하며, 후대 주석가들에 따르면 본래 바다의 신 포세이돈과 가이아의 딸이었으나 탐욕스럽게 헤라클레스의 소 떼를 훔쳐 삼킨 죄로 제우스의 벼락을 맞아 바다 밑 소용돌이 괴수로 변했다는 기원이 덧붙었다. 실제 지리적으로는 이탈리아 본토와 시칠리아 섬 사이 좁은 메시나 해협에서 조류 충돌로 생기는 실제 와류(Garofalo)에서 유래했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《오디세이아》 제12권에서 마녀 키르케는 오디세우스에게 “배 전체를 잃을 카리브디스 쪽을 피하고 차라리 스킬라 바위 쪽에 붙여 노를 저어 선원 여섯만 잃으라”고 충고한다. 이후 부하들이 멸망하고 뗏목 하나에 의지해 홀로 다시 해협으로 떠밀려 온 오디세우스는 소용돌이가 뗏목을 삼키자 위쪽 무화과나무 가지에 박쥐처럼 매달린 채, 카리브디스가 부서진 돛대와 용골을 토해 낼 때까지 수 시간을 버틴 끝에 기적적으로 살아남았다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '오늘날 ‘이러지도 저러지도 못하는 진퇴양난’을 뜻하는 서양 관용구 “Between Scylla and Charybdis”의 한 축으로 살아 있으며, 영화 《퍼시 잭슨과 괴물의 바다》와 게임 《갓 오브 워》·《어쌔신 크리드 오디세이》 등에서 배와 바다 전체를 집어삼키는 자연 재앙급 심해 소용돌이로 시각화된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — The Odyssey (Book XII)', url: 'https://en.wikisource.org/wiki/The_Odyssey_(Butler)/Book_XII' },
        { label: 'Wikipedia — Charybdis', url: 'https://en.wikipedia.org/wiki/Charybdis' },
        { label: '위키백과 — 카리브디스', url: 'https://ko.wikipedia.org/wiki/%EC%B9%B4%EB%A6%AC%EB%B8%8C%EB%94%94%EC%8A%A4' },
        { label: 'Wikimedia Commons — 윌리엄 브롬리 〈스킬라와 카리브디스〉(1806)', url: 'https://commons.wikimedia.org/wiki/File:William_Bromley_-_Odysseus_Between_Scylla_and_Charybdis,_1806.jpg' }
      ]
    }
  },
  {
    id: 'walpurgisnacht',
    no: 102,
    nameKo: '발푸르기스의 밤',
    nameEn: 'WALPURGISNACHT',
    nameOrig: 'Walpurgisnacht',
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'phenomenon',
    tags: ['유럽', '악마', '괴담'],
    summary: '봄의 문턱인 4월 마지막 날 밤, 하르츠 산맥 브로켄 정상의 짙은 안개와 강풍 속으로 수많은 마녀와 악령이 몰려들어 광란의 축제를 벌인다는 유럽의 봄밤 괴현상.',
    culture: ['중부·북유럽 게르만 민속 및 요한 볼프강 폰 괴테 《파우스트》 전승'],
    origin: {
      firstRecorded: '요하네스 프라이토리우스 《브로켄 산의 행위(Blockes-Berges Verrichtung)》(1668년) 및 괴테 《파우스트 제1부》(1808년)',
      culture: '게르만 이교 봄맞이 화톳불·브로켄 산의 거대 그림자 광학(브로켄의 요괴) 현상과 중세 마녀 집회(사바트) 민속 결합',
      spread: '독일 하르츠 산맥에서 스칸디나비아·중앙유럽 전역의 봄밤 민속 의례로 확산',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/walpurgisnacht.webp',
      epigraph: '오월 전야 산정 안개 위로 그림자들이 솟았다.',
      paragraphs: [
        '안개 낀 고산 송신탑 외벽에 설치된 타임랩스 카메라가 돌풍 속에서 산 정상을 향해 거꾸로 뻗은 기이한 무지개 테두리와 수십 개의 거대 인체 그림자(브로켄 현상)가 원을 그리며 회전하는 장면을 포착했다. 송신탑 주변에 단 한 명의 등산객도 없었는데, 무인 기상 라디오 녹음 채널에는 다성 합창과 염소 울음 같은 불협화음이 밤새 겹쳐 입력됐다.'
      ]
    },
    blue: {
      image: 'media/blue/walpurgisnacht.webp',
      caption: '요하네스 프라이토리우스 《브로켄 산의 행위(Blockes-Berges Verrichtung)》(1668년 라이프치히 출판)에 수록된 발푸르기스의 밤 마녀 집회 목판화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '발푸르기스의 밤(Walpurgisnacht)은 매년 4월 30일 밤 독일 하르츠 산맥 최고봉 브로켄 산 정상에서 마녀와 악령들이 모여 광란의 축제를 벌인다는 유럽 민속의 초자연 현상이다.',
            '짙은 안개와 강풍이 부는 산 정상으로 빗자루와 검은 염소를 탄 무리가 모여 화톳불을 피우며 봄 농사를 해칠 주문을 외운다고 전해져, 산기슭 마을에서는 대문에 성수와 마가목 가지를 걸어 막았다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '5월 1일이 축일인 8세기 잉글랜드 출신 수녀 성녀 발푸르가(Saint Walpurga)의 이름에서 유래했다. 본래 게르만 민족이 겨울의 악령을 몰아내고 봄의 다산을 기원하던 벨테인(Beltane)·오월제 전야의 산불 축제와, 구름 위로 관측자의 거대한 그림자에 무지개 띠가 맺히는 브로켄 산 특유의 기상 광학 현상(‘브로켄의 요괴’)이 중세 마녀사냥 담론과 결합되며 완성됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '민속 전승에 따르면 이날 밤 마녀들은 빗자루나 검은 숫염소를 타고 밤하늘을 날아 브로켄(속칭 블록스베르크) 정상에 모여 화톳불을 피우고 악마를 숭배한 뒤 봄 농사를 망칠 주문을 외운다. 이 때문에 산기슭 마을 주민들은 집 앞 대문에 성수를 뿌리고 십자가를 걸거나 문설주에 마가목 가지를 꽂아 두었으며, 1808년 괴테가 희곡 《파우스트》에서 메피스토펠레스가 파우스트를 이 광란의 밤으로 데려가는 명장면을 쓰며 불멸의 문학적 원형이 됐다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '오늘날 하르츠 산맥 지역에서는 매년 관광객과 민속 축제가 열리는 문화 유산으로 남았으며, 브람 스퇴커의 단편 〈드라큘라의 손님〉, 애니메이션 《마법소녀 마도카☆마기카》의 최강 마녀 ‘발푸르기스의 밤’, 소설 《거장과 마르가리타》 등에서 혼돈과 마법이 극대화되는 밤의 상징으로 꾸준히 재창조되고 있다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Walpurgis Night', url: 'https://en.wikipedia.org/wiki/Walpurgis_Night' },
        { label: '위키백과 — 발푸르기스의 밤', url: 'https://ko.wikipedia.org/wiki/%EB%B0%9C%ED%91%B8%EB%A5%B4%EA%B8%B0%EC%8A%A4%EC%9D%98_%EB%B0%A4' },
        { label: 'Wikimedia Commons — 프라이토리우스 〈브로켄 산의 행위〉(1668)', url: 'https://commons.wikimedia.org/wiki/File:Praetorius_Blocksberg.jpg' }
      ]
    }
  },
  {
    "id": "nishir-dak",
    "no": 103,
    "nameKo": "니시르 다크",
    "nameEn": "NISHIR DAK",
    "nameOrig": "Nishir Dak / নিশির ডাক",
    "region": "south-asia",
    "regionLabel": "INDIA",
    "caseType": "phenomenon",
    "tags": [
      "인도",
      "악마",
      "괴담"
    ],
    "summary": "한밤중 적막이 내린 집 밖에서 사랑하는 가족이나 이웃의 목소리를 완벽히 흉내 내 세 번 이름을 부르며, 세 번째 응답 전 문을 열면 영혼을 빼앗아 간다는 벵골의 밤 부름 현상.",
    "culture": [
      "인도 서벵골·방글라데시 민속 밤 악령(니시 Nishi) 구전 괴담"
    ],
    "origin": {
      "firstRecorded": "19~20세기 초 벵골 민속 채록집(닥쉬나라냔 미트라 마줌다르 등 벵골 민담·루프코타 전통)",
      "culture": "벵골 농촌·열대 우림 밤길의 청각 환각 및 가족 목소리 사칭 경계 민속 금기",
      "spread": "인도 서벵골·아삼·방글라데시 전역 구전 괴담",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "churel",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "남아시아(인도 아대륙) 야간 민속 속에서 친숙한 인영이나 목소리로 밤길 행인을 홀려 숲이나 폐가로 끌어들이는 원혼 괴담 계보를 공유함"
      }
    ],
    "relatedIds": [
      "churel"
    ],
    "ready": true,
    "hidden": true,
    "red": {
      "image": "media/red/nishir-dak.webp",
      "epigraph": "세 번 부르기 전에 문고리를 잡으면 끝이다.",
      "paragraphs": [
        "외딴 습지 농가의 현관 인터컴과 출입문 CCTV에 새벽 2시경 실종 처리된 지 석 달 지난 딸의 목소리와 100% 일치하는 성문 파형이 녹음됐다. 적외선 화면 바깥 현관 계단엔 개미 한 마리 없는데도 스피커가 정확히 집주인의 이름을 세 차례 호명한 직후, 바깥쪽 문고리 표면에 살얼음이 돋으며 현관문 잠금장치가 안쪽에서 풀려 버렸다."
      ]
    },
    "blue": {
      "image": null,
      "caption": "",
      "missingReason": "벵골 지역 구전 민담의 보이지 않는 청각 유인 현상(니시 Nishi)으로 전근대 고전 회화나 단독 역사 도판이 전해지지 않아 비워 두었습니다.",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "니시르 다크(Nishir Dak, ‘밤의 부름’)는 인도 서벵골과 방글라데시 민속에서 악령 ‘니시(Nishi)’가 밤중에 인간을 유인하는 야간 청각 괴현상이다.",
            "적막한 밤 창문이나 대문 밖에서 사랑하는 가족·이웃의 목소리를 소름 끼치도록 완벽히 흉내 내어 피해자의 이름을 최대 세 번까지만 부르며, 세 번째 부름이 끝나기 전 대답하거나 문을 열면 최면에 걸려 영혼을 빼앗긴다고 전해진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "벵골어로 ‘니시(নিশি)’는 ‘깊은 밤’, ‘다크(ডাক)’는 ‘부름·외침’을 뜻한다. 전승에 따라 이 존재는 정해진 거처 없이 어둠 속을 떠도는 악령이나, 한밤중 숲에서 길을 잃거나 저주받은 망자가 제 대신 밤의 침묵을 채워 줄 동반자를 찾아 맴도는 존재로 해석되며, 농촌 사회에서 심야 외출과 낯선 노크를 경계하는 금기 전승으로 자리 잡았다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "이 현상에는 매우 엄격한 민속 법칙이 전해진다. 니시는 한 사람당 최대 세 번까지만 이름을 부를 수 있기 때문에, 첫 번째나 두 번째 부름에 속아 “누구세요?” 하고 대답하거나 문을 열어 주면 곧장 최면에 걸려 집 밖으로 걸어 나가게 되며 다음 날 황량한 늪지나 폐허, 공동묘지에서 넋이 나간 채 또는 숨진 채 발견된다. 반면 벵골 노인들의 가르침대로 세 번째 부름이 완전히 지나갈 때까지 숨죽여 침묵을 지키면 그 악령은 힘을 잃고 물러난다고 전해진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "‘창문 밖 가족 목소리 3회 제한’이라는 정교한 공포 규칙 덕분에 현대 벵골 문학과 스릴러·오컬트 드라마(《Nishir Daak》 등), 남아시아 공포 팟캐스트 및 유튜브 괴담 아카이브에서 현대적 오디오 미믹(Voice Mimic) 괴담의 대표 고전 원형으로 널리 재조명된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Nishir Daak",
          "url": "https://en.wikipedia.org/wiki/Nishir_Daak"
        },
        {
          "label": "Wikipedia — Bengali folklore",
          "url": "https://en.wikipedia.org/wiki/Bengali_folklore"
        }
      ]
    }
  },
  {
    id: 'shambhala',
    no: 104,
    nameKo: '샴발라',
    nameEn: 'SHAMBHALA',
    nameOrig: 'Shambhala / शम्भल',
    region: 'south-asia',
    regionLabel: 'INDIA',
    caseType: 'site',
    tags: ['인도'],
    summary: '여덟 송이 연꽃잎 모양 설산 장벽 너머 숨겨져 있어 세속의 지도에는 잡히지 않으며, 탐욕을 품고 경계를 넘은 자를 백설 폭풍 속에 가둔다는 히말라야의 숨겨진 성역.',
    culture: ['인도-티베트 불교 《칼라차크라 탄트라(시륜금강)》 및 《비슈누 푸라나》'],
    origin: {
      firstRecorded: '산스크리트 불교 밀교 경전 《칼라차크라 탄트라(Kālacakra Tantra)》(10~11세기) 및 《비슈누 푸라나》',
      culture: '히말라야 이북 여덟 봉우리 설산 너머 은닉 성역 신앙과 말세 구원 예언',
      spread: '인도·네팔·티베트·몽골 불교권 및 19~20세기 중앙아시아 탐험·신지학 문헌',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/shambhala.webp',
      epigraph: '여덟 겹 설산 너머 길은 욕심 앞에 닫혔다.',
      paragraphs: [
        '고산 만년설 능선을 측량하던 항공 라이다(LiDAR) 스캔과 하방 카메라 화면에 빙하 두께 아래 자연 암반과는 이질적인 완벽한 8분할 연꽃 테두리 성곽 지형이 떠올랐다. 지형 좌표가 입력된 찰나 탐사 항공기의 자이로 나침반이 방향 감각 없이 고속 회전하며 화이트아웃 눈폭풍 속으로 시야가 하얗게 백색 암전됐다.'
      ]
    },
    blue: {
      image: 'media/blue/shambhala.webp',
      caption: '루빈 미술관 소장 티베트 탕카 《샴발라의 만다라(Mandala of Shambhala)》(CC BY-SA 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '샴발라(Shambhala)는 티베트 불교와 고대 인도 힌두교 문헌에 등장하는 설산 장벽 너머에 감춰진 신비의 왕국이자 성역이다.',
            '여덟 송이 연꽃잎처럼 겹겹의 설산으로 둘러싸여 세속의 지도에는 잡히지 않는 원형 만다라 계곡 성지로 묘사되며, 영적 자격을 갖추지 못하고 탐욕으로 경계를 넘는 자는 백설 폭풍 속에 가둔다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '산스크리트어 ‘샴발라(शम्भल)’는 ‘평온과 행복의 근원지’라는 뜻으로 해석되며, 인도 《비슈누 푸라나》에서는 비슈누의 마지막 화신 칼키(Kalki)가 태어날 성지로 처음 언급된다. 이후 11세기 티베트에 전파된 《칼라차크라 탄트라(시륜금강)》에서 여덟 겹의 산맥으로 둘러싸여 960개의 마을이 연꽃잎처럼 배열된 거대 만다라 도시로 체계화되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '티베트 안내서 《샴발라로 가는 길》에 따르면 오직 영적 수행을 완수하고 내면의 부름을 받은 순례자만이 눈보라와 환상의 사막을 뚫고 이 땅에 발을 디딜 수 있으며, 욕심과 정복욕을 품고 찾으려 드는 자는 폭설 속에서 길을 잃고 얼어 죽는다. 예언에 의하면 세상에서 법도가 사라질 때 제25대 릭덴(쿨리카) 왕 루드라차크린이 신비의 군대를 이끌고 샴발라에서 나와 어둠의 세력을 정화하고 새 황금시대를 연다고 전한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '19세기 헬레나 블라바츠키의 신지학과 니콜라이 레리히의 중앙아시아 탐험, 그리고 제임스 힐튼의 소설 《잃어버린 지평선》 속 ‘샹그릴라(Shangri-La)’의 직접적 모델이 되었으며, 게임 《언차티드 2: 황금도와 사라진 함대》와 영화·만화에서 신비의 불멸 에너지와 잃어버린 고대 도시로 거듭 변주되고 있다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Shambhala', url: 'https://en.wikipedia.org/wiki/Shambhala' },
        { label: '위키백과 — 샴발라', url: 'https://ko.wikipedia.org/wiki/%EC%83%B4%EB%B0%9C%EB%9D%BC' },
        { label: 'Wikimedia Commons — 루빈 미술관 샴발라 만다라 탕카', url: 'https://commons.wikimedia.org/wiki/File:Mandala_of_Shambhala_(Buddhist_Pureland)_-_Rubin_Museum_of_Art_-_F1997.38.2.jpg' }
      ]
    }
  },
  {
    id: 'duat',
    no: 105,
    nameKo: '두아트',
    nameEn: 'DUAT',
    nameOrig: 'Duat / dwꜣt',
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'site',
    tags: ['이집트', '언데드'],
    summary: '열두 밤 시간의 관문마다 불 뿜는 뱀과 악마가 도사리고 있어, 해 진 뒤 태양신 라와 망자의 영혼이 반드시 지나가야만 새벽 부활에 닿는다는 고대 이집트의 지하세계.',
    culture: ['고대 이집트 신왕국 왕가의 계곡 《암두앗》·《관문의 서》 내세 지형학'],
    origin: {
      firstRecorded: '고왕국 《피라미드 텍스트》(기원전 24세기) 및 신왕국 왕가의 계곡 《암두앗(Amduat)》·《관문의 서》',
      culture: '이집트 나일강·사막 지하 암굴에서 밤 사이 태양이 재생한다는 장례 우주론',
      spread: '이집트 전역 왕실 분묘 벽화 및 《사자의 서》 파피루스',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'apep', type: 'influenced_by', confidence: 'confirmed', note: '《암두앗》과 《관문의 서》에서 두아트의 12시간 지하 동굴 항로를 항해하는 태양신 라를 혼돈의 뱀 아펩이 매일 밤 습격해 가로막는 직접 무대' },
      { targetId: 'medjed', type: 'influenced_by', confidence: 'confirmed', note: '《사자의 서》 두아트 통과 의례 속에서 오시리스의 집을 지키며 보이지 않는 광선으로 죄인과 적을 처단하는 저승 수호 존재' },
      { targetId: 'osiris', type: 'derived_from', confidence: 'confirmed', note: '오시리스의 죽음과 부활 신화가 저승 두아트(Duat)의 통치 구조와 ‘오시리스화(모든 망자의 부활)’ 장례 체계의 근본 원형을 형성함' }
    ],
    relatedIds: ['apep', 'medjed', 'osiris'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/duat.webp',
      epigraph: '열두 관문을 못 지난 혼백은 어둠에 갇혔다.',
      paragraphs: [
        '사막 지하 분묘 수직갱으로 내려보낸 원격 크롤러 탐사 로봇 카메라가 미개봉 석문 뒤 좁은 틈을 비췄다. 지표 아래 수십 미터 깊이 사막 한가운데인데도 석문 너머에선 세찬 지하 강물 흐르는 소리가 녹음됐고, 낡은 아치형 천장 암반에는 실제 밤하늘 별자리와는 다른 고대 성좌 점광원들이 느리게 이동하는 듯 비쳐 올랐다.'
      ]
    },
    blue: {
      image: 'media/blue/duat.webp',
      caption: '고대 이집트 제19왕조 람세스 1세 무덤의 《관문의 서》 벽화: 뱀 메헨에 둘러싸인 채 두아트 지하를 항해하는 라의 태양선 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '두아트(Duat)는 고대 이집트 신화에서 죽은 자의 영혼이 심판을 받으러 내려가고, 태양신 라가 밤의 12시간 동안 배를 저어 통과하는 지하세계다.',
            '강과 불타는 호수, 그리고 불 뿜는 코브라와 칼을 쥔 동물 머리 수문장이 지키는 열두 개의 굳게 잠긴 성문으로 구성된 치밀한 내세 공간으로, 비밀 주문을 외워야만 문을 지나 새벽 부활에 이를 수 있다고 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 이집트어 ‘두아트(dwꜣt)’는 상형문자로 ‘원 안에 들어간 다섯 갈래 별’로 표기되며, 땅속 깊숙이 숨겨진 밤의 영역 혹은 여신 누트의 뱃속을 뜻한다. 신왕국 시대에 이르러 왕가의 계곡 파라오 무덤 내부 전체가 거대한 두아트의 지형도를 옮겨 놓은 일종의 입체 내세 지도(《암두앗》과 《관문의 서》)로 설계되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《암두앗》에 따르면 두아트는 밤의 첫째 시간부터 열두째 시간까지 12개의 구역으로 나뉘며, 구역 사이마다 불을 내뿜는 코브라와 칼을 쥔 동물 머리 수문장들이 길을 막는다. 죽은 자는 생전에 부장받은 《사자의 서》 주문을 읊어 수문장들의 비밀 이름을 정확히 대야만 문을 통과할 수 있었으며, 이 과정에서 진실의 깃털로 심장을 달아 쟀고, 태양선 곁을 지키는 신들은 매 시간 혼돈의 뱀 아펩을 물리쳐 내일의 새벽을 열었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '고대 문명의 정교한 내세 지형 모델이라는 매력 덕분에 드라마 《문나이트》에서 모래 배를 타고 심판을 향해 나아가는 광활한 황야 저승으로, 게임 《어쌔신 크리드 오리진》·《라라 크로프트》 시리즈 등에서 영혼의 관문이 이어지는 신비의 이계 던전으로 자주 구현된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Duat', url: 'https://en.wikipedia.org/wiki/Duat' },
        { label: '위키백과 — 두아트', url: 'https://ko.wikipedia.org/wiki/%EB%91%90%EC%95%84%ED%8A%B8' },
        { label: 'Wikimedia Commons — 《관문의 서》 람세스 1세 무덤 벽화', url: 'https://commons.wikimedia.org/wiki/File:Book_of_Gates_Barque_of_Ra.jpg' }
      ]
    }
  },
  {
    id: 'niflheim',
    no: 106,
    nameKo: '니플헤임',
    nameEn: 'NIFLHEIM',
    nameOrig: 'Niflheim / Niflheimr',
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'site',
    tags: ['북유럽', '언데드'],
    summary: '아홉 세계 중 가장 깊고 차가운 태초의 안개와 얼음의 땅으로, 모든 독기 강물이 솟아나는 흐베르겔미르 샘과 망자의 시체 해안 나스트론드가 맞닿은 북유럽의 극한 영역.',
    culture: ['북유럽 에다(Edda) 9대 우주론 및 헬헤임·태초 창세 전승'],
    origin: {
      firstRecorded: '《고 에다》 〈발드르의 꿈〉 및 《산문 에다》 〈귈피의 속임수〉(13세기)',
      culture: '불의 무스펠헤임과 대조되는 북방 얼음·독기·망자 지하계 우주관',
      spread: '아이슬란드·스칸디나비아 전역 노르드 신화 체계',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'fimbulwinter', type: 'influenced_by', confidence: 'confirmed', note: '《에다》 우주론에서 태초의 서리와 안개 세계 니플헤임의 절대 냉기가 라그나로크 직전 대지 전체를 덮는 핌불베트르 혹한 계보와 맞닿음' },
      { targetId: 'mimirs-head', type: 'influenced_by', confidence: 'confirmed', note: '《산문 에다》에서 니플헤임과 미미르의 지혜 샘이 우주수 이그드라실의 세 뿌리 아래 나란히 배치된 동일 북유럽 우주관' },
      { targetId: 'hel', type: 'influenced_by', confidence: 'confirmed', note: '오딘이 로키의 딸 헬을 아홉 세계 지하의 극한 암흑지 니플헤임으로 던져 늙음·병사한 망자들을 다스리게 한 에다 서사' }
    ],
    relatedIds: ['fimbulwinter', 'mimirs-head', 'hel'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/niflheim.webp',
      epigraph: '안개 땅 아래선 뱀이 얽힌 샘이 흘러내렸다.',
      paragraphs: [
        '거대한 만년 빙하의 심부 균열을 내려다보는 내시경 시추 카메라에 얼음 벽 아래 검고 묵직한 유독성 안개층이 가라앉아 있는 모습이 찍혔다. 영하 수십 도의 빙하 밑바닥인데도 얼지 않고 검은 쇳물처럼 흐르는 물줄기가 시추공 끝에 닿자 강철 드릴 끝날이 부식되어 뭉개졌고, 수음 센서에 수많은 뱀들이 뒤엉킨 듯한 미세 진동만 이어졌다.'
      ]
    },
    blue: {
      image: null,
      caption: '',
      missingReason: '북유럽 에다 우주론에 등장하는 태초의 얼음·안개 영역으로 당대의 검증된 단독 역사 도판이 전하지 않아, 현대 아이슬란드 지형 사진으로 대체하지 않고 비워 두었습니다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '니플헤임(Niflheim)은 북유럽 신화의 아홉 세계 가운데 가장 깊고 차가운 태초의 안개와 얼음 영역이자, 세계수 세 번째 뿌리가 뻗어 내린 극한 세계다.',
            '모든 독기 강물(엘리바가르)이 솟아나는 들끓는 태초 샘 흐베르겔미르와 독사의 뼈 지붕 아래 죄인들이 고통받는 시체 해안 나스트론드, 그리고 저승 헬헤임의 바닥이 맞닿은 차가운 나락으로 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 노르드어 ‘니플(Nifl, 안개·어둠)’과 ‘헤임르(Heimr, 세계·고향)’가 합쳐져 직역하면 ‘안개의 집(Home of Fog)’이 된다. 《산문 에다》 〈귈피의 속임수〉에서는 이 차가운 땅 한가운데 들끓는 거대한 샘 ‘흐베르겔미르(Hvergelmir)’에서 엘리바가르(Élivágar)라 불리는 열한 개의 얼음 강물이 흘러나와, 남쪽 무스펠헤임의 불꽃과 기눙가가프(태초의 공허)에서 만나 녹아내리면서 태초의 거인 이미르를 빚어냈다고 전한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '니플헤임의 가장 깊숙한 어둠 속 흐베르겔미르 샘 밑에서는 시체를 씹어 먹는 악룡 니드호그(Níðhöggr)와 수많은 독사들이 이그드라실의 거대한 뿌리를 갉아먹고 있다. 또한 그 너머 북쪽으로 문이 뚫린 시체 해안 ‘나스트론드(Náströnd)’에는 살인자와 맹세 배반자들이 모여 독사의 뼈로 엮은 지붕 아래로 쏟아지는 독액을 맞으며 영원히 고통받는다고 묘사되어, 북유럽인들이 가장 두려워하던 차가운 나락으로 여겨졌다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '게임 《갓 오브 워(2018)》와 《갓 오브 워 라그나로크》에서 유독한 저주 안개가 가득한 미궁이자 절대 냉기의 영토로 구현되었으며, 《파이널 판타지 VII》의 지명 ‘니블헤임(Nibelheim)’을 비롯해 수많은 판타지 작품에서 서리와 망자가 깃든 심연 영역의 대표 명칭으로 활용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Niflheim', url: 'https://en.wikipedia.org/wiki/Niflheim' },
        { label: '위키백과 — 니플헤임', url: 'https://ko.wikipedia.org/wiki/%EB%8B%88%ED%94%8C%ED%97%A4%EC%9E%84' }
      ]
    }
  },
  {
    id: 'mictlan',
    no: 107,
    nameKo: '믹틀란',
    nameEn: 'MICTLAN',
    nameOrig: 'Mictlan / Mictlān',
    region: 'americas',
    regionLabel: 'MESOAMERICA',
    caseType: 'site',
    tags: ['아메리카', '언데드', '악마'],
    summary: '칼날 바람과 맞부딪히는 산, 검은 강물 등 아홉 겹의 혹독한 지하 관문을 4년 동안 건너야만 뼈의 신 믹틀란테쿠틀리 앞에 다다른다는 아즈텍의 지하세계.',
    culture: ['아즈텍(메시카) 사후 세계 우주론 및 망자의 날(Día de Muertos) 기원'],
    origin: {
      firstRecorded: '베르나르디노 데 사아군 《플로렌스 코덱스》 제3권(16세기) 및 《코덱스 보르기아》·《코덱스 리오스》',
      culture: '전쟁·익사·출산 등 특수사 외의 일반인이 사후 4년간 통과해야 하는 아즈텍 9층 지하계 시련 전승',
      spread: '멕시코 중앙 계곡 테노치티틀란 및 멕시코 중남부 전역 문화 계승',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'tzitzimime', type: 'influenced_by', confidence: 'confirmed', note: '《코덱스 보르기아》·《마글리아베키아노》 등 아즈텍 그림 필사본 내 해골·죽음 도상과 멸망·사후 영계 문헌권을 공유함' }
    ],
    relatedIds: ['tzitzimime'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/mictlan.webp',
      epigraph: '흑요석 바람은 개 없는 혼백의 살을 저민다.',
      paragraphs: [
        '정글 깊은 곳 석회암 싱크홀 수직 동굴을 탐사하던 드론의 저조도 광학 카메라가 붉은 점토와 인골 조각이 수북이 깔린 아홉 번째 계단식 동굴 바닥을 비췄다. 탐사용 라이트 너머 바람 한 점 없을 지하 강물 위 허공에서 미세한 흑요석 조각들이 회오리처럼 떠돌다 드론 회전날개에 스치자 카메라 렌즈 앞쪽에 날카로운 선형 흠집이 번졌다.'
      ]
    },
    blue: {
      image: 'media/blue/mictlan.webp',
      caption: '전식민기 《코덱스 보르기아》 제56엽: 믹틀란 지하계 영역 위에서 등을 맞댄 해골의 군주 믹틀란테쿠틀리와 케찰코아틀 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '믹틀란(Mictlān)은 아즈텍 신화에서 노환이나 질병으로 숨진 대부분의 인간이 죽음 뒤 내려가는 아홉 층의 어두운 지하세계다.',
            '칼날 바람 계곡과 맞부딪히는 두 산, 검은 강물 등 아홉 겹의 혹독한 지하 관문으로 이루어져 붉은 개의 안내 아래 4년을 건너야 믹틀란테쿠틀리 앞에 다다른다고 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '나와틀어로 ‘죽음의 장소(Place of the Dead)’를 뜻한다. 아즈텍 우주관에서는 전사자나 출산 중 사망한 여성은 태양의 낙원으로, 익사자는 물의 신 틀랄록의 세계로 가는 반면 나머지 모든 이는 북쪽 지하 9계층의 믹틀란으로 향한다고 여겨, 망자의 무덤에 여정에 필요한 옥구슬, 붉은 실, 그리고 붉은 털의 숄로이츠퀸틀리(멕시코 무모견) 조각을 함께 부장했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《플로렌스 코덱스》에 따르면 망자의 영혼은 붉은 개의 안내를 받아 첫 관문인 아파노우아얀 강을 건넌 뒤, 서로 부딪쳐 부숴 버리는 두 산(테페틀 모나나미퀴얀), 살을 도려내는 흑요석 칼날 바람의 계곡(이츠에헤카얀), 깃발처럼 나부끼는 동결의 땅, 인간의 심장을 먹는 야수 테오코요알로아를 차례로 4년간 넘어야만 아홉 번째 바닥 치쿠나우믹틀란에 닿아 비로소 영면을 얻었다. 또한 창세 때 케찰코아틀이 이곳에 직접 내려가 믹틀란테쿠틀리에게서 조상의 뼈를 훔쳐 와 현 인류를 빚었다는 설화도 전한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '스페인 정복 이후 멕시코의 ‘망자의 날(Día de Muertos)’ 문화와 혼합되며 멕시코 문화 정체성의 심장부로 남았고, 픽사 애니메이션 《코코(Coco)》에서 숄로이츠퀸틀리 개 단테가 영혼의 강과 꽃잎 다리를 안내하는 여정 설정과 영화 《북 오브 라이프》 등에서 화려하고도 처연한 사후 세계로 재탄생했다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Mictlān', url: 'https://en.wikipedia.org/wiki/Mictl%C4%81n' },
        { label: '위키백과 — 믹틀란', url: 'https://ko.wikipedia.org/wiki/%EB%AF%B9%ED%8B%80%EB%9E%80' },
        { label: 'Wikimedia Commons — 《코덱스 보르기아》 제56엽 믹틀란테쿠틀리', url: 'https://commons.wikimedia.org/wiki/File:Codex_Borgia_page_56.jpg' }
      ]
    }
  },
  {
    id: 'nine-cauldrons',
    no: 108,
    nameKo: '구정',
    nameEn: 'NINE CAULDRONS',
    nameOrig: 'Nine Cauldrons / 九鼎',
    region: 'east-asia',
    regionLabel: 'CHINA',
    caseType: 'artifact',
    tags: ['중국', '유물'],
    summary: '우왕이 천하 구주의 쇠를 모아 요괴와 산천 귀신의 모습을 주조해 새겨 넣었으며, 주나라 몰락과 함께 강물에 가라앉아 영영 행방을 감췄다는 고대 중국 천자의 아홉 신정.',
    culture: ['고대 중국 하·상·주 천자 천명(天命) 정통성 및 진시황 《사수노정》 전설'],
    origin: {
      firstRecorded: '《춘추좌씨전(春秋左氏傳)》 선공 3년(기원전 606년·왕손만의 대답) 및 사마천 《사기(史記)》 〈진시황본기〉',
      culture: '고대 중국 청동 솥(鼎)의 백물 귀신 제압 기능과 천자 권력 상징 결합',
      spread: '중원 하·상·주·진한(한대 화상석 《사수노정》)을 거쳐 동아시아 정치·금석학 사상 전반으로 전승',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/nine-cauldrons.webp',
      epigraph: '덕이 기울자 아홉 솥이 강물 아래로 잠겼다.',
      paragraphs: [
        '탁한 황토 강바닥을 수색하던 준설 크레인 하부 수중 소나 카메라에 거대한 청동 세 발 솥의 테두리 문양이 부분 포착됐다. 인양용 쇠사슬 갈고리가 솥 손잡이에 걸리는 찰나, 청동 표면에 돋을새김 된 기형 괴수 부조들이 진흙 물결 사이로 뒤엉킨 듯한 잔상과 함께 수십 톤 급 강철 쇠줄이 허망하게 끊어져 물속으로 가라앉았다.'
      ]
    },
    blue: {
      image: 'media/blue/nine-cauldrons.webp',
      caption: '청대 궁정 화가 천수(陳書) 《역대제왕도통도》 중 주나라 성왕이 아홉 솥(구정)을 안치하는 장면(국립고궁박물원 소장, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '구정(九鼎)은 고대 중국 하나라의 시조 우왕(禹王)이 천하를 구주(九州)로 나눈 뒤, 각지에서 바친 구리로 주조한 천자의 아홉 신성한 청동 세 발 솥이다.',
            '표면에 산천의 온갖 귀신과 괴물 모습을 주조해 백성이 요괴를 식별해 피할 수 있게 했으며, 왕권의 정통성과 천명을 상징하다 주나라 말기 강물에 가라앉아 사라졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘정(鼎)’은 본래 제사 때 고기를 삶던 세 발 솥이었으나 상·주 시대에 이르러 소유자의 신분에 따라 개수(제후 7정, 대부 5정, 천자 9정)를 엄격히 제한하면서 곧 국가와 제왕의 천명을 가리키는 최고 보물로 승격됐다. 오늘날 “말 한마디가 아홉 솥처럼 무겁다”는 뜻의 고사성어 ‘일언구정(一言九鼎)’ 역시 여기에서 유래했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《사기》에 따르면 주나라가 망하고 진나라가 동주를 멸망시킨 뒤 9정을 수도 함양으로 옮기던 도중, 팽성 인근 사수(泗水) 강물에 빠져 행방이 묘연해졌다. 훗날 천하를 통일한 진시황과 한 문제까지 수천 명을 풀어 강물 속에서 솥을 끌어올리려 했으나, 줄이 걸릴 때마다 물속에서 검은 용이 나타나 줄을 물어뜯어 끝내 인양하지 못했다는 《사수노정(泗水撈鼎)》 전설이 한대 화상석의 단골 소재로 남았다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '실물 고고학 유적으로는 확인된 바 없는 전설의 보물이지만 측천무후와 송 휘종, 베트남 응우옌 왕조에 이르기까지 여러 제왕들이 정통성을 과시하려 거듭 복원 주조를 시도했으며, 현대 중국 역사·판타지 소설과 게임 《진삼국무쌍》·《산해경》 세계관 물에서 천하를 호령하는 궁극의 청동 성물로 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Nine Tripod Cauldrons', url: 'https://en.wikipedia.org/wiki/Nine_Tripod_Cauldrons' },
        { label: '維基文庫 — 史記', url: 'https://zh.wikisource.org/wiki/%E5%8F%B2%E8%A8%98' },
        { label: 'Wikimedia Commons — 천수 〈주 성왕 복년정정(九鼎)〉', url: 'https://commons.wikimedia.org/wiki/File:%E9%99%88%E4%B9%A6%E7%94%BB%E5%8E%86%E4%BB%A3%E5%B8%9D%E7%8E%8B%E9%81%93%E7%BB%9F%E5%9B%BE%E9%92%B1%E9%99%88%E7%BE%A4%E4%B9%A6%E8%B5%9E%E5%90%88%E5%86%8C11.png' }
      ]
    }
  },
  {
    "id": "heart-scarab",
    "no": 109,
    "nameKo": "심장 스카라베",
    "nameEn": "HEART SCARAB",
    "nameOrig": "Heart Scarab / ib-ḫpr",
    "region": "egypt",
    "regionLabel": "EGYPT",
    "caseType": "artifact",
    "tags": [
      "이집트",
      "유물",
      "언데드"
    ],
    "summary": "심장의 무게를 다는 최후 심판의 날, 망자의 심장이 제 주인의 죄악을 증언하지 못하도록 침묵시키는 《사자의 서》 제30B장을 아랫면에 새겨 미라 가슴에 얹던 녹색 옥석 부적.",
    "culture": [
      "고대 이집트 중왕국~말기왕조 미라 장례 의례 및 《사자의 서》 제30B장"
    ],
    "origin": {
      "firstRecorded": "제2중간기·신왕국 《사자의 서》 제30B장(기원전 16세기경 이후 미라 흉부 부장품)",
      "culture": "오시리스 사후 심판 시 심장이 배신하는 것을 봉쇄하려 했던 이집트 방어 주술",
      "spread": "이집트 전역 왕실·귀족 무덤 부장품(메트·대영박물관 다수 소장)",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "ammit",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "《사자의 서》 두아트 심판에서 심장이 마아트 깃털보다 무겁다고 증언해 괴수 아미트에게 영혼을 삼키게 만드는 치명적 배반을 막고자 제작한 침묵 호부"
      }
    ],
    "relatedIds": [
      "ammit"
    ],
    "ready": true,
    "hidden": true,
    "red": {
      "image": "media/red/heart-scarab.webp",
      "epigraph": "푸른 돌 주문이 저울 위 심장의 입을 막았다.",
      "paragraphs": [
        "유물 보존실 X선·매크로 촬영 카메라가 붕대가 일부 풀린 미라 흉부 위에 놓인 주먹 크기 녹색 석제 풍뎅이 부적을 근접 스캔했다. 연구원이 부적 뒷면에 음각된 침묵의 주문을 해독 녹음으로 재생한 찰나, 고요하던 전시관 생체 표본 데모용 맥박 계측기가 일제히 ‘0’으로 뚝 떨어지며 카메라 녹음 채널에 묵직한 심장 박동 한 번만 울렸다."
      ]
    },
    "blue": {
      "image": "media/blue/heart-scarab.webp",
      "caption": "기원전 1550~1295년경 제18왕조 제작 녹색 석제 심장 스카라베(뉴욕 메트로폴리탄 미술관 26.7.730, CC0)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "심장 스카라베(Heart Scarab)는 고대 이집트 장례에서 미라의 가슴(심장 부위) 위에 얹거나 붕대 속에 함께 감싸 묻던 타원형 쇠똥구리 모양 옥석 호부다.",
            "짙은 녹색 사문석·현무암·벽옥으로 조각되며 평평한 아랫면에 《사자의 서》 제30B장 주문을 새겨, 최후 심판의 저울 앞에서 망자의 심장이 주인의 죄를 증언하지 못하게 침묵시키는 역할을 했다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "이집트인들은 굴리는 쇠똥 경단에서 태어나는 쇠똥구리(케프리 Khepri)를 스스로 부활하는 태양과 재생의 상징으로 여겼으며, 지성과 감정·양심의 좌소로 믿은 심장(입 Ib)이 훼손되거나 사후 심판에서 거짓 혹은 불리한 자백을 하는 일을 막기 위해 이 부적을 고안했다. 제2중간기 왕실 무덤(소베크엠사프 2세 등)에서 처음 본격 등장해 신왕국 이후 필수 장례 유물이 됐다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "심장 스카라베 평평한 아랫면에는 거의 예외 없이 《사자의 서》 제30B장 주문이 촘촘히 새겨져 있다. 그 내용은 “내 어머니에게서 받은 나의 심장이여, 증언의 자리에서 나에게 맞서 일어서지 말라. 심판관들 앞에서 나를 비난하지 말며, 저울의 수호자 앞에서 나를 해롭게 무겁게 만들지 말라”는 간절한 명령문으로, 마아트의 깃털과 무게를 겨루기 전 심장이 주인의 죄를 폭로하는 치명적 위기를 막아 아미트에게 먹히지 않게 하는 고대 이집트인들의 영적 방패였다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "메트로폴리탄 미술관 소장품 등 소유자 이름 자리가 비워진 채 거래되었던 기성품 스카라베(예: 26.7.730)까지 다수 남아 고고학계에서 주목받으며, 영화 《미이라(1999)》의 식인 스카라베 군집 모티프와는 별개로 오컬트·미스터리 작품에서 ‘침묵과 양심을 강제로 봉인하는 영생 유물’로 다뤄진다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikisource — The Papyrus of Ani",
          "url": "https://en.wikisource.org/wiki/The_Papyrus_of_Ani"
        },
        {
          "label": "Wikipedia — Heart scarab",
          "url": "https://en.wikipedia.org/wiki/Heart_scarab"
        },
        {
          "label": "Wikimedia Commons — 메트로폴리탄 미술관 심장 스카라베(26.7.730)",
          "url": "https://commons.wikimedia.org/wiki/File:Heart_Scarab_MET_26.7.730_EGDP012364.jpg"
        }
      ]
    }
  },
  {
    id: 'smoking-mirror',
    no: 110,
    nameKo: '연기의 거울',
    nameEn: 'SMOKING MIRROR',
    nameOrig: 'Smoking Mirror / Tezcatlipōca',
    region: 'americas',
    regionLabel: 'MESOAMERICA',
    caseType: 'artifact',
    tags: ['아메리카', '유물'],
    summary: '매끄럽게 간 검은 흑요석 원반 표면에 인간의 얼굴 대신 세상의 죄악과 다가올 왕조의 파멸을 검은 연기와 함께 비춰 보인다는 아즈텍 신 테스카틀리포카의 점복 거울.',
    culture: ['아즈텍·톨텍 점복 사제 의례 및 테스카틀리포카(‘연기 나는 거울’) 신앙'],
    origin: {
      firstRecorded: '《코덱스 보르기아》 제17엽·《플로렌스 코덱스》 및 스페인 연대기(디에고 두란 기록, 16세기)',
      culture: '메소아메리카 흑요석·황철석 거울을 통한 지하계 교신·미래 투시 의례',
      spread: '멕시코 중앙 고원 및 16세기 유럽 오컬트(존 디 John Dee의 아즈텍 흑요석 점술 거울 소장)로 전승',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'quetzalcoatl', type: 'influenced_by', confidence: 'confirmed', note: '톨텍·아즈텍 전승에서 테스카틀리포카가 연기의 거울로 케찰코아틀의 추한 늙은 모습을 비춰 타락·추방시킨 직접적 숙적 매개물' },
      { targetId: 'cipactli', type: 'influenced_by', confidence: 'confirmed', note: '태초 괴수 시파크틀리와의 창세 전투에서 잘린 테스카틀리포카의 오른발 자리에 연기의 거울이 대체 장착되었다는 동일 창세 계보' },
      { targetId: 'tezcatlipoca', type: 'derived_from', confidence: 'confirmed', note: '‘연기 나는 거울’이라는 이름 자체가 테스카틀리포카의 잘린 오른발을 대신하는 흑요석 점복 거울이자 신격 현현의 본질' }
    ],
    relatedIds: ['quetzalcoatl', 'cipactli', 'tezcatlipoca'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/smoking-mirror.webp',
      epigraph: '검은 유리엔 얼굴 대신 멸망의 연기가 비쳤다.',
      paragraphs: [
        '고고학 유물 촬영실 삼각대 위의 미러리스 카메라가 지름 20센티미터 남짓한 칠흑색 원반형 흑요석 거울 정면을 비췄다. 셔터를 누르자 거울 표면에는 맞은편 삼각대나 촬영자의 모습 대신 정체 모를 짙은 검은 연기가 피어오르며 불타는 계단식 석조 건물의 잔상만 거울 안쪽에 갇힌 듯 선명하게 찍혀 나왔다.'
      ]
    },
    blue: {
      image: 'media/blue/smoking-mirror.webp',
      caption: '전식민기 《코덱스 보르기아》에 묘사된 검은 테스카틀리포카: 잘린 오른발과 관자놀이 대신 연기 피어오르는 흑요석 거울이 결합되어 있다 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '연기의 거울(Smoking Mirror)은 멕시코 흑요석(화산 유리)을 거울면이 나오게 갈아 닦아 만든 아즈텍의 신성한 점복 유물이다.',
            '테스카틀리포카의 본체이자 권능의 도구로서, 매끄러운 검은 원반 표면에 인간의 얼굴 대신 세상의 숨은 죄악과 다가올 파멸을 검은 연기와 함께 비춰 보인다고 전해졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '아즈텍 화가들은 테스카틀리포카의 관자놀이와, 창세 괴수 시파크틀리에게 물어뜯긴 오른발을 대신하는 발목 끝에 검은 연기와 물 문양이 감도는 원형 거울을 반드시 그려 넣었다. 아즈텍의 왕들은 양면 흑요석 거울을 지니고 다니며 한쪽 면으로 백성의 은밀한 속내를 살피고 신들의 뜻을 점쳤다고 스페인 연대기자 디에고 두란이 기록했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '톨텍 전설에서 테스카틀리포카는 평화롭던 툴라의 지도자 케찰코아틀을 몰락시키기 위해 손바닥만 한 ‘연기의 거울’을 들고 늙은 의사로 변장해 접근했다. 케찰코아틀이 거울을 들여다보자 그 안에는 자신의 주름지고 부은 끔찍한 늙은 얼굴이 비쳤고, 절망에 빠진 케찰코아틀이 술에 취해 금기를 어기고 결국 동쪽 바다로 추방당했다는 이야기가 전한다. 놀랍게도 실제로 멕시코에서 반출된 아즈텍 흑요석 원반 거울 한 점이 16세기 엘리자베스 1세 여왕의 궁정 마법사 존 디(John Dee) 손에 들어가 천사 소환 점술용 거울(‘Show-stone’)로 쓰이다 현재 대영박물관에 소장되어 있다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '대영박물관에 실존하는 ‘존 디의 아즈텍 흑요석 거울’ 사연이 얽히면서 오컬트 역사 다큐멘터리와 판타지 소설에서 가장 인기 있는 실존 마법 유물 중 하나가 됐으며, 게임 《사이버펑크 2077》·《페이트/그랜드 오더》 등에서도 미래와 파국을 비추는 검은 점술 거울 모티프로 널리 쓰인다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Mirrors in Mesoamerican culture', url: 'https://en.wikipedia.org/wiki/Mirrors_in_Mesoamerican_culture' },
        { label: 'Wikipedia — Tezcatlipoca', url: 'https://en.wikipedia.org/wiki/Tezcatlipoca' },
        { label: 'Wikimedia Commons — 《코덱스 보르기아》 검은 테스카틀리포카', url: 'https://commons.wikimedia.org/wiki/File:Black_Tezcatlipoca.jpg' }
      ]
    }
  },
  {
    id: 'tablets-of-destiny',
    no: 111,
    nameKo: '운명의 서판',
    nameEn: 'TABLETS OF DESTINY',
    nameOrig: 'Tablets of Destiny / Ṭuppi Šīmāti',
    region: 'middle-east',
    regionLabel: 'MESOPOTAMIA',
    caseType: 'artifact',
    tags: ['중동', '유물'],
    summary: '가슴에 품은 자에게 우주 질서와 모든 신들을 호령하는 절대 명령권을 부여해, 한 번 빼앗길 때마다 천지가 뒤집히는 내전이 벌어졌다는 메소포타미아의 점토 성판.',
    culture: ['고대 수메르·바빌로니아·아시리아 《에누마 엘리시》 및 《안주 서사시》'],
    origin: {
      firstRecorded: '《안주 서사시》(기원전 2천년기) 및 바빌로니아 창세 서사시 《에누마 엘리시》 제1·4서판(대영박물관 K.3473 등)',
      culture: '계약·왕령을 점토판과 원통 인장(ME)에 날인해 법적 효력을 부여하던 메소포타미아 문명관의 우주화',
      spread: '수메르·아카드·신바빌로니아·아시리아 니네베 왕실 도서관 문헌군 전역',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'tiamat', type: 'influenced_by', confidence: 'confirmed', note: '《에누마 엘리시》에서 원초 여신 티아마트가 사령관 킹구의 가슴에 ‘운명의 서판’을 직접 달아 주며 젊은 신들에 맞서 최고 통수권을 부여함' },
      { targetId: 'anzu', type: 'influenced_by', confidence: 'confirmed', note: '《안주 서사시》에서 괴조 안주가 엔릴 신에게서 운명의 서판을 훔쳐 달아나 우주의 법도와 질서가 마비되는 직접 계기를 이룸' }
    ],
    relatedIds: ['tiamat', 'anzu'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/tablets-of-destiny.webp',
      epigraph: '점토판을 쥔 자가 별과 신들의 숨을 고쳐 썼다.',
      paragraphs: [
        '고대 유물 연구실의 3D 반사변환(RTI) 광학 스캐너가 깨진 점토판 파편 위의 쐐기문자 요철을 비추는 동안, 점토 금 간 틈새에서 검붉은 봉인 밀랍 같은 점성 결정이 미세하게 번져 올랐다. 파편 해독 문자열이 스캔 파일 헤더에 저장되자 연구실 전체 단말기의 명령 줄이 알 수 없는 아카드어 음가 문자열로 덮어써지며 일제히 잠겼다.'
      ]
    },
    blue: {
      image: 'media/blue/tablets-of-destiny.webp',
      caption: '마르두크와 티아마트의 대결 및 운명의 서판 회수가 기록된 아시리아 니네베 출토 《에누마 엘리시》 제4서판(대영박물관 K.3473, CC BY-SA 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '운명의 서판(Tablet of Destinies)은 고대 메소포타미아 신화에서 신들의 왕 엔릴이 소장하던 신성한 쐐기문자 점토판이자 절대 지배권의 유물이다.',
            '원통 인장의 권능을 지닌 성판으로 가슴에 품은 자에게 우주 질서(‘메’)와 모든 신들을 호령하는 절대 명령권을 부여해, 한 번 빼앗길 때마다 천지가 뒤집히는 내전이 벌어졌다고 기록됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '왕의 칙령이나 법적 재산 계약을 진흙 점토판에 적고 원통 인장을 굴려 도장을 찍는 순간 절대 권위를 갖는 메소포타미아 행정 문명에서 유래했다. 우주 또한 신들의 왕이 관리하는 거대한 관청 문서와 같다는 발상에서 탄생했으며, 흔히 ‘서판(단수 또는 복수)’이라 불려 창세와 권력 교체 서사마다 결정적 핵심 매개체로 등장한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '운명의 서판은 두 차례 신계를 뒤흔든 대사건의 발단이 됐다. 《에누마 엘리시》에서는 티아마트가 괴수 군단을 일으키며 새 지휘관 킹구의 가슴에 서판을 달아 주자 모든 젊은 신들이 공포에 떨었고, 마르두크가 티아마트를 쓰러뜨린 뒤 킹구에게서 서판을 떼어 자신의 가슴에 봉인함으로써 신들의 왕좌에 올랐다. 또한 《안주 서사시》에서는 문지기 괴조 안주가 엔릴의 빈틈을 노려 서판을 훔쳐 달아나자 날아오는 니누르타의 화살마저 서판의 명령 한마디에 깃털로 흩어져 무력화되기도 했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '‘누구든 손에 쥐면 세계 법칙을 고쳐 쓸 수 있는 원초의 신서(神書)’라는 설정이 현대 판타지와 게임에서 널리 재해석된다. 《페이트(Fate)》 시리즈와 《다크사이더스》·《에이지 오브 미쏠로지》 관련 매체, 성서고고학 모티프 픽션 등에서 세계 운명을 다시 쓰는 절대 아티팩트로 활용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Tablet of Destinies', url: 'https://en.wikipedia.org/wiki/Tablet_of_Destinies' },
        { label: 'Wikipedia — Enūma Eliš', url: 'https://en.wikipedia.org/wiki/En%C5%ABma_Eli%C5%A1' },
        { label: 'Wikimedia Commons — 대영박물관 《에누마 엘리시》 K.3473 서판', url: 'https://commons.wikimedia.org/wiki/File:Enuma_Elish_K.3473.jpg' }
      ]
    }
  },
  {
    id: 'hand-of-glory',
    no: 112,
    nameKo: '핸드 오브 글로리',
    nameEn: 'HAND OF GLORY',
    nameOrig: 'Hand of Glory / Main de Gloire',
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'artifact',
    tags: ['유럽', '유물', '언데드'],
    summary: '교수형당한 살인자의 잘린 왼손을 소금과 초석으로 절여 말린 뒤 시신 지방으로 만든 양초를 꽂아 태우면 집 안의 모든 산 자를 꼼짝 못 하게 마비시킨다는 유럽의 암흑 주술구.',
    culture: ['중세·근세 서유럽 민속 흑마술 및 《프티 알베르》 마도서 전승'],
    origin: {
      firstRecorded: '16세기 브뤼헐·판 데르 헤이던 판화 도상(1565) 및 《프티 알베르》(Le Petit Albert, 1706)',
      culture: '프랑스어 ‘망 드 글루아르(Main de gloire, 만드라고라의 음운 전와 및 사형수 주술 결합)’에서 유래한 서유럽 민간 흑마술',
      spread: '영국 요크셔(위트비 박물관 실물 표본)·프랑스·독일 민속 설화 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/hand-of-glory.webp',
      epigraph: '다섯 손가락에 불을 붙이자 숨소리가 굳었다.',
      paragraphs: [
        '폐쇄된 법원 압수품 보관고 야간 CCTV 화면에 유리 진열함 속 검게 말라붙은 잘린 왼손 모형이 비쳤고, 전원이 내려간 밤 복도 한가운데서 다섯 손가락 끝마다 푸른 심지 불꽃이 저절로 돋아났다. 이상 열감을 감지해 진입한 당직 요원의 바디캠은 열기 없이 얼어붙은 듯 문지방에 선 채 손가락 하나 움직이지 못하는 동료의 뒷모습만 담고 끊겼다.'
      ]
    },
    blue: {
      image: 'media/blue/hand-of-glory.webp',
      caption: '다섯 손가락 끝에 불이 붙은 핸드 오브 글로리를 묘사한 1565년 저지대 동판화 〈성 야고보와 마술사 헤르모게네스〉 부분도 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '핸드 오브 글로리(Hand of Glory, 영광의 손)는 교수형당한 범죄자의 잘린 왼손을 절여 말린 뒤 양초를 꽂아 쓰던 서유럽 근세 흑마술의 금기 주술구다.',
            '소금·초석으로 절여 미라화한 손아귀나 손가락에 시신 지방으로 만든 양초를 꽂아 태우면 그 불빛 아래 집 안의 모든 산 자를 마비시키고 문빗장을 열며, 오직 우유로만 꺼진다고 믿어졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '민속학자 월터 스콧과 프랜시스 그로즈 등은 이 명칭이 원래의 ‘영광’을 뜻하는 프랑스어 ‘망 드 글루아르(Main de gloire)’에서 왔으며, 이 말이 본래 독일·프랑스의 요초 ‘만드라고라(Mandragora → Mandagloire)’가 음운 변이를 거치면서 사형수 손에 촛불을 꽂는 강도들의 강령 주술과 뒤섞여 굳어졌다고 분석했다. 18세기 마도서 《프티 알베르》는 헝겊에 싸서 핏기를 짠 뒤 롱메이 소금·초석·긴후추와 함께 토기 항아리에 보름 동안 절여 햇볕이나 쑥 불에 바싹 말리는 섬뜩한 제조법을 상세히 적었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '가장 널리 알려진 전승에서 이 불꽃은 평범한 물이나 입김으로는 절대 꺼지지 않으며 오직 ‘우유’를 부어야만 꺼진다고 전해진다. 영국 요크셔의 스피탈 여관 설화에서는 한 거지가 말린 손가락에 불을 붙이자 집 안 모든 손님이 마비됐으나 하녀가 잠들지 않고 몰래 불을 발견해 우유통을 끼얹어 일행을 구했다고 한다. 놀랍게도 실제로 20세기 초 영국 요크셔 캐슬턴의 옛 오두막 벽 속에서 주술용으로 숨겨졌던 미라화 손 한 점이 발견되어 현재 위트비 박물관(Whitby Museum)에 보존 전시되고 있다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '위트비 박물관의 실물 표본과 《프티 알베르》의 상세한 제조 기록 덕분에 근대 오컬트 문학과 호러 영화의 단골 소재가 됐다. 《해리 포터》 시리즈에서 빛을 사용자에게만 비춰 주는 마법 도구 ‘영광의 손’으로 등장하며, 영화 《위커맨》, 《헬보이》, 게임 《블러드본》·《파스모포비아》 등에서도 강령과 마비의 암흑 유물로 재해석된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Hand of Glory', url: 'https://en.wikipedia.org/wiki/Hand_of_Glory' },
        { label: 'Wikimedia Commons — 1565년 핸드 오브 글로리 동판화', url: 'https://commons.wikimedia.org/wiki/File:Main_de_gloire,_detail_of_print_(cropped).jpg' }
      ]
    }
  },
  {
    id: 'mimirs-head',
    no: 113,
    nameKo: '미미르의 머리',
    nameEn: 'MIMIR\'S HEAD',
    nameOrig: 'Mimir\'s Head / Mímir',
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'artifact',
    tags: ['북유럽', '유물'],
    summary: '에시르·바니르 전쟁의 희생양이 되어 잘린 지혜의 거인 미미르의 머리를 오딘이 약초와 룬 주술로 방부 처리해 두고 비밀과 미래의 예언을 묻곤 했다는 북유럽의 금기 두상.',
    culture: ['고대 북유럽 《고 에다》 〈무녀의 예언〉·《산문 에다》·《헤임스크링글라》'],
    origin: {
      firstRecorded: '《고 에다》 〈무녀의 예언(Völuspá)〉 및 스노리 스투를루손의 《윙글링가 사가》(13세기)',
      culture: '지혜의 샘을 지키는 존재이자 잘린 머리로 신탁을 내리는 고대 게르만·켈트 계열 참수 두상 신탁 모티프',
      spread: '아이슬란드·스칸디나비아 에다 및 초기 사가 문헌 전반',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'niflheim', type: 'influenced_by', confidence: 'confirmed', note: '《산문 에다》에서 미미르의 지혜 샘과 빙설계 니플헤임이 우주수 이그드라실의 뿌리 아래 나란히 자리한 동일 북유럽 우주론 계보' }
    ],
    relatedIds: ['niflheim'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/mimirs-head.webp',
      epigraph: '잘린 머리는 여전히 죽음 너머를 속삭였다.',
      paragraphs: [
        '고대 사료 보존고 저온 수장실의 음향 감시 장치에 사람이 아무도 없는 심야 시간대마다 굵고 메마른 고대어 억양의 속삭임이 포착됐다. 부패 방지 약재 흔적이 남은 고대 방부 처리 두개골 보관함 앞으로 내시경 렌즈를 들이밀자, 유리 덮개 안쪽 온도가 영하로 곤두박질치며 멈춰야 할 치아와 턱뼈 그림자가 천천히 어긋나고 있었다.'
      ]
    },
    blue: {
      image: 'media/blue/mimirs-head.webp',
      caption: '달빛 아래 잘린 미미르의 시신과 머리를 내려다보는 오딘을 그린 19세기 북유럽 판화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '미미르의 머리(Mímir\'s Head)는 북유럽 신화에서 참수당한 지혜의 거인 미미르를 최고신 오딘이 주술로 보존해 조언을 구하던 살아 말하는 두상이다.',
            '썩지 않는 약초를 바르고 룬 주문을 불어넣어 생전처럼 눈을 뜨고 말하며 세상 모든 비밀과 라그나로크의 예언을 일러 주게 만든 기괴한 강령 유물로 전승됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘미미르’라는 이름은 고대 노르드어에서 ‘기억하는 자’ 또는 ‘숙고하는 자(고대 영어 mimorian, 라틴어 memor와 동계)’에서 유래한 것으로 추정된다. 원래 미미르는 세계수 이그드라실의 서리 거인 쪽 뿌리 아래 솟아나는 ‘미미르의 샘(Mímisbrunnr)’을 지키는 존재로, 오딘조차 이 샘물을 한 모금 마시기 위해 자신의 오른쪽 눈을 뽑아 바쳤을 만큼 지혜의 원천 자체를 상징했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《헤임스크링글라》의 첫 편인 《윙글링가 사가》에 따르면, 에시르 신족과 바니르 신족이 휴전하며 인질을 교환할 때 에시르 측이 보낸 회니르(Hœnir)와 미미르 사이에 비극이 벌어졌다. 회니르는 미미르 없이는 아무 결정도 내리지 못했고, 이를 속임수라 여긴 바니르 신족이 분노해 미미르의 목을 베어 오딘에게 돌려보냈다. 오딘은 그 잘린 머리를 거두어 썩지 않는 약초를 바르고 주문을 불어넣어 생전처럼 말하고 숨겨진 진실을 일러 주게 만들었으며, 종말의 날 라그나로크가 닥칠 때도 오딘은 최후의 전장에 나서기 직전 미미르의 머리를 찾아가 마지막 조언을 구한다고 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '‘잘린 상태로 주술적으로 보존되어 주인공에게 신화의 비밀을 들려주는 기괴한 조언자’라는 원형 자체가 강렬해 현대 미디어에서도 거의 변형 없이 차용된다. 대표적으로 게임 《갓 오브 워(2018)》·《갓 오브 워 라그나로크》에서는 주인공 크레토스의 허리춤에 매달린 살아 있는 미미르의 머리가 북유럽 세계관 해설의 중심축을 맡고 있다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Mímir', url: 'https://en.wikipedia.org/wiki/M%C3%ADmir' },
        { label: '위키백과 — 미미르', url: 'https://ko.wikipedia.org/wiki/%EB%AF%B8%EB%AF%B4%EB%A5%B4' },
        { label: 'Wikisource — The Prose Edda (Gylfaginning)', url: 'https://en.wikisource.org/wiki/The_Prose_Edda_(1916_translation_by_Arthur_Gilchrist_Brodeur)/Gylfaginning' },
        { label: 'Wikimedia Commons — 오딘과 미미르 판화', url: 'https://commons.wikimedia.org/wiki/File:Oden_vid_Mims_lik.jpg' }
      ]
    }
  },
  {
    id: 'tamatebako',
    no: 114,
    nameKo: '타마테바코',
    nameEn: 'TAMATEBAKO',
    nameOrig: 'Tamatebako / 玉手箱',
    region: 'east-asia',
    regionLabel: 'JAPAN',
    caseType: 'artifact',
    tags: ['일본', '유물', '수생'],
    summary: '절대 열지 말라는 용궁 여인의 금기를 어기고 뚜껑을 여는 순간 하얀 연기가 뿜어져 나와 산 자의 잃어버린 수백 년 세월을 한순간에 되돌려 노쇠·즉사시킨다는 일본의 금기 옥갑.',
    culture: ['고대 일본 《단고국풍토기》 일문·《일본서기》·《만엽집》 및 오토기조시 민담'],
    origin: {
      firstRecorded: '《단고국풍토기》 일문(8세기)·《일본서기》 유랴쿠 천황 22년조(720) ‘미즈노에노 우라시마코’ 기록',
      culture: '신선계(용궁·도코요)에서 흐르는 비정상적 시간과 현세 시간의 낙차를 옻칠 상자에 가둔 일본 고대 타계 방문 설화',
      spread: '일본 교토부 단고 반도·나가노현 등 일본 열도 전역 민담과 가부키·무용',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'pandoras-box', type: 'similar_to', confidence: 'probable', note: '절대 열지 말라는 금기를 어기고 상자를 열자마자 재앙이나 세월의 저주가 한꺼번에 분출되는 대표적 금기 함 모티프' }
    ],
    relatedIds: ['pandoras-box'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/tamatebako.webp',
      epigraph: '끈을 풀자 갇혀 있던 세월이 한꺼번에 샜다.',
      paragraphs: [
        '해저 유물 인양선의 선상 작업대 고정 카메라가 조개와 따개비에 덮여 있던 작은 나전 옻칠 상자의 뚜껑이 작업 도중 미세하게 어긋나는 순간을 기록했다. 틈새로 정체 모를 차가운 흰 김이 피어오르자마자 상자를 쥐고 있던 다이버의 장갑 위 손목 피부가 화면 안에서 수초 만에 마른 종잇장처럼 쭈그러들며 색이 바랬다.'
      ]
    },
    blue: {
      image: 'media/blue/tamatebako.webp',
      caption: '거북 등 위에서 왼손에 타마테바코를 안고 현세로 돌아오는 우라시마 타로를 그린 오가타 겟코 목판화(1887, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '타마테바코(玉手箱, 옥갑)는 일본 전래 설화 ‘우라시마 타로’에서 용왕의 딸이 어부에게 “절대 열지 말라”고 경고하며 건네준 옻칠 보석 상자다.',
            '겉보기엔 귀한 옥으로 꾸민 손상자지만 내부에는 보물이 아니라 용궁에서 유예되어 있던 세월과 넋이 담겨 있어, 뚜껑을 여는 순간 하얀 연기가 뿜어져 나와 산 자를 한순간에 노쇠·죽음에 이르게 한다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '한자 표기 ‘玉手箱(옥수상)’은 귀한 옥으로 꾸민 손상자라는 뜻이지만, 본래 ‘타마(たま)’는 보석뿐 아니라 인간의 ‘영혼·넋·수명(혼백 魂)’을 가리키는 고어와 음이 통한다. 즉 상자 안에 갇혀 있던 것은 보물이 아니라 용궁에 머무르는 동안 늙지 않고 유예되어 있던 우라시마 타로의 ‘세월과 넋’ 그 자체였음을 암시하는 중의적 유물이다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '사흘 동안 용궁에서 지낸 줄 알았던 우라시마가 상자를 안고 고향에 돌아와 보니 이미 수백 년이 흘러 아는 얼굴도 집터도 사라진 뒤였다. 《단고국풍토기》에 따르면 그는 넋이 나가 상자를 열지 말라는 약속을 잊고 뚜껑을 열어 버렸고, 그 안에서 보랏빛(또는 흰) 구름·연기가 하늘로 치솟으며 우라시마의 젊음이 단번에 증발해 백발 노인이 되어 죽고 만다(근세 오토기조시 판본에서는 한 마리 학으로 변해 날아가기도 한다). 고대 문헌에서는 ‘신선계에서 얻은 넋이 흩어져 불사의 기회를 영영 잃는 비극’으로, 민담에서는 ‘금기를 어긴 호기심의 혹독한 대가’로 전승된다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '현대에 들어 ‘겉보기엔 호화로운 선물이지만 열어 보는 순간 돌이킬 수 없는 파국과 노화가 닥치는 함정 상자’의 대명사로 쓰인다. 일본 만화 《원피스》의 어인섬 에피소드에서는 열면 대폭발을 일으키는 폭탄 상자 ‘타마테바코’로 직접 오마주됐으며, 《동방프로젝트》·《오오카미》 등 수많은 판타지 작품에 시간 조작·노화 저주 유물로 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Urashima Tarō', url: 'https://en.wikipedia.org/wiki/Urashima_Tar%C5%8D' },
        { label: '위키백과 — 우라시마 타로', url: 'https://ko.wikipedia.org/wiki/%EC%9A%B0%EB%9D%BC%EC%8B%9C%EB%A7%88_%ED%83%80%EB%A1%9C' },
        { label: 'Wikimedia Commons — 오가타 겟코 〈우라시마〉(1887)', url: 'https://commons.wikimedia.org/wiki/File:Gishi47zu-vol2-009-Gekko-zuihitsu-Mizunoe-no-Urashima.jpg' }
      ]
    }
  },
  {
    id: 'muramasa',
    no: 115,
    nameKo: '요도 무라마사',
    nameEn: 'MURAMASA',
    nameOrig: 'Muramasa / 妖刀 村正',
    region: 'east-asia',
    regionLabel: 'JAPAN',
    caseType: 'artifact',
    tags: ['일본', '유물', '괴담'],
    summary: '칼집에서 뽑으면 피를 보기 전에는 집어넣을 수 없으며 소유자의 정신을 잠식해 학살이나 자결을 부른다는 에도 시대 이래 일본 최고의 저주받은 요도.',
    culture: ['센고쿠~에도 시대 일본 도검 전승 및 가부키·강담 괴담'],
    origin: {
      firstRecorded: '무로마치 시대 말기 이세국 쿠와나의 도공 센고 무라마사(千子村正) 작 도검 및 도쿠가와 이에야스 가문 기피 기록(16~17세기)',
      culture: '기이한 예리함 탓에 도쿠가와 집안 인물들이 잇달아 부상·사망한 실화에서 피를 갈망하는 요도(妖刀) 괴담으로 비대해짐',
      spread: '에도·메이지 시대 강담·가부키(〈카고츠루베 사토노 에이자메〉 등) 및 일본 대중문화 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/muramasa.webp',
      epigraph: '검붉은 칼날이 주인의 손목부터 기억했다.',
      paragraphs: [
        '유물 보존실 진열장을 비추던 고정 광학 CCTV 속에서 진열 거치대 위 구부러진 외날 장검 한 자루의 칼날 끝 미세 진동과 함께 아크릴 내부 습도가 급락했다. 유리문 잠금 기록이 전혀 없었는데도 야간 순찰 직원의 손전등 불빛이 닿자 칼집 바깥 바닥에 주저앉은 관리인이 자신의 손등을 베어 붉은 방울을 떨어뜨리고서야 멍한 시선을 거뒀다.'
      ]
    },
    blue: {
      image: 'media/blue/muramasa.webp',
      caption: '에도 시대 이래 저주의 칼로 전승된 이세국 도공 무라마사 서명 일본도 실물 표본 (도쿄국립박물관 소장, CC BY-SA 3.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '요도 무라마사(妖刀 村正)는 무로마치 시대 도공 센고 무라마사와 그 일파가 벼려 낸 일본도 가운데 주인에게 불행을 가져온다는 저주받은 검들을 통칭한다.',
            '뛰어난 실전 절삭력을 지녔으나 도쿠가와 가문에 재앙을 부른 악연이 겹치며, 칼집에서 뽑으면 피를 보기 전에는 집어넣을 수 없고 소유자의 정신을 잠식해 학살·자결을 부르는 요도로 자리 잡았다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '실존 도공 무라마사가 만든 칼은 본래 실전성과 절삭력이 대단히 뛰어난 수작으로 미카와 무사들 사이에서 인기가 높았다. 그러나 하필 도쿠가와 가문과의 기이한 악연이 전설의 도화선이 됐다. 도쿠가와 이에야스의 조부 마쓰다이라 기요야스가 가신 손에 베여 죽을 때도, 부친 히로타다가 습격당할 때도, 이에야스 본인이 어린 시절 칼날에 손을 베일 때도, 심지어 장남 노부야스가 할복할 때 개착도로 쓰인 칼까지 모두 ‘무라마사’였다고 전해진다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '에도 시대에 들어서자 무라마사 소지가 곧 막부에 대한 반역·흉조로 여겨져 전국 무가에서 칼의 명문(銘文)을 갈아 내고 ‘마사무네’나 다른 이름으로 위조해 숨기기까지 했다. 이 정치적 금기에 강담과 가부키가 결합하면서 “무라마사는 칼집에서 뽑으면 피를 묻히지 않고는 다시 꽂을 수 없다”, “손에 쥔 자를 피의 광기에 휩싸이게 해 무고한 사람까지 베게 만든다”는 요도 괴담이 완성됐다. 훗날 사이고 다카모리나 막부 타도파 무사들은 역설적으로 그 ‘도쿠가와를 베는 칼’이라는 전설 때문에 무라마사를 일부러 차고 다니기도 했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '‘피에 굶주려 소유자의 이성을 갉아먹는 저주받은 동양 마검’이라는 스테레오타입을 사실상 혼자 정립했다. 《위저드리》·《파이널 판타지》 시리즈 이래 거의 모든 동서양 RPG에서 저주 무기의 최고 티어 이름으로 등장하며, 《귀멸의 칼날》·《페이트》·《블리치》·《은혼》 등 일본 서브컬처에서도 단골 소재로 쓰인다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Muramasa', url: 'https://en.wikipedia.org/wiki/Muramasa' },
        { label: '위키백과 — 무라마사', url: 'https://ko.wikipedia.org/wiki/%EB%AC%B4%EB%9D%BC%EB%A7%88%EC%82%AC' },
        { label: 'Wikimedia Commons — 무라마사 도검 실물 사진', url: 'https://commons.wikimedia.org/wiki/File:Katana_Muramasa.JPG' }
      ]
    }
  },
  {
    id: 'tyrfing',
    no: 116,
    nameKo: '티르빙',
    nameEn: 'TYRFING',
    nameOrig: 'Tyrfing / Tyrfingr',
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'artifact',
    tags: ['북유럽', '유물', '언데드'],
    summary: '돌이나 철을 두부처럼 베며 백전백승을 안기지만 한 번 칼집을 벗어나면 반드시 사람 목숨을 앗아야 들어가고 세 가지 끔찍한 저주를 부른다는 북유럽 사가의 마검.',
    culture: ['고대 북유럽 포르날다르쇠구르 《헤르보르와 헤이드레크 사가》 및 《고 에다》'],
    origin: {
      firstRecorded: '아이슬란드 《헤르보르와 헤이드레크 사가(Hervarar saga ok Heiðreks)》(13세기) 및 《고 에다》 〈헤르보르의 노래〉',
      culture: '지하 대장장이 드워프(드발린·두린)에게 강제로 벼려 내게 해 저주가 깃든 북유럽 사가 특유의 파멸 서사',
      spread: '아이슬란드·스칸디나비아 전설 사가 및 19세기 북유럽 낭만주의 문학',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'andvaranaut', type: 'influenced_by', confidence: 'probable', note: '드워프에게 강탈당하자마자 소유자와 가문을 대대로 파멸로 모는 북유럽 사가의 드워프 저주 보물 계보' }
    ],
    relatedIds: ['andvaranaut'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/tyrfing.webp',
      epigraph: '황금 자루 검은 피를 보기 전엔 멈추지 않았다.',
      paragraphs: [
        '고고학 발굴 현장의 고분 석실 안을 비추던 야간 적외선 트레일캠이 무덤 돌판 틈으로 뻗어 나온 굵은 녹빛 검신 자루를 포착했다. 발굴 대원 한 명이 보호 장갑 위로 자루를 잡자마자 카메라 마이크에 쇠가 돌을 찢는 굉음이 걸렸고, 곧 무전기가 끊긴 암전 화면 바깥에서 비명과 함께 젖은 칼날이 칼집으로 미끄러져 들어가는 소리만 녹음됐다.'
      ]
    },
    blue: {
      image: 'media/blue/tyrfing.webp',
      caption: '드워프 두린과 드발린을 협박해 마검 티르빙을 강탈하는 스바프를라메 왕을 묘사한 1906년 북유럽 삽화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '티르빙(Tyrfing)은 북유럽 사가 《헤르보르와 헤이드레크 사가》에 등장하는, 드워프의 원한이 서린 저주받은 마검이다.',
            '불꽃처럼 빛나며 돌과 강철마저 두부처럼 베고 절대 녹슬지 않지만, 한 번 칼집을 벗어나면 반드시 사람 목숨을 앗아야 들어가며 주인 일족에 세 가지 끔찍한 악행을 부른다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '가르다리키(옛 루스)의 왕 스바프를라메가 사냥 도중 큰 바위 옆에서 드워프 형제 드발린과 두린을 사로잡아, 자기 그림자처럼 빛나고 절대 부러지지 않는 검을 만들라고 강박해 목숨을 걸고 벼려 낸 검이다. 드워프들은 완벽한 검을 건네주면서 원한을 품고 저주를 걸었다. “이 검은 칼집에서 뽑힐 때마다 반드시 누군가의 죽음을 불러올 것이며, 이로써 세 가지 가장 끔찍한 악행(니딩스베르크)이 저질러질 것이고, 너 자신의 목숨까지 앗아가리라.”'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '첫 주인 스바프를라메는 광전사 아른그림과의 결투에서 자기 칼 티르빙에 찔려 죽으면서 첫 번째 저주가 실행됐다. 검은 아른그림의 아들 앙간튀르와 함께 삼쇠 섬의 저주받은 무덤에 묻혔으나, 무덤 밖에서 유령이 된 아버지를 꺾고 검을 꺼내 든 여전사 딸 **헤르보르(Hervör)**에게 넘어가면서 일족의 파멸이 이어졌다. 헤르보르의 아들 헤이드레크는 실수로 형제를 죽이고 장인을 베었으며 마침내 노예들의 손에 티르빙으로 살해됨으로써 ‘세 가지 큰 악행’을 모두 채우고 만다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '《반지의 제왕》의 톨킨이 ‘헤르보르의 노래’와 티르빙 저주 서사에 직접 영향을 받았으며, 게임 《파이어 엠블렘 성전의 계보》의 성검 티르빙, 《파이널 판타지》·《던전 앤 드래곤》 계통 판타지 등에서 가장 유서 깊은 북유럽 저주 검의 대명사로 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Tyrfing', url: 'https://en.wikipedia.org/wiki/Tyrfing' },
        { label: '위키백과 — 티르빙', url: 'https://ko.wikipedia.org/wiki/%ED%8B%B0%EB%A5%B4%EB%B9%99' },
        { label: 'Wikimedia Commons — 티르빙을 얻는 스바프를라메 왕 삽화(1906)', url: 'https://commons.wikimedia.org/wiki/File:King_Svafrlame_Secures_the_Sword_Tyrfing.jpg' }
      ]
    }
  },
  {
    id: 'necklace-of-harmonia',
    no: 117,
    nameKo: '하르모니아의 목걸이',
    nameEn: 'NECKLACE OF HARMONIA',
    nameOrig: 'Necklace of Harmonia / Ἁρμονία',
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'artifact',
    tags: ['그리스', '유물'],
    summary: '대장장이 신 헤파이스토스가 아프로디테의 불륜에 복수하려 저주를 담아 빚어내어, 손에 넣는 여인과 왕가마다 배신과 살육을 불렀다는 그리스 신화의 치명적 황금 목걸이.',
    culture: ['고대 그리스 《비블리오테케》·아이스킬로스·에우리피데스·스타티우스 《테바이스》'],
    origin: {
      firstRecorded: '고대 그리스 서사시권 《테바이스》 파편, 《비블리오테케》 제3권, 파우사니아스 《그리스 기행》',
      culture: '테베 건국신 카드모스 왕가의 몰락과 에리필레의 배신을 설명하는 고대 그리스 신화 저주 유물 서사',
      spread: '고전 그리스 비극(아이스킬로스·소포클레스·에우리피데스) 및 로마 서사시',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'zeus', type: 'influenced_by', confidence: 'confirmed', note: '테베 왕가 카드모스와 하르모니아의 신성 혼례 선물로 저주가 얽히며 제우스·올림포스 신계의 파국 서사로 이어짐' }
    ],
    relatedIds: ['zeus'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/necklace-of-harmonia.webp',
      epigraph: '두 줄 황금 매듭은 대를 이어 피를 불렀다.',
      paragraphs: [
        '고미술 경매사 금고 내부를 비추는 저조도 보안 카메라 프레임 한가운데, 발굴 직후 도굴품 상자에서 꺼낸 두 마리 뱀 꼬리가 맞물린 고대 황금 목걸이가 금속 받침대에 걸려 있었다. 진위 감정을 위해 목걸이 잠금쇠에 손을 대던 감정사 두 명이 1분도 채 되지 않아 서로의 목을 향해 감정용 확대경 칼날을 치켜드는 장면이 고스란히 기록됐다.'
      ]
    },
    blue: {
      image: 'media/blue/necklace-of-harmonia.webp',
      caption: '에리필레에게 저주받은 하르모니아의 목걸이를 뇌물로 건네는 폴리네이케스를 묘사한 기원전 5세기 아티카 적색화 도기 (루브르 박물관 G442, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '하르모니아의 목걸이(Necklace of Harmonia)는 그리스 신화에서 대장장이 신 헤파이스토스가 아프로디테의 불륜에 복수하려 저주를 담아 빚어낸 황금 장신구다.',
            '두 마리 뱀이 맞물린 고리나 보석으로 장식된 찬란한 목걸이로 착용자에게 젊음과 아름다움을 주지만, 손에 넣거나 탐낸 여인과 왕가마다 배신과 살육·파멸을 불러왔다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '그리스 신화의 영웅 카드모스가 아레스와 아프로디테의 불륜으로 태어난 딸 **하르모니아(Harmonia)**와 결혼할 때, 올림포스의 신들이 축복 속에 테베의 혼례식에 참석했다. 그러나 아내 아프로디테가 전쟁의 신 아레스와의 사이에서 딸을 낳은 사실에 분노한 대장장이 신 **헤파이스토스**는 치밀한 복수를 품고 겉보기엔 찬란하지만 죽음과 파멸의 마법이 스민 황금 목걸이(두 마리 뱀이 맞물린 고리 또는 보석 목걸이)를 혼례 선물로 바쳤다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '하르모니아의 목걸이가 거친 자리마다 피가 흘렀다. 카드모스와 하르모니아 자신도 말년에 뱀으로 변하는 기구한 운명을 맞았고, 그 후손 오이디푸스 왕가의 내전 당시 폴리네이케스는 이 목걸이를 예언자 암피아라오스의 아내 **에리필레**에게 뇌물로 바쳐 남편을 죽음의 테베 원정으로 내몰게 만들었다. 훗날 아버지의 복수를 맹세한 아들 알크마이온이 어머니 에리필레를 직접 죽여 목걸이를 회수했으나, 그 역시 복수의 여신 에리니에스에게 쫓기다 아내의 형제들에게 살해당했다. 결국 마지막 소유자가 델포이(또는 아테나 프로나이아) 신전에 목걸이를 봉납하여 저주의 고리를 봉인했으나, 훗날 포키스 약탈자들이 신전에서 이를 훔쳐 가면서 다시 끔찍한 비극이 반복됐다고 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '‘탐욕을 부채질해 가족끼리 죽이게 만드는 완벽한 저주의 장신구’라는 점에서 J.R.R. 톨킨의 《실마릴리온》 ‘나우글라미르(요정과 난쟁이의 파멸을 부른 목걸이)’와 《반지의 제왕》 절대반지 서사의 고대 그리스적 선행 모델 중 하나로 꼽히며, 신화학·고전 RPG에서 치명적 아티팩트 소재로 활용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Necklace of Harmonia', url: 'https://en.wikipedia.org/wiki/Necklace_of_Harmonia' },
        { label: 'Wikimedia Commons — 루브르 박물관 하르모니아 목걸이 도기 G442', url: 'https://commons.wikimedia.org/wiki/File:Polynices_Eriphyle_Louvre_G442.jpg' }
      ]
    }
  },
  {
    id: 'mandrake',
    no: 118,
    nameKo: '만드레이크',
    nameEn: 'MANDRAKE',
    nameOrig: 'Mandrake / Mandragora',
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'entity',
    tags: ['유럽', '식생'],
    summary: '두 갈래 뿌리가 헐벗은 사람 다리처럼 뻗어 있고, 땅속에서 뽑아 올리는 순간 사람 목청처럼 끔찍한 비명을 질러 듣는 자를 즉사시키거나 미치게 만든다는 유럽의 요초.',
    culture: ['고대 지중해 요세푸스·플리니우스 기록 및 중세~근세 유럽 약초서(《오르투스 사니타티스》) 민속'],
    origin: {
      firstRecorded: '유대 역사가 요세푸스 《유대 전쟁사》(1세기)·플리니우스 《박물지》 제25권 및 중세 약초서(15세기)',
      culture: '실제 트로판 알칼로이드 성분을 지닌 가지과 마취·환각 식물의 인체형 뿌리에 개를 동원한 주술 채취 금기가 결합함',
      spread: '지중해 전역·독일(알라우네 Alraune)·프랑스(망드글루아르)·영국 중세 민속',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/mandrake.webp',
      epigraph: '흙을 벗어난 뿌리가 고막을 찢으며 비명 질렀다.',
      paragraphs: [
        '폐기된 식물 검역 온실의 야간 모션 감시 카메라에 흙 화분 속에서 사람 무릎처럼 뒤틀린 갈색 뿌리 줄기 윗부분이 붉게 맥동하며 흙을 밀어 올리는 장면이 찍혔다. 뿌리 껍질이 절반쯤 노출된 찰나, 음향 채널 수치가 백색 소음으로 포화되며 유리창 전체가 안쪽 진동에 금이 가고 녹화 장치의 클럭마저 정지해 버렸다.'
      ]
    },
    blue: {
      image: 'media/blue/mandrake.webp',
      caption: '뿌리가 헐벗은 남성의 형상을 한 만드라고라(알라우네)를 그린 1491년 중세 라틴·독일 약초서 《오르투스 사니타티스》 목판화 (Wellcome Collection, CC BY 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '만드레이크(Mandrake)는 고대 지중해와 중세 유럽에서 수면·마취·강령 주술에 쓰이던 신화 속 요초(妖草)다.',
            '두 갈래로 뻗은 굵은 뿌리가 헐벗은 사람의 다리·몸통을 닮았으며, 땅속에서 뽑아 올리는 순간 끔찍한 인간 비명을 질러 듣는 자를 즉사시키거나 미치게 만든다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 그리스어 ‘만드라고라스(μανδραγόρας)’에서 유래했으며, 독일권에서는 예언·비밀을 뜻하는 ‘알라우네(Alraune)’라 불렀다. 실제로 만드레이크 뿌리에는 아트로핀·스코폴라민 같은 강력한 트로판 알칼로이드가 포함되어 있어, 고대에는 외과 수술용 마취제로 쓰였으나 용량을 조금만 넘겨도 극심한 섬망과 환각, 호흡 정지를 일으켜 예로부터 마녀와 마술사들의 치명적 독초로 취급됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '1세기 역사가 플라비우스 요세푸스의 《유대 전쟁사》부터 중세 약초서까지 일관되게 전하는 채취 금기가 있다. 만드레이크를 맨손으로 뽑으면 뿌리가 끔찍한 인간 비명을 내질러 그 소리를 들은 자는 그 자리에서 즉사하거나 평생 미쳐 버린다. 이 때문에 채취자는 밤중에 귓구멍을 밀랍으로 꽉 틀어막고, 칼끝으로 뿌리 주변 흙에 원을 세 번 그은 뒤 뿌리 목을 굶주린 검은 개의 꼬리(또는 목줄)에 묶고 멀찍이 고깃덩이를 던져 개가 대신 뿌리를 뽑고 비명을 들어 죽도록 방치했다는 섬뜩한 전승이 내려온다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '오늘날 ‘사람처럼 비명을 지르는 뽑기 금기 식물’이라는 모티프는 대중문화의 상징이 됐다. 영화·소설 《해리 포터와 비밀의 방》에서 귀마개 없이 울음소리를 들으면 기절·사망하는 약초학 수업 생물로 그려졌고, 영화 《판의 미로》, 《베르세르크》, 각종 판타지 RPG의 희귀 연금술·저주 재료로 빼놓지 않고 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Mandrake', url: 'https://en.wikipedia.org/wiki/Mandrake' },
        { label: '위키백과 — 맨드레이크', url: 'https://ko.wikipedia.org/wiki/%EB%A7%A8%EB%93%9C%EB%A0%88%EC%9D%B4%ED%81%AC' },
        { label: 'Wikisource — Natural History (Pliny)', url: 'https://en.wikisource.org/wiki/Natural_History_(Pliny)' },
        { label: 'Wikimedia Commons — 《오르투스 사니타티스》 만드레이크 목판(1491)', url: 'https://commons.wikimedia.org/wiki/File:Hortus_sanitatis_Wellcome_M0017913.jpg' }
      ]
    }
  },
  {
    id: 'yomotsu-hirasaka',
    no: 119,
    nameKo: '요모쓰히라사카',
    nameEn: 'YOMOTSU-HIRASAKA',
    nameOrig: 'Yomotsu-Hirasaka / 黄泉比良坂',
    region: 'east-asia',
    regionLabel: 'JAPAN',
    caseType: 'site',
    tags: ['일본', '언데드'],
    summary: '부패한 여신 이자나미를 피해 도망친 이자나기가 천 명이 겨우 밀 거대한 바위로 입구를 틀어막으며 이승과 죽음의 나라 황천을 영구히 단절시킨 기괴한 경계 비탈길.',
    culture: ['고대 일본 《고사기》 상권(712) 황천국 방문 신화 및 이즈모(시마네현) 전승'],
    origin: {
      firstRecorded: '일본 최고(最古) 역사서 《고사기(古事記)》(712년) 상권 이자나기·이자나미 황천국 단절 조항',
      culture: '산 자가 죽은 자의 썩은 모습을 엿보는 ‘금기 위반(보는 것의 금기)’과 사자(死者) 세계의 경계 바위 신앙',
      spread: '시마네현 마쓰에시 히가시이즈모 일대 전설지 및 일본 민속 저승관 전역',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'amaterasu', type: 'influenced_by', confidence: 'confirmed', note: '《고사기》에서 이자나기가 황천비량사에서 도망쳐 나와 정화 의식을 행할 때 왼쪽 눈에서 아마테라스가 탄생한 직접 신화 계보' }
    ],
    relatedIds: ['amaterasu'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/yomotsu-hirasaka.webp',
      epigraph: '바위 너머에서 하루 천 명의 저주가 울렸다.',
      paragraphs: [
        '출입이 통제된 산간 옛 터널 붕괴 구간의 거대한 낙석 앞을 비추던 무인 지진 감시 카메라가 사방이 멎은 밤, 바위 틈새에서 짙은 부패 가스가 새어 나오는 장면을 잡았다. 바위 반대편을 수색하려 밀어 넣은 원격 음향 센서가 닿는 찰나, 바위 자체를 울리며 긁히는 듯한 수많은 손톱 소리와 쉰 목소리의 저주 같은 파형만 연속으로 찍히고 신호가 끊겼다.'
      ]
    },
    blue: {
      image: null,
      missingReason: '《고사기》 문헌 기록과 현대 지명 표지석은 전해지나, 황천비량사 경계 비탈길과 천인소반석 장면을 직접 묘사한 검증된 근대 이전 회화·판화 도판이 위키미디어 공용에 부재함.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '요모쓰히라사카(黄泉比良坂, 황천비량사)는 일본 신화 《고사기》에서 산 자의 땅 현세와 죽은 자의 땅 황천국(요미노쿠니)을 가르는 경계 비탈길이다.',
            '부패한 이자나미를 피해 도망친 이자나기가 천 명이 겨우 밀 거대한 바위(치비키노이와)로 입구를 틀어막아, 이승과 죽음의 나라를 영구히 단절시킨 기괴한 접경 공간으로 기록됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘요모쓰(황천의)’와 ‘히라사카(완만한 비탈, 혹은 경계의 비탈)’가 합쳐진 이름으로, 고대 일본에서 산골짜기 어두운 동굴이나 횡혈식 돌방무덤의 어두운 석실로 들어가는 비탈진 통로를 신화적으로 거대화한 지형으로 해석된다. 《고사기》는 그 지점이 오늘날의 이즈모국 이후야자카(시마네현 마쓰에시)에 해당한다고 명시적으로 적고 있다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '이자나기가 죽은 이자나미를 데리러 어두운 황천 궁전까지 갔을 때, 여신은 “이미 황천의 음식을 먹었으니 돌아가려면 허락을 구해야 한다. 그사이 절대 내 모습을 들여다보지 말라”고 경고했다. 기다리다 못한 이자나기가 머리빗의 큰 살 하나를 부러뜨려 불을 붙이자, 구더기가 들끓고 몸 곳곳에 여덟 뇌신(야쿠사노이카즈치)이 꿈틀거리며 썩어 가는 여신의 시신이 드러났다. 수치와 분노에 미친 이자나미가 요모쓰시코메(황천의 추녀)와 죽음의 군단을 보내 쫓자, 이자나기는 포도와 복숭아 세 알을 던져 쫓아낸 뒤 이승 경계인 요모쓰히라사카 입구를 천 명이 겨우 당길 큰 바위 **치비키노이와(千引岩)**로 틀어막았다. 바위 양쪽에 선 두 신이 “네가 날마다 천 명의 백성을 목 졸라 죽이겠다면 나는 하루에 천오백 개의 산실을 세우겠다”고 선언하며 생사의 영원한 균형이 정해졌다는 섬뜩한 결말이 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '‘뒤돌아보지 말라는 금기(오르페우스 모티프와의 세계적 병행)’와 ‘바위 하나로 차단된 썩은 저승 통로’라는 이미지가 일본 호러 장르의 원형을 이뤘다. 일본 괴담·오컬트 만화와 게임 《여신전생》·《사이렌》·《영(ZERO)》·《인왕》 등에서 죽은 자와 마주치는 금기 터널과 봉인 바위로 거듭 차용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Yomi', url: 'https://en.wikipedia.org/wiki/Yomi' },
        { label: '위키백과 — 요미', url: 'https://ko.wikipedia.org/wiki/%EC%9A%94%EB%AF%B8' },
        { label: 'Wikisource — Kojiki', url: 'https://en.wikisource.org/wiki/Kojiki' }
      ]
    }
  },
  {
    id: 'cave-of-trophonius',
    no: 120,
    nameKo: '트로포니오스의 동굴',
    nameEn: 'CAVE OF TROPHONIUS',
    nameOrig: 'Cave of Trophonius / Τροφώνιος',
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'site',
    tags: ['그리스'],
    summary: '고대 그리스인들이 신탁을 구하러 거꾸로 기어 들어갔다 나오면, 며칠 동안 넋이 나가 공포에 질린 채 평생 다시는 웃지 못하게 된다는 보이오티아 레바데이아의 지하 신탁 굴.',
    culture: ['고대 그리스 파우사니아스 《그리스 기행》 제9권 및 플루타르코스·아리스토파네스 문헌'],
    origin: {
      firstRecorded: '아리스토파네스 《구름》(BC 423) 언급 및 파우사니아스 《그리스 기행》 제9권 제39장 실제 체험 기록(2세기)',
      culture: '실제 고대 레바데이아에서 거행된 지하 하강(카타바시스)·감각 차단 및 생매장 체험형 신탁 의례',
      spread: '고전 그리스 전역 및 근대 유럽 문학·심리학 사조',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/cave-of-trophonius.webp',
      epigraph: '돌구멍에 다녀온 자는 평생 웃지 못했다.',
      paragraphs: [
        '석회암 협곡 유적지의 좁은 수직 석조 갱도 아래로 내려보낸 내시경 탐사 로봇 카메라가 지름 수십 센티미터 남짓한 어두운 암반 틈새 앞에서 거친 흡입 기류에 빨려 들듯 흔들렸다. 렌즈 앞에 고인 물웅덩이 끝에서 사람의 양발이 들어갈 만한 검은 구멍이 열린 찰나, 동굴 바깥 대원 한 명이 극심한 공황 발작처럼 초점을 잃고 굳어 버린 모습만 구조 카메라에 남았다.'
      ]
    },
    blue: {
      image: 'media/blue/cave-of-trophonius.webp',
      caption: '보이오티아 레바데이아의 암벽 아래 입구를 벌린 고대 ‘트로포니오스의 신탁 동굴’을 그린 제임스 스킨의 1838~1845년 수채화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '트로포니오스의 동굴(Cave of Trophonius)은 고대 그리스 보이오티아 레바데이아에 실재했던 지하 신탁소다.',
            '질문자가 직접 땅속 좁은 구멍에 발부터 거꾸로 빨려 들어가 끔찍한 지하 환영을 체험하고 기어 나오는 구조를 지녔으며, 나오고 나면 며칠간 넋이 나가 평생 웃지 못한다는 신탁 굴로 악명 높았다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '신화의 건축가 트로포니오스가 왕의 보물창고를 털다 동료의 목을 베고 달아난 뒤 땅이 갈라지며 산 채로 삼켜진 자리에서 신탁이 시작됐다고 전해진다. 2세기 여행가 파우사니아스는 자신이 직접 이곳에 내려가 본 경험을 《그리스 기행》 제9권에 소상히 기록했을 만큼, 단순 전설이 아닌 실제 고대 그리스 종교 의례로 기능했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '신탁을 받으려는 이는 며칠 동안 찬 강물에 몸을 씻고 망각의 샘(‘레테’)과 기억의 샘(‘므네모시네’) 물을 연달아 마신 뒤 밤중에 사다리 두 개를 딛고 좁은 지하 구덩이로 내려가야 했다. 바닥 구멍에 두 발을 집어넣으면 순식간에 마치 세찬 급류 소용돌이에 휘말리듯 무릎과 온몸이 보이지 않는 지하 틈새로 빨려 들어갔다. 어둠 속에서 어떤 자는 소리를 듣고 어떤 자는 소름 끼치는 환영을 본 뒤 다시 발부터 거꾸로 밀려 나왔는데, 제정신을 완전히 잃어 사제들이 ‘기억의 의자’에 앉히고 무엇을 보았는지 받아 적을 정도였다. 이 때문에 고대 그리스에선 전혀 웃지 않는 우울하고 창백한 사람을 보면 “트로포니오스의 동굴에 갔다 왔나 보다”라는 속담이 돌았다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '‘좁은 지하 구멍 속으로 발부터 빨려 들어가는 폐소·감각 차단 공포’와 ‘다녀온 뒤 영혼이 망가진 생존자’라는 고대 체험담이 오늘날 동굴 탐험 크리피파스타와 H.P. 러브크래프트식 코스믹 호러, 심리 스릴러 영화·다큐멘터리에서 원형적 실제 사례로 인용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Trophonius', url: 'https://en.wikipedia.org/wiki/Trophonius' },
        { label: 'Wikimedia Commons — 제임스 스킨 〈트로포니오스의 신탁 동굴〉(1838)', url: 'https://commons.wikimedia.org/wiki/File:Oracular_cavern_of_Trophonius_-_Skene_James_-_1838-1845.jpg' }
      ]
    }
  },
  {
    id: 'lake-avernus',
    no: 121,
    nameKo: '아베르누스 호수',
    nameEn: 'LAKE AVERNUS',
    nameOrig: 'Lake Avernus / Lacus Avernus',
    region: 'greco-roman',
    regionLabel: 'ROME',
    caseType: 'site',
    tags: ['그리스'],
    summary: '수면에서 뿜어져 나오는 시커먼 유황·유독 기체 탓에 위를 날아가던 새들이 숨이 막혀 그대로 떨어져 죽으며 고대 로마인들이 저승으로 내려가는 입구로 여긴 화구호.',
    culture: ['고대 로마 베르길리우스 《아에네이스》 제6권 및 루크레티우스·스트라본 지리지'],
    origin: {
      firstRecorded: '베르길리우스 《아에네이스》 제6권(기원전 19년)·루크레티우스 《사물의 본성에 대하여》 및 이탈리아 캄파니아 실제 화구호',
      culture: '실제 활화산 칼데라(플레그레아 화산지대)에서 분출되던 화산 유독가스와 사후 세계 하데스 관문 신화의 결합',
      spread: '이탈리아 나폴리만·쿠마이 시빌 신탁 전승 및 유럽 고전 회화(터너·윌슨 등)',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'cerberus', type: 'influenced_by', confidence: 'confirmed', note: '베르길리우스 《아에네이스》 제6권에서 아이네이아스가 아베르누스 호수 입구를 거쳐 저승에 내려가 케르베로스를 마주함' }
    ],
    relatedIds: ['cerberus'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/lake-avernus.webp',
      epigraph: '화구호 위를 지나던 새들이 수직으로 떨어졌다.',
      paragraphs: [
        '사화산 분화구 호수 수면 감시탑의 고정 광학 카메라 아래로 아침 짙은 안개 위로 날아오르던 새 수십 마리가 허공 한 지점을 지나자마자 일제히 날개를 접고 호수 한가운데로 추락했다. 호수 주변 가스 계측기가 유독 수치 경보를 울리는 찰나, 잔잔해야 할 호수 한쪽 해안의 닫혀 있던 고대 석조 굴 안에서 무언가가 물살을 가르며 기어 나오는 파문이 잡혔다.'
      ]
    },
    blue: {
      image: 'media/blue/lake-avernus.webp',
      caption: '아베르누스 호수 저승 입구에서 황금 가지를 들고 시빌과 마주한 아이네이아스를 그린 J.M.W. 터너의 1798년 유화 (테이트·내셔널 갤러리, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '아베르누스 호수(Lake Avernus)는 이탈리아 남부 나폴리 서쪽 화산지대에 실재하며, 고대 그리스·로마인들이 저승으로 내려가는 진짜 입구로 여긴 화구호다.',
            '칼데라 틈새에서 뿜어져 나오는 시커먼 유황·유독 기체 탓에 수면 위를 날던 새들이 질식해 떨어져 죽었으며, 호숫가 어두운 동굴은 곧 지옥의 별칭으로 통했다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '그리스어 **아오르노스(ἄορνος, ‘새가 없는 곳’)**에서 유래했다는 것이 고대 로마 시인 루크레티우스와 베르길리우스 이래의 정설이다. 화산 칼데라 지형 특성상 깊은 숲으로 에워싸인 호수 바닥과 물가 암석 틈에서 황화수소·이산화탄소 같은 유독 화산 기체가 지속적으로 새어 나와, 실제로 호수 위 낮은 고도를 날던 새들이 질식해 떨어졌기 때문에 ‘새조차 날 수 없는 죽음의 호수’라 불렸다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '베르길리우스의 라틴 대서사시 《아에네이스》 제6권에서 트로이 영웅 아이네이아스는 쿠마이의 여예언자 시빌의 인도를 받아 바로 이 아베르누스 호숫가의 어둡고 악취 나는 동굴 입구로 발을 들임으로써 지하 세계로 하강한다. 이곳에서 그는 검은 소 네 마리를 밤의 여신과 저승 신들에게 제물로 바치고, 굶주림·공포·질병 같은 괴물들과 삼두견 케르베로스를 지나 아케론 강가에 섰다. 훗날 로마 장군 아그리파가 기원전 37년 군항 건설을 위해 주변 숲을 모두 베어내고 바다로 물길을 트면서 유독 가스 농도가 옅어졌고, 오늘날에도 인근엔 로마인이 파 놓은 지하 터널(그로타 디 코체이오)과 쿠마이 시빌 동굴 유적이 남아 있다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '실재하는 지질학적 데드존(화산가스 질식 호수)이 저승 신화와 맞물린 대표 사례로, 18~19세기 리처드 윌슨과 J.M.W. 터너의 회화 연작 주제로 사랑받았으며 현대 지질 미스터리 다큐멘터리와 게임 《아베르누스》·《에이지 오브 디카던스》 등의 종말 지하세계 명칭으로 쓰인다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Lake Avernus', url: 'https://en.wikipedia.org/wiki/Lake_Avernus' },
        { label: 'Wikisource — Aeneid (Dryden) Book VI', url: 'https://en.wikisource.org/wiki/Aeneid_(Dryden)/Book_VI' },
        { label: 'Wikimedia Commons — 터너 〈아이네이아스와 시빌, 아베르누스 호수〉(1798)', url: 'https://commons.wikimedia.org/wiki/File:Joseph_Mallord_William_Turner_(1775-1851)_-_Aeneas_and_the_Sibyl,_Lake_Avernus_-_N00463_-_National_Gallery.jpg' }
      ]
    }
  },
  {
    id: 'gu-poison',
    no: 122,
    nameKo: '고독',
    nameEn: 'GU POISON',
    nameOrig: 'Gu Poison / 蠱毒',
    region: 'east-asia',
    regionLabel: 'CHINA',
    caseType: 'artifact',
    tags: ['중국', '유물', '괴담'],
    summary: '독충과 파충류 백 마리를 좁은 밀폐 항아리에 가둬 서로 잡아먹게 만든 뒤, 모든 독을 머금고 끝까지 살아남은 최후의 한 마리로 표적에게 끔찍한 저주와 죽음을 내리는 고대 중국의 암흑 주술 잔해.',
    culture: ['고대 중국 《수서》 지리지·《수신기》·《본초강목》 및 남방 묘족·무고(巫蠱) 민속'],
    origin: {
      firstRecorded: '갑골문자(상대 商代 蠱 자형)·《좌전》 소공 원년(BC 541)·《수서(隋書)》 지리지 및 간보 《수신기(搜神記)》(4세기)',
      culture: '그릇(皿) 안에 벌레(蟲)가 들끓는 형상과 한나라 무고(巫蠱)의 화 이래 금기시된 남방 독충 주술',
      spread: '중국 남방(운남·귀주·호남·복건 일대) 민속 설화 및 한국(고독·염매)·일본(코도쿠) 민간 주술 전파',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/gu-poison.webp',
      epigraph: '수백 마리의 껍질 위로 한 마리만 살아남았다.',
      paragraphs: [
        '낡은 가옥 마루 밑 굴착 현장을 비추던 내시경 카메라 끝에 검은 실타래 같은 끈으로 두껍게 밀봉된 낡은 투박한 질그릇 항아리가 잡혔다. 고고학 팀이 밀랍 마개를 뜯어내고 내부로 LED 조명을 비추자마자 깨진 지네와 거미 껍질 더미 한복판에서 비정상적으로 비대해진 검은 갑충 한 마리가 렌즈 유리를 향해 튀어 오르며 화면이 끊겼다.'
      ]
    },
    blue: {
      image: null,
      missingReason: '상대 갑골문과 《수서》·《수신기》·《본초강목》 등 방대한 고전 문헌 기록은 남아 있으나, 고독 항아리 주술 장면을 독립 묘사한 검증된 근대 이전 판화·회화 도판이 위키미디어 공용에 부재함.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '고독(蠱毒)은 고대 중국에서 행해진 가장 악명 높고 금기시된 암흑 독살·저주 주술이자 그 과정을 거쳐 탄생한 독물이다.',
            '지네·전갈·두꺼비·뱀 등 독충과 파충류 백 마리를 좁은 밀폐 항아리에 가둬 서로 잡아먹게 만든 뒤, 모든 독기와 원한을 머금고 최후까지 살아남은 단 한 마리(‘고’)로 표적을 저주해 죽인다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '한자 **‘蠱(고)’**는 그릇을 뜻하는 ‘皿(명)’ 위에 벌레 세 마리를 뜻하는 ‘蟲(충)’이 올라앉아, 이미 상나라 갑골문 시대부터 그릇 안에 기생충이나 독충을 기르는 모습을 직접 상형했다. 기원전 91년 전한 무제 말기에 궁중을 피바다로 물들인 ‘무고(巫蠱)의 화’ 이후 역대 중국 왕조는 고독을 제조·소지하는 것 자체를 사형에 처하는 극형으로 금지했으나, 수·당·명대 의서와 지방지까지 꾸준히 기록이 이어졌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《수서(隋書)》 지리지와 갈홍의 《포박자》, 이시진의 《본초강목》 등에는 단오날 온갖 맹독 생물을 항아리에 가두고 땅에 묻었다가 1년 뒤 파내어 최후의 생존자(‘금잠 金蠶’ 등)를 꺼내는 방식이 상세히 전해진다. 민간 설화에서 고독을 기르는 자(‘고파 蠱婆’)는 그 독을 음식에 타 타인을 중독사시키고 망자의 재물을 자기 집으로 끌어들이지만, 반대로 고독의 주인은 매해 반드시 제물을 바쳐야 하며 함부로 버리려 해도 도리어 주인의 가족부터 갉아먹기 때문에 피로 대물림되는 끔찍한 저주로 그려진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '일본에서는 이를 그대로 차용한 ‘고도쿠(蠱毒)’ 개념이 서브컬처에 뿌리내려, 한정된 공간에 강자들을 가둬 최후의 1인이 남을 때까지 서로 죽이게 만드는 ‘배틀로얄’·‘성배전쟁’·《주술회전》(‘사멸회유’) 같은 서사의 원형으로 광범위하게 인용되며 아시아 오컬트 공포물의 대표 소재로 쓰인다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Gu (poison)', url: 'https://en.wikipedia.org/wiki/Gu_(poison)' },
        { label: '위키백과 — 고독', url: 'https://ko.wikipedia.org/wiki/%EA%B3%A0%EB%8F%85' },
        { label: '中文維基百科 — 蠱毒', url: 'https://zh.wikipedia.org/wiki/%E8%A0%B1%E6%AF%92' }
      ]
    }
  },
  {
    id: 'changgwi',
    no: 123,
    nameKo: '창귀',
    nameEn: 'CHANGGWI',
    nameOrig: 'Changgwi / 倀鬼',
    region: 'east-asia',
    regionLabel: 'KOREA',
    caseType: 'entity',
    tags: ['한국', '유령', '괴담'],
    summary: '범에게 물려 죽은 뒤 그 혼이 흩어지지 못하고 범의 앞잡이가 되어, 산길을 지나는 행인을 가족의 목소리로 불러 죽음의 구렁으로 이끄는 원귀.',
    culture: ['한국(조선 후기 야담·민속) 및 동아시아 호환(虎患) 전승'],
    origin: {
      firstRecorded: '《태평광기》 권430 및 조선 유몽인 《어우야담》·이익 《성호사설》 호환 기록',
      culture: '동아시아 산간 호환(虎患) 공포와 횡사자의 원혼에 대한 민속 신앙',
      spread: '조선 팔도 산간 마을과 중국·만주 호랑이 출몰 지대 구전',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/changgwi.webp',
      epigraph: '가장 친숙한 목소리가 부를 때 발밑부터 살펴라.',
      paragraphs: [
        "운전자는 안개 낀 임도 조수석 밖 수풀에서 동승자의 목소리가 자기를 부르며 손짓했다고 진술했다. 동승자는 출발 전부터 차에 타지 않았다.",
        "차량 영상엔 고개가 반쯤 꺾인 등산복 인영이 팔을 흔들고 있었고, 뒤쪽 덤불 너머로 거대한 네 발 짐승의 윤곽이 서 있었다."
      ]
    },
    blue: {
      image: null,
      missingReason: '조선 문헌 《어우야담》과 《성호사설》 등에 호환과 관련된 전승 기록이 뚜렷하게 남아 있으나, 범에게 잡혀 죽은 원귀 당사자를 독립 묘사한 검증된 근대 이전 판화·회화 도판이 위키미디어 공용에 부재함.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '창귀(倀鬼)는 한국과 동아시아 전승에서 호랑이에게 잡아먹힌 사람의 영혼이 범의 수하이자 길잡이 노릇을 하게 된 악귀를 뜻한다.',
            '저승에 가지 못한 원혼으로 범의 겨드랑이나 앞뒤를 따라다니며, 지인의 얼굴이나 가족의 목소리로 산행하는 나그네를 꾀어 새로운 먹잇감으로 바쳐야만 자신이 속박에서 풀려난다고 믿어졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '한자 ‘창(倀)’은 본래 ‘미치광이처럼 헤매다’ 또는 ‘갈피를 못 잡고 비틀거리다’라는 뜻에서 비롯되었다. 중국 당·송대 지괴 소설집 《태평광기》와 《술이기》에 ‘호창(虎倀)’ 설화가 실렸고, 한국에서는 유몽인의 《어우야담》과 이익의 《성호사설》 등 조선 후기 야담집에서 호환(虎患)을 입은 고개와 얽힌 구체적 사연으로 토착화되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '옛이야기에 따르면 창귀는 범이 함정에 빠지려 하면 덤불을 걷어 막아 주고, 길을 막아선 사냥꾼 앞에서는 지인의 얼굴이나 가족의 목소리로 변해 행인을 안전한 민가나 마당 밖으로 끌어낸다. 또한 쉰 목소리로 사방의 빗장을 열게 만든다 하여 옛사람들은 밤에 문밖에서 낯선 이가 이름을 불러도 섣불리 대답하지 않으며, 호랑이를 잡은 뒤에도 시신 옆에서 창귀를 쫓는 의식을 치렀다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '‘남을 홀려 위험을 덮어씌우려 아첨하고 부화뇌동하는 자’를 뜻하는 한자 성어 ‘위호작창(爲虎作倀)’으로 살아남았으며, 최근에는 한국 공포 웹툰·소설·영화 《범》과 각종 오컬트 게임에서 피해자의 기억과 목소리를 완벽히 흉내 내어 숲속으로 유인하는 모방형 괴이로 자주 재해석된다.'
          ]
        }
      ],
      refs: [
        { label: '위키백과 — 창귀', url: 'https://ko.wikipedia.org/wiki/%EC%B0%BD%EA%B7%80' }
      ]
    }
  },
  {
    "id": "samjogo",
    "no": 124,
    "nameKo": "삼족오",
    "nameEn": "SAMJOGO",
    "nameOrig": "Samjogo / 三足烏",
    "region": "east-asia",
    "regionLabel": "KOREA",
    "caseType": "entity",
    "tags": [
      "한국",
      "괴조"
    ],
    "summary": "태양 중심에 깃들어 날개와 세 발로 천상과 지상을 잇는다는 고구려 벽화의 검은 태양 까마귀 신수.",
    "culture": [
      "고구려 고분 벽화·한국 고대 신화 및 동아시아 태양 숭배 문화권"
    ],
    "origin": {
      "firstRecorded": "고구려 덕흥리·무용총·삼실총·오회분 4·5호묘 고분 벽화(4~6세기) 및 《산해경》·《회남자》",
      "culture": "동아시아 고대 태양 정령 숭배와 고구려 천손·왕권 상징 미술",
      "spread": "한반도 고대 벽화·금동 장식 및 동아시아 전역 태양 도상",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "amaterasu",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "동아시아 태양 숭배 신화권에서 태양 속에 깃든 신성한 세 발 까마귀와 태양 여신·천조 신격 도상을 역사적으로 공유함"
      },
      {
        "targetId": "xiwangmu",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "서왕모를 위해 음식을 나르는 세 마리 푸른 새(삼청조) 전승이 동아시아 태양·신조 도상과 깊이 맞닿음"
      }
    ],
    "relatedIds": [
      "amaterasu",
      "xiwangmu"
    ],
    "ready": true,
    "red": {
      "image": "media/red/samjogo.webp",
      "epigraph": "이글거리는 해 한복판에 세 발 달린 검은 새가 떴다.",
      "paragraphs": [
        "정오 직전 폭풍 전야의 짙은 먹구름이 몰려든 고산 관측소에서 비정상적인 흑점 확장이 관측됐다. 관측용 감광 필터 너머 어둡게 가라앉은 햇무리 가장자리에 대형 검은 까마귀 형체가 비스듬히 걸려 있었다.",
        "연속으로 확보된 세 장의 사진 모두 날개 아래로 선명히 세 개로 갈라진 다리 윤곽을 드러낸 채 구름 너머로 솟구치고 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/samjogo.webp",
      "caption": "고구려 고분 벽화(오회분 4호묘 천장부)에 그려진 붉은 태양 원반 속 세 발 달린 검은 까마귀 도상 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "삼족오(三足烏)는 동아시아 고대 신화에서 태양 안에 살고 있다고 여겨진 세 발 달린 신성한 검은 까마귀다. 고구려인의 우주관과 왕권 의식을 대표하는 상징으로 손꼽힌다.",
            "주로 붉고 둥근 태양 원반 한가운데에서 머리에 벼슬을 쓰고 날개를 펼친 채 세 다리로 버틴 검은 까마귀 도상으로 묘사되어, 천상과 지상을 잇고 망자의 영혼을 인도하는 영수로 여겨졌다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "‘삼족오’는 문자 그대로 ‘세 개의 발을 가진 까마귀’를 뜻한다. 동아시아 고대에는 숫자 ‘3’을 천(天)·지(地)·인(人) 또는 양(陽)의 완성 수로 중시했으며, 검은 깃털이 강렬한 태양열에 검게 그을린 흔적 혹은 태양이 지닌 흑점을 새의 형상으로 풀이했다는 해석이 따른다. 일본의 야타가라스(八咫烏), 중국 한대 화상석의 금오(金烏)와 같은 뿌리를 공유한다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "덕흥리 고분·각저총·오회분 등 수많은 고구려 고분 벽화에서는 붉고 둥근 해의 테두리 안에 머리에 벼슬을 쓰고 세 다리로 버틴 검은 까마귀가 날개를 펼친 채 새겨져 있다. 이는 망자의 영혼을 천상으로 인도하고 해가 져도 다시 떠오르게 하는 불멸의 매개이자, 하늘의 선택을 받은 군주의 위상을 대변하는 천손 사상의 결정체였다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "고구려의 기상과 주체성을 상징하는 문화 원형으로서 역사 드라마 《주몽》·《태왕사신기》의 핵심 문양으로 대중화되었고, 현대 게임과 판타지 문학에서도 태양불꽃·신탁·차원의 수호자로 빈번히 차용된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "위키백과 — 삼족오",
          "url": "https://ko.wikipedia.org/wiki/%EC%82%BC%EC%A1%B1%EC%98%A4"
        },
        {
          "label": "Wikipedia — Three-legged crow",
          "url": "https://en.wikipedia.org/wiki/Three-legged_crow"
        },
        {
          "label": "Wikimedia Commons — 고구려 벽화 삼족오 도상",
          "url": "https://commons.wikimedia.org/wiki/File:Korean_three-legged_bird_mural.jpg"
        }
      ]
    }
  },
  {
    id: 'hundun',
    no: 125,
    nameKo: '혼돈',
    nameEn: 'HUNDUN',
    nameOrig: 'Hundun / 渾沌',
    region: 'east-asia',
    regionLabel: 'CHINA',
    caseType: 'entity',
    tags: ['중국', '괴수', '키메라'],
    summary: '눈과 귀와 입 같은 일곱 구멍이 전혀 없는 붉은 둥근 몸체에 네 날개와 여섯 다리를 달고 춤추며 흉악한 기운을 몰고 온다는 원초적 신수.',
    culture: ['고대 중국 《산해경》·《장자》 및 춘추좌전 사흉(四凶) 신화'],
    origin: {
      firstRecorded: '《산해경》 〈서산경〉(‘제강 帝江’) 및 《장자》 〈응제왕〉·《좌전》(기원전 4~3세기)',
      culture: '고대 중국의 천지 개벽 이전 미분화 상태 신격화와 도덕적 사흉(四凶) 관념의 결합',
      spread: '중국 고대 지괴·도가 철학 문헌 및 청대 백과전서 도판',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'taotie', type: 'influenced_by', confidence: 'confirmed', note: '《춘추좌씨전》과 고대 중국 전승에서 도철·궁기·도올과 더불어 세상을 어지럽히는 ‘사흉(四凶)’ 계보로 묶여 전해짐' }
    ],
    relatedIds: ['taotie'],
    ready: true,
    red: {
      image: 'media/red/hundun.webp',
      epigraph: '일곱 구멍을 뚫어 주자 춤추던 짐승이 멎었다.',
      paragraphs: [
      '폐쇄된 산악 임도에서 방향을 잃은 조사원이 구조된 뒤, 차량과 나침반이 같은 지점에서 멈췄다는 사실이 확인됐다.',
      '안개 속 조명 끝에 걸린 것은 눈과 코, 입이 모두 없는 붉은 부대 모양 짐승이었다. 몸체 양옆의 작은 날개와 여섯 다리가 길목을 막아선 순간 화면이 흐려지며 기록이 끝났다.'
    ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Imperial_Encyclopaedia_-_Spirits_and_the_Supernatural_-_pic19_-_%E5%B8%9D%E6%B1%9F%E7%A5%9E%E5%9C%96.png (Public domain)
      image: 'media/blue/hundun.webp',
      caption: '청대 《고금도서집성》(1726) 신이전에 수록된 〈제강신도(帝江神圖)〉 — 일곱 구멍 없이 네 날개와 여섯 다리를 지닌 혼돈 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '혼돈(渾沌, Hundun)은 고대 중국 신화와 철학 문헌에 등장하는 원초적이고 기괴한 신수이자 사흉(四凶) 가운데 하나다.',
            '천지가 나뉘기 전의 무질서와 조화를 구현한 존재로서, 눈·귀·코·입 같은 얼굴 구멍이 아예 없는 매끈하고 둥근 자루 같은 붉은 몸체에 네 개의 날개와 여섯 개의 다리를 달고 노래하며 춤춘다는 모습(‘제강 帝江’)으로 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘혼돈’이란 말은 본래 물이 세차게 뒤섞여 맑고 탁함이 구분되지 않는 상태를 뜻했다. 《산해경》 서산경 천산(天山) 조항에는 노란 자루 같고 붉은 불꽃 빛깔에 여섯 발·네 날개를 지녀 얼굴이 없으나 노래와 춤을 아는 신 ‘제강(帝江)’이 기록되어 있는데, 후대 주석가들이 이를 일곱 구멍이 없는 중앙의 황제 ‘혼돈’과 동일 존재로 연결했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《장자》 〈응제왕〉 편에서는 남해의 숙(儵)과 북해의 홀(忽)이 자신들을 극진히 대접해 준 중앙의 제왕 혼돈에게 보답하고자, 남들처럼 보고 듣고 숨 쉬게 해 준다며 매일 하나씩 일곱 구멍을 뚫어 주었다가 이레째 되는 날 혼돈이 죽고 말았다는 우화가 전해진다. 반면 《신이전》과 《좌전》 등에서는 악인을 감싸고 착한 자를 공격하며 제 꼬리를 물어 뜯고 하늘을 보며 웃는 기이한 악수로 변모했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '얼굴 없는 둥근 몸에 날개와 여섯 다리가 달린 독특한 조형 덕분에 마블 영화 《샹치와 텐 링즈의 전설》의 신수 ‘모리스’를 비롯해 동양 판타지, 괴물 사전, RPG 등에서 태초의 무질서와 순수한 괴이성을 상징하는 캐릭터로 애용된다.'
          ]
        }
      ],
      refs: [
        { label: '中國哲學書電子化計劃 — 《山海經·西山經》', url: 'https://ctext.org/shan-hai-jing/xi-shan-jing/zh' },
        { label: '中國哲學書電子化計劃 — 《莊子·應帝王》', url: 'https://ctext.org/zhuangzi/fit-for-emperors-and-kings/zh' },
        { label: 'Wikipedia — Hundun', url: 'https://en.wikipedia.org/wiki/Hundun' }
      ]
    }
  },
  {
    "id": "tengu",
    "no": 126,
    "nameKo": "텐구",
    "nameEn": "TENGU",
    "nameOrig": "Tengu / 天狗",
    "region": "east-asia",
    "regionLabel": "JAPAN",
    "caseType": "entity",
    "tags": [
      "일본",
      "괴조",
      "정령",
      "괴담"
    ],
    "summary": "새매의 부리나 비정상적으로 긴 붉은 코와 큰 검은 날개를 갖추고 깊은 삼나무 숲에 깃들어 나그네를 홀리거나 허공에서 돌을 던진다는 산악 요괴.",
    "culture": [
      "일본 고대 산악 신앙·슈겐도(修驗道) 및 에도 시대 요괴 전승"
    ],
    "origin": {
      "firstRecorded": "《일본서기》 조메이 천황 9년조(637년 유성 ‘천구’) 및 헤이안 시대 《곤자쿠모노가타리슈》",
      "culture": "중국의 유성 괴이 ‘천구(天狗)’ 명칭과 일본 산신·산악 수행자(야마부시)·맹금 신앙의 결합",
      "spread": "교토 구라마산·다카오산 등 일본 열도 산악 영지 및 에도 우키요에 전반",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "hyakki-yagyo",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "일본 《화도백귀야행》 및 요괴 에마키 계보 속에서 대표적인 산악 야행 요괴 무리 가운데 하나로 자리잡음"
      },
      {
        "targetId": "rokurokubi",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "에도 시대 도리야마 세키엔 《화도 백귀야행》 등 일본 고전 요괴 도감 체계 속에서 나란히 정형화된 대표 일본 요괴 계보를 공유함"
      }
    ],
    "relatedIds": [
      "hyakki-yagyo",
      "rokurokubi"
    ],
    "ready": true,
    "red": {
      "image": "media/red/tengu.webp",
      "epigraph": "삼나무 숲에서 돌풍이 쏟아지면 고개부터 숙여라.",
      "paragraphs": [
        "임도 점검 후 내려오던 작업자가 안개 낀 사당 지붕 위를 급히 촬영했다. 젖은 용마루 끝에 걸터앉은 검은 인영이 큰 날개를 접은 채 아래를 내려다보고 있었고, 셔터가 눌린 직후 바람 없던 숲에서 부채질 같은 돌풍이 쏟아져 작업자가 주저앉았다. 고개를 들었을 때 지붕 위는 비어 있었고, 마당엔 검은 깃털 몇 개만 젖어 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/tengu.webp",
      "caption": "쓰키오카 요시토시 〈호조 다카토키와 텐구〉(1885년경 우키요에 목판화) — 검은 날개와 부리·붉은 얼굴을 지닌 무리 도상 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "텐구(天狗)는 갓파·오니와 더불어 일본을 대표하는 3대 요괴이자 깊은 산속에 사는 초자연적 존재다.",
            "초기에는 검은 매나 솔개의 부리와 날개를 지닌 가라스텐구 형태로 묘사되다가, 가마쿠라·무로마치 시대 이후 붉은 얼굴과 비정상적으로 긴 코, 야마부시(산악 수행자) 복장에 나막신과 깃털 부채를 든 다이텐구 도상으로 정형화되었다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "한자 ‘천구(天狗)’는 본래 《사기》나 《일본서기》에서 거대한 소리를 내며 하늘을 가르는 유성(화구)을 가리키던 말이었다. 이것이 일본의 산신 숭배와 밀교계 산악 수행 집단 슈겐도(修驗道)에 흡수되면서, 교만하고 깨달음에서 벗어난 승려나 원령이 사후에 날개 달린 마물이나 산의 영물로 변한다는 불교적 괴이 관념으로 재편되었다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "민간에서는 인적 없는 삼나무 숲에서 갑작스레 나무 쓰러지는 굉음(‘텐구다이시’)이 울리거나 허공에서 돌멩이가 날아오면(‘텐구쓰부테’) 텐구의 장난으로 여겼다. 아이나 행인을 감쪽같이 사라지게 만드는 ‘카미카쿠시(신숨김)’의 주범으로 두려움의 대상이면서도, 동시에 미나모토노 요시쓰네에게 검술을 전수한 소조보 설화처럼 무예와 영험을 품은 수호적 산신으로도 경외받았다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "우치와(깃털 부채), 붉은 긴 코 가면, 날개 달린 검은 야마부시 복장은 일본 대중문화 전반의 대표 코드로 자리 잡아 《귀멸의 칼날》, 《동방 프로젝트》, 《나루토》, 《명탐정 코난》 등 수많은 만화·게임에서 폭풍과 검술, 신비로운 산악 사부의 모티프로 재해석된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Tengu",
          "url": "https://en.wikipedia.org/wiki/Tengu"
        },
        {
          "label": "위키백과 — 덴구",
          "url": "https://ko.wikipedia.org/wiki/%EB%8D%B4%EA%B5%AC"
        },
        {
          "label": "Wikimedia Commons — 쓰키오카 요시토시 〈호조 다카토키와 텐구〉",
          "url": "https://commons.wikimedia.org/wiki/File:YoshitoshiTakatokiTengu.jpg"
        }
      ]
    }
  },
  {
    id: 'medjed',
    no: 127,
    nameKo: '메제드',
    nameEn: 'MEDJED',
    nameOrig: 'Medjed / Mḏd',
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '신격', '유령'],
    summary: '몸을 덮은 흰 천 너머로 두 눈과 발끝만 드러낸 채 모습을 감추고, 눈에서 불꽃 광선을 쏘아 적을 쓰러뜨린다는 고대 이집트 사자의 서의 신격.',
    culture: ['고대 이집트 제3중간기 《사자의 서》 제17장 비네트(네시타네베티슈 파피루스)'],
    origin: {
      firstRecorded: '기원전 10~11세기경 《그린필드 파피루스》(대영박물관 EA 10554) 제76면 및 보드메르 파피루스',
      culture: '고대 이집트 장례 문헌 속 오시리스의 집을 수호하는 미지의 적인 수호신·격파자 도상',
      spread: '테베 왕실·사제 계층 장례 파피루스 삽화 및 현대 서브컬처 부활',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'duat', type: 'influenced_by', confidence: 'confirmed', note: '《사자의 서》 두아트 통과 의례 속에서 오시리스의 집을 지키며 보이지 않는 광선으로 죄인과 적을 처단하는 저승 수호 존재' }
    ],
    relatedIds: ['duat'],
    ready: true,
    red: {
      image: 'media/red/medjed.webp',
      epigraph: '흰 천 너머 두 눈을 마주한 심장은 소리 없이 멎는다.',
      paragraphs: [
        '지하 석실 보존 작업을 맡았던 조사원이 야간 점검 도중 기기 파손과 함께 쓰러진 채 발견됐다. 과노출로 하얗게 타 버린 마지막 컷 직전 프레임에 석조 잔해 왼쪽 틈새에 비스듬히 선 낯선 형상이 남아 있었다.',
        '낡은 흰 천을 통째로 뒤집어쓴 채 가느다란 두 다리만 내민 모습 위로, 천 안쪽에서 옆쪽을 겨누듯 시선을 돌린 두 눈동자가 선명히 박혀 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Medjed_on_the_Greenfield_papyrus.png
      image: 'media/blue/medjed.webp',
      caption: '대영박물관 소장 《그린필드 파피루스》(기원전 950년경) 제76면의 메제드 비네트 — 원뿔형 덮개와 두 눈을 드러낸 신상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '메제드(Medjed)는 고대 이집트 제3중간기의 장례 문헌 《사자의 서》 제17장 삽화(비네트)에 등장하는 극히 기이하고 수수께끼 같은 소신(小神)이다.',
            '천이나 장의(葬衣)를 머리끝부터 뒤집어쓴 듯한 둥근 원뿔형 몸체에 커다란 두 눈과 가느다란 두 발끝만 드러낸 모습으로 그려졌으며, 스스로는 보이지 않으면서도 눈에서 불꽃 광선을 쏘아 적을 쓰러뜨린다고 기록됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 이집트어 ‘메제드(Mḏd)’는 ‘내리치는 자’ 또는 ‘부수는 자(The Smiter)’를 뜻한다. 제21왕조 제사장 가문 여인 네시타네베티슈의 매장품인 《그린필드 파피루스》(기원전 10세기)와 스위스 《보드메르 파피루스 100·101》 등 소수 필사본에서만 이 특이한 삽화가 확인될 만큼 고대 이집트 전체에서도 극도로 희귀한 도상이다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《사자의 서》 제17장 본문은 이 존재에 대해 “나는 오시리스의 집에 속한 자들 가운데 메제드의 이름을 알고 있으니, 그는 그들의 눈으로 쏘아 대지만 스스로는 보이지 않는 채 불꽃으로 하늘을 두르며 하피와 함께 간다”라고 수수께끼처럼 묘사한다. 망자의 영혼이 위험한 명계에서 이름을 외움으로써 그 파괴적 광선을 피하거나 수호자로 삼아야 하는 불가사의한 신격이었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '2012년 일본 전시회에 대영박물관의 《그린필드 파피루스》가 공개된 이후 특유의 유령 같은 실루엣과 ‘눈에서 빔을 쏘는 수수께끼의 신’이라는 문구가 폭발적인 인기를 끌며 《페이트/그랜드 오더》, 《퍼즐 앤 드래곤》, 각종 캐릭터 상품과 인터넷 밈의 아이콘으로 부활했다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Medjed', url: 'https://en.wikipedia.org/wiki/Medjed' },
        { label: '위키백과 — 메제드', url: 'https://ko.wikipedia.org/wiki/%EB%A9%94%EC%A0%9C%EB%93%9C' },
        { label: 'Wikimedia Commons — 그린필드 파피루스 메제드(Public Domain)', url: 'https://commons.wikimedia.org/wiki/File:Medjed_on_the_Greenfield_papyrus.png' }
      ]
    }
  },
  {
    id: 'bennu',
    no: 128,
    nameKo: '벤누',
    nameEn: 'BENNU',
    nameOrig: 'Bennu / Bnw',
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '괴조'],
    summary: '태초의 혼돈 물결 위로 솟은 언덕에 내려앉아 첫 빛과 나일강의 범람·태양 순환을 알리며, 훗날 그리스 불사조(피닉스) 전설의 원형이 된 이집트의 왜가리 신수.',
    culture: ['고대 이집트 헬리오폴리스 창세 신화 및 《사자의 서》'],
    origin: {
      firstRecorded: '고왕국 〈피라미드 텍스트〉 1652절(할미새·왜가리 형상) 및 신왕국 무덤 벽화',
      culture: '나일강 범람기 뭍에 내려앉는 회색왜가리·홍학 관찰과 태양의 일출·생명 재생 신학',
      spread: '헬리오폴리스 태양 신전(벤벤 석주)을 거쳐 그리스 로마 세계 ‘피닉스’로 확산',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'osiris', type: 'influenced_by', confidence: 'confirmed', note: '고대 이집트 장례 신학에서 벤누는 태양신 라의 영혼(바)인 동시에 죽음 뒤 부활하는 오시리스의 살아 있는 표상으로 숭배됨' }
    ],
    relatedIds: ['osiris'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/bennu.webp',
      epigraph: '첫 울음이 터지자 마른 강바닥에 물이 찼다.',
      paragraphs: [
        '극심한 가뭄으로 바닥이 갈라진 강 하구 습지에 일출 직전 짙은 물안개가 피어올랐다. 제방 감시 카메라 마지막 프레임에는 수위가 차오르기 시작한 얕은 물 위로 긴 다리와 두 갈래 댕기 깃을 드리운 거대한 왜가리가 동쪽 하늘을 향해 부리를 치켜들고 서 있었다.',
        '그날 정오 상류 방류 없이도 하구 수위가 평년치를 회복했고, 젖은 갈대밭 진흙 위에는 대형 물새의 발자국 한 쌍만 남아 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Fenix_bennu.jpg
      image: 'media/blue/bennu.webp',
      caption: '고대 이집트 데이르 엘메디나(이리네페르 무덤 등 계통) 벽화에 그려진 태양 원반을 인 벤누(왜가리) 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '벤누(Bennu)는 고대 이집트 신화에서 창조와 부활, 그리고 태양의 영원한 순환을 상징하는 신성한 거대 조류이자 서구 불사조(피닉스) 전설의 직접 원형이다.',
            '머리에 두 가닥의 긴 깃털 벼슬이나 아테프 왕관·태양 원반을 인 잿빛 왜가리 모습으로 그려지며, 태초의 혼돈 물결 위로 솟은 언덕에 내려앉아 첫 빛과 재생을 알렸다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이집트어 동사 ‘웨벤(wbn·찬란히 빛나다, 솟아오르다)’에서 파생된 이름으로, 헬리오폴리스 신전에 서 있던 원뿔형 성석 ‘벤벤(Benben)’과 어원을 공유한다. 매년 여름 나일강이 범람해 물바다 위로 가장 먼저 솟은 작은 흙언덕에 거대한 왜가리가 날아와 울던 자연 광경에서, 태초의 혼돈수(눈) 위로 첫 육지와 빛이 열렸다는 창세 신화가 태어났다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '〈피라미드 텍스트〉와 〈사자의 서〉 제83장에 따르면, 벤누는 스스로의 힘으로 태어난 태양신 아툼-라의 영혼(바 Ba)이자 사후 부활하는 오시리스의 화신이다. 망자의 영혼이 벤누로 변신하는 주문을 외우면 아침마다 불사조처럼 다시 태어나 영생을 누릴 수 있다고 믿었으며, 헬리오폴리스 사제들은 500년마다 아라비아에서 시신을 몰약 알에 담아 신전 제단으로 돌아와 불길 속에서 부활한다는 전설을 전했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '서구 ‘피닉스(Phoenix)’ 신화의 고대 이집트 기원으로서 신화학 다큐멘터리와 고전 판타지 설정집에 단골로 인용되며, 《유희왕》·《파이널 판타지》·《신화 몬스터 사전》 등에서는 단순한 불새를 넘어 시간 주기·죽음과 재생을 관장하는 고위 정령으로 묘사된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Bennu', url: 'https://en.wikipedia.org/wiki/Bennu' },
        { label: '위키백과 — 벤누', url: 'https://ko.wikipedia.org/wiki/%EB%B2%A4%EB%88%84' },
        { label: 'Wikimedia Commons — 이집트 벽화 벤누 도상(Public Domain)', url: 'https://commons.wikimedia.org/wiki/File:Fenix_bennu.jpg' }
      ]
    }
  },
  {
    id: 'draugr',
    no: 129,
    nameKo: '드라우그',
    nameEn: 'DRAUGR',
    nameOrig: 'Draugr',
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '언데드', '거인', '괴담'],
    summary: '무덤 속에 썩지 않은 검푸른 몸으로 도사리다가 밤마다 밖으로 기어 나와, 황소처럼 부풀고 무거워진 체중으로 산 자를 짓누르고 재물을 지킨다는 사가의 언데드.',
    culture: ['아이슬란드·노르웨이 고대 노르드 사가 및 스칸디나비아 해안 민속'],
    origin: {
      firstRecorded: '아이슬란드 고전 사가 《에위르 주민들의 사가》·《그레티르의 사가》·《흐로문드 그리프손의 사가》(13~14세기)',
      culture: '고대 북유럽 고분(하오그 Howes) 매장 풍습과 망자의 원한·탐욕에 대한 공포',
      spread: '아이슬란드·노르웨이·북대서양 연안 전역(근대 해안 유령 ‘드라우겐’ 포함)',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'hel', type: 'influenced_by', confidence: 'confirmed', note: '북유럽 사후 관념에서 저승 헬의 영역으로 떠나지 않고 고분 속에 육체 그대로 남는 망자·언데드 계보를 이룸' }
    ],
    relatedIds: ['hel'],
    ready: true,
    red: {
      image: 'media/red/draugr.webp',
      epigraph: '돌무덤 뚜껑 틈에서 황소보다 무거운 숨이 샜다.',
      paragraphs: [
        "해안 고분 석실은 도굴 흔적 없이 덮개돌만 안쪽에서 밀려 열려 있었다. 쓰러진 발굴 대원 셋은 외상 없이 갈비뼈만 안쪽으로 무너진 상태였다.",
        "조명에 찍힌 어둠 속엔 해초와 진흙이 엉긴 검푸른 거구가 좁은 문틀에 어깨를 구겨 넣은 채 밖을 내다보고 있었다. 사망 시각보다 몇 시간 늦게 녹음된 거친 숨소리엔 소견이 남지 않았다."
      ]
    },
    blue: {
      image: null,
      missingReason: '고대 북유럽 사가에 전해지는 고분 수호 언데드 드라우그(Draugr)를 단독 묘사한 중세·고전 삽화가 남아 있지 않으며, 널리 인용되는 키텔센의 〈드라우겐〉(1887)은 19세기 노르웨이 바다 유령을 그린 후대 민속 도상이라 원전 불일치로 도판을 비워 두었습니다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '드라우그(Draugr, 복수형 Draugar)는 고대 북유럽(노르드) 신화와 아이슬란드 사가에 등장하는 물리적 실체를 지닌 부활한 시신, 즉 북유럽 고유의 언데드 괴물이다.',
            '영혼만 떠도는 유령과 달리 썩어 검푸른(헬블라르) 시체가 무덤 안팎에서 그대로 움직이며, 황소처럼 부풀고 지붕 대들보를 부러뜨릴 만큼 무거운 체중, 끔찍한 괴력과 썩은 악취, 둔갑술까지 지닌 것으로 악명 높았다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 노르드어 ‘드라우그르(draugr)’는 게르만조어에서 ‘속이는 자·유령(비교: 독일어 Trug)’ 또는 ‘피해를 주는 존재’를 뜻한다. 생전 탐욕스럽고 사악했거나 비명횡사한 자, 혹은 바닷가에서 익사해 제대로 매장되지 못한 선원의 시신에 사악한 기운이 깃들어 탄생한다고 여겼으며, 후대 노르웨이 민속에서는 반토막 난 배를 타고 나타나 선원의 죽음을 예고하는 바다 괴이 ‘드라우겐(Draugen)’으로 이어졌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《그레티르의 사가》 속 글람(Glámr)이나 《에위르 주민들의 사가》의 토롤프 등 사가 문학의 드라우그는 썩어 검푸른 피부(헬블라르)와 황소 크기까지 부푸는 몸집을 지녔다. 무덤 속 보물을 탐내는 도굴꾼이나 한겨울 농가의 가축을 찢어 죽이고 지붕 위에 올라앉아 대들보를 부러뜨릴 만큼 무겁다. 일반 칼로는 베어지지 않아 영웅이 맨손으로 목을 꺾어 잘라 엉덩이 아래에 붙이고 불태워 재를 바다에 뿌려야만 영원히 소멸시킬 수 있었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '현대에 들어 판타지 게임 《엘더스크롤 V: 스카이림》의 고대 노르드 무덤 수호자 ‘드라우그’로 세계적인 대중성을 얻었고, 《갓 오브 워》 시리즈와 《발헤임》, 《에이지 오브 미쏠로지》 등 북유럽 기반 RPG에서 빠짐없이 등장하는 대표적 전사형 언데드로 굳어졌다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Draugr', url: 'https://en.wikipedia.org/wiki/Draugr' },
        { label: '위키백과 — 드라우그', url: 'https://ko.wikipedia.org/wiki/%EB%93%9C%EB%9D%BC%EC%9A%B0%EA%B7%B8' },
        { label: 'Wikimedia Commons — 테오도르 키텔센 〈드라우겐〉(1887)', url: 'https://commons.wikimedia.org/wiki/File:Draugen.jpg' }
      ]
    }
  },
  {
    id: 'hel',
    no: 130,
    nameKo: '헬',
    nameEn: 'HEL',
    nameOrig: 'Hel',
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '신격', '언데드'],
    summary: '로키의 딸이자 니플헤임 지하 세계의 지배자로, 얼굴과 신체의 반쪽은 산 사람의 살빛이고 나머지 반쪽은 시신처럼 검푸르게 썩어 있다는 죽음의 여신.',
    culture: ['북유럽(노르드) 신화 《고 에다》·《산문 에다》'],
    origin: {
      firstRecorded: '10~13세기 《고 에다》 〈발드르의 꿈〉 및 스노리 스투를루손 《산문 에다》 〈귈피의 속임수〉',
      culture: '게르만어족 ‘가려진 땅·지하 세계(Helja)’ 개념과 죽음·부패의 의인화',
      spread: '아이슬란드·스칸디나비아·게르만권(영어 ‘Hell’ 어원)',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'niflheim', type: 'influenced_by', confidence: 'confirmed', note: '오딘이 로키의 딸 헬을 아홉 세계 지하의 극한 암흑지 니플헤임으로 던져 늙음·병사한 망자들을 다스리게 한 에다 서사' },
      { targetId: 'draugr', type: 'influenced_by', confidence: 'confirmed', note: '북유럽 사후 세계관에서 죽음의 여신 헬의 지배 영역과 현세 고분에 남는 시신 언데드(드라우그) 계보가 맞닿아 있음' },
      {
        targetId: 'sleipnir',
        type: 'influenced_by',
        confidence: 'confirmed',
        note: '《산문 에다》에서 동일하게 로키의 소생으로 기록되며, 헤르모드가 헬헤임으로 발드르를 찾으러 올 때 타고 온 군마와 직접 연결됨'
      }
    ],
    relatedIds: ['niflheim', 'draugr', 'sleipnir'],
    ready: true,
    red: {
      image: 'media/red/hel.webp',
      epigraph: '오른발엔 서리가 얼고 왼 입가는 산 자처럼 떨렸다.',
      paragraphs: [
        '영구동토 얼음 동굴을 탐사하던 대원은 열화상 장비의 센서 고장을 의심했다. 얼음 기둥 사이에 서 있던 마른 여인의 체온이 좌우로 완벽히 갈라져 찍혔기 때문이다.',
        '좌반신은 36도의 붉은 체온을 띠고 있었으나 오른쪽 얼굴과 팔다리는 주변 영하의 암반과 똑같은 검푸른 냉기로 비쳤고, 여인은 발소리를 남기며 동굴 어둠 속으로 천천히 돌아섰다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Hel_(1889)_by_Johannes_Gehrts.jpg (Public domain)
      image: 'media/blue/hel.webp',
      caption: '요하네스 게르츠가 그린 죽음의 여신 〈헬(Hel)〉(1889년 목판 삽화) — 지하 나무뿌리 아래에서 지옥견 가름과 함께 앉은 모습 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '헬(Hel)은 북유럽 신화에서 로키와 거인 여인 앙그르보다 사이에서 태어난 세 괴물 남매 중 막내이자, 죽은 자들의 세계 ‘헬헤임(니플헤임)’을 다스리는 여신이다.',
            '노환이나 병으로 숨진 영혼을 거두는 저승의 지배자로서, 얼굴과 신체의 절반은 산 사람의 살빛이고 나머지 절반은 시신처럼 검푸르게 썩어 있는 기이하고 냉혹한 외형으로 《산문 에다》에 묘사됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 노르드어 ‘헬(Hel)’은 게르만조어 ‘할요(haljō·감춰진 곳, 덮여 있는 지하)’에서 유래했으며 훗날 기독교 선교 과정에서 영어의 지옥 ‘헬(Hell)’의 어원이 됐다. 《산문 에다》에서는 장소를 지칭하던 이름과 그곳을 지배하는 인격 여신의 이름이 동시에 쓰였으며, 신체 절반이 산 자의 빛이고 절반이 검푸른 시체 빛이라는 강렬한 시각 묘사를 남겼다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '에다의 서사에 따르면 오딘은 로키의 자식들이 훗날 신들에게 큰 재앙이 될 것을 예견하고 헬을 가장 깊은 지하 니플헤임으로 추방해 아홉 세계의 죽은 자들을 보살피게 했다. 그녀는 기근이라는 접시와 굶주림이라는 칼을 두고 ‘엘류드니르(비참함)’라는 전당에 거처하며, 빛의 신 발드르가 죽어 내려왔을 때도 “세상의 만물이 눈물을 흘려야만 돌려보내겠다”는 냉혹한 조건을 걸어 끝내 부활을 좌절시켰다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '마블 시네마틱 유니버스 《토르: 라그나로크》의 죽음의 여신 ‘헬라(Hela)’로 크게 알려졌으며, 《갓 오브 워》·《스마이트》·《세누아의 전설: 헬블레이드》 등 수많은 북유럽 기반 창작물에서 삶과 부패의 경계를 품은 절대적인 저승의 지배자로 그려진다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — The Prose Edda (Gylfaginning)', url: 'https://en.wikisource.org/wiki/The_Prose_Edda_(1916_translation_by_Arthur_Gilchrist_Brodeur)/Gylfaginning' },
        { label: 'Wikipedia — Hel (mythological being)', url: 'https://en.wikipedia.org/wiki/Hel_(mythological_being)' },
        { label: '위키백과 — 헬', url: 'https://ko.wikipedia.org/wiki/%ED%97%AC' }
      ]
    }
  },
  {
    id: 'nidhogg',
    no: 131,
    nameKo: '니드호그',
    nameEn: 'NIDHOGG',
    nameOrig: 'Nidhogg / Níðhöggr',
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '드래곤', '언데드'],
    summary: '세계수 이그드라실의 깊은 뿌리를 끊임없이 갉아먹으며 흐베르겔미르 샘 바닥에서 죄인들의 시체를 뜯는 날개 달린 심연의 독룡.',
    culture: ['북유럽(노르드) 신화 《고 에다》〈무녀의 예언〉·〈그림니르가 말하기를〉·《산문 에다》'],
    origin: {
      firstRecorded: '10세기 후반 《무녀의 예언(Völuspá)》 및 스노리 스투를루손 《산문 에다》 〈귈피의 속임수〉',
      culture: '세계수 우주론 속 지하 혼돈(악의·부패)을 상징하는 용형 파괴자 도상',
      spread: '아이슬란드 필사본(AM 738 4to 등) 및 스칸디나비아 전역',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'fafnir', type: 'influenced_by', confidence: 'confirmed', note: '고전 노르드 문헌과 아이슬란드 에다 전승에서 저주와 부패·악의를 품고 꿈틀거리는 대표적인 독룡 계보를 공유함' }
    ],
    relatedIds: ['fafnir'],
    ready: true,
    red: {
      image: 'media/red/nidhogg.webp',
      epigraph: '뿌리 밑 검은 용은 나무껍질과 망자를 번갈아 갉았다.',
      paragraphs: [
        '만년설 하부 공동 시추구가 영구동토층을 뚫고 내려갔을 때, 암반 대신 거대한 뿌리가 뒤엉킨 지하 동굴과 검은 물웅덩이가 드러났다.',
        '탐사선 케이블 뒤 어둠 속에서는 바짝 마른 유기물 무더기를 훑고 지나가는 거대한 파충류 몸통과 접힌 날개가 잡혔고, 턱에 매달린 희끄무레한 팔다리를 찢어 내며 물 아래로 잠겼다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:AM_738_4to_Yggdrasill.png (Public domain)
      image: 'media/blue/nidhogg.webp',
      caption: '17세기 아이슬란드 필사본 《AM 738 4to》에 실린 세계수 이그드라실과 뿌리 아래를 갉아먹는 니드호그(Nydhøgg) 삽화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '니드호그(Níðhöggr)는 북유럽 신화에서 세계수(이그드라실)의 가장 깊은 뿌리, 니플헤임의 ‘흐베르겔미르’ 샘 아래에 살며 나무뿌리를 갉아먹는 거대한 독룡이다.',
            '세상의 근간을 밑바닥부터 부식시키며 꼭대기의 독수리와 다람쥐 라타토스크를 통해 쉴 새 없이 모욕을 주고받고, 세계 멸망 뒤에도 날개에 수많은 시신을 매단 채 어두운 산에서 날아오르는 종말의 흉수로 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 노르드어 이름 ‘니드호그르(Níðhöggr)’는 노르드 사회에서 가장 치욕적인 비열함·악의·배신을 뜻하는 ‘니드(níð)’와 ‘쳐서 부수는 자(höggr)’가 합쳐져 ‘악의로 물어뜯는 자’라는 뜻을 지닌다. 즉 단순한 거대 파충류가 아니라 세계의 근간인 우주 질서를 밑바닥부터 부식시키고 중상모략을 일삼는 파괴 충동의 은유였다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《고 에다》의 〈무녀의 예언〉 마지막 연에 따르면, 니드호그는 ‘나스트뢴드(시체 해변)’에 모인 살인자·위증자·배신자들의 시신을 뜯어먹으며 살아간다. 세상이 멸망하고 새롭게 재생한 뒤에도 이 어두운 용은 날개에 수많은 시체를 매달고 어두운 산(니다피욜)에서 날아오르는 모습으로 묘사되어, 새 세계에도 여전히 악의 씨앗과 위협이 완전히 사라지지 않았음을 암시한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '‘세상의 뿌리를 갉아먹는 검은 용’과 ‘날개에 시신을 매단 종말의 비룡’이라는 강렬한 이미지 덕분에 《파이널 판타지 XIV》의 거대 사룡 니드호그, 《여신전생》·《메이플스토리》·《라그나로크》 등 판타지 RPG 전반에서 최상위 드래곤 보스의 대명사로 쓰인다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — Poetic Edda', url: 'https://en.wikisource.org/wiki/Poetic_Edda' },
        { label: 'Wikipedia — Nidhogg', url: 'https://en.wikipedia.org/wiki/Nidhogg' },
        { label: '위키백과 — 니드호그', url: 'https://ko.wikipedia.org/wiki/%EB%8B%88%EB%93%9C%ED%98%B8%EA%B7%B8' }
      ]
    }
  },
  {
    id: 'hydra',
    no: 132,
    nameKo: '히드라',
    nameEn: 'HYDRA',
    nameOrig: 'Hydra / Ὕδρα',
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '드래곤', '수생', '괴수'],
    summary: '레르네의 밑 없는 늪지에 도사리며 독기 뿜는 다수의 뱀 머리를 거느리고, 한 목을 베면 두 머리가 곧장 다시 돋아났다는 불사 괴수.',
    culture: ['고대 그리스(헤시오도스 《신통기》·헤라클레스 12과업) 및 로마 신화'],
    origin: {
      firstRecorded: '기원전 8~7세기 헤시오도스 《신통기》 313~318행 및 기원전 6세기 그리스 흑화 도기',
      culture: '펠로폰네소스 아르골리스 늪지의 악취·독성 수렁과 치수·재생 공포의 괴수화',
      spread: '그리스·에트루리아 도기 미술, 로마 문학 및 중세·근대 상징화 전반',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'typhon', type: 'derived_from', confidence: 'confirmed', note: '헤시오도스 《신통기》에 따르면 티폰과 에키드나 사이에서 태어난 괴수 가운데 하나이자 헤라가 길러 낸 괴물' },
      { targetId: 'chimera', type: 'influenced_by', confidence: 'confirmed', note: '헤시오도스 《신통기》에서 티폰과 에키드나의 자녀로 함께 나열되어 영웅들에게 퇴치당한 그리스 괴수 혈통' }
    ],
    relatedIds: ['typhon', 'chimera'],
    ready: true,
    red: {
      image: 'media/red/hydra.webp',
      epigraph: '목 하나가 떨어질 때마다 붉은 단면에 둘이 돋는다.',
      paragraphs: [
        '출입 통제 늪지에서 물고기 떼가 배를 뒤집고 연달아 떠오르자 수질 조사원이 물가로 내려갔다. 갈대숲 너머에서 코를 찌르는 유황 냄새가 먼저 올라왔다.',
        '검은 수면 위로 솟은 거대한 몸통에는 불에 지진 듯한 그루터기 자국 사이로 뱀 목 여섯 가닥이 부채꼴로 뻗어 흔들리고 있었고, 독한 연기가 수면을 덮으며 기록이 끊겼다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Lernaean_Hydra_Getty_Villa_83.AE.346.jpg (CC BY-SA 3.0)
      image: 'media/blue/hydra.webp',
      caption: '기원전 525년경 카이레 흑화식 히드리아 도기(게티 빌라 83.AE.346) — 여러 뱀 머리를 펼친 레르네의 히드라와 헤라클레스 (CC BY-SA 3.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '레르네의 히드라(Lernaean Hydra)는 그리스 신화에서 티폰과 에키드나 사이에서 태어나 펠로폰네소스 반도의 험악한 레르네 늪에 도사리던 거대한 다두(多頭) 물뱀 괴수다.',
            '불멸의 머리 하나를 포함해 아홉 개(후대에는 수십 개)의 뱀 머리를 지녀 한 목을 베면 그 자리에 두 머리가 다시 솟아났으며, 숨결과 피·발자국까지 맹독을 띠어 주변 대지를 오염시키는 치명적 존재로 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '그리스어 ‘휘드라(Ὕδρα)’는 ‘물(hydor)’에서 파생되어 본래 ‘물뱀(water serpent)’을 뜻한다. 고대 아르골리스 평원의 레르네 습지는 실제로 지하에서 솟아나는 수원지가 수십 갈래 물줄기로 갈라져 한 물길을 막으면 옆에서 다른 물줄기가 터져 나오고 말라리아와 독기가 들끓던 지형이었기에, 자를수록 배로 불어나는 다두 수생 괴물 신화의 실제 배경으로 해석된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '아폴로도로스의 《비블리오테케》에 따르면 히드라는 가운데에 결코 죽지 않는 불사의 머리 하나를 포함해 아홉 개(후대에는 수십 개)의 뱀 머리를 지니고 있었다. 헤라클레스가 몽둥이로 머리를 으깨자 잘린 자리마다 두 개씩 새 머리가 솟아올랐고, 결국 조카 이올라오스가 불타는 횃불로 자른 단면을 지져 재생을 막고 마지막 불사 머리는 거대한 바위 아래 영원히 묻어 버렸다. 이후 헤라클레스는 히드라의 치명적인 독혈을 화살에 묻혀 사용했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '‘하나를 막아도 둘이 자라나는 난제’를 뜻하는 ‘히드라 효과’라는 관용어를 남겼고, 다두룡 ‘킹 기도라’·마블 코믹스의 비밀 조직 ‘히드라(HAIL HYDRA)’를 비롯해 판타지·게임·생물학(재생 동물 히드라속)에 이르기까지 가장 폭넓게 차용되는 괴수 원형 중 하나다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — Theogony (Hesiod)', url: 'https://en.wikisource.org/wiki/Theogony' },
        { label: 'Wikipedia — Lernaean Hydra', url: 'https://en.wikipedia.org/wiki/Lernaean_Hydra' },
        { label: '위키백과 — 히드라', url: 'https://ko.wikipedia.org/wiki/%ED%9E%88%EB%93%9C%EB%9D%BC_(%EC%8B%A0%ED%99%94)' }
      ]
    }
  },
  {
    id: 'minotaur',
    no: 133,
    nameKo: '미노타우로스',
    nameEn: 'MINOTAUR',
    nameOrig: 'Minotaur / Μινώταυρος',
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '키메라', '괴수'],
    summary: '크레타 왕비 파시파에가 저주로 하얀 황소와 정을 통해 낳은 황소 머리 반인반수로, 지하 미궁 깊숙이 유폐되어 인신공양을 받아먹었다는 괴수.',
    culture: ['고대 그리스 아테네 영웅 테세우스 신화 및 크레타 미노스 문명 전승'],
    origin: {
      firstRecorded: '기원전 6세기 그리스 흑화·적화 도기 및 에우리피데스·오비디우스·아폴로도로스 문헌',
      culture: '고대 크레타 크노소스 궁전의 미로 구조 및 황소 숭배·도약 제의의 신화화',
      spread: '지중해 도기 미술·로마 모자이크를 거쳐 서구 문학·미술 전반',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'labyrinth', type: 'influenced_by', confidence: 'confirmed', note: '다이달로스가 황소 머리 괴수 미노타우로스를 영원히 가두기 위해 크노소스 궁전 아래 축조한 미궁과 직접 맞물린 핵심 서사' }
    ],
    relatedIds: ['labyrinth'],
    ready: true,
    red: {
      image: 'media/red/minotaur.webp',
      epigraph: '출구 없는 미로 벽을 더듬던 손끝에 피가 스쳤다.',
      paragraphs: [
        '구시가지 석조 배수로에서 밤마다 굵은 콧김과 벽을 긁는 진동이 올라온다는 민원이 잇따랐다. 보수 작업자가 내려간 통로 끝에는 시 설계도에도 없는 직각 막다른 길이 이어져 있었다.',
        '이끼 낀 아치 너머 젖은 돌벽에 어깨를 기댄 채 숨을 몰아쉬고 있던 것은 굵은 두 뿔이 솟은 황소 머리의 거구였고, 작업자는 공구 가방을 버려둔 채 지상으로 뛰쳐나왔다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Tondo_Minotaur_London_E4_MAN.jpg
      image: 'media/blue/minotaur.webp',
      caption: '기원전 515년경 아티카 2색식 킬릭스 술잔 내부 톤도 도판(스페인 국립고고학박물관 소장) — 돌을 쥔 황소 머리 괴수 (CC BY 2.5)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '미노타우로스(Minotaur)는 그리스 신화에서 크레타 왕비 파시파에와 포세이돈의 하얀 황소 사이에서 태어난 반인반수 괴물이다. 인육을 탐하는 포악한 본성 탓에 지하 미궁(라비린토스) 한복판에 유폐됐다.',
            '인간의 건장한 육체에 거대한 황소의 머리와 꼬리를 지닌 모습으로 묘사되며, 미로 깊은 곳에서 길을 잃고 헤매는 아테네의 젊은 공물들을 잡아먹으며 울부짖었다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '그리스어 ‘미노타우로스(Μινώταυρος)’는 크레타의 왕 미노스(Minos)와 황소를 뜻하는 타우로스(Tauros)의 합성어다. 고고학적으로는 청동기 시대 미노스 문명 크노소스 궁전의 미로처럼 얽힌 다층 구조와 궁전 벽화에 남아 있는 숭배 의식인 ‘황소 뛰어넘기(불 리핑)’, 그리고 황소 가면을 쓴 사제의 제의가 후대 본토 그리스인들의 공포 섞인 신화로 재구성된 것으로 분석된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '미노스 왕이 바다의 신 포세이돈이 보내 준 신성한 하얀 황소를 제물로 바치지 않고 아끼자, 분노한 포세이돈이 왕비 파시파에로 하여금 그 황소를 끔찍이 사랑하게 만들어 미노타우로스가 태어났다. 아테네는 크레타에 패배한 대가로 9년마다(혹은 해마다) 젊은 남녀 일곱 쌍을 제물로 바쳐야 했으나, 아테네의 왕자 테세우스가 공주 아리아드네에게 받은 붉은 실타래를 풀며 미궁으로 들어가 괴수를 처치하고 생환했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '단테의 《신곡》 지옥편에서 폭력 지옥의 문지기로 재등장한 이후, 호르헤 루이스 보르헤스의 단편 〈아스테리온의 집〉에서는 고독한 내면의 괴물로 재해석되었고, 오늘날에는 던전 탐험 RPG·영화·판타지 전반에서 미궁과 괴력을 상징하는 최강 보스 종족으로 자리 잡았다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Minotaur', url: 'https://en.wikipedia.org/wiki/Minotaur' },
        { label: '위키백과 — 미노타우로스', url: 'https://ko.wikipedia.org/wiki/%EB%AF%B8%EB%85%B8%ED%83%80%EC%9A%B0%EB%A1%9C%EC%8A%A4' },
        { label: 'Wikimedia Commons — 아티카 도기 미노타우로스 톤도', url: 'https://commons.wikimedia.org/wiki/File:Tondo_Minotaur_London_E4_MAN.jpg' }
      ]
    }
  },
  {
    id: 'harpy',
    no: 134,
    nameKo: '하르피이아',
    nameEn: 'HARPY',
    nameOrig: 'Harpy / Ἅρπυια',
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '괴조', '키메라'],
    summary: '여인의 얼굴을 하고 사나운 맹금의 날개와 발톱을 지닌 채 폭풍우를 몰고 내려와 제물을 낚아채고 악취로 더럽힌다는 괴조.',
    culture: ['고대 그리스·로마 신화(《오디세이아》·《아르고나우티카》·《아이네이스》)'],
    origin: {
      firstRecorded: '기원전 8~7세기 호메로스 《오디세이아》·헤시오도스 《신통기》 265~269행',
      culture: '고대 지중해의 돌풍·실종 현상과 사후 영혼을 낚아채 가는 조류형 정령 관념',
      spread: '그리스 도기·크산토스 부조 및 단테 《신곡》·중세 박물지 판화 전반',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'siren', type: 'similar_to', confidence: 'confirmed', note: '여인의 머리에 맹금·새의 날개와 발톱이 결합된 고대 그리스·로마의 조류형 반인반수 괴조 도상을 직접 공유함' }
    ],
    relatedIds: ['siren'],
    ready: true,
    red: {
      image: 'media/red/harpy.webp',
      epigraph: '날개 떼가 휩쓴 식탁엔 삼킬 수 없는 악취만 남았다.',
      paragraphs: [
        "강풍 경보가 내린 밤 등대 외벽 점검에 나선 당직자는 난간에서 썩은 오물 냄새를 맡았다. 외등 불빛 아래 검은 날개를 편 짐승이 정지 비행하듯 버티고 있었다.",
        "창백한 여인의 윤곽을 한 얼굴이 찢어질 듯한 비명과 함께 식량 자루를 발톱으로 낚아채 사라졌다. 다음 날 교대 인원은 난간을 여러 번 씻고도 일주일 넘게 냄새를 빼지 못했다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Harpij_-_I.I_Schipper_1660,_graveur_Matthius_Merian,_naar_J.Jonstons%27_%22Naekeurige_Beschryvingh_van_de_Natuur%22.jpg (Public domain)
      image: 'media/blue/harpy.webp',
      caption: '마테우스 메리안 조각(1660년 동판화, 얀 욘스톤 《자연사》 수록) — 긴 머리의 여인 얼굴과 맹금 몸·발톱을 지닌 하르피이아 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '하르피이아(Harpy)는 그리스와 로마 신화에서 ‘낚아채는 자’라는 뜻을 지닌 날개 달린 여인 괴조다.',
            '초기 신화에서는 돌풍의 정령에 가까웠으나 후대 로마 서사시와 중세 문헌을 거치면서 굶주리고 창백한 여인(또는 노파)의 얼굴에 검은 독수리의 몸·날개·갈고리 발톱을 지니고 폭풍과 악취로 음식을 약탈하는 탐욕의 괴조로 정착했다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '그리스어 ‘하르퓌이아(Ἅρπυια)’는 ‘약탈하다·급습해 빼앗다’를 뜻하는 동사 ‘하르파조(ἁρπάζω)’에서 유래했다. 갑작스러운 회오리바람이 불어와 사람이 흔적도 없이 실종되거나 배가 난파될 때, 고대인들은 바람 정령 타우마스와 님프 엘렉트라의 딸들인 아엘로(폭풍)·오퀴페테(빠른 날개) 등이 희생자를 공중으로 채 갔다고 해석했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《아르고나우티카》와 《아이네이스》에서 하르피이아들은 예언 능력을 지닌 대가로 제우스의 형벌을 받은 눈먼 왕 피네우스를 괴롭히는 역할로 악명이 높았다. 피네우스 앞에 음식이 차려질 때마다 바람처럼 덮쳐 먹이를 빼앗고 남은 음식에 썩은 악취의 오물을 뿌려 먹지 못하게 했으나, 이아손의 일행인 보레아스의 날개 달린 두 아들 칼라이스와 제테스에게 쫓겨 자취를 감췄다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '단테 《신곡》 지옥편에서 자살자의 숲을 괴롭히는 괴조로 그려진 이래 서구 문학에서는 잔혹하고 표독스러운 여성을 비유하는 명칭(‘하피’)으로 굳어졌으며, 오늘날 수많은 판타지 RPG·카드 게임·애니메이션에서 공중 기습과 음파 공격을 구사하는 대표 여성형 몬스터 종족으로 쓰인다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — Aeneid Book III (Dryden)', url: 'https://en.wikisource.org/wiki/Aeneid_(Dryden)/Book_III' },
        { label: 'Wikipedia — Harpy', url: 'https://en.wikipedia.org/wiki/Harpy' },
        { label: '위키백과 — 하르피이아', url: 'https://ko.wikipedia.org/wiki/%ED%95%98%EB%A5%B4%ED%94%BC%EC%9D%B4%EC%95%84' }
      ]
    }
  },
  {
    id: 'makara',
    no: 135,
    nameKo: '마카라',
    nameEn: 'MAKARA',
    nameOrig: 'Makara / मकर',
    region: 'south-asia',
    regionLabel: 'INDIA',
    caseType: 'entity',
    tags: ['인도', '수생', '키메라', '괴수'],
    summary: '악어의 턱과 코끼리의 긴 코, 멧돼지의 어금니와 물고기·공작 꼬리를 한 몸에 합친 채 강과 바다의 관문을 지킨다는 힌두·불교 신화의 수생 괴수.',
    culture: ['인도 힌두교·불교 사원 미술 및 동남아·동아시아(치미·어룡) 문화권'],
    origin: {
      firstRecorded: '바르후트·산치 대탑 기원전 2~1세기 부조 및 인도 12지(마카라시 별자리)·푸라나 문헌',
      culture: '인도 아대륙 강(갠지스) 악어(가비알)·강돌고래 관찰과 우주 물의 원천 수호 신앙',
      spread: '남아시아·크메르·자바 보로부두르 사원을 거쳐 중국·한국·일본 지붕 장식(치미/샤치호코)으로 전파',
      certainty: 'confirmed'
    },
    relations: [
      {
        targetId: 'yali',
        type: 'influenced_by',
        confidence: 'confirmed',
        note: '인도 힌두 사원 건축에서 입구 아치(토라나)와 기둥을 함께 수호하는 대표 합성 괴수 쌍을 이룸'
      }
    ],
    relatedIds: ['yali'],
    ready: true,
    red: {
      image: 'media/red/makara.webp',
      epigraph: '불어난 강물을 거슬러 오르는 건 물고기만이 아니었다.',
      paragraphs: [
        "범람으로 옛 사원 돌계단이 잠긴 새벽, 침수 수위를 찍던 관리인의 카메라에 급류를 거슬러 오르는 짐승이 잡혔다. 등줄기는 거친 악어 비늘이었으나 코끼리처럼 휘어 솟은 주둥이와 굵은 엄니가 돌난간을 스치며 물보라를 일으켰다. 물이 빠진 뒤 사원 입구의 마모된 석조 부조만 바닥까지 젖어 비늘 틈에 강펄을 머금고 있었다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Makara_face_at_Konark_temple_01.jpg
      image: 'media/blue/makara.webp',
      caption: '13세기 인도 코나르크 태양 사원 외벽에 조각된 석조 마카라 두상 부조 — 코끼리 코와 악어 턱·앞발이 융합된 모습 (CC BY-SA 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '마카라(Makara)는 고대 인도의 힌두교·불교·자이나교 신화와 사원 건축 미술 전반에서 강과 바다, 그리고 성스러운 문턱을 지키는 전설의 수생 키메라 괴수다.',
            '앞쪽은 긴 코를 말아 올린 코끼리나 멧돼지·사슴의 머리에 날카로운 악어 이빨과 발을 달고, 뒤쪽은 거대한 물고기나 용·화려한 공작 깃털 꼬리로 끝나는 합성 영물로 사원 아치와 배수구에 널리 조각됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '산스크리트어 ‘마카라(मकर)’는 본래 인도 강에 서식하는 악어나 갠지스강돌고래, 혹은 큰 바다 짐승을 뜻하는 낱말에서 출발했다. 인도 점성술과 천문학에서는 황도 12궁의 열 번째 별자리인 염소자리(산양과 물고기의 합성)와 대응하며, 고대 인도의 해양 교역과 불교·힌두교 전파를 따라 캄보디아 앙코르와트·인도네시아 사원의 배수구(가고일) 및 동아시아 궁전 지붕의 수호수 ‘샤치호코·치미’로 이어졌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '신화 속에서 마카라는 바다의 신 바루나와 강 여신 강가(갠지스)가 타고 다니는 신성한 탈것(바하나)이자, 사랑의 신 카마데바의 깃발 문장이기도 하다. 사원 입구 아치(토라나)의 양 끝에서는 입을 크게 벌려 물이나 악마를 삼키거나 뱉어 내는 모습으로 새겨져, 성스러운 내면 공간으로 들어가는 순례자를 부정한 기운으로부터 보호하는 문지기 구실을 한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '고대 인도와 동남아시아 건축 문화의 아이콘이자 《여신전생》 시리즈, 《길드 워》, 《고대 환상 동물 백과》 등지에서 강물과 해저 유적을 지키는 고대 수생 수호수 또는 염소자리 기반의 환수로 활발히 다뤄진다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Makara', url: 'https://en.wikipedia.org/wiki/Makara' },
        { label: '위키백과 — 마카라', url: 'https://ko.wikipedia.org/wiki/%EB%A7%88%EC%B9%B4%EB%9D%BC' },
        { label: 'Wikimedia Commons — 코나르크 사원 마카라 석조(CC BY-SA 4.0)', url: 'https://commons.wikimedia.org/wiki/File:Makara_face_at_Konark_temple_01.jpg' }
      ]
    }
  },
  {
    "id": "churel",
    "no": 136,
    "nameKo": "추렐",
    "nameEn": "CHUREL",
    "nameOrig": "Churel / चुड़ैल",
    "region": "south-asia",
    "regionLabel": "INDIA",
    "caseType": "entity",
    "tags": [
      "인도",
      "유령",
      "변신",
      "괴담"
    ],
    "summary": "해산 중이나 부정한 의식 속에 죽은 여인의 한이 맺혀 탄생하며, 아름다운 모습으로 남자를 유혹하다가 뒤돌아서면 두 발끝이 뒤로 180도 꺾여 있다는 원혼.",
    "culture": [
      "인도 북부·파키스탄·네팔·방글라데시 남아시아 민속 구전"
    ],
    "origin": {
      "firstRecorded": "19세기 영국령 인도 식민기 민속 조사서(윌리엄 크루크 등) 및 구전 민담",
      "culture": "남아시아 농촌의 출산 사망 금기와 장례 의례 누락에 따른 원혼 신앙",
      "spread": "북인도·펀자브·라자스탄·네팔·카리브해 인도계 이주민 사회까지 전파",
      "certainty": "probable"
    },
    "relations": [
      {
        "targetId": "nishir-dak",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "남아시아(인도 아대륙) 야간 민속 속에서 친숙한 인영이나 목소리로 밤길 행인을 홀려 숲이나 폐가로 끌어들이는 원혼 괴담 계보를 공유함"
      }
    ],
    "relatedIds": [
      "nishir-dak"
    ],
    "ready": true,
    "red": {
      "image": "media/red/churel.webp",
      "epigraph": "밤길에서 마주 친 등은 끝내 돌아보지 않는다.",
      "paragraphs": [
        "갓길 수풀로 돌진한 이륜차 운전자는 충돌 직전까지 사람을 피하려 핸들을 꺾었다고 진술했다. 블랙박스에 흰 천을 두른 뒷모습이 잡힌 건 맞았으나, 차체가 흔들리기 직전 프레임에 비친 것은 도로 쪽으로 향한 열 발가락이었다.",
        "점검반은 해당 구간에 경고 표지판을 하나 추가하는 것으로 처리를 마쳤다."
      ]
    },
    "blue": {
      "image": null,
      "missingReason": "남아시아 지역의 19세기 민속 채록과 민간 구전으로 널리 전해지는 원혼이나, 특정 고전 경전 도판이나 근대 이전 공중도메인 판화·회화가 위키미디어 공용에 부재함.",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "추렐(Churel, 지역에 따라 추다일·차렐)은 인도·파키스탄·네팔 등 남아시아 민속에서 가장 악명 높고 공포스럽게 전해지는 여성형 악령이다.",
            "출산이나 학대 끝에 한을 품고 숨진 여인의 원혼으로, 겉보기에는 매혹적인 여인으로 나타나 남자를 유혹하지만 두 발이 뒤쪽으로 180도 완전히 꺾여 있고 등 뒤는 시커멓게 썩어 뼈가 드러나 있다고 전해진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "힌디어 ‘추라일(चुड़ैल)’의 정확한 어원은 불분명하나 산스크리트어 ‘추타(cūta)’ 또는 ‘마녀·다키니’ 계통의 지역 방언과 결합한 이름으로 추정된다. 19세기 윌리엄 크루크(William Crooke)의 《북인도 민간 종교와 민속》 등 여러 민속학 채록에 상세한 퇴마 방법과 특징이 기록되면서 학술적으로 정리되었고, 남아시아 전역은 물론 트리니다드 토바고·수리남 등 인도계 디아스포라 지역까지 구전이 이어졌다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "추렐을 구별할 수 있는 가장 결정적이고 섬뜩한 특징은 모든 부위가 정상이지만 오직 **두 발이 뒤쪽(반대 방향)으로 180도 꺾여 있다**는 점과, 아름다운 앞모습과 달리 등을 돌리면 뼈가 드러나 시커멓게 썩어 있다는 점이다. 피팔나무(보리수) 근처에서 젊은 남자를 꾀어 생명력을 빨아들이거나 늙어 죽게 만들며, 이를 막기 위해 옛사람들은 임산부 시신의 발바닥에 쇠못을 박거나 무덤 주변에 겨자씨를 뿌려 밤새 씨앗을 세느라 돌아오지 못하게 막았다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "발리우드 공포 영화 《스트리(Stree)》, 《불불(Bulbbul)》, 《에크 티 다이안》 등 현대 남아시아 오컬트 시네마의 핵심 모티프로 쓰이며, 180도 뒤집힌 발이라는 독보적인 신체 괴이성 덕분에 세계 각국의 도시전설·인디 공포 게임에서도 자주 오마주된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Churel",
          "url": "https://en.wikipedia.org/wiki/Churel"
        }
      ]
    },
    "hidden": false,
    "aliases": []
  },
  {
    id: 'humbaba',
    no: 137,
    nameKo: '훔바바',
    nameEn: 'HUMBABA',
    nameOrig: 'Humbaba / Ḫumbaba',
    region: 'middle-east',
    regionLabel: 'MESOPOTAMIA',
    caseType: 'entity',
    tags: ['중동', '거인', '괴수'],
    summary: '주신 엔릴이 신성한 삼나무 숲을 지키도록 임명한 거인 수호자로, 동물의 내장처럼 기괴하게 주름진 얼굴과 사자 발·죽음의 시선을 지닌 괴수.',
    culture: ['고대 수메르·바빌로니아(아카드) 《길가메시 서사시》'],
    origin: {
      firstRecorded: '기원전 21~18세기 수메르어 《길가메시와 후와와》 및 표준 바빌로니아어 《길가메시 서사시》 제5서판',
      culture: '고대 메소포타미아 삼나무 숲 산악 경계 공포와 점성·내장점(간점) 주름 도상의 결합',
      spread: '우르·라르사·아시리아 전역 점토 가면 부적(기원전 2천년기) 및 신전 수호 부조',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'anzu', type: 'influenced_by', confidence: 'confirmed', note: '고대 메소포타미아 영웅 서사(길가메시·니누르타) 속에서 문명이 접근할 수 없는 원초적 신성 영역과 권능을 지키는 압도적 수호 괴수 계보를 공유함' }
    ],
    relatedIds: ['anzu'],
    ready: true,
    red: {
      image: 'media/red/humbaba.webp',
      epigraph: '창자처럼 뒤틀린 얼굴이 나타나면 숲이 숨을 죽인다.',
      paragraphs: [
        "원시 삼나무 보호구역에서 새와 벌레 소리가 이유 없이 멎는 구간이 보고됐다. 감시 지점을 수거하자 비안개 낀 나무줄기 사이로 성인 두 배 키의 거구가 서 있었다.",
        "줄기 뒤편에 반쯤 몸을 가린 채 짐승 내장처럼 소용돌이치는 얼굴로 아래쪽 감시 지점을 내려다보던 형체는, 다음 컷에서 안개와 함께 사라졌다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Humbaba_deamon-AO_9034-IMG_0655-black.jpg
      image: 'media/blue/humbaba.webp',
      caption: '고대 바빌로니아 라르사 출토 훔바바 테라코타 부조(루브르 박물관 AO 9034) — 특유의 소용돌이 주름 얼굴과 갈고리 손톱 묘사 (CC BY-SA 3.0 fr)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '훔바바(Humbaba, 초기 수메르어 후와와 Ḫuwawa)는 현존 세계 최고(最古)의 서사시 《길가메시 서사시》에서 신들이 거처하는 성스러운 레바논 삼나무 숲을 지키던 거대한 반신 괴수다.',
            '출토 점토판 가면에서는 동물의 내장이 꼬불꼬불 휘감긴 듯 기괴하게 주름진 얼굴로 묘사되며, 사자의 발과 대머리수리의 발톱, 홍수 같은 포효와 죽음의 숨결, 일곱 겹의 공포 광휘를 두른 파수꾼으로 기록됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이름의 어원은 메소포타미아 동부 엘람 지역이나 시리아 산악 지대의 고대 신명 ‘훔반(Humban)’에서 비롯됐다는 설이 유력하다. 유물로 발굴되는 수많은 훔바바 점토판 가면은 마치 양의 내장(창자)이 한 줄로 꼬불꼬불하게 얼굴 전체를 휘감은 듯 기괴하게 조각되어 있는데, 이는 메소포타미아 사제들이 동물의 내장으로 길흉을 점치던 ‘내장 점복술’에서 길한 징조나 괴이한 경고를 읽던 시각 전통과 깊이 맞닿아 있다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '서사시 본문에 따르면 훔바바의 포효는 홍수 같고 입은 불꽃을 뿜으며 숨결은 죽음 그 자체다. 60리그 밖에서 야생 황소가 잎을 밟는 소리조차 들을 만큼 청각이 예민했다. 길가메시와 엔키두가 숲에 침입해 벌목을 시작하자 나타나 격전을 벌였으나, 태양신 샤마슈가 보낸 13종의 열풍과 돌풍이 훔바바의 눈을 가린 틈에 결박되었다. 목숨을 구걸하던 훔바바의 목을 길가메시가 베자, 분노한 신들이 훔바바의 일곱 공포 광휘를 대지와 강과 사자에게 흩뿌렸고 엔키두에게 죽음의 저주가 떨어졌다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '그리스 신화의 ‘메두사(고르고네이온)’ 방패 부적 도상에 직접적인 영향을 준 선행 원형으로 평가받으며, 현대에는 《페이트》 시리즈와 《파이널 판타지》 시리즈의 거대 야수 ‘훔바바/프음바바’, 그리고 고대 수메르 문명 기반 소설과 게임에서 자연의 심판을 집행하는 고대 수호 거인으로 자주 소환된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Humbaba', url: 'https://en.wikipedia.org/wiki/Humbaba' },
        { label: '위키백과 — 훔바바', url: 'https://ko.wikipedia.org/wiki/%ED%9B%94%EB%B0%94%EB%B0%94' },
        { label: 'Wikimedia Commons — 루브르 박물관 훔바바 테라코타 부조(AO 9034)', url: 'https://commons.wikimedia.org/wiki/File:Humbaba_deamon-AO_9034-IMG_0655-black.jpg' }
      ]
    }
  },
  {
    "id": "lilith",
    "no": 138,
    "nameKo": "릴리트",
    "nameEn": "LILITH",
    "nameOrig": "Lilith / לילית",
    "region": "middle-east",
    "regionLabel": "MESOPOTAMIA",
    "caseType": "entity",
    "tags": [
      "중동",
      "악마",
      "괴조"
    ],
    "summary": "메소포타미아 밤바람의 여악령 릴리투에서 비롯되어 올빼미 날개와 새 발톱을 지니고 밤의 황무지와 고독한 자들을 배회한다는 여악마.",
    "culture": [
      "메소포타미아 릴리투·유대 바빌로니아 탈무드·《벤 시라의 알파벳》 전승"
    ],
    "origin": {
      "firstRecorded": "기원전 3천년기 수메르어 《길가메시와 엔키두와 지하세계》(키-시키르-릴-라-케) 및 《이사야서》 34장 14절",
      "culture": "고대 메소포타미아 폭풍·밤의 유령 ‘릴루/릴리투’ 신앙과 고대 유대 외경·악령학",
      "spread": "바빌로니아 마법 사발 부적을 거쳐 중세 유대 카발라·근세 유럽 오컬트 문학 전반",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "lamashtu",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "고대 메소포타미아에서 밤에 찾아와 산모와 갓난아이를 위협하던 여악마 라마슈투와 릴리투·아르닷 릴리 계보를 역사적으로 공유함"
      },
      {
        "targetId": "pazuzu",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "메소포타미아 바람·역병 악령학에서 파주주와 더불어 밤바람과 어둠의 재앙을 상징하며 부적과 주술의 대척·대상에 오름"
      }
    ],
    "relatedIds": [
      "lamashtu",
      "pazuzu"
    ],
    "ready": true,
    "red": {
      "image": "media/red/lilith.webp",
      "epigraph": "밤 올빼미 울음이 멎자 빈 요람만 차갑게 식었다.",
      "paragraphs": [
        "사막 마을 외곽에서 갓난아기 셋이 같은 주에 원인 모를 질식으로 숨지자, 노파들은 창틀마다 붉은 실과 쇠못을 걸었다. 밤마다 흙벽돌 폐허에서 올빼미 울음이 들린다는 이유였다.",
        "유적지 감시 화면에 남은 것은 새가 아니었다. 무너진 아치 아래 깃털 날개를 편 창백한 인영이 맹금류 발톱으로 돌을 쥔 채 마을을 보다가 흔적도 없이 사라졌다."
      ]
    },
    "blue": {
      "image": "media/blue/lilith.webp",
      "caption": "기원후 6~7세기 메소포타미아 니푸르 출토 아람어 주술 사발(L.1999.83.3) — 릴리트(릴리투) 등 밤의 악령을 봉인하는 고대 퇴마 주문과 악령 도상, 메트로폴리탄 미술관 소장 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "릴리트(Lilith)는 고대 메소포타미아의 밤바람 정령과 유대교의 바빌로니아 탈무드, 중세 외경 전승을 관통하는 가장 유명한 여성 악마다.",
            "성경 외경 전승에서 에덴을 떠난 아담의 첫 번째 아내이자 마왕의 반려로 결합되었고, 올빼미나 맹금의 날개와 새 발톱을 지닌 채 밤의 황무지를 날아다니며 산모와 신생아·고독한 자들을 노리는 매혹적이고 위험한 밤의 여마왕으로 그려진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "히브리어 ‘릴리트(לִילִית)’는 밤을 뜻하는 히브리어 ‘라일라’와 연결되기도 하지만, 언어학적으로는 아카드어 ‘릴리투(Līlītu)’와 수메르어 ‘릴(Líl·바람, 영혼)’에서 기원했다. 수메르의 〈훌루푸 나무〉 이야기에는 여신 이난나가 아끼던 나무의 줄기에 ‘밤의 처녀(키-시키르-릴-라-케)’가 집을 짓자 영웅 길가메시가 내쫓는 장면이 등장하며, 구약 《이사야서》 34장에서도 폐허가 된 에돔 땅에 올빼미·들짐승과 함께 깃드는 밤의 괴물로 언급된다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "바빌로니아 시기 유대인들의 집터 바닥에 묻힌 ‘아람어 주술 사발’에는 릴리트에게 이혼 증서를 내밀어 집에서 추방하려는 주문이 빼곡히 적혀 있다. 이후 중세 풍자 외경 《벤 시라의 알파벳》을 통해 그녀가 “우리 둘은 똑같은 흙에서 빚어졌으므로 아담 아래 눕지 않겠다”며 신의 비밀 이름을 외쳐 날아갔고, 홍해에서 천사들의 추적을 거절한 대가로 매일 백 명의 자녀를 잃는 대신 신생아와 산모를 노리는 악령이 되었다는 서사가 완성되었다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "19세기 라파엘 전파 화가들이 매혹적인 팜므 파탈로 재조명한 이후, 현대에는 《신세기 에반게리온》의 거인 ‘릴리스’, 블리자드 《디아블로 IV》의 최종 보스 ‘릴리트’, 페미니즘 문학과 다양한 오컬트 작품에서 금기를 깨는 원초적 자유와 밤의 공포를 상징하는 아이콘으로 끊임없이 재창조된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Lilith",
          "url": "https://en.wikipedia.org/wiki/Lilith"
        },
        {
          "label": "위키백과 — 릴리트",
          "url": "https://ko.wikipedia.org/wiki/%EB%A6%B4%EB%A6%AC%ED%8A%B8"
        },
        {
          "label": "Wikimedia Commons — 대영박물관 밤의 여왕(버니 부조, CC0)",
          "url": "https://commons.wikimedia.org/wiki/File:British_Museum_Queen_of_the_Night.jpg"
        }
      ]
    }
  },
  {
    id: 'ghoul',
    no: 139,
    nameKo: '구울',
    nameEn: 'GHOUL',
    nameOrig: 'Ghoul / غول',
    region: 'middle-east',
    regionLabel: 'MIDDLE EAST',
    caseType: 'entity',
    tags: ['중동', '언데드', '악마', '괴담'],
    summary: '아라비아 사막의 묘지와 황무지를 배회하며 무덤을 파헤쳐 시신을 뜯어먹고, 여행자를 홀려 인육을 탐한다는 고전 전승의 식인 괴물.',
    culture: ['이슬람 이전 아라비아 사막 민속 및 아랍 설화집 《천일야화》'],
    origin: {
      firstRecorded: '이슬람 이전 아랍 시가(‘타아바타 샤란’ 등), 알자히즈 《동물의 서》(9세기), 《천일야화》 〈시디 누만의 이야기〉',
      culture: '아라비아 반도 황야·사막 묘지의 실종 공포와 하이에나 등 시신 포식 동물 관념',
      spread: '이슬람 문화권 전역을 거쳐 앙투안 갈랑의 《천일야화》 번역(1704)으로 서구 전역 확산',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'djinn', type: 'influenced_by', confidence: 'confirmed', note: '고대 아라비아 민속과 이슬람 악령학에서 구울은 사막에 출몰하여 변신하고 사람을 해치는 진(Djinn)의 사악한 갈래로 분류됨' }
    ],
    relatedIds: ['djinn'],
    ready: true,
    red: {
      image: 'media/red/ghoul.webp',
      epigraph: '무덤 흙이 안에서 무너지거든 발소리부터 숨겨라.',
      paragraphs: [
        "사막 외곽 공동묘지에서 봉분이 파헤쳐진다는 신고가 석 달째 이어지자, 관리인은 묘비 맞은편에 동작 감지 카메라를 매달았다. 처음엔 들개나 도굴꾼 소행으로 여겼다.",
        "흑백 플래시 컷에는 구덩이에 웅크린 마른 인영이 맨손으로 관 뚜껑을 긁어내고 있었다. 플래시에도 달아나지 않고 렌즈를 응시한 뒤, 다음 컷 전에 시신과 함께 사라졌다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Amine_Discovered_with_the_Goule.jpg
      image: 'media/blue/ghoul.webp',
      caption: '18세기 《천일야화》 〈시디 누만의 이야기〉 동판 삽화 〈구울과 함께 들킨 아미네(Amine)〉 — 한밤중 무덤가에서 시신을 먹는 구울 묘사 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '구울(Ghoul)은 아라비아 사막 전승에서 비롯되어 오늘날 전 세계 괴이 문화에서 ‘무덤을 파헤쳐 시체를 먹는 괴물’의 대명사로 자리 잡은 악령이다.',
            '고대 아라비아 원전에서는 언데드보다 모습을 바꾸어 사막 여행자를 길 잃게 만든 뒤 잡아먹는 악마(진의 일종)에 가까우며, 낙타나 나귀의 발굽을 숨기지 못하고 단칼에 베어 넘겨야만 되살아나지 않는다는 전승을 지닌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '아랍어 ‘굴(غول)’은 ‘붙잡아 삼키다’·‘기습하다’를 뜻하는 어근에서 유래했다. 별자리 페르세우스자리 베타별 ‘알골(Algol·악마의 머리)’ 역시 ‘라스 알굴(알굴의 머리)’에서 나온 이름이다. 이슬람 이전 아라비아 시인들은 사막에서 무리를 떨어져 나온 여행자에게 아름다운 여인이나 아는 사람의 모습으로 접근해 길을 그르치게 하는 정령으로 묘사했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《천일야화》 속 〈시디 누만의 이야기〉에서 주인공은 밥을 몇 톨만 먹는 아내 아미네를 의심해 미행했다가, 그녀가 한밤중 공동묘지에서 무서운 구울과 함께 갓 묻힌 시신을 파먹는 광경을 목격한다. 고전 아랍 학자 알카즈위니 등은 구울이 낙타나 나귀의 발굽을 숨기지 못하며, 첫 번째 일격으로 죽이지 못하고 한 번 더 치면 도리어 되살아나기 때문에 단칼에 베어 넘겨야 한다는 전승을 남겼다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            'H. P. 러브크래프트의 단편 〈피크먼의 모델〉 이후 서구 공포 소설에서 지하 세계의 시체 먹는 괴물로 재정립되었으며, 오늘날 조지 로메로의 현대 좀비 개념에 직접적인 자양분을 주었을 뿐 아니라 《도쿄 구울》·《폴아웃》·《워크래프트》 등 현대 미디어 전반에 깊게 뿌리내렸다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Ghoul', url: 'https://en.wikipedia.org/wiki/Ghoul' },
        { label: '위키백과 — 구울', url: 'https://ko.wikipedia.org/wiki/%EA%B5%AC%EC%9A%B8' },
        { label: 'Wikimedia Commons — 〈구울과 함께 들킨 아미네〉 동판화', url: 'https://commons.wikimedia.org/wiki/File:Amine_Discovered_with_the_Goule.jpg' }
      ]
    }
  },
  {
    id: 'mishipeshu',
    no: 140,
    nameKo: '미시페슈',
    nameEn: 'MISHIPESHU',
    nameOrig: 'Mishipeshu / Mishibizhiw',
    region: 'americas',
    regionLabel: 'NORTH AMERICA',
    caseType: 'entity',
    tags: ['아메리카', '수생', '드래곤'],
    summary: '오대호 깊은 물밑과 구리 광맥을 지키며, 퓨마의 몸에 황소의 뿔과 등줄기 가득 톱니 같은 구리 비늘을 지녔다는 북미 원주민의 수중 표범.',
    culture: ['북미 오대호 알곤킨·오지브와(아니시나베) 및 우드랜드 문화권 전승'],
    origin: {
      firstRecorded: '슈피리어호 아가와 암벽화(Agawa Rock, 17~18세기) 및 19세기 헨리 로우 스쿨크래프트·오지브와 자작나무 껍질 두루마리',
      culture: '오대호 거대 풍랑과 심해·천연 구리(Red Copper) 광맥에 대한 경외 신앙',
      spread: '슈피리어호·휴런호에서 미시시피강 유역까지 동북아메리카 내륙 호수 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/mishipeshu.webp',
      epigraph: '구릿빛 뿔이 바닥을 훑으면 닻 내린 배도 잠긴다.',
      paragraphs: [
        '한겨울 대형 내륙 호수에서 두꺼운 결빙층이 둥글게 깨지며 낚시꾼 썰매가 얼음째 가라앉았다. 수색용 무인 수중 로봇이 탁한 암반 틈으로 내려갔을 때, 물밑에서 쇠를 긁는 듯한 진동이 먼저 잡혔다.',
        '얼음 하부 어둠 속에서 긴 뿔이 솟은 거대한 퓨마 형체가 톱니처럼 날카로운 구릿빛 등지느러미로 얼음 밑면을 긁으며 유유히 헤엄쳐 지나갔다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Underwater_panther_NMAI_GGH.jpg
      image: 'media/blue/mishipeshu.webp',
      caption: '국립 아메리카 인디언 박물관(NMAI) 소장 오지브와 자작나무 껍질 공예품 속 미시페슈(수중 표범) — 뿔과 톱니 등줄기 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '미시페슈(Mishipeshu, 오지브와어 ‘미시비지우 Mishibizhiw’)는 북미 오대호 일대 원주민(아니시나베·알곤킨어족)의 신화에서 가장 강력하고 위험한 물밑 세계의 지배자인 ‘수중 표범(Underwater Panther)’이다.',
            '퓨마나 스라소니의 날렵한 몸체에 사슴이나 황소 같은 한 쌍의 뿔이 달리고, 등줄기부터 긴 꼬리까지 날카로운 비늘과 구리 뿔이 톱니처럼 솟아 있어 호수의 풍랑과 천연 구리 광맥을 관장하는 수생 용형 신수로 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '오지브와어 ‘미시비지우’는 ‘거대한 스라소니(Great Lynx)’라는 뜻이며, 영어권에서는 수중 표범이나 밤의 표범 등으로 번역된다. 이 존재가 천둥과 번개를 부리는 하늘의 맹금 ‘천둥새(선더버드)’와 영원한 숙적 관계로 그려지는 것은, 대기(하늘)의 힘과 심연(물과 지하)의 힘이 맞부딪히며 계절과 폭풍을 빚어낸다는 아메리카 원주민의 우주 이원론을 반영한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '오대호, 특히 슈피리어호 깊은 곳에 살며 갑작스레 거친 풍랑과 소용돌이를 일으켜 카누를 집어삼킨다고 믿어졌기에, 어부와 여행자들은 호수를 건너기 전 반드시 붉은 흙(오커)이나 담배, 구리 조각을 물에 던져 안녕을 빌었다. 동시에 미시페슈의 뿔과 비늘은 오대호 연안에서 캐내던 귀한 천연 순동(구리) 광맥의 원천으로 여겨졌으며, 슈피리어호 절벽 ‘아가와 바위 암각화’에도 카누와 함께 생생히 그려져 있다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '동북아메리카 호수 괴수와 고고학 미술의 핵심 상징으로서 캐나다·미국의 자연사 박물관과 민속 다큐멘터리에 자주 소개되며, 최근에는 《판타스틱 비스트》 확장 설정, 인디 RPG, 북미 신화 기반 일러스트에서 구리 비늘을 빛내는 수생 용표범으로 널리 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Underwater panther', url: 'https://en.wikipedia.org/wiki/Underwater_panther' },
        { label: 'Wikimedia Commons — 아메리카 인디언 박물관 미시페슈 도상(Public Domain)', url: 'https://commons.wikimedia.org/wiki/File:Underwater_panther_NMAI_GGH.jpg' }
      ]
    }
  },
  {
    id: 'mapinguari',
    no: 141,
    nameKo: '마핑구아리',
    nameEn: 'MAPINGUARI',
    nameOrig: 'Mapinguari',
    region: 'americas',
    regionLabel: 'SOUTH AMERICA',
    caseType: 'entity',
    tags: ['아메리카', '거인', '괴수', '괴담'],
    summary: '거대한 붉은 털과 껍질 같은 피부에 머리는 외눈이고, 복부 한가운데 거대한 두 번째 입이 세로로 벌어져 고무나무와 밀림을 지킨다는 아마존의 거인 괴수.',
    culture: ['남아메리카 아마존 유역(브라질·페루·볼리비아) 원주민 및 고무 채취공 민속'],
    origin: {
      firstRecorded: '20세기 초·중반 브라질·페루 아마존 원주민 채록 및 루이스 카스쿠두 《브라질 민속 사전》',
      culture: '열대우림 심층부의 거대 미확인 야수와 신성한 숲 파괴 금기 의식(일부 학계에서는 멸종한 땅늘보 기억 잔존 가설 논의)',
      spread: '아마존 분지 전역(아크리주·론도니아·페루 정글) 및 세계 크립토줄로지 문헌',
      certainty: 'probable'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/mapinguari.webp',
      epigraph: '밀림에서 포효가 울리면 털투성이 가슴이 입처럼 벌어진다.',
      paragraphs: [
        '열대우림 벌목지 야영지에서 구역질 나는 악취와 함께 천막이 찢기고 사냥개가 두 동강 난 밤, 인부들은 새벽까지 불을 끄지 못했다.',
        '공터 외곽 양치식물 너머 두 발로 선 거구는 거친 털과 거꾸로 꺾인 둥근 발을 지니고 있었고, 이마의 외눈 아래 배를 세로로 가르는 거대한 입이 벌어져 있었다.'
      ]
    },
    blue: {
      image: null,
      missingReason: '아마존 밀림 원주민과 고무 채취 노동자 사회의 구전 민담으로 채록된 현대·근대 민속 존재로, 검증된 근대 이전 역사 판화나 고전 도판이 위키미디어 공용에 부재함.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '마핑구아리(Mapinguari, 혹은 이스나시 Isnashi)는 브라질과 페루·볼리비아에 걸친 아마존 열대우림 깊은 곳에 서식한다고 믿어지는 거대하고 기괴한 괴수다.',
            '높이 2미터를 넘는 붉은 털복숭이 거인에 둥근 절구통 같은 발과 탄환을 튕겨 내는 껍질 가죽, 외눈을 지녔으며, 무엇보다 복부 한가운데에 또 하나의 거대한 입이 세로로 벌어져 끔찍한 악취를 내뿜는다고 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이름은 투피-과라니어족 방언에서 ‘물건을 구부리거나 부수는 자’ 또는 ‘고약한 악취를 풍기는 짐승’에서 유래한 것으로 풀이된다. 1990년대 미국 조류학자 데이비드 오런 등은 이 존재가 지닌 긴 갈고리 발톱, 두 발 직립 보행 습성, 복부의 붉은 얼룩(후대 입으로 와전), 그리고 뼈처럼 단단한 피하 골편 등이 홍적세 말기까지 남미에 살았던 멸종 거대 땅늘보(밀로돈·메가테리움)의 구전 기억일 수 있다는 가설을 제기해 학계의 화제를 모았다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '아마존 지역의 사냥꾼과 고무 채취공들은 마핑구아리가 낮에는 밀림을 떠돌며 사람 목소리와 비슷한 소리를 내 사냥꾼을 꾀어내고, 마주치면 눈을 멀게 할 만큼 끔찍한 썩은 마늘 냄새 같은 악취를 내뿜으며 공격한다고 증언한다. 단, 배꼽 부근이 유일한 약점이며 물을 극도로 무서워하기 때문에 쫓길 때는 재빨리 강을 건너 나무 위로 올라가야 살아남는다고 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '복부에 커다란 입이 달린 충격적인 해부학 설정과 멸종 동물 생존설이 어우러져 다큐멘터리와 오컬트 미스터리 방송의 단골 주제가 되었고, 현대 크리처 디자인과 보드게임·신화 RPG에서도 아마존 우림을 수호하는 공포스러운 거대 괴수로 활용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Mapinguari', url: 'https://en.wikipedia.org/wiki/Mapinguari' },
        { label: '위키백과 — 마핑과리', url: 'https://ko.wikipedia.org/wiki/%EB%A7%88%ED%95%91%EA%B3%BC%EB%A6%AC' }
      ]
    }
  },
  {
    "id": "nuckelavee",
    "no": 142,
    "nameKo": "너클라비",
    "nameEn": "NUCKELAVEE",
    "nameOrig": "Nuckelavee",
    "region": "europe",
    "regionLabel": "SCOTLAND",
    "caseType": "entity",
    "tags": [
      "유럽",
      "언데드",
      "수생",
      "괴수"
    ],
    "summary": "피부 가죽이 한 점도 없이 붉은 근육과 검은 피가 흐르는 굵은 혈관이 그대로 드러난 말과 기수가 한 몸으로 붙은 채 해안 역병을 퍼뜨린다는 악령.",
    "culture": [
      "스코틀랜드 북부 오크니 제도(Orkney) 민속 · 노르드-켈트 혼합 전승"
    ],
    "origin": {
      "firstRecorded": "1891~1893년 월터 트레일 데니슨 채록 《스코틀랜드 민담》 및 제임스 토랜스 삽화(1901)",
      "culture": "오크니 제도의 가혹한 해풍·농작물 마름병(해수 염해) 및 켈트 수생 마물과 노르드 해신 융합",
      "spread": "오크니 제도에서 스코틀랜드 및 영미권 괴담 문학 전반으로 전파",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "kelpie",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "스코틀랜드 본토와 오크니 제도 해안·수변 민속에서 밤바다나 강에서 올라와 인간을 위협하는 치명적인 말 형상 수생 악령 계보를 공유함"
      }
    ],
    "relatedIds": [
      "kelpie"
    ],
    "ready": true,
    "red": {
      "image": "media/red/nuckelavee.webp",
      "epigraph": "가죽 없는 생살이 기어오르면 물가의 풀이 하얗게 시든다.",
      "paragraphs": [
        "해풍과 물안개가 몰아친 이튿날, 해안 마을 가축이 피부만 녹아내린 채 떼로 죽어 있었다. 자갈밭에서는 전날 밤 실종된 어부의 깨진 단말기만 회수됐다.",
        "마지막 영상에는 가죽 없이 붉은 근육과 검은 혈관이 드러난 말과 기수가 한 덩어리로 붙은 형상이 긴 팔을 땅에 끌며 파도 너머로 성큼 다가오고 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/nuckelavee.webp",
      "caption": "조지 더글러스 편 《스코틀랜드 요정 민담집》(1901) 속 제임스 토랜스의 〈너클라비〉 펜화 — 기수와 말이 한 몸으로 엉킨 악령 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "너클라비(Nuckelavee, 혹은 누켈라비)는 스코틀랜드 최북단 오크니 제도의 민속에서 가장 사악하고 혐오스러운 바다 악령이다.",
            "말의 등에 다리 없는 인간의 상반신이 한 몸으로 융합된 기형 괴물이며, 전신에 피부가 전혀 없어 붉게 드러난 생살과 노란 혈관 사이로 시커먼 피가 맥박 치듯 흐르고, 불타는 외눈의 말 머리와 땅에 닿는 긴 팔로 독기 역병을 퍼뜨리지만 민물만은 건너지 못한다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "명칭 ‘너클라비’는 오크니 방언 ‘나키(Knucker·바다 괴물 또는 악마)’의 파생어로 ‘바다의 악마’라는 뜻이다. 학자들은 고대 켈트족의 수생 괴물 ‘켈피’ 전승과 바이킹 정착민들의 노르드 바다 정령 신화가 오크니 제도의 가혹한 환경 속에서 결합해, 가축 전염병과 가뭄, 바다 소금바람 피해를 일으키는 역병의 악마로 탄생했다고 해석한다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "민담에 따르면 너클라비는 거대한 외눈이 붉게 불타는 말 머리 옆에 다리 없이 비정상적으로 크고 무거운 머리가 축 늘어진 기수 상체가 붙어 있고, 그 긴 팔은 땅바닥에 닿을 만큼 늘어져 있다. 그가 땅 위로 올라와 내뿜는 독기 숨결만으로도 곡식이 말라 죽고 가축이 쓰러진다. 단, 짠 바닷물에 속해 **민물(강물이나 빗물)을 극도로 혐오하고 건너지 못하기 때문에**, 오크니의 어부 타미(Tammy)가 쫓기던 중 좁은 개울을 건너 구사일생으로 살아남았다는 일화가 전해진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "‘가죽 없는 생살의 해안 켄타우로스’라는 현대 크리처 호러 못지않은 강렬한 시각 설정 덕분에 웹 애니메이션 《RWBY》의 괴물 ‘누켈라비’, 《진 여신전생》, 《바즈 테일》 등 현대 다크 판타지와 공포 게임에서 가장 충격적인 디자인의 바다 괴수로 손꼽힌다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Nuckelavee",
          "url": "https://en.wikipedia.org/wiki/Nuckelavee"
        },
        {
          "label": "위키백과 — 누켈라비",
          "url": "https://ko.wikipedia.org/wiki/%EB%88%84%EC%BC%88%EB%9D%BC%EB%B9%84"
        },
        {
          "label": "Wikimedia Commons — 1901년 제임스 토랜스 〈너클라비〉 삽화",
          "url": "https://commons.wikimedia.org/wiki/File:Douglas-Scottish_FFT(1901)-p162-Nuckalavee-illustr-J_Torrance_(cropped).jpg"
        }
      ]
    }
  },
  {
    "id": "krampus",
    "no": 143,
    "nameKo": "크람푸스",
    "nameEn": "KRAMPUS",
    "nameOrig": "Krampus",
    "region": "europe",
    "regionLabel": "ALPINE EUROPE",
    "caseType": "entity",
    "tags": [
      "유럽",
      "악마",
      "정령",
      "괴담"
    ],
    "summary": "성 니콜라우스의 동반자이자 반대편 그림자로서, 거친 염소 뿔과 긴 붉은 혀, 쇠사슬과 자작나무 회초리를 들고 한겨울 밤 말을 안 듣는 아이들을 자루에 담아 간다는 알프스의 반인반수 악마.",
    "culture": [
      "오스트리아·바이에른·북이탈리아·슬로베니아 등 알프스 산악 민속"
    ],
    "origin": {
      "firstRecorded": "16~17세기 알프스 지역 가톨릭 성 니콜라우스 축일 행렬 기록 및 19세기 오스트리아 엽서",
      "culture": "기독교 이전 알프스 동지·겨울 숲 영령(페르히타·뿔 달린 숲 정령) 제의와 중세 악마 도상의 융합",
      "spread": "오스트리아·독일 남부·헝가리·크로아티아 등 중앙유럽 전역 및 현대 영어권",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "perchta",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "동일한 알프스 겨울 축제(페르히텐라우프·크람푸스라우프)와 징벌적 겨울 존재 전통을 공유함"
      }
    ],
    "relatedIds": [
      "perchta"
    ],
    "ready": true,
    "red": {
      "image": "media/red/krampus.webp",
      "epigraph": "쇠사슬 소리가 문 앞에서 멎으면 자루는 이미 찼다.",
      "paragraphs": [
        "폭설이 쏟아지던 고산 마을에서 아이 한 명이 감쪽같이 사라진 밤, 쇠사슬 끌리는 소리에 2층 창문을 연 주민이 가로등 아래 골목을 내려다보았다.",
        "가로등 역광을 등진 눈발 너머, 어깨에 눈이 수북이 얹힌 젖은 검은 털가죽의 거구가 염소 뿔을 치켜든 채, 안에서 무언가 버둥거리듯 흔들리는 등짐 바구니를 메고 골목 어둠 속으로 걸어가고 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/krampus.webp",
      "caption": "1900년경 오스트리아-헝가리 빈티지 엽서 〈크람푸스로부터의 인사(Gruss vom Krampus!)〉 — 뿔과 긴 혀·쇠사슬과 바구니 묘사 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "크람푸스(Krampus)는 중앙유럽 알프스 문화권에서 매년 12월 성 니콜라우스 전야(크람푸스나흐트)에 선물을 주는 성자와 함께 나타나 말썽 부린 아이들을 징벌하는 알프스의 반인반수 악마 존재다.",
            "짙은 털로 덮인 거친 몸체에 길게 휘어진 염소 뿔과 발굽, 비정상적으로 길게 내민 새빨간 혀를 지녔으며, 자작나무 회초리와 녹슨 쇠사슬·방울을 울리며 아이들을 자루나 버드나무 통에 담아 간다는 모습으로 전승된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "이름은 ‘갈퀴 발톱’을 뜻하는 고대 독일어 ‘크람펜(Krampen)’에서 유래했다. 기원 자체는 기독교 전래 이전 알프스 산악 민족들이 긴 겨울의 한가운데서 숲속 악령과 자연을 달래기 위해 털가죽과 뿔 탈을 쓰고 방울을 울리며 마을을 행진하던 겨울 축제 의식에서 비롯됐으며, 이후 기독교화 과정에서 악마의 도상을 입어 성 니콜라우스에게 길들여진 징벌자(쇠사슬을 찬 채 따르는 모습)로 통합됐다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "민속 행렬과 옛 엽서 속 크람푸스는 짙은 갈색 혹은 검은 털로 덮인 몸에 염소처럼 굽은 뒷다리와 긴 꼬리, 그리고 비정상적으로 길게 내민 새빨간 혀를 지니고 있다. 자작나무 회초리 묶음(루텐)과 녹슨 쇠사슬, 방울 소리로 밤 골목을 두려움에 떨게 만들며, 심한 말썽꾸러기는 등에 멘 버드나무 통이나 가죽 자루에 집어넣어 차가운 강물에 던지거나 어두운 산속 굴로 끌고 간다고 경고해 왔다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "오스트리아와 바이에른 지역의 유서 깊은 ‘크람푸스라우프(크람푸스 행진)’ 민속 축제가 세계에 알려지면서, 2015년 공포 영화 《크람푸스》를 비롯해 북미·유럽의 다크 크리스마스 호러 장르와 게임 이벤트에서 산타클로스의 섬뜩한 그림자를 상징하는 대표 괴수로 각광받고 있다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Krampus",
          "url": "https://en.wikipedia.org/wiki/Krampus"
        },
        {
          "label": "위키백과 — 크람푸스",
          "url": "https://ko.wikipedia.org/wiki/%ED%81%AC%EB%9E%8C%ED%91%B8%EC%8A%A4"
        },
        {
          "label": "Wikimedia Commons — 1900s 〈크람푸스로부터의 인사〉 엽서(Public Domain)",
          "url": "https://commons.wikimedia.org/wiki/File:Gruss_vom_Krampus.jpg"
        }
      ]
    }
  },
  {
    id: 'zhulong',
    no: 144,
    nameKo: '촉룡',
    nameEn: 'ZHULONG',
    nameOrig: 'Zhulong / 燭龍',
    region: 'east-asia',
    regionLabel: 'CHINA',
    caseType: 'entity',
    tags: ['중국', '드래곤', '거인'],
    summary: '사람 얼굴에 천 리 길이 붉은 뱀 몸통으로 종산 아래 거하며, 눈을 뜨면 낮이 되고 감으면 밤이 되며 숨을 내쉬면 계절과 폭풍이 바뀐다는 극지의 신격.',
    culture: ['고대 중국 《산해경》·《초사》〈천문〉 천체·극야 신화'],
    origin: {
      firstRecorded: '《산해경》 〈해외북경〉·〈대황북경〉(‘촉음 燭陰’) 및 《초사》 〈천문〉(기원전 4~3세기)',
      culture: '고대 중국인들이 북방 극지 오로라·극야 현상을 거대 용신(燭龍)으로 해석한 천문 신화',
      spread: '《산해경》과 《회남자》를 거쳐 도교·일본 에도 백과(토리야마 세키엔 ‘쇼쿠인’)까지 확산',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'xingtian', type: 'influenced_by', confidence: 'confirmed', note: '《산해경》 해외경·대황경 계열의 고대 중국 신화 속에서 초자연적 신체 척도와 세계의 원리를 체현한 거대 신격 계보를 공유함' }
    ],
    relatedIds: ['xingtian'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/zhulong.webp',
      epigraph: '붉은 눈꺼풀이 내려가자 세상이 밤으로 굳었다.',
      paragraphs: [
        '극지 고산 관측소에 거치한 전천후 기상 타임랩스 카메라가 한밤중 지평선 먹구름 틈에서 기이한 대기 역전을 잡아냈다. 세로로 갈라진 듯 강렬한 백색과 적색 발광선 두 줄기가 어두운 밤하늘 한복판에서 붉은 뱀처럼 수평으로 번지자, 불과 몇 프레임 만에 백주와 다름없는 과노출 섬광이 산맥 전체를 삼키고 폭설 대신 뜨거운 기압 파동이 렌즈 외피를 일그러뜨렸다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Shan_hai_jing_Zhuyin.jpg
      image: 'media/blue/zhulong.webp',
      caption: '고대 《산해경》 계통 목판화에 그려진 촉음(촉룡) — 사람 얼굴에 뱀 몸통으로 천 리를 비추는 극지 신격 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '촉룡(燭龍, 별칭 촉음 燭陰)은 고대 중국 《산해경》에서 북방 극지의 신산 종산(鐘山)을 다스리는 거대한 천문·기상 신격이다.',
            '사람 얼굴에 천 리에 달하는 붉은 뱀 몸통을 지녀, 먹지도 자지도 않고 눈을 뜨면 낮·감으면 밤이 되며 숨을 내쉬고 들이마실 때마다 겨울과 여름, 폭풍이 바뀐다고 기록됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘촉룡’은 ‘어둠을 비추는 촛불 같은 용’이라는 뜻이다. 《산해경》 〈해외북경〉에 기록된 “눈을 뜨면 낮이 되고 감으면 밤이 되며, 숨을 불면 겨울이 되고 숨을 들이쉬면 여름이 된다. 마시지도 먹지도 않으며, 숨을 내쉴 때만 바람이 된다”라는 신비로운 묘사를 바탕으로, 현대 학계에서는 북극권의 길고 어두운 극야(極夜)·백야와 하늘을 가로지르는 붉은 오로라 현상이 실크로드·북방 전승을 통해 유입되어 신화화된 것으로 보기도 한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《초사》 〈천문〉 편에서 시인 굴원이 “해가 닿지 않는 땅을 촉룡이 어떻게 비추는가”라고 질문할 만큼 고대 중국에서 오래전부터 회자된 우주 신화였다. 《회남자》 등에서는 입에 촛불을 물고 태양이 들지 못하는 북방의 ‘위우(委羽)’ 땅을 지키는 신수로 전하며, 그 강렬하고 장엄한 스케일 덕분에 일본 에도 시대의 요괴 화가 토리야마 세키엔 역시 《금석백귀습유》에서 이를 ‘쇼쿠인(燭陰)’으로 수록했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '시간과 빛·계절 자체를 조종하는 압도적 규모 덕분에 현대 중국 판타지 소설, 《원신》, 《온묘지》, 《진 여신전생》 등에서 태양과 어둠, 우주의 순환 질서를 상징하는 최고위 신룡 캐릭터로 자주 재창조된다.'
          ]
        }
      ],
      refs: [
        { label: '中國哲學書電子化計劃 — 《山海經·海外北經》', url: 'https://ctext.org/shan-hai-jing/hai-wai-bei-jing/zh' },
        { label: 'Wikipedia — Zhulong (mythology)', url: 'https://en.wikipedia.org/wiki/Zhulong_(mythology)' },
        { label: 'Wikimedia Commons — 《산해경》 촉음 목판 도상(Public Domain)', url: 'https://commons.wikimedia.org/wiki/File:Shan_hai_jing_Zhuyin.jpg' }
      ]
    }
  },
  {
    "id": "osiris",
    "no": 145,
    "nameKo": "오시리스",
    "nameEn": "OSIRIS",
    "nameOrig": "Osiris / Wsjr",
    "region": "egypt",
    "regionLabel": "EGYPT",
    "caseType": "entity",
    "tags": [
      "이집트",
      "신격",
      "언데드"
    ],
    "summary": "아우 세트에게 살해되어 열네 조각으로 흩어졌다가 이시스와 아누비스의 방부 의식으로 부활해 저승 두아트의 왕이 되었으며, 생명 발아와 죽음을 함께 관장하는 주신.",
    "culture": [
      "고대 이집트 헬리오폴리스 9주신·오시리스 비의 및 사후 심판 신학"
    ],
    "origin": {
      "firstRecorded": "고왕국 제5왕조 〈피라미드 텍스트〉(기원전 24세기) 및 아비도스·필라에 신전 제의",
      "culture": "나일강의 주기적 범람에 따른 곡물 발아·소생과 왕실 미라 방부·부활 신앙",
      "spread": "이집트 전역에서 헬레니즘·로마 제국 시대(이시스-오시리스 비의)까지 전파",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "duat",
        "type": "origin",
        "confidence": "confirmed",
        "note": "오시리스의 죽음과 부활 신화가 저승 두아트(Duat)의 통치 구조와 ‘오시리스화(모든 망자의 부활)’ 장례 체계의 근본 원형을 형성함"
      },
      {
        "targetId": "ammit",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "두 마트의 홀 사후 심판정에서 오시리스가 심판을 주재하고 아미트가 죄인의 심장을 대기하는 동일 내세 심판 의례에 속함"
      },
      {
        "targetId": "bennu",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "이집트 장례 신학에서 영혼 재생의 새 벤누가 부활하는 오시리스의 영혼(바)이자 화신으로 연결됨"
      },
      {
        "targetId": "set",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "세트에게 살해·절단되어 나일강에 버려졌다가 부활하며 두 세계(지상-명계)의 질서가 갈라지는 오시리스 신화의 핵심 대립 서사"
      }
    ],
    "relatedIds": [
      "duat",
      "ammit",
      "bennu",
      "set"
    ],
    "ready": true,
    "hidden": true,
    "red": {
      "image": "media/red/osiris.webp",
      "epigraph": "흩어진 육신이 스며들고서야 첫 싹이 돋았다.",
      "paragraphs": [
        "건조 지대 지하 석관실 보존 환경을 24시간 촬영하던 타임랩스 카메라가 수분 유입 경보 없이 일어난 기이한 생태 역전을 기록했다. 수천 년간 메말라 있던 석실 내벽과 붕대 조각 틈에서 검은 송진 수지가 거꾸로 솟아오르듯 번지더니, 불과 여섯 시간 만에 햇빛 한 줄기 없는 암흑 속에서 짙은 녹색 밀 싹과 이끼가 사방을 덮으며 모든 공기 센서가 산소 고갈 상태로 정지했다."
      ]
    },
    "blue": {
      "image": "media/blue/osiris.webp",
      "caption": "대영박물관 소장 《아니의 파피루스》(기원전 1250년경) 모사도 — 미라 붕대를 감고 녹색 피부·도리깨를 쥔 채 옥좌에 앉은 오시리스 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "오시리스(Osiris)는 고대 이집트 신화에서 죽음과 부활, 사후 세계 두아트의 심판, 그리고 곡식의 재생을 관장하는 최고위 신격 가운데 하나다.",
            "흰 미라 붕대에 몸을 감싸고 생명·비옥한 진흙을 상징하는 짙은 녹색 또는 검은색 피부를 한 채 아테프 왕관과 지팡이·도리깨를 쥔 모습으로 묘사된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "이집트어 표기 ‘우시르(Wsjr)’는 ‘강력한 자의 자리’ 또는 ‘눈을 빚는 자’ 등 여러 어원이 논의되며, 고왕국 제5왕조 〈피라미드 텍스트〉에 처음 등장해 본래 부시리스(델타)와 아비도스 지역에서 농경·장례 수호신으로 숭배됐다. 본래는 숨진 파라오만이 사후 오시리스와 하나가 되어 부활할 수 있었으나, 중왕국과 신왕국을 거치며 ‘모든 죽은 자가 심판을 통과해 오시리스가 된다’는 보편적 내세 구원 신앙으로 확장됐다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "신화에 따르면 한때 지상의 현명한 왕이었던 오시리스는 폭풍과 혼돈의 신이자 아우인 세트의 질투로 인해 관 속에 갇혀 나일강에 던져지고 시신이 열네 조각(혹은 열여섯 조각)으로 토막 나 이집트 전역에 흩어졌다. 아내 이시스와 네프티스가 흩어진 조각을 모아 아누비스와 함께 최초의 미라로 엮어 숨결을 불어넣자 다시 살아났고, 이후 아들 호루스에게 지상 왕권을 넘긴 채 영원한 명계의 왕이자 심판관이 되었다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "이집트 신화를 다루는 모든 문학·전시·게임의 핵심 축으로 기능하며, 《유희왕》 ‘오시리스의 천공룡’, 《에이지 오브 미쏠로지》, 《데스티니 2》 등에서 죽음을 넘어선 재생과 심판, 미라 제의의 정점을 상징하는 신격으로 끊임없이 재해석된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikisource — The Papyrus of Ani",
          "url": "https://en.wikisource.org/wiki/The_Papyrus_of_Ani"
        },
        {
          "label": "Wikipedia — Osiris",
          "url": "https://en.wikipedia.org/wiki/Osiris"
        },
        {
          "label": "위키백과 — 오시리스",
          "url": "https://ko.wikipedia.org/wiki/%EC%98%A4%EC%8B%9C%EB%A6%AC%EC%8A%A4"
        }
      ]
    }
  },
  {
    id: 'set',
    no: 146,
    nameKo: '세트',
    nameEn: 'SET',
    nameOrig: 'Set / Stḫ',
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '신격'],
    summary: '고대인들이 정체를 밝히지 못한 기괴한 짐승의 머리를 지니고, 불모의 사막과 붉은 모래폭풍·천둥과 혼돈을 부르면서도 한편으론 태양선 앞에서 아펩과 맞섰다는 신격.',
    culture: ['고대 이집트 상이집트 옴보스(나카다) 토착 신앙 및 헬리오폴리스 신화'],
    origin: {
      firstRecorded: '초기 왕조·고왕국(제2왕조 페리브센 왕명, 기원전 28세기) 및 〈피라미드 텍스트〉',
      culture: '고대 상이집트 사막 열풍·오아시스 수호 신앙과 왕권 투쟁의 이원화',
      spread: '이집트 전역(초기 왕권 수호신에서 제3중간기·말기 왕조 이후 순수 혼돈·악신으로 변화)',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'osiris', type: 'influenced_by', confidence: 'confirmed', note: '왕권을 빼앗고자 형 오시리스를 살해·절단하고 아들 호루스와 수십 년간 혈투를 벌이는 이집트 중앙 신화의 대립축' },
      { targetId: 'apep', type: 'influenced_by', confidence: 'confirmed', note: '매일 밤 태양신 라의 배 선두에서 어둠의 뱀 아펩을 창으로 막아 서던 수호자였으나 후대 아펩과 같은 혼돈·외적 파괴 세력으로 동일시됨' }
    ],
    relatedIds: ['osiris', 'apep'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/set.webp',
      epigraph: '붉은 모래 벽 뒤에서 천둥이 몰려왔다.',
      paragraphs: [
        '메마른 내륙 사막 태양광 단지를 감시하던 광각 보안 카메라에 전례 없는 수직 모래 회오리가 포착되었다. 전경의 깨진 모래 능선 너머로 붉은 황토 먼지가 수백 미터 높이의 검은 장벽처럼 솟구쳐 오르며 대낮 태양을 일식처럼 완전히 가려 버렸고, 소용돌이 중심부에서 내리치는 이상 방전 섬광이 주변 계측기 회로를 태워 붉은 정전기 노이즈만 남겼다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Nephthis_and_Seth-E_3374-IMG_8007-gradient.jpg
      image: 'media/blue/set.webp',
      caption: '루브르 박물관 소장(E 3374) 네프티스와 세트 석회암 부조상 — 아래로 굽은 긴 주둥이와 각진 두 귀를 지닌 정체불명의 세트 동물 도상 (CC BY-SA 3.0 fr)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '세트(Set 또는 세스 Seth)는 고대 이집트 신화에서 사막, 붉은 모래폭풍, 불모지, 혼돈과 외국 땅을 관장하는 복합적인 신격이다.',
            '아래로 휘어진 긴 주둥이와 끝이 평평하게 잘린 두 직립 귀를 지닌 미확인 ‘세트 동물(샤)’의 머리를 지녔으며, 형 오시리스를 죽인 적대자이자 태양선 선두에서 아펩을 창으로 막는 수호자라는 이중성을 띤다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '원어 ‘수테크(Sutekh)’ 또는 ‘세테크(Setekh)’는 상이집트 옴보스(나카다) 지역에서 유래했다. 초기 왕조(제2왕조 페리브센 파라오)와 제19왕조 라메세스 왕가 시절에는 호루스와 대등한 지위의 강력한 군사·왕권 수호신(‘세트 1세’ 등 왕명의 근간)으로 크게 숭배됐으나, 외세 침략과 분열기를 겪은 후기 왕조에 접어들며 사막 모래폭풍과 외적 침략을 상징하는 사악한 파괴신으로 이미지가 변모했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '질서와 생명(비옥한 검은 땅)을 상징하는 형 오시리스를 살해하고 그 아들 호루스와 80년에 걸친 왕권 다툼(호루스와 세트의 투쟁)을 벌인 붉은 사막의 적대자이자, 동시에 매일 밤 지하 세계를 통과하는 태양신 라의 배 가장 앞칸에 서서 아무도 못 막는 거대 뱀 아펩을 창으로 물리치는 유일한 수호자이기도 했다. 이 모순적 이중성은 자연의 파괴력 없이는 우주 질서도 지켜지지 않는다는 고대 이집트의 우주관을 보여 준다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '정체를 특정 동물로 단정 지을 수 없는 ‘세트 동물’ 머리의 이질적인 조형 덕분에 현대에는 《갓 오브 이집트》, 《문나이트》, 《스마이트》, 《퍼즐 앤 드래곤》 등에서 폭풍과 모래, 파괴적인 카리스마를 뿜어내는 사막의 마왕이나 다크 히어로로 널리 변주된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Set (deity)', url: 'https://en.wikipedia.org/wiki/Set_(deity)' },
        { label: '위키백과 — 세트', url: 'https://ko.wikipedia.org/wiki/%EC%84%B8%ED%8A%B8_(%EC%8B%A0%ED%99%94)' },
        { label: 'Wikimedia Commons — 루브르 박물관 네프티스와 세트 석상(E 3374)', url: 'https://commons.wikimedia.org/wiki/File:Nephthis_and_Seth-E_3374-IMG_8007-gradient.jpg' }
      ]
    }
  },
  {
    id: 'surtr',
    no: 147,
    nameKo: '수르트',
    nameEn: 'SURTR',
    nameOrig: 'Surtr',
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '거인'],
    summary: '태초부터 남방의 불꽃 세계 무스펠스하임을 지키다가 라그나로크가 도래하면 불타는 검을 휘두르며 아홉 세계를 거대한 화염 속에 불태운다는 종말의 불 거인.',
    culture: ['북유럽(노르드) 신화 《고 에다》〈무녀의 예언〉·《산문 에다》'],
    origin: {
      firstRecorded: '10세기 《무녀의 예언(Völuspá)》 52연·〈바프스루드니르가 말하기를〉 및 《산문 에다》',
      culture: '아이슬란드·북대서양의 화산 폭발(용암·화산재)·지열 활동과 라그나로크 종말관의 결합',
      spread: '아이슬란드(수르트셸리르 용암 동굴·쉬르트세위 화산섬) 및 스칸디나비아 전역',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'fimbulwinter', type: 'influenced_by', confidence: 'confirmed', note: '라그나로크 종말 서사에서 3년간 계속되는 대혹한 핌불베트르가 끝나는 시점에 세상을 통째로 불태우는 정반대 종말 열기 재앙' },
      { targetId: 'bifrost', type: 'influenced_by', confidence: 'confirmed', note: '《산문 에다》에서 수르트가 무스펠의 아들들을 이끌고 진군하여 말굽으로 무지개 다리 비프로스트를 무너뜨리는 서사' }
    ],
    relatedIds: ['fimbulwinter', 'bifrost'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/surtr.webp',
      epigraph: '칼끝을 따라 불기둥이 솟자 산이 흘러내렸다.',
      paragraphs: [
        '고위도 빙하 경계 화산 열곡을 감시하던 무인 화산 감시 카메라가 한밤중 폭설을 뚫고 터져 나온 이상 발열을 기록했다. 전경의 눈 덮인 암석 능선 뒤로는 마그마 분출 조짐조차 없던 마른 하늘 아래에 거대한 수직 화염 장벽과 검은 화산재 기둥이 지평선을 가로지르며 솟아 있었고, 방사열 파동이 렌즈 앞쪽 현무암 노두를 유리질로 녹이며 화면이 하얗게 소실되었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:The_giant_with_the_flaming_sword_by_Dollman.jpg (Public domain)
      image: 'media/blue/surtr.webp',
      caption: '존 찰스 돌먼 〈불타는 검을 든 거인(수르트)〉(1909년 《노르드 신화》 수록 삽화) — 라그나로크의 불길을 일으키는 수르트 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '수르트(Surtr)는 북유럽 신화의 우주 창조 이전부터 남방의 불꽃 세계 무스펠스하임 경계를 지키는 태초의 불의 거인(엘드요툰)이다.',
            '검게 그을린 거구에 태양보다 밝게 타오르는 거대한 검을 쥐고 서 있으며, 라그나로크가 시작되면 무스펠의 군세를 이끌고 진군해 아홉 세계를 거대한 화염 속에 불태운다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 노르드어 ‘수르트르(Surtr)’는 ‘검은 자(Black)’ 또는 ‘검게 그을린 자(The Swart One)’를 뜻한다. 현대 학자들은 아이슬란드인들에게 공포의 대상이었던 거대한 화산 폭발(용암류가 빙하와 얽히고 하늘을 검붉은 재로 뒤덮던 라키·헤클라 화산 분출 경험)이 태초의 불 세계 수르트 신화 형성과 묘사에 결정적 영감을 주었다고 해석한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《산문 에다》에 따르면 수르트가 말들을 몰고 진군할 때 하늘이 갈라지고 무지개 다리 비프로스트가 발굽 아래 무너져 내린다. 최후의 전장 비그리드 벌판에서는 자신의 밝은 칼을 잃은 풍요의 신 프레이르와 맞붙어 그를 쓰러뜨린 뒤, 온 세계에 불을 던져 대지를 불사르고 바다 속으로 가라앉게 만든다. 아이슬란드에서는 오늘날에도 가장 긴 용암 동굴을 ‘수르트셸리르(수르트의 동굴)’라 부르며, 1963년 해저 화산으로 새로 솟은 화산섬에도 ‘쉬르트세위(수르트의 섬)’라는 이름을 붙였다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '영화 《토르: 라그나로크》에서 아스가르드를 파멸시키는 결정적 화염 거인 ‘수르트(Surtur)’로 압도적인 존재감을 보였고, 《명일방주》 ‘수르트’, 《갓 오브 워 라그나로크》, 《신화전》 등지에서 종말의 불과 붉은 검을 상징하는 최강 보스·캐릭터로 널리 변주된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — The Prose Edda (Gylfaginning)', url: 'https://en.wikisource.org/wiki/The_Prose_Edda_(1916_translation_by_Arthur_Gilchrist_Brodeur)/Gylfaginning' },
        { label: 'Wikipedia — Surtr', url: 'https://en.wikipedia.org/wiki/Surtr' },
        { label: '위키백과 — 수르트', url: 'https://ko.wikipedia.org/wiki/%EC%88%98%EB%A5%B4%ED%8A%B8' }
      ]
    }
  },
  {
    id: 'hecate',
    no: 148,
    nameKo: '헤카테',
    nameEn: 'HECATE',
    nameOrig: 'Hecate / Ἑκάτη',
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '신격', '유령'],
    summary: '길 세 갈래가 만나는 한밤중 삼거리에서 두 개의 횃불과 세 몸·세 머리로 나타나 유령과 짖는 개 떼를 거느린다는 주술·경계·어둠의 여신.',
    culture: ['고대 아나톨리아(카리아)·그리스 삼거리 제의 및 고전 문학(호메로스 찬가·헤시오도스·《아르고나우티카》)'],
    origin: {
      firstRecorded: '기원전 8~7세기 헤시오도스 《신통기》 411~452행 및 〈데메테르 호메로스 찬가〉',
      culture: '소아시아 카리아 지역의 수호 여신과 그리스의 삼거리(트리비아)·문턱·망자 제의의 융합',
      spread: '그리스 폴리스 전역 문 앞·교차로 ‘헤카테이온’ 성소 및 로마·근대 오컬트 전반',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'medusa', type: 'influenced_by', confidence: 'confirmed', note: '고대 그리스 밤과 저승·주술·문턱 공포 도상에서 뱀·횃불·검은 개를 동반하는 기괴한 여신 및 괴수 제의 계보를 공유함' }
    ],
    relatedIds: ['medusa'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/hecate.webp',
      epigraph: '그믐밤 세 갈래 길에 검은 개들이 짖었다.',
      paragraphs: [
        "교외 Y자 삼거리 상공을 비추던 야간 방범 카메라에 원인 불명의 광학 왜곡이 기록되었다. 오직 북쪽 모퉁이의 낡은 가로등 하나만 켜져 있는데도 중앙 교통 표지판의 긴 그림자가 정확히 서로 120도를 이루는 세 갈래로 갈라져 세 길로 뻗어 나갔으며, 안개 낀 도로 가장자리 어둠 속에서는 수십 마리의 들개가 허공 한 점을 둘러싼 채 일제히 입을 벌린 모습이 잡혔다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Relief_triplicate_Hekate_marble,_Hadrian_clasicism,_Prague_Kinsky,_NM-H10_4742,_140995.jpg (CC BY-SA 3.0)
      image: 'media/blue/hecate.webp',
      caption: '로마 하드리아누스 시기 제작 삼면(트리플) 헤카테 대리석 부조(프라하 킨스키 궁 소장, NM-H10 4742) — 세 갈래 길을 비추는 횃불과 세 여신상 (CC BY-SA 3.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '헤카테(Hecate)는 고대 그리스와 로마 신화에서 세 갈래 교차로(삼거리), 문턱, 달빛, 유령, 그리고 마법과 주술을 관장하는 여신이다.',
            '기원전 5세기 이후 등을 맞댄 세 몸·세 머리로 사방을 응시하며 두 손에 횃불·열쇠·뱀을 든 삼면 여신 도상으로 정착해, 한밤중 삼거리에서 유령과 짖는 개 떼를 거느린다고 전해졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '어원은 확실치 않으나 아폴론의 별칭 ‘헤카토스(원거리에서 쏘는 자)’의 여성형 또는 ‘뜻대로 이루는 자’, 혹은 아나톨리아 남서부 카리아(지금의 라기나 신전 등) 지역의 고대 토착 모신에서 유래했다는 학설이 유력하다. 로마에서는 ‘세 길의 여신’을 뜻하는 ‘트리비아(Trivia)’로 불렸는데, 오늘날 ‘사소한 잡학’을 가리키는 영어 단어 트리비아(trivia)도 원래 세 갈래 길모퉁이에서 나누던 이야기에서 나왔다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '〈데메테르 찬가〉에서 페르세포네가 하데스에게 납치되자 횃불을 들고 지하를 비추며 데메테르를 도운 뒤 저승과 이승 사이의 영원한 안내자가 되었다. 고대 그리스인들은 매달 그믐날 밤 집 앞 문턱이나 세 갈래 교차로에 달걀·치즈·마늘·생선 등으로 차린 ‘헤카테의 저녁 식사’를 바쳐 떠도는 원혼을 달랬으며, 한밤중 아무 이유 없이 개들이 한 방향을 보고 짖으면 헤카테가 유령과 함께 지나가는 징조로 여겼다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '셰익스피어의 《맥베스》에서 마녀들의 수장으로 등장한 이래 서구 위카(신이교)·오컬트 전통에서 세 겹의 달(초승달·보름달·그믐달)을 상징하는 핵심 신격으로 숭배받으며, 최근에는 《하데스 II》의 주연급 스승 신격, 《퍼시 잭슨》 시리즈 등 수많은 판타지와 대중문화에서 밤과 마법의 대여신으로 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — Theogony (Hesiod)', url: 'https://en.wikisource.org/wiki/Theogony' },
        { label: 'Wikipedia — Hecate', url: 'https://en.wikipedia.org/wiki/Hecate' },
        { label: '위키백과 — 헤카테', url: 'https://ko.wikipedia.org/wiki/%ED%97%A4%EC%B9%B4%ED%85%8C' }
      ]
    }
  },
  {
    "id": "kali",
    "no": 149,
    "nameKo": "칼리",
    "nameEn": "KALI",
    "nameOrig": "Kali / काली",
    "region": "south-asia",
    "regionLabel": "INDIA",
    "caseType": "entity",
    "tags": [
      "인도",
      "신격",
      "언데드"
    ],
    "summary": "검푸른 피부에 잘린 악마의 머리와 해골 목걸이를 걸고 긴 붉은 혀를 내밀어, 시간의 흐름과 끝없는 환생의 에고를 삼키고 소멸시키는 파괴와 해방의 여신.",
    "culture": [
      "인도 힌두교 샤크티파(《데비 마하트먀》)·탄트라 및 벵골 숭배 전통"
    ],
    "origin": {
      "firstRecorded": "서기 6세기경 《마르칸데야 푸라나》 속 〈데비 마하트먀(여신 찬가)〉",
      "culture": "고대 인도의 ‘시간(칼라)’ 개념과 전장의 여신 두르가 분노에서 솟은 파괴·재생 신앙",
      "spread": "벵골(콜카타 칼리가트)·인도 전역·네팔 및 탄트라 불교권(크로드하 칼리 계통)",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "rakshasa",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "《데비 마하트먀》에서 아수라·락샤사(나찰) 무리와 피가 땅에 닿을 때마다 분열하는 악마 락타비자의 피를 전부 마셔 정화하는 서사 공유"
      }
    ],
    "relatedIds": [
      "rakshasa"
    ],
    "ready": true,
    "hidden": true,
    "red": {
      "image": "media/red/kali.webp",
      "epigraph": "발걸음이 빨라지자 피 묻은 땅의 시간이 멎었다.",
      "paragraphs": [
        "인적이 끊긴 석조 사당 내실 천장의 보안 카메라가 정시 이후 원인 불명의 데이터 손상을 일으켰다. 깨진 봉헌 접시 너머 제단 좌대 위에서 붉은 채도 노이즈가 검은 연기처럼 소용돌이치며 화면 구석의 시간 표시가 거꾸로 11초 역행했고, 석회암 바닥 틈새에서 진붉은 액체 얼룩이 사방으로 번지는 장면 뒤로 녹화가 끊겼다."
      ]
    },
    "blue": {
      "image": "media/blue/kali.webp",
      "caption": "인도 근대 거장 라자 라비 바르마의 석판화 〈여신 칼리(Kali)〉(19세기 말) — 해골 목걸이와 잘린 머리·시바 위에 선 모습 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "칼리(Kālī)는 힌두교에서 파괴와 시간의 순환, 그리고 무지와 에고로부터의 해방을 관장하는 가장 격렬하고 두려운 여신이다.",
            "검푸른 피부에 헝클어진 머리, 잘린 손 허리띠와 50여 개의 해골 목걸이, 피 묻은 도끼·칼과 잘린 악마 머리를 든 여러 팔을 지니고 붉은 혀를 길게 내민 파격적인 도상으로 그려진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "산스크리트어 ‘칼리(काली)’는 ‘검은 자’이자 동시에 ‘시간(칼라 Kāla)’과 ‘죽음’의 여성형에서 유래했다. 모든 색깔을 집어삼켜 하나로 녹이는 흑암(무한)처럼, 세상의 모든 물질과 시간이 결국 돌아가야 할 궁극적 원천이라는 의미를 담고 있다. 《마르칸데야 푸라나》에서 전사의 여신 두르가가 아수라 군단과 맞서다 극도로 분노했을 때 이마(눈썹 사이)에서 검은 형상으로 뛰쳐나와 탄생했다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "피가 땅에 한 방울 떨어질 때마다 똑같은 분신이 수천 마리로 복제되던 악마 락타비자를 상대할 때, 칼리는 그 거대한 혀를 대지 위에 길게 내밀어 떨어지는 핏방울을 땅에 닿기 전 모조리 핥아 먹음으로써 마물을 소멸시켰다. 이후 승리의 환희에 취해 대지를 파괴할 듯 춤을 추자 남편 시바가 그녀의 발밑에 스스로 드러누웠고, 남편의 가슴을 밟은 것을 깨달은 칼리가 부끄러움과 놀람으로 혀를 길게 내민 채 멈춰 섰다는 일화는 수많은 성화 도상의 핵심이 되었다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "파격적인 파괴 여신 이미지 때문에 1984년 영화 《인디아나 존스: 마궁의 사원》 등에서 다크 오컬트 제의의 상징으로 널리 알려졌으나, 힌두 신학과 인도 현대 문학·게임(《스마이트》, 《페이트》, 《진 여신전생》)에서는 ‘시간의 섭리와 재생을 위해 낡은 세계를 베어 내는 어머니 여신’이라는 본래 신학적 층위도 함께 다뤄진다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Kali",
          "url": "https://en.wikipedia.org/wiki/Kali"
        },
        {
          "label": "위키백과 — 칼리",
          "url": "https://ko.wikipedia.org/wiki/%EC%B9%BC%EB%A6%AC"
        },
        {
          "label": "Wikimedia Commons — 라자 라비 바르마 〈여신 칼리〉 석판화(Public Domain)",
          "url": "https://commons.wikimedia.org/wiki/File:Kali_by_Raja_Ravi_Varma.jpg"
        }
      ]
    }
  },
  {
    id: 'tezcatlipoca',
    no: 150,
    nameKo: '테스카틀리포카',
    nameEn: 'TEZCATLIPOCA',
    nameOrig: 'Tezcatlipoca',
    region: 'americas',
    regionLabel: 'MESOAMERICA',
    caseType: 'entity',
    tags: ['아메리카', '신격', '변신'],
    summary: '오른발 대신 연기 나는 검은 흑요석 거울을 달고 밤하늘과 별자리, 재규어, 그리고 왕조와 시대의 운명을 뒤바꾸는 불화를 지배하는 아즈텍의 주신.',
    culture: ['메소아메리카 아즈텍·톨텍 신화 및 《코덱스 보르기아》·《피렌체 코덱스》'],
    origin: {
      firstRecorded: '후기 고전·후고전기 《코덱스 보르기아》(15~16세기) 및 사아군 《피렌체 코덱스》 제1권',
      culture: '메소아메리카의 화산 유리 흑요석 거울 점복 의식과 밤하늘 북두칠성(재규어·다리를 잃은 하늘) 관찰',
      spread: '중앙멕시코 텍스코코·테노치티틀란을 중심으로 메소아메리카 전역 숭배',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'smoking-mirror', type: 'origin', confidence: 'confirmed', note: '‘연기 나는 거울’이라는 이름 자체가 테스카틀리포카의 잘린 오른발을 대신하는 흑요석 점복 거울이자 신격 현현의 본질' },
      { targetId: 'quetzalcoatl', type: 'influenced_by', confidence: 'confirmed', note: '아즈텍 창조 신화에서 다섯 번의 세계(태양)를 창조하고 파괴하며 대립과 합력을 반복하는 검은/흰 숙명의 쌍신' },
      { targetId: 'tzitzimime', type: 'influenced_by', confidence: 'confirmed', note: '밤하늘과 일식·종말의 어둠을 지배하는 테스카틀리포카와 태양 붕괴 시 하강하는 별 마물 치치미메의 아즈텍 어둠 신학 공유' }
    ],
    relatedIds: ['smoking-mirror', 'quetzalcoatl', 'tzitzimime'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/tezcatlipoca.webp',
      epigraph: '흑요석 연기가 밤의 운명을 뒤바꿔 놓았다.',
      paragraphs: [
        '고대 계단식 석조 광장 폐쇄 구역을 감시하던 야간 적외선 보안 CCTV가 불씨나 산불 징후가 전혀 없는 심야의 기이한 흔적을 기록했다. 습한 밤안개 너머 돌계단 꼭대기에는 빛을 빨아들이듯 짙고 무거운 검은 연기 기둥이 수직으로 솟아 흩어지지 않고 있었으며, 그 연기 아래 바위 표면 위로 큼지막한 고양이과 맹수의 검은 발자국 흔적이 한 걸음씩 이어지다 사라졌다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Codex_Borgia_page_17.jpg
      image: 'media/blue/tezcatlipoca.webp',
      caption: '아즈텍 필사본 《코덱스 보르기아》 제17엽에 그려진 검은 테스카틀리포카 — 가슴과 잘린 발 자리의 연기 나는 거울 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '테스카틀리포카(Tezcatlipoca)는 아즈텍 판테온에서 운명, 밤하늘, 어둠, 불화, 마법과 점복을 다스리는 가장 막강한 창조신 중 하나다.',
            '얼굴 가로로 칠해진 두 줄의 검은·노란 줄무늬와 재규어의 반점, 그리고 괴수 시파크틀리에게 물어뜯긴 오른발 대신 붙어 있는 둥근 ‘연기 나는 흑요석 거울’을 상징적 외형으로 지닌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '나와틀어 ‘테스카틀리포카’는 문자 그대로 ‘연기 나는 거울(Smoking Mirror)’을 뜻한다. 고대 메소아메리카의 무당과 통치자들은 칠흑 같은 화산 유리 흑요석을 둥글게 갈아 만든 검은 거울 면을 응시하며 신탁과 미래의 길흉을 읽었는데, 이 거울 표면에 스치는 어른거리는 그림자와 짙은 향불 연기가 곧 모든 인간사를 꿰뚫어 보는 이 보이지 않는 신 ‘모이오코야니(제 뜻대로 행하는 자)’의 시선으로 여겨졌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '아즈텍 〈다섯 태양의 신화〉에서 테스카틀리포카는 최초의 태양이 되었으나 케찰코아틀의 타격을 받고 물에 떨어져 거대한 재규어(밤하늘의 북두칠성)로 변해 첫 인류를 집어삼켰다. 이후에도 케찰코아틀과 협력해 거대 악어 괴수 시파크틀리를 찢어 땅을 창조하면서 자신의 오른발을 미끼로 내주어 잃었으며, 마침내 톨텍의 번영을 질투해 병약한 노인으로 변장하고 케찰코아틀에게 독주 풀케를 먹여 몰락시키는 냉혹한 운명의 조종자로 활약했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '‘보이지 않는 밤의 주시자’와 ‘재규어·흑요석 거울·전쟁과 속임수’라는 입체적인 매력 덕분에 아즈텍 문화를 다룬 역사 매체는 물론 《페이트/그랜드 오더》의 이부(異聞) 관위 신격, 《문명》·《스마이트》 등 게임에서 냉철하면서도 예측 불가능한 어둠의 신으로 폭넓게 재해석된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Tezcatlipoca', url: 'https://en.wikipedia.org/wiki/Tezcatlipoca' },
        { label: '위키백과 — 테스카틀리포카', url: 'https://ko.wikipedia.org/wiki/%ED%85%8C%EC%8A%A4%EC%B9%B4%ED%8B%80%EB%A6%AC%ED%8F%AC%EC%B9%B4' },
        { label: 'Wikimedia Commons — 《코덱스 보르기아》 제17엽 테스카틀리포카(Public Domain)', url: 'https://commons.wikimedia.org/wiki/File:Codex_Borgia_page_17.jpg' }
      ]
    }
  },
  {
    id: 'dullahan',
    no: 151,
    nameKo: '듀라한',
    nameEn: 'DULLAHAN',
    nameOrig: 'Dullahan / Gan Ceann',
    aliases: ['둘라한', '둘러한', '간 켄', 'Gan Ceann', 'Headless Rider'],
    region: 'europe',
    regionLabel: 'IRELAND',
    caseType: 'entity',
    tags: ['유럽', '정령', '유령', '괴담'],
    summary: '잘린 자신의 머리를 옆구리에 낀 채 목 없는 검은 군마를 몰고 밤길을 질주하며, 멈춰 서서 이름을 부르는 자의 죽음을 고지한다는 아일랜드의 요정.',
    culture: ['아일랜드 게일(켈트) 민속 아오스 시(Aos Sí) 및 죽음의 마차(코이슈터 보하르) 전승'],
    origin: {
      firstRecorded: '19세기 토머스 크로프턴 크로커 《남아일랜드 요정 전설과 전통》(1825·1834) 및 아일랜드 구전 민속',
      culture: '고대 켈트족의 수급(머리) 신앙·크롬 두브(Crom Dubh) 풍습과 아일랜드 죽음 예고 요정 민담',
      spread: '아일랜드 전역(슬라이고·다운주 등)에서 북미·유럽 목 없는 기사 설화 전반으로 확산',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'banshee', type: 'influenced_by', confidence: 'confirmed', note: '아일랜드 민속에서 죽음이 임박한 개인이나 가문 앞에 밤중에 나타나 죽음을 고지하는 요정(아오스 시) 계보를 공유함' }
    ],
    relatedIds: ['banshee'],
    ready: true,
    red: {
      image: 'media/red/dullahan.webp',
      epigraph: '목 없는 기수가 이름을 부른 집은 그 밤 숨이 멎었다.',
      paragraphs: [
        "비 내리는 시골길에 시동이 꺼진 채 멈춘 차량에서 운전자가 외상 없이 숨진 채 발견됐다. 급제동도, 충돌 자국도 없었다.",
        "복원된 블랙박스엔 와이퍼가 빗물을 밀어낸 찰나, 갓길에 멈춰 선 채 검은 외투 위로 목이 빈 기수가 고삐를 쥔 장면이 찍혀 있었다. 안장 옆 녹색 빛과 함께 운전자의 이름이 불린 직후, 영상이 꺼졌다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Croker(1834)Fairy_Legends_p0239-dullahan.jpg (Public domain)
      image: 'media/blue/dullahan.webp',
      caption: '토머스 크로프턴 크로커 《남아일랜드 요정 전설과 전통》(1834, p.239) 수록 목판 삽화 — 목 없는 말과 기수, 공중에 뜬 두상 묘사 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '듀라한(Dullahan, 아일랜드어 별칭 ‘간 켄 Gan Ceann’)은 아일랜드 민속에서 밤길을 질주하며 죽음을 고지하는 가장 두려운 요정(아오스 시)이자 사자다.',
            '자신의 잘린 인광빛 머리를 옆구리나 안장에 낀 채 불꽃을 뿜는 검은 군마나 소리 없는 죽음의 마차를 몰고 달리며, 인간 척추뼈 채찍을 휘두르고 멈춰 서서 누군가의 이름을 부르면 그 사람이 죽음을 맞지만 순금 앞에서는 도망친다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '명칭 ‘둘러한/듀라한(Dullahan)’은 아일랜드어 ‘두브(dubh·어두운, 검은)’와 연관되거나 고대 아일랜드어 ‘간 켄(머리가 없는 자)’에서 유래했다. 일부 민속학자들은 이를 기독교 전래 이전 아일랜드의 수확·제사 신격 ‘크롬 두브(Crom Dubh)’에게 바치던 인신공양 기억의 잔재로 해석하며, 1825~1834년 토머스 크로프턴 크로커의 민속집에 목판 삽화와 함께 수록되며 서구권에 널리 알려졌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '전승 속 듀라한이 품에 든 머리는 곰팡이 핀 치즈처럼 창백하고 기분 나쁜 인광을 내며, 귀까지 찢어진 입과 파리처럼 이리저리 굴러가는 두 눈을 지녔다. 인간의 척추 뼈로 만든 채찍을 휘두르며 지나갈 때 아무리 굳게 잠긴 대문이라도 저절로 열리고, 우연히 그 모습을 훔쳐본 이의 얼굴에는 피 한 대야를 끼얹거나 채찍으로 눈을 멀게 만든다. 말이 걸음을 멈추고 그가 특정인의 이름을 부르면 그 사람은 즉시 목숨을 잃으나, 유독 **순금(황금)**을 극도로 무서워해 작은 금핀이나 금반지 하나만 내밀어도 달아난다고 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '워싱턴 어빙의 소설 《슬리피 할로우의 전설》에 등장하는 목 없는 기수와 나란히 서구권 ‘목 없는 기사’ 원형의 양대 산맥을 이룬다. 현대에는 소설·애니메이션 《듀라라라!!》의 세르티 스툴루손, 《던전앤드래곤》, 《캐슬바니아》 등 수많은 판타지와 게임에서 목 없는 흑기사 캐릭터로 재해석된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Dullahan', url: 'https://en.wikipedia.org/wiki/Dullahan' },
        { label: '위키백과 — 둘러한', url: 'https://ko.wikipedia.org/wiki/%EB%91%98%EB%9F%AC%ED%95%9C' },
        { label: 'Wikimedia Commons — 크로커 《남아일랜드 요정 전설》(1834) 듀라한 삽화', url: 'https://commons.wikimedia.org/wiki/File:Croker(1834)Fairy_Legends_p0239-dullahan.jpg' }
      ]
    }
  },
  {
    id: 'troll',
    no: 152,
    nameKo: '트롤',
    nameEn: 'TROLL',
    nameOrig: 'Troll / Trǫll',
    aliases: ['베르그트롤', '요툰', 'Bergtroll', 'Jötunn'],
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '거인', '정령'],
    summary: '노르딕 숲과 바위산 동굴에 숨어 살며 괴력과 투박한 거구를 지녔으나 햇빛을 받으면 순식간에 돌로 굳어 버린다는 스칸디나비아의 야성적 괴수.',
    culture: ['스칸디나비아(노르웨이·스웨덴·덴마크) 민간 설화 및 고대 노르드 전승'],
    origin: {
      firstRecorded: '13세기 스노리 《산문 에다》·고대 노르드 사가 및 19세기 아스비외른센·모에 《노르웨이 민담집》',
      culture: '고대 노르드 신화의 거인(요툰)·마적 존재 개념이 스칸디나비아 기독교화 이후 산악·삼림 괴물로 민속화됨',
      spread: '노르웨이·스웨덴·덴마크·아이슬란드 전역에서 유럽·영미 판타지 괴수 원형으로 확산',
      certainty: 'confirmed'
    },
    relations: [
      {
        targetId: 'huldra',
        type: 'influenced_by',
        confidence: 'confirmed',
        note: '동일 스칸디나비아 산림 민간 전승에서 깊은 숲과 바위산에 살며 인간을 유혹하거나 시험하는 자연 정령 계보를 공유함'
      }
    ],
    relatedIds: ['huldra'],
    ready: true,
    red: {
      image: 'media/red/troll.webp',
      epigraph: '첫 햇살이 닿자 거대한 발소리도 바위처럼 굳었다.',
      paragraphs: [
        '[운전자 신고] 새벽 안개 속 임도 왼편 능선 위에서 소나무가 돋은 거대한 바위 형체가 걸어 내려오는 것을 보았다. 전조등을 켜고 멈추자 능선 끝에서 그대로 굳었다.',
        '[현장 재확인] 해당 지점은 고정된 화강암 노두로 특이사항 없음. 다만 전년도 항공 측량 도면 대비 암반 위치가 남쪽으로 14미터 어긋나 있어 도면 오기로 수정 요청함.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Theodor_Kittelsen_-_Forest_Troll_-_NG.K%26H.B.03222_-_National_Museum_of_Art,_Architecture_and_Design.jpg (Public domain)
      image: 'media/blue/troll.webp',
      caption: '테오도르 키텔센 〈숲의 트롤(Skogtroll)〉(1906) 수채·목탄화 — 노르웨이 국립미술건축디자인박물관 소장 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '트롤(Troll)은 스칸디나비아와 북유럽 민간 신앙에서 바위산·깊은 숲·동굴·다리 밑에 거주하는 거칠고 위압적인 초자연 존재다.',
            '산만한 산악 거인부터 인간 체구까지 크기가 다양하며, 매부리코와 이끼 낀 거친 피부, 긴 꼬리와 괴력을 지녔으나 어수룩하고 햇빛을 받으면 그 자리에서 돌로 굳어 버리는 치명적 약점을 지닌 것으로 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 노르드어 ‘트롤(Trǫll)’은 본래 초자연적 마법·괴력을 행사하는 이질적 존재나 거인(요툰·투르스)을 두루 가리키는 포괄적 단어였다. 이후 중세 스칸디나비아 기독교화 과정에서 이교 신화의 거인들이 교회의 종소리를 싫어하고 인간 농가와 격리된 황야에 숨어 사는 민속 괴수로 재편되었고, 19세기 아스비외른센·모에의 민담 채록과 테오도르 키텔센의 삽화가 오늘날의 전형적 도상을 확립했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '노르웨이·스웨덴 민담 속 트롤은 인간 아이를 훔쳐 자기 아이와 바꿔치기하거나(체인질링) 재물을 숨긴 바위 굴 속에 틀어박히지만, 덩치에 비해 어수룩해 영리한 인간에게 속아 넘어가는 일이 잦다. 가장 유명한 약점은 **태양빛(햇살)**으로, 해가 뜨기 전 동굴로 돌아가지 못하면 그 자리에서 돌바위나 바위산으로 석화하며, 북유럽의 기암괴석 지형에는 이 같은 트롤의 전설이 숱하게 붙어 있다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            'J.R.R. 톨킨의 《호빗》과 《반지의 제왕》을 기점으로 ‘햇빛에 돌로 변하는 거대 괴물’ 설정이 현대 판타지의 표준 규범이 되었고, 《던전앤드래곤》과 《워크래프트》 등에서는 상처를 순식간에 재생하거나 부족 문화를 이룬 전투 종족으로 분화했다. 노르웨이 영화 《트롤 헌터》(2010)와 《트롤의 습격》(2022) 역시 페이크 다큐멘터리·재난물 문법으로 트롤 민속을 계승했다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Troll', url: 'https://en.wikipedia.org/wiki/Troll' },
        { label: 'Wikimedia Commons — 테오도르 키텔센 〈숲의 트롤〉(1906)', url: 'https://commons.wikimedia.org/wiki/File:Theodor_Kittelsen_-_Forest_Troll_-_NG.K%26H.B.03222_-_National_Museum_of_Art,_Architecture_and_Design.jpg' }
      ]
    }
  },
  {
    id: 'mara',
    no: 153,
    nameKo: '마라',
    nameEn: 'MARA',
    nameOrig: 'Mara / Mare',
    aliases: ['마레', '메어', '나이트메어', 'Mare', 'Nightmare'],
    region: 'nordic',
    regionLabel: 'SCANDINAVIA',
    caseType: 'entity',
    tags: ['북유럽', '유령', '악마', '괴담'],
    summary: '밤마다 잠든 인간이나 가축의 가슴 위에 올라타 짓누르며 숨 막히는 가위눌림과 질식, 악몽을 불러일으킨다는 북유럽·게르만 민속의 야간 영체.',
    culture: ['북유럽(스칸디나비아) 및 게르만·영미·슬라브 가위눌림 민속'],
    origin: {
      firstRecorded: '13세기 스노리 《윙글링가 사가》 13장(반란디 왕 질식사) 및 고대 영어·독일 의학·민속 기록',
      culture: '수면 마비(가위눌림) 현상과 야간 질식 공포를 흉악한 영체의 압박으로 의인화한 게르만·북유럽 전승',
      spread: '스칸디나비아(마라)·영미권(나이트메어)·독일(알프/마르)·슬라브(마라/키키모라) 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/mara.webp',
      epigraph: '새벽마다 가슴이 짓눌리는 건 정말 수면 마비뿐인가?',
      paragraphs: [
        '[수면다원검사 소견] 흉부 압박감과 호흡 곤란을 호소하나 심폐 이상 없음. 전형적인 스트레스성 가위눌림으로 판정.',
        '환자가 다음 날 제출한 침실 야간 촬영 컷에는, 꼼짝 못 하는 이불 위 가슴 한가운데 젖은 머리카락을 늘어뜨린 앙상한 몸체가 웅크려 올라앉아 있었다. 의사는 사진을 보지 않고 수면제 처방만 늘렸다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:John_Henry_Fuseli_-_The_Nightmare.JPG (Public domain)
      image: 'media/blue/mara.webp',
      caption: '요한 하인리히 퓌슬리 〈악몽(The Nightmare)〉(1781) 유화 — 디트로이트 미술관 소장 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '마라(Mara) 또는 마레(Mare)는 스칸디나비아와 게르만 민속에서 밤사이 잠든 인간이나 가축의 가슴 위에 올라타 숨을 막고 악몽을 꾸게 만드는 악령적 존재다. 영어 ‘나이트메어(Nightmare)’의 어원이 된 수면 공포의 원형이다.',
            '열쇠 구멍이나 지붕 틈새로 스며들 만큼 형태가 가변적인 야간 영체로, 잠든 이의 가슴을 짓눌러 질식과 가위눌림을 일으키거나 마구간 말의 갈기를 엉키게 만들며 쇠붙이나 오망성 문양으로 물리칠 수 있다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '원시 게르만어 ‘*marōn’에서 갈라진 고대 노르드어 ‘마라(mara)’는 13세기 아이슬란드 문헌 《윙글링가 사가》에서 스웨덴의 왕 반란디를 잠결에 밟아 질식사시킨 초자연 존재로 일찍이 기록되었다. 어원적으로는 ‘짓누르다, 부수다’라는 인도유럽어 어근과 연결되며, 현대 수면의학에서 REM 수면 중 각성으로 발생하는 **수면 마비(가위눌림)** 증상을 고대인이 외부 영체의 물리적 압박으로 해석한 데서 비롯됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '전승 속 마라는 쇠로 된 거울이나 열쇠 구멍, 지붕 틈새로도 스며들며 잠든 인간뿐 아니라 외양간 말의 갈기를 엉키게 만들고 숨을 헐떡이게 했다고 전해진다. 마라를 막기 위해 침대 머리맡에 강철 칼·가위·뒤집은 신발을 두거나 오망성(마라의 발자국, Marenfuß)을 문틀에 새기는 민간 주술이 널리 행해졌다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '요한 하인리히 퓌슬리의 1781년 명화 〈악몽〉이 잠든 여인의 가슴에 웅크린 임프(마라)와 말의 머리를 시각화하면서 서구 낭만주의와 고딕 호러의 대표 도상으로 각인됐다. 현대 공포 영화 《더 나이트메어》나 게임 《더 위쳐》·《엘더스크롤》 등에서도 수면 마비와 정신 침투를 상징하는 야간 악령으로 빈번히 차용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Mare (folklore)', url: 'https://en.wikipedia.org/wiki/Mare_(folklore)' },
        { label: 'Wikipedia — The Nightmare', url: 'https://en.wikipedia.org/wiki/The_Nightmare' },
        { label: 'Wikimedia Commons — 퓌슬리 〈악몽〉(1781)', url: 'https://commons.wikimedia.org/wiki/File:John_Henry_Fuseli_-_The_Nightmare.JPG' }
      ]
    }
  },
  {
    id: 'bai-ze',
    no: 154,
    nameKo: '백택',
    nameEn: 'BAI ZE',
    nameOrig: 'Bai Ze / 白澤',
    aliases: ['하쿠타쿠', '백택도', 'Hakutaku', 'Baize'],
    region: 'east-asia',
    regionLabel: 'EAST ASIA',
    caseType: 'entity',
    tags: ['중국', '일본', '괴수'],
    summary: '동해 바닷가에서 황제를 만나 천하 1만 1,520종 귀신의 이름과 물리치는 법을 일러주었다고 전해지는, 인간의 말을 이해하는 동아시아의 신성한 상서(祥瑞) 괴수.',
    culture: ['중국(고대 황제 설화·《백택도》 벽사 전통)', '일본(에도 시대 《화한삼재도회》·《금석백귀습유》 하쿠타쿠 역병 부적 전통)'],
    origin: {
      firstRecorded: '갈홍 《포박자》(4세기) 인용 및 남북조 《운급칠첨》·당대 돈황 사본 《백택정괴도(白澤精怪圖)》',
      culture: '중국 고대 성왕의 치세를 상징하는 지혜·벽사 신수 전승 유래 → 일본 에도 시대 역병 퇴치 부적·요괴 도감으로 정착',
      spread: '중국(당·송 궁정 의장과 정괴 도감) · 일본(에도 민속과 도리야마 세키엔 도판) · 한반도(백택기 의장)',
      certainty: 'confirmed'
    },
    traditions: [
      {
        culture: '중국',
        names: ['백택', '白澤', '바이쩌(Báizé)'],
        image: 'media/blue/bai-ze.webp',
        caption: '오키나와 류큐 왕국 시절 구스쿠마 세이호 필 〈백택지상(白澤之像)〉 족자 — 중화권 양과 호랑이·사자 결합 도상 계통 (Public Domain)',
        appearance: '눈처럼 희고 수염이 긴 상서로운 양·사자 또는 백호(白虎)를 닮은 몸체에 뿔이 돋아 있으며 사람의 말을 유창하게 구사하는 모습.',
        characteristics: '세상 만물과 1만 1,520가지 정령·요괴의 정체 및 퇴치법을 모조리 꿰뚫어 보고, 덕이 높은 성군이 다스릴 때만 모습을 드러내는 지혜의 영수.',
        folklore: '전설 속 황제(黃帝)가 동해 순행을 나갔다가 바닷가에서 백택을 만나 요괴들의 이름과 물리치는 비책을 받아 적어 《백택도》를 엮었으며, 당·송·명대 궁중 의장기와 집안 문에 백택 그림을 걸어 잡귀와 재앙을 쫓는 벽사 신수로 섬겼다.',
        refs: [
          { label: 'Wikipedia — Bai Ze', url: 'https://en.wikipedia.org/wiki/Bai_Ze' },
          { label: 'Wikimedia Commons — 구스쿠마 세이호 〈백택지상〉', url: 'https://commons.wikimedia.org/wiki/File:Gusukuma_Portrait_of_the_Sacred_Beast_Baize.jpg' }
        ]
      },
      {
        culture: '일본',
        names: ['하쿠타쿠', '白澤'],
        image: 'media/blue/bai-ze-jp.webp',
        caption: '도리야마 세키엔 《금석백귀습유》(1781) 수록 〈백택(하쿠타쿠)〉 목판화 — 인간 얼굴과 아홉 개의 눈이 특징 (Public Domain)',
        appearance: '소 또는 사자의 몸에 굽은 뿔과 턱수염을 지닌 인간의 얼굴이 달려 있고, 얼굴에 세 개·양쪽 옆구리에 각 세 개씩 도합 아홉 개의 눈과 여섯 개의 뿔을 지닌 이형 도상.',
        characteristics: '모든 재앙과 특히 전염병(역병)을 막아 주는 신수로 여겨져, 여행길이나 베개맡에 그림을 지니면 병마가 침범하지 못한다는 신앙이 강함.',
        folklore: '《화한삼재도회》(1712)와 도리야마 세키엔의 《금석백귀습유》(1781)를 통해 ‘아홉 눈의 소형 신수’ 도상이 고정되었으며, 에도 시대에는 백택 그림을 역병 부적(護符)으로 찍어 배포하거나 역병을 예언하는 ‘쿠다베’·‘아마비에’ 계보와도 호응했다.',
        refs: [
          { label: 'Wikimedia Commons — 도리야마 세키엔 《금석백귀습유》 백택', url: 'https://commons.wikimedia.org/wiki/File:SekienHakutaku.jpg' }
        ]
      }
    ],
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/bai-ze.webp',
      epigraph: '아홉 눈이 입을 열면 묻기 전에 기록부터 펼쳐라.',
      paragraphs: [
      '은퇴한 원로 자문관의 서랍 맨 아래에서 인화지 한 장과 번호 매긴 수첩들이 나왔다.',
      '안개 낀 능선 사진 속엔 뿔 달린 흰 짐승이 수염 난 사람 얼굴을 한 채 서 있었고, 얼굴과 옆구리의 아홉 눈이 일제히 아래를 내려다봤다. 수첩엔 수천 개의 이름과 대처법이 적혀 있었으나 맨 마지막 줄은 여전히 비어 있었다.'
    ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Gusukuma_Portrait_of_the_Sacred_Beast_Baize.jpg (Public domain)
      // Regional source (Japan): https://commons.wikimedia.org/wiki/File:SekienHakutaku.jpg (Public domain)
      image: 'media/blue/bai-ze.webp',
      caption: '구스쿠마 세이호 필 〈백택지상(白澤之像)〉 족자 — 동아시아 백택 벽사 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '백택(白澤)은 중국 고대 전설에서 출발해 한국·일본 등 동아시아 전역에 전승된 지혜와 벽사(辟邪)의 신수다. 황제에게 천하 1만 1,520종 귀신의 정체와 퇴치법을 일러준 영물로 추앙받았다.',
            '중화권과 한국에서는 온몸이 희고 수염과 뿔을 지닌 위엄 있는 사자·산양 형상으로 그려졌으며, 일본으로 건너가서는 인간 얼굴에 여섯 뿔과 얼굴·옆구리에 도합 아홉 개의 눈을 지닌 소·사자 형상 ‘하쿠타쿠’로 분화해 역병 부적에 쓰였다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이름 ‘백택’은 ‘흰(白) 늪/은택(澤)’을 뜻하며, 육조 시대의 《포박자》·《서징기》와 돈황에서 출토된 당대 《백택정괴도(白澤精怪圖)》 사본에서 구체적인 기록이 확인된다. 황제(黃帝)가 동해의 환산(桓山)에 올랐을 때 백택이 나타나 귀신들의 도감과 대처법을 일러주었고, 이를 그림과 글로 정리한 책이 훗날 《백택도》라 불리게 되었다는 전승이 핵심 기원이다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '중화권과 한국(조선 궁정 의장기 ‘백택기’)에서는 주로 사자나 산양을 닮은 위엄 있는 흰 짐승의 모습으로 그려져 왕실 의장과 문방 벽사 부적에 쓰였다. 반면 일본으로 건너가 에도 시대 백과전서 《화한삼재도회》와 도리야마 세키엔의 요괴 화집을 거치면서, 인간 얼굴과 6개의 뿔, 얼굴·옆구리에 도합 9개의 눈을 지닌 소형 신수 ‘하쿠타쿠’로 독특한 도상 변용을 이루며 역병 부적으로 크게 유행했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '오늘날 일본 애니메이션·게임 《호오즈키의 냉철》, 《게게게의 기타로》, 《메가미 텐세이》 시리즈 등에서는 도리야마 세키엔의 ‘9안(九眼) 하쿠타쿠’ 도상을 바탕으로 박식하고 능글맞은 약사·정보상 혹은 요괴 백과사전의 화신으로 자주 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Bai Ze', url: 'https://en.wikipedia.org/wiki/Bai_Ze' },
        { label: '위키백과 — 백택', url: 'https://ko.wikipedia.org/wiki/%EB%B0%B1%ED%83%9D' },
        { label: 'Wikimedia Commons — 구스쿠마 세이호 〈백택지상〉', url: 'https://commons.wikimedia.org/wiki/File:Gusukuma_Portrait_of_the_Sacred_Beast_Baize.jpg' },
        { label: 'Wikimedia Commons — 도리야마 세키엔 《금석백귀습유》 백택', url: 'https://commons.wikimedia.org/wiki/File:SekienHakutaku.jpg' }
      ]
    }
  },
  {
    "id": "jeoseung-saja",
    "no": 155,
    "nameKo": "저승사자",
    "nameEn": "JEOSEUNG SAJA",
    "nameOrig": "Jeoseung Saja / 저승사자",
    "aliases": [
      "사자",
      "차사",
      "명부사자",
      "강림도령",
      "Chasa"
    ],
    "region": "east-asia",
    "regionLabel": "KOREA",
    "caseType": "entity",
    "tags": [
      "한국",
      "유령"
    ],
    "summary": "염라대왕과 명부의 명을 받아 임종을 앞둔 이의 넋을 이름 적힌 적패지(명부)대로 불러내어 저승으로 압송해 가는 한국 무속·불교·민간의 죽음 인도자.",
    "culture": [
      "한국(조선 후기 사자도·무속 차사본풀이·민속 저승관)"
    ],
    "origin": {
      "firstRecorded": "조선 시대 시왕도·감로도 및 제주 무속 본풀이 〈차사본풀이(강림도령)〉·야담 문헌",
      "culture": "불교의 지장·시왕(十王) 신앙, 도교 명부관(무상귀), 한국 전통 무속의 사령(死靈) 인도 의례가 결합함",
      "spread": "한반도 전역 무속 굿(‘사자삼성’)·민간 장례 풍속(‘사잣밥’) 및 현대 K-오컬트 전반",
      "certainty": "confirmed"
    },
    "relations": [],
    "relatedIds": [],
    "ready": true,
    "red": {
      "image": "media/red/jeoseung-saja.webp",
      "epigraph": "밤새 비가 내려도 그 발밑은 마른다.",
      "paragraphs": [
        "302호 심전도 경보가 울리기 3분 전, 병원 출입문 보안 화면에 우산 없는 검은 두루마기 차림의 사내가 붉은 종이를 펼쳐 보는 장면이 잡혔다. 갓 아래로 얼굴은 보이지 않았고 자동문은 열리지 않았다.",
        "이튿날 아침 장대비에 젖은 현관 보도블록에서, 사내가 서 있던 자리만 마른 자국으로 남아 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/jeoseung-saja.webp",
      "caption": "조선 후기 불화 〈직부사자(直符使者)〉 — 국립중앙박물관 소장 (CC BY 4.0)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "저승사자(使者) 또는 차사(差使)는 한국 민간 신앙과 무속, 불교 명부 설화에서 수명이 다한 인간의 혼백을 저승으로 데려가는 저승의 관리이자 죽음의 인도자다.",
            "낫을 든 서구권의 해골 사신과 달리 검은 갓과 두루마기(또는 붉은 관복과 전립) 차림에 이름 적힌 적패지·명부를 쥔 엄격한 공무 집행자의 형상으로 나타나며, 임종을 앞둔 이의 이름을 세 번 불러 넋을 거둔다고 전해진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "‘사자(使者)’는 본래 임금이나 관청의 명을 받들어 파견되는 사신을 뜻하며, 불교의 시왕 신앙과 도교의 명부(음간) 관념이 조선 사회에 토착화되면서 저승 관청의 하급 관리인 일직사자·월직사자·감재사자 등으로 구체화되었다. 제주도의 대표적인 서사 무가 〈차사본풀이〉에서는 본래 인간 이방이던 ‘강림도령’이 지혜와 시련 끝에 염라대왕에게 발탁되어 최초의 저승 차사가 된 내력이 전해진다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "옛 불화 속 사자들은 깃털 달린 전립을 쓰거나 붉은 관복과 갑옷 차림에 창·칼과 명패를 든 무인 형상이 많았으나, 조선 후기 민담과 현대 구술에서는 검은 갓과 검은 두루마기 차림의 창백하고 냉혹한 모습으로 굳어졌다. 전통 장례에서는 죽은 이의 혼을 데리러 온 사자들이 먼 길을 오느라 시장하고 노여울까 봐 대문 밖이나 마당에 세 그릇의 **사잣밥**과 짚신 세 켤레, 노잣돈을 놓아 잘 대접해 보내는 풍속이 오늘날까지도 지역에 따라 남아 있다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "1970년대 KBS 《전설의 고향》에서 확정된 ‘검은 갓·검은 두루마기·창백한 안색’ 이미지가 이후 《도깨비》, 《신과함께》, 웹툰 《아홉수 우리들》·《차사강림》 등 현대 한국 드라마·영화·웹툰에서 K-오컬트 저승사자의 압도적인 표준 도상으로 자리매김했다."
          ]
        }
      ],
      "refs": [
        {
          "label": "한국민속대백과사전 — 저승사자",
          "url": "https://folkency.nfm.go.kr/topic/detail/2252"
        },
        {
          "label": "위키백과 — 저승사자",
          "url": "https://ko.wikipedia.org/wiki/%EC%A0%80%EC%8A%B9%EC%82%AC%EC%9E%90"
        },
        {
          "label": "Wikimedia Commons — 조선 후기 〈직부사자〉 (국립중앙박물관)",
          "url": "https://commons.wikimedia.org/wiki/File:Jikbu-Saja,_Buddhist_emissary_of_death.jpg"
        }
      ]
    },
    "hidden": true
  },
  {
    id: 'behemoth',
    no: 156,
    nameKo: '베헤모스',
    nameEn: 'BEHEMOTH',
    nameOrig: 'Behemoth / בְּהֵמוֹת',
    aliases: ['베히모스', '베헤못', '바하무트', 'Behemot'],
    region: 'middle-east',
    regionLabel: 'MIDDLE EAST',
    caseType: 'entity',
    tags: ['중동', '괴수', '거인'],
    summary: '소처럼 풀을 뜯으나 청동 튜브 같은 뼈대와 쇠몽둥이 같은 근육을 지니고 백향목처럼 거대한 꼬리를 흔든다는 구약성경 《욥기》 속 대지의 초대형 괴수.',
    culture: ['고대 히브리·유대교 묵시 문학 및 기독교 구약성경 전승'],
    origin: {
      firstRecorded: '구약성경 《욥기(Job)》 40장 15~24절 및 《에녹 1서》 60장·《에즈라 2서》 6장',
      culture: '고대 근동 나일강·요르단강의 하마·들소 관측 경험이 창조주의 권능을 드러내는 거대 육상 괴수 상징으로 승화됨',
      spread: '유대·기독교 문화권과 중세 동물지·아랍 우주론(바하무트 전승 변용) 전반',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'leviathan', type: 'influenced_by', confidence: 'confirmed', note: '구약성경 《욥기》 40~41장과 유대 묵시 문학에서 땅과 바다의 거대한 혼돈 괴수 한 쌍으로 함께 서술됨' }
    ],
    relatedIds: ['leviathan'],
    ready: true,
    red: {
      image: 'media/red/behemoth.webp',
      epigraph: '놋쇠 같은 뼈대가 뒤척이자 강줄기까지 흔들렸다.',
      paragraphs: [
        "비안개가 산허리를 덮은 오후 계곡 전체에 낮은 진동이 울렸다. 지진계엔 파형이 없었으나, 침엽수 능선 너머로 거대한 회갈색 등줄기가 안개를 밀며 솟아올랐다.",
        "하마와 코끼리를 수십 배 키운 듯 주름진 가죽 거구는 산등성이 뒤에 윤곽만 드러낸 채 구름 속으로 물러났고, 진흙 바닥엔 깊은 함몰 자국만 남았다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:William_Blake,_Behemoth_and_Leviathan,_1825,_NGA_4975.jpg (CC0)
      image: 'media/blue/behemoth.webp',
      caption: '윌리엄 블레이크 《욥기 삽화》 〈베헤모스와 리바이어던(Behemoth and Leviathan)〉(1825) — 미국 국립미술관 소장 (CC0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '베헤모스(Behemoth)는 구약성경 《욥기》 40장에서 바다 괴수 리바이어던과 나란히 제시된 태초의 육상 거수다. 땅 위에서 가장 거대하고 견고한 힘의 화신으로 묘사된다.',
            '소처럼 풀을 뜯지만 청동 튜브 같은 뼈대와 쇠몽둥이 같은 갈비뼈, 백향목처럼 꼿꼿하고 거대한 꼬리를 지녀 범람하는 강물이 입에 들이쳐도 끄떡하지 않는 압도적 괴수로 기록됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '히브리어 ‘베헤모트(בְּהֵמוֹת)’는 원래 ‘짐승’을 뜻하는 여성 명사 ‘베헤마(בְּהֵמָה)’의 장엄 복수형으로, ‘압도적으로 거대한 짐승(짐승 중의 짐승)’이라는 뉘앙스를 지닌다. 고대 성서 주석가들은 갈대숲과 요르단강 급류 사이에 엎드리는 생태 묘사를 근거로 **하마**나 야생 물소(아우록스)·코끼리를 원형 모델로 추정해 왔으며, 이슬람 우주론으로 건너가 지구를 받치는 거대 어류·괴수 ‘바하무트(Bahamut)’라는 명칭 분화에도 영향을 주었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《욥기》는 베헤모스를 두고 “뼈대는 놋쇠 튜브 같고 갈비뼈는 쇠몽둥이 같으며, 꼬리는 백향목처럼 꼿꼿하고 강물이 범람해 입까지 들이쳐도 두려워하지 않는다”고 찬탄한다. 후대 유대 외경 《에녹 1서》와 《에즈라 2서》, 탈무드 전승에서는 천지창조 다섯째 날에 암컷과 수컷 없이 홀로 지어진 뒤, 베헤모스는 메마른 천 개의 산에서 풀을 뜯고 리바이어던은 심해에 머물다가 종말의 날 의인들의 잔칫상에 오르게 된다는 종말론적 짝을 이루었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '오늘날 영어권에서는 육중하고 파괴적인 거대 기업·체제·무기를 비유하는 보통명사로 쓰이며, 토머스 홉스가 잉글랜드 내전을 다룬 저서 제목으로 차용하기도 했다. 《파이널 판타지》 시리즈의 보라색 뿔 달린 야수, 《몬스터 헌터》 콜라보 보스, 마블·판타지 게임 등에서는 압도적 체격과 땅을 가르는 근력을 지닌 최상위 짐승형 몬스터의 대명사로 변주된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — Book of Job (Douay-Rheims)', url: 'https://en.wikisource.org/wiki/Bible_(Douay-Rheims,_Challoner)/Job' },
        { label: 'Wikipedia — Behemoth', url: 'https://en.wikipedia.org/wiki/Behemoth' },
        { label: 'Wikimedia Commons — 윌리엄 블레이크 〈베헤모스와 리바이어던〉(1825)', url: 'https://commons.wikimedia.org/wiki/File:William_Blake,_Behemoth_and_Leviathan,_1825,_NGA_4975.jpg' }
      ]
    }
  },
  {
    id: 'chimera',
    no: 157,
    nameKo: '키메라',
    nameEn: 'CHIMERA',
    nameOrig: 'Chimera / Χίμαιρα',
    aliases: ['키마이라', '카이미라', 'Chimaera'],
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '키메라', '괴수'],
    summary: '앞모습은 불 뿜는 사자, 등 한가운데는 뿔 달린 염소 머리, 꼬리는 맹독을 띤 뱀으로 이루어진 기괴한 합체 괴수이자 ‘이종 결합’ 개념의 어원적 원형.',
    culture: ['고대 그리스(호메로스 《일리아스》·헤시오도스 《신통기》)·에트루리아·로마 신화'],
    origin: {
      firstRecorded: '호메로스 《일리아스》 6권 179~183행 및 헤시오도스 《신통기》 319~325행(기원전 8~7세기)',
      culture: '소아시아 리키아 지방의 영원히 꺼지지 않는 화산 가스 분출구(야나르타슈) 현상과 근동 사자·염소·뱀 도상의 융합',
      spread: '그리스·아나톨리아·에트루리아 청동 조각 미술 및 서구 과학·문화 전반의 합성 개념 원형',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'typhon', type: 'derived_from', confidence: 'confirmed', note: '헤시오도스 《신통기》에서 티폰과 에키드나 사이에서 태어난 괴수 가운데 하나로 직접 기록됨' },
      { targetId: 'hydra', type: 'influenced_by', confidence: 'confirmed', note: '헤시오도스 《신통기》에서 티폰과 에키드나의 자녀로 함께 나열되어 영웅들에게 퇴치당한 그리스 괴수 혈통' },
      {
        targetId: 'griffin',
        type: 'influenced_by',
        confidence: 'confirmed',
        note: '고대 근동과 지중해권에서 사자 몸체를 기반으로 서로 다른 맹수의 해부학을 결합한 대표 합성 괴수 도상 계보를 공유함'
      }
    ],
    relatedIds: ['typhon', 'hydra', 'griffin'],
    ready: true,
    red: {
      image: 'media/red/chimera.webp',
      epigraph: '세 머리가 뒤엉킨 바위산엔 불길과 검은 재만 남았다.',
      paragraphs: [
        '진화가 끝난 산불 능선에서 밤마다 정확히 같은 자리만 다시 불이 붙었다. 잔불을 확인하러 오른 진화대원 앞 잿더미 속에서 바위인 줄 알았던 검은 덩치가 천천히 일어섰다.',
        '사자 체구의 등줄기 위로 염소 머리가 들리고 독사 같은 꼬리가 똬리를 틀며 불티를 뿜어낸 직후, 주변 마른 관목이 또다시 화염에 휩싸였다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Chimera_d%27arezzo,_fi,_04.JPG (CC BY-SA 3.0)
      image: 'media/blue/chimera.webp',
      caption: '에트루리아 청동 조각 〈아레초의 키메라(Chimera d\'Arezzo)〉(기원전 400년경) — 피렌체 국립고고학박물관 소장 (CC BY-SA 3.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '키메라(Chimera, 고대 그리스어 원음 ‘키마이라’)는 그리스 신화에서 서로 다른 동물들이 한 몸에 결합된 불을 뿜는 합성 괴수다. 오늘날 이종 결합을 뜻하는 보통명사 ‘키메라’의 직접적인 어원이 됐다.',
            '앞모습은 사나운 사자, 등 한가운데에는 뿔 달린 암염소의 머리가 솟아 있고 꼬리는 맹독 뱀이나 용으로 이루어진 기괴한 합체 외형을 지녔으며, 입에서 무서운 불길을 뿜어 대지를 불태운다고 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 그리스어 ‘키마이라(χίμαιρα)’는 본래 ‘한 살(한 겨울) 난 어린 암염소’를 뜻하는 말에서 유래했다. 호메로스는 이를 두고 “앞은 사자, 뒤는 뱀, 가운데는 염소로서 무서운 불길을 뿜었다”고 묘사했으며, 헤시오도스의 《신통기》에서는 거인 티폰과 반인반사 에키드나 사이에서 태어난 괴물 중 하나로 계보를 정리했다. 일부 학자들은 키메라가 서식했다는 아나톨리아 리키아의 ‘키마이라 산(야나르타슈)’ 바위 틈에서 천년 넘게 솟아오르는 천연 메탄 가스 불꽃이 불 뿜는 괴수 설화의 자연적 모티프가 되었을 것으로 본다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '아미소다로스 왕이 기르다 날뛰며 리키아 지방을 불바다로 만든 키메라를 퇴치하기 위해, 영웅 **벨레로폰**이 날개 달린 천마 페가수스를 타고 출격한다. 지상에서 접근하면 맹렬한 화염에 타 죽으므로 벨레로폰은 하늘에서 내려다보며 납 덩어리를 창 끝에 꽂아 키메라의 입속으로 던져 넣었고, 괴수가 내뿜은 불꽃에 녹아내린 뜨거운 납이 목구멍과 장기를 태우며 키메라를 질식시켜 쓰러뜨렸다고 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '아레초에서 출토된 기원전 400년경 에트루리아 청동상이 후대 도상의 규범이 되었다. 현대에는 생물학의 ‘키메라 유전자·세포(단일 개체 내 이질적 유전자 공존)’ 용어는 물론, 《강철의 연금술사》의 합성수, 《던전앤드래곤》, 《갓 오브 워》 등에서 사자·염소·용이 합쳐진 고난도 보스 몬스터로 끊임없이 재창조된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Chimera (mythology)', url: 'https://en.wikipedia.org/wiki/Chimera_(mythology)' },
        { label: 'Wikipedia — Chimera of Arezzo', url: 'https://en.wikipedia.org/wiki/Chimera_of_Arezzo' },
        { label: 'Wikimedia Commons — 아레초의 키메라 청동상', url: 'https://commons.wikimedia.org/wiki/File:Chimera_d%27arezzo,_fi,_04.JPG' }
      ]
    }
  },
  {
    id: 'rusalka',
    no: 158,
    nameKo: '루살카',
    nameEn: 'RUSALKA',
    nameOrig: 'Rusalka / Русалка',
    aliases: ['루살키', '마프카', 'Rusalki', 'Mavka'],
    region: 'europe',
    regionLabel: 'SLAVIC',
    caseType: 'entity',
    tags: ['유럽', '수생', '유령', '괴담'],
    summary: '물에서 비명횡사하거나 억울하게 죽은 젊은 여인의 혼이 강과 호수의 요정·원귀로 변해, 여름 밤 물가에서 남성을 간지럽혀 물밑으로 끌고 간다는 슬라브의 수생 원령.',
    culture: ['동슬라브(러시아·우크라이나·벨라루스) 및 남슬라브 민간 물가 정령·망자 신앙'],
    origin: {
      firstRecorded: '19세기 동슬라브 민족지·민속 채록집 및 고대 슬라브 ‘루살리아(Rusalii)’ 망자 위령 축제',
      culture: '고대 로마 장미 축제 ‘로살리아(Rosalia)’ 어원과 슬라브의 비명횡사자(잘로주니예 망자)·수생 정령 신앙이 결합됨',
      spread: '러시아·우크라이나(마프카 변종 포함)·벨라루스·폴란드·발칸반도 전역',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'leshy', type: 'influenced_by', confidence: 'confirmed', note: '동일 동슬라브 민간 신앙권에서 숲과 물가를 각각 지배하며 인간의 길을 현혹하는 자연 정령 계보를 공유함' }
    ],
    relatedIds: ['leshy'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/rusalka.webp',
      epigraph: '젖은 머리카락을 빗던 여인의 웃음소리에 닿은 이는 물밑으로 가라앉는다.',
      paragraphs: [
        '여름철 낚시터에서 익사자가 모두 입꼬리가 올라간 얼굴 그대로 잇따라 발견되자, 야간 수색팀이 낡은 목조 선착장을 점검했다.',
        '버드나무 가지가 드리운 수면 한가운데, 썩은 말뚝 너머 쇄골까지 잠긴 창백한 여인이 젖은 긴 머리를 풀어헤친 채 정면을 응시하고 있었고, 웃음소리 같은 물결이 밀려오며 시야가 흐려졌다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Iwan_Nikolajewitsch_Kramskoj_002.jpg (Public domain)
      image: 'media/blue/rusalka.webp',
      caption: '이반 크람스코이 〈인어들(루살키, The Mermaids)〉(1871) 유화 — 트레티야코프 미술관 소장 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '루살카(Rusalka, 복수형 루살키)는 슬라브 민속에서 물에서 비명횡사하거나 억울하게 죽은 젊은 여인의 혼이 변한 수변의 정령이자 원혼이다.',
            '창백한 피부에 길고 젖은 초록빛이나 금빛 머리카락을 늘어뜨리고 버드나무 가지와 물가에 나타나며, 머리카락이 마르면 죽기 때문에 늘 머리를 빗고 남성을 간지럽혀 물밑으로 끌어들이곤 한다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '명칭 ‘루살카’는 고대 로마에서 무덤에 장미를 바치던 망자 추모 축제 ‘로살리아(Rosalia)’가 발칸반도와 동슬라브권에 유입되어 형성된 봄철 영혼 위령제 ‘루살리아(Rusalii)’에서 유래했다. 동슬라브 민간에서는 세례를 받지 못한 아이나 물에 빠져 자살·살해된 젊은 여성처럼 ‘자연 수명을 다하지 못한 망자’가 생전의 한을 품고 물가의 정령으로 머무른다는 믿음과 결합했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '지역에 따라 창백한 피부에 길고 젖은 초록빛 또는 금빛 머리카락을 늘어뜨린 모습으로 나타나며, 머리카락이 완전히 마르면 죽는다는 전승이 있어 쇠빗이나 물고기 뼈로 끊임없이 머리를 빗는다. 특히 성령강림절 전후인 ‘루살카 주간(루살나야 네델랴)’에는 물 밖으로 나와 버드나무 가지 위에서 그네를 타거나 젊은 남성을 아름다운 노랫소리로 꾀어, 온몸을 웃음 나게 간지럽혀 기력을 빼앗은 뒤 물속으로 끌고 들어가 익사시킨다고 전해졌다. 이 주간에는 강물에 들어가는 것이 엄격한 금기였다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '푸시킨의 미완성 희곡과 안토닌 드보르자크의 오페라 《루살카》, 니콜라이 고골의 《5월의 밤》, 이반 크람스코이의 회화 〈루살키〉를 거치며 슬라브 예술의 대표적 비극·환상 모티프로 승화되었다. 현대 판타지 《더 위쳐》 시리즈의 ‘눈의 눈물/정오 악령’ 계보, 영화 《루살카: 악마의 호수》, 각종 게임과 웹툰에서도 매혹적인 수생 원령의 대명사로 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Britannica — Rusalka', url: 'https://www.britannica.com/topic/rusalka' },
        { label: 'Wikipedia — Rusalka', url: 'https://en.wikipedia.org/wiki/Rusalka' },
        { label: 'Wikimedia Commons — 이반 크람스코이 〈인어들(루살키)〉(1871)', url: 'https://commons.wikimedia.org/wiki/File:Iwan_Nikolajewitsch_Kramskoj_002.jpg' }
      ]
    }
  },
  {
    id: 'serpopard',
    no: 159,
    nameKo: '세르포파르드',
    nameEn: 'SERPOPARD',
    nameOrig: 'Serpopard',
    aliases: ['서포파드', '뱀목표범', '장경사자'],
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '괴수', '키메라'],
    summary: '암사자나 표범의 몸통에 뱀처럼 비정상적으로 길고 유연한 목이 달린 고대 이집트·메소포타미아의 합성 맹수.',
    culture: [
      '고대 이집트 선왕조·초기 왕조 석판·상아 부적 및 고대 메소포타미아(우루크·엘람) 원통 인장 도상'
    ],
    origin: {
      firstRecorded: '기원전 3100년경 고대 이집트 〈나르메르 팔레트〉 및 우루크 후기 메소포타미아 원통 인장',
      culture: '초기 나일강 유역과 메소포타미아 사이 교역로를 통해 공유된 왕권·혼돈 제압 상징 맹수 도상',
      spread: '이집트 히에라콘폴리스·아비도스 유적과 수메르·엘람 초기 도시국가 전역',
      certainty: 'confirmed'
    },
    relations: [
      {
        targetId: 'taweret',
        type: 'influenced_by',
        confidence: 'confirmed',
        note: '고대 이집트 상아 마술 지팡이와 수호 부적 도상에서 악령을 물리치는 합성 맹수 계보를 함께 이룸'
      }
    ],
    relatedIds: ['taweret'],
    ready: true,
    red: {
      image: 'media/red/serpopard.webp',
      epigraph: '맹수의 어깨 위로 뱀처럼 긴 목이 서로 얽혔다.',
      paragraphs: [
        "사막 발굴지 투광기 너머 모래주머니 도랑 가장자리에 낯선 짐승이 올라섰다. 방범 화면에 잡힌 네 발 짐승은 트럭만 한 암사자 몸통이었으나, 어깨 위로 뱀처럼 긴 목이 S자로 휘어지며 도랑을 훑고 있었다. 경비원이 조명을 올린 사이 짐승은 어둠으로 물러났고, 아침엔 큰 발자국 옆으로 배가 끌린 흔적만 남았다."
      ]
    },
    blue: {
      image: 'media/blue/serpopard.webp',
      caption: '〈나르메르 팔레트(Narmer Palette)〉 앞면 중앙의 목이 얽힌 두 마리 세르포파르드 부조(기원전 3100년경) — 이집트 박물관 소장 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '세르포파르드(Serpopard)는 고대 이집트 선왕조·초기 왕조 시대와 고대 메소포타미아의 유물에 반복적으로 등장하는 신화적 합성 맹수다.',
            '암사자나 표범의 날렵한 몸통과 네 발에 뱀처럼 비정상적으로 가늘고 긴 목이 달린 외형을 지녔으며, 주로 두 마리가 서로 목을 둥글게 얽고 있거나 사람이 밧줄로 목을 붙잡아 혼돈을 길들이는 도상으로 새겨졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 이집트어 원칭은 전해지지 않으며, ‘세르포파르드’라는 이름은 현대 고고학자들이 뱀(Serpent)과 표범(Leopard)을 합쳐 만든 조어다. 기원전 4천년기 후반 메소포타미아 우루크기와 엘람의 원통 인장에서 먼저 나타나 이집트로 유입된 것으로 보이며, 초기 상·하 이집트 통일기 예술에서 가장 인상적인 외래 융합 도상으로 자리 잡았다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '기원전 3100년경의 〈나르메르 팔레트〉에서는 두 명의 수염 난 남성이 밧줄로 두 마리 세르포파르드의 긴 목을 단단히 묶어 제압하고 있으며, 서로 얽힌 목 안쪽의 원형 공간은 안료를 갈던 오목한 접시로 쓰였다. 이는 통제되지 않은 혼돈과 야생의 힘을 파라오가 길들여 상·하 이집트를 통합했다는 정치적·주술적 상징으로 해석된다. 이후 중왕국 시대의 상아 마술 지팡이(아포트로파이크 완드)에서도 뱀을 물어뜯거나 악령을 쫓는 수호 괴수로 그려졌다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '릭 라이어던의 소설 《케인 연대기》와 각종 신화 기반 TRPG, 카드 게임, 고대 이집트 배경 판타지에서 사막 유적을 지키는 기괴한 수호수로 등장한다. 사자와 뱀이 기형적으로 결합된 독특한 실루엣 덕분에 현대 크리처 디자인에서도 고대 오리엔트 괴수의 대표 원형으로 자주 인용된다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikipedia — Serpopard',
          url: 'https://en.wikipedia.org/wiki/Serpopard'
        },
        {
          label: 'Wikipedia — Narmer Palette',
          url: 'https://en.wikipedia.org/wiki/Narmer_Palette'
        },
        {
          label: 'Wikimedia Commons — 〈나르메르 팔레트〉 세르포파르드 면',
          url: 'https://commons.wikimedia.org/wiki/File:Narmer_Palette_serpopard_side.jpg'
        }
      ]
    }
  },
  {
    "id": "taweret",
    "no": 160,
    "nameKo": "타웨레트",
    "nameEn": "TAWERET",
    "nameOrig": "Taweret / tꜣ-wrt",
    "aliases": [
      "타우에르트",
      "토에리스",
      "Thoeris",
      "Taurt"
    ],
    "region": "egypt",
    "regionLabel": "EGYPT",
    "caseType": "entity",
    "tags": [
      "이집트",
      "신격",
      "괴수",
      "키메라",
      "수생"
    ],
    "summary": "임신한 하마의 몸통에 악어의 등판과 꼬리, 사자의 앞뒷발을 지닌 채 두 발로 직립해 악령을 위협하는 고대 이집트의 수호 괴수 여신.",
    "culture": [
      "고대 이집트 고왕국~프톨레마이오스 왕조 가정 수호·출산 보호 신앙"
    ],
    "origin": {
      "firstRecorded": "기원전 2400년경 고대 이집트 피라미드 텍스트 및 중왕국 상아 마술 지팡이·부적",
      "culture": "나일강에서 가장 위험한 맹수인 하마·악어·사자의 형상을 결합해 역으로 악령을 쫓아내는 벽사(僻邪) 신앙",
      "spread": "이집트 전역의 가정 부적과 신전 부조, 크레타 미노스 문명 인장 도상까지 전파",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "ammit",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "하마·악어·사자 세 맹수의 해부학을 결합한 고대 이집트 대표 삼중 키메라 도상 계보를 공유함"
      },
      {
        "targetId": "serpopard",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "고대 이집트 상아 마술 지팡이와 수호 부적 도상에서 악령을 물리치는 합성 맹수 계보를 함께 이룸"
      },
      {
        "targetId": "serket",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "위험한 맹수·독충의 힘을 역이용해 산모와 망자를 보호하는 고대 이집트 벽사 수호 여신 전통을 공유함"
      }
    ],
    "relatedIds": [
      "ammit",
      "serpopard",
      "serket"
    ],
    "ready": true,
    "red": {
      "image": "media/red/taweret.webp",
      "epigraph": "무서운 형상이 오히려 가장 어린 숨결을 지킨다.",
      "paragraphs": [
      "분만실 야간 근무자는 자정 이후 뒤편 수문 쪽 창문을 열지 말 것. 난간 위에 올라 강을 등지고 서 있는 것에 손전등을 비추거나 경적을 울리지 말 것.",
      "개원 이래 십 년간 이 병동 신생아 사고 건수는 0건이며, 퇴근 전 수문 방향 영상은 별도 백업 없이 당일 파기한다."
    ]
    },
    "blue": {
      "image": "media/blue/taweret.webp",
      "caption": "고대 이집트 각력암(Breccia) 타웨레트 석상 — 대영박물관 소장 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "타웨레트(Taweret)는 고대 이집트에서 산모와 신생아, 가정을 악령으로부터 수호하는 여신이자 가장 강렬한 합성 괴수 도상을 지닌 존재다.",
            "임신한 듯 배가 불룩한 하마의 몸통으로 두 발로 직립해 서 있고, 사자의 네 다리와 발톱, 등줄기부터 이어진 악어의 비늘과 꼬리, 인간의 유방과 가발을 결합한 모습으로 칼이나 보호의 ‘사(Sa)’ 매듭을 쥔 채 악령을 위협한다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "이름 ‘타웨레트(tꜣ-wrt)’는 고대 이집트어로 ‘위대한 여성(The Great One)’을 뜻한다. 고대 이집트인들은 나일강의 암컷 하마가 새끼를 지킬 때 보여주는 극도로 포악한 방어 본능과 악어·사자의 살상력을 결합해, 더 무서운 형상으로 악령과 질병을 쫓아내는 이독제독(以毒制毒)의 수호신으로 숭배했다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "고왕국 시대 피라미드 텍스트에서 이미 등장하며, 중왕국과 신왕국 시대에는 거의 모든 가정의 침대 머리맡과 출산실에 부적·조각상·상아 마술 지팡이 형태로 비치되었다. 주로 보호의 상징인 ‘사(Sa)’ 매듭이나 칼·횃불을 쥔 모습으로 그려졌으며, 북쪽 밤하늘의 별자리(용자리 부근)를 지배하며 혼돈의 신 세트의 별자리를 묶어 두는 천문 수호자의 역할도 맡았다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "미국 드라마 《로스트》에서 섬의 거대한 네 발가락 고대 석상으로 등장해 널리 알려졌으며, 마블 드라마 《문 나이트》에서는 내세로 인도하는 하마 여신으로 재해석되었다. 기괴한 외형과 모성적 수호라는 이중성 때문에 현대 신화 창작물에서도 자주 재조명된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Britannica — Taweret",
          "url": "https://www.britannica.com/topic/Taweret"
        },
        {
          "label": "Wikipedia — Taweret",
          "url": "https://en.wikipedia.org/wiki/Taweret"
        },
        {
          "label": "Wikimedia Commons — 대영박물관 각력암 타웨레트 석상",
          "url": "https://commons.wikimedia.org/wiki/File:Breccia_statue_of_the_goddess_Taweret,_British_Museum.jpg"
        }
      ]
    }
  },
  {
    id: 'krasue',
    no: 161,
    nameKo: '크라수',
    nameEn: 'KRASUE',
    nameOrig: 'Krasue / กระสือ',
    aliases: ['페낭갈란', '마나낭갈', 'Penanggalan', 'Manananggal', 'Kasu'],
    region: 'southeast-asia',
    regionLabel: 'SOUTHEAST ASIA',
    caseType: 'entity',
    tags: ['동남아', '유령', '언데드', '괴담'],
    summary: '낮에는 평범한 여인으로 지내다 밤이 되면 목에서 머리만 분리되어 심장과 폐·창자를 길게 매단 채 허공을 떠다니며 피와 오물을 탐한다는 동남아시아의 야행성 괴이.',
    culture: [
      '태국·라오스·캄보디아·말레이시아·인도네시아·필리핀 동남아시아 전역의 야행성 분리 신체 괴담'
    ],
    traditions: [
      {
        culture: '태국·캄보디아·라오스',
        names: ['크라수(กระสือ)', '아프(អាប)', '카수(ກະສື)'],
        appearance: '여인의 목 아래로 붉은 심장·폐·위·창자가 그대로 매달려 밤하늘을 낮게 떠다니며 희미한 인광을 띤다.',
        folklore: '출산 직후의 산모나 가축의 피, 오물을 찾아다니며 빨랫줄에 걸린 옷에 입을 닦아 핏자국을 남긴다고 전해진다.'
      },
      {
        culture: '말레이시아·인도네시아',
        names: ['페낭갈란(Penanggalan)', '레약(Leyak)', '쿠양(Kuyang)'],
        appearance: '머리와 매달린 내장 다발이 식초 냄새를 풍기며 날아다니고, 새벽이 되면 부풀어 오른 내장을 식초 통에 담가 수축시킨 뒤 본래 몸통에 다시 끼워 맞춘다.',
        folklore: '산모가 있는 집 처마 아래에 가시덤불이나 판다누스 잎을 매달아 매달린 창자가 엉키게 해 침입을 막았다.'
      }
    ],
    origin: {
      firstRecorded: '19세기 말~1900년 월터 윌리엄 스키트 《말레이 주술(Malay Magic)》 및 동남아 구비 민속 채록',
      culture: '동남아시아 도서·대륙부 전역에 퍼진 출산 금기, 저주받은 흑주술, 분리 영혼 신앙이 결합되어 형성됨',
      spread: '태국·라오스·캄보디아·말레이시아·인도네시아·필리핀 등 동남아시아 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/krasue.webp',
      epigraph: '몸통을 버린 두상이 젖은 내장을 달고 떠올랐다.',
      paragraphs: [
        '축사 방범 카메라에 마당 허공을 떠다니는 여인의 머리와 늘어진 내장이 찍힌 뒤에도 마을 사람들은 경찰을 부르지 않았다.',
        '이튿날 아침부터 모든 집 울타리마다 가시덤불을 두 겹씩 엮어 올렸고, 낮에 목덜미에 붉은 멍이 든 채 빨래를 널던 이웃 여인에게도 아무도 말을 걸지 않았다.'
      ]
    },
    blue: {
      image: 'media/blue/krasue.webp',
      caption: '월터 윌리엄 스키트 《말레이 주술(Malay Magic)》(1900)에 수록된 페낭갈란(좌)과 랑수이르(우) 민속 모형 사진 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '크라수(Krasue)는 태국을 비롯한 인도차이나 반도와 말레이 세계 전역에 널리 퍼진 야행성 여성 괴이다.',
            '낮에는 평범한 여인으로 살아가지만 밤이 되면 목에서 머리만 분리되어 붉은 심장과 폐·창자 등 내장을 길게 매단 채 희미한 인광을 띠며 허공을 떠다니고, 피와 오물을 사냥한 뒤 새벽이면 가시 덤불을 피해 몸통으로 되돌아간다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '태국어 ‘크라수(กระสือ)’, 캄보디아어 ‘아프(អាប)’, 말레이어 ‘페낭갈란(Penanggalan, ‘분리된 자’라는 뜻)’ 등 지역마다 이름은 다르지만 동일한 핵심 모티프를 공유한다. 월터 윌리엄 스키트의 1900년 민족지 《말레이 주술》에 상세히 채록되었으며, 고대 동남아시아의 출산·산욕기 사망에 대한 공포와 금기된 흑주술 전승이 결합해 형성된 것으로 본다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '밤에 떠다니며 주로 갓 출산한 산모의 피나 가축의 생살, 오물을 탐하며, 사냥 뒤에는 집 밖에 널어 둔 빨래에 입을 닦아 원인 모를 핏자국과 악취를 남긴다고 전해진다. 말레이 전승에서는 동트기 전 몸통으로 돌아올 때 부풀어 오른 내장을 식초 항아리에 담가 줄인 뒤 끼워 맞춘다고 하며, 사람들은 처마와 창가에 가시 돋친 판다누스 잎이나 대나무 가시를 매달아 늘어진 내장이 걸리게 함으로써 침입을 막았다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '태국과 말레이시아의 공포 영화 《인휴먼 키스(Krasue: Inhuman Kiss)》, 《미스틱 인 발리》 등의 단골 소재이며, 게임 《아이즈: 더 호러 게임》, 《데드 바이 데이라이트》의 괴이 디자인에도 직접적인 영감을 주었다. 동남아시아 호러를 상징하는 가장 독창적인 신체 훼손 괴담 원형으로 꼽힌다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikipedia — Krasue',
          url: 'https://en.wikipedia.org/wiki/Krasue'
        },
        {
          label: 'Wikipedia — Penanggalan',
          url: 'https://en.wikipedia.org/wiki/Penanggalan'
        },
        {
          label: 'Wikimedia Commons — 스키트 《말레이 주술》(1900) 페낭갈란 모형',
          url: 'https://commons.wikimedia.org/wiki/File:Penanggalan_and_Langsuir.jpg'
        }
      ]
    }
  },
  {
    id: 'yali',
    no: 162,
    nameKo: '얄리',
    nameEn: 'YALI',
    nameOrig: 'Yali / யாழி',
    aliases: ['뱌알라', '비알라', '야지', 'Vyala', 'Yazhi', 'Leogryph'],
    region: 'south-asia',
    regionLabel: 'INDIA',
    caseType: 'entity',
    tags: ['인도', '괴수', '키메라'],
    summary: '사자의 몸통에 코끼리의 코와 엄니, 말의 갈기, 뱀의 꼬리가 뒤섞인 채 남인도 석조 사원 회랑을 지키는 거대 합성 수호 괴수.',
    culture: [
      '남인도 타밀·비자야나가라·나야카 왕조 힌두 사원 건축 수호 괴수 전승'
    ],
    origin: {
      firstRecorded: '기원전 3세기~기원후 6세기 상감 문학(Sangam literature) 및 팔라바·촐라·비자야나가라 사원 조각',
      culture: '인도 산스크리트어 ‘뱌알라(Vyāla, 사나운 짐승)’ 전통과 남인도 타밀 사원 건축의 수호수 도상이 결합됨',
      spread: '남인도 타밀나두·카르나타카·케랄라 전역의 대규모 힌두 사원 만다파(열주 회랑)',
      certainty: 'confirmed'
    },
    relations: [
      {
        targetId: 'makara',
        type: 'influenced_by',
        confidence: 'confirmed',
        note: '인도 힌두 사원 건축에서 입구 아치(토라나)와 기둥을 함께 수호하는 대표 합성 괴수 쌍을 이룸'
      }
    ],
    relatedIds: ['makara'],
    ready: true,
    red: {
      image: 'media/red/yali.webp',
      epigraph: '엄니를 단 사자는 성역의 문턱을 넘지 않는다.',
      paragraphs: [
      '밀림 폐사원 열주 회랑은 해 진 뒤 출입 금지 구역으로 지정돼 있다. 기둥 뒤에 남아 있던 흐린 인화 사진 한 장엔 사자 몸통에 코끼리 코와 엄니를 단 짐승이 어둠 속을 향해 웅크린 모습이 찍혔다. 다만 현장 담당자의 일지에 따르면, 표시된 경계선을 넘지 않은 탐방객에게는 단 한 건의 이상 보고도 없었다.'
    ]
    },
    blue: {
      image: 'media/blue/yali.webp',
      caption: '인도 마두라이 미낙시 암만 사원(Meenakshi Temple)의 얄리 석조 기둥 조각 (CC BY-SA 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '얄리(Yali, 산스크리트어 뱌알라 Vyāla)는 남인도 힌두 사원의 거대한 석조 기둥과 계단 난간마다 앞발을 치켜든 모습으로 조각된 신화적 수호 괴수다.',
            '사자의 몸통을 기본으로 코끼리의 코와 상아, 말의 갈기, 염소의 뿔, 뱀의 꼬리 등이 복합적으로 결합된 기괴한 키메라 형태를 띠며, 사원 열주의 문턱을 지켜 악령과 자연의 혼돈을 억누르는 존재로 세워졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '타밀어 ‘야지(யாழி, Yāḻi)’와 산스크리트어 ‘뱌알라(Vyāla)’는 본래 ‘사납고 길들여지지 않은 짐승’을 뜻했다. 고대 타밀 상감 문학에서부터 사자와 코끼리보다도 강한 상상의 맹수로 언급되었으며, 14~17세기 비자야나가라 제국과 나야카 왕조 시대에 사원 열주(만다파) 조각의 정점으로 발전했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '머리 형태에 따라 사자형(심하 얄리), 코끼리형(가자 얄리), 말형(아슈바 얄리) 등으로 나뉘며, 사원 안팎의 신성한 경계를 지켜 악령과 자연의 혼돈을 억누르는 존재로 여겨졌다. 특히 마두라이의 미낙시 사원 등에서는 얄리의 벌어진 입 안에 돌을 깎아 만든 구슬이 들어 있어 손으로 굴릴 수는 있지만 꺼낼 수 없게 조각된 것이 유명하다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '남인도 전통 무용과 영화, 인도 신화 기반 그래픽 노블과 판타지 게임에서 고대 사원을 수호하는 석상·괴수 캐릭터로 꾸준히 등장한다. 코끼리 코와 사자 몸이 결합된 독자적 조형미 때문에 동아시아의 해태·사자상과 비교되는 남아시아 대표 수호수로 연구된다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikipedia — Yali (mythology)',
          url: 'https://en.wikipedia.org/wiki/Yali_(mythology)'
        },
        {
          label: 'Wikimedia Commons — 마두라이 미낙시 사원 얄리 기둥',
          url: 'https://commons.wikimedia.org/wiki/File:Yali_pillar_in_the_Meenakshi_temple_at_Madurai.jpg'
        }
      ]
    }
  },
  {
    id: 'sleipnir',
    no: 163,
    nameKo: '슬레이프니르',
    nameEn: 'SLEIPNIR',
    nameOrig: 'Sleipnir',
    aliases: ['슬레이프니르', '팔족마', 'Odin\'s Steed'],
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '괴수'],
    summary: '여덟 개의 다리를 지닌 채 하늘과 바다, 저승 헬헤임까지 거침없이 질주한다는 북유럽 신화 오딘의 거대한 회색 군마.',
    culture: [
      '북유럽(아이슬란드·스칸디나비아) 고대 에다 신화 및 바이킹 시대 그림돌 도상'
    ],
    origin: {
      firstRecorded: '8세기 스웨덴 고틀란드 〈쳉비데 그림돌〉 및 13세기 《고 에다》·《산문 에다》',
      culture: '오딘과 로키 신화, 그리고 샤먼이 여덟 다리 말을 타고 저승을 오가는 북방 유라시아 샤머니즘 모티프가 결합됨',
      spread: '아이슬란드·노르웨이·스웨덴·덴마크 전역의 바이킹 시대 유물 및 중세 문헌',
      certainty: 'confirmed'
    },
    relations: [
      {
        targetId: 'hel',
        type: 'influenced_by',
        confidence: 'confirmed',
        note: '《산문 에다》에서 동일하게 로키의 소생으로 기록되며, 헤르모드가 헬헤임의 헬에게 발드르를 데려오러 갈 때 타고 간 군마로 직접 연결됨'
      }
    ],
    relatedIds: ['hel'],
    ready: true,
    red: {
      image: 'media/red/sleipnir.webp',
      epigraph: '바람을 가른 말 한 마리의 발자국이 왜 여덟 줄인가?',
      paragraphs: [
        '야간 폭설 중 도로를 가로지른 대형 말을 피하려다 가드레일을 들이받은 화물차 운전자의 보험 청구가 반려됐다.',
        '제출된 블랙박스 정지 컷을 확대한 심사팀은 말의 다리가 여덟 개로 찍힌 장면을 “합성 및 영상 변조 의심”으로 기재하고 사건을 종결했다.'
      ]
    },
    blue: {
      image: 'media/blue/sleipnir.webp',
      caption: '8세기 스웨덴 고틀란드 〈쳉비데 그림돌(Tjängvide image stone)〉에 새겨진 여덟 다리 말 슬레이프니르 — 스웨덴 역사박물관 소장 (CC BY 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '슬레이프니르(Sleipnir)는 북유럽 신화에서 최고신 오딘이 타고 다니는 회색의 여덟 다리 군마다.',
            '여덟 개의 다리가 교차하며 대지뿐 아니라 허공과 거친 바다 위, 심지어 죽은 자들의 세계 헬헤임의 높은 성문까지 막힘없이 질주할 수 있는 모든 말 중 가장 빠르고 뛰어난 신수로 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 노르드어 ‘슬레이프니르(Sleipnir)’는 ‘미끄러지듯 달리는 자(The Slippy / The Glider)’를 뜻한다. 13세기 문헌보다 훨씬 앞선 8세기 스웨덴 고틀란드 섬의 〈쳉비데 그림돌〉과 〈아르드레 그림돌〉에 이미 여덟 다리 말을 탄 기사가 선명하게 새겨져 있으며, 학계에서는 시베리아·북방 샤머니즘의 영혼 운반자나 장례 시 네 명이 메는 관(여덟 개의 다리)의 상징과도 연결 짓는다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《산문 에다》 〈길피의 속임수〉에 따르면, 한 거인이 아스가르드 성벽을 기한 안에 쌓는 대가로 태양과 달, 프레이야를 요구하자 신들은 로키에게 방해를 맡겼다. 로키가 암말로 변신해 거인의 종마 스바딜파리를 유인해 임신한 끝에 낳은 회색 망아지가 바로 여덟 다리의 슬레이프니르다. 이후 오딘에게 바쳐졌으며, 발드르가 죽었을 때 헤르모드가 이 말을 타고 9일 밤낮을 달려 저승 헬헤임의 높은 성문을 뛰어넘었다고 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '게임 《파이널 판타지》 시리즈의 오딘의 군마, 《갓 오브 워》, 《여신전생》 시리즈와 마블 영화 《토르》 등 북유럽 신화를 차용한 거의 모든 작품에서 상징적인 팔족마로 등장한다. 여덟 다리가 교차하는 초현실적 실루엣 덕분에 현대 크리처 아트에서도 독보적 위치를 차지한다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Britannica — Sleipnir',
          url: 'https://www.britannica.com/topic/Sleipnir'
        },
        {
          label: 'Wikipedia — Sleipnir',
          url: 'https://en.wikipedia.org/wiki/Sleipnir'
        },
        {
          label: 'Wikimedia Commons — 〈쳉비데 그림돌〉 슬레이프니르 부조',
          url: 'https://commons.wikimedia.org/wiki/File:Tj%C3%A4ngvide_bildsten_-_Historiska_museet_-_108203_HST_-_14081.jpg'
        }
      ]
    }
  },
  {
    id: 'huldra',
    no: 164,
    nameKo: '훌드라',
    nameEn: 'HULDRA',
    nameOrig: 'Huldra / Skogsrå',
    aliases: ['훌데르', '스코그스로', 'Hulder', 'Skogsrå', 'Skogsfru'],
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '정령', '괴담'],
    summary: '앞모습은 아름다운 숲속 여인이지만 등 뒤로 소의 꼬리가 달려 있고, 등이 썩은 나무껍질처럼 텅 비어 있다는 스칸디나비아의 숲 요정.',
    culture: ['노르웨이·스웨덴·덴마크 스칸디나비아 산림 민간 신앙'],
    origin: {
      firstRecorded: '19세기 노르웨이 아스뵤른센·모에 민담집 및 스웨덴 스코그스로 민속 채록',
      culture: '고대 노르드어 ‘숨겨진 자(hylja)’ 계보의 지하·산림 정령 신앙(훌두폴크)에서 파생됨',
      spread: '노르웨이(훌드라)·스웨덴(스코그스로)·덴마크(엘레피게) 등 스칸디나비아 산림 전역',
      certainty: 'confirmed'
    },
    relations: [
      {
        targetId: 'troll',
        type: 'influenced_by',
        confidence: 'confirmed',
        note: '동일 스칸디나비아 산림 민간 전승에서 깊은 숲과 바위산에 살며 인간을 유혹하거나 시험하는 자연 정령 계보를 공유함'
      }
    ],
    relatedIds: ['troll'],
    ready: true,
    red: {
      image: 'media/red/huldra.webp',
      epigraph: '등을 돌린 순간 치마 아래 꼬리가 드러났다.',
      paragraphs: [
        '숲에서 길을 잃었던 벌목꾼이 이튿날 무사히 돌아온 뒤, 아무에게도 말하지 않은 채 숨겨 두었던 필름 사진이다. 안개 낀 임도에서 자신을 숲 밖으로 안내해 준 여인이 등을 돌려 멀어지자 나무 뒤에 숨어 찍은 것으로, 찢어진 흰 옷 사이로 등이 썩은 나무처럼 검게 텅 비어 있고 치마 끝 아래로 긴 소 꼬리가 진흙 바닥에 끌리고 있었다.'
      ]
    },
    blue: {
      image: 'media/blue/huldra.webp',
      caption: '테오도르 키텔센 〈훌드라(Huldra)〉(1892) — 노르웨이 국립미술관 소장 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '훌드라(Huldra, 스웨덴어 스코그스로 Skogsrå)는 노르웨이와 스웨덴의 깊은 침엽수림에 산다고 전해지는 매혹적이면서도 섬뜩한 숲의 요정이다.',
            '앞모습은 긴 금발을 지닌 아름다운 여인의 형상이지만, 뒤를 돌아보면 치마 아래로 소나 여우의 꼬리가 나와 있거나 등 전체가 썩은 고목 속처럼 텅 비어 있는 극적인 시각적 반전을 지닌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '명칭은 고대 노르드어로 ‘가리다·숨기다’를 뜻하는 동사 ‘휠랴(hylja)’에서 유래했으며, ‘감춰진 존재’라는 의미를 지닌다. 아이슬란드의 ‘숨겨진 백성(훌두폴크 Huldufólk)’ 신앙과 뿌리를 같이하며, 19세기 노르웨이 민담 수집가 아스뵤른센과 모에의 채록 및 화가 테오도르 키텔센의 삽화를 통해 스칸디나비아 대표 숲 정령으로 정립되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '주로 깊은 숲속의 사냥꾼이나 숯 굽는 사람, 산간 목동 앞에 나타나 고운 노랫소리로 유혹한다. 전승에 따라 숲의 동물을 함부로 해치거나 무례하게 굴면 길을 잃게 만들어 영원히 숲에 가두지만, 반대로 그녀의 정체를 눈치채고도 예의를 지키면 사냥감을 몰아 주거나 큰 행운을 안겨 주기도 한다. 인간 남성과 결혼해 교회 축복을 받으면 꼬리가 떨어져 나가 평범한 인간이 된다는 이야기도 널리 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '노르웨이 영화 《탈레(Thale)》를 비롯해 게임 《브램블: 더 마운틴 킹》, 《이어 워크(Year Walk)》, 《더 위쳐》 시리즈 등에서 ‘아름다운 앞모습과 기괴하게 텅 빈 뒷모습’이라는 시각적 반전을 극대화한 공포·판타지 캐릭터로 자주 등장한다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikipedia — Hulder',
          url: 'https://en.wikipedia.org/wiki/Hulder'
        },
        {
          label: 'Wikimedia Commons — 테오도르 키텔센 〈훌드라〉(1892)',
          url: 'https://commons.wikimedia.org/wiki/File:Theodor_Kittelsen_-_Huldra_-_The_Wood_Nymph_-_NG.K%26H.B.06921_-_National_Museum_of_Art,_Architecture_and_Design_(cropped).jpg'
        }
      ]
    }
  },
  {
    id: 'bunyip',
    no: 165,
    nameKo: '버닙',
    nameEn: 'BUNYIP',
    nameOrig: 'Bunyip',
    aliases: ['번입', '버니프', 'Kianpraty'],
    region: 'oceania',
    regionLabel: 'OCEANIA',
    caseType: 'entity',
    tags: ['오세아니아', '괴수', '수생', '괴담'],
    summary: '호주 내륙의 늪과 빌라봉(우각호) 깊은 물속에 숨어 밤마다 울부짖으며 물가에 다가온 사람과 가축을 끌어당긴다는 호주 원주민 전승의 대형 수생 괴수.',
    culture: [
      '호주 남동부 원주민(웸바웸바·응아린제리 등) 드림타임 구비 전승 및 19세기 식민지 시대 목격담'
    ],
    origin: {
      firstRecorded: '1845년 호주 《질롱 애드버타이저(Geelong Advertiser)》 신문 기사 및 1840~1890년대 원주민 구술 채록',
      culture: '호주 남동부 원주민 언어 ‘버닙(악령·괴수)’ 전승이 19세기 유럽인 정착민의 미확인 수생 동물 목격담과 결합됨',
      spread: '호주 빅토리아·뉴사우스웨일스·사우스오스트레일리아 머레이-달링 강 유역 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/bunyip.webp',
      epigraph: '물밑 울음이 터진 밤이면 물가에 선 자가 사라졌다.',
      paragraphs: [
        '늪가 무인 카메라 세 대를 회수하러 들어갔을 때 두 대는 이미 물밑 진흙에 처박혀 깨져 있었다. 남은 한 대 메모리엔 쓰러진 통나무 앞에서 물개 몸통에 굵은 엄니를 단 검은 짐승이 물보라를 튀기며 기어 나오는 사진이 찍혀 있었다.',
        '어제 저녁 삼각대를 세우느라 내가 서 있던 물가 진흙 자국 위에, 그 짐승의 앞발 자국이 정확히 겹쳐 찍혀 있었다.'
      ]
    },
    blue: {
      image: 'media/blue/bunyip.webp',
      caption: '1890년 호주 신문에 실린 버닙 목판 삽화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '버닙(Bunyip)은 호주 남동부 원주민 전승에 등장하는 거대한 수생 괴수로, 강가의 늪과 수렁, 빌라봉(우각호) 깊은 물밑에 숨어 산다고 전해진다.',
            '개나 물개 같은 머리, 검은 털이나 비늘, 긴 송곳니·엄니, 물갈퀴와 말꼬리 등 지역마다 복합적이고 기괴한 외형으로 묘사되며, 밤마다 물속에서 천둥 같은 괴성을 지르고 물가의 사람과 가축을 끌어당긴다고 전해졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '명칭은 빅토리아주 웸바웸바(Wemba-Wemba)족 언어로 ‘악마’ 또는 ‘악령’을 뜻하는 단어에서 유래했다. 1845년 호주 《질롱 애드버타이저》 지면에 화석 뼈와 함께 처음 보도된 뒤, 19세기 후반까지 유럽인 정착민들 사이에서도 미지의 대형 수생 생물 목격담이 잇따르며 호주를 대표하는 괴수로 자리 잡았다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '원주민 구술 전승에서 버닙은 밤이 되면 물속에서 천둥처럼 낮고 기괴한 울음소리를 내며, 어둠 속 물가에 함부로 다가온 사람이나 가축을 물밑으로 끌고 들어가 삼킨다고 경고되었다. 현대 고생물학계에서는 이 전승이 멸종한 거대 유대류 디프로토돈(Diprotodon)의 집단 기억이나, 강을 거슬러 내륙까지 올라온 남방코끼리물범·물개에 대한 목격 경험에서 비롯되었을 가능성도 제기한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '호주 아동 문학과 동화 《버닙의 이야기》를 시작으로, 《던전 앤 드래곤》, 《포켓몬스터》, 《여신전생》 시리즈 등 세계 각지의 판타지·크립티드 매체에서 오세아니아를 대표하는 늪지 수생 괴수로 자주 등장한다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Britannica — Bunyip',
          url: 'https://www.britannica.com/topic/bunyip'
        },
        {
          label: 'Wikipedia — Bunyip',
          url: 'https://en.wikipedia.org/wiki/Bunyip'
        },
        {
          label: 'Wikimedia Commons — 1890년 버닙 목판 삽화',
          url: 'https://commons.wikimedia.org/wiki/File:Bunyip_1890_(cropped).jpg'
        }
      ]
    }
  },
  {
    id: 'mami-wata',
    no: 166,
    nameKo: '마미 와타',
    nameEn: 'MAMI WATA',
    nameOrig: 'Mami Wata',
    aliases: ['마미와타', '물의 어머니', 'Mammy Water'],
    region: 'africa',
    regionLabel: 'AFRICA',
    caseType: 'entity',
    tags: ['아프리카', '신격', '수생', '정령'],
    summary: '어깨와 목에 거대한 비단뱀을 휘감고 거울과 빗을 든 채 바다와 강에서 나타나, 신봉자에게 막대한 부를 주는 대신 엄격한 금기와 헌신을 요구하는 서·중앙아프리카의 수생 영령.',
    culture: [
      '서아프리카·중앙아프리카 해안(나이지리아·가나·토고·베냉·카메룬·콩고) 및 카리브해 디아스포라 수생 정령 신앙'
    ],
    origin: {
      firstRecorded: '15세기 이후 서아프리카 해안 교역 기록 및 1880년대 독일 함부르크 뱀 조련사 석판화(1955년 슐라이징거 포스터)',
      culture: '서·중앙아프리카 토착 물의 정령 신앙에 대서양 교역기 유럽 선박의 인어 선수상과 19세기 석판화 도상이 습합됨',
      spread: '서·중앙아프리카 대서양 연안 전역 및 대서양 횡단 디아스포라(카리브해·남미 수리남 등)',
      certainty: 'confirmed'
    },
    relations: [
      {
        targetId: 'siren',
        type: 'syncretized_with',
        confidence: 'confirmed',
        note: '대서양 항해기 유럽 선박의 인어·세이렌 선수상 도상이 서아프리카 토착 물의 영령 신앙과 결합해 현대 마미 와타의 반인반어 이미지를 형성함'
      },
    ],
    relatedIds: ['siren'],
    ready: true,
    red: {
      image: 'media/red/mami-wata.webp',
      epigraph: '뱀을 감은 여인의 선물은 변심과 함께 재앙이 된다.',
      paragraphs: [
        '갑작스레 큰돈을 번 뒤 돌연 해안 석호에서 익사체로 발견된 어부의 소형 어선은 시동이 켜진 채 암초에 걸려 있었다.',
        '선미 작업등 불빛 아래 썰물 암초 위에는 젖은 긴 머리를 늘어뜨린 여인이 사람 허벅지 굵기의 비단뱀을 목과 양팔에 휘감고 앉아 있었고, 배가 다가가자 하반신이 물살 속으로 미끄러지며 자취를 감췄다.'
      ]
    },
    blue: {
      image: 'media/blue/mami-wata.webp',
      caption: '1955년 슐라이징거(Schleisinger) 판화사 〈마미 와타〉 석판화 포스터 — 서아프리카 전역에 확산된 대표 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '마미 와타(Mami Wata)는 서아프리카와 중앙아프리카 대서양 연안, 그리고 카리브해와 남미 일부 디아스포라 공동체에서 널리 숭배되고 경외되는 강력한 물의 영령이자 여신이다.',
            '하반신이 물고기 꼬리인 반인반어이거나 목과 어깨에 거대한 비단뱀을 휘감고 거울과 빗을 든 매혹적인 여성으로 묘사되며, 신봉자에게 부와 영감을 주는 대신 엄격한 금기와 헌신을 어기면 가혹하게 파멸시키는 양면성을 지닌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '명칭은 서아프리카 피진 영어로 ‘물의 어머니(Mother Water)’를 뜻하지만, 그 뿌리는 대서양 교역 이전부터 존재하던 토착 강·바다 정령 신앙에 닿아 있다. 15세기 이후 유럽 상선의 인어 선수상 이미지와 1880년대 독일 함부르크에서 제작된 뱀 조련사 석판화(후일 1955년 봄베이 슐라이징거 판화로 대량 보급)가 토착 신앙과 결합하면서 오늘날의 상징적인 시각 도상이 완성되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '마미 와타는 물가에서 수영하거나 항해하는 사람을 수중 궁전으로 데려간 뒤, 계약을 맺고 돌아온 자에게 막대한 부와 치유력, 예술적 영감을 선사한다고 전해진다. 그러나 계약에 따른 철저한 정결과 금기, 때로는 독신이나 비밀 유지를 어길 경우 모든 재산을 앗아가거나 광기와 익사로 파멸시키는 양면적이고 가혹한 존재로 두려움의 대상이 된다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '나이지리아·가나 등 서아프리카 영화 산업(놀리우드)과 2023년 선댄스 영화제 수상작 《마미 와타》, 은네디 오코라포르의 아프리카 판타지 소설, 그래픽 노블과 현대 미술 전반에서 아프리카 신화와 탈식민주의적 상징을 대표하는 핵심 아이콘으로 다뤄진다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Britannica — Mami Wata',
          url: 'https://www.britannica.com/topic/Mami-Wata'
        },
        {
          label: 'Wikipedia — Mami Wata',
          url: 'https://en.wikipedia.org/wiki/Mami_Wata'
        },
        {
          label: 'Wikimedia Commons — 1955년 슐라이징거 〈마미 와타〉 석판화',
          url: 'https://commons.wikimedia.org/wiki/File:Mami_Wata_poster.png'
        }
      ]
    }
  },
  {
    id: 'jersey-devil',
    no: 167,
    nameKo: '저지 데블',
    nameEn: 'JERSEY DEVIL',
    nameOrig: 'Jersey Devil',
    aliases: ['리즈 데블', 'Leeds Devil'],
    region: 'americas',
    regionLabel: 'NORTH AMERICA',
    caseType: 'entity',
    tags: ['아메리카', '악마', '괴수', '키메라', '괴담'],
    summary: '말이나 염소의 머리에 박쥐 같은 가죽 날개, 굽 달린 뒷다리, 갈라진 꼬리를 지닌 채 미국 뉴저지 파인 배런스 숲에 출몰한다는 북미 대표 민속 괴수.',
    culture: [
      '미국 뉴저지 남부 파인 배런스(Pine Barrens)·필라델피아 일대 18~20세기 민속 괴담'
    ],
    origin: {
      firstRecorded: '1735년 리즈 부인 13번째 아이 전승 및 1909년 1월 필라델피아·뉴저지 일대 대규모 신문 목격 보도',
      culture: '18세기 식민지 시대 퀘이커·영국계 이주민의 ‘리즈 가문’ 정치·종교 풍자에서 출발해 북미 대표 숲 괴담으로 발전함',
      spread: '미국 뉴저지 남부 파인 배런스 삼림지대 및 펜실베이니아·델라웨어 일대',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/jersey-devil.webp',
      epigraph: '열세 번째 아이를 저주한 밤, 굴뚝에서 날아올랐다.',
      paragraphs: [
        "폭설 직후 소나무 숲길의 발굽 자국은 보폭이 지나치게 넓었고, 길 한가운데서 끊겨 있었다. 주변 나무줄기 2미터 높이엔 날개 끝이 스친 긁힌 자국만 남았다.",
        "수거된 무인 카메라 야간 컷에는 눈 쌓인 길목에 두 뒷발로 선 마른 형체가 찍혀 있었다. 길쭉한 말머리 아래 찢어진 가죽 날개가 접혀 있었고, 다음 컷엔 눈보라만 날렸다."
      ]
    },
    blue: {
      image: 'media/blue/jersey-devil.webp',
      caption: '1909년 1월 《필라델피아 포스트(Philadelphia Post)》에 게재된 저지 데블 신문 삽화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '저지 데블(Jersey Devil, 옛 명칭 리즈 데블 Leeds Devil)은 미국 뉴저지 남부의 광활한 소나무 황무지 파인 배런스(Pine Barrens)에 출몰한다고 전해지는 북미의 대표적인 전설적 괴수다.',
            '말이나 염소·개를 닮은 머리에 두 뿔, 박쥐처럼 찢어진 가죽 날개, 짧은 앞팔, 발굽 달린 캥거루형 뒷다리, 끝이 갈라진 긴 꼬리를 지닌 기괴한 합성 외형으로 눈밭과 지붕에 말발굽 자국을 남긴다고 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '전승에 따르면 1735년경 파인 배런스에 살던 제인 리즈(Mother Leeds)가 열세 번째 아이를 임신하자 “이번 아이는 악마가 되라”고 저주했고, 태어난 아기가 곧바로 날개와 발굽을 지닌 괴물로 변해 굴뚝으로 날아갔다고 한다. 역사학자들은 18세기 초 벤저민 프랭클린과 경쟁하던 연감 출판인 대니얼·타이탄 리즈 가문을 겨냥한 정치·종교적 풍자(‘리즈의 악마’)가 지역 민담으로 굳어진 것으로 본다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '1909년 1월 16일부터 23일까지 일주일간 뉴저지와 필라델피아 일대 수십 개 마을에서 지붕과 눈밭 위에 말발굽 자국이 이어지고 정체불명의 날개 달린 괴수를 보았다는 목격담이 쏟아지면서 학교와 공장이 임시 휴교·휴업하는 대소동이 벌어졌다. 당시 신문에 실린 삽화가 오늘날 저지 데블의 표준 이미지로 정착했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            'NHL 아이스하키 팀 ‘뉴저지 데블스’의 구단명 유래가 되었으며, 드라마 《엑스파일》, 게임 《더 울프 어몽 어스》, 《폴아웃 76》, 《여신전생》 시리즈 등에서 북미를 대표하는 크립티드·민속 괴수로 빈번히 등장한다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Britannica — Jersey Devil',
          url: 'https://www.britannica.com/topic/Jersey-Devil'
        },
        {
          label: 'Wikipedia — Jersey Devil',
          url: 'https://en.wikipedia.org/wiki/Jersey_Devil'
        },
        {
          label: 'Wikimedia Commons — 1909년 《필라델피아 포스트》 저지 데블 삽화',
          url: 'https://commons.wikimedia.org/wiki/File:Jersey_Devil_Philadelphia_Post_1909.jpg'
        }
      ]
    }
  },
  {
    id: 'scylla',
    no: 168,
    nameKo: '스킬라',
    nameEn: 'SCYLLA',
    nameOrig: 'Scylla / Σκύλλα',
    aliases: ['스퀼라', 'Skilla'],
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '괴수', '키메라', '수생'],
    summary: '좁은 해협 절벽의 해식 동굴에 숨어 있다가, 여섯 개의 긴 목과 세 줄 이빨이 박힌 개 머리, 열두 개의 다리를 뻗어 지나가는 배의 선원을 낚아채는 그리스 신화의 해협 괴수.',
    culture: [
      '고대 그리스·로마 서사시(호메로스·오비디우스) 및 지중해 항해 신화'
    ],
    origin: {
      firstRecorded: '기원전 8세기경 호메로스 《오디세이아》 제12권 및 기원전 5세기 그리스 적회식 도기·테라코타 부조',
      culture: '이탈리아 본토와 시칠리아 사이 메시나 해협의 험준한 암초·조류 위험을 의인화한 고대 지중해 항해 괴수 신화',
      spread: '그리스·로마 지중해 전역 및 서구 문학의 ‘진퇴양난(스킬라와 카리브디스 사이)’ 관용구',
      certainty: 'confirmed'
    },
    relations: [
      {
        targetId: 'charybdis',
        type: 'influenced_by',
        confidence: 'confirmed',
        note: '《오디세이아》 제12권에서 좁은 해협 양쪽을 맞대고 지키며 항해자를 진퇴양난에 빠뜨리는 대표 해협 괴수 쌍을 이룸'
      }
    ],
    relatedIds: ['charybdis'],
    ready: true,
    red: {
      image: 'media/red/scylla.webp',
      epigraph: '소용돌이를 피하자 여섯 주둥이가 뱃전을 노렸다.',
      paragraphs: [
        '좁은 해협 절벽 아래를 지나다 선원 여섯이 사라진 어선 갑판에서 회수된 캠코더 기록이다. 거친 손떨림 속 밧줄과 구명조끼만 흩어진 뱃전 난간에 선명한 핏자국이 번져 있고, 바로 앞 칠흑 같은 해식 동굴 어둠에서 창백하고 굵은 목 여러 가닥이 뱀처럼 휘어져 갑판 위로 덮쳐 드는 찰나가 찍힌 뒤 녹화가 끊겼다.'
      ]
    },
    blue: {
      image: 'media/blue/scylla.webp',
      caption: '기원전 5세기 보이오티아 적회식 도기에 그려진 스킬라(Louvre CA1341) — 루브르 박물관 소장 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '스킬라(Scylla)는 그리스 신화에서 좁은 해협(전통적으로 메시나 해협) 한쪽의 깎아지른 절벽 동굴에 서식하는 거대한 바다 괴수다. 맞은편의 카리브디스와 함께 진퇴양난의 상징으로 꼽힌다.',
            '호메로스 원전에서는 열두 개의 기형적 다리와 여섯 개의 극도로 긴 목, 각 머리에 세 줄의 날카로운 이빨을 지닌 괴수로(후대에는 여인의 상체에 허리 아래 여섯 마리 개 머리와 뱀 꼬리가 달린 반인반수로) 묘사되며, 동굴에서 목을 뻗어 선원을 낚아챘다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 그리스어 ‘스킬라(Σκύλλα)’는 ‘찢어발기는 자’를 뜻하는 동사 ‘스킬로(σκύλλω)’ 또는 ‘강아지·개’를 뜻하는 ‘스킬락스(σκύλαξ)’와 연관된 것으로 해석된다. 호메로스의 《오디세이아》에서는 갓 태어난 강아지처럼 찢어지는 울음소리를 내며 열두 개의 기형적 발과 여섯 개의 극도로 긴 목, 각 머리에 세 줄의 날카로운 이빨을 가진 순수 괴수로 묘사되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '오디세우스가 트로이 전쟁 후 귀향길에 해협을 지날 때, 배 전체를 삼키는 카리브디스를 피하려 스킬라 쪽 절벽에 바짝 붙어 항해하다가 순식간에 여섯 명의 부하를 여섯 머리에 낚아채여 잃었다. 후대 로마 시인 오비디우스의 《변신 이야기》에서는 본래 아름다운 바다 님프였으나 바다신 글라우코스의 구애를 질투한 마녀 키르케가 목욕물에 독약을 타 허리 아래가 짖어대는 여섯 마리 사나운 개와 뱀 꼬리로 변했다는 비극적 기원담이 덧붙여졌다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '게임 《하데스 II》, 《갓 오브 워》, 《스마이트》, 《에이지 오브 미쏠로지》와 영화·소설 《퍼시 잭슨》 시리즈 등에서 지중해 최악의 해협 괴수로 단골 등장하며, 현대 크리처 디자인에서는 다중 목·사냥개 머리·촉수 하반신이 결합된 보스 몬스터의 원형으로 쓰인다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Britannica — Scylla and Charybdis',
          url: 'https://www.britannica.com/topic/Scylla-and-Charybdis'
        },
        {
          label: 'Wikipedia — Scylla',
          url: 'https://en.wikipedia.org/wiki/Scylla'
        },
        {
          label: 'Wikimedia Commons — 루브르 박물관 보이오티아 적회식 도기 스킬라(CA1341)',
          url: 'https://commons.wikimedia.org/wiki/File:Scylla_Louvre_CA1341.jpg'
        }
      ]
    }
  },
  {
    id: 'griffin',
    no: 169,
    nameKo: '그리핀',
    nameEn: 'GRIFFIN',
    nameOrig: 'Griffin / Γρύψ',
    aliases: ['그리폰', '그리프', 'Gryphon', 'Griffon'],
    region: 'greco-roman',
    regionLabel: 'GREECE / NEAR EAST',
    caseType: 'entity',
    tags: ['그리스', '중동', '괴수', '키메라', '괴조'],
    summary: '사자의 몸통·뒷다리·꼬리에 독수리의 머리와 거대한 날개, 갈고리 앞발톱을 지닌 채 중앙아시아와 북방 고산의 황금을 수호한다는 고대 지중해·근동의 대표 키메라.',
    culture: [
      '고대 이집트·메소포타미아·페르시아·미노스 크레타·고대 그리스 및 중세 유럽 문장학'
    ],
    origin: {
      firstRecorded: '기원전 3300년경 고대 이집트·엘람 도상 및 기원전 7세기 아리스테아스·헤로도토스 《역사》 기록',
      culture: '고대 근동과 이집트의 왕권 수호 맹수 도상이 크레타·그리스 문헌과 결합해 황금 수호 괴수로 정립됨',
      spread: '지중해·근동·중앙아시아 스키타이 초원에서 중세 유럽 전역의 문장학·성당 조각까지 확산',
      certainty: 'confirmed'
    },
    relations: [
      {
        targetId: 'chimera',
        type: 'influenced_by',
        confidence: 'confirmed',
        note: '고대 근동과 지중해권에서 사자 몸체를 기반으로 서로 다른 맹수의 해부학을 결합한 대표 합성 괴수 도상 계보를 공유함'
      },
      {
        targetId: 'manticore',
        type: 'influenced_by',
        confidence: 'probable',
        note: '고대 그리스 문헌(크테시아스·헤로도토스)과 중세 베스티아리에서 동방·인도 변방의 사자형 합성 맹수로 나란히 수록됨'
      }
    ],
    relatedIds: ['chimera', 'manticore'],
    ready: true,
    red: {
      image: 'media/red/griffin.webp',
      epigraph: '하늘의 발톱과 땅의 송곳니는 황금을 놓지 않는다.',
      paragraphs: [
        "고산 불법 금맥을 따라 노새를 몰고 오른 밀수꾼의 압수 메모리 카드다. 야영지 아래에는 금광석 자루를 실었던 노새들만 목과 배가 찢긴 채 버려져 있었다.",
        "복원된 저화질 영상 속 안개 낀 바위 능선 너머로, 황갈색 사자 몸통에 맹금류 부리와 깃털 날개를 편 짐승이 헬기 소리에 구름 사이로 활강했다. 자루 옆엔 찢긴 가죽 장갑만 흩어져 있었다."
      ]
    },
    blue: {
      image: 'media/blue/griffin.webp',
      caption: '고대 그리스 로도스 고고학 박물관 소장 그리핀 자갈 모자이크(Rhodes Archaeological Museum) (CC0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '그리핀(Griffin, 그리폰 Gryphon)은 고대 근동과 지중해 세계에서 왕권과 성역, 북방 고산의 황금을 수호하는 것으로 널리 묘사된 대표적 키메라 괴수다.',
            '땅의 왕인 사자의 몸통·뒷다리·꼬리에 하늘의 왕인 독수리의 머리·부리·날개·갈고리 앞발톱을 결합한 웅장한 형상으로, 발톱으로 독을 감지하고 말을 극도로 혐오하며 외눈박이 아리마스포이족과 황금을 두고 싸운다고 전해졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 그리스어 ‘그륍스(γρύψ)’는 ‘굽은 부리’를 뜻하거나 아카드어 ‘쿠리부(kurību, 날개 달린 수호 존재)’에서 유래한 것으로 추정된다. 기원전 3300년경 고대 이집트와 엘람의 유물에서 이미 초기 도상이 나타나며, 크레타 섬 크노소스 궁전의 왕좌실 벽화, 페르세폴리스의 석조 기둥 머리를 거쳐 그리스와 로마 세계로 확산되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '헤로도토스의 《역사》와 아이스킬로스, 플리니우스의 《박물지》 등 고대 문헌에서는 스키타이 너머 북방 고산지대의 금광에 둥지를 틀고 황금을 지키며, 외눈박이 아리마스포이족과 끊임없이 싸우는 사나운 괴수로 기록되었다. 중세 유럽의 동물지(베스티아리)에서는 그리스도의 신성(독수리)과 인성(사자)을 상징하는 동시에, 말을 극도로 혐오하고 발톱으로 독을 감지한다는 전승이 더해져 귀족 문장의 핵심 도안이 되었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '《해리 포터》, 《더 위쳐》, 《던전 앤 드래곤》, 《워크래프트》 등 현대 판타지 문학과 게임 전반에서 드래곤과 나란히 가장 널리 쓰이는 고전 환수 중 하나다. 고생물학자 에이드리엔 메이어가 프로토케라톱스 공룡 화석과의 연관성을 가설로 제기하며 과학 교양서에서도 자주 다뤄진다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Britannica — Griffin',
          url: 'https://www.britannica.com/topic/griffin-mythological-creature'
        },
        {
          label: 'Wikipedia — Griffin',
          url: 'https://en.wikipedia.org/wiki/Griffin'
        },
        {
          label: 'Wikimedia Commons — 로도스 고고학 박물관 그리핀 모자이크',
          url: 'https://commons.wikimedia.org/wiki/File:Griffin_mosaic_Rhodes_museum.jpg'
        }
      ]
    }
  },
  {
    id: 'werewolf',
    no: 170,
    nameKo: '늑대인간',
    nameEn: 'WEREWOLF',
    nameOrig: 'Werewolf / Λυκάνθρωπος',
    aliases: ['웨어울프', '라이칸스로프', '루가루', 'Lycanthrope', 'Loup-garou'],
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'entity',
    tags: ['유럽', '괴수', '변신', '괴담'],
    summary: '저주나 주술, 물림을 통해 인간이 거대한 늑대 또는 반인반수 맹수로 변신해 밤마다 가축과 사람을 습격한다는 유럽 전역의 대표 변신 괴이.',
    culture: [
      '고대 그리스(리카온)·로마(페트로니우스) 및 중세·근세 유럽(독일·프랑스·발트·슬라브) 늑대 변신 전승'
    ],
    origin: {
      firstRecorded: '기원전 5세기 헤로도토스 《역사》(네우리족)·기원후 1세기 오비디우스 《변신 이야기》 및 16세기 유럽 마녀·늑대인간 재판 기록',
      culture: '고대 지중해의 리카온 저주 신화와 북·중부 유럽의 전사 변신(울프헤드나르)·근세 마녀사냥 공포가 결합됨',
      spread: '영국·프랑스(루가루)·독일(베어볼프)·동유럽(볼코들라크) 등 유럽 전역과 아메리카 대륙까지 확산',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/werewolf.webp',
      epigraph: '허물을 벗은 사내의 등뼈가 꺾이며 사냥이 시작됐다.',
      paragraphs: [
        '산간 목장에서 양과 개 여러 마리가 목이 뜯긴 밤, 인접 국도를 달리던 차량 블랙박스에 가드레일을 뛰어넘는 거대한 짐승이 찍혔다. 안개 낀 도로 오른편으로 성인보다 훨씬 큰 털북숭이 몸뚱이가 찢어진 파란 작업복을 걸친 채 두 발로 가드레일을 박차고 어두운 숲속으로 사라졌고, 갓길엔 굵은 발톱 자국과 뜯긴 천 조각만 남았다.'
      ]
    },
    blue: {
      image: 'media/blue/werewolf.webp',
      caption: '루카스 크라나흐 〈늑대인간(The Werewolf)〉(1512) 목판화 — 근세 유럽 늑대인간 공포를 대표하는 고전 판화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '늑대인간(Werewolf, 라이칸스로프 Lycanthrope)은 인간이 저주나 흑주술, 물림을 통해 늑대나 거대한 반인반수 맹수로 변신한다는 유럽 전역의 가장 널리 알려진 변신 괴이다.',
            '전통 민속에서는 늑대 가죽 허리띠나 연고를 통해 네 발 달린 거대한 늑대로 변해 가축과 사람을 습격하는 형태로 전해졌고, 근대 문학과 영화를 거치면서 보름달 아래 이족 보행하는 반인반수 맹수와 은탄환 약점이 표준 도상으로 굳어졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '영어 ‘웨어울프(Werewolf)’는 고대 영어에서 ‘남자·인간’을 뜻하는 ‘wer’와 늑대 ‘wulf’가 합쳐진 말이며, 그리스어 ‘리칸트로포스(λυκάνθρωπος)’ 역시 ‘늑대(lykos) + 인간(anthropos)’을 의미한다. 오비디우스의 《변신 이야기》 속 제우스의 저주로 늑대가 된 아르카디아 왕 리카온과 페트로니우스의 《사티리콘》 속 옷을 벗어 돌로 바꾼 뒤 늑대로 변하는 병사 일화가 가장 이른 문학적 원형으로 꼽힌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '16~17세기 프랑스와 독일에서는 늑대인간으로 지목된 인물들을 대상으로 한 실제 재판(페터 슈툼프, 질 가르니에 사건 등)이 빈번하게 열렸으며, 루카스 크라나흐의 1512년 목판화처럼 네 발로 기어 아이를 습격하는 광기 어린 인간의 모습으로 그려지기도 했다. 전통 민속에서는 보름달보다 늑대 가죽 허리띠, 특정 연고, 가문의 저주가 변신의 원인으로 더 자주 언급되었고, 늑대인간을 처치하는 은탄환과 보름달 설정은 19~20세기 근대 문학과 영화를 거치며 표준화되었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '1941년 유니버설 호러 영화 《울프맨》과 《런던의 늑대인간》 이후 뱀파이어와 함께 서구 고딕·호러 대중문화의 양대 축을 이루었다. 《해리 포터》, 《언더월드》, 《블러드본》, 《더 위쳐》 등 수많은 현대 영화·문학·게임에서 야성과 인간성 사이의 분열을 상징하는 괴수로 변주된다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Britannica — Werewolf',
          url: 'https://www.britannica.com/art/werewolf'
        },
        {
          label: 'Wikipedia — Werewolf',
          url: 'https://en.wikipedia.org/wiki/Werewolf'
        },
        {
          label: 'Wikimedia Commons — 루카스 크라나흐 〈늑대인간〉(1512) 목판화',
          url: 'https://commons.wikimedia.org/wiki/File:Werwolf.png'
        }
      ]
    }
  },
  {
    id: 'rokurokubi',
    no: 171,
    nameKo: '로쿠로쿠비',
    nameEn: 'ROKUROKUBI',
    nameOrig: 'Rokurokubi / ろくろ首',
    aliases: ['녹로수', '비두만', '누케쿠비', 'Nukekubi', '장경요괴'],
    region: 'east-asia',
    regionLabel: 'JAPAN',
    caseType: 'entity',
    tags: ['일본', '괴수', '변신', '괴담'],
    summary: '낮에는 평범한 인간의 모습으로 지내지만 밤이 되면 잠든 몸통을 그대로 둔 채 목만 뱀처럼 길게 늘어나 집 안팎을 기어 다닌다는 일본의 대표 요괴.',
    culture: [
      '일본 에도 시대 괴담집·우키요에 및 중국 《수신기》 ‘낙두민(落頭民)’ 전승의 영향'
    ],
    origin: {
      firstRecorded: '17세기 에도 시대 괴담집 《쇼코쿠 햐쿠모노가타리》 및 1776년 도리야마 세키엔 《화도 백귀야행》',
      culture: '중국 육조시대 《수신기》의 머리가 분리되는 ‘비두만·낙두민’ 전승이 일본 에도 시대 도자기 물레(로쿠로) 비유와 결합해 장경 요괴로 정립됨',
      spread: '일본 전역의 에도·메이지 시대 괴담, 가부키, 구경거리(미세모노) 문화',
      certainty: 'confirmed'
    },
    relations: [
      {
        targetId: 'tengu',
        type: 'influenced_by',
        confidence: 'confirmed',
        note: '에도 시대 도리야마 세키엔 《화도 백귀야행》 등 일본 고전 요괴 도감 체계 속에서 나란히 정형화된 대표 일본 요괴 계보를 공유함'
      },
    ],
    relatedIds: ['tengu'],
    ready: true,
    red: {
      image: 'media/red/rokurokubi.webp',
      epigraph: '몸은 잠든 채 긴 목만 어둠 속을 더듬었다.',
      paragraphs: [
        "목조 여관에서 심야 순찰 중 실종된 관리인의 스마트폰에 마지막으로 남은 사진이다. 왼쪽 방 미닫이문 틈에서 뻗어 나온 창백한 목이 복도 비상등 처마 아래로 뱀처럼 꺾여 내려와 거꾸로 매달린 얼굴이 이쪽을 훔쳐보고 있었다. 이튿날 관리인은 빈 복도 끝에서 목이 졸린 채 숨져 있었고, 투숙객은 아무 일 없듯 짐을 챙겨 떠났다."
      ]
    },
    blue: {
      image: 'media/blue/rokurokubi.webp',
      caption: '도리야마 세키엔 《화도 백귀야행(画図百鬼夜行)》(1776)에 수록된 로쿠로쿠비 목판화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '로쿠로쿠비(ろくろ首, 轆轤首)는 일본 에도 시대 이후 가장 널리 알려진 인간형 요괴 중 하나다.',
            '평상시에는 일반인과 전혀 구별되지 않지만 밤이 되어 잠이 들거나 경계가 풀리면 몸통은 제자리에 둔 채 목만 뱀처럼 비정상적으로 길게 늘어나 방 안과 처마 밑을 기어 다니며 행등의 기름을 핥거나 사람을 놀라게 한다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이름의 ‘로쿠로(轆轤)’는 도자기를 빚는 물레나 우물 두레박의 도르래, 또는 접이식 우산의 목 부품을 가리키며, 줄이 길게 풀려 나오듯 목이 늘어나는 모습에서 유래했다. 본래는 중국 육조시대 《수신기》에 등장하는, 밤마다 머리가 몸에서 떨어져 날아다니는 ‘낙두민(落頭民)’·‘비두만(飛頭蠻)’ 전승에서 영향을 받았으며, 에도 시대에 들어 머리가 분리되는 ‘누케쿠비(抜け首)’보다 목이 가늘게 연결된 채 늘어나는 ‘로쿠로쿠비’ 도상이 우키요에를 통해 대중화되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '도리야마 세키엔의 《화도 백귀야행》(1776)과 가쓰시카 호쿠사이의 판화 등에서는 대개 여성의 모습으로 그려지며, 당사자 스스로도 자신이 밤마다 목이 늘어난다는 사실을 모른 채 악몽으로만 여기는 경우도 많다. 19세기 말 라프카디오 헌의 《괴담(Kwaidan)》에 수록된 누케쿠비 일화에서는 무사 출신 승려가 밤중에 몸과 떨어진 머리들의 몸통을 숨겨 버림으로써 요괴들을 물리치는 이야기가 유명하다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '만화 《게게게의 기타로》, 《지옥선생 누베》, 게임 《인왕》, 《요괴워치》, 《리틀 나이트메어》 계열의 기괴한 장경 캐릭터에 이르기까지, 일상적인 인체 비율이 깨지는 불쾌한 골짜기(Uncanny) 연출의 대표적 원형으로 끊임없이 재해석되고 있다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikipedia — Rokurokubi',
          url: 'https://en.wikipedia.org/wiki/Rokurokubi'
        },
        {
          label: '위키백과 — 로쿠로쿠비',
          url: 'https://ko.wikipedia.org/wiki/%EB%A1%9C%EC%BF%A0%EB%A1%9C%EC%BF%A0%EB%B9%84'
        },
        {
          label: 'Wikimedia Commons — 도리야마 세키엔 《화도 백귀야행》(1776) 로쿠로쿠비',
          url: 'https://commons.wikimedia.org/wiki/File:SekienRokurokubi.jpg'
        }
      ]
    }
  },
  {
    id: 'imugi',
    no: 172,
    nameKo: '이무기',
    nameEn: 'IMUGI',
    nameOrig: 'Imugi / 이무기',
    aliases: ['이시미', '깡철이', '강철이', 'Imoogi'],
    region: 'east-asia',
    regionLabel: 'KOREA',
    caseType: 'entity',
    tags: ['한국', '드래곤', '수생', '괴수'],
    summary: '천 년을 물속에서 수행하며 여의주를 기다리다 승천에 실패하면 늪과 저수지에 머물며 비바람과 가뭄을 부른다는 한국 전승의 거대 뱀형 괴수.',
    culture: ['한국 민속·구비 전승'],
    origin: {
      firstRecorded: '조선 후기 야담·읍지 및 구비 민담(《어우야담》·《청구야담》 계열 뱀·용 승천 설화)',
      culture: '한국 전통 농경·수신(水神) 신앙 및 용 승천 민담',
      spread: '한반도 전역의 늪·저수지·바위 지명 전설',
      certainty: 'probable'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/imugi.webp',
      epigraph: '큰 구렁이라 부른 순간 비늘이 늪으로 떨어졌다.',
      paragraphs: [
      '저수지 준설 일지엔 수위가 하룻밤 새 바닥까지 빠진 이유를 배수 밸브 고장으로 기록했다.',
      '그러나 야간 경비원이 둑방에서 남긴 사진 한 장엔 굴삭기 팔보다 굵은 검녹색 몸통이 뿔 없는 납작한 머리를 든 채 진흙을 가로지르고 있었다. 그날 이후 현장 인부들은 저수지 근처에서 뱀 이야길 꺼내지 않는다.'
    ]
    },
    blue: {
      image: null,
      missingReason: '이무기(이시미)는 한국 구비 민담과 지명 전설을 중심으로 전승된 존재로, 일반 용(龍) 도상과 구분되는 검증된 고전 단독 삽화가 위키미디어 공용에 남아 있지 않아 도판을 비워 두었다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '이무기(이시미)는 한국 민속에서 아직 용(龍)이 되지 못한 채 물속이나 깊은 굴에 머물며 승천의 때를 기다리는 거대한 뱀 형태의 상상 동물이다.',
            '용처럼 뿔과 발톱이 완성되지 않은 미완의 대사(大蛇)로 묘사되며, 여의주를 얻어 하늘로 오르거나 부정을 타 승천에 실패해 원한을 품고 비바람·가뭄을 부르는 괴수(혹은 불을 뿜는 깡철이)로 변모한다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '명칭은 옛 문헌의 ‘이시미’·‘이무기’에서 비롯하며, 한자어로는 뿔 없는 용을 뜻하는 ‘이룡(螭龍)’이나 ‘교룡(蛟龍)’과 대응해 표기되곤 했다. 지역에 따라서는 승천에 실패해 불을 뿜고 농작물을 태우는 악룡형 변종을 ‘깡철이(강철이)’라 부르며 가뭄과 흉년의 원인으로 경계했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '전국 각지의 늪·못·바위 지명 전설에 따르면, 이무기가 천 년을 묵어 먹구름과 함께 승천하려는 순간 지나가던 사람이 “큰 구렁이가 올라간다”고 부르거나 부정 탄 말을 내뱉으면 주술이 깨져 땅으로 추락한다. 떨어진 자리에는 깊은 소(沼)가 생기거나 바위가 갈라졌다고 전해지며, 반대로 착한 이무기가 가뭄 든 마을에 비를 내려 주고 승천했다는 보은담도 공존한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '영화 《디 워》(2007)를 통해 해외에도 ‘Imoogi’라는 명칭이 널리 알려졌으며, 드라마 《구미호뎐》·《귀궁》과 웹툰·게임 등 현대 한국 판타지에서는 승천을 갈망하는 비극적 영수 혹은 재앙을 몰고 오는 거대 파충류 괴수로 다채롭게 변주된다.'
          ]
        }
      ],
      refs: [
        {
          label: '한국민속대백과사전 — 이무기',
          url: 'https://folkency.nfm.go.kr/topic/detail/5912'
        },
        {
          label: '위키백과 — 이무기',
          url: 'https://ko.wikipedia.org/wiki/%EC%9D%B4%EB%AC%B4%EA%B8%B0'
        },
        {
          label: 'Wikipedia — Korean dragon (Imugi)',
          url: 'https://en.wikipedia.org/wiki/Korean_dragon'
        }
      ]
    }
  },
  {
    id: 'yuki-onna',
    no: 173,
    nameKo: '유키온나',
    nameEn: 'YUKI-ONNA',
    nameOrig: 'Yuki-Onna / 雪女',
    aliases: ['설녀', '유키온바', 'Yuki-onba', 'Snow Woman'],
    region: 'east-asia',
    regionLabel: 'JAPAN',
    caseType: 'entity',
    tags: ['일본', '유령', '정령', '괴담'],
    summary: '폭설이 몰아치는 산길이나 오두막에 흰 기모노 차림으로 나타나 차가운 입김으로 나그네를 얼려 죽인다는 일본의 설녀 요괴.',
    culture: ['일본 민속·에도 괴담 전승'],
    origin: {
      firstRecorded: '무로마치 시대 소기(宗祇) 《소기쇼코쿠모노가타리》(15세기) 및 에도 시대 사와키 스우시 《백괴도권》(1737)',
      culture: '일본 설국(도호쿠·호쿠리쿠 등) 한파·폭설 민속',
      spread: '일본 전역 및 라프카디오 헌 《괴담》(1904)을 통한 해외 확산',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/yuki-onna.webp',
      epigraph: '오늘 밤 문밖에서 본 일은 평생 누구에게도 말하지 마라.',
      paragraphs: [
        '동사한 등산객의 시신은 난로 불씨가 아직 미지근한 대피소 안에서 발견됐다. 입술과 속눈썹만 실내 공기와 무관하게 두꺼운 성에로 굳어 있었다.',
        '배낭 속 필름 마지막 컷에는 열린 문틈 너머 맨발의 흰 옷차림 여인이 눈 위에 발자국 하나 남기지 않은 채 고개를 숙이고 서 있었다.'
      ]
    },
    blue: {
      image: 'media/blue/yuki-onna.webp',
      caption: '사와키 스우시 《백괴도권》(1737)에 그려진 유키온나 — 눈보라 속에 떠 있는 흰 소복의 설녀 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '유키온나(雪女, 설녀)는 일본의 눈 많은 산간 지방에서 폭설이 내리는 밤에 출몰한다고 전해지는 여성형 요괴다.',
            '창백한 피부와 긴 흑발, 흰 기모노 차림으로 눈 위를 미끄러지듯 걸으며, 발자국을 남기지 않고 차가운 숨결을 불어넣어 나그네를 얼려 죽인다고 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '문헌상 가장 이른 기록은 무로마치 시대 연가 시인 소기(宗祇)의 《소기쇼코쿠모노가타리》로, 에치고 지방의 눈 속에서 키가 세 길에 달하는 흰 여인을 목격한 일화가 전한다. 이후 사와키 스우시의 《백괴도권》(1737)과 도리야마 세키엔의 《화도 백귀야행》(1776)을 거치며 에도 시대 대표 겨울 요괴 도상으로 정착했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '지역에 따라 아기를 안고 지나가며 “아이를 안아 달라”고 청한 뒤 아이가 바위처럼 무거워져 사람을 눈 속에 파묻는 전승도 있고, 산속 오두막에서 노인을 얼려 죽이고 젊은 나무꾼에게는 비밀을 지킬 것을 조건으로 목숨을 살려 준 뒤 아내로 찾아온다는 라프카디오 헌의 《괴담》(1904) 판본이 가장 유명하다. 남편이 금기를 깨고 그날의 일을 발설하는 순간 유키온나는 흰 안개가 되어 사라진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '고바야시 마사키의 영화 《괴담》(1964)을 비롯해 만화 《지옥선생 누베》·《유유백서》·《게게게의 기타로》, 게임 《인왕》·《포켓몬스터》(눈여아) 등에서 얼음 속성의 신비롭고도 치명적인 설녀 캐릭터의 원형으로 폭넓게 재해석된다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — 사와키 스우시 《백괴도권》(1737) 유키온나',
          url: 'https://commons.wikimedia.org/wiki/File:Suushi_Yuki-onna.jpg'
        },
        {
          label: 'Wikipedia — Yuki-onna',
          url: 'https://en.wikipedia.org/wiki/Yuki-onna'
        },
        {
          label: '위키백과 — 유키온나',
          url: 'https://ko.wikipedia.org/wiki/%EC%9C%A0%ED%82%A4%EC%98%A8%EB%82%98'
        }
      ]
    }
  },
  {
    id: 'jorogumo',
    no: 174,
    nameKo: '조로구모',
    nameEn: 'JOROGUMO',
    nameOrig: 'Jorogumo / 絡新婦',
    aliases: ['무당거미 요괴', '여랑거미', 'Jorōgumo'],
    region: 'east-asia',
    regionLabel: 'JAPAN',
    caseType: 'entity',
    tags: ['일본', '키메라', '변신', '괴담'],
    summary: '아름다운 여인의 모습으로 남자를 유혹하거나 폭포 아래에 숨어 있다가 거대한 거미 다리와 거미줄로 휘감아 삼킨다는 일본의 거미 요괴.',
    culture: ['일본 에도 괴담·민속 전승'],
    origin: {
      firstRecorded: '에도 시대 《태평백물어》(1732) 및 도리야마 세키엔 《화도 백귀야행》(1776)',
      culture: '일본 에도 시대 괴담집 및 폭포·폐가 민속',
      spread: '일본 전역(특히 이즈 조렌 폭포 등 지명 전설)',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'arachne', type: 'similar_to', confidence: 'probable', note: '여인과 거미가 결합되어 실로 상대를 얽매는 동서양 거미 괴이 모티프의 대표적 대응 사례' }
    ],
    relatedIds: ['arachne'],
    ready: true,
    red: {
      image: 'media/red/jorogumo.webp',
      epigraph: '비파 소리를 따라간 나무꾼은 빈 옷만 남겼다.',
      paragraphs: [
        '폐쇄된 산간 여관 철거 작업이 이틀째 중단됐다. 대들보 철거반 두 명이 천장 어둠 속에서 기모노 소매 아래로 마디 굵은 여덟 개의 검은 다리가 서까래를 짚고 매달린 모습을 보고 사다리를 버린 채 내려왔다.',
        '현장 소장이 확인용으로 올린 헬멧캠 컷에는 대들보 사이로 성인 손목 굵기의 끈적한 흰 실만 겹겹이 쳐져 있었다.'
      ]
    },
    blue: {
      image: 'media/blue/jorogumo.webp',
      caption: '도리야마 세키엔 《화도 백귀야행》(1776)의 조로구모 — 불을 뿜는 새끼 거미들을 거느린 여인 형상의 거미 요괴 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '조로구모(絡新婦, 女郎蜘蛛)는 일본 전승에서 오래 묵은 무당거미가 요력을 얻어 인간을 홀리는 거미 요괴다.',
            '아름다운 여인의 모습이나 여인의 상반신에 거대한 거미의 하반신이 결합된 형태로 인적 드문 폭포·낡은 숙소에 나타나, 남자를 유혹한 뒤 튼튼한 거미줄로 휘감아 삼킨다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '한자 표기 ‘여랑지주(女郎蜘蛛)’는 실제 거미강 절지동물인 무당거미(Trichonephila clavata)의 일본명에서 유래했으며, 도리야마 세키엔은 《화도 백귀야행》(1776)에서 ‘얽어매는 신부’라는 뜻의 ‘락신부(絡新婦)’라는 한자를 붙였다. 에도 시대의 괴담집 《태평백물어》(1732)에는 19세 가량의 여인이 아기를 안고 무사에게 접근했다가 칼을 맞고 거대 거미로 정체를 드러낸 일화가 실려 있다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '시즈오카현 이즈의 조렌 폭포(浄蓮の滝) 전설에서는 폭포수에 도끼를 빠뜨린 나무꾼에게 아름다운 여인이 나타나 도끼를 돌려주며 자신의 존재를 비밀로 해 달라고 당부한다. 그러나 술에 취해 비밀을 발설한 나무꾼은 잠든 사이 거미줄에 감겨 폭포 아래로 끌려갔다고 한다. 반면 폭포에 빠진 사람을 구해 주는 수호신적 면모를 띤 지역 전승도 일부 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '동양 요괴물과 판타지 게임에서 아라크네(Arachne)와 맞먹는 대표적 거미 여성 괴수로 자리 잡았다. 만화 《XXX홀릭》·《귀멸의 칼날》, 게임 《인왕》·《페르소나》 시리즈 등에서 유혹과 포박의 상징으로 자주 등장한다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — 도리야마 세키엔 《화도 백귀야행》(1776) 조로구모',
          url: 'https://commons.wikimedia.org/wiki/File:SekienJorogumo.jpg'
        },
        {
          label: 'Wikipedia — Jorōgumo',
          url: 'https://en.wikipedia.org/wiki/Jor%C5%8Dgumo'
        },
        {
          label: '위키백과 — 조로구모',
          url: 'https://ko.wikipedia.org/wiki/%EC%A1%B0%EB%A1%9C%EA%B5%AC%EB%AA%A8'
        }
      ]
    }
  },
  {
    id: 'bes',
    no: 175,
    nameKo: '베스',
    nameEn: 'BES',
    nameOrig: 'Bes / Bs',
    aliases: ['베수', '아하', 'Bisu', 'Aha'],
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '정령', '괴수'],
    summary: '사자 갈기와 왜소한 다리, 길게 내민 혀와 험상궂은 정면 얼굴로 악령과 뱀을 쫓으며 가정과 산모를 지켰다는 고대 이집트의 수호 정령.',
    culture: ['고대 이집트 민간 신앙', '누비아·지중해 전승'],
    origin: {
      firstRecorded: '고대 이집트 중왕국 시대(기원전 2000년경) 상아 주술 지팡이 및 신왕국 사카라·덴데라 부조',
      culture: '고대 이집트·누비아 가정 수호 신앙',
      spread: '이집트 전역 및 페니키아·지중해(이비사섬 등) 일대',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/bes.webp',
      epigraph: '방 문턱에 쭈그린 작은 얼굴을 쫓아내지 마라.',
      paragraphs: [
        '유적지 인근 구시가지 민가의 영아실 감시 영상이다. 침대 발치 그늘에 성인 무릎 높이의 휘어진 다리를 한 털북숭이 존재가 긴 혀를 내민 채 문 쪽을 비스듬히 노려보고 있다.',
        '집주인은 영상을 확인하고도 신고하지 않았다. 그날 새벽 문턱 바로 바깥에서 독사 한 마리와 전갈 셋이 짓눌려 죽어 있었기 때문이다.'
      ]
    },
    blue: {
      image: 'media/blue/bes.webp',
      caption: '사카라 세라페움 출토 베스 석회암 입상 — 사자 귀·갈기와 굽은 다리, 정면 응시 도상이 뚜렷하다, 루브르 박물관 소장 N 437 (CC BY 2.5)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '베스(Bes)는 고대 이집트 전역에서 가장 대중적으로 숭배된 가정·출산·수면의 수호 정령이다.',
            '다른 이집트 신들의 엄숙한 측면상과 달리 짧은 다리와 불룩한 배, 사자 귀·갈기, 험상궂게 내민 혀를 드러낸 정면상으로 그려지며, 북과 칼로 악귀와 독사·전갈을 쫓아내어 산모와 아이를 지켰다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이름은 고대 이집트어에서 ‘사자’ 혹은 ‘모피’를 가리키는 어근과 연결되며, 중왕국 초기에는 ‘싸우는 자’라는 뜻의 ‘아하(Aha)’라는 이름의 수호령 도상으로 상아 주술 지팡이에 새겨졌다. 누비아 남부 기원설과 이집트 토착 사자 정령 기원설이 함께 논의되며, 신왕국 이후 단독 신격으로 확고히 자리 잡았다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '베스는 험상궂은 얼굴로 악귀·독사·전갈을 쫓아내고 북과 탬버린을 울려 출산 중인 산모와 갓난아기를 지킨다고 믿어졌다. 이 때문에 고대 이집트인들은 침대 머리판, 화장품 용기, 거울 손잡이, 부적에 베스의 얼굴을 새겼으며, 타웨레트와 함께 출산실 벽면을 지키는 단골 수호 존재로 등장한다. 프톨레마이오스 왕조 이후에는 지중해 전역으로 퍼져 이비사(Ibiza) 섬 지명의 유래가 되기도 했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '고대 이집트 특유의 유쾌하면서도 기괴한 도상 덕분에 역사 다큐멘터리와 판타지 소설 《케인 연대기》, 드라마 《문나이트》, 여러 RPG 게임에서 가정 수호령이나 난쟁이 전사형 신령으로 재해석된다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Louvre N437 Bes Statue from Saqqara',
          url: 'https://commons.wikimedia.org/wiki/File:Bes_Serapeum_of_Saqqara_Louvre_N437.jpg'
        },
        {
          label: 'Encyclopaedia Britannica — Bes',
          url: 'https://www.britannica.com/topic/Bes'
        },
        {
          label: 'Wikipedia — Bes',
          url: 'https://en.wikipedia.org/wiki/Bes'
        }
      ]
    }
  },
  {
    id: 'khepri',
    no: 176,
    nameKo: '케프리',
    nameEn: 'KHEPRI',
    nameOrig: 'Khepri / Ḫprj',
    aliases: ['케페르', '케페라', 'Kheper', 'Khepera'],
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '신격', '키메라'],
    summary: '인간의 몸통 위에 거대한 쇠똥구리 한 마리가 머리째 얹혀 있으며, 동틀 녘 태양을 굴려 올린다는 고대 이집트의 재생·여명 존재.',
    culture: ['고대 이집트 신화·장례 문헌'],
    origin: {
      firstRecorded: '고왕국 시대 《피라미드 텍스트》(기원전 24세기경) 및 신왕국 네페르타리 무덤(QV66) 벽화',
      culture: '고대 이집트 헬리오폴리스 태양·재생 신앙',
      spread: '이집트 전역 및 지중해권 스카라베 부적 문화',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/khepri.webp',
      epigraph: '동이 트기 전, 떠오르는 해는 검은 갑충의 모습이었다.',
      paragraphs: [
        '[분묘 보존팀 새벽 점검 메모] 일출 10분 전, 제3석실 통로 끝에서 마른 인간 체형의 직립 개체를 목격함. 목 위에는 사람 머리 대신 광택 없는 검은 갑충 몸통이 통째로 얹혀 있었다.',
        '일출 시각과 정확히 일치하는 분에 석실 내부 기온이 9도 급상승했으며, 통로 바닥에는 둥글게 뭉친 마른 진흙 덩어리 하나만 남았다.'
      ]
    },
    blue: {
      image: 'media/blue/khepri.webp',
      caption: '왕비들의 계곡 네페르타리 무덤(QV66) 벽화의 케프리 — 인간 신체 위에 스카라베(쇠똥구리)가 머리째 결합된 도상, 토리노 이집트 박물관 아카이브 (CC0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '케프리(Khepri)는 고대 이집트 신화에서 아침에 떠오르는 태양과 창조·재생을 상징하는 신격이다.',
            '거대한 쇠똥구리(스카라베) 자체로 묘사되거나, 인간의 몸통 위에 쇠똥구리 한 마리가 머리 대신 통째로 얹힌 극도로 이질적인 해부학 도상으로 그려져 동틀 녘 태양을 굴려 올리는 존재로 여겨졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 이집트어 ‘케페르(ḫpr)’는 ‘존재하게 되다’, ‘변화하다’, ‘태어나다’라는 동사이자 쇠똥구리를 가리키는 명사이기도 했다. 고대 이집트인들은 쇠똥구리가 둥근 쇠똥을 굴리는 모습을 하늘을 가로지르는 태양에 비유했고, 쇠똥 속에서 유충이 저절로 태어나는 듯 보이는 생태를 죽음 뒤의 부활과 자생적 창조의 징표로 해석했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《피라미드 텍스트》와 《암두아트》 등에서 케프리는 밤사이 명계(두아트)를 통과한 태양이 동쪽 지평선으로 다시 솟아오르는 여명의 위상으로 등장한다. 장례 의식에서는 망자의 심장 자리에 심장 스카라베를 놓아 영혼이 다시 태어나기를 기원했으며, 단독 신전보다는 태양신 라의 아침 형상이나 호신 부적의 중심 도상으로 널리 쓰였다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '곤충 자체가 머리를 대체한 파격적인 외형 덕분에 차이나 미에빌의 소설 《퍼디도 스트리트 스테이션》의 케프리 종족, 게임 《스마이트》·《어쌔신 크리드 오리진》, 《유희왕》 등 현대 SF·판타지 창작물에서 강렬한 이형(異形) 도상으로 재해석된다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — QV66 Tomb of Nefertari Khepri (Museo Egizio)',
          url: 'https://commons.wikimedia.org/wiki/File:Theban_region,_Valley_of_the_Queens,_QV_66,_Tomb_of_Nefertari,_1904-1935,_photo_73_of_227_-_Archivio_fotografico_Museo_Egizio,_Turin_C01697.jpg'
        },
        {
          label: 'Encyclopaedia Britannica — Khepri',
          url: 'https://www.britannica.com/topic/Khepri'
        },
        {
          label: 'Wikipedia — Khepri',
          url: 'https://en.wikipedia.org/wiki/Khepri'
        }
      ]
    }
  },
  {
    id: 'rangda',
    no: 177,
    nameKo: '랑다',
    nameEn: 'RANGDA',
    nameOrig: 'Rangda',
    aliases: ['칼론 아랑', 'Calon Arang'],
    region: 'southeast-asia',
    regionLabel: 'INDONESIA',
    caseType: 'entity',
    tags: ['동남아', '악마', '괴담'],
    summary: '길게 늘어진 혀와 휘어진 송곳니, 헝클어진 백발로 묘지와 숲에서 흑마술 악령 군단을 이끈다는 발리 힌두 신화의 마녀 여왕.',
    culture: ['인도네시아 발리 힌두 신화·민속'],
    origin: {
      firstRecorded: '11세기 자바 아이를랑가 왕 시대 《칼론 아랑》 설화 및 발리 전통 바롱·랑다 가면극',
      culture: '인도네시아 자바·발리 힌두 민속',
      spread: '발리 전역의 사원 의례 및 인도네시아 민간 전승',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'barong', type: 'influenced_by', confidence: 'confirmed', note: '발리 힌두 가면극의 르와 비네다 이원 균형에서 대립하는 쌍벽' }
    ],
    relatedIds: ['barong'],
    ready: true,
    red: {
      image: 'media/red/rangda.webp',
      epigraph: '밤마다 묘지 위로 긴 백발이 풀리면 문부터 잠가라.',
      paragraphs: [
        '민속학자가 사원 묘지 반얀나무 아래서 찍은 캠코더 정지 컷에는 발목까지 백발을 늘어뜨린 마른 노파가 가슴까지 처진 혀와 굽은 송곳니를 드러낸 채 허공에 손을 젓고 있었다.',
        '이튿날 마을 우물 세 곳이 검게 변하고 가축 열두 마리가 고열로 쓰러졌으나, 사원 사제는 “균형이 어긋났을 뿐”이라며 가면함 문만 다시 잠갔다.'
      ]
    },
    blue: {
      image: 'media/blue/rangda.webp',
      caption: '발리 우붓 세티아 다르마 가면 박물관 소장 전통 랑다 가면 — 튀어나온 눈, 굽은 송곳니, 길게 늘어진 혀가 특징이다 (CC BY-SA 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '랑다(Rangda)는 인도네시아 발리 힌두 신화에서 어둠과 흑마술, 역병을 주관하는 악령 여왕이자 악귀 군단 ‘레약(Leyak)’의 우두머리다.',
            '튀어나온 붉은 눈, 입 밖으로 굽어 나온 거대한 송곳니, 가슴까지 길게 늘어진 혀와 바닥에 끌리는 백발, 긴 손톱을 지닌 노파의 형상으로 숲의 영수 바롱과 영원한 균형 싸움을 벌인다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 자바어·발리어에서 ‘랑다(Rangda)’는 본래 ‘과부’를 뜻한다. 11세기 동자바 카후리판 왕국의 아일랑가 왕 치세에 전해지는 《칼론 아랑(Calon Arang)》 설화에서, 딸의 혼사가 막히자 여신 두르가에게 흑마술을 빌어 나라에 역병을 퍼뜨린 과부 마녀의 이야기가 발리의 사원 의례와 결합하며 현재의 도상으로 확립됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '발리 전통 가면극에서 랑다는 선과 숲의 수호 영수인 바롱(Barong)과 끝없는 싸움을 벌인다. 흥미로운 점은 발리 힌두 세계관의 ‘르와 비네다(Rwa Bhineda, 이원적 균형)’ 원리에 따라 랑다가 완전히 소멸되는 악이 아니라 파괴와 재생의 한 축으로 존중받으며, 사원의 신성한 랑다 가면 자체에도 영력이 깃든다고 믿어 함부로 다루지 않는 금기가 따른다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '발리 전통 예술의 가장 강렬한 시각 아이콘으로서 《여신전생》·《페르소나》 시리즈의 물리 반사 악마, 《파이널 판타지》·《던전 앤 드래곤》 계열 작품과 동남아 공포 영화에서 흑마술과 저주를 상징하는 존재로 자주 등장한다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Rangda Mask, Setia Darma House, Ubud',
          url: 'https://commons.wikimedia.org/wiki/File:078_Rangda,_Widow,_Setia_Darma_Mask_and_Puppet_House,_Ubud,_Bali,_photograph_by_Anandajoti_Bhikkhu.jpg'
        },
        {
          label: 'Encyclopaedia Britannica — Rangda',
          url: 'https://www.britannica.com/topic/Rangda'
        },
        {
          label: 'Wikipedia — Rangda',
          url: 'https://en.wikipedia.org/wiki/Rangda'
        }
      ]
    }
  },
  {
    id: 'lamassu',
    no: 178,
    nameKo: '라마수',
    nameEn: 'LAMASSU',
    nameOrig: 'Lamassu / Šēdu',
    aliases: ['셰두', '알라드', 'Shedu', 'Alad'],
    region: 'middle-east',
    regionLabel: 'MESOPOTAMIA',
    caseType: 'entity',
    tags: ['중동', '키메라', '괴수'],
    summary: '수염 난 인간의 머리에 거대한 황소나 사자의 몸통, 독수리의 날개를 결합한 채 성문과 궁궐을 수호한다는 고대 메소포타미아의 영수.',
    culture: ['메소포타미아·수메르·아시리아 신화'],
    origin: {
      firstRecorded: '기원전 3000년경 수메르 ‘람마(Lamma)’ 기록 및 기원전 9~7세기 신아시리아 님루드·코르사바드 궁전 석조 부조',
      culture: '고대 메소포타미아(수메르·아카드·아시리아) 수호 정령 신앙',
      spread: '메소포타미아 전역 및 페르시아 페르세폴리스 궁전 조형',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'mushussu', type: 'influenced_by', confidence: 'confirmed', note: '고대 메소포타미아 왕궁·성문 수호 부조 도상을 대표하는 바빌로니아·아시리아 신수 계보' }
    ],
    relatedIds: ['mushussu'],
    ready: true,
    red: {
      image: 'media/red/lamassu.webp',
      epigraph: '성문 어둠에 다섯째 발굽이 닿자 발소리가 뚝 멎었다.',
      paragraphs: [
        '고대 성채 도굴 현장에서는 굴착 장비와 밧줄만 그대로 놓여 있었고, 작업자 네 명은 장비를 버린 채 국경 밖으로 도주한 상태였다.',
        '현장에 떨어진 카메라에는 무너진 석문 안쪽 어둠 속에 턱수염 난 인면과 날개 달린 검은 황소 몸통이 찍혀 있었다. 비스듬히 찍힌 마지막 컷 속 바닥을 딛고 선 발굽은 분명 다섯 개였다.'
      ]
    },
    blue: {
      image: 'media/blue/lamassu.webp',
      caption: '님루드 북서 궁전 왕좌의 방 출토 아시리아 라마수 석조 부조(기원전 9세기) — 대영박물관 소장 (CC BY 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '라마수(Lamassu) 또는 셰두(Šēdu)는 고대 메소포타미아에서 왕궁과 도시의 성문을 지키는 거대한 수호 정령이다.',
            '수염 난 인간의 머리, 황소 또는 사자의 몸통, 독수리의 날개를 한 몸에 결합했으며, 정면과 측면에서 모두 자연스럽게 보이도록 다섯 개의 다리를 새긴 아시리아 성문 부조 도상으로 유명하다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '수메르어 ‘람마(Lamma)’는 본래 개인이나 도시를 신들 앞에서 중재하는 여성 수호 정령을 뜻했으나, 아카드·신아시리아 시대에 이르러 남성 수호령 ‘셰두’와 결합하며 님루드·니네베·두르샤루킨(코르사바드) 궁전 입구에 세워진 4~5미터급 거대 날개 달린 인면우신(人面牛身) 조형으로 발전했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '아시리아의 라마수 부조는 정면에서 보면 두 앞다리를 모아 서 있고, 측면에서 보면 네 다리로 성큼성큼 걷는 것처럼 보이도록 일부러 다섯 개의 다리를 조각한 독특한 착시 기법으로 유명하다. 악령과 적군의 침입을 막아 주며, 기원전 6세기 아케메네스 왕조 페르시아의 페르세폴리스 ‘만국의 문’에도 계승되었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '고대 근동 문명의 상징적 수호수로서 《던전 앤 드래곤》·《워해머 판타지》·《매직 더 개더링》 등 테이블탑 게임과 《페이트》 시리즈 등에서 성역의 파수꾼이나 신성·혼돈의 날개 달린 황소 괴수로 널리 차용된다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Lamassu from Nimrud, British Museum',
          url: 'https://commons.wikimedia.org/wiki/File:Lamassu_from_the_Throne_Room,_North-West_Palace_at_Nimrud,_British_Museum.jpg'
        },
        {
          label: 'Encyclopaedia Britannica — Lamassu',
          url: 'https://www.britannica.com/topic/lamassu'
        },
        {
          label: 'Wikipedia — Lamassu',
          url: 'https://en.wikipedia.org/wiki/Lamassu'
        }
      ]
    }
  },
  {
    id: 'cyclops',
    no: 179,
    nameKo: '키클롭스',
    nameEn: 'CYCLOPS',
    nameOrig: 'Cyclops / Κύκλωψ',
    aliases: ['사이클롭스', '폴리페모스', 'Polyphemus'],
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '거인', '괴수'],
    summary: '이마 한가운데 거대한 외눈 하나만을 지닌 채 동굴에서 양 떼를 치며 표류한 선원들을 산 채로 잡아먹는다는 그리스 신화의 거인족.',
    culture: ['고대 그리스·로마 신화'],
    origin: {
      firstRecorded: '호메로스 《오디세이아》 제9권 및 헤시오도스 《신통기》(기원전 8~7세기)',
      culture: '고대 그리스 서사시 및 지중해 화산·동굴 민속',
      spread: '그리스·로마 고전 문학 및 서구 판타지 전반',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/cyclops.webp',
      epigraph: '아무도 아니라는 외침 뒤에 동굴 입구가 막혔다.',
      paragraphs: [
      '해안 석회암 동굴에서 실종된 다이버의 방수 카메라가 사흘 뒤 밀려왔다.',
      '마지막 사 초 분량에는 천장에 등이 닿는 거대한 상반신이 어둠 속에 앉아 있었고, 양쪽 눈구멍이 매끈하게 닫힌 이마 한가운데서 흉터 진 외눈 하나가 손전등 빛을 향해 천천히 떠졌다. 이후 수색은 기상 악화로 무기한 중단됐다.'
    ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Funerary_proto-Attic_amphora_by_Polyphemos_painter_depicting_Odysseus_and_his_men_blinding_the_cyclops_Polyphemus_from_xxx_flickr_8706777442_b4db371a26_o.jpg (CC BY-SA 2.0)
      image: 'media/blue/cyclops.webp',
      caption: '기원전 650년경 ‘폴리페모스 화가’의 엘레우시스 원아티카 암포라 — 오디세우스 일행이 외눈 거인 폴리페모스의 눈을 찌르는 《오디세이아》 원전 도기, 엘레우시스 고고학박물관 소장 (CC BY-SA 2.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '키클롭스(Κύκλωψ, 복수형 키클로페스)는 그리스 신화에 등장하는 거대한 외눈박이 거인 종족이다.',
            '이마 한가운데 커다란 둥근 눈 하나만을 지녔으며, 신들의 벼락과 삼지창을 벼린 대장장이 거인 삼형제와 동굴에서 양 떼를 치며 선원들을 잡아먹던 야만적인 식인 목동 폴리페모스 계통으로 나뉜다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 그리스어 ‘키클롭스(Κύκλωψ)’는 ‘둥근(kyklos)’과 ‘눈(ōps)’의 합성어로 ‘둥근 눈을 가진 자’를 뜻한다. 현대 고생물학에서는 지중해 시칠리아·크레타·키프로스 등지의 동굴에서 발견된 멸종 난쟁이코끼리(Palaeoloxodon)의 두개골 가운데에 뚫린 거대한 비강(코 구멍)을 고대인들이 외눈 거인의 안와로 오인한 데서 신화가 싹텄다는 가설이 유력하게 제시된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '헤시오도스 《신통기》의 브론테스·스테로페스·아르게스 삼형제는 우라노스와 가이아의 자식으로, 제우스의 벼락과 포세이돈의 삼지창, 하데스의 투구를 벼려 주었다. 반면 《오디세이아》 제9권의 폴리페모스는 포세이돈의 아들로, 동굴에 갇힌 오디세우스의 부하들을 잡아먹다 스스로를 ‘아무도 아닌 자(우티스)’라 칭한 오디세우스에게 불타는 올리브 나무 말뚝으로 외눈을 찔려 실명한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '레이 해리하우젠의 《신밧드의 7번째 모험》(1958) 속 스톱모션 거인을 비롯해 《던전 앤 드래곤》, 《갓 오브 워》, 《드래곤즈 도그마》 등 수많은 영화와 게임에서 압도적인 완력과 외눈이라는 취약점을 동시에 지닌 고전적 거인 괴수로 자리 잡았다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikisource — Homer, Odyssey Book 9 (Cyclops)',
          url: 'https://en.wikisource.org/wiki/The_Odyssey_(Butler)/Book_IX'
        },
        {
          label: 'Wikimedia Commons — Odilon Redon, The Cyclops (c. 1914)',
          url: 'https://commons.wikimedia.org/wiki/File:Odilon_Redon_-_The_Cyclops,_c._1914.jpg'
        },
        {
          label: 'Wikipedia — Cyclopes',
          url: 'https://en.wikipedia.org/wiki/Cyclopes'
        }
      ]
    }
  },
  {
    "id": "lindworm",
    "no": 180,
    "nameKo": "린트부름",
    "nameEn": "LINDWORM",
    "nameOrig": "Lindworm / Lindorm",
    "aliases": [
      "린드웜",
      "린도름",
      "Lindorm",
      "Lindwurm"
    ],
    "region": "nordic",
    "regionLabel": "NORDIC",
    "caseType": "entity",
    "tags": [
      "북유럽",
      "유럽",
      "드래곤",
      "괴수"
    ],
    "summary": "날개 없이 길게 늘어진 뱀 몸통에 튼튼한 앞다리 두 개만 달린 채 숲과 강가, 무덤터를 기어 다니는 북유럽·게르만 전승의 용.",
    "culture": [
      "스칸디나비아·노르드 민속",
      "게르만·알프스 전승"
    ],
    "origin": {
      "firstRecorded": "11세기 스웨덴 룬석(람순드 암각 등) 및 중세 독일·북유럽 연대기·문장 도상(15세기 쉴트베르거 사본 등)",
      "culture": "스칸디나비아 및 중부 게르만 용 전승",
      "spread": "스웨덴·덴마크·노르웨이 및 독일·오스트리아(클라겐푸르트 등)",
      "certainty": "confirmed"
    },
    "relations": [],
    "relatedIds": [],
    "ready": true,
    "red": {
      "image": "media/red/lindworm.webp",
      "epigraph": "뒷발 자국이 없는데 길 위의 가축이 사라졌다.",
      "paragraphs": [
        "외양간 빗장이 꺾인 다음 날, 임도를 달리던 화물차 블랙박스에 낯선 궤적이 남았다. 눈밭 위엔 폭 1미터가 넘는 끌린 흔적과 앞발톱 자국 두 줄뿐이었다.",
        "커브를 도는 전조등 앞으로 날개 없는 녹갈색 몸통이 두 앞발만으로 자갈밭을 파헤치며 가로질렀고, 경적이 울리자 몸을 둥글게 말아 비탈을 굴러 내려왔다."
      ]
    },
    "blue": {
      "image": "media/blue/lindworm.webp",
      "caption": "요하네스 쉴트베르거 여행기 필사본(약 1477년)에 그려진 린트부름과 유니콘 — 날개 없이 길게 뻗은 뱀형 용의 도상 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "린트부름(Lindworm, 스칸디나비아어 Lindorm)은 북유럽과 게르만 권역에 널리 전해지는 날개 없는 용(또는 거대 뱀형 괴수)이다.",
            "네 다리와 날개를 지닌 서유럽 드래곤과 달리 기다란 뱀의 몸통에 굵은 앞다리 두 개만 달려 있거나 아예 다리가 없는 형상으로 묘사되며, 숲과 무덤터를 기어 다니며 꼬리를 물고 바퀴처럼 구른다는 전승도 지닌다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "고대 노르드어 ‘린드오름르(linnormr)’와 고대 고지독일어 ‘린트부름(lintwurm)’은 ‘구불구불한 뱀(lind)’과 ‘벌레·뱀(ormr/wurm)’이 결합된 말로, 중세에는 피나무(Linde) 숲에 숨어 사는 용으로 민간 어원화되기도 했다. 11세기 스웨덴의 룬석 조각에서부터 15세기 독일 사본과 오스트리아 클라겐푸르트의 도시 문장·분수 조형에 이르기까지 뚜렷한 시각 계보를 남겼다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "스칸디나비아 민담에서 린트부름은 꼬리를 입에 물고 바퀴처럼 굴러 추적한다는 기괴한 습성으로 공포의 대상이 되었으며, 19세기 스웨덴 남부 스몰란드 지방에서는 실제 목격담과 현상금이 걸릴 정도로 민속적 실재감이 강했다. 덴마크 민담 〈린트부름 왕자〉에서는 뱀 허물을 벗지 못한 저주받은 왕자를 신부가 일곱 겹의 옷을 벗기며 구원하는 서사로도 전해진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "서양 판타지 문학과 RPG에서 와이번·드레이크와 구별되는 ‘날개 없는 이족(二足) 장사형 용’ 분류로 정착했다. 《던전 앤 드래곤》·《패스파인더》·《배틀 브라더스》·《엘든 링》 등 다양한 게임에서 숲과 습지를 누비는 원시적 용족으로 등장한다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikimedia Commons — Schiltberger Manuscript (c. 1477), Lindwurm",
          "url": "https://commons.wikimedia.org/wiki/File:Schiltberger_Lindwurm_vnd_einhiren.jpg"
        },
        {
          "label": "Wikipedia — Lindworm",
          "url": "https://en.wikipedia.org/wiki/Lindworm"
        },
        {
          "label": "위키백과 — 린트부름",
          "url": "https://ko.wikipedia.org/wiki/%EB%A6%B0%ED%8A%B8%EB%B6%80%EB%A6%84"
        }
      ]
    },
    "hidden": false
  },
  {
    id: 'vampire',
    no: 181,
    nameKo: '뱀파이어',
    nameEn: 'VAMPIRE',
    nameOrig: 'Vampire / Вампир',
    aliases: ['흡혈귀', '스트리고이', '우피르', 'Strigoi', 'Upir'],
    region: 'europe',
    regionLabel: 'EASTERN EUROPE',
    caseType: 'entity',
    tags: ['유럽', '언데드', '변신', '괴담'],
    summary: '무덤 속에서 썩지 않고 부풀어 오른 채 밤마다 걸어 나와 산 자와 가축의 피를 빨아들이는 동유럽·발칸 민속의 흡혈 시귀.',
    culture: ['슬라브·발칸·동유럽 민속', '서구 고딕 문학'],
    origin: {
      firstRecorded: '11세기 고대 러시아 ‘우피르(Upir)’ 기록 및 1725~1732년 세르비아 페타르 블라고예비치·아르놀트 파올레 오스트리아 군의관 공식 보고서',
      culture: '동유럽 슬라브·발칸(세르비아·루마니아·불가리아) 장례 민속',
      spread: '18세기 서유럽 계몽기 논쟁 및 전 세계 대중문화',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/vampire.webp',
      epigraph: '무덤에서 나온 시신은 썩지 않고 입가만 붉었다.',
      paragraphs: [
        "매장 석 달째인 시신이 관 뚜껑을 밀고 나온 채 발견됐다. 부패는 전혀 없었고 복부가 팽창한 채 안면이 검붉게 충혈되어 있었다.",
        "순찰대 바디캠엔 흙 묻은 수의의 시신이 목덜미 찢어진 염소 위에 엎드려 있다가 빛을 받자 굳은 관절을 꺾으며 묘비 뒤로 물러나는 2초가 남았다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Legends_of_Terror!_(illustration,_page_129).jpg (Public domain)
      image: 'media/blue/vampire.webp',
      caption: '로버트 시모어 《공포의 전설(Legends of Terror!)》(1826, p.129) 〈죽은 자를 깨우지 말라〉 목판화 — 무덤에서 창백한 모습으로 일어서는 고전 흡혈귀 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '뱀파이어(Vampire)는 죽은 자가 무덤에서 되살아나 밤중에 산 사람이나 가축의 피와 생기를 빨아먹는다고 믿어진 동유럽·발칸 민속의 불사(언데드) 존재다.',
            '19세기 고딕 문학의 창백한 귀족 이미지와 달리 원전 민속에서는 피를 머금어 얼굴이 검붉고 배가 부푼 채 흙 묻은 수의를 입은 투박한 시신에 가까웠으며, 말뚝·마늘·화장으로 제압된다고 여겨졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '어원은 슬라브어 ‘우피르(upyr)’와 발칸·세르비아어 ‘밤피르(vampir)’에서 유래했으며, 루마니아에서는 ‘스트리고이(strigoi)’, 그리스에서는 ‘브리콜라카스(vrykolakas)’로 불렸다. 1725년 세르비아의 페타르 블라고예비치와 1732년 아르놀트 파올레 사건에서 오스트리아 제국 군의관들이 직접 무덤을 파헤쳐 작성한 공식 검시 보고서가 서유럽에 번역되며 ‘뱀파이어’라는 단어가 전 유럽으로 확산됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '발칸 민속에서는 매장 의식이 어긋나거나 고양이가 시신을 뛰어넘는 경우, 혹은 생전에 마술을 부리거나 비명횡사한 이가 시귀로 되살아난다고 여겼다. 이를 막기 위해 관 속에 마늘·겨자씨·철못을 넣거나, 부패하지 않고 입가에 피가 고인 시신을 발견하면 산사나무·물푸레나무 말뚝으로 심장을 꿰뚫고 목을 베어 화장하는 제령 의식을 치렀다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '존 폴리도리의 《뱀파이어》(1819), 셰리든 르 파뉴의 《카르밀라》(1872), 브램 스토커의 《드라큘라》(1897)를 거치며 매혹적이고 귀족적인 밤의 지배자 원형이 확립됐다. 이후 영화 《노스페라투》, 《뱀파이어와의 인터뷰》, 게임 《캐슬바니아》 등 전 세계 호러·판타지 문화의 핵심 축이 되었다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Execution of the Vampire by René de Moraine (1851)',
          url: 'https://commons.wikimedia.org/wiki/File:Execution_of_the_Vampire_by_Ren%C3%A9_de_Moraine.png'
        },
        {
          label: 'Encyclopaedia Britannica — Vampire',
          url: 'https://www.britannica.com/topic/vampire'
        },
        {
          label: 'Wikipedia — Vampire',
          url: 'https://en.wikipedia.org/wiki/Vampire'
        }
      ]
    }
  },
  {
    id: 'oni',
    no: 182,
    nameKo: '오니',
    nameEn: 'ONI',
    nameOrig: 'Oni / 鬼',
    aliases: ['슈텐도지', '적귀', '청귀', 'Shuten-dōji'],
    region: 'east-asia',
    regionLabel: 'JAPAN',
    caseType: 'entity',
    tags: ['일본', '악마', '거인', '괴담'],
    summary: '이마에 굵은 뿔과 날카로운 송곳니를 지니고 쇠몽둥이를 휘두르며 산악과 지옥에서 인간을 탐식한다는 일본의 대표 악귀.',
    culture: ['일본 민속·불교 지옥도·에마키 전승'],
    origin: {
      firstRecorded: '헤이안 시대 《일본영이기》(9세기) 및 《곤자쿠모노가타리슈》(12세기) · 《오에야마 에마키》',
      culture: '일본 고대 음양도·불교 나찰/옥졸 관념과 산악 악령 신앙의 결합',
      spread: '일본 전역의 절분(세쓰분) 의례 및 민담',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/oni.webp',
      epigraph: '산문 너머 쇠몽둥이 울음이 들리면 등불부터 껐다.',
      paragraphs: [
        '“산사태 수색 종료. 폐사찰 대문 안쪽에서 문틀보다 큰 붉은 어깨와 굽은 뿔을 목격해 전원 철수했습니다. 곰이 아닙니다. 손에 녹슨 철봉을 끌고 있었습니다.”',
        '대원들이 철수하며 남긴 바디캠 정지 컷 아래, 마당 흙바닥에는 누구 것인지 모를 볶은 콩 한 줌이 반원 모양으로 흩뿌려져 있었다.'
      ]
    },
    blue: {
      image: 'media/blue/oni.webp',
      caption: '에도 시대 판화 〈콩을 맞는 오니〉 — 절분(세쓰분) 의례에서 볶은 콩을 피해 달아나는 뿔 달린 악귀 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '오니(鬼)는 일본 민속과 문학, 불교 설화에서 가장 널리 알려진 악귀이자 요괴다.',
            '주로 붉거나 푸른 피부에 험상궂은 얼굴, 이마에 돋은 한두 개의 뿔과 날카로운 송곳니를 지니고 호랑이 가죽 훈도시와 철제 몽둥이(가나보)를 든 거구의 형상으로 그려진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '일본어 ‘오니’는 본래 ‘숨어 보이지 않는 존재’를 뜻하는 고어 ‘오누(隠)’에서 비롯했다는 설이 유력하다. 헤이안 시대 초기에는 정체를 알 수 없는 역병이나 원령을 가리켰으나, 불교의 지옥 옥졸(나찰)과 음양도의 귀문(북동쪽, 축·인 방위 — 소의 뿔과 호랑이 가죽) 관념이 결합하면서 현재의 시각적 도상이 완성됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '오에야마의 두목 슈텐도지와 라쇼몬의 이바라키도지 설화처럼 산성에 거처를 두고 사람을 납치해 잡아먹는 포악한 괴물로 전승되며, 입춘 전날인 절분(세쓰분)에는 “귀신은 밖으로, 복은 안으로”를 외치며 볶은 콩을 뿌려 쫓아내는 풍습이 오늘날까지 이어진다. 반면 아키타현의 나마하게처럼 액운을 쫓고 마을을 수호하는 방문신 성격의 변주도 존재한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '《모모타로》 같은 전래동화부터 만화 《귀멸의 칼날》·《이누야샤》·《우루세이 야츠라》, 게임 《인왕》·《데드 바이 데이라이트》에 이르기까지 일본 대중문화 전반에서 가장 빈번히 변주되는 악귀 원형이다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Oni pelted by beans (Edo print)',
          url: 'https://commons.wikimedia.org/wiki/File:Oni_pelted_by_beans.jpg'
        },
        {
          label: 'Encyclopaedia Britannica — Oni',
          url: 'https://www.britannica.com/topic/oni'
        },
        {
          label: 'Wikipedia — Oni',
          url: 'https://en.wikipedia.org/wiki/Oni'
        }
      ]
    }
  },
  {
    id: 'qilin',
    no: 183,
    nameKo: '기린',
    nameEn: 'QILIN',
    nameOrig: 'Qilin / 麒麟',
    aliases: ['키린', '인수', 'Kirin', 'Kylin'],
    region: 'east-asia',
    regionLabel: 'EAST ASIA',
    caseType: 'entity',
    tags: ['중국', '한국', '일본', '괴수'],
    summary: '사슴의 몸과 소의 꼬리, 비늘 덮인 가죽과 살로 감싼 외뿔을 지니고 성인이 나타날 때만 모습을 드러낸다는 동아시아의 영수.',
    culture: ['중국 고대 유가·서수 전승', '한국·일본 동아시아 전승'],
    origin: {
      firstRecorded: '《시경》 〈인지지〉 · 《춘추좌씨전》(애공 14년) 및 《설문해자》(후한)',
      culture: '중국 선진(先秦) 시대 사령(四靈) 신앙',
      spread: '중국·한국·일본·베트남 등 동아시아 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/qilin.webp',
      epigraph: '풀잎 하나 꺾지 않는 발굽이 스친 자리는 늘 푸르렀다.',
      paragraphs: [
        '고산 보호구역 야간 트레일캠 사진 속 사족 동물은 사슴보다 훨씬 크고 등줄기에 두꺼운 비늘이 겹쳐 있었으며, 이마 한가운데 살로 덮인 듯 뭉툭한 외뿔이 돋아 있었다.',
        '생태팀은 다음 날 현장을 밟고 지나간 흔적을 찾지 못했다. 발굽이 스친 고사목 세 그루에서만 계절에 맞지 않는 새순이 돋아 있었을 뿐이다.'
      ]
    },
    blue: {
      image: 'media/blue/qilin.webp',
      caption: '18~19세기 청대 화첩 〈공자가 사냥터에서 기린을 알아보다〉 — 비늘과 뿔을 지닌 동아시아 고전 기린 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '기린(麒麟)은 용·봉황·거북과 함께 동아시아 ‘사령(四靈)’으로 꼽히는 상서로운 상상 동물로, 수컷을 기(麒), 암컷을 린(麟)이라 한다.',
            '사슴의 몸체에 소의 꼬리, 말의 발굽, 용과 닮은 머리와 살로 감싼 이마의 외뿔, 온몸을 덮은 비늘을 지녔으며, 살아 있는 풀이나 벌레를 해치지 않고 오직 성군이나 성인이 날 때만 모습을 드러낸다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《시경》과 《춘추》, 후한 허신의 《설문해자》에서 ‘인수(仁獸, 어진 짐승)’로 정의됐으며, 뿔 끝에 부드러운 살이 덮여 있어 다른 생물을 찌르지 않는다고 기록됐다. 15세기 명나라 정화의 원정대가 동아프리카에서 실제 기린(Giraffe)을 데려오자 이를 전설의 기린으로 여겼고, 이 때문에 한국어·일본어에서는 지금도 그 동물을 기린이라 부른다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '살아 있는 풀을 밟지 않고 산 벌레를 먹지 않을 만큼 살생을 피하며, 오직 덕이 높은 성군이나 성인이 세상에 나타날 때만 모습을 드러낸다고 믿어졌다. 공자가 태어날 때 기린이 옥서를 물고 나타났고, 노나라 사냥터에서 다친 기린이 잡히자 공자가 자신의 도가 다했음을 탄식하며 《춘추》 집필을 멈췄다는 ‘획린절필(獲麟絕筆)’ 고사가 유명하다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '동아시아 건축 조각과 문장 도상으로 널리 쓰이며, 게임 《몬스터 헌터》의 고룡 키린, 《포켓몬스터》, 《십이국기》 등 현대 판타지에서는 번개나 신성력을 다루는 고고한 영수로 자주 재해석된다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Confucius identifying a qilin (18th–19th c.)',
          url: 'https://commons.wikimedia.org/wiki/File:Confucius_identifying_a_qilin_during_a_hunt_(18th-19th_century)_-_%27Anedoctes_from_the_life_of_Confucius%27,_after_Qiu_Ying_(1494-1554)_and_Wen_Zhengming_(1470-1559).jpg'
        },
        {
          label: 'Encyclopaedia Britannica — Qilin',
          url: 'https://www.britannica.com/topic/qilin'
        },
        {
          label: 'Wikipedia — Qilin',
          url: 'https://en.wikipedia.org/wiki/Qilin'
        }
      ]
    }
  },
  {
    id: 'nehebkau',
    no: 184,
    nameKo: '네헤브카우',
    nameEn: 'NEHEBKAU',
    nameOrig: 'Nehebkau / Nḥb-kꜣw',
    aliases: ['네헤브카', 'Nehebu-Kau'],
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '신격', '키메라', '드래곤'],
    summary: '길게 굽이치는 뱀의 몸통에 인간의 팔다리가 돋아났거나 뱀 머리를 한 인간 형상으로 명계의 입구를 지키며 영혼과 육체를 잇는다는 고대 이집트의 뱀 정령.',
    culture: ['고대 이집트 장례·명계 신화'],
    origin: {
      firstRecorded: '고왕국 《피라미드 텍스트》(기원전 24세기경) 및 신왕국 《사자의 서》 제87장 파피루스',
      culture: '고대 이집트 원초 뱀 신앙 및 명계 수호 전승',
      spread: '이집트 전역의 장례 파피루스 및 파이앙스 부적',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/nehebkau.webp',
      epigraph: '어둠 속 뱀의 몸통에 왜 사람의 손가락이 달려 있었는가?',
      paragraphs: [
        '“뱀이 내 팔목을 잡으려 한 게 아니라, 부서진 봉인을 다시 눌러 닫고 있었습니다.” 지하 묘실 복원 엔지니어가 사직서와 함께 남긴 사진에는 무너진 석관 옆에서 고개를 쳐든 굵은 비늘 뱀이 찍혀 있었다.',
        '그 몸통 양옆으로 돋아난 마른 인간의 팔다리가 석벽 봉인을 짚고 버틴 자리는 사진이 찍힌 뒤에도 굳어 있었다.'
      ]
    },
    blue: {
      image: 'media/blue/nehebkau.webp',
      caption: '이집트 제19왕조 《사자의 서》 제87장 파피루스 삽화 — 인간의 팔다리를 지닌 뱀 정령 네헤브카우 도상 (CC BY-SA 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '네헤브카우(Nehebkau)는 고대 이집트 신화에서 죽은 자의 영혼(바)과 생명력(카)을 결합시키고 명계(두아트)의 입구를 지키는 원초적 뱀 신령이다.',
            '주로 뱀 머리와 뱀 꼬리를 지닌 인간형이나 길게 굽이치는 뱀의 몸통에 인간의 팔다리가 돋아난 모습으로 묘사되며, 드물게는 두 목에 머리가 둘 달렸거나 꼬리 끝에도 머리가 붙은 이형 도상으로 전승된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이름 ‘네헤브카우(Nḥb-kꜣw)’는 ‘카(영혼·생명력)를 엮어 주는 자’라는 뜻을 지닌다. 초기 《피라미드 텍스트》에서는 통제하기 어려운 위험한 독사 정령으로 경계받았으나, 아툼(Atum)에게 제압된 뒤부터는 태양신 라의 밤 배를 호위하고 파라오와 망자에게 생명력을 공급하는 강력한 수호 존재로 자리매김했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《사자의 서》 제87장에는 망자가 네헤브카우의 형상으로 변신해 영원한 재생을 얻는 주문이 실려 있으며, 이집트인들은 뱀과 전갈의 독을 막아 주는 파이앙스 부적으로 네헤브카우가 손에 제물 그릇을 든 작은 입상을 지니고 다녔다. 해마다 나일강 범람이 끝나고 파종기가 시작되는 날에는 그의 이름을 딴 축제가 열렸다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '인간의 팔다리가 달린 뱀이라는 독특한 해부학적 도상 덕분에 고대 이집트 신화 연구서와 보드게임, 《유희왕》·《여신전생》 계열 크리처 디자인에서 이질적인 파충류 신령 모티프로 참고된다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Nehebkau, Spell 87, Book of the Dead',
          url: 'https://commons.wikimedia.org/wiki/File:Nehebkau_-_Spell-87_-Book_of_the_Dead.jpg'
        },
        {
          label: 'Encyclopaedia Britannica — Nehebkau',
          url: 'https://www.britannica.com/topic/Nehebkau'
        },
        {
          label: 'Wikipedia — Nehebkau',
          url: 'https://en.wikipedia.org/wiki/Nehebkau'
        }
      ]
    }
  },
  {
    id: 'gandaberunda',
    no: 185,
    nameKo: '간다베룬다',
    nameEn: 'GANDABERUNDA',
    nameOrig: 'Gandaberunda / गण्डभेरुण्ड',
    aliases: ['베룬다', '쌍두수리', 'Berunda', 'Bherunda'],
    region: 'south-asia',
    regionLabel: 'INDIA',
    caseType: 'entity',
    tags: ['인도', '괴조', '괴수'],
    summary: '두 개의 맹금 머리와 압도적인 날개로 코끼리와 사자를 양 발톱에 하나씩 낚아채 날아오른다는 인도 신화의 거대 쌍두 괴조.',
    culture: ['남인도 힌두 신화·사원 조각 전승'],
    origin: {
      firstRecorded: '중세 힌두 푸라나 문헌 및 11~16세기 남인도 호이살라·비자야나가라·켈라디 사원 석조 부조',
      culture: '인도 비슈누파·남인도(카르나타카) 왕권 상징 신화',
      spread: '인도 남부 전역(마이소르 왕국 및 카르나타카주 공식 문장)',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'sharabha', type: 'influenced_by', confidence: 'confirmed', note: '힌두 푸라나 신화에서 비슈누파와 시바파의 대결 화신으로 맞선 쌍벽' }
    ],
    relatedIds: ['sharabha'],
    ready: true,
    red: {
      image: 'media/red/gandaberunda.webp',
      epigraph: '두 부리가 구름을 가르자 강가의 거수도 들려 올랐다.',
      paragraphs: [
        '몬순 폭우 직전 추락한 산림청 드론이 마지막으로 보낸 한 컷에는 송전탑 폭을 넘는 검은 날개 아래로 굵은 목 둘을 갈라 맹금 머리 두 개를 단 거조가 비구름을 찢고 있었다.',
        '양쪽 발톱에 하나씩 움켜쥐고 올라가는 것은 다 자란 소 한 마리씩이었다.'
      ]
    },
    blue: {
      image: 'media/blue/gandaberunda.webp',
      caption: '인도 카르나타카주 켈라디 라메슈와라 사원 천장의 간다베룬다 석조 부조 — 양 발톱과 부리에 코끼리·사자를 움켜쥔 쌍두 괴조 도상 (CC BY-SA 3.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '간다베룬다(Gaṇḍabheruṇḍa)는 인도 힌두 신화에 등장하는 두 개의 머리를 지닌 초대형 맹금 괴수다.',
            '압도적인 날개와 완력을 갖춘 쌍두의 거대 맹금으로서 양쪽 발톱에 거대한 코끼리나 사자를 한 마리씩 움켜쥔 채 하늘로 솟구치는 도상으로 왕권과 무적의 힘을 상징했다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '산스크리트어 ‘간다(gaṇḍa, 강력한·거대한)’와 ‘베룬다(bheruṇḍa, 무시무시한 맹금)’가 합쳐진 이름이다. 비슈누파와 시바파 사이의 신화적 우위 경쟁 속에서, 시바의 분신인 여덟 다리 괴수 샤라바(Sharabha)를 제압하기 위해 비슈누(나라심하)가 현현한 궁극의 쌍두 맹금 형상으로 체계화됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '전승에서 간다베룬다는 샤라바와 18일간 격전을 벌인 끝에 승리했다고 전해지며, 무적의 힘과 왕권을 상징하는 도상으로 찰루키아·호이살라·비자야나가라 제국과 마이소르 왕국의 금화·사원 천장 부조·군기에 널리 새겨졌다. 오늘날에도 인도 카르나타카주의 공식 주 문장으로 사용되고 있다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '인도 남부의 전통 건축과 문장학에서 살아 있는 상징으로 이어지며, 현대 판타지 게임과 《여신전생》 계열 신화 도감, 인도 서사 판타지 소설에서 최상위 거대 괴조로 등장한다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Gandaberunda Relief, Rameshwara Temple, Keladi',
          url: 'https://commons.wikimedia.org/wiki/File:Relief_of_Gandaberunda_bird_(two_headed)_in_the_Rameshwara_temple_at_Keladi.jpg'
        },
        {
          label: 'Wikipedia — Gandaberunda',
          url: 'https://en.wikipedia.org/wiki/Gandaberunda'
        }
      ]
    }
  },
  {
    id: 'mushussu',
    no: 186,
    nameKo: '무슈후슈',
    nameEn: 'MUSHUSSU',
    nameOrig: 'Mushussu / Mušḫuššu',
    aliases: ['시루슈', '무쉬후쉬', '바빌론의 용', 'Sirrush'],
    region: 'middle-east',
    regionLabel: 'MESOPOTAMIA',
    caseType: 'entity',
    tags: ['중동', '드래곤', '키메라', '괴수'],
    summary: '뿔 달린 뱀의 머리와 비늘 몸통, 사자의 앞발, 독수리의 뒷발, 전갈의 침을 단 꼬리를 지닌 고대 바빌로니아의 신성 용수.',
    culture: ['고대 바빌로니아·메소포타미아 신화'],
    origin: {
      firstRecorded: '기원전 22세기 수메르·에쉬눈나 기록 및 기원전 575년경 바빌론 이슈타르의 문 유약 벽돌 부조',
      culture: '고대 메소포타미아 마르두크 신앙 및 바빌론 성문 도상',
      spread: '메소포타미아 전역 및 구약 외경 〈벨과 용〉 전승',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'lamassu', type: 'influenced_by', confidence: 'confirmed', note: '고대 메소포타미아 왕궁·성문 수호 부조 도상을 대표하는 바빌로니아·아시리아 신수 계보' }
    ],
    relatedIds: ['lamassu'],
    ready: true,
    red: {
      image: 'media/red/mushussu.webp',
      epigraph: '앞발은 사자였고, 뒷발은 맹금의 발톱이었다.',
      paragraphs: [
        '고대 성벽 유적 외곽 비포장도로에서 채취된 석고 발자국 본 두 쌍이 감정소에서 반려됐다. 같은 보폭으로 이어진 흔적인데 앞발은 둥근 대형 맹수 발바닥이었고 뒷발은 세 발가락 맹금 자국이었기 때문이다.',
        '같은 밤 도로 블랙박스에는 긴 뱀 목과 뿔 달린 머리를 쳐든 네 발 짐승이 모래먼지를 일으키며 차 앞을 가로지르는 장면이 남았다.'
      ]
    },
    blue: {
      image: 'media/blue/mushussu.webp',
      caption: '기원전 575년경 바빌론 이슈타르의 문 유약 벽돌 부조의 무슈후슈 — 뱀 머리·사자 앞발·독수리 뒷발을 갖춘 바빌론 용 도상, 페르가몬 박물관 소장 (CC0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '무슈후슈(Mušḫuššu)는 고대 바빌론의 수호신 마르두크를 섬기는 신성한 용형 키메라 괴수다.',
            '가늘고 긴 목 위에 뿔과 갈라진 혀를 지닌 뱀 머리가 달렸고 온몸은 비늘로 덮여 있으며, 사자의 앞발과 독수리의 뒷발, 전갈의 독침 꼬리를 결합한 정교한 합성 형상으로 이슈타르의 문에 새겨졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '수메르어 ‘무슈후슈(muš-ḫuš)’는 ‘붉은 뱀’ 또는 ‘사납고 광채 나는 뱀’을 뜻한다. 초기에는 에쉬눈나의 신 티슈파크와 닌아주·닌기슈지다의 상징 짐승이었으나, 바빌론이 메소포타미아의 패권을 장악하면서 최고신 마르두크와 그의 아들 나부의 성수로 흡수됐다. 과거 고고학계에서는 쐐기문자 오독으로 ‘시루슈(Sirrush)’라고도 불렀다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '기원전 6세기 네부카드네자르 2세가 세운 바빌론 이슈타르의 문에 황소(아다드의 상징)와 번갈아 수십 마리가 유약 벽돌 부조로 장식되었다. 19세기 말 페르가몬 박물관 발굴단장 로베르트 콜데바이가 부조의 해부학적 일관성에 주목하면서, 20세기 초 미확인동물학계에서는 실존 미확인 파충류로 추측되기도 했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '고대 메소포타미아 문명을 대표하는 용 도상으로서 《여신전생》·《페이트》·《문명》·《파이널 판타지》 등 다양한 게임과 역사 창작물에서 바빌론의 수호 용으로 등장한다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Mušḫuššu, Ishtar Gate (Pergamon Museum)',
          url: 'https://commons.wikimedia.org/wiki/File:Mushussu-Ishtar-Gate.png'
        },
        {
          label: 'Wikipedia — Mušḫuššu',
          url: 'https://en.wikipedia.org/wiki/Mu%C5%A1%E1%B8%ABu%C5%A1%C5%A1u'
        }
      ]
    }
  },
  {
    id: 'centaur',
    no: 187,
    nameKo: '켄타우로스',
    nameEn: 'CENTAUR',
    nameOrig: 'Centaur / Κένταυρος',
    aliases: ['센타우르', '센타우로스', '케이론', 'Chiron'],
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '키메라', '괴수'],
    summary: '허리 위는 거친 인간의 상반신, 허리 아래는 야생마의 네 다리와 몸통이 결합되어 산악과 숲을 질주한다는 그리스 신화의 반인반마.',
    culture: ['고대 그리스·로마 신화'],
    origin: {
      firstRecorded: '호메로스 《일리아스》·《오디세이아》(기원전 8세기) 및 기원전 5세기 파르테논 신전 남쪽 메토프 조각',
      culture: '고대 그리스 테살리아 산악 민속 및 고전 서사시',
      spread: '그리스·로마 전역 및 서구 천문학(궁수자리)·판타지 문화',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/centaur.webp',
      epigraph: '안개 너머 솟은 것은 기수가 아니라 말과 이어진 등이었다.',
      paragraphs: [
        '밀렵 감시용 적외선 트레일캠 사진을 처음 본 단속반은 야간에 말을 탄 밀렵꾼으로 오인했다.',
        '프레임을 확대하자 말의 목이 시작되어야 할 자리에 털이 덥수룩한 인간의 상반신과 양팔이 곧바로 이어져 있었다. 이튿날 바위 능선 아래서는 부서진 포도주병 조각과 말발굽 자국만 발견됐다.'
      ]
    },
    blue: {
      image: 'media/blue/centaur.webp',
      caption: '아테네 파르테논 신전 남쪽 메토프 대리석 부조(기원전 5세기) — 라피타이족 전사와 격투하는 켄타우로스 (CC BY-SA 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '켄타우로스(Κένταυρος)는 그리스 신화에서 인간의 상반신과 말의 몸통이 결합된 반인반마(半人半馬) 종족이다. 현자 케이론을 제외하면 대개 산악과 숲을 질주하며 술에 취해 난폭하게 날뛰는 존재로 그려졌다.',
            '허리 위는 거친 인간의 팔·가슴·머리를, 허리 아래는 야생마의 네 다리와 몸통·꼬리를 지닌 형상으로, 활과 곤봉·돌을 휘두르며 문명 세계와 충돌하는 야성의 표상으로 전승됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '어원은 ‘황소를 찌르는 자(몰이꾼)’ 또는 ‘공기를 가르는 자’ 등 여러 설이 전한다. 고대 그리스인들이 말 타는 문화에 익숙하지 않았던 청동기~초기 철기 시대에, 북방 테살리아나 스텝 지역에서 말을 타고 질주하는 기마 민족을 처음 목격하고 사람과 말이 한 몸인 존재로 신화화했다는 해석이 널리 알려져 있다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '가장 유명한 일화는 라피타이족 왕 페이리토오스의 결혼식에 초대받은 켄타우로스들이 포도주에 취해 신부와 여인들을 납치하려다 벌어진 ‘켄타우로마키아(켄타우로스 전쟁)’다. 아테네 파르테논 신전 메토프에 새겨질 만큼 그리스인들에게는 문명과 야만의 충돌을 상징하는 핵심 신화였다. 한편 헤라클레스의 아내 데이아네이라를 속여 독 묻은 피로 헤라클레스를 죽음에 이르게 한 네소스 역시 악명 높은 켄타우로스다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '밤하늘의 궁수자리·센타우루스자리 유래가 되었으며, 《나니아 연대기》·《해리 포터》·《던전 앤 드래곤》·《워크래프트》 등 현대 판타지에서는 숲의 현자이자 용맹한 궁수 부족으로 자주 등장한다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Parthenon South Metope, Centaur and Lapith',
          url: 'https://commons.wikimedia.org/wiki/File:Marble_metope_of_a_Centaur_and_a_Lapith.jpg'
        },
        {
          label: 'Encyclopaedia Britannica — Centaur',
          url: 'https://www.britannica.com/topic/Centaur-Greek-mythology'
        },
        {
          label: 'Wikipedia — Centaur',
          url: 'https://en.wikipedia.org/wiki/Centaur'
        }
      ]
    }
  },
  {
    id: 'nacken',
    no: 188,
    nameKo: '네켄',
    nameEn: 'NACKEN',
    nameOrig: 'Nacken / Näcken',
    aliases: ['뇌켄', '포세그림', '스트룀카를', 'Nøkken', 'Fossegrim', 'Neck'],
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '정령', '수생', '변신'],
    summary: '안개 낀 호수와 폭포 바위 위에서 홀리는 바이올린 선율을 연주해 사람과 아이들을 깊은 물속으로 끌어들인다는 스칸디나비아의 수중 정령.',
    culture: ['스칸디나비아·노르웨이·스웨덴 민속'],
    origin: {
      firstRecorded: '중세 게르만·노르드어 ‘니크르(nykr)’ 기록 및 19세기 스칸디나비아 민속 채록·테오도르 키텔센 회화(1887~1892)',
      culture: '스칸디나비아·게르만 담수(호수·폭포·강) 수령 신앙',
      spread: '노르웨이·스웨덴·덴마크·아이슬란드 및 독일(닉스)',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/nacken.webp',
      epigraph: '폭포 아래서 바이올린 소리가 들리면 주머니 속 쇠붙이를 꽉 쥐어라.',
      paragraphs: [
        '실종된 낚시객의 장화 두 짝이 호숫가 이끼 바위 위에 나란히 벗겨져 있었다.',
        '옆에 놓인 캠코더에는 해 질 녘 검은 수면 위로 수초를 머리에 뒤집어쓴 나체의 남자가 가슴까지 잠긴 채 나무 현악기를 쥔 모습이 6초간 찍혀 있었다. 영상 속 음악 소리는 끝까지 들리지 않았으나, 수면은 누군가 걸어 들어간 듯 잔잔히 원형을 그리고 있었다.'
      ]
    },
    blue: {
      image: 'media/blue/nacken.webp',
      caption: '테오도르 키텔센 〈뇌켄(물의 정령)〉(1887~1892) — 수련 잎과 검은 호수 수면 위로 두 눈만 내민 스칸디나비아 수령 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '네켄(스웨덴어 Näcken, 노르웨이어 Nøkken)은 스칸디나비아 전역의 안개 낀 호수와 폭포에 깃든다고 전해지는 남성형 수중 정령이다.',
            '물바위 위에서 홀리는 바이올린 선율을 연주하는 나체 청년이나 수련 잎 사이로 퀭한 두 눈만 내민 물괴물, 혹은 백마 모습으로 나타나 사람과 아이를 물속으로 끌어들인다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 노르드어 ‘니크르(nykr, 물의 괴물)’에서 유래했으며, 독일의 ‘닉스(Nix)’, 영국의 ‘니커(Knucker)’와 어원을 공유한다. 노르웨이에서는 폭포 아래 살며 제물을 바치는 음악가에게 신들린 피들 연주법을 가르쳐 준다는 ‘포세그림(Fossegrim)’ 전승과 깊이 맞물려 있다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '민담에서 네켄의 바이올린 소리를 들은 사람은 황홀경에 빠져 저도 모르게 강물이나 폭포 속으로 걸어 들어가 익사한다. 이를 막기 위해서는 주머니에 강철 조각(칼이나 바늘)을 지니거나 네켄의 이름을 소리 내어 부르면 주술이 풀린다고 전해졌다. 노르웨이 화가 테오도르 키텔센의 연작 회화는 어두운 숲 호수에 잠긴 네켄의 음산한 이미지를 결정적으로 각인시켰다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '디즈니 애니메이션 《겨울왕국 2》에서 물로 이루어진 말 ‘노크(Nokk)’로 재해석됐으며, 북유럽 공포 게임 《브램블: 산의 왕》과 《위쳐》·스칸디나비아 민속 호러 영화에서 치명적인 물의 정령으로 등장한다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Theodor Kittelsen, Nøkken (1887–92)',
          url: 'https://commons.wikimedia.org/wiki/File:Theodor_Kittelsen_-_N%C3%B8kken,_1887-92_(The_Water_Sprite).jpg'
        },
        {
          label: 'Wikipedia — Nixie (folklore) / Näcken',
          url: 'https://en.wikipedia.org/wiki/Nixie_(folklore)'
        }
      ]
    }
  },
  {
    id: 'vodyanoy',
    no: 189,
    nameKo: '보댜노이',
    nameEn: 'VODYANOY',
    nameOrig: 'Vodyanoy / Водяной',
    aliases: ['보디아노이', '보디야노이', 'Vodyanoi', 'Vodník'],
    region: 'europe',
    regionLabel: 'SLAVIC',
    caseType: 'entity',
    tags: ['유럽', '정령', '수생', '괴담'],
    summary: '이끼와 물풀로 뒤덮인 부푼 노인의 모습으로 늪과 물레방아 아래 숨어 살며, 어부와 방앗간 주인의 제물이 끊기면 둑을 무너뜨리고 사람을 익사시킨다는 슬라브의 수령.',
    culture: ['동슬라브·러시아·체코 민속'],
    origin: {
      firstRecorded: '18~19세기 러시아·슬라브 민속 채록(알렉산드르 아파나시예프 등) 및 이반 빌리빈 삽화(1934)',
      culture: '슬라브 전통 하천·늪·물레방아 수령 신앙',
      spread: '러시아·우크라이나·벨라루스 및 체코·슬로바키아(보드니크)',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'domovoy', type: 'influenced_by', confidence: 'confirmed', note: '슬라브 자연·가택 정령 체계에서 물과 집안을 각각 관장하는 대응 정령' }
    ],
    relatedIds: ['domovoy'],
    ready: true,
    red: {
      image: 'media/red/vodyanoy.webp',
      epigraph: '물레방아 아래 거품이 솟은 밤, 젖은 수염이 올라왔다.',
      paragraphs: [
        '강변 제방 수문 관리인이 사직서를 내며 두고 간 스마트폰 사진이다. 물이끼 낀 수로 벽 아래, 배가 부풀고 검녹색 피부에 수초 수염이 엉킨 늙은 남자가 물갈퀴 손으로 수문 쇠사슬을 잡아당기고 있다.',
        '후임 관리인은 “정오와 일몰 뒤엔 수문에 내려가지 말고, 매달 첫날 빵과 담배를 둑에 두고 오라”는 말만 전해 들었다.'
      ]
    },
    blue: {
      image: 'media/blue/vodyanoy.webp',
      caption: '이반 빌리빈 〈보댜노이〉(1934) — 수초와 물고기들에 둘러싸여 강바닥에 앉은 슬라브 물의 정령 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '보댜노이(Водяной, 체코어 Vodník)는 슬라브 민속에서 강·연못·늪·물레방아 아래의 깊은 소(沼)를 다스리는 남성 물 정령이다.',
            '진흙과 물풀·이끼로 뒤덮인 부푼 몸에 초록빛 긴 수염, 물갈퀴 손발, 때로는 물고기 꼬리나 작은 뿔을 지닌 노인으로 묘사되며, 제물이 끊기면 방아 둑을 허물고 사람을 익사시킨다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '슬라브어로 ‘물’을 뜻하는 ‘보다(вода)’에서 직접 파생된 이름으로, 숲의 정령 레시(Leshy), 가택 정령 도모보이(Domovoy)와 함께 슬라브 자연 정령 체계의 핵심 축을 이룬다. 체코와 슬로바키아에서는 초록 외투 자락에서 끊임없이 물이 떨어지며 익사한 영혼을 도자기 컵에 가두어 둔다는 ‘보드니크(Vodník)’ 전승으로 분화했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '보댜노이는 특히 물레방아 밑의 소용돌이를 좋아해, 방앗간 주인이나 어부들이 버터·빵·담배나 검은 동물을 바치며 비위를 맞추지 않으면 방아 둑을 허물고 그물을 찢거나 사람을 물속으로 끌어내려 하인으로 삼는다고 믿어졌다. 일몰 후나 정오에 수영하는 것, 십자가 없이 강에 들어가는 것이 대표적 금기였다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '안토닌 드보르자크의 교향시 《물의 요정(Vodník)》과 오페라 《루살카》에 등장하며, 《위쳐》 시리즈와 《던전 앤 드래곤》·슬라브 판타지 문학에서 강과 늪을 지배하는 음산한 수중 정령으로 자주 재해석된다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Ivan Bilibin, Vodyanoy (1934)',
          url: 'https://commons.wikimedia.org/wiki/File:Vodyanoy.jpg'
        },
        {
          label: 'Encyclopaedia Britannica — Vodyanoy',
          url: 'https://www.britannica.com/topic/vodyanoy'
        },
        {
          label: 'Wikipedia — Vodyanoy',
          url: 'https://en.wikipedia.org/wiki/Vodyanoy'
        }
      ]
    }
  },
  {
    "id": "curupira",
    "no": 190,
    "nameKo": "쿠루피라",
    "nameEn": "CURUPIRA",
    "nameOrig": "Curupira / Kurupira",
    "aliases": [
      "쿠루피라",
      "카이포라",
      "Kurupira"
    ],
    "region": "americas",
    "regionLabel": "SOUTH AMERICA",
    "caseType": "entity",
    "tags": [
      "아메리카",
      "정령",
      "괴담"
    ],
    "summary": "두 발이 정반대 뒤쪽으로 완전히 돌아가 있어 추적자들을 밀림 깊은 곳으로 미혹하고 밀렵꾼을 응징한다는 브라질 아마존의 숲 수호 괴이.",
    "culture": [
      "브라질 투피(Tupi) 원주민·아마존 민속"
    ],
    "origin": {
      "firstRecorded": "1560년 예수회 선교사 조제 지 안시에타(José de Anchieta) 서한 기록",
      "culture": "브라질 투피-과라니 원주민 열대우림 수호 신앙",
      "spread": "브라질 아마존 및 남미 열대우림 전역",
      "certainty": "confirmed"
    },
    "relations": [],
    "relatedIds": [],
    "ready": true,
    "red": {
      "image": "media/red/curupira.webp",
      "epigraph": "발자국의 발끝이 뒤를 향한다면 그 길은 출구가 아니다.",
      "paragraphs": [
        "불법 벌목 구역 늪가에서 회수된 밀렵꾼의 액션캠은 사흘 치 기록이 같은 나무 둘레를 맴도는 장면뿐이었다.",
        "마지막 컷 진흙밭에 찍힌 맨발 자국은 발뒤꿈치가 앞을, 발가락이 뒤를 향하고 있었고, 나무 기둥 뒤 어둠에서 아이 키만 한 붉은 머리의 사내가 거꾸로 꺾인 발로 숲 안쪽을 향해 달려가고 있었다."
      ]
    },
    "blue": {
      "image": null,
      "missingReason": "쿠루피라는 1560년 안시에타 선교사의 문헌 기록과 아마존 구비 민속으로 전승되었으나, 위키미디어 공용에 퍼블릭 도메인·CC로 검증된 고전 단독 삽화가 확보되지 않아 도판을 비워 두었다.",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "쿠루피라(Curupira)는 브라질 아마존 열대우림의 동식물을 수호하는 전승 속 숲의 정령이자 괴이다.",
            "작은 체구에 불타는 듯한 붉은 머리칼을 지녔으며, 무엇보다 두 발이 발목에서 180도 뒤로 돌아가 발가락이 뒤쪽을 향하고 있어 추적자를 정반대 밀림으로 미혹하고 밀렵꾼을 응징하는 기이한 특징으로 알려져 있다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "브라질 원주민 투피(Tupi)어에서 비롯했으며, ‘물집으로 덮인 몸’ 또는 ‘소년의 몸’을 뜻한다는 설이 전한다. 1560년 5월 예수회 선교사 조제 지 안시에타가 상비센치에서 보낸 서한에 원주민들이 숲속에서 사람을 때리고 미치게 만드는 악령 ‘코루피라(Corupira)’를 두려워해 깃털과 화살을 바친다는 최초의 문헌 기록이 남아 있다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "쿠루피라는 뒤로 돌아간 발로 발자국을 남겨 밀렵꾼이나 벌목꾼이 발자국을 따라가면 정반대 방향의 밀림 미로 속으로 빠져 영영 길을 잃게 만든다. 또한 날카로운 휘파람 소리로 방향 감각을 교란하고, 필요 이상으로 짐승을 사냥하거나 어미와 새끼를 해치는 자에게는 가혹한 저주를 내린다고 전해진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "브라질에서 환경 보호와 생태계의 상징적 민속 캐릭터로 사랑받으며, 넷플릭스 시리즈 《인비저블 시티(Cidade Invisível)》를 비롯해 남미 판타지 문학·애니메이션·게임에서 열대우림의 수호 괴이로 재해석된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Curupira",
          "url": "https://en.wikipedia.org/wiki/Curupira"
        },
        {
          "label": "Wikipédia (PT) — Curupira",
          "url": "https://pt.wikipedia.org/wiki/Curupira"
        }
      ]
    },
    "hidden": true
  },
  {
    id: 'taniwha',
    no: 191,
    nameKo: '타니화',
    nameEn: 'TANIWHA',
    nameOrig: 'Taniwha',
    aliases: ['타니와', '카이티아키'],
    region: 'oceania',
    regionLabel: 'OCEANIA',
    caseType: 'entity',
    tags: ['오세아니아', '수생', '드래곤', '괴수'],
    summary: '강어귀와 암초, 깊은 동굴에 깃들어 부족을 수호하기도 하고 금기를 어긴 침입자의 배를 뒤집어 삼키기도 한다는 마오리 전승의 거대 수생 괴수.',
    culture: ['뉴질랜드 마오리(Māori) 신화·민속'],
    origin: {
      firstRecorded: '마오리 구비 전승(와카파파) 및 전통 목조 조각(마라에)·19세기 뉴질랜드 민족지 채록(조지 그레이 《폴리네시아 신화》 1855)',
      culture: '폴리네시아·뉴질랜드 마오리 수계 수호(카이티아키) 신앙',
      spread: '뉴질랜드 북섬·남섬 전역의 강·호수·해안 지명 전승',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/taniwha.webp',
      epigraph: '암초 위로 솟은 것은 바위가 아니라 비늘 등줄기였다.',
      paragraphs: [
        '해협 암초 지대 항로 변경을 요구한 원주민 대표단의 회의록에 어선 선미 사진 한 장이 첨부됐다.',
        '거친 물보라 사이로 어선 두 척 길이의 검푸른 비늘 등줄기와 굵은 가시 지느러미가 수면 위로 솟아 있다. 항만청은 “대형 표류목 착시”로 기재했으나, 해당 해역 준설 공사는 이튿날 무기한 보류됐다.'
      ]
    },
    blue: {
      image: 'media/blue/taniwha.webp',
      caption: '1878년 호투누이(Hotunui) 회합당 기둥에 새겨진 수호 타니화 우레이아(Ureia) 목조 조각 — 오클랜드 전쟁기념박물관 소장 (퍼블릭 도메인)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '타니화(Taniwha)는 뉴질랜드 마오리(Māori) 전승에서 강어귀, 깊은 소용돌이, 해안 동굴, 암초 지대에 서식하는 거대한 초자연적 수생 존재다.',
            '거대한 도마뱀(투아타라)이나 용, 때로는 상어·고래·통나무 모습으로 나타나 부족의 수호자(카이티아키) 역할을 하기도 하고 금기를 어긴 침입자의 배를 뒤집어 삼키기도 하는 양면성을 지닌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘타니화’라는 어휘는 폴리네시아 어군에서 본래 거대한 상어나 바다 괴물을 가리키던 말(통가·사모아어 ‘타니파’)에서 기원했다. 마오리족이 아오테아로아(뉴질랜드)에 정착한 뒤 각 부족(이위)의 카누(와카)를 인도한 수호령과 위험한 물길·지형을 설명하는 구비 전승으로 발전했으며, 1855년 조지 그레이의 《폴리네시아 신화》 등을 통해 문헌에 채록됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '타니화가 머무는 물길이나 굴은 ‘타푸(신성한 금기 구역)’로 여겨져 함부로 낚시하거나 오염시켜서는 안 되며, 부족을 해치는 포악한 타니화는 영웅들이 덫이나 불로 퇴치했다는 설화가 곳곳에 전한다. 오늘날에도 뉴질랜드에서는 고속도로나 댐 건설 시 마오리 공동체가 타니화의 서식 경로를 근거로 노선 변경을 협의할 만큼 살아 있는 문화적 실재로 존중받는다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '뉴질랜드 문학과 예술, 조각에서 가장 상징적인 신화 모티프이며, 판타지 게임 《패스 오브 엑자일》·《매직 더 개더링》·《던전 앤 드래곤》 등에서 오세아니아 계통의 거대 수룡·해양 괴수로 소개된다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Ureia (Guardian Taniwha carving, Hotunui, 1878)',
          url: 'https://commons.wikimedia.org/wiki/File:Ureia.jpg'
        },
        {
          label: 'Te Ara (Encyclopedia of New Zealand) — Taniwha',
          url: 'https://teara.govt.nz/en/taniwha'
        },
        {
          label: 'Wikipedia — Taniwha',
          url: 'https://en.wikipedia.org/wiki/Taniwha'
        }
      ]
    }
  },
  {
    id: 'qiongqi',
    no: 192,
    nameKo: '궁기',
    nameEn: 'QIONGQI',
    nameOrig: 'Qiongqi / 窮奇',
    aliases: ['사흉', 'Qiongji'],
    region: 'east-asia',
    regionLabel: 'CHINA',
    caseType: 'entity',
    tags: ['중국', '키메라', '괴수'],
    summary: '호랑이나 소의 몸에 날개와 고슴도치 같은 뻣뻣한 가시털을 지니고, 선한 자를 찢어 먹고 악인을 편든다는 중국 신화의 사흉(四凶) 괴수.',
    culture: ['중국 고대 《산해경》·사흉(四凶) 신화'],
    origin: {
      firstRecorded: '《산해경》 〈서산경〉·〈해내북경〉 및 《춘추좌씨전》·《신이경》',
      culture: '중국 선진~한대 사흉(도철·혼돈·궁기·도올) 괴수 신화',
      spread: '중국 전역 및 일본(가마이타치 표기 차용 등) 동아시아 문헌',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'taowu', type: 'influenced_by', confidence: 'confirmed', note: '《춘추좌씨전》에서 사흉(四凶)의 일원으로 함께 기록된 중국 고대 흉수 계보' }
    ],
    relatedIds: ['taowu'],
    ready: true,
    red: {
      image: 'media/red/qiongqi.webp',
      epigraph: '다투는 둘 가운데 옳은 쪽이 먼저 물렸다.',
      paragraphs: [
        '고원 방목장 야간 습격 사건에서 도망친 밀렵꾼 둘은 상처 하나 입지 않았고, 묶여 있던 사냥개와 양치기만 얼굴이 뜯긴 채 숨졌다.',
        '축사 보안 카메라에는 송아지 크기의 호랑이형 짐승이 뻣뻣한 가시털과 찢어진 가죽 날개를 펼친 채, 달아나는 밀렵꾼을 지나쳐 묶인 쪽으로 몸을 낮추는 찰나가 찍혀 있었다.'
      ]
    },
    blue: {
      image: 'media/blue/qiongqi.webp',
      caption: '명·청대 《산해경》 목판화 삽화의 궁기 — 날개 달린 호랑이 형상의 사흉 괴수 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '궁기(窮奇)는 중국 고대 신화에서 도철·혼돈·도올과 함께 ‘사흉(四凶)’으로 꼽히는 악수다.',
            '문헌 판본에 따라 고슴도치처럼 뻣뻣한 가시털이 돋은 소나 등에 큰 날개가 달린 호랑이 모습으로 묘사되며, 사람의 말을 알아들어 일부러 선한 자를 찢어 먹고 악인을 편드는 반도덕의 괴수로 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《산해경》 〈서산경〉 규산(邽山) 조에는 “소처럼 생겼고 고슴도치 털이 났으며 개처럼 짖고 사람을 잡아먹는다”고 기록됐고, 〈해내북경〉에는 “호랑이처럼 생겼고 날개가 있다”고 전한다. 《춘추좌씨전》에서는 소호씨의 불초한 아들이자 신의를 어기고 참언을 일삼는 악신으로 의인화됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '한대 《신이경(神異經)》에 따르면 궁기는 사람의 말을 알아들어 두 사람이 다투면 일부러 정직하고 선한 쪽을 먼저 물어뜯어 먹고, 악하고 거짓말을 일삼는 자에게는 사냥한 짐승을 물어다 주는 극단적 반도덕의 괴수로 전해진다. 한편 《후한서》 등에서는 궁기가 오히려 악귀를 잡아먹는 대나(大儺) 축귀 의식의 열두 신수 중 하나로 포함되기도 했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '일본 에도 시대에는 회오리바람 요괴 가마이타치(鎌鼬)를 한자로 ‘窮奇’라 표기하기도 했으며, 현대 판타지 소설과 《여신전생》·《원신》·《명일방주》 등 게임에서 날개 달린 호랑이형 사흉 마수로 자주 등장한다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Shan Hai Jing Qiongqi Woodblock',
          url: 'https://commons.wikimedia.org/wiki/File:Shan_Hai_Jing_Qiongji.jpg'
        },
        {
          label: '中國哲學書電子化計劃 — 《산해경》 해내북경',
          url: 'https://ctext.org/shan-hai-jing/hai-nei-bei-jing/zh'
        },
        {
          label: 'Wikipedia — Qiongqi',
          url: 'https://en.wikipedia.org/wiki/Qiongqi'
        }
      ]
    }
  },
  {
    id: 'set-animal',
    no: 193,
    nameKo: '샤',
    nameEn: 'SET ANIMAL',
    nameOrig: 'Set Animal / Sha',
    aliases: ['세트 동물', '세트의 짐승', '티폰의 짐승', 'Sha', 'Salawa'],
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '괴수', '키메라'],
    summary: '아래로 굽은 긴 주둥이, 끝이 네모나게 잘린 두 직립 귀, 화살처럼 갈라진 뻣뻣한 꼬리를 지녀 현존 어떤 동물과도 일치하지 않는 고대 이집트의 미확인 사족수.',
    culture: ['고대 이집트 왕조 신화·상형문자 도상'],
    origin: {
      firstRecorded: '이집트 선왕조 나카다 문화(기원전 3200년경) 토기·팔레트 및 고왕국~중왕국 베니 하산 무덤 벽화',
      culture: '고대 이집트 상이집트 사막 신앙 및 상형문자(E20/E21) 동물 도상',
      spread: '이집트 전역의 신전 부조·무덤 벽화·호신부',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/set-animal.webp',
      epigraph: '마른 들짐승의 두 귀 끝이 칼로 자른 듯 네모났다.',
      paragraphs: [
        '[생태 분류팀 보류 메모] 건조 고원 적외선 사진 속 대형 개과 개체는 현존 어떤 종과도 일치하지 않음.',
        '아래로 길게 굽은 주둥이, 칼로 자른 듯 끝이 평평하게 각진 두 직립 귀, 두 갈래로 갈라진 뻣뻣한 꼬리가 선명하다. 촬영 지점은 고대 사막 신전 터에서 남서쪽으로 4킬로미터 떨어진 곳이다.'
      ]
    },
    blue: {
      image: 'media/blue/set-animal.webp',
      caption: '고대 이집트 석조 부조에 새겨진 샤(세트 동물) — 아래로 굽은 주둥이, 네모난 직립 귀, 갈라진 꼬리가 뚜렷하다 (CC BY-SA 3.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '샤(Sha) 또는 ‘세트 동물(Set animal)’은 고대 이집트 신화에서 폭풍과 사막의 신 세트의 머리이자 화신으로 그려진 미확인 사족 괴수다.',
            '날렵한 사냥개나 자칼을 닮은 몸통에 아래로 굽은 긴 주둥이, 끝이 네모나게 잘린 두 직립 귀, 화살촉처럼 갈라진 뻣뻣한 꼬리를 지녀 현존 어떤 실제 동물과도 완전히 일치하지 않는다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 이집트 상형문자에서 ‘샤(šꜣ)’라는 음가로 읽혔으며, 베니 하산의 중왕국 시대 무덤 벽화에서는 사막의 영양·오릭스 같은 실제 야생동물들 사이에 나란히 그려져 고대 이집트인들이 이 존재를 사막 깊은 곳에 실존하는 짐승 혹은 영수로 인식했음을 보여 준다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '현대 이집트학자와 동물학자들은 100년 넘게 이 동물의 실제 모델을 땅돼지(아드바크), 오카피, 아프리카들개, 살루키 사냥개, 당나귀, 멸종된 개과 동물 등으로 추정해 왔으나 어느 하나도 네모난 귀와 갈라진 꼬리, 굽은 주둥이를 동시에 설명하지 못했다. 결국 세트의 혼돈과 사막의 이질성을 응축한 복합 신화수라는 견해가 가장 유력하다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '실존 생물과 신화 괴수의 경계에 선 독특한 미스터리 덕분에 고고학·미확인동물학 서적과 《어쌔신 크리드 오리진》·《여신전생》·고대 이집트 배경 판타지 창작물에서 신비로운 사막 짐승으로 다뤄진다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Ancient Egyptian Relief of Sha (Set Animal)',
          url: 'https://commons.wikimedia.org/wiki/File:Sha_(animal).jpg'
        },
        {
          label: 'Wikipedia — Set animal',
          url: 'https://en.wikipedia.org/wiki/Set_animal'
        }
      ]
    }
  },
  {
    id: 'sharabha',
    no: 194,
    nameKo: '샤라바',
    nameEn: 'SHARABHA',
    nameOrig: 'Sharabha / शरभ',
    aliases: ['사라바', '샤라베슈와라', 'Sarabha', 'Sharabheshwara'],
    region: 'south-asia',
    regionLabel: 'INDIA',
    caseType: 'entity',
    tags: ['인도', '키메라', '괴수'],
    summary: '여덟 개의 다리와 사자의 몸통, 맹금의 날개와 부리를 지니고 코끼리와 사자마저 단숨에 제압한다는 인도 신화의 최상위 포식 괴수.',
    culture: ['인도 힌두·불교·자이나 문헌 전승'],
    origin: {
      firstRecorded: '《마하바라타》 및 《시바 푸라나》·《링가 푸라나》, 8~12세기 인도 사원 석조 부조',
      culture: '고대 인도 산악 맹수 설화 및 시바파 신화',
      spread: '인도 전역(특히 타밀나두·카르나타카 사원 조각) 및 티베트 불교',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'gandaberunda', type: 'influenced_by', confidence: 'confirmed', note: '힌두 푸라나 신화에서 비슈누파와 시바파의 대결 화신으로 맞선 쌍벽' }
    ],
    relatedIds: ['gandaberunda'],
    ready: true,
    red: {
      image: 'media/red/sharabha.webp',
      epigraph: '여덟 발톱이 능선을 딛자 골짜기 울음이 멎었다.',
      paragraphs: [
        '고산 국립공원 산악 도로에서 사자 사체 두 구가 목이 부러진 채 발견된 밤, 순찰차 블랙박스에 절벽을 뛰어넘는 대형 짐승이 걸렸다.',
        '깃털 날개를 반쯤 펼친 사자만 한 짐승이었으나, 전조등에 비친 배 아래쪽에는 네 개가 아니라 여덟 개의 발톱 달린 다리가 엇갈려 접혀 있었다.'
      ]
    },
    blue: {
      image: 'media/blue/sharabha.webp',
      caption: '19세기 인도 전통 회화에 묘사된 샤라바 — 여덟 다리와 날개, 사자·맹금이 결합된 시바의 화신 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '샤라바(Śarabha)는 인도 힌두 신화와 고전 문헌에 등장하는 여덟 다리의 최상위 포식 괴수다.',
            '초기 서사시의 여덟 다리 사슴·야수에서 중세 시바파 문헌의 사자 몸통·맹금 날개와 부리·여덟 다리를 지닌 합성 괴수로 발전했으며, 단 한 번의 도약으로 계곡을 넘고 코끼리와 사자까지 제압한다고 묘사됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '초기 베다와 서사시 《마하바라타》에서는 히말라야 산악 지대에 서식하며 사자를 잡아먹는 여덟 다리 사슴·야수로 묘사됐다. 이후 중세 시바파 푸라나 문헌(《시바 푸라나》·《링가 푸라나》)에서 폭주하는 비슈누의 화신 나라심하(사자 머리 신)를 진정시키기 위해 시바 신이 변신한 날개 달린 여덟 다리 사자·맹금 괴수 ‘샤라베슈와라’로 격상됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '시바파 전승에서는 샤라바가 날카로운 부리와 발톱으로 나라심하의 분노를 가라앉혔다고 전하며, 이에 맞선 비슈누파 전승에서는 나라심하가 다시 쌍두 맹금 간다베룬다로 변해 샤라바와 맞섰다는 대결 서사가 이어졌다. 불교 자타카(본생담)에서는 자비로운 여덟 다리 사슴으로 등장해 사냥꾼 왕을 구해 주는 전승도 전한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: ['남인도 촐라 왕조 사원의 화려한 조각 예술로 남아 있으며, 현대 판타지 RPG와 인도 신화 기반 웹툰·게임에서 다지(多肢) 맹수 괴수의 원형으로 참고된다.']
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Sharabha (19th-century Indian painting)',
          url: 'https://commons.wikimedia.org/wiki/File:Sharabha.jpg'
        },
        {
          label: 'Wikipedia — Sharabha',
          url: 'https://en.wikipedia.org/wiki/Sharabha'
        }
      ]
    }
  },
  {
    id: 'simurgh',
    no: 195,
    nameKo: '시무르그',
    nameEn: 'SIMURGH',
    nameOrig: 'Simurgh / سیمرغ',
    aliases: ['시무르그', '세무르브', '사에나', 'Simurg', 'Senmurv'],
    region: 'middle-east',
    regionLabel: 'PERSIA',
    caseType: 'entity',
    tags: ['중동', '괴조', '키메라'],
    summary: '고산 엘부르즈 정상의 둥지에서 세 번의 세상 멸망을 지켜보았으며, 맹금의 날개와 길게 뻗은 화려한 꼬리깃을 지닌(고대 도상에서는 개 머리를 띤) 페르시아의 거대 영조.',
    culture: ['고대 페르시아 조로아스터교·《샤나메》 신화'],
    origin: {
      firstRecorded: '조로아스터교 경전 《아베스타》(사에나 메레가) 및 페르도시 《샤나메》(1010년경)',
      culture: '고대 이란·페르시아 신화 및 사산 왕조 도상',
      spread: '이란·중앙아시아·코카서스·이슬람 수피 문학 전반',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/simurgh.webp',
      epigraph: '위급할 때 깃털 하나를 태우면 그 날개가 먼저 닿는다.',
      paragraphs: [
        '설산 기상 관측소 보급대가 능선 위에서 수송기만 한 날개폭을 펼친 거조를 촬영했다. 확대된 화면 속에는 굽은 부리에 오색의 화려한 긴 꼬리를 휘날리며 계곡 위로 솟구치는 거대한 새가 잡혀 있었다.',
        '관측소 문 앞 눈 위에 떨어져 있던 성인 팔 길이의 오색 깃털 하나는 라이터 불을 대자 연기 없이 붉게 달아오른 뒤 좀처럼 식지 않았다.'
      ]
    },
    blue: {
      image: 'media/blue/simurgh.webp',
      caption: '사파비 왕조 《샤나메》 세밀화(1576~1577년) 〈이스판디야르가 시무르그를 쓰러뜨리다〉 — 길고 화려한 꼬리깃을 지닌 페르시아 영조 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '시무르그(Sīmurgh)는 페르시아 신화와 문학에서 세계수 꼭대기에 둥지를 틀고 세 번의 세상 멸망을 지켜보았다고 전해지는 가장 숭고한 초거대 영조(靈鳥)다.',
            '사산 왕조 미술에서는 개 머리와 사자 앞발·공작 꼬리를 지닌 날개 달린 괴수(센무르브)로, 이슬람 시대 《샤나메》 세밀화에서는 맹금의 날개와 길고 화려한 꼬리깃을 지닌 봉황형 거조로 묘사됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 아베스타어 ‘메레고 사에노(mərəγō saēnō, 사에나의 새)’에서 팔라비어 ‘센무르브(Sēnmurw)’를 거쳐 근세 페르시아어 ‘시무르그’가 되었다. 《아베스타》에서는 모든 식물의 씨앗이 맺히는 세계수 ‘가오케레나’ 꼭대기에 앉아 날갯짓으로 대지에 씨앗을 흩뿌리는 풍요와 치유의 새로 등장한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '페르도시의 대서사시 《샤나메(왕서)》에서 시무르그는 백발로 태어나 알보르즈 산에 버려진 영웅 잘(Zal)을 둥지로 데려와 길러 주고, 위급할 때 태우면 자신을 부를 수 있는 깃털을 건네준다. 이 깃털의 도움으로 영웅 로스탐의 난산이 무사히 끝나기도 했다. 12세기 수피 시인 아타르의 《새들의 회의》에서는 신성한 진리 그 자체를 상징하는 궁극의 존재로 승화됐다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '페르시아·이란 문화의 대표적 신화 존재로서 《페르시아의 왕자》·《파이널 판타지》·《유희왕》·《웜(Worm)》 등 현대 게임과 웹소설에서 신비롭고 압도적인 거대 영조 모티프로 널리 쓰인다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Shahnameh (1576–77), Isfandiyar kills the Simurgh',
          url: 'https://commons.wikimedia.org/wiki/File:Isfandiyar_kills_the_Simurgh.jpg'
        },
        {
          label: 'Encyclopaedia Iranica — Simorḡ',
          url: 'https://www.iranicaonline.org/articles/simorg'
        },
        {
          label: 'Wikipedia — Simurgh',
          url: 'https://en.wikipedia.org/wiki/Simurgh'
        }
      ]
    }
  },
  {
    id: 'satyr',
    no: 196,
    nameKo: '사티로스',
    nameEn: 'SATYR',
    nameOrig: 'Satyr / Σάτυρος',
    aliases: ['파우누스', '실레노스', 'Faun', 'Silenus'],
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '키메라', '정령'],
    summary: '뾰족한 귀와 작은 뿔, 털북숭이 염소 다리와 발굽을 지니고 야밤의 숲속에서 피리를 불며 광란의 무리를 이룬다는 그리스의 야생 반인반수.',
    culture: ['고대 그리스·로마 신화'],
    origin: {
      firstRecorded: '헤시오도스 단편(기원전 7세기) 및 기원전 6~1세기 그리스 도기화·보르게세 항아리 부조',
      culture: '고대 그리스 디오니소스 제의 및 산림 정령 신앙',
      spread: '그리스·로마(파우누스 습합) 및 중세 유럽 악마 도상 형성에 영향',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/satyr.webp',
      epigraph: '피리 소리가 끊긴 흙길엔 두 갈래 발굽 자국만 맴돌았다.',
      paragraphs: [
        '올리브 숲 야영지에서 깨진 포도주병 여섯 개와 함께 주인 없는 필름 카메라가 발견됐다.',
        '마지막 컷 플래시 빛 속에 마른 인간의 상반신과 작은 뿔, 역관절로 꺾인 털북숭이 염소 다리를 한 존재가 나무 기둥 뒤로 돌아서고 있었다. 주변 흙길에는 신발 자국 없이 두 갈래 발굽 흔적만 원을 그리며 밟혀 있었다.'
      ]
    },
    blue: {
      image: 'media/blue/satyr.webp',
      caption: '보르게세 항아리(기원전 40~30년경, 루브르 박물관 Ma 86) 부조의 사티로스 — 디오니소스 행렬 속 반인반수 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '사티로스(Σάτυρος)는 그리스 신화에서 술과 광란의 신 디오니소스를 수행하는 남성형 숲의 정령이자 반인반수 종족이다.',
            '초기 그리스 도기화에서는 말의 귀와 꼬리를 지닌 야성적 인간이었으나 후대 판·파우누스와 결합해 뾰족한 귀, 작은 뿔, 털북숭이 염소 다리와 발굽을 지닌 채 숲속에서 피리를 부는 모습으로 정착했다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '어원은 불확실하나 그리스 산악 목축 문화의 풍요·다산 정령에서 기원했으며, 고대 아테네 디오니소스 축제에서는 비극 3부작 뒤에 사티로스 합창단이 등장하는 해학극 ‘사티로스극’이 반드시 상연됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '사티로스들은 아울로스(쌍피리)를 불고 포도주를 마시며 숲속 님프들을 쫓아다니는 쾌락적이고 통제 불능의 존재로 묘사된다. 음악의 신 아폴론에게 피리 대결을 걸었다가 패배해 산 채로 가죽이 벗겨진 마르시아스가 가장 유명한 사티로스다. 훗날 초기 기독교 미술에서 사티로스와 판의 염소 뿔·발굽 도상은 중세 악마의 외형을 형성하는 데 결정적인 영향을 미쳤다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '《나니아 연대기》의 툼누스, 《퍼시 잭슨》 시리즈의 그로버, 영화 《판의 미로》의 기괴한 파운 등 선량한 숲의 안내자부터 기괴한 이교도적 공포 존재까지 폭넓은 스펙트럼으로 재해석된다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Borghese Vase, Louvre Ma 86 (Satyr)',
          url: 'https://commons.wikimedia.org/wiki/File:Borghese_Vase_Louvre_Ma86_n2.jpg'
        },
        {
          label: 'Encyclopaedia Britannica — Satyr',
          url: 'https://www.britannica.com/topic/satyr'
        },
        {
          label: 'Wikipedia — Satyr',
          url: 'https://en.wikipedia.org/wiki/Satyr'
        }
      ]
    }
  },
  {
    id: 'garmr',
    no: 197,
    nameKo: '가르므',
    nameEn: 'GARMR',
    nameOrig: 'Garmr',
    aliases: ['가름', '헬하운드', 'Garm'],
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '괴수', '언데드'],
    summary: '피로 흥건히 젖은 가슴을 드러낸 채 헬헤임의 동굴 그니파헬리르 앞에 묶여 짖다가 라그나로크에 풀려나 티르와 동귀어진한다는 북유럽의 명계 늑대.',
    culture: ['북유럽·노르드 에다(Edda) 신화'],
    origin: {
      firstRecorded: '《고 에다》 〈무녀의 예언〉·〈발드르의 꿈〉 및 스노리 스투를루손 《산문 에다》(약 1220년)',
      culture: '중세 아이슬란드·스칸디나비아 노르드 명계·종말 신화',
      spread: '북유럽 전역 및 현대 판타지·게임 문헌',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/garmr.webp',
      epigraph: '얼어붙은 동굴 앞 사냥개의 가슴은 왜 마르지 않는가?',
      paragraphs: [
        '폐광 갱도 진입로 CCTV에 끊어진 녹슨 사슬을 목에 감은 송아지만 한 검은 개가 사흘째 같은 자리에 앉아 있다.',
        '영하 20도의 추위에도 턱 아래부터 앞가슴 털 전체가 검붉게 흥건히 젖어 얼지 않았고, 갱도 관리소에는 “저 개가 짖기 시작하면 출입구를 폭파하라”는 구두 지시만 남아 있다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:V%C3%B6lva,_Odin,_Sleipnir_and_Helhound_by_Fr%C3%B8lich.jpg (Public domain)
      image: 'media/blue/garmr.webp',
      caption: '로렌츠 프뢸리히 《고 에다》 〈발드르의 꿈〉 목판 삽화(1895) — 오딘·슬레이프니르와 마주한 명계의 지옥견 가르므(Helhund) 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '가르므(Garmr)는 북유럽 신화에서 저승 헬헤임으로 통하는 동굴 그니파헬리르 앞을 지키는 거대한 명계의 사냥개이자 늑대다.',
            '앞가슴이 피로 흠뻑 젖은 사나운 늑대·번견으로 동굴 앞에 묶여 짖다가, 라그나로크가 도래하면 속박을 끊고 해방되어 전쟁신 티르와 동귀어진하는 최후의 흉수로 전승된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《고 에다》 〈무녀의 예언(Völuspá)〉에서 “가르므가 그니파헬리르 앞에서 사납게 짖는다 / 족쇄가 끊어지고 늑대가 달린다”는 후렴구가 반복되며 종말의 임박을 알린다. 〈발드르의 꿈〉에서는 오딘이 헬헤임으로 내려갈 때 피 묻은 가슴의 개가 앞길을 가로막으며 짖어 댔다는 장면이 등장한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '일부 신화학자들은 〈무녀의 예언〉의 문맥을 근거로 가르므가 본래 펜리르의 또 다른 이름이었을 가능성을 제기하기도 하지만, 스노리 스투를루손의 《산문 에다》에서는 펜리르(오딘과 대결)와 가르므(티르와 대결)를 명확히 분리된 별개의 괴수로 기록해 두 계보가 확고히 나뉘었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '그리스 신화의 케르베로스에 대응하는 북유럽 명계의 번견으로서 《갓 오브 워 라그나로크》, 《헬블레이드: 세누아의 희생》, 《라그나로크 온라인》, 《페이트》 시리즈 등에서 압도적인 명계 마수로 자주 등장한다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Johannes Gehrts, Hel (1889, with Garmr)',
          url: 'https://commons.wikimedia.org/wiki/File:Hel_(1889)_by_Johannes_Gehrts.jpg'
        },
        {
          label: 'Wikisource — The Prose Edda (Gylfaginning)',
          url: 'https://en.wikisource.org/wiki/The_Prose_Edda_(1916_translation_by_Arthur_Gilchrist_Brodeur)/Gylfaginning'
        },
        {
          label: 'Wikipedia — Garmr',
          url: 'https://en.wikipedia.org/wiki/Garmr'
        }
      ]
    }
  },
  {
    id: 'tarasque',
    no: 198,
    nameKo: '타라스크',
    nameEn: 'TARASQUE',
    nameOrig: 'Tarasque',
    aliases: ['타라스콩의 용', 'Tarascon Dragon'],
    region: 'europe',
    regionLabel: 'FRANCE',
    caseType: 'entity',
    tags: ['유럽', '드래곤', '키메라', '괴수'],
    summary: '사자의 머리와 가시 돋친 거북 등껍질, 여섯 개의 곰 다리와 전갈 꼬리를 지닌 채 론강 변의 배를 뒤집고 사람을 삼켰다는 프랑스 전승의 용.',
    culture: ['프랑스 프로방스 중세 성인전·민속'],
    origin: {
      firstRecorded: '12세기 말 《성녀 마르타전》 및 야코부스 데 보라기네 《황금 전설》(1260년경)',
      culture: '중세 남프랑스(프로방스 타라스콩) 기독교 성인전 및 용 퇴치 민속',
      spread: '프랑스·스페인·벨기에의 전통 행렬 축제 및 서구 판타지',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/tarasque.webp',
      epigraph: '여섯 곰 발이 강둑을 밟자 나룻배가 뒤집혔다.',
      paragraphs: [
        '하류 강변 갈대숲에서 나룻배가 뒤집힌 뒤 하천 감시원이 찍은 스마트폰 사진이다. 소형 승합차 크기의 가시 돋친 거북 등껍질 아래로 곰 같은 굵은 다리 여섯 개가 진흙을 밟고 있고, 뒤로 뻗은 비늘 꼬리 끝이 전갈처럼 말려 올라가 있다.',
        '감시원은 “물속에서 올라올 때 물살이 아니라 강둑 자체가 밀려 올라오는 줄 알았다”고 진술했다.'
      ]
    },
    blue: {
      image: 'media/blue/tarasque.webp',
      caption: '《헨리 8세의 기도서》(약 1500년) 채식 필사본 — 성녀 마르타가 허리띠로 묶어 길들인 타라스크 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '타라스크(Tarasque)는 프랑스 남부 프로방스 지방 타라스콩 마을 전승에 등장하는 기괴한 합성 용(드래곤)이다.',
            '사자의 머리, 칼날 같은 가시가 솟은 거북 등껍질, 여섯 개의 굵은 곰 다리, 뱀과 전갈의 독침이 달린 꼬리를 지닌 모습으로 론강 변의 배를 뒤집고 행인을 삼켰다고 기록됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '13세기 야코부스 데 보라기네의 《황금 전설》 〈성녀 마르타전〉에 따르면, 타라스크는 갈라티아 지방의 전설 속 괴수 오나쿠스(Onachus)와 바다 괴물 리바이어던 사이에서 태어나 론강 유역 네를뤼크(현 타라스콩) 숲에 숨어 살며 지나가는 배를 뒤집고 행인을 잡아먹었다고 전해진다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '무장한 기사단마저 접근하지 못하던 괴수를 성녀 마르타가 성수를 뿌리고 십자가를 들어 온순하게 만든 뒤, 자신의 허리띠로 목을 묶어 마을로 끌고 왔다. 그러나 공포에 질린 마을 사람들이 창과 돌로 타라스크를 때려죽였고, 성녀의 설교를 듣고 뉘우친 주민들이 마을 이름을 ‘타라스콩’으로 바꾸었다고 한다. 매년 열리는 타라스콩의 타라스크 행렬은 유네스코 인류무형문화유산에 등재됐다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '《던전 앤 드래곤》에서 세계를 멸망시킬 수 있는 최강급 거대 괴수 ‘타라스크(Tarrasque)’로 재창조되면서 현대 판타지 RPG와 《패스파인더》·《스타크래프트》·《페이트》 등에서 불사신급 파괴 괴수의 대명사가 되었다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Taming the Tarasque, Hours of Henry VIII',
          url: 'https://commons.wikimedia.org/wiki/File:Taming_the_Tarasque,_from_Hours_of_Henry_VIII.jpg'
        },
        {
          label: 'Wikipedia — Tarasque',
          url: 'https://en.wikipedia.org/wiki/Tarasque'
        }
      ]
    }
  },
  {
    id: 'domovoy',
    no: 199,
    nameKo: '도모보이',
    nameEn: 'DOMOVOY',
    nameOrig: 'Domovoy / Домовой',
    aliases: ['도모비크', '데두슈카', 'Domovoi', 'Domovik'],
    region: 'europe',
    regionLabel: 'SLAVIC',
    caseType: 'entity',
    tags: ['유럽', '정령', '변신', '괴담'],
    summary: '난로 뒤와 문지방, 다락방 어둠 속에 숨어 살며 집안을 돌보기도 하고 화가 나면 가구를 두드리고 잠든 이의 가슴을 누른다는 슬라브의 가택 정령.',
    culture: ['동슬라브·러시아·우크라이나 민속'],
    origin: {
      firstRecorded: '17~19세기 러시아 민속 채록(블라디미르 달·알렉산드르 아파나시예프) 및 이반 빌리빈 삽화(1934)',
      culture: '슬라브 조상령·화덕 수호 가택 신앙',
      spread: '러시아·우크라이나·벨라루스 및 동유럽 전역',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'vodyanoy', type: 'influenced_by', confidence: 'confirmed', note: '슬라브 자연·가택 정령 체계에서 물과 집안을 각각 관장하는 대응 정령' }
    ],
    relatedIds: ['vodyanoy'],
    ready: true,
    red: {
      image: 'media/red/domovoy.webp',
      epigraph: '집을 떠날 땐 마른 재를 남기지 말고 반드시 데려가라.',
      paragraphs: [
        '철거 예정인 오래된 목조 농가 부엌에 남겨 둔 움직임 감지 카메라에 벽돌 난로 뒤 그늘이 찍혔다. 무릎 높이의 털북숭이 작은 노인이 재투성이 손으로 아궁이 문고리를 꽉 쥔 채 웅크리고 있다.',
        '집주인은 이사할 때 일부러 부엌 빗자루를 두고 떠났다고 했고, 철거반이 난로를 헐기 시작한 날 밤 불씨조차 남기지 않은 화재가 두 번 연달아 났다.'
      ]
    },
    blue: {
      image: 'media/blue/domovoy.webp',
      caption: '이반 빌리빈 〈도모보이〉(1934) — 집안 어둠 속 촛불 곁에 나타난 털북숭이 가택 정령 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '도모보이(Домовой)는 동슬라브 민속에서 집안의 화덕 뒤나 문지방 아래, 다락방에 거주하며 가족과 가축을 수호하는 작은 가택 정령이다.',
            '온몸이 부드럽거나 덥수룩한 털로 덮인 작은 늙은 남자의 모습(또는 집주인을 닮은 얼굴이나 고양이·개 형상)으로 나타나, 화가 나면 가구를 두드리고 잠든 이의 가슴을 누른다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '슬라브어로 ‘집’을 뜻하는 ‘돔(дом)’에서 유래했으며, 친근하게는 ‘할아버지(데두슈카)’나 ‘집주인(호자인)’이라 불렸다. 고대 슬라브의 조상 숭배와 화덕 신앙에서 비롯되어, 집을 새로 짓거나 이사를 갈 때는 반드시 빗자루나 숯불을 옮기며 도모보이를 새집으로 정중히 초대하는 의식을 치렀다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '집안이 청결하고 가족이 화목하면 가축을 돌보고 위험을 미리 알려 주지만, 집을 어지럽히거나 욕설을 일삼으면 밤마다 그릇을 깨뜨리고 잠든 사람의 가슴을 짓눌러 가위눌림을 일으킨다. 잠결에 부드러운 털손으로 쓰다듬으면 길조, 차갑고 거친 손으로 누르면 집안에 불행이나 죽음이 닥칠 흉조로 해석됐다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '스코틀랜드의 브라우니(Brownie)나 북유럽의 니스(Nisse)와 함께 유럽 대표 가택 요정으로 꼽히며, 러시아 애니메이션 《도모뵤노크 쿠쟈》와 《위쳐》·《던전 앤 드래곤》·슬라브 판타지 소설에서 친숙하면서도 까다로운 집안 수호령으로 등장한다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Ivan Bilibin, Domovoi (1934)',
          url: 'https://commons.wikimedia.org/wiki/File:Domovoi_Bilibin.jpg'
        },
        {
          label: 'Encyclopaedia Britannica — Domovoy',
          url: 'https://www.britannica.com/topic/domovoy'
        },
        {
          label: 'Wikipedia — Domovoy',
          url: 'https://en.wikipedia.org/wiki/Domovoy'
        }
      ]
    }
  },
  {
    id: 'chupacabra',
    no: 200,
    nameKo: '추파카브라',
    nameEn: 'CHUPACABRA',
    nameOrig: 'Chupacabra / El Chupacabra',
    aliases: ['추파카브라스', '염소 흡혈귀', 'Chupacabras'],
    region: 'americas',
    regionLabel: 'LATIN AMERICA',
    caseType: 'entity',
    tags: ['아메리카', '괴수', '괴담'],
    summary: '목덜미에 두세 개의 작은 구멍만 남긴 채 염소와 가축의 피를 송두리째 빨아들이고, 등줄기 가시와 큰 붉은 눈으로 목격된다는 라틴아메리카의 흡혈 괴수.',
    culture: ['푸에르토리코·라틴아메리카 현대 민속'],
    origin: {
      firstRecorded: '1995년 3월 푸에르토리코 카노바나스(Canóvanas) 가축 떼죽음 사건 및 목격자 마델린 톨렌티노 증언',
      culture: '카리브해·라틴아메리카 및 미국 남서부 현대 도시전설·크립티드 민속',
      spread: '멕시코·중남미 전역 및 북미 남부',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/chupacabra.webp',
      epigraph: '쓰러진 염소 목엔 구멍 두 개뿐 피 한 방울 없었다.',
      paragraphs: [
        "[축사 현장 검시 보충] 염소 열네 마리와 사냥개 두 마리가 외상 없이 말라붙은 채 발견됐다. 짚더미엔 핏방울 하나 없었고, 목덜미의 4밀리미터 원형 구멍 안쪽은 혈액과 내장 일부가 통째로 비어 있었다.",
        "축사 안엔 유황 냄새가 고여 있었고, 손전등을 비춘 목장주는 붉은 눈과 등줄기 가시를 세우고 두 발로 선 짐승과 눈이 마주친 뒤 3분간 굳었다고 진술했다."
      ]
    },
    blue: {
      image: null,
      missingReason: '추파카브라는 1995년 푸에르토리코에서 처음 보고된 현대 민속·미확인 생물 전설로, 고전·역사 판화나 유물 도판이 존재하지 않아 블루 도판을 비워 두었다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '추파카브라(Chupacabra)는 1995년 푸에르토리코에서 처음 보고된 뒤 중남미와 미국 남서부 전역으로 퍼진 현대 민속의 흡혈 괴수다.',
            '초기 목격담의 회녹색 비늘 피부·등줄기 가시·큰 붉은 눈의 이족 파충류형 묘사와, 멕시코·텍사스의 털 빠지고 검게 굳은 기형 개과 동물 묘사가 공존하며 가축 목덜미에 작은 구멍만 남기고 피를 빤다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '스페인어 ‘추파르(chupar, 빨다)’와 ‘카브라(cabra, 염소)’가 합쳐져 ‘염소의 피를 빠는 자’라는 뜻을 지닌다. 1995년 3월 푸에르토리코 카노바나스 지역에서 양과 염소 여덟 마리가 가슴에 작은 천공 자국만 남긴 채 피가 빠진 듯 발견되며 폭발적인 언론 보도를 탔고, 코미디언 실베리오 페레스가 붙인 별명이 공식 명칭으로 굳어졌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '목격담마다 가축의 사체에 뜯긴 상처 없이 작은 구멍만 남고 피가 완전히 사라졌다는 공통 모티프가 반복된다. 생물학자와 회의론자 벤저민 래드퍼드의 조사에서는, 초기 외계·파충류형 묘사가 같은 해 개봉한 SF 영화 《스피시즈》의 영향과 겹쳤으며 텍사스·멕시코에서 포획된 사체들은 모두 심각한 옴(개선충)에 걸려 털이 빠진 코요테·들개였음이 DNA 분석으로 확인됐다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '20세기 말에 탄생해 전 세계적 인지도를 얻은 드문 현대 신화 괴수로, 《X파일》·《그람》·《스쿠비 두》·《레드 데드 리뎀션: 언데드 나이트메어》 등 수많은 드라마와 게임에 등장한다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Encyclopaedia Britannica — Chupacabra',
          url: 'https://www.britannica.com/topic/chupacabra'
        },
        {
          label: 'Wikipedia — Chupacabra',
          url: 'https://en.wikipedia.org/wiki/Chupacabra'
        }
      ]
    }
  },
  {
    id: 'tokoloshe',
    no: 201,
    nameKo: '토콜로시',
    nameEn: 'TOKOLOSHE',
    nameOrig: 'Tokoloshe / Tikoloshe',
    aliases: ['티콜로시', '힐리', 'Tikoloshe', 'Thokolosi'],
    region: 'africa',
    regionLabel: 'SOUTHERN AFRICA',
    caseType: 'entity',
    tags: ['아프리카', '악마', '정령', '괴담'],
    summary: '입에 자갈을 물면 모습을 감추고 밤마다 침대 밑으로 기어들어 잠든 사람의 숨을 조르거나 저주를 퍼뜨린다는 남아프리카 줄루·코사 전승의 소형 악령.',
    culture: ['남아프리카 줄루(Zulu)·코사(Xhosa) 민속'],
    origin: {
      firstRecorded: '19세기 남아프리카 식민지 민족지 채록(헨리 캘러웨이 등) 및 줄루·코사 구비 전승',
      culture: '남아프리카 응구니(Nguni)계 수령·주술 악령 신앙',
      spread: '남아프리카공화국·레소토·에스와티니·짐바브웨 등 남부 아프리카 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/tokoloshe.webp',
      epigraph: '왜 이곳 사람들은 유독 잠자리를 높게 띄워 두는가?',
      paragraphs: [
        '농촌 가옥 방범 카메라가 벽돌을 괴어 높인 침대 밑을 비추고 있다. 어둠 속 바닥에 무릎 높이의 털북숭이 작은 그림자가 웅크려 긴 손가락으로 침대 틀을 더듬다가, 입에서 젖은 조약돌 하나를 떨어뜨린 순간 모습째 사라졌다.',
        '집주인은 “어른 눈엔 안 보여도 아이는 다 본다”며 다음 날 침대 다리 밑에 벽돌을 두 장 더 괴었다.'
      ]
    },
    blue: {
      image: null,
      missingReason: '토콜로시는 남아프리카 줄루·코사족의 구비 민속과 생활 금기로 전승된 존재로, 위키미디어 공용에 검증된 고전 단독 삽화가 존재하지 않아 도판을 비워 두었다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '토콜로시(Tokoloshe, 코사어 Thikoloshe)는 남아프리카 줄루족과 코사족 전승에서 가장 널리 두려움의 대상이 되는 소형 물 정령이자 악령이다.',
            '어린아이 무릎 높이의 털북숭이 원숭이나 난쟁이 모습으로 입에 마법 자갈을 물면 어른 눈에 보이지 않게 되며, 밤마다 침대 밑으로 기어들어 잠든 사람의 숨을 조른다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '코사어·줄루어에서 ‘티콜로시(Thikoloshe)’ 또는 ‘힐리(Hili)’로 불리며, 본래 강과 습지에 사는 장난기 많고 변덕스러운 물의 정령이었다가 19세기 이후 주술과 저주를 수행하는 위험한 사역령 성격이 강해졌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '전승에 따르면 토콜로시는 입에 마법의 조약돌을 물면 어른의 눈에는 보이지 않게 되며, 오직 어린아이의 눈에만 그 모습이 비친다. 키가 작기 때문에 잠든 사람의 목을 조르거나 숨을 빼앗지 못하도록 남아프리카 곳곳에서는 지금도 침대 다리 밑에 벽돌을 여러 장 괴어 잠자리를 높이는 생활 풍습이 널리 남아 있다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '남아프리카 공포 영화 《더 토콜로시》(2018)를 비롯해 다큐멘터리, 소설, 《던전 앤 드래곤》 계열 아프리카 신화 자료집에서 남부 아프리카 민속 호러의 대표 존재로 소개된다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikipedia — Tikoloshe',
          url: 'https://en.wikipedia.org/wiki/Tikoloshe'
        },
        {
          label: 'South African History Online — Tokoloshe Folklore',
          url: 'https://www.sahistory.org.za/'
        }
      ]
    }
  },
  {
    id: 'mulgwisin',
    no: 202,
    nameKo: '물귀신',
    nameEn: 'MULGWISIN',
    nameOrig: 'Mulgwisin / 물귀신',
    aliases: ['수귀', '익사귀', 'Su-gwi', 'Water Ghost'],
    region: 'east-asia',
    regionLabel: 'KOREA',
    caseType: 'entity',
    tags: ['한국', '유령', '수생', '괴담'],
    summary: '강과 저수지, 깊은 소(沼)에서 익사한 원혼이 물속에 머물며 산 사람의 발목을 붙잡아 대신 물속으로 끌어내린다는 한국의 수변 원령.',
    culture: ['한국 민속·수변 구비 괴담'],
    origin: {
      firstRecorded: '조선 시대 야담 및 한국 민간 수살(水殺)·용왕굿 구비 전승',
      culture: '한국 전통 원귀(冤鬼)·수변 금기 민속',
      spread: '한반도 전역의 저수지·강·바닷가 민간 괴담',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/mulgwisin.webp',
      epigraph: '물속에서 누가 발목을 잡거든, 절대 아래를 내려다보지 마라.',
      paragraphs: [
        '저수지 낚시터 좌대 위에 주인 없는 스마트폰이 켜진 채 놓여 있었다.',
        '마지막 영상에는 잔잔한 검은 수면 바로 아래 젖은 긴 머리카락이 수초처럼 풀어진 부푼 얼굴이 입을 반쯤 벌리고 떠 있는 장면이 담겼다. 시퍼런 손가락이 좌대 다리를 움켜쥔 다음 프레임부터는 물소리만 들렸다.'
      ]
    },
    blue: {
      image: null,
      missingReason: '물귀신(수귀)은 한국 구비 민담과 무속 의례를 중심으로 전승된 존재로, 위키미디어 공용에 검증된 한국 고전 단독 삽화가 존재하지 않아 도판을 비워 두었다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '물귀신(수귀, 水鬼)은 한국 민속에서 강·연못·저수지·바다에 빠져 숨진 원혼이 이승을 떠나지 못하고 물속에 머무르며 나타나는 원령이다.',
            '물에 불어 창백하고 부푼 피부, 길게 엉킨 젖은 머리카락을 지닌 채 물속에서 산 사람의 발목을 붙잡아 대신 끌어내려야 저승으로 갈 수 있다고 믿어졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '한자어 ‘수귀(水鬼)’와 고유어 ‘물귀신’이 함께 쓰였으며, 동아시아 전반의 익사 원령(중국의 수귀·대체귀[替死鬼] 관념)과도 맞닿아 있다. 특히 한국어 관용구 ‘물귀신 작전’은 자신이 빠져나오기 위해 남을 대신 물속으로 끌어들인다는 민속 관념에서 직접 유래했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '전승에 따르면 물에 빠져 죽은 혼령은 자기 대신 물속에 남을 산 사람을 끌어들여야만 비로소 물에서 벗어나 저승으로 갈 수 있다고 믿어졌다. 이 때문에 해마다 익사 사고가 반복되는 웅덩이나 여울에서는 무당을 불러 넋을 건지는 ‘수살굿’이나 ‘씻김굿’을 치러 원혼을 달랬다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '여름철 납량 특집 드라마 《전설의 고향》과 공포 영화·웹툰에서 가장 친숙한 한국형 수변 귀신 원형으로 자리 잡았으며, 저수지·폐수영장·바닷가 괴담의 단골 소재로 꾸준히 재해석된다.'
          ]
        }
      ],
      refs: [
        {
          label: '한국민속대백과사전 — 물귀신',
          url: 'https://folkency.nfm.go.kr/topic/detail/1319'
        },
        {
          label: '위키백과 — 물귀신',
          url: 'https://ko.wikipedia.org/wiki/%EB%AC%BC%EA%B7%80%EC%8B%A0'
        }
      ]
    }
  },
  {
    id: 'am-heh',
    no: 203,
    nameKo: '암헤흐',
    nameEn: 'AM-HEH',
    nameOrig: 'Am-Heh / ꜥm-ḥḥ',
    aliases: ['암헤', '영원의 포식자', 'Amheh'],
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '악마', '키메라', '괴수'],
    summary: '사납게 짖는 사냥개의 머리와 인간의 몸을 지니고 명계의 불의 호수에 살며 수백만의 영혼을 삼킨다는 고대 이집트의 명계 포식자.',
    culture: ['고대 이집트 명계·장례 문헌'],
    origin: {
      firstRecorded: '신왕국 시대 《사자의 서》 제175장 및 왕들의 계곡 호렘헤브 무덤(KV57) 벽화',
      culture: '고대 이집트 명계(두아트) 심판·처벌 신앙',
      spread: '이집트 테베·왕들의 계곡 장례 문헌 및 파피루스',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'babi', type: 'influenced_by', confidence: 'confirmed', note: '고대 이집트 《사자의 서》 불의 호수에서 악인의 영혼을 탐식하는 명계 포식자 계보' }
    ],
    relatedIds: ['babi'],
    ready: true,
    red: {
      image: 'media/red/am-heh.webp',
      epigraph: '불길 어린 지하에서 개 머리의 그림자가 고개를 돌렸다.',
      paragraphs: [
        '사막 지하 온천 동굴의 유독가스 점검 대원이 헬멧캠을 켜 둔 채 입구로 되돌아 나왔다.',
        '붉은 수증기가 피어오르는 뜨거운 지하 못 가에 마른 인간의 몸통과 검은 사냥개 머리가 결합된 존재가 웅크려 수면을 내려다보고 있었다. 대원은 “불이 없는데도 물 표면이 숯불처럼 끓고 있었다”고만 적었다.'
      ]
    },
    blue: {
      image: 'media/blue/am-heh.webp',
      caption: '왕들의 계곡 호렘헤브 무덤(KV57) 벽화에 묘사된 사냥개 머리의 명계 수호·포식 존재 암헤흐 (CC BY 2.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '암헤흐(Am-heh)는 고대 이집트 명계(두아트)의 ‘불의 호수’에 서식하며 수백만의 영혼을 삼킨다고 전해지는 위험한 명계 악령이다.',
            '인간의 신체에 사납게 짖는 사냥개(또는 자칼)의 머리를 지닌 포식자 형상으로 묘사되며, 심판에서 탈락한 영혼들을 불의 호수로 끌어들이고 오직 창조신 아툼만이 제압할 수 있다고 기록됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 이집트어 ‘암-헤흐(ꜥm-ḥḥ)’는 ‘수백만을 삼키는 자’ 또는 ‘영원을 집어삼키는 자’라는 뜻이다. 신왕국 시대의 《사자의 서》 제175장과 《관문의 서》 등 장례 문헌에서 망자가 명계를 통과할 때 반드시 주문을 외워 피해야 하는 공포의 포식자로 등장한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '전승에서 암헤흐는 명계의 심판을 통과하지 못한 영혼들을 불의 호수로 끌어들이는 존재로, 심장을 삼키는 아미트(Ammit)와 함께 고대 이집트인들이 내세에서 가장 두려워한 ‘완전한 소멸(두 번째 죽음)’을 상징했다. 호렘헤브의 무덤(KV57) 벽화에도 명계의 위험한 문지기 중 하나로 그려져 있다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: ['이집트 신화 전문 백과와 오컬트·판타지 테이블탑 게임에서 아미트와 나란히 명계의 불타는 호수를 지키는 개 머리 악령으로 간간이 차용된다.']
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Tomb of Horemheb (KV57), Am-heh',
          url: 'https://commons.wikimedia.org/wiki/File:La_Tombe_de_Horemheb_cropped.jpg'
        },
        {
          label: 'Wikipedia — Am-heh',
          url: 'https://en.wikipedia.org/wiki/Am-heh'
        }
      ]
    }
  },
  {
    id: 'babi',
    no: 204,
    nameKo: '바비',
    nameEn: 'BABI',
    nameOrig: 'Babi / Bꜣbj',
    aliases: ['바바', '바바비', 'Baba', 'Bebon'],
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '괴수', '악마'],
    summary: '붉은 귀와 푸른 엉덩이를 지닌 난폭한 거대 개코원숭이 형상으로, 명계의 뱃사공 옆에 앉아 불의한 망자의 내장을 탐식한다는 고대 이집트의 괴수.',
    culture: ['고대 이집트 장례 문헌·명계 신화'],
    origin: {
      firstRecorded: '고왕국 《피라미드 텍스트》(기원전 24세기경) 및 신왕국 《사자의 서》 제125장',
      culture: '고대 이집트 하마드리아스 개코원숭이 신격화 및 명계 포식 전승',
      spread: '이집트 전역의 장례 문헌 및 그리스·로마기 전승(베본)',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'am-heh', type: 'influenced_by', confidence: 'confirmed', note: '고대 이집트 《사자의 서》 불의 호수에서 악인의 영혼을 탐식하는 명계 포식자 계보' }
    ],
    relatedIds: ['am-heh'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/babi.webp',
      epigraph: '나루터 어둠 속 거대한 송곳니가 드러난 밤, 강을 건넌 자는 돌아오지 못했다.',
      paragraphs: [
        '신전 터 인근 강변 폐허에서 밀렵꾼 두 명이 실종된 뒤 순찰대가 회수한 스마트폰 사진이다.',
        '무너진 돌기둥 위에 성인보다 큰 회갈색 개코원숭이 형상의 거수가 웅크린 채 붉게 찢어진 입가로 짐승의 내장을 뜯어 먹고 있었고, 사진 속 밀렵꾼의 엽총은 기둥 아래 두 동강 난 채 버려져 있었다.'
      ]
    },
    blue: {
      image: null,
      missingReason: '바비는 《피라미드 텍스트》와 《사자의 서》에 기록된 고대 이집트 개코원숭이 신령이나, 위키미디어 공용에 현대 벡터 그림 외 검증된 고대 파피루스·유물 단독 사진이 없어 도판을 비워 두었다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '바비(Babi, 또는 바바)는 고대 이집트 신화에서 하마드리아스 개코원숭이가 신격화된 난폭하고 피에 굶주린 명계의 존재다.',
            '붉은 귀와 푸른 엉덩이, 날카로운 송곳니를 지닌 거대한 개코원숭이 모습으로 묘사되며, 명계 불의 호수 가에 앉아 심판에서 떨어진 불의한 망자들의 내장을 탐식한다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이름 ‘바비(Bꜣbj)’는 ‘개코원숭이들의 황소(우두머리)’라는 뜻으로 해석된다. 《피라미드 텍스트》에서부터 강력한 남성적 생명력과 폭력성을 동시에 지닌 존재로 등장했으며, 지혜의 신 토트의 차분한 개코원숭이 도상과 뚜렷한 대조를 이루었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《사자의 서》 제125장 ‘심장의 무게 달기’ 심판에서 바비는 불의 호수 곁을 지키며 심판에 떨어진 악인의 창자를 탐식하는 포식자로 언급된다. 망자들은 바비에게 잡아먹히지 않기 위해 특별한 보호 주문을 외워야 했으며, 한편으로는 그 강력한 생명력 덕분에 사후 세계에서도 기력을 잃지 않게 해 달라는 기원의 대상이 되기도 했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '고대 이집트 신화의 잘 알려지지 않은 잔혹한 괴수로서 신화 백과, 소설 《케인 연대기》, 인디 호러·판타지 RPG에서 명계의 광포한 영장류 괴수로 간간이 재해석된다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikipedia — Babi (mythology)',
          url: 'https://en.wikipedia.org/wiki/Babi_(mythology)'
        },
        {
          label: 'Encyclopaedia Britannica — Egyptian religion (Underworld)',
          url: 'https://www.britannica.com/topic/ancient-Egyptian-religion'
        }
      ]
    }
  },
  {
    id: 'pishacha',
    no: 205,
    nameKo: '피샤차',
    nameEn: 'PISHACHA',
    nameOrig: 'Pishacha / पिशाच',
    aliases: ['비사차', '비사자', 'Pisacha'],
    region: 'south-asia',
    regionLabel: 'INDIA',
    caseType: 'entity',
    tags: ['인도', '악마', '언데드', '변신'],
    summary: '화장터와 어두운 폐허를 배회하며 시신의 살점을 탐식하고 산 사람의 몸에 빙의해 광기와 병을 일으킨다는 인도 신화의 식인 악귀.',
    culture: ['인도 힌두·불교·자이나 문헌 전승'],
    origin: {
      firstRecorded: '《아타르바베다》(기원전 1000년경) · 《마하바라타》 및 11세기 소마데바 《카타사리트사가라》',
      culture: '고대 인도 베다·서사시 화장터 악귀 신앙',
      spread: '인도 전역 및 동남아시아·동아시아 불교(비사차/비사자) 전파',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/pishacha.webp',
      epigraph: '식어 가는 화장터 재 곁에서 검은 그림자가 뼈를 씹었다.',
      paragraphs: [
        '장작불이 꺼진 뒤 남은 재를 치우러 나가면 가죽이 뼈에 들러붙은 마른 인체가 네 발로 엎드려 탄 뼈를 씹고 있다.',
        '손전등을 비추면 연기 속으로 흩어지듯 사라지지만, 그 밤 화장터에 들어왔던 인부 둘이 사흘째 같은 헛소리를 하며 열이 내리지 않는다.'
      ]
    },
    blue: {
      image: 'media/blue/pishacha.webp',
      caption: '16세기 무굴 시대 《카타사리트사가라》 사본 삽화 — 앙상하고 기괴한 모습으로 묘사된 인도 전승의 피샤차(식인 악귀) (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '피샤차(Piśāca, 한역 비사차·毘舍遮)는 힌두교와 불교 신화에서 어둠을 좋아하고 화장터·전장·교차로를 배회하며 인간의 살점과 정기를 탐식하는 하급 식인 악귀다.',
            '붉고 튀어나온 눈, 불거진 핏줄, 검게 여윈 몸을 지녔고 자유자재로 모습을 감추거나 변신할 수 있으며, 산 사람의 몸에 빙의해 광기와 원인 모를 열병을 일으킨다고 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '산스크리트어 ‘피샤차’는 ‘날고기를 먹는 자’라는 뜻으로 해석되며, 이미 기원전 1000년경의 《아타르바베다》에 피샤차를 쫓는 주술 찬가가 수록되어 있을 만큼 역사가 깊다. 라크샤사(나찰)·베탈라와 함께 인도 3대 야행 악귀 계보를 이룬다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '피샤차는 산 사람의 몸에 들어가 정신을 교란하고 광기나 원인을 알 수 없는 열병을 일으킨다고 믿어졌으며, 이를 쫓기 위해 아유르베다 의학과 힌두 의례에서는 특정 만트라와 약초 훈증을 사용했다. 불교에서는 사천왕 중 지국천왕의 권속인 ‘비사자(毘舍遮)’로 편입되어 불법을 수호하는 역할도 맡았다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: ['인도 공포 영화와 드라마, 《여신전생》·《페르소나》 시리즈, 《던전 앤 드래곤》 등에서 화장터와 빙의를 상징하는 대표적 인도계 악귀로 등장한다.']
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Folio from Kathasaritsagara (Pishacha)',
          url: 'https://commons.wikimedia.org/wiki/File:Folio_from_Kathasaritsagara.JPG'
        },
        {
          label: 'Encyclopaedia Britannica — Pishacha',
          url: 'https://www.britannica.com/topic/pishacha'
        },
        {
          label: 'Wikipedia — Pishacha',
          url: 'https://en.wikipedia.org/wiki/Pishacha'
        }
      ]
    }
  },
  {
    id: 'barong',
    no: 206,
    nameKo: '바롱',
    nameEn: 'BARONG',
    nameOrig: 'Barong',
    aliases: ['바롱 케트', '바롱 마찬', 'Barong Ket'],
    region: 'southeast-asia',
    regionLabel: 'INDONESIA',
    caseType: 'entity',
    tags: ['동남아', '괴수', '정령'],
    summary: '두꺼운 털갈기와 붉은 얼굴, 튀어나온 눈과 턱수염을 지닌 사자·호랑이 형상으로 숲의 정령들을 이끌고 흑마술 여왕 랑다와 맞선다는 발리의 수호 영수.',
    culture: ['인도네시아 발리 힌두 신화·민속'],
    origin: {
      firstRecorded: '발리 전통 힌두 사원 의례 및 바롱·랑다 가면극(19~20세기 트로펜 박물관 민족지 소장품)',
      culture: '인도네시아 발리 고대 애니미즘과 힌두 신앙의 결합',
      spread: '발리 전역 및 인도네시아·자바 민속 공연',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'rangda', type: 'influenced_by', confidence: 'confirmed', note: '발리 힌두 가면극의 르와 비네다 이원 균형에서 대립하는 쌍벽' }
    ],
    relatedIds: ['rangda'],
    ready: true,
    red: {
      image: 'media/red/barong.webp',
      epigraph: '악귀를 닮은 사자 춤이 오히려 흉한 밤을 막아섰다.',
      paragraphs: [
        '고원 마을에 핏방울 하나 남지 않은 가축 폐사가 번지던 나흘째 밤, 사원 숲길 감시 카메라에 소형 트럭 크기의 털짐승이 찍혔다. 두꺼운 백발 갈기와 붉게 달아오른 짧은 주둥이를 한 그 짐승이 네 발로 마을 어귀를 가로막고 서 있었다.',
        '그날 새벽 이후 마을의 가축 폐사는 한 건도 추가되지 않았다.'
      ]
    },
    blue: {
      image: 'media/blue/barong.webp',
      caption: '트로펜 박물관 소장 발리 전통 바롱 마찬(호랑이 바롱) 목조 가면(TMnr 5572-32) — 붉은 얼굴과 굵은 눈·송곳니 도상 (CC BY-SA 3.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '바롱(Barong)은 인도네시아 발리 힌두 신화에서 선과 숲의 수호 정령(바나스파티 라자)을 이끌고 흑마술 여왕 랑다와 맞서는 수호 영수다.',
            '가장 대표적인 사자형 ‘바롱 케트’는 사자·호랑이·소·용의 특징이 섞인 장엄하고 기괴한 붉은 얼굴과 튀어나온 눈, 턱수염, 두꺼운 털갈기를 지닌 모습으로 역병과 액운을 물리친다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '발리 고대 토착 정령 신앙의 숲의 왕 ‘바나스파티 라자(Banaspati Raja)’와 힌두교·중국 사자춤 양식이 오랜 세월에 걸쳐 융합하며 형성됐다. 지역과 마을에 따라 사자형(바롱 케트), 멧돼지형(바롱 방칼), 호랑이형(바롱 마찬), 거인형(바롱 란둥) 등 다양한 변종이 수호신으로 모셔진다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '전통 의례극에서 바롱은 흑마술 악령 여왕 랑다(Rangda)의 저주에 걸려 스스로를 찌르려 하는 마을 전사들을 영력으로 지켜 내며 끝없는 균형 싸움을 벌인다. 마을에 역병이나 흉사가 돌면 사원에 보관된 신성한 바롱을 꺼내어 마을 골목을 행진시키며 액운을 쫓아낸다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '발리 전통 문화의 상징으로 세계 각국에 소개되었으며, 《여신전생》·《페르소나》 시리즈에서 번개 속성의 신수 바롱으로, 《파이널 판타지》와 보드게임·판타지 창작물에서도 랑다와 짝을 이루는 수호 괴수로 자주 등장한다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Tropenmuseum Barong Macan Mask (TMnr 5572-32)',
          url: 'https://commons.wikimedia.org/wiki/File:COLLECTIE_TROPENMUSEUM_Houten_masker_voorstellende_Barong_Macan_TMnr_5572-32.jpg'
        },
        {
          label: 'Encyclopaedia Britannica — Barong',
          url: 'https://www.britannica.com/topic/Barong'
        },
        {
          label: 'Wikipedia — Barong (mythology)',
          url: 'https://en.wikipedia.org/wiki/Barong_(mythology)'
        }
      ]
    }
  },
  {
    id: 'nasnas',
    no: 207,
    nameKo: '나스나스',
    nameEn: 'NASNAS',
    nameOrig: 'Nasnas / نسناس',
    aliases: ['니스나스', '반신괴인', 'Nisnas'],
    region: 'middle-east',
    regionLabel: 'ARABIA',
    caseType: 'entity',
    tags: ['중동', '악마', '괴수'],
    summary: '마치 칼로 세로로 반을 가른 듯 반쪽 머리, 한쪽 눈, 팔 하나, 다리 하나만 지닌 채 사막을 놀라운 속도로 뛰어다닌다는 아라비아의 기형 반신 괴물.',
    culture: ['아라비아 이슬람 중세 박물지·《천일야화》 전승'],
    origin: {
      firstRecorded: '9세기 알자히즈 《동물지》 · 13세기 알카즈위니 《피조물의 경이》 및 《천일야화》',
      culture: '중세 아라비아·예멘(하드라마우트) 사막 민속 및 박물지 전승',
      spread: '아라비아 반도·이집트·페르시아 및 《천일야화》 번역권',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/nasnas.webp',
      epigraph: '왜 그 그림자는 왼쪽 반쪽만 남아 있었을까?',
      paragraphs: [
        '사막 고속도로를 달리던 화물차 운전사가 “외다리 사람이 차 앞을 뛰어 건넜다”고 신고했다.',
        '블랙박스 정지 컷을 확인한 경찰은 말을 잃었다. 모래 둔덕을 껑충 뛰어오른 인체는 다리만 하나가 아니라, 머리·눈·팔·몸통까지 정확히 세로로 오른쪽 절반이 아예 존재하지 않았다.'
      ]
    },
    blue: {
      image: 'media/blue/nasnas.webp',
      caption: '알카즈위니 《피조물의 경이》(1717년 필사본, 월터스 미술관 W.659) — 한쪽 팔과 한쪽 다리만 지닌 반신 존재 나스나스 세 마리 삽화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '나스나스(Nasnās, نسناس)는 아라비아 민속과 중세 이슬람 박물지에 기록된 극도로 기괴한 반신(半身) 괴물이다.',
            '마치 인간의 몸을 세로로 정확히 반으로 가른 것처럼 반쪽 머리, 한쪽 눈, 팔 하나, 다리 하나만을 지니고 있으며, 그 외다리 하나로 사막을 놀라운 속도로 뛰어다닌다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '9세기 아랍 문호 알자히즈의 《동물지》와 13세기 학자 자카리야 알카즈위니의 《피조물의 경이(Ajā\'ib al-makhlūqāt)》에 상세히 수록됐다. 전승에서는 악마적 진(Jinn)의 하위 종족인 ‘시크(Shiq)’와 인간 사이에서 태어난 후손으로 여겨졌으며, 주로 예멘의 하드라마우트 사막과 오만 일대에 서식한다고 기록됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《천일야화》의 〈현자와 나스나스〉 일화에서는 사람의 말을 유창하게 구사하고 시를 읊을 줄 알며, 사막의 베두인족에게 사냥당해 식용으로 쓰였다는 기이한 이야기도 전한다. 반면 19세기 영국의 동양학자 에드워드 윌리엄 레인이 채록한 판본에서는 접촉하는 것만으로 사람의 살을 녹여 버리는 치명적 괴물로 묘사되기도 했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '호르헤 루이스 보르헤스의 《상상동물사전》에 수록되면서 서구 문학계에 널리 알려졌으며, 중동 신화 기반 게임과 《던전 앤 드래곤》·인디 호러 창작물에서 불완전한 반신 괴이의 대표 원형으로 인용된다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Walters W.659, Qazwini Manuscript (Nasnas)',
          url: 'https://commons.wikimedia.org/wiki/File:Muhammad_ibn_Muhammad_Shakir_Ruzmah-%27i_Nathani_-_A_Camel_and_Three_Strange_Single-handed_and_Single-legged_Creatures_-_Walters_W659143A_-_Full_Page.jpg'
        },
        {
          label: 'Wikipedia — Nasnas',
          url: 'https://en.wikipedia.org/wiki/Nasnas'
        }
      ]
    }
  },
  {
    id: 'orthrus',
    no: 208,
    nameKo: '오르트로스',
    nameEn: 'ORTHRUS',
    nameOrig: 'Orthrus / Ὄρθρος',
    aliases: ['오르토스', '오르투스', 'Orthos'],
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '괴수', '키메라'],
    summary: '두 개의 사나운 개 머리와 뱀이 꿈틀거리는 꼬리를 지니고 거인 게리온의 붉은 소 떼를 지키다 헤라클레스에게 쓰러진 그리스 신화의 쌍두 번견.',
    culture: ['고대 그리스 신화'],
    origin: {
      firstRecorded: '헤시오도스 《신통기》(기원전 7세기) 및 기원전 6세기 아티카 적회식 도기(에우프로니오스 킬릭스)',
      culture: '고대 그리스 헤라클레스 12과업 및 티폰·에키드나 괴수 계보',
      spread: '그리스·로마 고전 문학 및 서구 판타지 도감',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/orthrus.webp',
      epigraph: '하나의 목에서 두 주둥이가 동시에 짖었다.',
      paragraphs: [
        '해안 목초지에서 가축 습격 신고가 접수된 밤, 농장주가 울타리 너머를 비춘 스마트폰 사진이다.',
        '안개 속 목책 바깥에 대형 맹견 체격의 어두운 개과 짐승이 목에서 두 갈래로 갈라진 머리를 낮게 숙여 으르렁거리고 있었고, 등 뒤로 뻗은 매끈한 꼬리 끝은 뱀처럼 고개를 쳐든 채 좌우로 흔들렸다.'
      ]
    },
    blue: {
      image: 'media/blue/orthrus.webp',
      caption: '기원전 500년경 에우프로니오스 작 아티카 적회식 도기(뮌헨 고대유물박물관 2620) — 헤라클레스에게 쓰러진 쌍두 번견 오르트로스 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '오르트로스(Ὄρθρος, 또는 오르토스)는 그리스 신화에서 티폰과 에키드나 사이에서 태어난 두 머리의 거대한 사냥개이자 거인 게리온의 붉은 소 떼를 지키던 번견이다.',
            '저승 파수견 케르베로스의 형제로서 사나운 두 개의 개 머리와 살아 꿈틀거리는 뱀 꼬리를 지닌 모습으로 고대 그리스 도기화에 그려졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이름은 고대 그리스어로 ‘이른 새벽’을 뜻하는 ‘오르트로스(ὄρθρος)’와 연결되며, 비교신화학에서는 인도 《리그베다》의 폭풍 악마 브리트라(Vṛtra)와 어원을 공유한다는 설도 제기된다. 헤시오도스의 《신통기》에서 스핑크스와 네메아의 사자의 아비로도 언급된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '오르트로스는 세상의 서쪽 끝 에리테이아 섬에서 세 몸의 거인 게리온의 붉은 소 떼를 지키는 번견이었다. 헤라클레스의 열 번째 과업 때 소 떼를 훔치러 온 헤라클레스에게 덤벼들었으나, 올리브 나무 몽둥이에 두 머리를 강타당해 목동 에우리티온과 함께 최후를 맞았다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '케르베로스의 동생이자 쌍두 사냥개라는 선명한 특징 덕분에 《여신전생》·《페르소나》·《파이널 판타지》·《던전 앤 드래곤》 등 수많은 RPG 게임에서 화염이나 명계 속성의 쌍두 마수로 꾸준히 등장한다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Euphronios Cup, Orthrus (Staatliche Antikensammlungen 2620)',
          url: 'https://commons.wikimedia.org/wiki/File:Orthos_Staatliche_Antikensammlungen_2620.jpg'
        },
        {
          label: 'Wikisource — Hesiod, Theogony',
          url: 'https://en.wikisource.org/wiki/Theogony'
        },
        {
          label: 'Wikipedia — Orthrus',
          url: 'https://en.wikipedia.org/wiki/Orthrus'
        }
      ]
    }
  },
  {
    id: 'myling',
    no: 209,
    nameKo: '밀링',
    nameEn: 'MYLING',
    nameOrig: 'Myling / Utburd',
    aliases: ['우트부르드', '밀링겐', 'Utburd', 'Utbörding'],
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '유령', '괴담'],
    summary: '이름 없이 숲속에 버려진 영아의 원혼으로, 밤길 나그네의 등에 올라타 무덤까지 업어 달라고 보채며 걸을수록 바위처럼 무거워진다는 북유럽의 괴이.',
    culture: ['스칸디나비아(스웨덴·노르웨이·핀란드) 민속'],
    origin: {
      firstRecorded: '17~19세기 스웨덴·노르웨이 민속 채록(《스웨덴 민담집》 및 노르웨이 우트부르드 전승)',
      culture: '스칸디나비아 미세례 영아 유기 금기 및 매장 민속',
      spread: '스웨덴·노르웨이·덴마크·핀란드·아이슬란드(우트부르두르)',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/myling.webp',
      epigraph: '“나를 묘지까지 업어 줘.” 그 말을 듣는 순간 어깨가 돌처럼 무거워졌다.',
      paragraphs: [
        '침엽수림 야간 트레킹 중 탈진해 구조된 등산객은 양쪽 어깨 쇄골에 멍이 시퍼렇게 들어 있었다.',
        '바디캠에는 낙엽 위에서 울부짖던 왜소한 어린아이 형상이 촬영자의 등 뒤로 뛰어오르는 찰나가 담겼다. 구조대가 현장을 수색했을 때 비탈길에는 성인 발자국 하나만 20센티미터 깊이로 진흙에 파여 있었다.'
      ]
    },
    blue: {
      image: null,
      missingReason: '밀링(우트부르드)은 스칸디나비아 구비 민담으로 전승된 영아 원혼으로, 위키미디어 공용에 퍼블릭 도메인·CC로 검증된 고전 단독 삽화가 없어 도판을 비워 두었다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '밀링(스웨덴어 Myling, 노르웨이어 Utburd)은 스칸디나비아 민속에서 세례받지 못하거나 정식으로 매장되지 못하고 숲에 버려져 죽은 영아의 원혼이다.',
            '밤길 나그네를 따라다니며 울거나 등에 올라타 교회 묘지까지 업어 달라고 요구하며, 걸음을 옮길수록 몸무게가 바위처럼 무거워져 사람을 땅속으로 짓눌러 죽인다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '스웨덴어 ‘밀링(Myling)’은 고대어 ‘미르딩(myrding, 살해된 자)’에서, 노르웨이어 ‘우트부르드(Utburd)’는 ‘밖으로 내다 버려진 아이’에서 각각 유래했다. 기독교화 이전 북유럽의 영아 유기 관습과 기독교화 이후의 미세례 영아 매장 금기가 겹치면서 깊은 죄책감과 공포의 민담으로 굳어졌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '전승에 따르면 밀링을 등에 업고 교회 묘지로 걸어가는 동안 아이의 몸무게가 한 걸음마다 바위처럼 무거워져, 끝내 묘지 담장에 닿기 전에 사람이 땅속으로 짓눌려 죽고 만다. 유일하게 원혼을 달래는 방법은 묘지 안으로 밀어 넣어 주거나 그 자리에서 즉석으로 이름을 지어 불러 주는 것이었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '북유럽 민속 호러 게임 《브램블: 산의 왕》과 《파스모포비아》, 《위쳐 3》의 보츨링(Botchling) 등 현대 공포·다크 판타지 작품에서 비극적이고 섬뜩한 영아 원령 모티프로 재해석된다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikipedia — Myling',
          url: 'https://en.wikipedia.org/wiki/Myling'
        },
        {
          label: 'Wikipedia — Utburd',
          url: 'https://en.wikipedia.org/wiki/Utburd'
        }
      ]
    }
  },
  {
    id: 'redcap',
    no: 210,
    nameKo: '레드캡',
    nameEn: 'REDCAP',
    nameOrig: 'Redcap / Powrie',
    aliases: ['파우리', '던터', '붉은 모자', 'Powrie', 'Dunter'],
    region: 'europe',
    regionLabel: 'SCOTLAND',
    caseType: 'entity',
    tags: ['유럽', '정령', '악마', '괴담'],
    summary: '잉글랜드와 스코틀랜드 국경의 폐허 성채에 살며, 모자의 핏빛이 마르면 죽기 때문에 여행자를 습격해 피로 모자를 적신다는 쇠부츠 난쟁이 악귀.',
    culture: ['스코틀랜드·잉글랜드 국경(보더스) 민속'],
    origin: {
      firstRecorded: '1802년 월터 스콧 《스코틀랜드 국경의 음유시》 및 19세기 존 라이든·윌리엄 헨더슨 민속 채록',
      culture: '스코틀랜드·잉글랜드 국경 지대 폐성채·유혈 역사 민속',
      spread: '영국 북부 보더스 지역 및 영미권 판타지 전반',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/redcap.webp',
      epigraph: '모자의 핏빛이 마르면 그것도 함께 죽는다.',
      paragraphs: [
        '폐성채 탑 아래에서 회수된 캠코더에는 곰팡이 낀 아치 통로 속에 허리 높이의 구부정한 노인이 쇠장화를 신고 미늘창을 쥔 채 서 있는 장면이 찍혔다. 머리에 눌러쓴 천 모자 끝에서 검붉은 물방울이 바닥으로 떨어지고 있었다.',
        '유일하게 살아남은 동행자는 “성경 구절을 소리 내어 읽자 비명을 지르며 사라졌고, 돌바닥에 누런 어금니 하나만 남았다”고 진술했다.'
      ]
    },
    blue: {
      image: null,
      missingReason: '레드캡은 19세기 스코틀랜드 국경 민속 채록 문헌으로 전해진 존재이나, 위키미디어 공용에 당사자를 묘사한 검증된 고전 단독 삽화가 없어 도판을 비워 두었다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '레드캡(Redcap, 또는 파우리·던터)은 스코틀랜드와 잉글랜드 국경 지대의 무너진 성채와 망루에 서식한다고 전해지는 흉포한 난쟁이 요정(고블린)이다.',
            '굵은 근육질의 작은 늙은 남자 모습에 길게 드러난 이빨, 무거운 쇠장화, 손에 든 미늘창과 희생자의 피로 적신 붉은 모자를 지녔으며, 모자의 핏빛이 마르면 죽기 때문에 여행자를 끊임없이 습격한다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '중세부터 근세까지 끊임없이 약탈과 학살이 벌어졌던 스코틀랜드·잉글랜드 국경(보더스) 지대의 피비린내 나는 성채 역사에서 비롯했다. 1802년 월터 스콧의 《스코틀랜드 국경의 음유시》와 19세기 민속학자들의 채록집에 허미티지 성의 ‘레드캡 슬라이(Redcap Sly)’ 같은 악명 높은 전승이 기록됐다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '레드캡은 모자에 묻은 사람의 피가 말라 버리면 스스로 죽기 때문에, 폐성에 비를 피하러 들어온 여행자에게 바위를 굴려 떨어뜨리거나 창으로 찔러 끊임없이 피를 적셔야 한다. 무거운 쇠장화를 신고도 사람보다 훨씬 빠르게 달리며 물리적 힘으로는 제압할 수 없으나, 성경 구절을 소리 내어 읽거나 십자가를 내밀면 비명을 지르며 이빨 하나만 남기고 사라진다고 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '《던전 앤 드래곤》·《패스파인더》·《발더스 게이트 3》·《해리 포터》·《스파이더위크가의 비밀》 등에서 유혈에 집착하는 살인 요정(페이)의 대표 원형으로 자리 잡았다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikipedia — Redcap',
          url: 'https://en.wikipedia.org/wiki/Redcap'
        },
        {
          label: 'Wikisource — Walter Scott, Minstrelsy of the Scottish Border',
          url: 'https://en.wikisource.org/wiki/Minstrelsy_of_the_Scottish_Border'
        }
      ]
    }
  },
  {
    "id": "cadejo",
    "no": 211,
    "nameKo": "카데호",
    "nameEn": "CADEJO",
    "nameOrig": "Cadejo / El Cadejo",
    "aliases": [
      "엘 카데호",
      "카데호스",
      "El Cadejo",
      "Cadejos"
    ],
    "region": "americas",
    "regionLabel": "CENTRAL AMERICA",
    "caseType": "entity",
    "tags": [
      "아메리카",
      "괴수",
      "유령",
      "괴담"
    ],
    "summary": "밤늦게 홀로 걷는 나그네 뒤를 쇠사슬 끌리는 소리와 함께 조용히 따라붙으며, 흰 개는 지켜 주고 검은 개는 영혼을 빼앗아 간다는 중앙아메리카의 쌍둥이 영견.",
    "culture": [
      "중앙아메리카(과테말라·엘살바도르·온두라스·멕시코 남부) 민속"
    ],
    "origin": {
      "firstRecorded": "중앙아메리카 마야 수호령(나우알) 신앙과 식민지기 스페인 민속의 결합(19~20세기 구비 채록)",
      "culture": "중앙아메리카 메스티소·마야 야간 수호/재앙 영견 전승",
      "spread": "멕시코 남부·과테말라·엘살바도르·니카라과·코스타리카 전역",
      "certainty": "probable"
    },
    "relations": [],
    "relatedIds": [],
    "ready": true,
    "red": {
      "image": "media/red/cadejo.webp",
      "epigraph": "밤길 뒤에서 사슬이 끌리면 결코 돌아보지 마라.",
      "paragraphs": [
        "심야 골목의 젖은 돌길을 비추던 방범 영상에 정체불명의 개 두 마리가 잡혔다.",
        "귀가하는 보행자 뒤엔 흰 개가 바짝 붙어 걸었고, 맞은편 그늘 경계에는 녹슨 사슬을 감은 검은 개가 염소 발굽 같은 앞발로 바닥을 긁었다. 사슬 소리가 멀어지자 영상이 멈췄고, 이튿날 대문 앞엔 젖은 흰 털 몇 올과 갈라진 발굽 자국이 나란히 남았다."
      ]
    },
    "blue": {
      "image": null,
      "missingReason": "카데호는 중앙아메리카 구비 민담으로 전승된 야간 영견으로, 위키미디어 공용에 퍼블릭 도메인·CC로 검증된 고전 단독 삽화가 없어 도판을 비워 두었다.",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "카데호(El Cadejo)는 중앙아메리카 전역에서 밤늦게 홀로 걷는 나그네 뒤를 따라다니는 초자연적인 대형 개 형상의 정령이다.",
            "선한 흰 카데호와 사악한 검은 카데호 한 쌍으로 나뉘며, 붉게 충혈된 눈과 염소 발굽, 목에 감긴 쇠사슬 끌리는 소리를 동반해 각각 나그네를 지켜 주거나 영혼을 빼앗아 간다고 전해진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "스페인어 ‘카데호(cadejo, 엉킨 털뭉치·실타래)’에서 이름이 유래했다는 설이 있으며, 마야·나와 원주민의 동물 수호령(나우알) 신앙과 식민지 시대 스페인의 검은 개(블랙 독) 전설이 결합하면서 중앙아메리카 특유의 이원적 민속 존재로 정착했다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "흰 카데호는 밤늦게 귀가하는 취객이나 길을 잃은 나그네의 뒤를 묵묵히 따라가며 도적과 검은 카데호로부터 지켜 준다. 반면 검은 카데호는 술에 취해 방황하는 이에게 다가가 최면을 걸고 정신을 빼앗거나 영혼을 끌고 간다고 믿어졌다. 뒤를 따라오는 카데호에게 등을 돌리거나 말을 걸어서는 안 된다는 금기가 전한다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "과테말라의 노벨문학상 수상 작가 미겔 앙헬 아스투리아스의 《과테말라 전설집》(1930)에 수록되며 문학적 명성을 얻었고, 중남미 공포 영화와 애니메이션·게임에서 밤길의 기이한 추적자 모티프로 꾸준히 재해석된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Cadejo",
          "url": "https://en.wikipedia.org/wiki/Cadejo"
        },
        {
          "label": "Wikipedia (ES) — Cadejo",
          "url": "https://es.wikipedia.org/wiki/Cadejo"
        }
      ]
    },
    "hidden": true
  },
  {
    id: 'aswang',
    no: 212,
    nameKo: '아스왕',
    nameEn: 'ASWANG',
    nameOrig: 'Aswang',
    aliases: ['티크티크', '왁왁', 'Tiktik', 'Wakwak'],
    region: 'southeast-asia',
    regionLabel: 'PHILIPPINES',
    caseType: 'entity',
    tags: ['동남아', '악마', '변신', '괴담'],
    summary: '낮에는 평범한 이웃으로 지내다 밤이 되면 거대한 들개나 기형 야수로 변해 지붕 위로 올라가 임산부와 병자의 피·내장을 노린다는 필리핀의 변신 식인귀.',
    culture: ['필리핀 비사야·타갈로그 민속'],
    origin: {
      firstRecorded: '16세기 스페인 식민지 선교사 후안 데 플라센시아(Juan de Plasencia, 1589) 민족지 보고서',
      culture: '필리핀 군도 원주민 야행 변신 식인귀·주술 신앙',
      spread: '필리핀 전역(특히 파나이·네그로스·비콜·비사야 제도)',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/aswang.webp',
      epigraph: '지붕 위 날갯짓 소리가 멀어질수록 머리 위에 와 있다.',
      paragraphs: [
        '이튿날 아침부터 집주인이 모든 창가에 마늘과 가오리 꼬리 채찍을 걸어 둔 건, 임산부가 자는 방 위 양철 지붕을 비춘 스마트폰 화면 때문이었다.',
        '야자나무 그늘 아래 팔다리 관절이 들개처럼 뒤틀린 여인이 지붕 마루를 기며 실처럼 가느다란 검은 혀를 틈새로 밀어 넣고 있었다.'
      ]
    },
    blue: {
      image: null,
      missingReason: '아스왕은 16세기 스페인 선교사 보고서와 필리핀 구비 민속으로 전승된 존재이나, 위키미디어 공용에 현대 창작 스케치 외 검증된 고전 단독 삽화가 없어 도판을 비워 두었다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '아스왕(Aswang)은 필리핀 민속에서 가장 두려운 존재로 꼽히는 야행성 변신 식인귀이자 흡혈 괴이다.',
            '낮에는 평범한 이웃으로 지내다 밤이 되면 거대한 검은 개·멧돼지·박쥐·기형 야수로 변해 지붕 위로 올라가, 실처럼 길고 가는 혀를 틈새로 내려 임산부와 병자의 피·내장을 노린다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '1589년 스페인 프란치스코회 선교사 후안 데 플라센시아가 필리핀 원주민의 신앙을 기록한 보고서에 ‘오수앙(Osuang)’이라는 이름으로 처음 문헌화됐으며, 비사야 지역에서 특히 공포의 대상이었다고 전해진다. 필리핀 민속학에서는 흡혈귀(틱틱)·변신수·구울·마녀 등 여러 야행 괴이를 아우르는 포괄 명칭으로도 쓰인다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '전승에 따르면 아스왕이 접근할 때 나는 ‘틱틱’ 소리는 멀리서 들릴수록 오히려 바로 가까이 와 있다는 뜻이다. 지붕에 올라가 실처럼 가늘고 긴 혀를 천장 틈으로 내려 잠든 임산부의 피를 빨아들이며, 이를 막기 위해 필리핀 농촌에서는 창가에 마늘·소금·가오리 꼬리 채찍(분톳 파기)을 걸어 두는 풍습이 이어져 왔다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '필리핀 공포 영화와 TV 드라마의 핵심 소재이며, 미국 드라마 《그림(Grimm)》·넷플릭스 애니메이션 《트레세(Trese)》·《던전 앤 드래곤》 등을 통해 동남아 대표 민속 호러 괴수로 세계에 알려졌다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikipedia — Aswang',
          url: 'https://en.wikipedia.org/wiki/Aswang'
        },
        {
          label: 'Encyclopaedia Britannica — Philippine folklore',
          url: 'https://www.britannica.com/place/Philippines'
        }
      ]
    }
  },
  {
    id: 'pontianak',
    no: 213,
    nameKo: '폰티아낙',
    nameEn: 'PONTIANAK',
    nameOrig: 'Pontianak / Kuntilanak',
    aliases: ['쿤틸라낙', '마티아낙', 'Kuntilanak', 'Matianak'],
    region: 'southeast-asia',
    regionLabel: 'SOUTHEAST ASIA',
    caseType: 'entity',
    tags: ['동남아', '유령', '언데드', '괴담'],
    summary: '출산 중 숨진 여인의 원혼으로, 보름달 아래 바나나나무 숲에서 달콤한 꽃향기 뒤에 썩은 악취를 풍기며 긴 손톱으로 남성을 습격한다는 말레이·인도네시아의 원령.',
    culture: ['말레이시아·인도네시아·싱가포르 말레이 민속'],
    origin: {
      firstRecorded: '말레이·자바 구비 민속 및 19세기 영국·네덜란드 식민지 민족지 기록(월터 윌리엄 스키트 《말레이 주술》 1900)',
      culture: '동남아시아 도서부(말레이 반도·보르네오·자바) 출산 원귀 민속',
      spread: '말레이시아·인도네시아·싱가포르·브루나이 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/pontianak.webp',
      epigraph: '밤길에 짙은 꽃향기가 밀려들면 숨부터 죽여라.',
      paragraphs: [
        '국도변 바나나나무 숲을 지나던 야간 택시 블랙박스에 피 얼룩이 밴 흰 천을 걸친 긴 흑발의 여인이 잡혔다.',
        '운전사는 “차 안에 갑자기 달콤한 꽃냄새가 가득 차더니 순식간에 시체 썩는 악취로 바뀌었고, 고개를 뒤로 꺾은 여인이 차창을 향해 튀어 올랐다”고 진술했다. 유리창 바깥에는 긴 손톱이 긁고 지나간 다섯 줄 흠집만 남았다.'
      ]
    },
    blue: {
      image: null,
      missingReason: '폰티아낙(쿤틸라낙)은 말레이·인도네시아 구비 민담으로 전승된 원령으로, 위키미디어 공용에 검증된 고전 단독 삽화가 존재하지 않아 도판을 비워 두었다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '폰티아낙(말레이시아어 Pontianak) 또는 쿤틸라낙(인도네시아어 Kuntilanak)은 동남아시아 말레이 문화권에서 출산 중 숨진 여인의 원혼으로 전해지는 여성 원령이다.',
            '창백한 얼굴에 긴 검은 머리카락, 피 묻은 흰 옷 차림으로 보름달 아래 바나나나무 숲에 나타나며, 달콤한 프랑지파니 꽃향기 뒤에 시체 악취를 풍기며 긴 손톱으로 남성을 습격한다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '말레이어 ‘페렘푸안 마티 베라낙(perempuan mati beranak, 출산 중 죽은 여자)’이 줄어든 말로 해석된다. 1900년 월터 윌리엄 스키트의 《말레이 주술(Malay Magic)》에 상세히 채록됐으며, 인도네시아 서칼리만탄의 주도 ‘폰티아낙(Pontianak)’ 시의 지명 전설과도 깊이 얽혀 있다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '전승에 따르면 폰티아낙이 나타날 때는 먼저 진한 프랑지파니(플루메리아) 꽃향기가 퍼졌다가 곧바로 시체 썩는 악취로 바뀐다. 아기 울음소리나 날카로운 웃음소리로 사람을 유인해 긴 손톱으로 배를 갈라 내장을 꺼내 먹으며, 뒷목의 구멍에 쇠못을 박으면 평범한 여인으로 묶어 둘 수 있다는 기이한 퇴치법이 전한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '1950년대 싱가포르·말레이시아의 고전 《폰티아낙》 영화 시리즈를 시작으로 인도네시아 《쿤틸라낙》 공포 영화, 게임 《드레드아웃》 등 동남아 호러 대중문화의 간판 아이콘으로 자리 잡았다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikipedia — Pontianak (folklore)',
          url: 'https://en.wikipedia.org/wiki/Pontianak_(folklore)'
        },
        {
          label: 'Archive.org — W. W. Skeat, Malay Magic (1900)',
          url: 'https://archive.org/details/malaymagicbeingi00skea'
        }
      ]
    }
  },
  {
    id: 'al',
    no: 214,
    nameKo: '알',
    nameEn: 'AL',
    nameOrig: 'Al / آل',
    aliases: ['알바스티', '알크', 'Albasty', 'Alk'],
    region: 'middle-east',
    regionLabel: 'PERSIA · CENTRAL ASIA',
    caseType: 'entity',
    tags: ['중동', '악마', '괴담'],
    summary: '헝클어진 붉은 머리와 놋쇠 이빨, 흙투성이 손톱을 지닌 채 산모의 방에 숨어들어 간과 폐를 빼내 강물에 씻어 먹으려 한다는 페르시아·중앙아시아의 고대 악령.',
    culture: ['페르시아·아르메니아·중앙아시아 민속'],
    origin: {
      firstRecorded: '페르시아·아르메니아·튀르크 구비 민속 및 19세기 이란·코카서스 민족지 채록',
      culture: '서아시아·페르시아·중앙아시아 산후열·출산 금기 악령 신앙',
      spread: '이란·아르메니아·아프가니스탄·중앙아시아(알바스티) 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/al.webp',
      epigraph: '출산 뒤 마흔 날은 산모 머리맡의 쇠붙이를 치우지 마라.',
      paragraphs: [
        '흙벽돌 민가 산실 감시 카메라에 창틀 너머로 흙먼지 엉긴 붉은 머리의 마른 노파가 놋쇠빛 송곳니를 드러낸 채 침대 곁으로 몸을 숙이는 장면이 찍혔다.',
        '총소리에 놀란 노파가 냇가 쪽으로 달아나며 떨어뜨린 천 보따리는 물에 닿기 직전 가족이 되찾았고, 그제야 의식을 잃었던 산모의 호흡이 돌아왔다.'
      ]
    },
    blue: {
      image: null,
      missingReason: '알(알바스티·알크)은 페르시아·아르메니아·중앙아시아 구비 민속과 출산 금기 주술로 전승된 존재로, 위키미디어 공용에 검증된 고전 단독 삽화가 없어 도판을 비워 두었다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '알(페르시아어 Āl, 아르메니아어 Alk, 튀르크어 Albasty)은 이란·코카서스·중앙아시아 전역에 널리 퍼져 출산 직후의 산모와 신생아를 노리는 고대 악령이다.',
            '흙과 진흙에 뒤덮인 야윈 노파나 헝클어진 붉은 머리의 기괴한 여성 모습에 놋쇠 이빨과 쇠 손톱을 지녔으며, 산모가 잠든 사이 몰래 간과 폐를 빼내 강물에 씻어 먹으려 한다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '명칭 ‘알(Āl)’은 페르시아어·튀르크어에서 ‘진홍색·붉은빛’을 뜻하며, 산후 출혈과 산욕열에 대한 고대의 공포가 인격화된 존재로 분석된다. 고대 메소포타미아의 라마슈투(Lamashtu)와 유대 민속의 릴리트(Lilith)와 유사한 출산 악령 계보를 공유하면서도 페르시아·중앙아시아 독자의 민속으로 분화했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '전승에 따르면 알은 산모가 잠든 틈을 타 몰래 들어가 간(또는 폐)을 꺼내 바구니에 담은 뒤 강물에 씻으러 달려간다. 만약 물에 닿기 전에 가족이 뒤쫓아가 되찾으면 산모가 살아나지만, 물에 닿는 순간 산모는 숨을 거둔다. 이를 막기 위해 출산 후 40일 동안 산모 머리맡에 쇠칼·총·양파·검은 밧줄을 두는 풍습이 이어졌다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: ['이란·중앙아시아 민속학 연구서와 공포 소설, 지역 민담 기반 독립 영화에서 산후 금기와 악몽을 상징하는 토착 악령으로 다뤄진다.']
        }
      ],
      refs: [
        {
          label: 'Encyclopaedia Iranica — Āl (Folkloric Being)',
          url: 'https://www.iranicaonline.org/articles/al-folkloric-being-that-personifies-puerperal-fever'
        },
        {
          label: 'Wikipedia — Al (folklore)',
          url: 'https://en.wikipedia.org/wiki/Al_(folklore)'
        }
      ]
    }
  },
  {
    "id": "karkadann",
    "no": 215,
    "nameKo": "카르카단",
    "nameEn": "KARKADANN",
    "nameOrig": "Karkadann / کرگدن",
    "aliases": [
      "카르카잔",
      "페르시아 외뿔수",
      "Karkadan",
      "Kargadan"
    ],
    "region": "middle-east",
    "regionLabel": "PERSIA · ARABIA",
    "caseType": "entity",
    "tags": [
      "중동",
      "괴수",
      "키메라"
    ],
    "summary": "이마에 솟은 거대한 검은 외뿔 하나로 코끼리를 들이받아 꿰고 다니다가 기름이 눈에 흘러내려야 비로소 멈춘다는 페르시아·아라비아의 흉포한 거수.",
    "culture": [
      "페르시아·아라비아·인도 이슬람 중세 박물지 전승"
    ],
    "origin": {
      "firstRecorded": "10세기 이븐 파들란 여행기 · 11세기 알비루니 《인도지》 및 13세기 알카즈위니 《피조물의 경이》",
      "culture": "중세 페르시아·아라비아 박물지 및 《천일야화》 외뿔 거수 전승",
      "spread": "페르시아·아라비아·무굴 인도 및 유럽 유니콘 전설 형성에 영향",
      "certainty": "confirmed"
    },
    "relations": [],
    "relatedIds": [],
    "ready": true,
    "red": {
      "image": "media/red/karkadann.webp",
      "epigraph": "검은 외뿔 앞에선 들소 떼조차 먼저 길을 비킨다.",
      "paragraphs": [
        "건조 지대 외곽 순찰 차량 카메라가 덤불 앞을 가로막은 짐승을 잡았다. 영양 체형에 사자 어깨와 검은 외뿔을 지닌 거수가 범퍼를 향해 고개를 숙인 찰나, 가지 위에서 산비둘기 몇 마리가 울며 날아올랐다.",
        "그러자 짐승은 돌연 뒷걸음질 쳐 눈을 감고 엎드렸고, 새들이 흩어진 뒤에야 먼지를 남기고 사라졌다."
      ]
    },
    "blue": {
      "image": "media/blue/karkadann.webp",
      "caption": "알카즈위니 《피조물의 경이》(1717년 필사본, 월터스 미술관 W.659) — 이마에 긴 외뿔을 지닌 카르카단 세밀화 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "카르카단(Karkadann, کرگدن)은 중세 페르시아·아라비아와 인도 문헌에 등장하는 흉포한 외뿔 괴수다.",
            "서유럽의 온순한 백마형 유니콘과 달리 코뿔소·물소·사자·영양의 특징이 섞인 난폭한 거수로 묘사되며, 이마의 거대한 검은 외뿔로 코끼리까지 들이받아 꿰고 다니다가 비둘기 소리에만 진정된다고 전해진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "명칭은 산스크리트어 ‘카르가(khaḍga, 코뿔소·검)’와 페르시아어 ‘카르그(karg)’에서 유래했으며, 현대 페르시아어에서도 코뿔소를 뜻한다. 실제 인도코뿔소(Rhinoceros unicornis)에 대한 목격담이 이븐 파들란, 알비루니, 알카즈위니의 박물지와 《천일야화》 〈신드바드의 두 번째 항해〉를 거치며 신화적 괴수로 증폭됐다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "《천일야화》에서는 카르카단이 거대한 코끼리를 뿔에 꿰어 머리에 이고 다니다가, 뜨거운 햇볕에 코끼리의 기름이 녹아 눈을 덮어 앞이 보이지 않게 되면 하늘에서 내려온 거대 괴조 로크(Roc)에게 둘째 채로 낚아채여 둥지로 끌려간다는 장대한 생태 사슬이 묘사된다. 반면 비둘기의 울음소리를 들으면 흉포함이 가라앉는다는 기이한 약점도 전해진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "중세 이슬람 세밀화의 대표적 신화수로 미술사 연구에 자주 인용되며, 《던전 앤 드래곤》·《매직 더 개더링》·《파이널 판타지》 등 게임에서 페르시아계 외뿔 거수로 등장한다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikimedia Commons — Walters W.659, Qazwini Manuscript (Karkadann)",
          "url": "https://commons.wikimedia.org/wiki/File:Zakariya_ibn_Muhammad_Qazwini_-_A_Rhinoceros_-_Walters_W659112A_-_Full_Page.jpg"
        },
        {
          "label": "Wikipedia — Karkadann",
          "url": "https://en.wikipedia.org/wiki/Karkadann"
        }
      ]
    },
    "hidden": false
  },
  {
    id: 'empusa',
    no: 216,
    nameKo: '엠푸사',
    nameEn: 'EMPUSA',
    nameOrig: 'Empusa / Ἔμπουσα',
    aliases: ['엠푸사', '엠포우사', 'Empousa'],
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '악마', '변신', '괴담'],
    summary: '한쪽 다리는 차가운 청동, 다른 쪽 다리는 당나귀의 발굽을 지닌 채 불꽃 머리칼을 흩날리며 밤길 여행자를 유혹해 피와 살을 빨아먹는다는 그리스의 변신 요괴.',
    culture: ['고대 그리스 신화·민속'],
    origin: {
      firstRecorded: '아리스토파네스 희극 《개구리》(기원전 405년) 및 필로스트라토스 《티아나의 아폴로니오스전》(3세기)',
      culture: '고대 그리스 헤카테(Hecate) 수하 야행 악령 신앙',
      spread: '그리스·로마 고전 문학 및 현대 판타지·호러',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/empusa.webp',
      epigraph: '어두운 길에서 말을 걸어온 여인의 발끝부터 먼저 확인하라.',
      paragraphs: [
        '해안 국도변 쉼터에서 실종된 여행객의 배낭 속 디지털카메라에 마지막 사진 한 장이 남아 있었다.',
        '가로등 아래 선 여인의 치마 밑으로 왼쪽 발은 털 덮인 당나귀 발굽이었고, 오른쪽 다리는 산화된 청동 금속처럼 검푸르게 굳어 있었다. 쉼터 관리인은 “큰 소리로 욕을 퍼부었더니 비명을 지르며 도망친 걸 예전에 본 적 있다”고 말했다.'
      ]
    },
    blue: {
      image: null,
      missingReason: '엠푸사는 아리스토파네스의 《개구리》와 필로스트라토스의 문헌으로 전해진 그리스 야행 악령이나, 위키미디어 공용에 당사자를 묘사한 검증된 고대 유물·고전 단독 삽화가 없어 도판을 비워 두었다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '엠푸사(Ἔμπουσα, 복수형 엠푸사이)는 고대 그리스 신화에서 어둠과 주술의 여신 헤카테를 수행하는 야행성 변신 악령이다.',
            '아름다운 여인이나 짐승으로 변신해 젊은 남성의 피와 살을 탐하지만, 본래 모습은 한쪽 다리가 차가운 청동이고 다른 쪽 다리가 당나귀 발굽이며 불타는 듯한 붉은 머리칼을 지녔다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '기원전 405년 아리스토파네스의 희극 《개구리》에서 저승으로 내려가는 디오니소스를 겁주는 변신 괴물로 처음 뚜렷이 등장하며, 고대 그리스어로 ‘외다리’를 뜻하는 ‘오노스켈리스(당나귀 다리)’ 전승과 밀접하게 연결된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '3세기 필로스트라토스의 《티아나의 아폴로니오스전》에 따르면, 엠푸사는 코린토스의 젊은 철학자 메니포스를 부유한 여인으로 속여 결혼하려다 현자 아폴로니오스에게 정체가 탄로 나고 만다. 엠푸사는 주로 젊고 건강한 남성의 피와 살을 탐식하지만, 호되게 욕설을 퍼붓고 꾸짖으면 비명을 지르며 도망친다는 독특한 약점이 기록되어 있다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '릭 라이어던의 소설 《퍼시 잭슨과 올림포스의 신들》, 닐 게이먼의 《스타더스트》, 게임 《페르소나》·《어쌔신 크리드 오디세이》 등에서 그리스 신화 고유의 흡혈·변신 마녀로 자주 재해석된다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikisource — Aristophanes, The Frogs',
          url: 'https://en.wikisource.org/wiki/The_Frogs'
        },
        {
          label: 'Wikipedia — Empusa',
          url: 'https://en.wikipedia.org/wiki/Empusa'
        }
      ]
    }
  },
  {
    id: 'talos',
    no: 217,
    nameKo: '탈로스',
    nameEn: 'TALOS',
    nameOrig: 'Talos / Τάλως',
    aliases: ['청동 거인', '크레타의 거인', 'Talon'],
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '거인', '괴수'],
    summary: '하루 세 번 크레타 해안을 순찰하며 침입하는 배에 거대한 바위를 던지거나 몸을 달궈 껴안아 태워 죽였다는 고대 그리스 신화의 거대 청동 자동인형.',
    culture: ['고대 그리스·크레타 신화'],
    origin: {
      firstRecorded: '기원전 5세기 말 루보 디 풀리아 ‘탈로스 크라테르’ 도기화 및 아폴로니오스 《아르고나우티카》(기원전 3세기)',
      culture: '고대 크레타(미노스)·그리스 청동 자동인형(오토마타) 신화',
      spread: '그리스·로마 고전 문학 및 현대 로봇공학·SF 원형',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/talos.webp',
      epigraph: '청동 발목의 못이 뽑히자 검은 액체가 쏟아졌다.',
      paragraphs: [
        "해무 너머 절벽 위에 등대 높이의 산화 금속 거구가 서 있었다. 삐걱거리는 관절로 큰 바위를 들었고, 발목 뒤엔 검붉게 굳은 얼룩 위로 굵은 청동 마개가 박혀 있었다.",
        "거구가 바위를 수면으로 던지자 파도가 치솟으며 화면이 끊겼다."
      ]
    },
    blue: {
      image: 'media/blue/talos.webp',
      caption: '기원전 400년경 ‘탈로스 화가’의 아티카 적회식 크라테르(루보 디 풀리아 야타 국립고고학박물관) — 쓰러지는 청동 거인 탈로스 도상 (CC BY-SA 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '탈로스(Τάλως)는 대장장이 신 헤파이스토스가 청동으로 벼려 내어 크레타 섬을 순찰하던 고대 그리스 신화의 거대한 인공 거인(오토마타)이다.',
            '몸속에 목부터 발목까지 이어진 단 하나의 혈관과 신들의 피 ‘이코르’가 흐르며 발목 끝이 청동 못 하나로 막혀 있고, 침입하는 배에 바위를 던지거나 몸을 불에 달궈 상대를 껴안아 태워 죽였다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '기원전 400년경 아티카 도기 ‘탈로스 크라테르’와 기원전 4세기 파이스토스 은화에 날개 달린 청동 거인으로 새겨졌으며, 기원전 3세기 로도스의 아폴로니오스가 쓴 서사시 《아르고나우티카》 제4권에서 서사가 완성됐다. 인류 문학사에서 ‘인공지능·로봇’ 개념의 가장 오래된 신화적 원형 중 하나로 평가받는다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '탈로스의 몸속에는 목에서 발목까지 이어지는 단 하나의 혈관이 있었고, 그 안에는 신들의 피인 ‘이코르(ichor)’가 흐르며 발목 끝이 단 하나의 청동 못으로 막혀 있었다. 아르고 호 원정대가 크레타에 접근했을 때, 마녀 메데이아가 환각과 주술로 탈로스를 미혹해 발목의 못이 바위에 부딪혀 빠지게 만들자 이코르가 모두 쏟아져 나와 거대한 청동 몸체가 무너져 내렸다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '레이 해리하우젠의 고전 영화 《아르고 황금 대탐험》(1963)의 명장면으로 불멸의 인상을 남겼으며, 게임 《탈로스 법칙(The Talos Principle)》·《엘더 스크롤》·《갓 오브 워》 등 현대 SF와 판타지에서 거대 청동 자동인형의 대명사가 되었다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Talos Krater, Ruvo di Puglia',
          url: 'https://commons.wikimedia.org/wiki/File:Vase_de_Talos_%C3%A0_Ruvo_di_Puglia.jpg'
        },
        {
          label: 'Encyclopaedia Britannica — Talos',
          url: 'https://www.britannica.com/topic/Talos'
        },
        {
          label: 'Wikipedia — Talos',
          url: 'https://en.wikipedia.org/wiki/Talos'
        }
      ]
    }
  },
  {
    id: 'ratatoskr',
    no: 218,
    nameKo: '라타토스크',
    nameEn: 'RATATOSKR',
    nameOrig: 'Ratatoskr',
    aliases: ['라타토스크르', '세계수 다람쥐'],
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '괴수', '정령'],
    summary: '세계수 이그드라실의 줄기를 쉴 새 없이 오르내리며 꼭대기의 독수리와 뿌리 아래 용 니드호그 사이에 험담과 저주를 옮긴다는 북유럽 신화의 기형 다람쥐.',
    culture: ['북유럽·노르드 에다(Edda) 신화'],
    origin: {
      firstRecorded: '《고 에다》 〈그림니르가 말하기를〉(32연) 및 스노리 스투를루손 《산문 에다》(약 1220년) · 17세기 아이슬란드 사본 AM 738 4to',
      culture: '중세 아이슬란드·스칸디나비아 노르드 우주수 신화',
      spread: '북유럽 전역 및 현대 신화·게임 문화',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/ratatoskr.webp',
      epigraph: '나무를 오르내리며 속삭이는 소리가 시작되자, 숲의 모든 짐승이 서로를 물어뜯었다.',
      paragraphs: [
        '원시림 관측 구역 내 까마귀와 여우들이 이유 없이 서로를 공격해 폐사하는 현상이 일주일째 이어졌다.',
        '고목 줄기에서 회수한 필름 사진에는 이마에 송곳 같은 작은 뿔이 돋은 잿빛 다람쥐가 수피를 거꾸로 타고 내려오는 모습이 잡혔다. 인화물을 보던 연구원 두 명도 그날 저녁 사소한 말다툼 끝에 서로에게 칼을 휘둘렀다.'
      ]
    },
    blue: {
      image: 'media/blue/ratatoskr.webp',
      caption: '17세기 아이슬란드 필사본 AM 738 4to에 그려진 라타토스크 — 이마에 작은 뿔을 지닌 채 묘사된 세계수의 다람쥐 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '라타토스크(Ratatoskr)는 북유럽 신화에서 세계수 이그드라실의 줄기를 위아래로 오르내리는 불화의 메신저 다람쥐다.',
            '고대 사본에는 이마에 작은 뿔이 달린 기형 다람쥐로 그려지기도 하며, 꼭대기의 독수리와 뿌리 아래 독룡 니드호그 사이를 오가며 끊임없이 모욕과 악의적인 험담을 옮긴다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 노르드어 ‘라타토스크르(Ratatoskr)’는 ‘송곳 이빨(drill-tooth)’ 또는 ‘구멍을 뚫는 어금니’라는 뜻으로 해석된다. 《고 에다》 〈그림니르가 말하기를〉 제32연과 스노리 스투를루손의 《산문 에다》에 짧지만 강렬한 존재로 기록됐으며, 17세기 아이슬란드 필사본 AM 738 4to에는 이마에 작은 뿔이 달린 기이한 다람쥐로 그려져 있다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '라타토스크는 단순히 소식을 전달하는 데 그치지 않고 일부러 독수리와 니드호그 사이의 증오를 부추겨, 세계수의 최상단(천상)과 최하단(지하)이 영원한 긴장과 갈등 속에 놓이게 만든다. 신화학에서는 소문과 이간질의 파괴적 힘을 작은 동물에 투영한 상징적 존재로 해석한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: ['《갓 오브 워 라그나로크》, 《어쌔신 크리드 발할라》, 《스마이트》, 마블 코믹스 등에서 세계수의 안내자이자 독설가 다람쥐로 친숙하게 재해석된다.']
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Icelandic Manuscript AM 738 4to, Ratatoskr',
          url: 'https://commons.wikimedia.org/wiki/File:AM_738_4to_Ratatoskr.png'
        },
        {
          label: 'Wikisource — Poetic Edda, Grímnismál',
          url: 'https://en.wikisource.org/wiki/The_Poetic_Edda_(Bellows)/Grimnismol'
        },
        {
          label: 'Wikipedia — Ratatoskr',
          url: 'https://en.wikipedia.org/wiki/Ratatoskr'
        }
      ]
    }
  },
  {
    id: 'stallo',
    no: 219,
    nameKo: '스탈로',
    nameEn: 'STALLO',
    nameOrig: 'Stallo / Stállu',
    aliases: ['스탈루', '스탈로', 'Stállu', 'Stalo'],
    region: 'nordic',
    regionLabel: 'NORDIC · SÁPMI',
    caseType: 'entity',
    tags: ['북유럽', '거인', '괴수', '괴담'],
    summary: '북극권 설원과 자작나무 숲을 검은 개를 데리고 배회하며, 마주친 나그네에게 목숨을 건 씨름을 걸어 패배한 자를 산 채로 잡아먹는다는 사미족 전승의 식인 거인.',
    culture: ['북유럽 사미(Sámi) 원주민 민속'],
    origin: {
      firstRecorded: '사미 구비 민담 및 18~19세기 스칸디나비아·라플란드 민족지 채록 · 욘 바우에르 삽화(1908)',
      culture: '북극권 사미(Sápmi) 설원 식인 거인·겨울 금기 전승',
      spread: '노르웨이·스웨덴·핀란드 북부 및 콜라 반도 사미 문화권',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/stallo.webp',
      epigraph: '설원의 거인을 쓰러뜨려도 옆의 검은 개가 남았다.',
      paragraphs: [
        '극야 기간 순록 방목지에서 회수된 목동의 헬멧 영상 속에서, 낡은 짐승 가죽을 두른 전봇대 절반 높이의 노인은 달려드는 대신 눈 위에 둥근 원을 그으며 씨름을 청했다.',
        '곁에 선 앙상한 검은 개 한 마리가 목동의 퇴로를 막아선 채 조용히 숨을 내쉬고 있었다.'
      ]
    },
    blue: {
      image: 'media/blue/stallo.webp',
      caption: '욘 바우에르 〈스탈로〉(1908) — 북극 설원의 기괴한 거인 스탈로를 묘사한 스웨덴 고전 삽화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '스탈로(Stállu, 스웨덴어 Stalo)는 북유럽 북부 원주민 사미(Sámi)족 민속에서 검은 개를 데리고 설원을 배회하는 가장 악명 높은 인간형 식인 거인이다.',
            '검은 털옷과 흉측한 외모, 막강한 완력을 지녔으나 어리석고 자존심이 강해 마주친 나그네에게 목숨을 건 씨름 대결을 걸어오며, 개가 주인의 피를 핥으면 되살아난다는 특징을 지닌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '어원은 고대 노르드어 ‘스탈(stál, 강철)’에서 왔다는 설이 유력하며, 역사적으로는 중세에 사미족 지역을 약탈하거나 세금을 징수하던 무장한 노르드 바이킹 침입자들의 공포가 식인 거인 전승으로 응축됐다는 해석도 널리 받아들여진다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '스탈로는 힘은 막강하지만 매우 어리석고 자존심이 강해, 마주친 사람에게 공정한 씨름 대결을 신청하는 습성이 있다. 민담에서는 영리한 사미족 주인공이 얼음 구멍이나 끓는 솥, 거짓말로 스탈로를 속여 물리치며, 쓰러뜨린 뒤에도 스탈로의 개가 주인의 피를 핥으면 되살아나기 때문에 반드시 개까지 함께 처리해야 한다는 금기가 뒤따른다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '스웨덴 화가 욘 바우에르(John Bauer)의 동화 삽화로 북유럽 전역에 널리 알려졌으며, 현대 스칸디나비아 판타지 소설과 북유럽 민속 호러 게임에서 극지 설원의 공포 존재로 다뤄진다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — John Bauer, Stalo (1908)',
          url: 'https://commons.wikimedia.org/wiki/File:Bauer-Stalo.png'
        },
        {
          label: 'Wikipedia — Stallo',
          url: 'https://en.wikipedia.org/wiki/Stallo'
        }
      ]
    }
  },
  {
    id: 'selkie',
    no: 220,
    nameKo: '셀키',
    nameEn: 'SELKIE',
    nameOrig: 'Selkie / Kópakonan',
    aliases: ['실키', '로안', '코파코난', 'Silkie', 'Roane', 'Kópakonan'],
    region: 'europe',
    regionLabel: 'SCOTLAND · FAROE',
    caseType: 'entity',
    tags: ['유럽', '북유럽', '수생', '변신'],
    summary: '바다에서는 물개로 헤엄치다 달밤 해안 바위에 올라 가죽을 벗으면 인간의 모습을 드러내며, 가죽을 빼앗기면 육지에 묶여 살다 되찾는 날 바다로 돌아간다는 북대서양의 해양 변신 존재.',
    culture: ['스코틀랜드(오크니·셰틀랜드)·아일랜드·페로 제도 민속'],
    origin: {
      firstRecorded: '스코틀랜드 오크니·셰틀랜드 제도 및 페로 제도 구비 민담(19세기 발라드 〈더 그레이트 실키 오브 술 스케리〉 채록)',
      culture: '북대서양 켈트·노르드 해안 물개 변신 민속',
      spread: '스코틀랜드·아일랜드·페로 제도·아이슬란드 해안 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/selkie.webp',
      epigraph: '바위 위에 벗어 둔 물개 가죽은 절대 숨기지 마라.',
      paragraphs: [
        '해양 생물학자가 외딴 현무암 갯바위에서 찍은 야간 필름 사진이다. 안개 낀 바위 위에 벗겨진 젖은 회색 물개 가죽이 축 늘어져 있고, 바로 옆에서 바닷물이 뚝뚝 떨어지는 나체의 여인이 짙은 파도 쪽으로 등을 돌리고 서 있다.',
        '학자는 가죽을 건드리지 않고 철수했고, 이튿날 아침 바위 위에는 젖은 모래 자국 외에 아무것도 남아 있지 않았다.'
      ]
    },
    blue: {
      image: null,
      missingReason: '스코틀랜드 오크니·셰틀랜드 및 페로 제도의 구비 민담으로 전승된 존재로, 위키미디어 공용에 2007년 현대 우표 외 검증된 퍼블릭 도메인 고전 단독 삽화가 없어 도판을 비워 두었습니다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '셀키(Selkie, 스코틀랜드어 Selch, 페로어 Kópakonan)는 스코틀랜드 북부와 아일랜드, 페로 제도, 아이슬란드 해안에 전해지는 물개 변신 존재다.',
            '바다에서는 매끈한 물개의 모습으로 헤엄치다 달밤 해안 바위에 올라 물개 가죽을 벗어 놓으면 아름다운 인간 남녀로 변하며, 숨겨진 가죽을 되찾는 즉시 미련 없이 바다로 돌아간다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '스코틀랜드어에서 물개를 뜻하는 ‘셀크(selch)’에서 유래했다. 19세기 오크니 제도에서 채록된 전통 발라드 〈술 스케리의 위대한 실키(The Great Silkie of Sule Skerry)〉와 페로 제도 칼소이 섬의 〈물개 여인(Kópakonan)〉 전설이 가장 대표적이다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '가장 흔한 서사에서는 어부가 바위 위에 벗어 둔 셀키의 물개 가죽을 몰래 숨겨 그녀를 아내로 삼는다. 셀키는 육지에서 아이를 낳고 살면서도 늘 바다를 그리워하다가, 수년 뒤 숨겨 둔 가죽을 찾아내는 즉시 가죽을 뒤집어쓰고 미련 없이 바다로 돌아간다. 페로 제도 판본에서는 어부들이 그녀의 물개 남편과 새끼들을 죽이자 칼소이 섬에 저주를 내리는 비극적 복수담으로 이어진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '톰 무어 감독의 애니메이션 《바다의 노래: 벤과 셀키요정의 비밀》(2014)과 영화 《온딘》(2009), 소설·게임 전반에서 바다에 대한 그리움과 상실을 상징하는 서정적이면서도 서늘한 해양 요정으로 재해석된다.'
          ]
        }
      ],
      refs: [
        {
          label: 'Wikimedia Commons — Faroese Stamp 585, The Seal Woman (Kópakonan)',
          url: 'https://commons.wikimedia.org/wiki/File:Faroese_stamp_585_the_seal_woman.jpg'
        },
        {
          label: 'Wikipedia — Selkie',
          url: 'https://en.wikipedia.org/wiki/Selkie'
        }
      ]
    }
  },
  {
    id: 'skinwalker',
    no: 221,
    nameKo: '스킨워커',
    nameEn: 'SKINWALKER',
    nameOrig: 'Skinwalker / Yee Naaldlooshii',
    aliases: ['예 날들로시', '가죽을 걷는 자', 'Yee Naaldlooshii'],
    region: 'americas',
    regionLabel: 'NORTH AMERICA',
    caseType: 'entity',
    tags: ['아메리카', '악마', '변신', '괴담'],
    summary: '금기된 주술로 짐승의 가죽을 뒤집어쓰고 코요테나 늑대, 뒤틀린 사족 인체로 변신해 한밤중 사막 도로의 차량을 따라잡는다는 나바호 전승의 주술 괴이.',
    culture: ['북미 나바호(Navajo) 원주민 민속'],
    origin: {
      firstRecorded: '나바호 구비 금기 전승(클라이드 클럭혼 《나바호 마술》 1944 민족지 연구)',
      culture: '미국 남서부 나바호(Diné) 전통 주술·변신 금기 문화',
      spread: '미국 남서부(애리조나·뉴멕시코·유타) 및 현대 북미 호러 괴담',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/skinwalker.webp',
      epigraph: '그 이름을 입에 올리는 순간 길가에 서 있을 것이다.',
      paragraphs: [
        '황무지 야간 국도를 시속 90킬로미터로 달리던 순찰차 측면 블랙박스에 갓길 먼지를 가르며 나란히 따라붙는 형체가 찍혔다.',
        '코요테 가죽을 등에 두른 야윈 사내가 반대로 꺾인 팔다리로 네 발을 짚고 달리며 창문 높이에 맞춰 차를 쫓아오다, 순찰차가 급제동하자 어두운 협곡 아래로 튕겨 나갔다.'
      ]
    },
    blue: {
      image: null,
      missingReason: '스킨워커(예 날들로시)는 나바호 문화권에서 이름을 입에 올리는 것조차 금기시되는 구비 전승으로, 검증된 고전 단독 삽화가 존재하지 않아 도판을 비워 두었다.',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '스킨워커(Skin-walker, 나바호어 Yee Naaldlooshii)는 북미 원주민 나바호(Diné) 문화권에서 가장 두려운 금기의 대상인 변신 주술사(마녀)다.',
            '금기된 주술로 짐승 가죽을 뒤집어쓰고 코요테·늑대·곰·까마귀나 뒤틀린 사족 인체로 변신해 밤중에 출몰하며, 사람 목소리를 흉내 내거나 사막 도로를 달리는 차량 옆을 따라잡아 병과 저주를 내린다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '나바호어 ‘예 날들로시(Yee Naaldlooshii)’는 직역하면 ‘그것과 함께 네 발로 걸어 다니는 자’라는 뜻이다. 인류학자 클라이드 클럭혼의 1944년 저서 《나바호 마술(Navajo Witchcraft)》 등을 통해 외부 학계에 체계적으로 소개됐으며, 나바호 공동체 내부에서는 그 이름을 말하거나 외부인에게 이야기하는 것 자체가 불행을 부르는 엄격한 금기로 여겨진다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '전승에 따르면 스킨워커가 되려면 가까운 혈육을 살해하는 등 극단적인 금기를 깨뜨려야 한다. 밤중에 지붕 위를 두드리거나 사람의 목소리를 흉내 내어 집 밖으로 유인하고, 사막 도로를 달리는 자동차와 같은 속도로 옆을 따라 달린다는 현대적 목격담도 널리 회자된다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: ['북미 인터넷 괴담과 팟캐스트, 영화, 《폴아웃》·《드레스덴 파일》 등 현대 오컬트·호러 작품에서 사막과 야간 도로의 공포를 상징하는 변신 괴이로 자주 차용된다.']
        }
      ],
      refs: [
        {
          label: 'Wikipedia — Skin-walker',
          url: 'https://en.wikipedia.org/wiki/Skin-walker'
        },
        {
          label: 'Encyclopaedia Britannica — Navajo',
          url: 'https://www.britannica.com/topic/Navajo-people'
        }
      ]
    }
  },
  {
    id: 'taowu',
    no: 222,
    nameKo: '도올',
    nameEn: 'TAOWU',
    nameOrig: 'Taowu / 檮杌',
    aliases: ['도올수', '사흉', 'Tokotsu'],
    region: 'east-asia',
    regionLabel: 'CHINA',
    caseType: 'entity',
    tags: ['중국', '괴수', '키메라'],
    summary: '사람 얼굴에 호랑이 발과 멧돼지 송곳니, 한 길 넘는 꼬리를 지니고 끝없이 싸움을 거는 중국 사흉의 괴수.',
    culture: ['중국 신화'],
    origin: {
      firstRecorded: '《춘추좌씨전》 문공 18년 및 《신이경》(神異經) 서황경',
      culture: '고대 중국 사흉(四凶) 전승',
      spread: '중국·한국·일본 동아시아 유교·박물학 문헌',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'qiongqi', type: 'influenced_by', confidence: 'confirmed', note: '《춘추좌씨전》에서 사흉(四凶)의 일원으로 함께 기록된 중국 고대 흉수 계보' }
    ],
    relatedIds: ['qiongqi'],
    ready: true,
    red: {
      image: 'media/red/taowu.webp',
      epigraph: '물러서지 않는 짐승 앞에서는 도망길부터 끊긴다.',
      paragraphs: [
        "새벽 세 시, 고원 절벽 도로 방호벽 위로 짐승 하나가 뛰어올랐다.",
        "호랑이 체격에 멧돼지 송곳니가 턱 위로 솟았고, 납작한 얼굴로 철제 표지판을 들이받아 이마가 찢어져도 물러서지 않았다. 이튿날 휜 기둥 옆엔 부러진 송곳니 조각만 남았다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Wakan_Sansai_Zue_-_Tokotsu.jpg (Public domain)
      image: 'media/blue/taowu.webp',
      caption: '데라지마 료안 《화한삼재도회(和漢三才圖會)》(1712)에 수록된 도올(檮杌) 목판화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '도올(檮杌)은 중국 고대 전승에서 혼돈·궁기·도철과 함께 천하의 사흉(四凶)으로 꼽히는 난폭한 흉수이다.',
            '서쪽 황야에 살며 호랑이 몸과 발, 사람의 얼굴, 멧돼지 송곳니, 한 장 여덟 자나 되는 지나치게 긴 꼬리를 지니고 끝없이 싸움을 걸며 결코 물러서지 않는 고집스러운 괴수로 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘도올’은 본래 가지가 잘려 뭉툭하게 남은 나무 그루터기를 뜻하는 말로, 완고하고 교화되지 않는 성정을 비유했다. 《춘추좌씨전》에서는 전욱의 어리석고 사나운 아들을 가리키는 이름으로 등장하고, 《신이경》에서 구체적인 괴수 외형이 정립되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《신이경》 서황경에 따르면 털 길이가 두 자에 달하고 꼬리는 한 장 여덟 자나 되며, 싸움을 걸어오면 죽을 때까지 물러서지 않는 성질 때문에 ‘난훈(難訓, 가르치기 어려운 자)’이라고도 불렸다. 초나라의 역사서 이름 역시 악행을 경계한다는 뜻에서 《도올》이라 지었다고 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '사흉을 다루는 동아시아 판타지 소설과 게임에서 꺾이지 않는 투지와 광폭함을 상징하는 짐승형 보스나 수호수로 자주 차용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — 신이경(神異經) 서황경', url: 'https://zh.wikisource.org/wiki/%E7%A5%9E%E7%95%B0%E7%B6%93' },
        { label: 'Wikipedia — Taowu', url: 'https://en.wikipedia.org/wiki/Taowu' }
      ]
    }
  },
  {
    id: 'yinglong',
    no: 223,
    nameKo: '응룡',
    nameEn: 'YINGLONG',
    nameOrig: 'Yinglong / 應龍',
    aliases: ['익룡신', '천년룡'],
    region: 'east-asia',
    regionLabel: 'CHINA',
    caseType: 'entity',
    tags: ['중국', '드래곤', '수생'],
    summary: '천 년을 묵어 날개를 얻고 비와 홍수를 부리며 황제와 우임금을 도왔다는 중국 고대의 날개 달린 용.',
    culture: ['중국 신화'],
    origin: {
      firstRecorded: '《산해경》 대황동경·대황북경 및 《초사》 천문(天問)',
      culture: '고대 중국 황하·장강 용 신앙',
      spread: '중국·한국·일본 동아시아 용 전승',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/yinglong.webp',
      epigraph: '날개 달린 용의 꼬리가 땅을 가르자 막힌 물길이 터졌다.',
      paragraphs: [
        '집중호우로 수문이 고착되어 월류 경보가 울린 날, 댐 하류 방수로 쪽에서 짙은 비안개를 가르고 내려온 거대한 비늘 깃 날개와 긴 뱀 몸통이 통제실 유리창 너머로 잡혔다.',
        '이튿날 수자원 당국은 제방 아래 콘크리트 수로와 암반이 수백 미터에 걸쳐 쟁기질한 듯 패여 물길이 우회된 현장을 비탈길 붕괴로 덮고 관측 카메라 기록만 비공개로 넘겼다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Shan_Hai_Jing_Yinglong.jpg (Public domain)
      image: 'media/blue/yinglong.webp',
      caption: '명·청대 《산해경》 목판 삽화에 묘사된 날개 달린 용 응룡(應龍) 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '응룡(應龍)은 중국 고대 신화에서 천 년을 묵어 날개를 얻은 최상위 용으로, 황제와 우임금을 도왔다고 전해지는 신수다.',
            '날개 없이 승천하는 일반 동아시아 용과 달리 뚜렷한 두 날개를 갖추고 있으며, 비와 구름·천둥·홍수를 다스리고 거대한 꼬리로 땅을 그어 물길을 열었다고 기록됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《산해경》 대황동경과 대황북경, 《초사》 천문 편 등 선진·한대 문헌에 일찍이 등장한다. 《술이기》에서는 물뱀이 오백 년을 묵으면 교룡이 되고, 다시 천 년을 묵으면 용, 오백 년 뒤 각룡, 다시 천 년을 지나 날개 달린 응룡이 된다고 적었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '황제가 치우 및 과보와 싸울 때 응룡이 내려와 이들을 베었으나, 살생의 기운 탓에 하늘로 돌아가지 못하고 남방에 머물러 그곳에 비가 잦아졌다고 한다. 우임금이 치수 사업을 할 때는 꼬리로 땅을 그어 물길을 열었다는 전승이 《초사》에 남아 있다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '동아시아 신화 기반 게임과 만화에서 날개 달린 고대 신룡이나 기우·치수의 수호룡으로 자주 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — 산해경(山海經) 대황북경', url: 'https://zh.wikisource.org/wiki/%E5%B1%B1%E6%B5%B7%E7%B6%93/%E5%A4%A7%E8%8D%92%E5%8C%97%E7%B6%93' },
        { label: 'Wikipedia — Yinglong', url: 'https://en.wikipedia.org/wiki/Yinglong' }
      ]
    }
  },
  {
    id: 'pixiu',
    no: 224,
    nameKo: '비휴',
    nameEn: 'PIXIU',
    nameOrig: 'Pixiu / 貔貅',
    aliases: ['벽사', '천록', 'Bixie'],
    region: 'east-asia',
    regionLabel: 'CHINA',
    caseType: 'entity',
    tags: ['중국', '괴수', '키메라'],
    summary: '사자 몸에 날개를 달고 금은보화와 악귀를 삼키되 항문이 없어 내보내지 않는다는 중국의 벽사 신수.',
    culture: ['중국 신화', '중국 민속'],
    origin: {
      firstRecorded: '《한서》 서역전 및 한대 석조 벽사(辟邪) 유물',
      culture: '고대 중국 한대 벽사·진묘수 신앙',
      spread: '중국·대만·동남아 화교권 민속',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/pixiu.webp',
      epigraph: '삼키기만 하는 짐승을 들이면 집 안의 금붙이부터 사라진다.',
      paragraphs: [
        '오래된 전당포 금고 장부 말미에 적힌 주인의 당부다. “밤마다 금고 문턱에 엎드려 금가루를 핥는 잿빛 날개 짐승을 쫓아내지 말라. 삼킨 재물은 결코 밖으로 새어 나가지 않는다.”',
        '후임 관리인이 그 경고를 무시하고 짐승의 꼬리를 빗자루로 내리친 이튿날부터, 잠긴 금고 속 은괴들은 자물쇠가 멀쩡한 채로 하룻밤 사이 전부 먼지로 변해 사라졌다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Funerary_Sculpture_of_a_Chimera_(Bixie)_LACMA_AC1997.1.1.jpg (Public domain)
      image: 'media/blue/pixiu.webp',
      caption: '중국 육조 시대 채색 토기 벽사(비휴) 진묘수 조각(LACMA AC1997.1.1) (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '비휴(貔貅)는 악귀를 물리치는 벽사(辟邪)이자 재물을 불러들이고 지키는 중국의 상서로운 수호 신수다.',
            '사자나 표범의 몸체에 날개와 뿔을 지녔으며, 옥황상제의 법을 어긴 벌로 항문이 막혀 오직 금은보화와 사악한 기운만 삼키고 밖으로 내보내지 않는다는 도상적 특징을 지닌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '선진 문헌에서 ‘비휴’는 원래 맹수를 가리키는 말이었으나, 한대 이후 서역에서 유입된 날개 달린 사자 도상과 결합해 능묘를 지키는 석조 진묘수 ‘천록(天祿)·벽사(辟邪)’로 정착했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '후대 민간 전승에서는 옥황상제의 법을 어긴 벌로 항문이 막혀 오직 금은보화와 사악한 기운만 먹고 배설하지 못하게 되었다고 전해진다. 이 때문에 재물을 모으는 부적과 조각으로 널리 쓰인다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '풍수 장식품과 옥 펜던트로 현대까지 살아 있는 민속 도상이며, 동아시아 판타지 게임에서 보물 수호수나 탐욕 계열 괴수로 재해석된다.'
          ]
        }
      ],
      refs: [
        { label: 'LACMA Collections — Funerary Sculpture of a Chimera (Bixie)', url: 'https://collections.lacma.org/node/183677' },
        { label: 'Wikipedia — Pixiu', url: 'https://en.wikipedia.org/wiki/Pixiu' }
      ]
    }
  },
  {
    id: 'fenghuang',
    no: 225,
    nameKo: '봉황',
    nameEn: 'FENGHUANG',
    nameOrig: 'Fenghuang / 鳳凰',
    aliases: ['봉황새', '붕황'],
    region: 'east-asia',
    regionLabel: 'EAST ASIA',
    caseType: 'entity',
    tags: ['중국', '한국', '괴조'],
    summary: '오동나무에만 깃들고 대나무 열매만 먹으며 성군이 날 때 나타난다는 동아시아의 오색 영조.',
    culture: ['중국 신화', '한국 민속', '일본 민속'],
    origin: {
      firstRecorded: '상대 갑골문(鳳) 및 《산해경》 남산경',
      culture: '고대 중국 상·주대 영조 신앙',
      spread: '중국·한국·일본·베트남 동아시아 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/fenghuang.webp',
      epigraph: '오동나무 숲에 깃털이 내리자 모든 새가 입을 다물었다.',
      paragraphs: [
        "안개 낀 새벽, 오동나무 능선에서 포착된 새는 꼬리깃만 소나무 한 그루 길이에 달했다. 다섯 빛깔 날개를 접고 앉자 주변 까마귀와 매들이 일제히 엎드렸다.",
        "이튿날 나무 아래에선 은은한 무지갯빛 깃대 한 개만 수거됐다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Imperial_Encyclopaedia_-_Animal_Kingdom_-_pic001_-_鳳凰圖.png (Public domain)
      image: 'media/blue/fenghuang.webp',
      caption: '청대 《고금도서집성》(1726) 금충전에 수록된 〈봉황도(鳳凰圖)〉 목판화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '봉황(鳳凰)은 용·기린·거북과 함께 사령(四靈)으로 꼽히는 동아시아 최고의 영조로, 태평성대와 덕치의 징조로 여겨졌다. 수컷을 봉(鳳), 암컷을 황(凰)이라 부른다.',
            '화려한 오색 깃털과 긴 꼬리를 지녀 오동나무에만 깃들고 대나무 열매·단샘물만 마시는 고결한 새이며, 서양 피닉스와 달리 불에 타 부활하는 모티프는 본래 원전에 없다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '상대 갑골문에서 ‘봉(鳳)’은 바람의 신을 가리키는 글자와 같은 계열로 쓰였다. 《산해경》 남산경은 단혈산에 사는 오색 무늬의 새가 스스로 노래하고 춤추며 천하의 평안을 알린다고 기록한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '오동나무가 아니면 앉지 않고, 대나무 열매가 아니면 먹지 않으며, 단샘물이 아니면 마시지 않는다는 고결한 습성이 전해진다. 서양의 피닉스(불사조)와 자주 혼동되나, 불에 타 부활하는 모티프는 본래 봉황 원전에는 없다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '한국 대통령 표장과 동아시아 궁궐·도자기 문양에 널리 쓰이며, 현대 판타지에서는 종종 서양 피닉스와 결합된 불꽃 영조로 변주된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — 산해경(山海經) 남산경', url: 'https://zh.wikisource.org/wiki/%E5%B1%B1%E6%B5%B7%E7%B6%93/%E5%8D%97%E5%B1%B1%E7%B6%93' },
        { label: 'Wikipedia — Fenghuang', url: 'https://en.wikipedia.org/wiki/Fenghuang' }
      ]
    }
  },
  {
    id: 'jingwei',
    no: 226,
    nameKo: '정위',
    nameEn: 'JINGWEI',
    nameOrig: 'Jingwei / 精衛',
    aliases: ['여와조', '원금'],
    region: 'east-asia',
    regionLabel: 'CHINA',
    caseType: 'entity',
    tags: ['중국', '괴조', '변신'],
    summary: '동해에 빠져 죽은 염제의 딸이 새로 변해 서산의 나뭇가지와 돌을 물어 바다를 메우려 한다는 중국 신화의 새.',
    culture: ['중국 신화'],
    origin: {
      firstRecorded: '《산해경》 북산경(北山經)',
      culture: '고대 중국 염제 신화 계보',
      spread: '중국 및 동아시아 한문학권',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/jingwei.webp',
      epigraph: '바다가 삼킨 것을 돌려줄 때까지 작은 부리는 쉬지 않고 돌을 날랐다.',
      paragraphs: [
        '겨울철 무인 방파제 타임랩스 기록이다. 붉은 발과 흰 부리를 가진 까마귀 크기의 새 한 마리가 사흘 밤낮 쉬지 않고 내륙 쪽에서 자갈과 마른 가지를 물어 와 방파제 너머 검은 바다에 떨어뜨렸다.',
        '나흘째 아침, 해안 경비정이 투하 지점의 수심을 측정하자 수심 40미터였던 해저가 정체불명의 내륙 화강암 자갈더미로 수면 아래 2미터까지 솟아올라 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Imperial_Encyclopaedia_-_Animal_Kingdom_-_pic130_-_精衛圖.png (Public domain)
      image: 'media/blue/jingwei.webp',
      caption: '청대 《고금도서집성》(1726) 금충전에 수록된 〈정위도(精衛圖)〉 목판화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '정위(精衛)는 《산해경》에 등장하는 신화 속 새로, 동해에 빠져 죽은 염제의 딸 여와(女娃)의 혼이 변한 존재이자 꺾이지 않는 집념의 상징이다.',
            '무늬 있는 머리와 흰 부리, 붉은 발을 지닌 작은 새로서 “정위, 정위” 하고 울며 매일 서산의 나뭇가지와 작은 돌을 물어 동해에 던져 바다를 메우려 한다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《산해경》 북산경에 발구산(發鳩山)에 사는 새로 처음 기록되었다. 본래 염제 신농의 막내딸 여와(女娃)가 동해에서 놀다 익사해 돌아오지 못하자 그 혼이 변한 존재라 전해진다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '정위는 자신을 삼킨 동해에 대한 원한으로 매일 서산의 나뭇가지와 작은 돌을 부리에 물어 동해에 던져 바다를 메우려 한다. 이 이야기에서 ‘정위전해(精衛塡海)’라는 고사성어가 유래했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '중국 문학과 현대 애니메이션·게임에서 꺾이지 않는 원한과 집념, 혹은 바다와 대립하는 소녀 변신형 영조로 자주 재해석된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — 산해경(山海經) 북산경', url: 'https://zh.wikisource.org/wiki/%E5%B1%B1%E6%B5%B7%E7%B6%93/%E5%8C%97%E5%B1%B1%E7%B6%93' },
        { label: 'Wikipedia — Jingwei', url: 'https://en.wikipedia.org/wiki/Jingwei' }
      ]
    }
  },
  {
    id: 'kui',
    no: 227,
    nameKo: '기수',
    nameEn: 'KUI',
    nameOrig: 'Kui / 夔',
    aliases: ['기룡', '일족우', 'Kui'],
    region: 'east-asia',
    regionLabel: 'CHINA',
    caseType: 'entity',
    tags: ['중국', '괴수', '신격'],
    summary: '뿔 없는 푸른 소의 몸에 다리가 하나뿐이며 물에 드나들 때마다 폭풍과 천둥소리를 일으키는 중국 고대 신수.',
    culture: ['중국 신화'],
    origin: {
      firstRecorded: '상·주대 청동기 기룡문(夔龍紋) 및 《산해경》 대황동경',
      culture: '고대 중국 상·주대 뇌우·음악 신앙',
      spread: '중국 및 동아시아 고전 문헌',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/kui.webp',
      epigraph: '외다리 짐승이 파도를 밟자 땅 밑에서 북이 울렸다.',
      paragraphs: [
        '해안 절벽 지진계와 연동된 야간 카메라가 정전 직전 1.4초를 기록했다. 파도가 들이치는 갯바위 위에 뿔 없는 검푸른 소 형상이 굵은 외다리 하나만으로 버티고 서 있었고, 몸통 둘레로 정전기 방전 같은 푸른 섬광이 감돌았다.',
        '그 발굽이 바위를 한 번 내딛자 반경 20킬로미터 창문이 일제히 깨졌으며, 녹음된 저주파 파형은 북가죽을 두드린 음향과 정확히 일치했다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Wu-Renchen-Shanhai-jing-guangzhu-Kui.jpg (Public domain)
      image: 'media/blue/kui.webp',
      caption: '청대 오임신 《산해경광주(山海經廣注)》(1667)에 수록된 외다리 신수 기(夔) 목판화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '기(夔)는 《산해경》에 기록된 중국 고대의 외다리 괴수로, 상·주대 청동기 대표 문양인 기룡문과도 깊이 연결된다.',
            '뿔 없는 푸른 소처럼 생겼으나 다리가 하나뿐이며, 해와 달처럼 빛을 뿜고 우레 같은 소리를 내며 물에 드나들 때마다 반드시 폭풍과 비바람이 인다고 묘사됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《산해경》 대황동경은 동해 유파산(流波山)에 사는 기가 물에 드나들 때마다 반드시 비바람이 인다고 적었다. 한편 《서경》과 《여씨춘추》에서는 순임금 때 음악을 관장한 외다리 악관 ‘기’로 인격화되기도 했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '황제가 기를 잡아 그 가죽으로 북을 만들고 뇌수(雷獸)의 뼈로 두드리자, 그 소리가 오백 리 밖까지 울려 퍼져 천하를 진동시켰다는 신화가 《산해경》에 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '고대 중국 청동기 모티프와 뇌우 괴수 설정을 바탕으로 동아시아 게임·소설에서 천둥을 부르는 외다리 신수로 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — 산해경(山海經) 대황동경', url: 'https://zh.wikisource.org/wiki/%E5%B1%B1%E6%B5%B7%E7%B6%93/%E5%A4%A7%E8%8D%92%E6%9D%B1%E7%B6%93' },
        { label: 'Wikipedia — Kui (Chinese mythology)', url: 'https://en.wikipedia.org/wiki/Kui_(Chinese_mythology)' }
      ]
    }
  },
  {
    id: 'xiangliu',
    no: 228,
    nameKo: '상류',
    nameEn: 'XIANGLIU',
    nameOrig: 'Xiangliu / 相柳',
    aliases: ['상요', '구두사', 'Xiangyao'],
    region: 'east-asia',
    regionLabel: 'CHINA',
    caseType: 'entity',
    tags: ['중국', '드래곤', '수생'],
    summary: '아홉 개의 사람 머리와 푸른 뱀의 몸을 지니고 지나간 땅마다 독성 늪지로 썩게 만드는 공공의 신하 괴수.',
    culture: ['중국 신화'],
    origin: {
      firstRecorded: '《산해경》 해외북경·대황북경',
      culture: '고대 중국 치수·홍수 신화',
      spread: '중국·일본 동아시아 괴이 도감',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/xiangliu.webp',
      epigraph: '아홉 입이 핥고 간 땅엔 백 년 동안 풀이 돋지 않았다.',
      paragraphs: [
        "폐수 관로도 없는데 토양 산성도만 급락한 내륙 습지 위로 드론을 띄웠다가 회수한 메모리 카드다.",
        "검은 진흙탕에서 녹색 비늘의 굵은 뱀 몸통이 똬리를 틀고 있었고, 사람 얼굴을 닮은 창백한 머리 아홉 개가 제각기 늪물을 들이켜고 있었다. 드론이 접근하자 아홉 고개가 렌즈를 올려다봤고, 직후 기체 하부가 부식되며 추락했다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Kaiki-choju_Xiang-liu.jpg (Public domain)
      image: 'media/blue/xiangliu.webp',
      caption: '에도 시대 채색 화권 《괴기조수(怪奇鳥獣)》 계열 도상에 묘사된 아홉 사람 머리의 뱀 상류(相柳) (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '상류(相柳, 또는 상요 相繇)는 《산해경》에 등장하는 아홉 머리의 독사 괴수로, 물의 신 공공(共工)의 신하이다.',
            '하나의 거대한 푸른 뱀 몸통에 아홉 개의 사람 머리가 달렸으며, 아홉 산의 곡식을 한꺼번에 먹어 치우고 피와 침이 닿은 땅을 모두 유독한 늪지로 썩게 만든다고 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《산해경》 해외북경에서는 ‘상류씨(相柳氏)’, 대황북경에서는 ‘상요(相繇)’로 기록된다. 고대 황하 유역의 잦은 범람과 범람 후 남는 악취 나는 저습지·역병을 괴수화한 치수 신화로 해석된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '아홉 산의 곡식을 한꺼번에 먹어 치우고 그 피와 침이 닿은 곳은 쓰고 매워 오곡이 자라지 않았다고 한다. 우임금이 상류를 베었으나 피가 흘러내린 땅이 계속 썩어 들어가자, 흙을 세 번이나 파내어 제단을 쌓고서야 겨우 진정시켰다고 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '아홉 머리 독사라는 강렬한 도상 덕분에 중국 드라마·판타지 소설과 게임에서 독과 재앙을 부르는 다두 뱀 요괴로 널리 차용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — 산해경(山海經) 해외북경', url: 'https://zh.wikisource.org/wiki/%E5%B1%B1%E6%B5%B7%E7%B6%93/%E6%B5%B7%E5%A4%96%E5%8C%97%E7%B6%93' },
        { label: 'Wikipedia — Xiangliu', url: 'https://en.wikipedia.org/wiki/Xiangliu' }
      ]
    }
  },
  {
    id: 'feilian',
    no: 229,
    nameKo: '비렴',
    nameEn: 'FEILIAN',
    nameOrig: 'Feilian / 飛廉',
    aliases: ['풍백', '비렴신수'],
    region: 'east-asia',
    regionLabel: 'CHINA',
    caseType: 'entity',
    tags: ['중국', '괴조', '키메라'],
    summary: '사슴의 몸에 참새 머리, 뿔과 뱀 꼬리, 표범 무늬를 지니고 바람을 일으키는 중국 고대의 풍신 괴수.',
    culture: ['중국 신화'],
    origin: {
      firstRecorded: '《초사》 이소(離騷) 및 한대 《삼보황도》·화상석',
      culture: '고대 중국 초·한대 바람 신앙',
      spread: '중국 고대 미술 및 동아시아 문헌',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/feilian.webp',
      epigraph: '바람의 짐승이 날개를 털면 골짜기 바람이 거꾸로 불었다.',
      paragraphs: [
        '고산 풍력 발전 단지의 3호기 터빈이 무풍 경보 상태에서 돌연 역회전하며 파손됐다. 점검 탑승구 CCTV에는 날개 끝 소용돌이 너머로 사슴 체격에 긴 날개와 뱀처럼 휘어지는 꼬리를 지닌 짐승이 능선 바위 위에 내려앉는 장면이 잡혔다.',
        '그 작은 새 부리 같은 입이 벌어지자마자 초속 60미터 돌풍이 한 방향으로만 쏟아지며 철탑 볼트가 통째로 뜯겨 나갔다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Gilt_hexagonal_silver_plate_with_a_feilian_beast_pattern.jpg (CC BY-SA 3.0)
      image: 'media/blue/feilian.webp',
      caption: '당대 비렴(飛廉) 신수 문양이 새겨진 육화형 도금 은반 — 날개와 뿔을 지닌 고대 풍신 도상 (CC BY-SA 3.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '비렴(飛廉)은 중국 고대 신화에서 바람을 관장하는 풍백(風伯)이자 서수(瑞獸)이다.',
            '사슴의 몸체에 참새의 머리, 뿔과 뱀의 꼬리, 표범 무늬, 그리고 날개를 갖춘 합성 신수로 그려지며 바람을 일으키거나 영혼을 하늘로 인도한다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《초사》 이소에 “비렴을 뒤에 따르게 하고”라는 구절로 등장하며, 한대 응소(應劭)와 곽박(郭璞)의 주석에서 구체적인 합성수 외형이 정리되었다. 한 무제는 장안에 비렴관(飛廉館)을 세우고 구리 비렴상을 놓았다고 전해진다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '치우가 황제와 싸울 때 비렴이 바람을 일으켜 황제의 군대를 어지럽혔다는 전승이 있으며, 한·당대에는 사악한 기운을 쫓고 영혼을 하늘로 인도하는 날개 달린 서수로도 널리 조각되었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '중국 신화 기반 판타지 게임과 소설에서 폭풍을 다루는 날개 달린 사슴·키메라형 신수로 재해석된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — 초사(楚辭) 이소', url: 'https://zh.wikisource.org/wiki/%E6%A5%9A%E8%BE%AD/%E9%9B%A2%E9%A8%B7' },
        { label: 'Wikipedia — Feilian', url: 'https://en.wikipedia.org/wiki/Feilian' }
      ]
    }
  },
  {
    id: 'peng',
    no: 230,
    nameKo: '대붕',
    nameEn: 'PENG',
    nameOrig: 'Peng / 鵬',
    aliases: ['곤붕', 'Dapeng', 'Peng'],
    region: 'east-asia',
    regionLabel: 'CHINA',
    caseType: 'entity',
    tags: ['중국', '괴조', '거인'],
    summary: '북쪽 바다의 거대한 물고기 곤이 변해 등 너비만 수천 리에 달하며 날개를 펴면 하늘을 가리는 중국 고대의 초대형 괴조.',
    culture: ['중국 신화', '도가 전승'],
    origin: {
      firstRecorded: '《장자(莊子)》 내편 소요유(逍遙遊)',
      culture: '고대 중국 도가·선진 신화',
      spread: '중국·한국·일본 동아시아 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/peng.webp',
      epigraph: '구름인 줄 알았던 그림자가 바다를 회오리로 말아 올렸다.',
      paragraphs: [
        '일식처럼 검게 가라앉은 대양 상공 아래 시야가 순식간에 어두워지자, 원양 화물선 갑판 위 선원들이 일제히 휴대폰을 치켜들고 수평선 위를 비추기 시작했다.',
        '구름층을 찢고 내려온 거대한 깃털 끝단 하나가 수평선 양끝을 가로지른 지 3분 만에 해수면 위로는 길이 80킬로미터짜리 나선형 해류와 기압 골이 형성됐다 사라졌다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Masasumi_Dapeng.jpg (Public domain)
      image: 'media/blue/peng.webp',
      caption: '에도 시대 마사스미 〈대붕(大鵬)〉 우키요에 목판화 — 거대한 날개 끝이 바다 위 선박들을 통째로 덮은 모습 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '붕(鵬, 대붕)은 《장자》 소요유 편에 등장하는 상상 초월의 거대 괴조로, 북쪽 바다(북명)의 거대한 물고기 곤(鯤)이 변한 존재이다.',
            '등 너비만 수천 리에 달해 날개를 펴면 하늘에 드리운 구름과 같고, 한 번 물을 치면 삼천 리에 물결이 일며 회오리바람을 타고 구만 리 상공을 날아간다고 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘붕(鵬)’은 본래 갑골문에서 봉황(鳳)과 같은 글자에서 분화했으나, 《장자》에서 광대한 시공과 자유로운 경지를 비유하는 독자적 거대 괴조로 정립되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《장자》에 따르면 붕이 남쪽 바다(남명)로 옮겨 갈 때 날개로 물을 치면 삼천 리에 물결이 일고, 회오리바람을 타고 구만 리 상공으로 솟구쳐 여섯 달을 날아간다고 한다. 후대 불교 수용 과정에서는 인도의 가루다(금시조)와 습합되어 ‘대붕금시조’로 불리기도 했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '‘붕정만리(鵬程萬里)’ 등 관용어로 일상 언어에 남아 있으며, 동아시아 판타지와 게임에서 하늘을 뒤덮는 초거대 영조로 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — 장자(莊子) 소요유', url: 'https://zh.wikisource.org/wiki/%E8%8E%8A%E5%AD%90/%E9%80%8D%E9%81%99%E9%81%8A' },
        { label: 'Wikipedia — Peng (mythology)', url: 'https://en.wikipedia.org/wiki/Peng_(mythology)' }
      ]
    }
  },
  {
    id: 'zhuyan',
    no: 231,
    nameKo: '주염',
    nameEn: 'ZHUYAN',
    nameOrig: 'Zhuyan / 朱厭',
    aliases: ['주염수', '적족원'],
    region: 'east-asia',
    regionLabel: 'CHINA',
    caseType: 'entity',
    tags: ['중국', '괴수'],
    summary: '흰 머리에 붉은 발을 지닌 원숭이 모습의 괴수로, 모습을 드러내면 반드시 천하에 큰 전쟁이 일어난다는 중국 신화의 흉조.',
    culture: ['중국 신화'],
    origin: {
      firstRecorded: '《산해경》 서산경(西山經)',
      culture: '고대 중국 《산해경》 재앙 징조 전승',
      spread: '중국·일본 동아시아 박물학 문헌',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/zhuyan.webp',
      epigraph: '흰 머리 원숭이가 앉은 날 총성이 먼저 울렸다.',
      paragraphs: [
        '접경 산악 지대 무인 적외선 트레일캠이 새벽 안개 속 바위 위에 웅크린 원숭이형 거수를 촬영했다. 성인 남자보다 큰 체구에 머리털만 하얗게 세어 있었고, 두 발바닥은 피에 잠긴 듯 시뻘겋게 물들어 있었다.',
        '영상 파일이 본부 서버에 전송된 지 열두 시간도 지나지 않아, 수십 년간 휴전 상태였던 인접 계곡 양측 초소에서 원인 불명의 오발 교전이 벌어졌다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Imperial_Encyclopaedia_-_Animal_Kingdom_-_pic248_-_朱厭圖.png (Public domain)
      image: 'media/blue/zhuyan.webp',
      caption: '청대 《고금도서집성》(1726) 금충전에 수록된 〈주염도(朱厭圖)〉 목판화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '주염(朱厭)은 《산해경》 서산경에 기록된 원숭이 형상의 괴수로, 모습을 드러내면 반드시 천하에 큰 전쟁이 일어난다는 중국 신화의 흉조다.',
            '작고 사나운 원숭이 같은 체형에 눈처럼 흰 머리와 핏빛처럼 붉은 두 발을 지닌 강렬한 대비의 외형을 띠며, 전란과 백골의 징조로 여겨졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《산해경》 서산경은 소차산(小次山)에 원숭이처럼 생겼으되 머리가 희고 발이 붉은 짐승이 사는데 이름을 주염이라 하며, 이것이 보이면 천하에 큰 전쟁이 난다고 간결히 적고 있다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '청대 《고금도서집성》과 에도 시대 일본 박물학 서적에도 전란의 징조를 알리는 흉수로 반복 수록되었다. 붉은 발은 전장의 피를, 흰 머리는 재앙과 백골을 상징하는 것으로 흔히 풀이된다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '현대 중국 판타지 소설·드라마와 동아시아 신화 게임에서 전쟁과 광기를 부르는 원숭이형 흉수로 자주 재해석된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — 산해경(山海經) 서산경', url: 'https://zh.wikisource.org/wiki/%E5%B1%B1%E6%B5%B7%E7%B6%93/%E8%A5%BF%E5%B1%B1%E7%B6%93' },
        { label: 'Wikimedia Commons — 고금도서집성 주염도', url: 'https://commons.wikimedia.org/wiki/File:Imperial_Encyclopaedia_-_Animal_Kingdom_-_pic248_-_%E6%9C%B1%E5%8E%AD%E5%9C%96.png' }
      ]
    }
  },
  {
    id: 'niutou-mamian',
    no: 232,
    nameKo: '우두마면',
    nameEn: 'NIUTOU MAMIAN',
    nameOrig: 'Niutou & Mamian / 牛頭馬面',
    aliases: ['우두', '마면', '우두아방', '마면나찰', 'Ox-Head and Horse-Face'],
    region: 'east-asia',
    regionLabel: 'CHINA',
    caseType: 'entity',
    tags: ['중국', '악마', '유령'],
    summary: '소 머리와 말 머리를 한 채 철창과 쇠사슬을 들고 죽은 자의 혼을 명부로 끌어가는 중국 저승의 두 옥졸.',
    culture: ['중국 민속', '불교 전승', '도교 전승'],
    origin: {
      firstRecorded: '불교 지옥 경전(《능엄경》 등) 및 송·명대 중국 십왕도·민간 명부 신앙',
      culture: '인도 불교 지옥 옥졸 전승이 중국 도교·민간 명부 체계와 결합',
      spread: '중국·한국·일본·동남아 화교권',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/niutou-mamian.webp',
      epigraph: '문밖에서 쇠사슬 소리가 멎으면 두 문지기는 이미 와 있다.',
      paragraphs: [
        "대형 병원 지하 영안실 복도 CCTV에 심야 정전 직후 4초간 찍힌 영상이다. 붉은 비상등 아래 문턱을 통과한 두 거구 중 한쪽은 뿔 돋은 소 머리, 다른 쪽은 길게 뻗은 말 머리 윤곽이었다.",
        "직후 중환자실 4호 병상 환자의 심전도가 일직선으로 떨어졌으며, 복도 타일엔 무거운 쇠사슬이 끌린 자국 두 줄이 남았다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Horse-Face_of_the_Underworld.jpg (Public domain)
      image: 'media/blue/niutou-mamian.webp',
      caption: '고전 지옥도 두루마리에 묘사된 말 머리와 소 머리의 명부 옥졸 우두마면(牛頭馬面) (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '우두마면(牛頭馬面)은 중국 민간 신앙과 불교·도교의 명부(저승) 체계에서 망자의 영혼을 포박해 압송하고 지옥 형벌을 집행하는 두 옥졸이다.',
            '각각 소 머리와 말 머리를 한 건장한 인간 형상으로 그려지며, 손에 든 철창·강철 갈고리·쇠사슬로 생전 악업을 지은 혼백을 엮어 지옥으로 끌고 간다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '소 머리 옥졸 ‘우두(아방, 阿傍)’는 인도 불교 경전의 지옥 수졸에서 유래했고, 여기에 중국 특유의 짝맞춤 관념이 더해지며 말 머리 옥졸 ‘마면(나찰)’이 결합해 송·명대 이후 한 쌍의 대표 저승 사자로 정착했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '사람이 죽으면 가장 먼저 마주치는 저승 사자로 여겨지며, 생전 악업을 지은 자를 쇠사슬과 강철 갈고리로 엮어 지옥으로 압송한다. 《서유기》에서도 손오공의 혼을 잡으러 온 명부 사자로 등장한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '중화권 괴담 영화·웹소설과 동아시아 판타지 게임에서 저승 문지기나 지옥 옥졸 듀오로 꾸준히 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Ox-Head and Horse-Face', url: 'https://en.wikipedia.org/wiki/Ox-Head_and_Horse-Face' },
        { label: 'Wikimedia Commons — Horse-Face of the Underworld', url: 'https://commons.wikimedia.org/wiki/File:Horse-Face_of_the_Underworld.jpg' }
      ]
    }
  },
  {
    id: 'bifang',
    no: 233,
    nameKo: '필방',
    nameEn: 'BIFANG',
    nameOrig: 'Bifang / 畢方',
    aliases: ['필방조', '목정화조'],
    region: 'east-asia',
    regionLabel: 'CHINA',
    caseType: 'entity',
    tags: ['중국', '괴조'],
    summary: '푸른 깃털에 붉은 무늬와 흰 부리를 지닌 외다리 학 모습의 새로, 나타나면 원인 모를 큰 불이 난다는 중국 신화의 화조.',
    culture: ['중국 신화'],
    origin: {
      firstRecorded: '《산해경》 서산경(西山經) 및 《회남자》 범론훈',
      culture: '고대 중국 《산해경》 화재 징조·목정(木精) 전승',
      spread: '중국 및 동아시아 박물학 문헌',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/bifang.webp',
      epigraph: '외다리 학이 제 이름을 부르는 밤, 불씨 없이 불이 난다.',
      paragraphs: [
        "원인 불명의 연쇄 화재가 난 목조 창고 처마 끝에 외다리 푸른 새가 흰 부리를 벌린 채 미동 없이 서 있었다.",
        "소방대원이 방수포를 겨누자 새가 날아올랐고, 물줄기가 닿은 젖은 기둥 안쪽에서 거꾸로 시뻘건 불길이 터져 나왔다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Imperial_Encyclopaedia_-_Animal_Kingdom_-_pic113_-_畢方圖.png (Public domain)
      image: 'media/blue/bifang.webp',
      caption: '청대 《고금도서집성》(1726) 금충전에 수록된 외다리 화조 〈필방도(畢方圖)〉 목판화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '필방(畢方)은 《산해경》에 기록된 중국 고대의 외다리 괴조로, 나타나는 고을마다 원인 모를 큰 불을 몰고 온다는 화조다.',
            '학과 비슷한 체형에 푸른 바탕 깃털과 붉은 무늬, 흰 부리를 지닌 외다리 새의 모습을 하고 있으며, 곡식을 먹지 않고 오직 불꽃만 삼키고 제 이름을 부르듯 운다고 기록됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《산해경》 서산경은 장아산(章莪山)에 외다리 새 필방이 살며 제 이름을 부르듯 울고, 그것이 보이는 고을에는 괴이한 불이 난다고 적었다. 《회남자》에서는 나무의 정령(木精)으로 풀이한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '곡식을 먹지 않고 오직 불꽃만 삼킨다는 전승이 있으며, 《한비자》에서는 황제가 태산에 올라 귀신들을 모을 때 필방이 수레 곁을 호위했다는 기록도 남아 있다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '중국 신화 기반 애니메이션·게임에서 화재와 재앙을 부르는 외다리 불새 요괴로 널리 변주된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikisource — 산해경(山海經) 서산경', url: 'https://zh.wikisource.org/wiki/%E5%B1%B1%E6%B5%B7%E7%B6%93/%E8%A5%BF%E5%B1%B1%E7%B6%93' },
        { label: 'Wikimedia Commons — 고금도서집성 필방도', url: 'https://commons.wikimedia.org/wiki/File:Imperial_Encyclopaedia_-_Animal_Kingdom_-_pic113_-_%E7%95%A2%E6%96%B9%E5%9C%96.png' }
      ]
    }
  },
  {
    id: 'qinglong',
    no: 234,
    nameKo: '청룡',
    nameEn: 'QINGLONG',
    nameOrig: 'Qinglong / 靑龍',
    aliases: ['창룡', '동방신수', 'Azure Dragon', 'Seiryu'],
    region: 'east-asia',
    regionLabel: 'EAST ASIA',
    caseType: 'entity',
    tags: ['한국', '중국', '드래곤'],
    summary: '동쪽 방위와 봄·나무의 기운을 관장하며 비구름을 몰고 승천하는 동아시아 사신(四神)의 푸른 용.',
    culture: ['한국 민속', '중국 신화', '일본 민속'],
    origin: {
      firstRecorded: '전국시대 천문 성수(동방칠수) 및 한대·고구려 강서대묘 사신도 벽화',
      culture: '동아시아 사방신·천문 오행 신앙',
      spread: '한국·중국·일본·베트남 전역',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'baihu', type: 'influenced_by', confidence: 'confirmed', note: '동아시아 사신(四神) 체계에서 동쪽과 서쪽 방위를 짝지어 수호하는 핵심 방위신수' }
    ],
    relatedIds: ['baihu'],
    ready: true,
    red: {
      image: 'media/red/qinglong.webp',
      epigraph: '동쪽 수평선이 닫히자 바닷물이 하늘로 솟구쳤다.',
      paragraphs: [
        '새벽 출항 어선의 선교 전방 카메라가 해무 한가운데서 수직으로 솟아오른 용오름을 찍었다. 물기둥 안쪽에서 짙은 청록빛 비늘을 두른 긴 몸통과 사슴뿔 같은 윤곽이 천천히 고개를 들며 구름 속으로 사라졌다.',
        '나침반 바늘이 10분 가까이 동쪽 90도에 고정된 채 풀리지 않았고, 갑판 위로 떨어진 빗물에서는 짙은 소나무 수지 냄새가 났다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:%EC%B2%AD%EB%A3%A1_%EC%A1%B0%EC%84%A0%EA%B3%A0%EC%A0%81%EB%8F%84%EB%B3%B4.jpg (Public domain)
      image: 'media/blue/qinglong.webp',
      caption: '고구려 강서대묘 동벽 〈청룡도〉 모사 도판(《조선고적도보》, 1915, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '청룡(靑龍)은 백호·주작·현무와 함께 동아시아의 사신(四神)을 이루는 동방 수호신수로, 오행 중 목(木)과 봄, 푸른빛을 상징한다.',
            '동쪽 하늘 일곱 별자리(동방칠수)에서 유래해 길고 날렵하게 도약하는 푸른 용 형상으로 묘사되며, 비구름을 몰고 승천해 왕실과 무덤의 동쪽을 수호한다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 천문학에서 동쪽 하늘의 일곱 별자리(동방칠수)를 이어 그린 용 형상에서 비롯되었다. 한대 와당과 고구려 강서대묘·진파리 고분 벽화에서 날렵하게 도약하는 고전 도상이 완성되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '풍수지리에서 명당의 왼쪽을 감싸는 산줄기를 ‘좌청룡’이라 부르며, 왕실과 무덤의 동쪽을 지켜 사악한 기운을 막고 비와 풍년을 내리는 영수로 숭배되었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '동아시아 판타지 소설·게임·애니메이션에서 사방신의 필두이자 번개·바람·물을 다루는 푸른 신룡으로 널리 등장한다.'
          ]
        }
      ],
      refs: [
        { label: '한국민족문화대백과사전 — 사신도(四神圖)', url: 'https://encykorea.aks.ac.kr/Article/E0025799' },
        { label: 'Wikipedia — Azure Dragon', url: 'https://en.wikipedia.org/wiki/Azure_Dragon' }
      ]
    }
  },
  {
    id: 'baihu',
    no: 235,
    nameKo: '백호',
    nameEn: 'BAIHU',
    nameOrig: 'Baihu / 白虎',
    aliases: ['서방신수', 'White Tiger', 'Byakko'],
    region: 'east-asia',
    regionLabel: 'EAST ASIA',
    caseType: 'entity',
    tags: ['한국', '중국', '괴수'],
    summary: '서쪽 방위와 가을·쇠의 기운을 다스리며 사악한 기운을 물리치는 동아시아 사신(四神)의 흰 호랑이.',
    culture: ['한국 민속', '중국 신화', '일본 민속'],
    origin: {
      firstRecorded: '전국시대 천문 성수(서방칠수) 및 한대·고구려 강서대묘 사신도 벽화',
      culture: '동아시아 사방신·천문 오행 신앙',
      spread: '한국·중국·일본 전역',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'qinglong', type: 'influenced_by', confidence: 'confirmed', note: '동아시아 사신(四神) 체계에서 서쪽과 동쪽 방위를 짝지어 수호하는 핵심 방위신수' }
    ],
    relatedIds: ['qinglong'],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/baihu.webp',
      epigraph: '눈보라 속에 흰 털이 섞여 들면, 총구가 먼저 얼어붙는다.',
      paragraphs: [
        '겨울철 고산 능선 야생동물 조사대가 설치한 적외선 트레일캠 사진이다. 무릎 높이 눈밭 너머로 길고 가느다란 허리에 긴 꼬리를 세운 거대한 흰 맹수가 서쪽 능선을 따라 미끄러지듯 걸어가고 있다.',
        '그 발자국을 따라가던 조사원 두 명은 바위 그늘에서 발자국이 허공으로 끊긴 지점을 발견했고, 장비 가방 속 쇠붙이들이 모두 강한 자성을 띤 채 달라붙어 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:%EB%B0%B1%ED%98%B8_%EC%A1%B0%EC%84%A0%EA%B3%A0%EC%A0%81%EB%8F%84%EB%B3%B4.jpg (Public domain)
      image: 'media/blue/baihu.webp',
      caption: '고구려 강서대묘 서벽 〈백호도〉 모사 도판(《조선고적도보》, 1915, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '백호(白虎)는 동아시아 사신(四神) 중 서쪽 방위를 맡는 신수로, 오행의 금(金)과 가을, 강직한 무위(武威)를 상징한다.',
            '서쪽 밤하늘 일곱 별자리(서방칠수)에서 비롯되어 흰 털과 긴 몸통, 날개 같은 갈기를 휘날리는 신령한 호랑이로 묘사되며, 도둑과 역병·악귀를 물리치는 벽사 영수로 쓰였다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '서쪽 밤하늘의 일곱 별자리(서방칠수)에서 유래했으며, 고구려 강서대묘 서벽 벽화에서는 일반 호랑이보다 목과 몸통이 길고 날개 같은 갈기가 휘날리는 신령한 모습으로 그려졌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '풍수지리의 ‘우백호’로 명당의 오른쪽을 수호하며, 민간에서는 도둑과 역병, 악귀를 쫓는 강력한 벽사(辟邪)의 영수로 여겨 대문이나 무덤 서벽에 새겼다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '사방신 계열 작품과 게임에서 강철·바람·무력을 관장하는 흰 영수로 자주 등장한다.'
          ]
        }
      ],
      refs: [
        { label: '한국민족문화대백과사전 — 사신도(四神圖)', url: 'https://encykorea.aks.ac.kr/Article/E0025799' },
        { label: 'Wikipedia — White Tiger (mythology)', url: 'https://en.wikipedia.org/wiki/White_Tiger_(mythology)' }
      ]
    }
  },
  {
    id: 'zhuque',
    no: 236,
    nameKo: '주작',
    nameEn: 'ZHUQUE',
    nameOrig: 'Zhuque / 朱雀',
    aliases: ['남방신수', '붉은 새', 'Vermilion Bird', 'Suzaku'],
    region: 'east-asia',
    regionLabel: 'EAST ASIA',
    caseType: 'entity',
    tags: ['한국', '중국', '괴조'],
    summary: '남쪽 방위와 여름·불의 기운을 관장하며 붉은 깃털을 펼치고 날아오르는 동아시아 사신(四神)의 영조.',
    culture: ['한국 민속', '중국 신화', '일본 민속'],
    origin: {
      firstRecorded: '전국시대 천문 성수(남방칠수) 및 한대·고구려 강서대묘 사신도 벽화',
      culture: '동아시아 사방신·천문 오행 신앙',
      spread: '한국·중국·일본 전역',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'xuanwu', type: 'influenced_by', confidence: 'confirmed', note: '동아시아 사신(四神) 체계에서 남쪽(불)과 북쪽(물) 방위를 대칭 수호하는 방위신수' }
    ],
    relatedIds: ['xuanwu'],
    ready: true,
    red: {
      image: 'media/red/zhuque.webp',
      epigraph: '붉은 꼬리깃이 스친 능선엔 재보다 먼저 풀이 말랐다.',
      paragraphs: [
        '산불 감시탑 남향 카메라가 열대야 자정 무렵 녹화한 타임랩스다. 불씨가 전혀 없던 능선 위로 긴 붉은 벼슬과 갈라진 꼬리깃을 지닌 거대한 새 한 마리가 날개를 펴고 선회하자, 화면 하단 적외선 온도계가 단 8초 만에 섭씨 72도까지 치솟았다.',
        '날이 밝았을 때 능선 소나무들은 불에 탄 흔적 없이 바늘잎만 붉게 말라 죽어 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:%EC%A3%BC%EC%9E%91_%EC%A1%B0%EC%84%A0%EA%B3%A0%EC%A0%81%EB%8F%84%EB%B3%B4.jpg (Public domain)
      image: 'media/blue/zhuque.webp',
      caption: '고구려 강서대묘 남벽 〈주작도〉 모사 도판(《조선고적도보》, 1915, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '주작(朱雀)은 동아시아 사신(四神) 중 남쪽 방위를 수호하는 붉은 영조로, 오행의 화(火)와 여름, 생명과 광명을 상징한다.',
            '붉은 벼슬과 불꽃처럼 펼쳐진 화려한 깃털·긴 꼬리를 지닌 영조로 그려지며, 풍수의 ‘남주작’과 궁궐 남문(주작문) 도상으로 액운을 태우고 길한 기운을 부른다고 믿어졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '남쪽 하늘의 일곱 별자리(남방칠수)를 새 형상으로 엮은 데서 유래했다. 고구려 고분 벽화에서는 붉은 벼슬과 화려한 꼬리를 펼친 암수 한 쌍이 남벽 입구 좌우를 지키는 구도로 자주 그려진다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '풍수지리의 ‘남주작’으로 집터나 도읍의 남쪽을 지키며, 궁궐 정문(주작문)과 군기(軍旗)에 그려져 액운을 태우고 길한 기운을 부른다고 믿었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '봉황·피닉스와 함께 불꽃을 다루는 동아시아 영조로 게임과 애니메이션에서 널리 변주된다.'
          ]
        }
      ],
      refs: [
        { label: '한국민족문화대백과사전 — 사신도(四神圖)', url: 'https://encykorea.aks.ac.kr/Article/E0025799' },
        { label: 'Wikipedia — Vermilion Bird', url: 'https://en.wikipedia.org/wiki/Vermilion_Bird' }
      ]
    }
  },
  {
    id: 'xuanwu',
    no: 237,
    nameKo: '현무',
    nameEn: 'XUANWU',
    nameOrig: 'Xuanwu / 玄武',
    aliases: ['북방신수', '구사합체', 'Black Tortoise', 'Genbu'],
    region: 'east-asia',
    regionLabel: 'EAST ASIA',
    caseType: 'entity',
    tags: ['한국', '중국', '수생'],
    summary: '북쪽 방위와 겨울·물의 기운을 관장하며 거대한 검은 거북과 뱀이 한 몸처럼 휘감긴 동아시아 사신(四神)의 수호수.',
    culture: ['한국 민속', '중국 신화', '일본 민속'],
    origin: {
      firstRecorded: '전국시대 천문 성수(북방칠수) 및 한대·고구려 강서대묘 사신도 벽화',
      culture: '동아시아 사방신·천문 오행 신앙',
      spread: '한국·중국·일본 전역',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'zhuque', type: 'influenced_by', confidence: 'confirmed', note: '동아시아 사신(四神) 체계에서 북쪽(물)과 남쪽(불) 방위를 대칭 수호하는 방위신수' }
    ],
    relatedIds: ['zhuque'],
    ready: true,
    red: {
      image: 'media/red/xuanwu.webp',
      epigraph: '북녘 물밑 거북과 뱀이 눈을 뜨면 강물도 얼어붙는다.',
      paragraphs: [
        '한겨울 빙판 아래 취수구 점검에 투입된 수중 로봇 카메라 영상이다. 탁한 어둠 속에서 승용차 크기의 육각 등껍질이 천천히 돌아섰고, 그 둘레를 휘감은 긴 독사의 머리가 거북의 주둥이와 마주 본 채 혀를 날름거렸다.',
        '탐조등이 꺼지면서 수온 센서가 영하 4도를 찍었고, 인양된 케이블 표면에는 거북 등딱지 무늬처럼 갈라진 검은 얼음층이 두껍게 엉겨 붙어 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:%ED%98%84%EB%AC%B4_%EC%A1%B0%EC%84%A0%EA%B3%A0%EC%A0%81%EB%8F%84%EB%B3%B4.jpg (Public domain)
      image: 'media/blue/xuanwu.webp',
      caption: '고구려 강서대묘 북벽 〈현무도〉 모사 도판(《조선고적도보》, 1915, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '현무(玄武)는 동아시아 사신(四神) 중 북쪽 방위를 맡는 수호수로, 오행의 수(水)와 겨울, 죽음과 장수를 상징한다.',
            '단단한 등껍질을 지닌 검은 거북의 몸에 뱀 한 마리가 휘감겨 서로 마주 보는 독특한 도상으로 묘사되며, 음양의 조화와 굳건한 방어를 뜻한다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '북쪽 밤하늘의 일곱 별자리(북방칠수)에서 비롯되었으며, ‘현(玄)’은 북방의 검은빛을, ‘무(武)’는 단단한 거북 등껍질의 갑옷을 뜻한다. 고구려 강서대묘 북벽의 〈현무도〉는 동아시아 사신도 중 백미로 꼽힌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '풍수지리의 ‘북현무’로 뒤편의 주산을 상징하며, 음양의 조화와 굳건한 방어를 뜻한다. 도교에서는 송대 이후 인격신인 현천상제(진무대제)로 발전하기도 했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '사방신 기반 게임과 판타지 작품에서 철벽 방어와 냉기·물의 힘을 지닌 거북-뱀 합성 신수로 자주 등장한다.'
          ]
        }
      ],
      refs: [
        { label: '한국민족문화대백과사전 — 사신도(四神圖)', url: 'https://encykorea.aks.ac.kr/Article/E0025799' },
        { label: 'Wikipedia — Black Tortoise', url: 'https://en.wikipedia.org/wiki/Black_Tortoise' }
      ]
    }
  },
  {
    id: 'inmyeonjo',
    no: 238,
    nameKo: '인면조',
    nameEn: 'INMYEONJO',
    nameOrig: 'Inmyeonjo / 人面鳥',
    aliases: ['가릉빈가', '천추만세조', 'Karyobinga'],
    region: 'east-asia',
    regionLabel: 'KOREA',
    caseType: 'entity',
    tags: ['한국', '괴조', '키메라'],
    summary: '고구려 고분 벽화와 불교 미술에 등장하는 사람의 얼굴과 새의 몸을 지닌 신비로운 영조.',
    culture: ['한국 민속', '동아시아 불교 전승'],
    origin: {
      firstRecorded: '고구려 덕흥리 고분(408년)·무용총 벽화 및 불교 경전의 가릉빈가(迦陵頻伽)',
      culture: '고대 한국 고구려 도교·불교 영조 도상',
      spread: '한국·중국·일본 동아시아 고분 및 사찰 미술',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/inmyeonjo.webp',
      epigraph: '사람 얼굴의 새가 울면 노래가 끝날 때까지 멈춘다.',
      paragraphs: [
      '고분군 야간 보수 감시 영상에 3분간 꼼짝 않고 서 있던 경비원의 뒷모습이 찍혔다. 화면 구석 소나무 가지 위엔 붉은 깃털을 접은 큰 새 한 마리가 앉아 있었는데, 고개를 돌린 얼굴엔 부리 대신 짙은 눈썹과 사람 입매가 뚜렷했다.',
      '경비원은 아름다운 합창을 들었다고만 되풀이하며 그날 밤 3시간을 기억하지 못했다.'
    ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Amidakyohenso_Karyobinga.jpg (Public domain)
      image: 'media/blue/inmyeonjo.webp',
      caption: '동아시아 불화 〈아미타경변상도〉 속 사람 얼굴과 새 몸을 지닌 가릉빈가(인면조) 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '인면조(人面鳥)는 고구려 고분 벽화와 불교 미술에 등장하는 하늘과 땅을 잇는 신비로운 영조다.',
            '아름다운 사람의 머리·얼굴에 매나 황새·봉황 같은 새의 날개와 몸통을 지닌 모습으로, 무덤 벽화에서는 망자의 영생을 기원하는 ‘천추(千秋)·만세(萬歲)’ 길조로 그려졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 인도의 아름다운 목소리를 내는 새 ‘칼라빈카(Kalavinka)’가 불교와 함께 동아시아로 전해지며, 중국 《산해경》의 사람 얼굴 새 도상 및 고구려의 신선·장수 신앙과 결합해 하늘과 땅을 잇는 길조로 자리 잡았다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '고구려 덕흥리 고분 천장 벽화에는 ‘만세지상(萬歲之象)’·‘천추지상(千秋之象)’이라는 묵서와 함께 인면조가 그려져 있어, 무덤 주인의 영혼을 하늘로 인도하고 영생을 기원하는 존재였음을 보여 준다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '2018년 평창 동계올림픽 개막식에서 고구려 고분 벽화 기반의 대형 인면조 인형이 등장해 국내외에서 큰 화제를 모았다.'
          ]
        }
      ],
      refs: [
        { label: '한국민족문화대백과사전 — 가릉빈가(迦陵頻伽)', url: 'https://encykorea.aks.ac.kr/Article/E0000148' },
        { label: '위키백과 — 인면조', url: 'https://ko.wikipedia.org/wiki/%EC%9D%B8%EB%A9%B4%EC%A1%B0' }
      ]
    }
  },
  {
    id: 'sansin',
    no: 239,
    nameKo: '산신',
    nameEn: 'SANSIN',
    nameOrig: 'Sansin / 山神',
    aliases: ['산령', '산신령', '산왕대신'],
    region: 'east-asia',
    regionLabel: 'KOREA',
    caseType: 'entity',
    tags: ['한국', '신격', '괴수'],
    summary: '깊은 산을 다스리며 거대한 호랑이를 사자로 부리거나 스스로 호랑이로 화현한다는 한국 민간 신앙의 산악 신격.',
    culture: ['한국 민속'],
    origin: {
      firstRecorded: '《삼국유사》 단군 신화(산신 화현) 및 조선 시대 사찰 산신각 〈산신도〉',
      culture: '한국 고대 산악 숭배 및 무속·불교 습합 신앙',
      spread: '한반도 전역 사찰 산신각·마을 당산',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/sansin.webp',
      epigraph: '톱날이 멈춘 자리에 호랑이 발자국이 남았다.',
      paragraphs: [
        '심산 벌목 예정지에 설치했던 현장 감시 카메라가 새벽녘 안개 속에서 멎었다. 마지막 프레임에는 붉은 도포를 걸친 백발 노인이 바위 위에 앉아 카메라를 내려다보고 있고, 그 무릎 옆 어둠 속에서 덩치 큰 호랑이의 두 눈이 나란히 빛나고 있었다.',
        '철수한 인부들이 남긴 전기톱 날은 모두 안쪽으로 휘어 있었고, 그날 이후 그 능선으로는 어떤 짐승도 접근하지 않았다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Brooklyn_Museum_-_Mountain_Spirit_(Sanshin).jpg (Public domain)
      image: 'media/blue/sansin.webp',
      caption: '조선 후기 〈산신도(山神圖)〉 — 호랑이를 곁에 두고 소나무 아래 앉은 한국 전통 산신 도상, 브루클린 미술관 소장 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '산신(山神)은 한국 민간 신앙과 불교 습합 전통에서 산의 모든 생명과 지맥을 관장하는 산악 신격이다.',
            '흔히 백발 수염의 도사 모습으로 거대한 호랑이를 곁에 거느리고 부채나 지팡이를 든 형상으로 그려지며, 때로는 호랑이 그 자체가 산신의 화현·사자로 여겨졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《삼국유사》 고조선 조에서 단군이 아사달에 숨어 산신이 되었다는 기록에서 보듯, 한국의 산신 신앙은 고대 국조 신화와 산악 숭배에 뿌리를 두고 있다. 조선 후기에는 사찰 산신각에 봉안되는 〈산신도〉로 도상이 정립되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '산에 들어가 나무를 베거나 사냥할 때 산신에게 제를 올리지 않으면 길을 잃거나 호환(虎患)을 당한다는 금기가 전국에 전승된다. 마을의 안녕과 풍년을 비는 산신제 역시 오래 이어져 왔다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '한국 민담과 웹툰·판타지 드라마에서 인간 세계와 자연의 경계를 지키는 위엄 있고 엄격한 산악 수호신으로 자주 등장한다.'
          ]
        }
      ],
      refs: [
        { label: '한국민속대백과사전 — 산신(山神)', url: 'https://folkency.nfm.go.kr/topic/detail/1394' },
        { label: 'Brooklyn Museum — Mountain Spirit (Sanshin)', url: 'https://www.brooklynmuseum.org/opencollection/objects/119125' }
      ]
    }
  },
  {
    "id": "cheonma",
    "no": 240,
    "nameKo": "천마",
    "nameEn": "CHEONMA",
    "nameOrig": "Cheonma / 天馬",
    "aliases": [
      "신라 천마",
      "하늘말",
      "Heavenly Horse"
    ],
    "region": "east-asia",
    "regionLabel": "KOREA",
    "caseType": "entity",
    "tags": [
      "한국",
      "괴수"
    ],
    "summary": "구름을 밟고 하늘을 달리며 망자의 영혼을 천상으로 실어 나른다는 신라 고분 벽화 속 백마 신수.",
    "culture": [
      "한국 민속",
      "고대 신라 신앙"
    ],
    "origin": {
      "firstRecorded": "5~6세기 경주 천마총 출토 자작나무 껍질 장니 〈천마도〉(국보 제207호)",
      "culture": "고대 신라 천손·백마 승천 신앙",
      "spread": "한반도 신라권 고분 미술 및 한국 민속",
      "certainty": "confirmed"
    },
    "relations": [],
    "relatedIds": [],
    "ready": true,
    "red": {
      "image": "media/red/cheonma.webp",
      "epigraph": "발굽 소리 없이 흰 갈기가 스쳐 가면 한 사람이 떠났다.",
      "paragraphs": [
        "도굴 방지 공사가 진행 중이던 고분군 능선 아래서 일몰 직후 야간 경비원이 비상등을 켜고 달려갔다. 봉분 능선 몇 미터 위 허공을 발굽 소리 없이 순백의 말이 묵묵히 맴돌고 있었고, 숨을 고른 말의 입김이 짙은 안개처럼 구름 쪽으로 뻗어 오르다 모습째 흩어졌다.",
        "같은 시각 고분 발굴 작업실에서는 유물 목록을 정리하던 수석 고고학자가 심장 박동이나 호흡 이상 흔적 없이 책상에 엎드린 채 숨져 있었으며, 방충망도 닫힌 창틀 위에 마른 말갈기 털 몇 올만 내려앉아 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/cheonma.webp",
      "caption": "5~6세기 신라 천마총 출토 자작나무 껍질 장니 〈천마도(天馬圖)〉(국보 제207호, 국립경주박물관 소장, Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "천마(天馬)는 고대 신라 천마총에서 출토된 장니(말다래) 그림 〈천마도〉에 묘사된 상상의 흰 말이다.",
            "구름을 밟고 허공을 박차며 입에서 신령한 기운(또는 구름 문양)을 뿜는 백마 형상으로 그려져, 망자의 영혼을 천상으로 실어 나르고 왕권의 신성함을 드러내는 영수로 여겨졌다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "《삼국사기》·《삼국유사》 박혁거세 신화에서 알 곁에 꿇어앉아 울다가 하늘로 올라간 흰 말(백마) 전승과 맞닿아 있다. 일부 학자는 뿔 흔적을 근거로 기린(麒麟) 도상으로 해석하기도 한다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "신라 왕족의 무덤에 천마를 그려 넣은 것은 죽은 왕의 영혼을 하늘로 안전하게 인도하는 승천의 매개체이자, 왕권의 신성함을 드러내는 상징으로 믿었기 때문이다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "한국 고대사를 대표하는 상징 도상으로 문화유산·문학·게임 곳곳에서 동아시아 천마의 원형으로 차용된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "한국민족문화대백과사전 — 천마도(天馬圖)",
          "url": "https://encykorea.aks.ac.kr/Article/E0055863"
        },
        {
          "label": "Wikipedia — Cheonmado",
          "url": "https://en.wikipedia.org/wiki/Cheonmado"
        }
      ]
    },
    "hidden": true
  },
  {
    id: 'nurarihyon',
    no: 241,
    nameKo: '누라리횬',
    nameEn: 'NURARIHYON',
    nameOrig: 'Nurarihyon / ぬらりひょん',
    aliases: ['누라리현', '유랑노인요괴'],
    region: 'east-asia',
    regionLabel: 'JAPAN',
    caseType: 'entity',
    tags: ['일본', '정령', '괴담'],
    summary: '표주박처럼 길게 부푼 민머리 노인 모습으로 에도 화권에 전해졌으며, 근대 이후 남의 집에 들어와 주인 행세를 하며 차를 마신다는 설정이 덧붙은 일본 요괴.',
    culture: ['일본 민속'],
    origin: {
      firstRecorded: '사와키 스우시 《백괴도권》(1737) 및 도리야마 세키엔 《화도 백귀야행》(1776)',
      culture: '일본 에도 시대 요괴 화권·민속 전승',
      spread: '일본 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/nurarihyon.webp',
      epigraph: '저녁 무렵 찻잔을 들고 앉은 낯선 노인은 주인이 아니다.',
      paragraphs: [
        "현관 잠금 기록엔 가족 외 출입이 없는데도 주방 다기 세트에 식은 찻물이 남아 있었다.",
        "전날 저녁 여섯 시 거실 홈캠을 돌려 보자, 빈 다다미방 상석에 뒤통수가 표주박처럼 부푼 민머리 노인이 찻잔을 들고 앉아 있었다. 귀가한 가족 모두가 그 노인을 원래 살던 어르신으로 여겨 인사하고 방을 내어준 장면이 그대로 찍혀 있었다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:10.Nurarihyon.jpg (CC BY-SA 4.0)
      image: 'media/blue/nurarihyon.webp',
      caption: '사와키 스우시 《백괴도권》(1737) 계열 요괴 두루마리에 그려진 누라리횬(ぬらりひょん) 도상 (CC BY-SA 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '누라리횬(ぬらりひょん)은 에도 시대 요괴 화권에 등장하고, 근대 이후 남의 집에 슬그머니 들어와 주인 행세를 한다는 이야기가 덧붙며 널리 알려진 일본 요괴다.',
            '표주박처럼 뒤로 길게 부푼 민머리에 고급 기모노·가사를 걸친 노인 모습으로 그려지며, 오카야마 지방 등에서는 바다에 둥둥 떠다니는 문어·해파리형 요괴 전승도 따로 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘누라리’는 미끄러지듯 빠져나가는 모양, ‘횬’은 문득 나타나는 모양을 뜻하는 의태어에서 비롯되었다고 풀이된다. 에도 시대 요괴 화권 《백괴도권》(1737)에 처음 도상이 등장하며, 당대에는 별도의 설명문 없이 기이한 모습만 그려졌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '‘저녁 무렵 남의 집에 들어와 집주인인 양 차를 마신다’는 널리 알려진 일화는 에도 원전에는 없으며, 1929년 후지사와 모리히코의 《요괴화담전집》 등 쇼와 초기 근대 문헌에서 덧붙어 정착한 설정이다. 반면 오카야마 등지에서는 바다에 떠다니는 문어·해파리형 요괴 ‘누라리횬’ 민속 전승이 따로 채록되었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '쇼와 시대 이후 민속·요괴 문헌과 만화 《게게게의 키타로》, 《누라리횬의 손자》 등을 거치며 요괴들의 총대장이라는 현대적 설정이 널리 퍼졌다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Nurarihyon', url: 'https://en.wikipedia.org/wiki/Nurarihyon' },
        { label: 'Wikimedia Commons — 10.Nurarihyon.jpg', url: 'https://commons.wikimedia.org/wiki/File:10.Nurarihyon.jpg' }
      ]
    }
  },
  {
    id: 'ubume',
    no: 242,
    nameKo: '우부메',
    nameEn: 'UBUME',
    nameOrig: 'Ubume / 産女',
    aliases: ['고획조', '산녀'],
    region: 'east-asia',
    regionLabel: 'JAPAN',
    caseType: 'entity',
    tags: ['일본', '유령', '괴담'],
    summary: '출산 중 목숨을 잃은 여인의 원혼으로, 밤길 행인에게 핏덩이 아기를 안아 달라고 건네는 일본의 산녀 요괴.',
    culture: ['일본 민속'],
    origin: {
      firstRecorded: '《곤자쿠모노가타리슈》(12세기) 및 도리야마 세키엔 《화도 백귀야행》(1776)',
      culture: '일본 헤이안·에도 시대 산사(産死) 원혼 민속',
      spread: '일본 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/ubume.webp',
      epigraph: '안아 달라고 내민 아기를 받으면 다시 내려놓을 수 없다.',
      paragraphs: [
        '폭우가 쏟아지던 시골 하천 교량의 야간 블랙박스다. 하의가 검붉게 젖은 창백한 여인이 갓난아기를 강보에 싸 들고 빗속에 서서 멈춰 선 차량 유리창 쪽으로 두 팔을 내밀었다.',
        '운전자가 창을 내리고 강보를 받아 든 순간 아기는 돌덩이처럼 묵직해졌고, 이튿날 아침 다리 난간 아래에서는 피 묻은 젖은 천에 싸인 40킬로그램짜리 강돌 하나만 발견됐다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:SekienUbume.jpg (Public domain)
      image: 'media/blue/ubume.webp',
      caption: '도리야마 세키엔 《화도 백귀야행》(1776)에 수록된 우부메(姑獲鳥·産女) 목판화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '우부메(産女)는 출산 중 목숨을 잃은 임산부의 원혼이 변한 일본의 요괴·유령이다.',
            '허리 아래가 피에 젖은 창백한 여인의 모습으로 아기를 품에 안고 비 오는 밤 강가·다리·갈림길에 나타나, 행인에게 아기를 안아 달라 건넨 뒤 바위처럼 무겁게 만들어 짓누른다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '12세기 설화집 《곤자쿠모노가타리슈》에서 무사 우라베노 스에타케가 강가에서 우부메와 마주친 이야기가 대표적이다. 여인이 아기를 돌려달라고 요구했으나 스에타케가 거절하자, 품에 안고 있던 아기가 나뭇잎 다발로 변했다. 에도 시대에는 중국의 새 요괴 ‘고획조(姑獲鳥)’ 한자를 빌려 표기하기도 했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '에도 시대 괴담집 《고콘 햐쿠모노가타리 효반》에서는 출산 중 숨진 여인의 집착이 원혼이 되어, 허리 아래가 피에 젖은 모습으로 “태어나라(오바레우)”며 떠돈다고 기록했다.',
            '지나가는 행인에게 “잠시 아기를 안아 달라”고 부탁한 뒤 모습을 감추면, 받아 든 아기가 점점 버티기 힘들 만큼 무거워져 결국 커다란 바위나 돌덩이로 변한다. 일부 지역 전승에는 끝까지 버텨 낸 이에게 괴력을 주었다는 일화(세수 후 수건을 짜자 조각으로 찢어졌다는 등)도 섞여 있으나, 핵심은 타인의 선의를 짓누르는 원혼의 무게와 바위·나뭇잎으로 드러나는 가짜 핏덩이의 정체다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '교고쿠 나쓰히코의 소설 《우부메의 여름》을 비롯해 일본 괴담 문학과 게임에서 모성과 원한이 얽힌 대표 요괴로 변주된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Ubume', url: 'https://en.wikipedia.org/wiki/Ubume' },
        { label: 'Wikimedia Commons — SekienUbume.jpg', url: 'https://commons.wikimedia.org/wiki/File:SekienUbume.jpg' }
      ]
    }
  },
  {
    "id": "umibozu",
    "no": 243,
    "nameKo": "우미보즈",
    "nameEn": "UMIBOZU",
    "nameOrig": "Umibozu / 海坊主",
    "aliases": [
      "바다중",
      "해방주"
    ],
    "region": "east-asia",
    "regionLabel": "JAPAN",
    "caseType": "entity",
    "tags": [
      "일본",
      "수생",
      "거인"
    ],
    "summary": "잔잔하던 밤바다에서 갑자기 솟아올라 거대한 민머리 검은 형체로 배를 뒤집는 일본 항해 민속의 바다 거인.",
    "culture": [
      "일본 민속"
    ],
    "origin": {
      "firstRecorded": "에도 시대 항해 기담 및 우타가와 구니요시 《도카이도 오십삼대》(1845)",
      "culture": "일본 연안 어민 항해 금기·익사자 원혼 민속",
      "spread": "일본 연안 전역",
      "certainty": "confirmed"
    },
    "relations": [],
    "relatedIds": [],
    "ready": true,
    "red": {
      "image": "media/red/umibozu.webp",
      "epigraph": "달라고 하는 건 멀쩡한 그릇이 아니다.",
      "paragraphs": [
        "파손 부위 없이 기관실과 선창만 해수로 가득 찬 채 인양된 어선의 선교 기록이다. 파도 없는 수면 위로 뱃전보다 높은 검은 민머리 형체가 솟은 6초 뒤, 선원 한 명이 뱃전 밖으로 양동이를 던지는 동작이 찍혀 있었다.",
        "밑바닥이 온전한 통을 건넨 이유를 물을 사람은 배에 남지 않았다."
      ]
    },
    "blue": {
      "image": "media/blue/umibozu.webp",
      "caption": "우타가와 구니요시 《도카이도 오십삼대》(1845) 〈구와나 — 뱃사람 도쿠소와 바다 괴물(우미보즈)〉 우키요에 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "우미보즈(海坊主)는 잔잔하던 밤바다에서 갑자기 솟아올라 배를 뒤집는 일본 근해 항해 민속의 바다 거인 요괴다.",
            "삭발한 승려의 머리처럼 둥글고 매끈한 칠흑 같은 거구 형상으로 묘사되며, 뱃사람에게 물 퍼낼 국자나 통을 요구해 멀쩡한 통을 받으면 바닷물을 퍼 담아 배를 침몰시킨다고 전해진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "바다에 빠져 죽어 제사를 받지 못한 승려나 어부들의 원혼이 모인 존재, 혹은 거대 해양 생물·해상 기상 착시가 민속화된 것으로 해석된다. 에도 시대 우키요에와 괴담집에 널리 실렸다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "우미보즈가 “물 퍼낼 국자(또는 통)를 달라”고 요구할 때 멀쩡한 통을 주면 그걸로 바닷물을 배에 퍼 담아 침몰시키므로, 반드시 밑바닥을 뚫은 통을 건네야 살아남는다는 대처법이 전해진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "일본 애니메이션 《모노노케》, 《원피스》, 게임 《인왕》 등에서 심해의 거대한 검은 괴수로 자주 차용된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Umibōzu",
          "url": "https://en.wikipedia.org/wiki/Umib%C5%8Dzu"
        },
        {
          "label": "Wikimedia Commons — Kuwana Umibozu by Kuniyoshi",
          "url": "https://commons.wikimedia.org/wiki/File:Kuwana_-_The_sailor_Tokuso_and_the_sea_monster.jpg"
        }
      ]
    },
    "hidden": false
  },
  {
    id: 'kamaitachi',
    no: 244,
    nameKo: '카마이타치',
    nameEn: 'KAMAITACHI',
    nameOrig: 'Kamaitachi / 鎌鼬',
    aliases: ['낫족제비', '궁기풍'],
    region: 'east-asia',
    regionLabel: 'JAPAN',
    caseType: 'entity',
    tags: ['일본', '괴수', '괴담'],
    summary: '겨울 회오리바람을 타고 나타나 날카로운 낫 같은 발톱으로 행인의 피부를 피 한 방울 없이 베고 사라지는 일본의 족제비 요괴.',
    culture: ['일본 민속'],
    origin: {
      firstRecorded: '도리야마 세키엔 《화도 백귀야행》(1776) 및 에도 시대 신에쓰·호쿠리쿠 지방 기담',
      culture: '일본 설국(雪國) 회오리바람·동상 열상 민속',
      spread: '일본 주부·호쿠리쿠·도호쿠 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/kamaitachi.webp',
      epigraph: '찬 회오리가 스친 뒤엔 피도 통증도 없이 살만 갈라졌다.',
      paragraphs: [
        '폭설이 몰아친 산간 주택 현관 앞 눈길에서 보행자 바로 앞을 작은 눈 회오리가 스쳐 지나갔다. 눈보라 틈에 포착된 것은 양 앞발 끝에 쇠낫처럼 길고 휘어진 발톱을 치켜든 길쭉한 족제비였다.',
        '보행자는 그 자리에서 바지와 정강이가 면도날로 그은 듯 12센티미터나 갈라졌으나, 병원에 도착할 때까지 피가 단 한 방울도 흐르지 않았다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:SekienKamaitachi.jpg (Public domain)
      image: 'media/blue/kamaitachi.webp',
      caption: '도리야마 세키엔 《화도 백귀야행》(1776)에 수록된 카마이타치(窮奇·鎌鼬) 목판화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '카마이타치(鎌鼬)는 겨울 회오리바람 속에 숨어 다니며 행인의 피부를 베고 사라지는 일본의 족제비 요괴다.',
            '앞발이나 꼬리에 날카로운 낫 모양 발톱·칼날을 지닌 족제비 형상으로 묘사되며, 피 한 방울과 통증조차 느끼지 못할 만큼 순식간에 다리나 팔을 베고 약을 발라 두고 사라진다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '본래 ‘구마에타치(構え太刀, 칼을 겨눔)’에서 변한 말이라는 설과, 낫(鎌)을 든 족제비(鼬)라는 뜻에서 비롯되었다는 설이 있다. 도리야마 세키엔이 《화도 백귀야행》에서 족제비 형상으로 그려 도상이 굳어졌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '기후·니가타 등 설국 지방에서는 세 마리가 짝을 지어 첫째가 넘어뜨리고, 둘째가 낫으로 베며, 셋째가 약을 발라 피가 나지 않게 한다는 구전이 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '일본 만화·게임에서 바람 칼날을 날리는 고속 족제비 요괴나 진공 칼날 기술의 이름으로 널리 쓰인다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Kamaitachi', url: 'https://en.wikipedia.org/wiki/Kamaitachi' },
        { label: 'Wikimedia Commons — SekienKamaitachi.jpg', url: 'https://commons.wikimedia.org/wiki/File:SekienKamaitachi.jpg' }
      ]
    }
  },
  {
    id: 'nure-onna',
    no: 245,
    nameKo: '누레온나',
    nameEn: 'NURE-ONNA',
    nameOrig: 'Nure-Onna / 濡女',
    aliases: ['젖은 여자', '이소온나'],
    region: 'east-asia',
    regionLabel: 'JAPAN',
    caseType: 'entity',
    tags: ['일본', '수생', '괴수'],
    summary: '젖은 긴 머리를 늘어뜨린 여인의 머리에 거대한 뱀의 몸을 지니고 물가에서 사람의 피를 빨아먹는 일본의 수생 요괴.',
    culture: ['일본 민속'],
    origin: {
      firstRecorded: '사와키 스우시 《백괴도권》(1737) 및 규슈·서일본 연안 어민 전승',
      culture: '일본 서부 연안·강변 수생 요괴 민속',
      spread: '일본 규슈·시코쿠·혼슈 연안',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/nure-onna.webp',
      epigraph: '물가 여인의 목 아래엔 검은 비늘이 똬리를 틀고 있었다.',
      paragraphs: [
        '태풍 주의보가 내려진 밤 방파제 끝단 감시 카메라가 빗줄기 너머 갯바위 위의 인영을 잡았다. 바닷물에 흠뻑 젖은 긴 검은 머리를 바위 위로 늘어뜨린 여인의 목 아래로, 팔다리 대신 굵은 검은 뱀 몸통이 갯바위 세 개를 가로질러 감고 있었다.',
        '파도가 한 차례 덮치고 시야가 열렸을 때 바위 위에는 비린 점액질과 긴 검은 머리카락 뭉치만 얽혀 남아 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Suushi_Nure-onna.jpg (Public domain)
      image: 'media/blue/nure-onna.webp',
      caption: '사와키 스우시 《백괴도권》(1737)에 그려진 누레온나(濡女) — 여인의 머리와 긴 뱀의 몸을 지닌 수생 요괴 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '누레온나(濡女)는 강가나 바닷가에 나타나 지나가는 이의 피를 빨아먹는 일본의 수생 요괴다.',
            '물에 젖은 긴 흑발을 늘어뜨린 창백한 여인의 머리에 갈라진 붉은 혀, 그리고 거대한 뱀의 몸통이 결합된 반인반사 형상으로 묘사되며, 우부메처럼 아기를 건네 움직임을 묶어 두고 피를 빤다고도 전한다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '1737년 《백괴도권》에 여인 머리와 뱀 몸체, 갈라진 붉은 혀를 지닌 모습으로 그려져 대표 도상이 확립되었다. 규슈 지방에서는 ‘이소온나(磯女)’와 같은 계보로 전승된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '때로는 우부메처럼 아기를 안아 달라고 건넨 뒤 행인이 움직이지 못하게 묶어 두고 긴 혀로 피를 빤다고 하며, 우시오니(牛鬼)와 짝을 지어 해변에서 사람을 사냥한다는 이야기도 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '게임 《인왕 2》와 일본 괴담 만화에서 물가에서 매복하는 뱀 하반신 요괴로 자주 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Nure-onna', url: 'https://en.wikipedia.org/wiki/Nure-onna' },
        { label: 'Wikimedia Commons — Suushi Nure-onna.jpg', url: 'https://commons.wikimedia.org/wiki/File:Suushi_Nure-onna.jpg' }
      ]
    }
  },
  {
    id: 'baku',
    no: 246,
    nameKo: '바쿠',
    nameEn: 'BAKU',
    nameOrig: 'Baku / 貘',
    aliases: ['식몽수', '맥'],
    region: 'east-asia',
    regionLabel: 'EAST ASIA',
    caseType: 'entity',
    tags: ['일본', '중국', '키메라'],
    summary: '코끼리 코와 곰 몸통, 코뿔소 눈, 소 꼬리를 지니고 잠든 사람의 악몽을 먹어 치운다는 동아시아의 환수.',
    culture: ['일본 민속', '중국 신화'],
    origin: {
      firstRecorded: '중국 《이아(爾雅)》·당대 백거이 〈맥병찬〉 및 일본 무로마치·에도 시대 부적·호쿠사이 판화',
      culture: '중국 고대 맥(貘) 전승이 일본에서 식몽(食夢) 신수로 발전',
      spread: '중국·일본·한국 동아시아 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/baku.webp',
      epigraph: '배고픈 밤에 자꾸 부르면 좋은 꿈마저 함께 삼켜진다.',
      paragraphs: [
        '석 달째 같은 악몽에 시달리던 환자가 베갯잇에 붓글씨를 써 넣고 잠든 다음 날 남긴 자필 일기다. “새벽녘 방 안에 젖은 풀 냄새가 번지더니, 코끼리처럼 긴 코를 드리운 곰 체구의 짐승이 내 이마 위로 숨을 들이마셨다.”',
        '그날 이후 악몽은 완전히 끊겼으나, 일기를 쓴 이는 아침 식탁에 마주 앉은 가족의 이름과 얼굴을 단 하나도 기억해 내지 못했다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Baku_by_Katsushika_Hokusai.jpg (Public domain)
      image: 'media/blue/baku.webp',
      caption: '가쓰시카 호쿠사이 목판화 〈바쿠(貘)〉 — 코끼리 코와 맹수 발톱, 소 꼬리를 지닌 식몽수 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '바쿠(貘, 맥)는 잠든 사람의 악몽을 먹어 치워 액운을 없애 준다는 동아시아의 상서로운 환수다.',
            '곰의 몸통에 코끼리의 긴 코, 코뿔소의 눈, 소의 꼬리, 호랑이의 다리를 합친 기이한 합성 수호수로 그려지며, 나쁜 꿈을 꾸고 바쿠에게 바치면 현실의 화를 막아 준다고 믿어졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 중국 문헌 《이아》와 《본초강목》에서는 쇠와 구리를 먹는 짐승(혹은 실존 동물 말레이맥·판다)으로 기록되었으나, 당대 이후 사기를 물리치는 벽사수로 여겨졌고 일본 에도 시대에 ‘악몽을 먹는 짐승’으로 독자 발전했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '일본에서는 나쁜 꿈을 꾸고 깨어나면 “바쿠에게 이 꿈을 바칩니다”라고 세 번 외워 악몽이 현실이 되지 않게 막았으며, 베개에 ‘貘’ 자를 써 넣는 풍습이 널리 퍼졌다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '《포켓몬스터》의 슬리프·몽나, 애니메이션 《파프리카》 등 꿈과 수면을 다루는 현대 작품의 원형 모티프로 널리 쓰인다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Baku (mythology)', url: 'https://en.wikipedia.org/wiki/Baku_(mythology)' },
        { label: 'Wikimedia Commons — Baku by Katsushika Hokusai', url: 'https://commons.wikimedia.org/wiki/File:Baku_by_Katsushika_Hokusai.jpg' }
      ]
    }
  },
  {
    id: 'nekomata',
    no: 247,
    nameKo: '네코마타',
    nameEn: 'NEKOMATA',
    nameOrig: 'Nekomata / 猫又',
    aliases: ['두꼬리 고양이', '묘우'],
    region: 'east-asia',
    regionLabel: 'JAPAN',
    caseType: 'entity',
    tags: ['일본', '괴수', '변신'],
    summary: '오래 묵은 고양이가 꼬리가 두 갈래로 갈라지며 두 발로 서서 사람의 말을 하고 시신을 조종한다는 일본의 고양이 요괴.',
    culture: ['일본 민속'],
    origin: {
      firstRecorded: '후지와라노 데이카 《명월기(明月記)》(1233) 및 사와키 스우시 《백괴도권》(1737)',
      culture: '일본 가마쿠라·에도 시대 고양이 요괴 민속',
      spread: '일본 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/nekomata.webp',
      epigraph: '꼬리가 갈라지자 밤마다 낯익은 목소리가 들렸다.',
      paragraphs: [
      '단독 주택 현관 보안 카메라에 자정 직후 찍힌 11초 영상이다. 중형견 크기의 얼룩 고양이가 뒷발만으로 서서 앞발로 손잡이를 돌렸고, 등 뒤로는 정확히 두 갈래로 갈라진 긴 꼬리가 좌우로 흔들렸다.',
      '위층 창을 열자 입이 벌어지며 집주인 목소리를 똑같이 흉내 냈고, 다음 날 집 안의 늙은 고양이는 사라져 있었다.'
    ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Suushi_Nekomata.jpg (Public domain)
      image: 'media/blue/nekomata.webp',
      caption: '사와키 스우시 《백괴도권》(1737)에 묘사된 네코마타(猫また) — 기모노를 입고 샤미센을 타는 두 꼬리 고양이 요괴 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '네코마타(猫又)는 일본 전승에서 산속에 사는 사나운 거대 고양이 또는 오래 기른 집고양이가 요력을 얻어 변한 고양이 요괴다.',
            '꼬리가 두 갈래로 갈라진 것이 가장 뚜렷한 특징이며, 뒷다리로 두 발 서기를 하고 사람의 말을 하거나 불덩이를 부리고 죽은 사람의 시신을 조종해 춤추게 한다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '1233년 공경 후지와라노 데이카의 일기 《명월기》에 산속의 ‘네코마타’가 사람을 잡아먹었다는 기록이 최초이며, 요시다 겐코의 《쓰레즈레구사》에도 등장한다. 에도 시대 이후 집고양이 변이형과 샤미센을 타는 기모노 도상이 정착했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '인간으로 둔갑하거나 불덩이를 일으키고, 죽은 사람의 시신을 조종해 춤추게 한다는 이야기가 에도 괴담집 곳곳에 실려 있다. 이 때문에 오래 키운 고양이를 경계하는 민속이 생겼다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '《이누야샤》, 《요괴워치》, 《여신전생》 시리즈 등 일본 만화·게임에서 가장 친숙한 요괴 캐릭터 중 하나로 변주된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Nekomata', url: 'https://en.wikipedia.org/wiki/Nekomata' },
        { label: 'Wikimedia Commons — Suushi Nekomata.jpg', url: 'https://commons.wikimedia.org/wiki/File:Suushi_Nekomata.jpg' }
      ]
    }
  },
  {
    id: 'tsuchigumo',
    no: 248,
    nameKo: '쓰치구모',
    nameEn: 'TSUCHIGUMO',
    nameOrig: 'Tsuchigumo / 土蜘蛛',
    aliases: ['땅거미 요괴', '토지주'],
    region: 'east-asia',
    regionLabel: 'JAPAN',
    caseType: 'entity',
    tags: ['일본', '괴수'],
    summary: '고대 일본의 토착 세력을 가리키던 말에서 유래해, 거대한 거미 괴수로 변해 사람들을 실로 감아 삼킨다는 일본 전승의 요괴.',
    culture: ['일본 민속'],
    origin: {
      firstRecorded: '《고사기》·《일본서기》(토착민 기록) 및 《쓰치구모조시》(14세기 에마키)·구니요시 우키요에',
      culture: '일본 고대 토착민 전승이 중세 거대 거미 요괴 설화로 발전',
      spread: '일본 교토·야마토·규슈 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/tsuchigumo.webp',
      epigraph: '흰 실을 끊는 순간 어둠 전체가 여덟 다리로 내려앉았다.',
      paragraphs: [
        '폐쇄된 산악 채석장 동굴로 들어간 탐사대원의 헬멧 액션캠이 붕괴 직전 회수됐다. 헤드랜턴 불빛이 천장 암반을 비추자, 바위인 줄 알았던 거대한 줄무늬 덩어리가 굵은 털 덮인 다리 여덟 개를 펼치며 벽면을 타고 내려왔다.',
        '카메라가 바닥에 떨어진 뒤 렌즈 위로 팔뚝 굵기의 끈적한 흰 실타래가 순식간에 뒤덮였고, 대원 두 명의 구조 신호는 그 자리에서 멎었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Kuniyoshi_Utagawa,_Minamoto_Yorimitsu_also_known_as_Raiko.jpg (Public domain)
      image: 'media/blue/tsuchigumo.webp',
      caption: '우타가와 구니요시 우키요에 〈미나모토노 요리미쓰(라이코)와 쓰치구모〉 — 거대한 거미 요괴를 베는 고전 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '쓰치구모(土蜘蛛)는 고대 일본의 토착 세력을 가리키던 말에서 유래해, 에도·중세 설화에서 산과 동굴에 숨어 사는 괴수 거미로 정착한 요괴다.',
            '거대한 거미의 모습이나 승려·무사 등으로 둔갑해 나타나며, 병상에 누운 무사를 습격하고 수천 가닥의 거미줄로 먹잇감을 휘감아 삼키는 존재로 묘사됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《고사기》·《일본서기》에서 ‘쓰치구모’는 원래 야마토 조정에 복속하지 않던 지방의 토착 동굴 거주 세력을 낮춰 부르던 말이었다. 그러나 헤이안·가마쿠라 시대를 거치며 ‘땅거미’라는 한자 뜻대로 거대한 요괴 거미로 재해석되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《헤이케모노가타리》와 노(能) 연극에서는 무장 미나모토노 요리미쓰가 병상에 누워 있을 때 승려로 변장한 쓰치구모가 습격하자 명검 히자마루로 베어 핏자국을 쫓아가 굴 속의 거대 거미를 퇴치한 이야기가 가장 유명하다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '가부키와 우키요에를 거쳐 현대 일본 게임·애니메이션에서 대표적 거대 거미 보스 요괴로 꾸준히 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Tsuchigumo', url: 'https://en.wikipedia.org/wiki/Tsuchigumo' },
        { label: 'Wikimedia Commons — Kuniyoshi Minamoto Yorimitsu and Tsuchigumo', url: 'https://commons.wikimedia.org/wiki/File:Kuniyoshi_Utagawa,_Minamoto_Yorimitsu_also_known_as_Raiko.jpg' }
      ]
    }
  },
  {
    "id": "wanyuudo",
    "no": 249,
    "nameKo": "와뉴도",
    "nameEn": "WANYUUDO",
    "nameOrig": "Wanyuudo / 輪入道",
    "aliases": [
      "윤입도",
      "불수레바퀴 요괴"
    ],
    "region": "east-asia",
    "regionLabel": "JAPAN",
    "caseType": "entity",
    "tags": [
      "일본",
      "정령",
      "괴담"
    ],
    "summary": "불타는 우차 바퀴 한가운데 거대한 승려의 얼굴이 박힌 채 밤거리를 굴러다니며 바라본 이의 영혼을 빼앗는 일본 요괴.",
    "culture": [
      "일본 민속"
    ],
    "origin": {
      "firstRecorded": "《쇼코쿠 햐쿠모노가타리》(1677) 및 도리야마 세키엔 《금석화도속백귀》(1779)",
      "culture": "일본 에도 시대 교토 괴담·지옥 화차 전승",
      "spread": "일본 교토 및 전국",
      "certainty": "confirmed"
    },
    "relations": [],
    "relatedIds": [],
    "ready": true,
    "red": {
      "image": "media/red/wanyuudo.webp",
      "epigraph": "밤길에서 바퀴 구르는 소리가 나면 창을 닫아라.",
      "paragraphs": [
        "심야 목조 골목 방범 카메라에 주황빛 잔상이 스쳤다. 처마를 스칠 만큼 큰 불타는 나무 수레바퀴가 비스듬히 굴러갔고, 바퀴살 틈새에 비친 민머리 얼굴이 카메라 방향을 짧게 훑고 지나갔다.",
        "소리를 듣고 창을 연 주민 한 명은 이튿날까지 의식을 찾지 못했고, 노면 위엔 그을린 바퀴 자국 한 줄만 길게 남았다."
      ]
    },
    "blue": {
      "image": "media/blue/wanyuudo.webp",
      "caption": "도리야마 세키엔 《금석화도속백귀》(1779)에 수록된 와뉴도(輪入道) 목판화 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "와뉴도(輪入道)는 밤마다 거리를 굴러다니며 자신을 바라본 사람의 영혼을 뽑아 가는 일본의 요괴다.",
            "활활 불타는 거대한 우차 바퀴 한가운데에 험상궂은 대머리 승려의 얼굴이 통째로 박혀 있는 기괴한 모습으로 묘사되며, 대문에 부적 글귀를 붙여 막는다는 풍습이 전해진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "1677년 괴담집 《쇼코쿠 햐쿠모노가타리》에 교토 히가시노토인 거리에 나타난 괴이로 처음 기록되었고, 1779년 도리야마 세키엔의 《금석화도속백귀》에서 불타는 수레바퀴와 승려 얼굴 도상이 정립되었다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "세키엔의 해설에 따르면 “이곳은 승모(勝母)의 마을”이라 적은 종이를 대문에 붙여 두면 접근하지 못한다고 하며, 몰래 훔쳐본 여인에게 “나를 볼 바엔 네 아이를 보라”고 외친 뒤 아이의 다리를 뜯어 갔다는 전승도 전해진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "애니메이션 《지옥소녀》와 게임 《인왕》·《요괴워치》 등에서 불타는 바퀴 요괴로 자주 등장한다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Wanyūdō",
          "url": "https://en.wikipedia.org/wiki/Wany%C5%ABd%C5%8D"
        },
        {
          "label": "Wikimedia Commons — SekienWanyudo.jpg",
          "url": "https://commons.wikimedia.org/wiki/File:SekienWanyudo.jpg"
        }
      ]
    },
    "hidden": false
  },
  {
    id: 'amabie',
    no: 250,
    nameKo: '아마비에',
    nameEn: 'AMABIE',
    nameOrig: 'Amabie / アマビエ',
    aliases: ['아마비코', '예언반어인'],
    region: 'east-asia',
    regionLabel: 'JAPAN',
    caseType: 'entity',
    tags: ['일본', '수생', '정령'],
    summary: '긴 머리와 새 부리, 비늘 몸통과 세 갈래 지느러미를 지니고 빛나는 바다에서 나타나 역병과 풍년을 예언한 일본의 반어 요괴.',
    culture: ['일본 민속'],
    origin: {
      firstRecorded: '1846년(고카 3년) 히고국 가와라반 목판 인쇄물(교토대학 부속도서관 소장)',
      culture: '일본 에도 말기 예언수·벽사 가와라반 민속',
      spread: '일본 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/amabie.webp',
      epigraph: '내 모습을 그려 보이라는 말 끝에 바다가 식었다.',
      paragraphs: [
      '임시 병동이 세워진 항구 방파제에서 야간 낚시객이 남긴 저화질 사진이다. 녹색 인광이 번진 파도 위로 마름모 눈과 부리, 비늘 몸통과 세 갈래 지느러미 발을 한 반어 형체가 수직으로 서 있었다.',
      '사진을 공유한 부두 작업자들 사이에서 발열 신고가 급감했으나, 방역 기록엔 해수 오염에 따른 일시 착시로만 남았다.'
    ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Higo_Amabie.jpg (Public domain)
      image: 'media/blue/amabie.webp',
      caption: '1846년(고카 3년) 히고국 가와라반 목판화 〈아마비에(アマビエ)〉 — 교토대학 부속도서관 소장 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '아마비에(アマビエ)는 에도 시대 말기 히고국(구마모토) 앞바다에 나타나 역병과 풍년을 예언했다는 일본의 반어 요괴다.',
            '허리까지 내려오는 긴 머리카락과 새처럼 뾰족한 부리, 반짝이는 비늘로 덮인 몸통에 세 갈래 지느러미 다리를 지녔으며, 자신의 모습을 그려 전하면 역병을 물리친다고 말했다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '1846년 4월 발행된 가와라반(에도 시대 목판 신문)에 관리가 밤마다 빛나는 바다를 조사하러 나갔다가 마주친 존재로 처음 기록되었다. 동시기 유행하던 원숭이형 예언 요괴 ‘아마비코(アマビコ)’의 오기에서 비롯되었다는 학설이 유력하다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '아마비에는 관리에게 “앞으로 6년간 풍년이 들 것이나 역병이 유행할 것이니, 내 모습을 그려 사람들에게 보여 주라”고 말한 뒤 바다로 사라졌다고 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '2020년 코로나19 팬데믹 당시 일본 후생노동성 캠페인과 SNS를 통해 역병 퇴치 부적 캐릭터로 세계적인 재조명을 받았다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Amabie', url: 'https://en.wikipedia.org/wiki/Amabie' },
        { label: 'Kyoto University Rare Materials Digital Archive — Higo Amabie', url: 'https://rmda.kulib.kyoto-u.ac.jp/item/rb00000122' }
      ]
    }
  },
  {
    "id": "futakuchi-onna",
    "no": 251,
    "nameKo": "후타쿠치온나",
    "nameEn": "FUTAKUCHI-ONNA",
    "nameOrig": "Futakuchi-Onna / 二口女",
    "aliases": [
      "두입녀",
      "이구녀"
    ],
    "region": "east-asia",
    "regionLabel": "JAPAN",
    "caseType": "entity",
    "tags": [
      "일본",
      "괴수",
      "괴담"
    ],
    "summary": "평소에는 음식을 거의 먹지 않으나 뒤통수 머리카락 속에 숨겨진 두 번째 입으로 머리카락을 촉수처럼 뻗어 음식을 삼키는 일본 요괴.",
    "culture": [
      "일본 민속"
    ],
    "origin": {
      "firstRecorded": "다케하라 슌센 《에혼 햐쿠모노가타리(絵本百物語)》(1841)",
      "culture": "일본 에도 시대 괴담·인과응보 요괴 문헌",
      "spread": "일본 전역",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "ohaguro-bettari",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "비정상적인 입의 과장과 기괴한 안면 변형 공포를 공유하는 《에혼 햐쿠모노가타리》 동시대 요괴"
      }
    ],
    "relatedIds": [
      "ohaguro-bettari"
    ],
    "ready": true,
    "red": {
      "image": "media/red/futakuchi-onna.webp",
      "epigraph": "아내가 굶는데도 쌀독은 하룻밤에 바닥을 드러냈다.",
      "paragraphs": [
        "식탁 앞에 등을 돌리고 앉은 여인이 밥 한 숟갈을 뜨는 동안, 뒤통수 쪽 머리카락이 뱀처럼 여러 가닥으로 갈라져 찬장 위 주먹밥을 하나씩 집어 뒷머리로 밀어 넣었다.",
        "주방 천장 홈캠을 돌려 본 남편은 머리카락 사이 두개골 뒤편에서 고개가 천장 홈캠 쪽으로 비스듬히 젖혀지며 치열을 드러낸 두 번째 입이 쩍 벌어지는 찰나 재생을 멈췄다."
      ]
    },
    "blue": {
      "image": "media/blue/futakuchi-onna.webp",
      "caption": "다케하라 슌센 《에혼 햐쿠모노가타리》(1841)에 수록된 후타쿠치온나(二口女) 목판화 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "후타쿠치온나(二口女)는 겉보기에는 평범한 여인이지만 뒤통수 머리카락 속에 두 번째 입을 숨긴 일본의 요괴다.",
            "사람 앞에서는 음식을 거의 먹지 않다가 혼자 있을 때 뒤통수 아래에 숨겨진 거대한 입이 비명을 지르면, 긴 머리카락을 촉수처럼 움직여 음식을 집어 삼킨다고 묘사된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "1841년 간행된 《에혼 햐쿠모노가타리》에 처음 도상과 함께 수록되었다. 의붓딸을 굶겨 죽인 계모가 그 업보로 뒤통수에 입이 돋아났다는 인과응보담, 또는 밥을 안 먹는 아내만 찾던 구두쇠 남자의 민담(‘밥 안 먹는 아내’)과 결합해 널리 알려졌다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "뒤통수의 입은 음식을 주지 않으면 끔찍한 비명을 지르거나 여인을 괴롭히며, 남들 앞에서는 얌전하다가 혼자 있을 때 머리카락을 뻗어 엄청난 양의 음식을 먹어 치운다고 전해진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "《포켓몬스터》의 입치트와 공포 만화·게임에서 뒤통수의 입과 살아 움직이는 머리카락 모티프로 널리 차용된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Futakuchi-onna",
          "url": "https://en.wikipedia.org/wiki/Futakuchi-onna"
        },
        {
          "label": "Wikimedia Commons — Futakuchi-onna.jpg",
          "url": "https://commons.wikimedia.org/wiki/File:Futakuchi-onna.jpg"
        }
      ]
    }
  },
  {
    id: 'hitotsume-kozo',
    no: 252,
    nameKo: '히토쓰메코조',
    nameEn: 'HITOTSUME-KOZO',
    nameOrig: 'Hitotsume-Kozo / 一つ目小僧',
    aliases: ['외눈박이 동자', '일목소승'],
    region: 'east-asia',
    regionLabel: 'JAPAN',
    caseType: 'entity',
    tags: ['일본', '정령', '괴담'],
    summary: '삭발한 어린 승려의 모습을 하고 이마 한가운데 거대한 외눈 하나만 달린 채 밤길 행인을 놀라게 하는 일본의 요괴.',
    culture: ['일본 민속'],
    origin: {
      firstRecorded: '기타오 마사요시 《바케모노 차쿠토초》(1788) 및 에도 시대 기뵤시·요괴 카루타',
      culture: '일본 에도 시대 도시 괴담·산신 외눈 민속',
      spread: '일본 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/hitotsume-kozo.webp',
      epigraph: '빗속의 어린 중이 고개를 들자 얼굴엔 눈 하나뿐이었다.',
      paragraphs: [
        "비 오는 밤 사찰 진입로 CCTV에 찍힌 장면이다. 젖은 승복을 걸친 민머리 아이가 가로등 아래 서 있다가 행인이 말을 걸자 천천히 고개를 들었다.",
        "얼굴에는 코도 두 눈도 없이 이마 정중앙에 주먹만 한 외눈 하나만 크게 열려 있었다. 행인이 비명을 지르며 뒷걸음질 치자 아이는 초롱불 하나만 남긴 채 어둠으로 사라졌다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Masayoshi_Hitotsume-kozo.jpg (Public domain)
      image: 'media/blue/hitotsume-kozo.webp',
      caption: '기타오 마사요시 《바케모노 차쿠토초》(1788)에 그려진 초롱불을 든 히토쓰메코조(一つ目小僧) 목판화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '히토쓰메코조(一つ目小僧)는 밤길에 불쑥 나타나 행인을 놀라게 하는 일본의 대표적 외눈 요괴다.',
            '삭발한 어린 동자승 모습으로 이마 한가운데 거대한 외눈 하나만 달렸으며, 사람을 직접 해치기보다 깜짝 놀라게 하거나 음력 2월·12월 8일 밤 마을을 돌며 집안 허물을 살핀다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '에도 시대 기뵤시(그림소설)와 《바케모노 차쿠토초》(1788), 《오바케 카루타》 등을 통해 널리 정립되었다. 민속학자 야나기타 구니오는 고대 일본의 외눈 산신 신앙이 영락해 요괴로 변모한 사례로 해석했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '간토 지방에서는 음력 2월 8일과 12월 8일에 히토쓰메코조가 마을을 돌아다니며 집안의 허물을 적는다고 믿어, 눈이 많은 소쿠리를 대문에 걸어 두어 외눈 요괴를 쫓아내는 풍습이 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '《게게게의 키타로》, 《나츠메 우인장》 등 일본 요괴 만화와 게임에서 가장 상징적인 소형 요괴 중 하나로 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Hitotsume-kozō', url: 'https://en.wikipedia.org/wiki/Hitotsume-koz%C5%8D' },
        { label: 'Wikimedia Commons — Masayoshi Hitotsume-kozo.jpg', url: 'https://commons.wikimedia.org/wiki/File:Masayoshi_Hitotsume-kozo.jpg' }
      ]
    }
  },
  {
    id: 'sobek',
    no: 253,
    nameKo: '소베크',
    nameEn: 'SOBEK',
    nameOrig: 'Sobek / Sbk',
    aliases: ['세베크', '수코스', '악어신'],
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '신격', '수생'],
    summary: '나일강의 범람과 풍요, 군사적 위력을 관장하는 고대 이집트의 악어 머리 신.',
    culture: ['고대 이집트 신화'],
    origin: {
      firstRecorded: '고왕국 피라미드 텍스트(기원전 24세기) 및 파이윰·콤 옴보 신전 부조',
      culture: '고대 이집트 나일강·파이윰 악어 숭배 신앙',
      spread: '이집트 파이윰·상하 이집트 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/sobek.webp',
      epigraph: '강물이 넘치기 전 비늘 진 어깨가 수면에 떴다.',
      paragraphs: [
      '수문 점검반이 새벽녘 방류구 아래서 건져 올린 방수 수첩의 마지막 장이다. 침수 직전 수로 계단 위에 두 발로 선 거구가 보였고, 황금빛 관 아래 젖은 악어 머리가 어둠 속을 응시했다.',
      '그 형체가 물 아래로 가라앉은 뒤 사흘째 이어지던 범람 수위가 한 시간 만에 내려앉았으나, 쇠사슬 닻은 이빨 자국과 함께 끊겨 있었다.'
    ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Sovk_(Suchus,_Cronos,_Satrune),_N372.2.jpg (Public domain)
      image: 'media/blue/sobek.webp',
      caption: '장프랑수아 샹폴리옹 《이집트 판테온》 도판 〈소베크(Sovk / Suchus)〉 — 악어 머리에 태양 원반과 깃털 관을 쓰고 앙크와 와스 홀을 든 모습 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '소베크(Sobek)는 나일강의 범람과 풍요, 그리고 파라오의 군사적 위력을 관장하는 고대 이집트의 신이다.',
            '거대한 나일악어 그 자체나 악어 머리를 한 건장한 남성의 형상에 두 개의 높은 깃털과 태양 원반 관을 쓴 모습으로 묘사되며, 포식자의 파괴력과 물을 다스리는 다산의 힘을 동시에 지녔다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고왕국 피라미드 텍스트에 이미 등장하며, 중왕국 제12~13왕조 시기에 파이윰 오아시스를 중심으로 왕실 수호신으로 격상되었다. 그리스어로는 ‘수코스(Suchos)’라 불렸다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '포식자의 파괴력과 강물을 다스리는 풍요의 힘을 동시에 지닌 양면적 신격으로 숭배되었다. 콤 옴보 신전과 크로코딜로폴리스에서는 살아 있는 성스러운 악어를 사육하고 죽으면 미라로 안장했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '《어쌔신 크리드: 오리진》, 《스마이트》, 《유희왕》 등 신화 기반 게임과 대중문화에서 이집트 악어 전사·수호신 원형으로 널리 활용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Sobek', url: 'https://en.wikipedia.org/wiki/Sobek' },
        { label: 'Brooklyn Museum / Commons — Sovk (Panthéon Égyptien)', url: 'https://commons.wikimedia.org/wiki/File:Sovk_(Suchus,_Cronos,_Satrune),_N372.2.jpg' }
      ]
    }
  },
  {
    id: 'wadjet',
    no: 254,
    nameKo: '와제트',
    nameEn: 'WADJET',
    nameOrig: 'Wadjet / Wꜣḏyt',
    aliases: ['우아제트', '우라에우스 여신', '코브라 여신'],
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '신격', '괴수'],
    summary: '파라오의 이마 위 우라에우스 코브라로 똬리를 틀어 왕권을 수호하고 적에게 불길을 뿜는 하이집트의 수호 여신.',
    culture: ['고대 이집트 신화'],
    origin: {
      firstRecorded: '이집트 초기 왕조 부토(Buto) 신앙 및 메트로폴리탄 미술관 청동 소상(제3중간기)',
      culture: '고대 이집트 하이집트 수호·왕권 우라에우스 신앙',
      spread: '하이집트 나일 삼각주 및 이집트 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/wadjet.webp',
      epigraph: '왕관 위의 황금 뱀이 목을 부풀리자 불꽃이 쏟아졌다.',
      paragraphs: [
        '봉인된 사막 왕묘 석실 안에선 불씨 하나 나오지 않았는데도 도굴꾼 둘의 눈꺼풀과 손바닥이 백열에 지져진 듯 검게 타 있었다.',
        '유일하게 살아남은 공범은 황금 왕관 부조를 건드리자마자 어둠에서 목을 부풀린 코브라가 치솟더니 독 대신 흰 불길을 뿜었다고 진술한 뒤 끝내 시력을 되찾지 못했다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Statuette_of_Wadjet_in_the_name_of_Akanosh_son_of_Pediamenopet_MET_35.9.2_EGDP015550.jpg (CC0)
      image: 'media/blue/wadjet.webp',
      caption: '메트로폴리탄 미술관 소장 와제트 청동 소상 — 태양 원반과 우라에우스 코브라를 이마에 얹은 사자 머리 여신 형상 (CC0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '와제트(Wadjet)는 나일 삼각주 부토 지역에서 기원한 하이집트의 수호 여신이다.',
            '똬리를 틀고 목을 세운 이집트 코브라나 태양 원반을 쓴 사자 머리 여신으로 그려지며, 파라오의 왕관 정면에서 적에게 불길과 독을 뿜어 왕권을 수호하는 우라에우스(Uraeus)의 주체로 숭배됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이름은 ‘파피루스 빛깔의 녹색 여인’을 뜻한다. 나일 삼각주의 고대 도시 부토(페르-와제트)에서 기원해, 상이집트의 독수리 여신 네크베트와 함께 통일 이집트 왕권을 상징하는 ‘두 여인(네브티)’을 이루었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '파라오의 왕관 정면에 장식된 우라에우스(Uraeus)로서 왕의 적에게 불길과 독을 뿜어 물리친다고 믿어졌으며, ‘라의 눈’으로서 태양신을 수호하는 역할도 맡았다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '파라오 왕관의 코브라 장식과 ‘호루스의 눈(우자트)’ 모티프를 통해 고대 이집트 배경의 영화와 게임 전반에 상징적으로 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Wadjet', url: 'https://en.wikipedia.org/wiki/Wadjet' },
        { label: 'The Met Museum — Statuette of Wadjet (35.9.2)', url: 'https://www.metmuseum.org/art/collection/search/544880' }
      ]
    }
  },
  {
    id: 'heqet',
    no: 255,
    nameKo: '헤케트',
    nameEn: 'HEQET',
    nameOrig: 'Heqet / Ḥqt',
    aliases: ['헤카트', '개구리 여신'],
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '신격', '수생'],
    summary: '나일강 범람기에 무수히 태어나는 개구리의 형상으로 출산과 부활, 새 생명의 숨결을 관장하는 고대 이집트 여신.',
    culture: ['고대 이집트 신화'],
    origin: {
      firstRecorded: '선왕조~제1왕조 석회화 개구리상(기원전 약 2950년) 및 피라미드 텍스트',
      culture: '고대 이집트 나일강 범람·다산·출산 수호 신앙',
      spread: '상하 이집트 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/heqet.webp',
      epigraph: '강둑의 개구리 울음이 일면 산실의 첫숨이 트였다.',
      paragraphs: [
        "신생아 집중치료실 야간 간호 일지에서 잘려 나온 쪽지다. 심정지 경보가 4분째 울리던 인큐베이터 유리에 창문이 모두 닫혔는데도 강물 냄새가 밴 물방울과 작은 물갈퀴 자국이 맺혔다.",
        "경보가 멎고 아기의 첫울음이 터진 뒤, 간호사는 복도 끝 어둠에서 마포를 두른 커다란 개구리 머리의 직립 여인이 문턱 너머로 돌아서는 뒷모습을 기록했다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Statue_of_Heqat,_the_Frog_Goddess,_about_2950_BC,_Predynastic_Period,_Late_Naqada_III_Period_to_early_Dynasty_1,_travertine_-_Cleveland_Museum_of_Art_-_DSC08796.JPG (CC0)
      image: 'media/blue/heqet.webp',
      caption: '클리블랜드 미술관 소장 헤케트 석회화 개구리 조각상(기원전 약 2950년, 선왕조 말기~제1왕조 초기, CC0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '헤케트(Heqet)는 출산과 다산, 새 생명의 숨결과 부활을 관장하는 고대 이집트의 여신이다.',
            '나일강 범람기에 진흙에서 무수히 태어나는 개구리 그 자체 또는 개구리 머리를 한 여인의 모습으로 표현되며, 도공의 신 크눔이 빚은 인간 형상에 생명의 숨결(앙크)을 불어넣는 역할을 맡았다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '나일강이 해마다 범람한 뒤 물이 빠진 진흙에서 수많은 개구리가 한꺼번에 나타나는 자연 현상이 생명의 탄생과 부활의 상징으로 신격화되었다. 기원전 3000년경 유물에서 이미 개구리 여신상이 확인된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '도공의 신 크눔이 물레로 빚은 인간의 몸에 생명의 숨결(앙크)을 불어넣는 동반자로 그려졌으며, 산모들은 안전한 출산을 빌며 개구리 모양 부적을 몸에 지녔다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '고대 이집트 신화를 다룬 판타지 문학과 게임에서 치유와 소생, 습지 수호의 상징으로 재해석된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Heqet', url: 'https://en.wikipedia.org/wiki/Heqet' },
        { label: 'Cleveland Museum of Art — Statue of Heqat', url: 'https://commons.wikimedia.org/wiki/File:Statue_of_Heqat,_the_Frog_Goddess,_about_2950_BC,_Predynastic_Period,_Late_Naqada_III_Period_to_early_Dynasty_1,_travertine_-_Cleveland_Museum_of_Art_-_DSC08796.JPG' }
      ]
    }
  },
  {
    id: 'maahes',
    no: 256,
    nameKo: '마헤스',
    nameEn: 'MAAHES',
    nameOrig: 'Maahes / Mꜣḥs',
    aliases: ['미호스', '마헤스 사자신'],
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '신격', '괴수'],
    summary: '사자의 머리에 칼을 들고 모래폭풍과 전쟁을 몰고 오며, 무고한 자를 지키고 거짓된 자를 심판하는 고대 이집트의 사자 신.',
    culture: ['고대 이집트 신화'],
    origin: {
      firstRecorded: '신왕국 시대 문헌 및 레온토폴리스·부바스티스 숭배 청동 좌상(베를린 노이에스 박물관)',
      culture: '고대 이집트 전쟁·폭풍·정의의 사자 신앙',
      spread: '하이집트 레온토폴리스·부바스티스 및 누비아',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/maahes.webp',
      epigraph: '열풍 속의 사자는 거짓 맹세한 자의 뒤에서 운다.',
      paragraphs: [
      '시속 90킬로미터의 열풍이 쓸고 간 사막 초소에서 밀수품을 숨긴 차량 세 대만 철판이 예리한 자국에 찢긴 채 버려졌다. 기상 레이더와 무전이 끊긴 그 밤, 투광등 너머로 왕좌에 앉은 듯 꼿꼿한 사자 머리의 검은 윤곽이 4초간 잡혔으나 초소 안에 대피해 있던 인원 누구도 다치지 않았다.'
    ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Thronender_Gott_mit_L%C3%B6wenhaupt,_Mahes.JPG (Public domain)
      image: 'media/blue/maahes.webp',
      caption: '베를린 노이에스 박물관 소장 마헤스(Maahes) 청동 좌상 — 왕좌에 앉은 사자 머리의 전쟁 신 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '마헤스(Maahes, 그리스어 Miysis)는 모래폭풍과 전쟁, 진실의 심판을 관장하는 고대 이집트의 사자 신이다.',
            '사자의 머리를 한 남성의 모습으로 날카로운 칼이나 연꽃·태양 원반을 지니고 나타나며, ‘학살의 주인’으로 불릴 만큼 사납지만 무고한 자를 지키고 혼돈의 뱀 아펩과 싸우는 수호자 역할을 맡았다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이름은 ‘그녀 곁에 진실이 있는 자’ 혹은 ‘붉은 사자’로 풀이되며, 신왕국 시대에 본격적으로 문헌에 등장한다. 사자 여신 바스테트 또는 세크메트의 아들로 여겨졌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '‘학살의 주인’이라 불릴 만큼 사나운 전쟁 신이지만, 본질적으로는 진리(마아트)를 수호하고 무고한 자를 보호하며 어둠의 뱀 아펩과 싸우는 수호자 역할을 맡았다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '고대 이집트·누비아 신화 기반 전략 게임과 판타지 소설에서 폭풍을 부르는 사자 머리 수호전사로 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Maahes', url: 'https://en.wikipedia.org/wiki/Maahes' },
        { label: 'Wikimedia Commons — Thronender Gott mit Löwenhaupt, Mahes', url: 'https://commons.wikimedia.org/wiki/File:Thronender_Gott_mit_L%C3%B6wenhaupt,_Mahes.JPG' }
      ]
    }
  },
  {
    id: 'wepwawet',
    no: 257,
    nameKo: '웨프와웨트',
    nameEn: 'WEPWAWET',
    nameOrig: 'Wepwawet / Wp-wꜣwt',
    aliases: ['우푸아우트', '길을 여는 자'],
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '신격', '괴수'],
    summary: '‘길을 여는 자’라는 이름을 지니고 파라오의 행진과 죽은 자의 저승길 선두에 서는 고대 이집트의 늑대·자칼 신.',
    culture: ['고대 이집트 신화'],
    origin: {
      firstRecorded: '초기 왕조 덴 파라오 상아 명판(기원전 30세기) 및 아시우트(리코폴리스) 숭배 유물',
      culture: '고대 이집트 상이집트 선도·장례·전쟁 신앙',
      spread: '상이집트 아시우트·아비도스 및 이집트 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/wepwawet.webp',
      epigraph: '앞길이 보이지 않거든 회색 늑대의 발자국을 따르라.',
      paragraphs: [
        '“시야가 두 발짝도 안 나오는데 뭘 보고 걸어나오셨습니까?” 모래폭풍 속에 엿새째 고립됐던 지질 조사대가 무사히 걸어 나오자 구조팀부터 믿지 못했다.',
        '대원들이 내민 야간 촬영본에는 모래바람 너머로 창백한 회색 털의 늑대가 네 발로 꼿꼿이 서서 앞장서 걷는 장면이 남아 있었고, 모래 위 발자국 줄기는 아스팔트 도로 경계선 앞에서 뚝 끊겨 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Wepwawet,_664%E2%80%93332_B.C.E.,16.580.168.jpg (No restrictions)
      image: 'media/blue/wepwawet.webp',
      caption: '브루클린 미술관 소장 웨프와웨트 청동 군기 장식(기원전 664~332년) — 받침대 위에 네 발로 선 늑대·자칼 형상 (No restrictions)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '웨프와웨트(Wepwawet)는 이름 그대로 ‘길을 여는 자’라는 뜻을 지닌 고대 이집트의 전쟁·정찰·장례 신이다.',
            '누워 있는 검은 자칼로 그려지는 아누비스와 달리 주로 회색이나 흰색 털의 늑대·자칼이 네 발로 서서 앞을 향하는 모습으로 표현되며, 파라오 행진의 선두와 망자의 저승길을 앞장서 열어 주었다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '상이집트 아시우트(그리스어 리코폴리스, ‘늑대의 도시’)의 수호신으로 기원전 3000년경 제1왕조 유물에서부터 파라오 행렬의 선두 군기(標準) 위에 선 모습으로 등장한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '누워 있는 검은 자칼로 자주 그려지는 아누비스와 달리 웨프와웨트는 주로 네 발로 서서 앞을 향하는 모습으로 표현되며, 전투에서는 왕의 진군로를 열고 사후 세계에서는 망자의 영혼을 두아트로 인도했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '이집트 신화 문학과 게임에서 아누비스와 대비되는 선구자·길잡이 늑대 신격으로 다뤄진다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Wepwawet', url: 'https://en.wikipedia.org/wiki/Wepwawet' },
        { label: 'Brooklyn Museum — Wepwawet (16.580.168)', url: 'https://www.brooklynmuseum.org/opencollection/objects/3552' }
      ]
    }
  },
  {
    id: 'khnum',
    no: 258,
    nameKo: '크눔',
    nameEn: 'KHNUM',
    nameOrig: 'Khnum / H̱nmw',
    aliases: ['크누무', '크누피스', '숫양 머리 도공신'],
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '신격', '수생'],
    summary: '나일강 상류의 원천을 다스리며 강바닥 진흙을 도공의 물레 위에 올려 인간과 영혼(카)을 빚어내는 고대 이집트의 숫양 머리 창조신.',
    culture: ['고대 이집트 신화'],
    origin: {
      firstRecorded: '고왕국 피라미드 텍스트 및 엘레판티네·에스나·덴데라 신전 부조',
      culture: '고대 이집트 나일강 원천·도공 창조 신앙',
      spread: '상이집트 엘레판티네·에스나 및 이집트 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/khnum.webp',
      epigraph: '물레가 멈췄는데도 젖은 흙이 스스로 돌아가고 있었다.',
      paragraphs: [
        '폭우가 물러간 대하 상류 진흙톱 위엔 아직 불에 굽지도 않은 강진흙이 제 혼자 소용돌이치며 사람의 상반신 꼴로 솟아 있었다.',
        '수문지기가 수면 위에 어른거리는 거대한 숫양 뿔 그림자를 피해 조심스레 손을 얹자, 차가워야 할 젖은 흙덩어리가 사람 체온처럼 훈훈한 채 안쪽에서 규칙적인 박동까지 울리고 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:26949-_Khnum_makes_man_on_the_potters_wheel.jpg (CC BY-SA 2.0)
      image: 'media/blue/khnum.webp',
      caption: '덴데라 신전 맘미시 부조 〈물레 위에서 인간을 빚는 크눔〉 — 옆으로 뻗은 뿔을 지닌 숫양 머리 신 크눔과 생명을 불어넣는 헤케트 (CC BY-SA 2.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '크눔(Khnum)은 나일강 상류의 원천과 범람을 다스리고 인간과 영혼(카)을 빚어내는 고대 이집트의 창조신이다.',
            '옆으로 길게 꼬인 뿔을 지닌 숫양 머리에 인간의 몸을 한 모습으로 묘사되며, 도공의 물레 위에 강바닥 진흙을 올려 모든 인간의 육신과 쌍둥이 영혼을 빚는 장인의 신으로 숭배되었다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이집트 남단 엘레판티네섬(제1급류)에서 나일강의 수문을 여닫는 신으로 기원해, 이후 에스나와 덴데라 신전에서 우주와 인간을 빚는 보편적 창조신으로 확장되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '신전 부조와 문헌에 따르면 크눔은 모든 아이가 태어나기 전에 강 진흙으로 육신과 그 영혼의 쌍둥이인 ‘카(Ka)’를 물레에서 함께 빚으며, 개구리 여신 헤케트가 여기에 생명의 숨을 불어넣는다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '창조신화와 진흙 인형(골렘) 모티프를 다루는 현대 소설과 신화 게임에서 물레의 창조주로 인용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Khnum', url: 'https://en.wikipedia.org/wiki/Khnum' },
        { label: 'Wikimedia Commons — Khnum makes man on the potters wheel', url: 'https://commons.wikimedia.org/wiki/File:26949-_Khnum_makes_man_on_the_potters_wheel.jpg' }
      ]
    }
  },
  {
    id: 'tutu',
    no: 259,
    nameKo: '투투',
    nameEn: 'TUTU',
    nameOrig: 'Tutu / Twtw',
    aliases: ['티토에스', '스핑크스 수호신'],
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '신격', '키메라'],
    summary: '사자의 몸과 사람의 머리, 뱀의 꼬리와 독수리 날개를 지니고 잠든 이를 악몽과 역병의 악령으로부터 지키는 후기 이집트의 스핑크스 수호신.',
    culture: ['고대 이집트 신화'],
    origin: {
      firstRecorded: '이집트 말기 왕조~그리스-로마 시대 켈리스(Kellis) 신전 및 메트로폴리탄 미술관 석회암 스핑크스상',
      culture: '고대 이집트 후기 민간 수호·벽사 스핑크스 신앙',
      spread: '이집트 다클라 오아시스 및 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/tutu.webp',
      epigraph: '문턱 밖 어둠을 쫓은 밤, 사자 꼬리에 비늘이 번뜩였다.',
      paragraphs: [
        "고열과 가위눌림에 시달리던 오아시스 마을 아이들이 한꺼번에 열이 내린 아침, 바깥 모래언덕에는 재빛 사자 발자국만 밖을 향해 찍혀 있었다.",
        "문틈으로 찍힌 야간 사진에는 갈기 없는 사자 몸 위로 두건 쓴 사람 머리와 접힌 날개, 뱀 꼬리가 흐릿하게 잡혔다. 촌장은 밤새 문지방 밖을 돌며 으르렁거렸으니 잠잠할 것이라 넘겼다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Tutu_MET_DP243467.jpg (CC0)
      image: 'media/blue/tutu.webp',
      caption: '메트로폴리탄 미술관 소장 투투(Tutu) 석회암 스핑크스 조각상 — 사자 몸통, 인간 머리, 코브라 꼬리를 지닌 벽사 수호신 (CC0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '투투(Tutu, 그리스어 Tithoes)는 말기 왕조부터 그리스-로마 시대에 걸쳐 서민들에게 널리 숭배된 고대 이집트의 수호신이다.',
            '걸어가는 사자의 몸에 사람의 머리, 살아 있는 뱀의 꼬리(때로는 독수리 날개와 악어 머리까지 결합)를 지닌 복합 스핑크스 형상으로, 역병과 악몽의 악령들을 통제해 잠든 인간을 지켰다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '말기 왕조부터 그리스-로마 시대에 걸쳐 이집트 전역의 서민층에게 폭넓게 숭배되었으며, 다클라 오아시스의 켈리스(Kellis)에 전용 신전이 남아 있다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '전쟁 여신 네이트의 아들로 여겨졌으며, 세크메트나 바스테트가 보내는 역병과 악몽의 악령들을 거느리고 통제하는 권능을 지녀 잠든 사람을 악령으로부터 지키는 가정 수호신으로 모셔졌다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '복합 키메라 스핑크스 도상의 대표적 역사 사례로 고대 근동·이집트 신화 연구서와 판타지 창작물에서 주목받는다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Tutu (Egyptian god)', url: 'https://en.wikipedia.org/wiki/Tutu_(Egyptian_god)' },
        { label: 'The Met Museum — Sphinx of the god Tutu', url: 'https://commons.wikimedia.org/wiki/File:Tutu_MET_DP243467.jpg' }
      ]
    }
  },
  {
    id: 'mehen',
    no: 260,
    nameKo: '메헨',
    nameEn: 'MEHEN',
    nameOrig: 'Mehen / Mḥn',
    aliases: ['감싸는 뱀', '태양선 수호뱀'],
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '신격', '괴수'],
    summary: '밤의 저승을 항해하는 태양신 라의 방주 주위를 겹겹이 똬리 틀어 감싸며 혼돈의 뱀 아펩으로부터 수호하는 고대 이집트의 거대한 뱀 신.',
    culture: ['고대 이집트 신화'],
    origin: {
      firstRecorded: '중왕국 관 텍스트(Coffin Texts) 및 신왕국 왕가의 계곡 《관문의 서(Book of Gates)》 벽화',
      culture: '고대 이집트 태양선 야간 항해·수호 뱀 신앙',
      spread: '고대 이집트 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/mehen.webp',
      epigraph: '배를 감싼 금빛 뱀이 풀리면 어둠 밖 포식자가 들이닥친다.',
      paragraphs: [
        '수심 1,200미터 암흑 속 난파선 선체를 가늘고 빛나는 띠가 나선형으로 빈틈없이 감싸고 있는 한, 잠수정 탐조등을 끄고 물러나는 편이 낫다.',
        '음향 탐지기 바깥 어둠에서 그보다 큰 포식자 윤곽이 덤벼들다 빛나는 비늘 장벽에 부딪혀 물러났고, 여명이 밝을 무렵 나선형 반사체는 흔적 없이 해구 아래로 풀려 내려갔다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Book_of_Gates_Barque_of_Ra_cropped.jpg (Public domain)
      image: 'media/blue/mehen.webp',
      caption: '고대 이집트 《관문의 서(Book of Gates)》 벽화 — 태양신 라의 성소 주위를 똬리 틀어 감싸 수호하는 거대한 뱀 신 메헨(Mehen) (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '메헨(Mehen)은 ‘똬리를 튼 자’라는 뜻을 지니며 태양신 라를 수호하는 고대 이집트의 거대한 뱀 신이다.',
            '밤마다 지하 세계 두아트를 항해하는 라의 태양선 성소 주위를 거대한 몸으로 겹겹이 똬리 틀어 감싸며, 혼돈의 대사 아펩의 습격을 막아 내는 살아 있는 방패로 벽화에 그려졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '중왕국 관 텍스트와 신왕국 왕가의 계곡 벽화인 《암두아트》·《관문의 서》에 반복해 묘사된다. 선왕조 시대부터 유행한 나선형 보드게임 ‘메헨’과도 이름이 같다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '태양을 삼키려 드는 혼돈의 거대 뱀 아펩(Apep)에 맞서, 메헨은 라의 배 위에서 성소 바깥을 겹겹이 두르는 살아 있는 방패이자 수호자로 싸우며 새벽의 재탄생을 지킨다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '선악이 대비되는 두 거대 뱀(메헨 vs 아펩) 구도와 고대 보드게임 모티프로 이집트 신화 콘텐츠와 보드게임 복원 프로젝트에 자주 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Mehen', url: 'https://en.wikipedia.org/wiki/Mehen' },
        { label: 'Wikimedia Commons — Book of Gates Barque of Ra', url: 'https://commons.wikimedia.org/wiki/File:Book_of_Gates_Barque_of_Ra_cropped.jpg' }
      ]
    }
  },
  {
    id: 'ba-bird',
    no: 261,
    nameKo: '바새',
    nameEn: 'BA BIRD',
    nameOrig: 'Ba Bird / Bꜣ',
    aliases: ['바 영혼새', '인면조 영혼'],
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '괴조', '유령'],
    summary: '죽은 이의 개성과 영혼이 인간의 머리를 한 새의 모습으로 빠져나와 낮에는 이승을 날아다니고 밤에는 시신으로 돌아온다는 고대 이집트의 영혼 존재.',
    culture: ['고대 이집트 신화'],
    origin: {
      firstRecorded: '고대 이집트 《사자의 서(Book of the Dead)》 및 월터스 미술관 황금 바 부적',
      culture: '고대 이집트 영혼관(카·바·아크) 및 장례 신앙',
      spread: '고대 이집트 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/ba-bird.webp',
      epigraph: '무덤이 닫혀도 사람 얼굴의 새는 해 질 녘 다시 돌아온다.',
      paragraphs: [
        '발굴단 인부가 철수하고 해가 기울자마자 봉인 해제된 석관 뚜껑 위 공기 온도만 이유 없이 36도 가까이 올라갔다.',
        '야간 타임랩스 프레임을 돌려 보자, 매 크기의 새 한 마리가 조용히 눈을 감은 인간의 얼굴을 한 채 관 위를 정지 비행하다 석관 틈새로 스며들듯 내려앉고 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Egyptian_-_Ba_Bird_-_Walters_571472.jpg (Public domain)
      image: 'media/blue/ba-bird.webp',
      caption: '월터스 미술관 소장 고대 이집트 황금 바(Ba) 새 부적 — 날개를 펼친 새 몸통에 인간의 머리를 지닌 영혼 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '바(Ba)는 고대 이집트 영혼관에서 개인의 고유한 개성과 이동 능력을 뜻하며, 무덤 밖을 오가는 ‘바새’ 형상의 영혼 존재다.',
            '매나 황새 같은 새의 몸통과 날개에 죽은 이의 사람 얼굴·머리를 결합한 인면조로 묘사되며, 낮에는 이승의 햇빛 아래 날아다니고 밤에는 반드시 미라로 돌아와 영생을 유지한다고 믿었다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '신왕국 이후 《사자의 서》 파피루스와 무덤 벽화, 미라 가슴 위에 놓는 황금 부적에서 매나 황새의 몸에 망자의 얼굴을 결합한 도상으로 널리 정착했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '바새는 낮 동안 무덤을 벗어나 햇빛 아래 이승을 자유롭게 날아다니며 가족과 제물을 찾아오지만, 해가 지면 반드시 미라(시신)로 돌아와 결합해야 영생을 유지할 수 있다고 믿었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '이집트 저승을 다룬 판타지 소설과 게임에서 망자의 영혼을 안내하거나 기억을 품고 날아다니는 인면조로 자주 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Ancient Egyptian conception of the soul (Ba)', url: 'https://en.wikipedia.org/wiki/Ancient_Egyptian_conception_of_the_soul#Ba_(personality)' },
        { label: 'Walters Art Museum — Ba Bird (57.1472)', url: 'https://commons.wikimedia.org/wiki/File:Egyptian_-_Ba_Bird_-_Walters_571472.jpg' }
      ]
    }
  },
  {
    id: 'mafdet',
    no: 262,
    nameKo: '마프데트',
    nameEn: 'MAFDET',
    nameOrig: 'Mafdet / Mꜣfdt',
    aliases: ['마프데트 여신', '살쾡이 심판여신'],
    region: 'egypt',
    regionLabel: 'EGYPT',
    caseType: 'entity',
    tags: ['이집트', '신격', '괴수'],
    summary: '치타·살쾡이·몽구스의 모습으로 독사와 전갈을 찢어 죽이며 왕실의 정의와 처형을 집행하던 이집트 최초기 여신 중 하나.',
    culture: ['고대 이집트 신화'],
    origin: {
      firstRecorded: '이집트 제1왕조 아비도스 덴 파라오 수정 용기 파편(기원전 30세기) 및 피라미드 텍스트',
      culture: '고대 이집트 초기 왕조 벽사·사법 처형 신앙',
      spread: '고대 이집트 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/mafdet.webp',
      epigraph: '독사가 문지방을 넘기 전 이미 발톱이 목을 밟고 있었다.',
      paragraphs: [
        '동이 트기 전 유적지 야영지 텐트 밖 경계선 모래밭에 머리만 정확히 베인 살모사 열두 마리가 자로 잰 듯 일렬로 놓여 있었다.',
        '밤사이 외곽 감시 카메라를 확인한 대원들은 치타 머리를 한 여인이 나무 지팡이를 짚고 서서 유난히 긴 발톱으로 뱀들의 목을 쳐내는 장면을 보고서야 텐트 안이 무사했던 이유를 알았다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Mafdet_pieces.jpg (CC BY-SA 4.0)
      image: 'media/blue/mafdet.webp',
      caption: '이집트 제1왕조 아비도스 출토 수정 용기 파편 도판(플린더스 페트리 발굴) — 처형용 지팡이 위에 오른 고양잇과 여신 마프데트 (CC BY-SA 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '마프데트(Mafdet)는 ‘빠르게 달리는 자’라는 뜻을 지니고 왕실의 정의와 처형을 집행하던 이집트 최초기 여신 중 하나다.',
            '치타, 살쾡이, 사향고양이, 혹은 몽구스의 날렵한 모습으로 묘사되며, 날카로운 발톱으로 독사와 전갈의 목을 찢어 죽여 태양신 라와 파라오를 지키는 초기 왕조의 수호자였다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이름은 ‘빠르게 달리는 자’를 뜻한다. 제1왕조 파라오 덴(Den) 시대의 수정 용기 파편에 이미 처형 도구 위에 오른 모습으로 새겨져 있어 이집트에서 가장 오래된 고양잇과 신격으로 꼽힌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '피라미드 텍스트에서는 태양신 라를 위협하는 독사의 머리를 발톱으로 찢어 죽이는 수호자로 찬미되며, 중왕국 이후 점차 바스테트와 세크메트에게 그 위상이 흡수되었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '이집트 최초기 고양이 여신이자 뱀 사냥꾼이라는 희귀한 위상 덕분에 신화 백과와 판타지 게임에서 날렵한 암살자·심판관 신격으로 재발굴된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Mafdet', url: 'https://en.wikipedia.org/wiki/Mafdet' },
        { label: 'Wikimedia Commons — Mafdet pieces (Petrie Abydos)', url: 'https://commons.wikimedia.org/wiki/File:Mafdet_pieces.jpg' }
      ]
    }
  },
  {
    id: 'kirtimukha',
    no: 263,
    nameKo: '키르티무카',
    nameEn: 'KIRTIMUKHA',
    nameOrig: 'Kirtimukha / कीर्तिमुख',
    aliases: ['영광의 얼굴', '칼라 마카라'],
    region: 'south-asia',
    regionLabel: 'INDIA',
    caseType: 'entity',
    tags: ['인도', '괴수'],
    summary: '시바의 분노로 태어나 굶주림 끝에 자기 몸을 먹어 치우고 턱 없는 사자 괴수 얼굴만 남아 사원 문설주를 지키는 힌두 벽사 신수.',
    culture: ['인도 신화', '동남아시아 불교·힌두 미술'],
    origin: {
      firstRecorded: '《스칸다 푸라나》·《시바 푸라나》 및 카르나타카 라쿤디 사원 석조 부조(11세기)',
      culture: '인도 힌두교·동남아 사원 건축 벽사(辟邪) 신앙',
      spread: '인도 전역 및 자바·캄보디아·네팔·티베트',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/kirtimukha.webp',
      epigraph: '먹을 게 없어 턱까지 삼킨 얼굴이 문 위에서 내려다본다.',
      paragraphs: [
        '자정 무렵 문화재 복원 구역으로 숨어든 도굴꾼은 훔칠 물건에 손도 대지 못한 채 문턱 밖으로 기어 나와 공황 발작을 일으켰다.',
        '감시 카메라에 남은 건 고대 석조 아치 꼭대기에 새겨진 아래턱 없는 사자 괴면이 어둠 속에서 눈동자를 굴리며 돌 송곳니를 들썩이다, 남자가 발을 들이자 입 안에서 진주 가루 같은 돌먼지를 쏟아내는 장면뿐이었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Kirthimukha_at_Kasivisvesvara_Temple_at_Lakkundi.JPG (CC BY-SA 3.0)
      image: 'media/blue/kirtimukha.webp',
      caption: '인도 카르나타카주 라쿤디 카시비슈베슈바라 사원(11세기) 외벽에 새겨진 키르티무카(Kīrtimukha) 석조 부조 (CC BY-SA 3.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '키르티무카(Kīrtimukha)는 산스크리트어로 ‘영광의 얼굴’을 뜻하며 인도·동남아 사원 문설주를 지키는 대표적 힌두 벽사 신수다.',
            '부릅뜬 두 눈과 날카로운 송곳니, 굵은 갈기만 남고 아래턱이 없는 사자 괴면 도상으로 묘사되며, 굶주림 끝에 자기 몸까지 먹어 치우고 머리만 남았다는 전설을 통해 악령과 불경한 기운을 쫓아낸다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《스칸다 푸라나》에 따르면 아수라 잘란다라의 오만에 분노한 시바의 미간에서 태어난 괴수가 먹이를 잃고 굶주리자, 시바가 “네 자신의 몸을 먹으라”고 명해 머리만 남을 때까지 제 몸을 삼켰다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '그 절대적인 복종에 감탄한 시바가 괴수에게 ‘영광의 얼굴’이라는 이름을 내리고 사원 입구와 신상 광배 꼭대기에 자리해 악령과 불경한 자를 막는 수호자로 삼았다. 동남아시아에서는 ‘칼라(Kala)’ 머리로도 불린다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '인도·동남아 고대 사원 건축과 판타지 게임의 수호 가면·던전 문장 모티프로 널리 차용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Kirtimukha', url: 'https://en.wikipedia.org/wiki/Kirtimukha' },
        { label: 'Wikimedia Commons — Kirthimukha at Lakkundi', url: 'https://commons.wikimedia.org/wiki/File:Kirthimukha_at_Kasivisvesvara_Temple_at_Lakkundi.JPG' }
      ]
    }
  },
  {
    id: 'airavata',
    no: 264,
    nameKo: '아이라바타',
    nameEn: 'AIRAVATA',
    nameOrig: 'Airavata / ऐरावत',
    aliases: ['에라완', '백상 아이라바타'],
    region: 'south-asia',
    regionLabel: 'INDIA',
    caseType: 'entity',
    tags: ['인도', '괴수'],
    summary: '우유 바다 휘젓기에서 태어나 네 개의 엄니와 여러 개의 머리를 지니고 천둥의 신 인드라를 태워 비구름을 부르는 흰 코끼리 신수.',
    culture: ['인도 신화', '동남아시아 불교·힌두 전승'],
    origin: {
      firstRecorded: '《마하바라타》·《라마야나》·《푸라나》 및 17세기 라자스탄 세밀화',
      culture: '인도 베다·힌두교 천둥·우기와 동방 수호 신앙',
      spread: '인도 전역 및 태국·라오스·캄보디아(에라완)',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/airavata.webp',
      epigraph: '흰 구름 기둥이 네 갈래로 찢어지며 코끼리가 울었다.',
      paragraphs: [
        '석 달째 가뭄이 이어지던 고원 상공으로 레이더에도 잡히지 않은 거대한 먹빛 폭풍 적란운 덩어리가 황혼처럼 초원 전체를 덮으며 낮게 내려앉았다.',
        '번개 섬광이 구름 배를 가른 순간 관측 카메라에 다섯 머리의 흰 코끼리 윤곽이 스쳤고, 폭우가 멎은 젖은 초원에는 직경 1미터가 넘는 둥근 발자국 네 개만 동쪽 지평선을 향해 남아 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Indradeva.jpg (Public domain)
      image: 'media/blue/airavata.webp',
      caption: '17세기 인도 앰버 화파 세밀화 〈아이라바타를 탄 인드라와 사치〉 — 다섯 머리의 흰 코끼리 아이라바타 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '아이라바타(Airāvata)는 우유 바다 휘젓기에서 탄생해 천둥의 신 인드라의 탈것(바하나)이 된 힌두 신화의 신성한 흰 코끼리 신수다.',
            '눈처럼 흰 몸에 네 개의 엄니와 여러 개의 머리(태국·라오스의 에라완은 세 머리)를 지닌 거대한 코끼리로 묘사되며, 긴 코로 지하 세계의 물을 끌어올려 하늘에 비구름과 몬순을 부른다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘물에서 태어난 자’라는 뜻으로, 신들과 아수라가 불사약 암리타를 얻기 위해 우유 바다를 휘저을 때(사무드라 만타나) 탄생한 열네 가지 보물 중 하나이다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '긴 코를 지하 세계의 물에 담가 끌어올린 뒤 하늘에 뿌려 비구름과 몬순을 만든다고 전해진다. 태국과 라오스에서는 ‘에라완(Erawan)’이라는 이름으로 불리며 세 머리 흰 코끼리로 숭배된다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '방콕의 에라완 박물관 거대 동상과 《여신전생》·《파이널 판타지》 등 신화 기반 게임의 신수 소환수로 널리 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Airavata', url: 'https://en.wikipedia.org/wiki/Airavata' },
        { label: 'LACMA / Commons — Indradeva riding Airavata', url: 'https://commons.wikimedia.org/wiki/File:Indradeva.jpg' }
      ]
    }
  },
  {
    id: 'kinnara',
    no: 265,
    nameKo: '킨나라',
    nameEn: 'KINNARA',
    nameOrig: 'Kinnara / किन्नर',
    aliases: ['긴나라', '천상악신'],
    region: 'south-asia',
    regionLabel: 'INDIA',
    caseType: 'entity',
    tags: ['인도', '괴조', '정령'],
    summary: '상반신은 아름다운 인간, 하반신은 새의 날개와 다리를 지니고 히말라야 숲에서 천상의 음악을 연주하는 힌두·불교 신화의 반인반조.',
    culture: ['인도 신화', '불교 전승', '동남아시아 민속'],
    origin: {
      firstRecorded: '《마하바라타》·《법화경》 팔부신중 및 보로부두르·왓 프라깨오 조형',
      culture: '인도 힌두교·대승불교 천상 악신(팔부중) 신앙',
      spread: '인도·동남아시아·중국·한국·일본',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/kinnara.webp',
      epigraph: '계곡에서 현악기 소리가 들리면 나뭇가지 위를 보라.',
      paragraphs: [
        '해발 3,800미터 무인 고산 숲에 설치해 둔 음향 녹음기에 현악기 화음과 사람 목소리가 47초간 겹쳐 들어오자 연구팀이 연동 카메라부터 열어 보았다.',
        '안개 낀 나뭇가지 위에는 황금 장신구를 두른 인간의 상반신 아래로 공작 깃털과 새 발톱을 뻗어 가지를 움켜쥔 존재가 걸터앉아 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Kinnon_Wat_Phra_Kaew_02.jpg (CC BY-SA 3.0)
      image: 'media/blue/kinnara.webp',
      caption: '태국 방콕 왓 프라깨오(에메랄드 사원)의 황금 킨나라(킨논) 조각상 — 인간의 상반신과 새의 날개·하반신을 지닌 천상 악신 (CC BY-SA 3.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '킨나라(Kinnara, 여성형 킨나리)는 힌두교와 불교 신화에서 천상의 음악과 춤을 관장하며 부부애를 수호하는 반인반수 존재다.',
            '초기 서사시의 말 머리 인간 묘사를 거쳐 동남아·불교 미술에서는 아름다운 인간의 상반신에 새의 날개와 발·꼬리를 지닌 우아한 반인반조 도상으로 정착해 히말라야 숲에서 음악을 연주한다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '산스크리트어로 ‘이것이 사람인가?(Kim-nara)’라는 뜻에서 유래했다. 고대 인도 서사시에서는 말 머리에 인간 몸을 한 형태로도 묘사되었으나, 동남아·동아시아 불교권에서는 우아한 반인반조 도상이 정착했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '불교의 수호신 집단인 천룡팔부중(긴나라)의 일원으로 부처의 설법을 음악으로 찬탄하며, 히말라야의 신화적 숲 히마판(Himavanta)에 살며 깊은 부부애를 지키는 존재로 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '동남아 왕실 무용과 불교 미술, 현대 판타지 게임에서 음악으로 축복을 내리는 반인반조 종족으로 폭넓게 재해석된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Kinnara', url: 'https://en.wikipedia.org/wiki/Kinnara' },
        { label: 'Wikimedia Commons — Kinnon Wat Phra Kaew', url: 'https://commons.wikimedia.org/wiki/File:Kinnon_Wat_Phra_Kaew_02.jpg' }
      ]
    }
  },
  {
    id: 'mahishasura',
    no: 266,
    nameKo: '마히샤수라',
    nameEn: 'MAHISHASURA',
    nameOrig: 'Mahishasura / महिषासुर',
    aliases: ['물소 아수라', '마히샤'],
    region: 'south-asia',
    regionLabel: 'INDIA',
    caseType: 'entity',
    tags: ['인도', '악마', '변신'],
    summary: '거대한 검은 물소와 사자·코끼리·전사로 자유자재로 변신하며 천계를 정복했다가 여신 두르가의 삼지창에 토벌된 힌두 신화의 아수라 왕.',
    culture: ['인도 신화'],
    origin: {
      firstRecorded: '《데비 마하트먀(마르칸데야 푸라나)》(5~6세기) 및 디트로이트 미술관 인도 세밀화',
      culture: '인도 힌두교 샥티파(두르가 마히샤수라마르디니) 신앙',
      spread: '인도 전역 및 인도네시아(프람바난)·네팔',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/mahishasura.webp',
      epigraph: '검은 물소의 목이 베인 자리에서 칼을 든 두 팔이 나왔다.',
      paragraphs: [
        '“안개 속에서 산채만 한 검은 물소가 능선을 밟고 내려옵니다. 그런데 벼락이 치자 목덜미 위로 칼 쥔 거인이 솟아올랐습니다.”',
        '몬순 폭우 속 측량대의 마지막 무전이 끊기고 사흘 뒤 오른 능선엔 발굽에 짓이겨진 암반과 칼에 베인 듯 반듯하게 갈라진 화강암 절벽만 남아 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Unknown_(Indian)_-_Durga_in_Combat_with_the_Bull,_Mahishasura_-_69.428_-_Detroit_Institute_of_Arts.jpg (Public domain)
      image: 'media/blue/mahishasura.webp',
      caption: '디트로이트 미술관 소장 인도 세밀화 〈물소 마히샤수라와 싸우는 두르가〉 — 사자를 탄 여신 두르가와 검은 물소 형상의 아수라 왕 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '마히샤수라(Mahiṣāsura)는 ‘물소 악마’라는 뜻을 지니며 천계를 정복했다가 여신 두르가의 삼지창에 토벌된 힌두 신화의 강력한 아수라 왕이다.',
            '거대한 검은 물소를 기본으로 인간 전사·사자·코끼리 등으로 자유자재로 변신하는 마력을 지녔으며, 두르가에게 물소의 목이 베인 순간 안쪽에서 본체가 튀어나오는 도상으로 널리 조각된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '5~6세기 성립된 《데비 마하트먀》에 그의 서사가 집대성되었다. 브라흐마로부터 “어떠한 남성이나 신에게도 죽지 않는다”는 축복을 얻어 천계의 신들을 몰아내고 삼계를 지배했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '남성 신들이 패퇴하자 모든 신의 에너지를 모아 탄생한 여신 두르가(Durga)가 사자를 타고 맞서 싸웠다. 아흐레의 격전 끝에 두르가가 물소의 목을 베자 그 안에서 튀어나온 본체까지 삼지창으로 꿰뚫어 토벌했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '인도 최대 축제 중 하나인 두르가 푸자·나바라트리의 핵심 신화이며, 선이 악과 오만을 이기는 상징으로 현대 예술과 게임에 자주 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Mahishasura', url: 'https://en.wikipedia.org/wiki/Mahishasura' },
        { label: 'Detroit Institute of Arts — Durga in Combat with Mahishasura', url: 'https://commons.wikimedia.org/wiki/File:Unknown_(Indian)_-_Durga_in_Combat_with_the_Bull,_Mahishasura_-_69.428_-_Detroit_Institute_of_Arts.jpg' }
      ]
    }
  },
  {
    id: 'preta',
    no: 267,
    nameKo: '프레타',
    nameEn: 'PRETA',
    nameOrig: 'Preta / प्रेत',
    aliases: ['아귀', '굶주린 영혼'],
    region: 'south-asia',
    regionLabel: 'INDIA',
    caseType: 'entity',
    tags: ['인도', '유령', '언데드'],
    summary: '생전의 탐욕과 집착 때문에 바늘구멍처럼 좁은 목과 부푼 배를 지닌 채 영원한 굶주림과 갈증을 겪으며 떠도는 힌두·불교 우주관의 영혼.',
    culture: ['인도 신화', '불교 전승'],
    origin: {
      firstRecorded: '베다·불교 경전 육도윤회(아귀도) 및 19세기 버마 불교 우주론 사본 도판',
      culture: '인도 힌두교·불교 육도윤회(아귀도) 사후세계관',
      spread: '인도·동남아시아·티베트·중국·한국·일본',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/preta.webp',
      epigraph: '물 한 모금도 불로 변하는데 손은 남의 밥그릇을 향한다.',
      paragraphs: [
        '백중 시식단에 올렸던 밥과 물이 동이 트기도 전에 새카만 잿더미로 타 버린 건 그날 밤이 처음이 아니었다.',
        '불을 끄고 물러선 승려의 눈에 비친 건 바늘 같은 목에 북처럼 부푼 배를 한 앙상한 그림자들이었고, 제단 위 음식을 입에 밀어 넣을 때마다 목구멍에서 푸른 불꽃과 함께 울부짖음이 터져 나왔다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Pyetta_(hungry_ghosts).jpg (Public domain)
      image: 'media/blue/preta.webp',
      caption: '19세기 버마 불교 사본 도판 〈프레타(Pyétta / 아귀)〉 — 끝없는 굶주림과 고통을 겪는 아귀도의 영혼들 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '프레타(Preta, 한역 아귀·餓鬼)는 힌두교와 불교, 자이나교 우주관에서 생전의 탐욕과 집착의 업보로 굶주림과 갈증을 겪으며 떠도는 영혼이다.',
            '산처럼 크게 부풀어 오른 배와 바늘구멍처럼 가늘고 긴 목을 지닌 기형적인 몸으로 묘사되며, 음식이나 물을 입에 대는 순간 불길이나 오물로 변해 결코 허기를 채우지 못한다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '산스크리트어로 본래 ‘떠나간 자(죽은 자의 영혼)’를 뜻했으나, 불교의 육도윤회 체계에서 지옥과 축생 사이의 ‘아귀도(餓鬼道)’에 태어난 존재로 정립되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '배는 산처럼 크고 목은 바늘구멍처럼 가늘어 음식이나 물을 입에 넣는 순간 불길이나 오물로 변한다고 묘사된다. 동아시아에서는 백중(우란분절)과 시식 의례를 통해 이들의 굶주림을 달랜다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '불교·동양 판타지와 공포 장르에서 끝없는 허기와 집착을 상징하는 망령(아귀) 원형으로 널리 활용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Preta', url: 'https://en.wikipedia.org/wiki/Preta' },
        { label: 'Wikimedia Commons — Pyetta (hungry ghosts)', url: 'https://commons.wikimedia.org/wiki/File:Pyetta_(hungry_ghosts).jpg' }
      ]
    }
  },
  {
    id: 'kamadhenu',
    no: 268,
    nameKo: '카마데누',
    nameEn: 'KAMADHENU',
    nameOrig: 'Kamadhenu / कामधेनु',
    aliases: ['수라비', '소원의 암소'],
    region: 'south-asia',
    regionLabel: 'INDIA',
    caseType: 'entity',
    tags: ['인도', '괴수'],
    summary: '우유 바다에서 탄생해 주인이 바라는 모든 음식과 보물, 군대까지 베풀어 주며 온몸에 모든 신들이 깃들어 있다는 힌두 신화의 신성한 암소.',
    culture: ['인도 신화'],
    origin: {
      firstRecorded: '《마하바라타》·《라마야나》 및 남인도 15~17세기 석조 조각상(넬슨-앳킨스 미술관)',
      culture: '인도 힌두교 풍요·성우(聖牛) 숭배 신앙',
      spread: '인도 전역 및 네팔',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/kamadhenu.webp',
      epigraph: '고삐를 빼앗으려 들자 암소의 콧김에서 창병이 쏟아졌다.',
      paragraphs: [
        '무장 밀렵꾼 다섯 명을 쫓아낸 건 사람이 아니라 외딴 암자 뒤편 안개 속에서 걸어 나온 한 무리의 창병들이었다.',
        '체포된 밀렵꾼들은 여인의 얼굴과 공작 꼬리, 양어깨에 깃털 날개를 단 흰 암소를 포획하려다 암소가 울자 안개 속에서 병사들이 끝없이 솟아났다고 진술했으나, 진흙 바닥엔 소 발굽 자국 외에 어떤 군화 흔적도 남지 않았다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Kamadhenu,_the_Wish-Granting_Cow,_South_India_possibly_Karnataka,_15th_to_17th_century_-_Nelson-Atkins_Museum_of_Art_-_DSC09156.JPG (CC0)
      image: 'media/blue/kamadhenu.webp',
      caption: '넬슨-앳킨스 미술관 소장 남인도(카르나타카 추정, 15~17세기) 카마데누 석조 조각상 — 화려한 장신구로 꾸며진 소원의 암소 (CC0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '카마데누(Kāmadhenu, 별칭 수라비·Surabhi)는 힌두 신화에서 모든 소의 어머니이자 주인이 바라는 모든 것을 이루어 주는 ‘소원의 암소’이다.',
            '순백의 성스러운 암소로 묘사되며 후대 도상에서는 여성의 머리와 공작의 날개를 달고 온몸 안에 33억 신들이 모두 깃든 모습으로 그려져, 음식·보물은 물론 전사 군대까지 몸에서 창조하는 풍요의 화신이다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘욕망·소원(Kāma)이 흘러나오는 암소(Dhenu)’라는 뜻이며, 우유 바다 휘젓기(사무드라 만타나)에서 태어나 현자 바시슈타에게 맡겨졌다고 전해진다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《라마야나》와 《마하바라타》에서 탐욕스러운 왕들이 카마데누를 강탈하려 하자, 암소는 자기 몸에서 전사 군대를 창조해 왕의 군대를 물리쳤다. 후대 도상에서는 여성의 머리와 공작 날개, 33억 신들이 깃든 몸으로 그려지기도 한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '인도 문화에서 풍요와 모성, 성스러운 소의 원형으로 통하며 신화 백과와 창작물에서 만능의 풍요 수호수로 인용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Kamadhenu', url: 'https://en.wikipedia.org/wiki/Kamadhenu' },
        { label: 'Nelson-Atkins Museum of Art — Kamadhenu sculpture', url: 'https://commons.wikimedia.org/wiki/File:Kamadhenu,_the_Wish-Granting_Cow,_South_India_possibly_Karnataka,_15th_to_17th_century_-_Nelson-Atkins_Museum_of_Art_-_DSC09156.JPG' }
      ]
    }
  },
  {
    id: 'navagunjara',
    no: 269,
    nameKo: '나바군자라',
    nameEn: 'NAVAGUNJARA',
    nameOrig: 'Navagunjara / ନବଗୁଞ୍ଜର',
    aliases: ['아홉 짐승 합성수', '비슈누 합성신수'],
    region: 'south-asia',
    regionLabel: 'INDIA',
    caseType: 'entity',
    tags: ['인도', '신격', '키메라'],
    summary: '수탉의 머리, 공작의 목, 황소의 혹, 사자의 허리, 코끼리·호랑이·사슴의 다리, 연꽃을 든 인간의 팔, 뱀의 꼬리 등 아홉 존재가 합쳐진 비슈누의 화신.',
    culture: ['인도 신화', '오디샤 힌두 전승'],
    origin: {
      firstRecorded: '사랄라 다사 《마하바라타》(15세기 오디샤어 판본) 및 18세기 오디샤 채색화(메트로폴리탄 미술관)',
      culture: '인도 오디샤 비슈누·크리슈나 우주적 현현(비라타루파) 신앙',
      spread: '인도 오디샤주 및 동부 인도',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/navagunjara.webp',
      epigraph: '사냥꾼에게 연꽃을 내민 것은 짐승의 앞발이 아니었다.',
      paragraphs: [
        "고원 감시 카메라가 산안개 속에서 잡아낸 건 수탉 벼슬과 황소 어깨, 코브라 꼬리를 합친 짐승이 아니라 그 오른쪽 앞다리였다.",
        "바위 위 짐승의 앞다리 자리엔 발 대신 매끈한 인간의 팔이 돋아 있었고, 손가락 끝엔 이슬 맺힌 연꽃 한 송이가 들려 있었다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:MET_DP140154.jpg (CC0)
      image: 'media/blue/navagunjara.webp',
      caption: '메트로폴리탄 미술관 소장 18세기 오디샤 채색화 〈나바군자라(Navaguñjara)〉 — 아홉 존재의 신체 부위가 결합된 비슈누의 화신 (CC0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '나바군자라(Navaguñjara)는 인도 동부 오디샤 지역 전승에 등장하는 비슈누(크리슈나)의 기이한 합성 화신이다.',
            '수탉의 머리, 공작의 목, 황소의 혹, 사자의 허리, 뱀의 꼬리, 코끼리·호랑이·사슴의 세 다리, 그리고 연꽃을 든 인간의 팔까지 아홉 존재의 부위가 한 몸에 결합된 파격적인 키메라 도상을 지닌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '15세기 시인 사랄라 다사가 오디샤어로 저술한 《마하바라타》에 처음 등장하며, 비슈누(크리슈나)가 우주의 모든 생명을 아우르는 모습(비라타루파)을 시험 삼아 드러낸 화신으로 묘사된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '숲에서 명상하던 영웅 아르주나가 이 기괴한 생물을 보고 처음엔 활을 겨누었으나, 앞다리 대신 연꽃을 든 인간의 팔을 보고 이것이 단순한 괴물이 아니라 신의 현현임을 깨달아 절을 올렸다고 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '오디샤 전통 회화 파타치트라(Pattachitra)와 간지파(Ganjifa) 카드의 상징적 도상이며, 인도 신화 최다 복합 키메라로 널리 소개된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Navagunjara', url: 'https://en.wikipedia.org/wiki/Navagunjara' },
        { label: 'The Met Museum — Navagunjara (DP140154)', url: 'https://commons.wikimedia.org/wiki/File:MET_DP140154.jpg' }
      ]
    }
  },
  {
    id: 'hayagriva',
    no: 270,
    nameKo: '하야그리바',
    nameEn: 'HAYAGRIVA',
    nameOrig: 'Hayagriva / हयग्रीव',
    aliases: ['마두명왕', '말머리 비슈누'],
    region: 'south-asia',
    regionLabel: 'INDIA',
    caseType: 'entity',
    tags: ['인도', '신격', '괴수'],
    summary: '눈부신 흰 말의 머리와 인간의 몸을 지니고 빼앗긴 베다 경전을 되찾아 지식과 지혜를 수호하는 비슈누의 화신이자 밀교의 분노존.',
    culture: ['인도 신화', '불교 전승'],
    origin: {
      firstRecorded: '《마하바라타》·《데비 바가바타 푸라나》 및 카주라호·남인도 힌두 도상',
      culture: '인도 힌두교 지혜·베다 수호 신앙 및 티베트·동아시아 밀교(마두관음)',
      spread: '인도 전역·티베트·중국·한국·일본',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/hayagriva.webp',
      epigraph: '경전 마지막 구절을 읊던 밤, 서고에서 말이 울었다.',
      paragraphs: [
        '고대 산스크리트어 경전 사본을 훔쳐 달아난 밀매업자가 자수하며 남긴 진술서다. “가방을 연 밤, 빈 방 안이 눈부신 백광으로 가득 차더니 천둥 같은 말의 포효가 세 번 울려 양쪽 고막이 터졌습니다.”',
        '그가 어둠 속에서 마지막으로 본 것은 네 팔에 법구와 경전을 든 채 백마의 머리로 자신을 내려다보는 거대한 가부좌 형상이었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Hayagreeva.jpg (CC BY 2.0)
      image: 'media/blue/hayagriva.webp',
      caption: '힌두교 전통 회화 도판 〈하야그리바(Hayagrīva)〉 — 백마의 머리를 하고 원반(차크라)·소라·경전을 든 지혜의 비슈누 화신 (CC BY 2.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '하야그리바(Hayagrīva)는 빼앗긴 베다 경전을 되찾아 지식과 학문을 수호하는 힌두교 비슈누의 화신이자 밀교의 분노존이다.',
            '순백의 말 머리에 네 팔을 지닌 인간의 몸을 한 모습으로 묘사되며, 티베트와 동아시아 밀교에서는 말의 우레 같은 울음소리로 악마와 역병을 물리치는 분노존 ‘마두명왕’으로 발전했다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《마하바라타》와 여러 푸라나 문헌에서 아수라 마두와 카이타바(또는 동명의 마왕 하야그리바)가 브라흐마에게서 훔쳐 간 베다 경전을 되찾기 위해 비슈누가 취한 형상으로 등장한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '힌두교에서는 지혜와 언변을 내려 주는 순백의 신격으로 숭배되며, 티베트·동아시아 불교(밀교)로 전해지면서는 말의 울음소리로 악마와 역병을 물리치는 분노존 ‘마두관음(마두명왕)’으로 독자 발전했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '힌두 지혜의 신이자 티베트 불교의 수호 분노존이라는 이중적 매력으로 신화 연구와 종교 미술, 판타지 작품에 널리 인용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Hayagriva', url: 'https://en.wikipedia.org/wiki/Hayagriva' },
        { label: 'Wikimedia Commons — Hayagreeva.jpg', url: 'https://commons.wikimedia.org/wiki/File:Hayagreeva.jpg' }
      ]
    }
  },
  {
    id: 'dakini',
    no: 271,
    nameKo: '다키니',
    nameEn: 'DAKINI',
    nameOrig: 'Dakini / डाकिनी',
    aliases: ['다기니', '공행녀'],
    region: 'south-asia',
    regionLabel: 'INDIA',
    caseType: 'entity',
    tags: ['인도', '신격', '정령'],
    summary: '화장터와 하늘을 자유롭게 날아다니며 인간의 집착을 베어 내고 깨달음의 지혜를 전하는 힌두 탄트라와 티베트 밀교의 초자연적 여성 존재.',
    culture: ['인도 신화', '티베트 불교', '일본 밀교'],
    origin: {
      firstRecorded: '인도 탄트라 문헌(7~8세기) 및 티베트 닝마파 의례 카드(LACMA 소장)',
      culture: '인도 힌두 탄트라·티베트 금강승 불교 공행녀(空行女) 신앙',
      spread: '인도·티베트·네팔·일본(다기니텐)',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/dakini.webp',
      epigraph: '화장터 연기 위의 그림자가 방울을 흔들자 경계가 무너졌다.',
      paragraphs: [
        '고원 화장터 외곽 송전탑 열화상 감시 영상을 판독하고 나온 점검원은 그날 밤부터 수년간 자신을 괴롭히던 강박 증세가 깨끗이 사라졌다고 보고했다.',
        '강풍 속 불길과 연기 기둥 한가운데엔 뼈 장신구를 두른 작은 여성 형상이 검은 짐승을 타고 공중을 맴돌며 춤추다, 바람이 멎는 순간 붉은 불꽃과 함께 흩어졌다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Dakini_on_a_Gray_Dog,_Nyingmapa_Buddhist_or_Bon_Ritual_Card_LACMA_M.88.59.2.jpg (Public domain)
      image: 'media/blue/dakini.webp',
      caption: '로스앤젤레스 카운티 미술관(LACMA) 소장 티베트 닝마파 의례 카드 〈검은 개를 탄 다키니〉 — 불꽃과 해골 관을 두른 분노상 공행녀 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '다키니(Ḍākinī, 티베트어 칸드로마)는 힌두 탄트라와 티베트 밀교에서 허공을 날며 수행자를 시험하고 깨달음의 지혜를 전하는 여성 정령·여신이다.',
            '화장터를 배회하는 맹렬한 식인 정령에서 밀교의 ‘공행녀’로 승화했으며, 해골 목걸이와 굽은 칼(카르티카), 두개골 잔을 들고 불꽃 속에서 격렬하게 춤추는 모습으로 그려진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '초기 인도 전승에서는 칼리 여신을 수행하며 화장터를 배회하는 맹렬한 식인 정령으로 묘사되었으나, 7~8세기 이후 금강승 불교(밀교)에서 공성(空性)의 지혜를 체현하는 ‘공행녀(空行女)’로 승화되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '해골 목걸이와 굽은 칼(카르티카), 두개골 잔을 든 춤추는 모습으로 그려지며, 수행자의 아집을 깨뜨리는 수호자이자 영적 안내자 역할을 한다. 일본에서는 백여우를 탄 ‘다기니텐(荼枳尼天)’으로 변용되어 이나리 신앙과 융합했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '티베트 탕카 미술과 《여신전생》 시리즈 등 신화 기반 게임에서 불꽃과 춤의 밀교 정령으로 널리 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Dakini', url: 'https://en.wikipedia.org/wiki/Dakini' },
        { label: 'LACMA — Dakini on a Gray Dog (M.88.59.2)', url: 'https://commons.wikimedia.org/wiki/File:Dakini_on_a_Gray_Dog,_Nyingmapa_Buddhist_or_Bon_Ritual_Card_LACMA_M.88.59.2.jpg' }
      ]
    }
  },
  {
    id: 'kumbhakarna',
    no: 272,
    nameKo: '쿰바카르나',
    nameEn: 'KUMBHAKARNA',
    nameOrig: 'Kumbhakarna / कुम्भकर्ण',
    aliases: ['항아리 귀 거인', '잠자는 라크샤사'],
    region: 'south-asia',
    regionLabel: 'INDIA',
    caseType: 'entity',
    tags: ['인도', '거인', '악마'],
    summary: '브라흐마의 축복을 잘못 말해 6개월 동안 깊은 잠에 빠지고 단 하루 깨어나 산처럼 음식을 먹어 치우는 《라마야나》의 거대한 라크샤사 전사.',
    culture: ['인도 신화'],
    origin: {
      firstRecorded: '발미키 《라마야나》(기원전 5~1세기) 및 17세기 메와르 화파 세밀화(대영도서관)',
      culture: '인도 고대 서사시 라크샤사(나찰) 거인 전승',
      spread: '인도 전역 및 동남아시아(라마키엔·와양)',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/kumbhakarna.webp',
      epigraph: '백 마리 코끼리에도 깨지 않던 거인이 입을 벌렸다.',
      paragraphs: [
        '지하 동굴 발파 직후 지진계에 12초 간격의 규칙적인 호흡 파형이 잡히며 작업반 전원이 갱도 밖으로 대피했다.',
        '투광기 불빛 끝 동굴 바닥에는 길이 20미터가 넘는 거대한 인체 윤곽이 누워 있었고, 비상 사이렌이 울리자 그 거구가 천천히 뒤척이며 입을 벌려 갱도 안 공기를 통째로 빨아들였다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Waking_up_Kumbhakarna.jpg (Public domain)
      image: 'media/blue/kumbhakarna.webp',
      caption: '대영도서관 소장 17세기 인도 메와르 화파 《라마야나》 세밀화 〈쿰바카르나를 깨우다〉 — 코끼리와 병사, 악공들이 잠든 거인을 깨우는 장면 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '쿰바카르나(Kumbhakarṇa)는 인도 대서사시 《라마야나》에 등장하는 랑카 마왕 라바나의 동생이자 라크샤사(나찰) 거인 전사다.',
            '이름 그대로 항아리처럼 큰 귀와 산 같은 거구를 지녔으며, 축복을 잘못 빈 탓에 6개월 동안 깊은 잠에 빠져 있다가 단 하루 깨어나 산처럼 쌓인 음식을 먹어 치우고 전장을 휩쓰는 압도적 괴력을 발휘한다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '엄청난 고행을 마치고 브라흐마에게 ‘인드라의 옥좌(Indrasana)’를 구하려 했으나, 신들의 계략으로 지혜의 여신 사라스와티가 그의 혀를 꼬아 ‘영원한 잠(Nidrasana)’을 청하고 말았다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '형의 탄원으로 6개월 잠들고 하루 깨어나는 조건으로 완화되었으며, 라마와의 전쟁 때 라바나가 코끼리와 나팔, 북으로 그를 억지로 깨워 전장에 내보냈다. 그는 형의 잘못을 꾸짖으면서도 의리를 지켜 싸우다 라마의 화살에 최후를 맞았다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '인도 일상어에서 ‘쿰바카르나처럼 잔다’는 관용구로 쓰이며, 《스마이트》 등 신화 게임에서 잠꾸러기 거인 전사로 자주 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Kumbhakarna', url: 'https://en.wikipedia.org/wiki/Kumbhakarna' },
        { label: 'British Library / Commons — Waking up Kumbhakarna (Mewar Ramayana)', url: 'https://commons.wikimedia.org/wiki/File:Waking_up_Kumbhakarna.jpg' }
      ]
    }
  },
  {
    id: 'ifrit',
    no: 273,
    nameKo: '이프리트',
    nameEn: 'IFRIT',
    nameOrig: 'Ifrit / عفريت',
    aliases: ['에프리트', '불의 진'],
    region: 'middle-east',
    regionLabel: 'MIDDLE EAST',
    caseType: 'entity',
    tags: ['중동', '악마', '변신'],
    summary: '연기 없는 불과 검은 연기에서 태어나 교활하고 막강한 화염의 힘을 휘두르는 아랍·이슬람 전승의 지하 마령.',
    culture: ['아랍 민속', '이슬람 전승'],
    origin: {
      firstRecorded: '《쿠란》 수라 27:39 및 《천일야화》·《키탑 알불한》(14세기 사본)',
      culture: '아랍·이슬람 진(Jinn) 및 지하 화령 전승',
      spread: '아라비아반도·중동·북아프리카 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/ifrit.webp',
      epigraph: '연기 없는 불꽃이 솟으면 뿔 달린 그림자가 값을 묻는다.',
      paragraphs: [
        '사막 유전 폭발 직전 화염 속에서 작업자들이 화상 없이 빠져나온 뒤, 시추 파이프 안쪽 강철 벽면에서 쇠를 움켜쥔 채 녹여 낸 다섯 손가락 자국이 나왔다.',
        '직전 3초간 열화상 카메라엔 주황빛 불기둥 한가운데로 검은 숯빛 피부에 굽은 뿔 둘을 단 상반신이 입에서 화염을 뿜으며 솟구친 장면이 남아 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Kitab_al-Bulhan_---_devils_talking.jpg (Public domain)
      image: 'media/blue/ifrit.webp',
      caption: '14세기 아랍 필사본 《키탑 알불한(경이의 서)》 세밀화 — 뿔을 달고 입에서 불길을 뿜는 검은 마령(이프리트·진) 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '이프리트(ʿIfrīt)는 아랍과 이슬람 전승에서 연기 없는 불과 검은 연기에서 태어난 거대하고 교활한 지하·폐허의 마령이다.',
            '진(Jinn) 가운데서도 가장 강력하고 막강한 화염의 힘을 지닌 존재로, 자유자재로 변신하거나 구리 항아리 속에 봉인되어 있다가 연기 거인으로 솟아올라 맹세의 빈틈을 노린다고 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《쿠란》 27장 39절에서 솔로몬 왕에게 시바 여왕의 옥좌를 눈 깜짝할 사이에 가져오겠다고 나선 ‘진 가운데 이프리트’로 처음 문헌에 기록되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《천일야화》에서는 구리 항아리에 봉인된 거대한 연기 거인이나 지하 궁전에 사는 강력한 마령으로 등장한다. 자유자재로 변신하며 마법 반지나 주술로 속박할 수 있으나, 맹세의 빈틈을 노려 복수하는 성격으로 그려진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '《파이널 판타지》의 화염 소환수와 《던전 앤 드래곤》의 불의 정령계 군주 등 현대 판타지 화염 마신의 대표적 원형이 되었다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Ifrit', url: 'https://en.wikipedia.org/wiki/Ifrit' },
        { label: 'Bodleian Library / Commons — Kitab al-Bulhan', url: 'https://commons.wikimedia.org/wiki/File:Kitab_al-Bulhan_---_devils_talking.jpg' }
      ]
    }
  },
  {
    id: 'azhdaha',
    no: 274,
    nameKo: '아즈다하',
    nameEn: 'AZHDAHA',
    nameOrig: 'Azhdaha / اژدها',
    aliases: ['아지 다하카', '페르시아 용'],
    region: 'middle-east',
    regionLabel: 'MIDDLE EAST',
    caseType: 'entity',
    tags: ['중동', '드래곤', '괴수'],
    summary: '고대 조로아스터교의 세 머리 사룡 아지 다하카에서 유래해, 산맥과 사막을 불태우며 영웅들의 시험대가 된 페르시아 신화의 거대한 용.',
    culture: ['페르시아 신화', '조로아스터교 전승'],
    origin: {
      firstRecorded: '조로아스터교 경전 《아베스타》(아지 다하카) 및 페르도시 《샤나메》(1010)',
      culture: '고대 이란·페르시아 조로아스터교 및 영웅 서사시 용 전승',
      spread: '이란·중앙아시아·코카서스·아나톨리아',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/azhdaha.webp',
      epigraph: '바위 능선인 줄 알았던 푸른 비늘이 통째로 일어섰다.',
      paragraphs: [
        '송유관 감시 드론이 추락한 협곡 바닥에서는 열기에 유리처럼 녹아내린 바위 벽면과 굽은 발톱 네 개가 암반을 긁은 깊은 홈만 회수됐다.',
        '마지막 열영상 송신분에는 협곡을 따라 30미터가 넘는 검푸른 비늘 몸통이 똬리를 풀고 기어오르며, 벌어진 턱에서 뿜은 열풍으로 드론 기압 센서를 순식간에 태워 버리는 찰나가 남아 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Chah-nameh_-_Bahram_V_kill_the_dragon.png (CC BY-SA 4.0)
      image: 'media/blue/azhdaha.webp',
      caption: '페르시아 대서사시 《샤나메(왕서)》 세밀화 〈용 아즈다하를 활로 쏘는 바흐람 구르〉 — 불꽃 갈기와 푸른 비늘을 지닌 페르시아 용 도상 (CC BY-SA 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '아즈다하(Aždahā)는 고대 조로아스터교 경전 《아베스타》의 사룡 아지 다하카에서 유래해 페르시아·중앙아시아 민속에 자리 잡은 거대한 용이다.',
            '원전에서는 세 개의 머리와 여섯 개의 눈을 지닌 거대한 뱀 괴수로, 후대 서사시 《샤나메》 세밀화에서는 불꽃과 독기를 내뿜는 화염 갈기의 거대 사룡으로 묘사되어 산맥과 수원을 점거하고 영웅의 시험대가 되었다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 조로아스터교 경전 《아베스타》에서 악신 앙그라 마이뉴가 창조한 세 머리·여섯 눈의 거대 뱀 ‘아지 다하카(Aži Dahāka)’에서 이름이 유래했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '페르도시의 대서사시 《샤나메》에서는 폭군 자하크(어깨에서 두 마리 뱀이 자란 왕)로 인간화되기도 하고, 로스탐·이스판디야르·바흐람 구르 같은 영웅들이 맞서 쓰러뜨리는 거대한 사룡(蛇龍)으로도 반복해 등장한다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '페르시아 세밀화의 화염 갈기 용 도상은 동아시아 용과 유럽 드래곤을 잇는 실크로드 용 미술의 핵심 고리로 평가되며, 현대 판타지 게임의 고룡 모티프로도 쓰인다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Azhdaha', url: 'https://en.wikipedia.org/wiki/Azhdaha' },
        { label: 'Wikimedia Commons — Shahnameh Bahram V kills the dragon', url: 'https://commons.wikimedia.org/wiki/File:Chah-nameh_-_Bahram_V_kill_the_dragon.png' }
      ]
    }
  },
  {
    id: 'girtablilu',
    no: 275,
    nameKo: '기르타블릴루',
    nameEn: 'GIRTABLILU',
    nameOrig: 'Girtablilu / Girtablullû',
    aliases: ['전갈인간', '아크라부아멜루'],
    region: 'middle-east',
    regionLabel: 'MIDDLE EAST',
    caseType: 'entity',
    tags: ['중동', '키메라', '괴수'],
    summary: '인간의 상반신과 전갈의 하반신·독침 꼬리를 지니고 태양이 뜨고 지는 마슈 산의 관문을 지키는 고대 메소포타미아 신화의 수호자.',
    culture: ['메소포타미아 신화'],
    origin: {
      firstRecorded: '우르 왕실 묘지 수금(기원전 약 2550년) 상감 장식 및 《길가메시 서사시》 제9토판',
      culture: '고대 수메르·아카드·바빌로니아 태양 관문 수호 신앙',
      spread: '메소포타미아 전역(수메르·아시리아·바빌로니아)',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/girtablilu.webp',
      epigraph: '쌍둥이 산의 문턱에 선 순간 그 시선만으로 피가 식었다.',
      paragraphs: [
        '무너진 지하 갱도 틈새로 내시경을 밀어 넣은 지 10초도 안 돼 100퍼센트였던 장비 배터리가 한 번에 방전됐고, 굴 밖 조사원 셋까지 동시에 심한 현기증과 오한으로 주저앉았다.',
        '신호가 끊기기 직전 모니터엔 빛 없는 동굴 문턱 양옆을 마주 보고 선 두 실루엣이 잡혔는데, 수염 난 인간의 상반신 아래로 갑각 덮인 거대한 전갈 꼬리가 치켜세워져 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Lyre_detail_(Royal_Cemetery_of_Ur).jpg (CC BY 2.0)
      image: 'media/blue/girtablilu.webp',
      caption: '우르 왕실 묘지 출토 황소 머리 수금(기원전 약 2550년) 조개 상감 장식 — 최하단 칸에 묘사된 전갈 꼬리를 지닌 기르타블릴루 (CC BY 2.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '기르타블릴루(Girtablullû, 아카드어 전갈인간)는 고대 메소포타미아 신화에서 태양이 뜨고 지는 마슈 산의 관문을 지키는 수호자다.',
            '인간의 머리·팔·상반신에 거대한 전갈의 하반신과 치켜든 독침 꼬리(때로는 새의 발과 날개)를 결합한 반인반수 도상으로, 눈빛만으로도 죽음을 부를 만큼 두려운 위엄을 지녔다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '기원전 2550년경 수메르 우르 왕실 묘지의 수금 상감 장식에 이미 등장하며, 바빌로니아 창조 서사시 《에누마 엘리시》에서는 티아마트가 신들과 싸우기 위해 낳은 열한 괴수 중 하나로 기록되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《길가메시 서사시》 제9토판에서 부부 한 쌍이 태양신 샤마시가 매일 드나드는 마슈(Mashu) 산의 관문을 지키는 존재로 등장한다. 그 눈빛은 죽음을 부를 만큼 두려우나, 길가메시의 반신 혈통을 알아보고 어둠의 통로를 열어 주었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '영화 《미이라 2》의 스콜피온 킹과 각종 판타지 게임의 전갈인간(스콜피온맨) 종족의 가장 오래된 역사적 원형이다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Scorpion man', url: 'https://en.wikipedia.org/wiki/Scorpion_man' },
        { label: 'Wikimedia Commons — Lyre detail (Royal Cemetery of Ur)', url: 'https://commons.wikimedia.org/wiki/File:Lyre_detail_(Royal_Cemetery_of_Ur).jpg' }
      ]
    }
  },
  {
    id: 'ugallu',
    no: 276,
    nameKo: '우갈루',
    nameEn: 'UGALLU',
    nameOrig: 'Ugallu / Great Weather-Beast',
    aliases: ['거대 폭풍짐승', '사자머리 수호령'],
    region: 'middle-east',
    regionLabel: 'MIDDLE EAST',
    caseType: 'entity',
    tags: ['중동', '키메라', '신격'],
    summary: '사자의 머리와 당나귀 귀, 맹금류의 발톱을 지니고 단검과 철퇴를 치켜들어 악령과 역병으로부터 궁전과 인간을 지키는 메소포타미아의 폭풍 수호령.',
    culture: ['메소포타미아 신화'],
    origin: {
      firstRecorded: '신아시리아 니네베 궁전 석조 부조(기원전 7세기, 대영박물관) 및 바빌로니아 주술 토판',
      culture: '고대 아시리아·바빌로니아 궁전 벽사(아프칼루) 신앙',
      spread: '메소포타미아 전역(니네베·님루드·바빌론)',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/ugallu.webp',
      epigraph: '단검을 든 짐승이 문설주를 지키는 한 열병은 넘지 못한다.',
      paragraphs: [
        '급성 출혈열이 돌던 사막 야전 병원의 비상 발전기가 꺼진 새벽 이후, 격리 병동 안에서 추가 감염자가 단 한 건도 나오지 않았다.',
        '그 밤 문설주 양옆에 사자 머리와 맹금류 발톱을 단 두 거구가 단검과 철퇴를 든 채 부동자세로 서 있는 걸 본 당직 의사는, 동이 튼 뒤 문턱 석재 위 깊게 패인 발톱 자국 두 쌍만 몰래 쓸어 덮었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Assyriska_palatsvakter.jpg (CC0)
      image: 'media/blue/ugallu.webp',
      caption: '대영박물관 소장 신아시리아 니네베 궁전 석조 부조 — 사자 머리와 맹금류 발톱을 지니고 단검과 철퇴를 든 수호령 우갈루(좌측) (CC0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '우갈루(Ugallu, ‘거대한 폭풍 짐승’)는 악령과 역병·불행으로부터 궁전과 인간을 지키는 고대 메소포타미아의 폭풍 수호 정령이다.',
            '사자의 머리에 쫑긋 선 당나귀 귀, 건장한 인간의 몸통과 맹금류의 발톱을 지녔으며, 오른손에 단검·왼손에 철퇴를 치켜든 모습으로 궁전 문설주와 부적에 새겨졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '본래 《에누마 엘리시》에서 티아마트가 낳은 열한 폭풍 괴수 중 하나였으나, 신아시리아 시대에 이르러 궁전 문설주 부조와 테라코타 부적으로 제작되는 강력한 벽사(辟邪) 수호자로 자리 잡았다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '오른손에 단검을 높이 쳐들고 왼손에 철퇴를 쥔 자세로 악령·역병·불행을 쫓아내며, 흔히 인간형 수호신 룰랄(Lulal)과 짝을 이루어 왕궁과 병자의 침상을 지켰다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '고대 아시리아 미술의 상징적 수호 괴수로서 고고학 다큐멘터리와 고대 근동 배경 판타지 작품의 가디언 원형으로 인용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Ugallu', url: 'https://en.wikipedia.org/wiki/Ugallu' },
        { label: 'British Museum / Commons — Assyrian Palace Relief (Ugallu)', url: 'https://commons.wikimedia.org/wiki/File:Assyriska_palatsvakter.jpg' }
      ]
    }
  },
  {
    id: 'kulullu',
    no: 277,
    nameKo: '쿨룰루',
    nameEn: 'KULULLU',
    nameOrig: 'Kulullu / Kulullû',
    aliases: ['어인 수호령', '바빌로니아 인어'],
    region: 'middle-east',
    regionLabel: 'MIDDLE EAST',
    caseType: 'entity',
    tags: ['중동', '수생', '키메라'],
    summary: '뿔 달린 신관을 쓴 수염 난 인간의 상반신에 잉어 비늘의 물고기 하반신을 지니고 물과 지혜의 신 에아를 보좌하는 메소포타미아의 어인 수호령.',
    culture: ['메소포타미아 신화'],
    origin: {
      firstRecorded: '고대 바빌로니아·신아시리아 코르사바드(두르샤루킨) 궁전 부조 및 주술 인형',
      culture: '고대 메소포타미아 엔키·에아(Ea) 심연의 물 신앙',
      spread: '메소포타미아 전역(바빌로니아·아시리아)',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/kulullu.webp',
      epigraph: '검은 물길이 열리자 수염 난 상반신이 손을 들었다.',
      paragraphs: [
        '고대 운하 지하 배수로에서 유독 가스가 뿜어져 나오기 2분 전, 수중 로봇은 이미 낯선 인영이 손짓해 준 우회 통로 쪽으로 방향을 틀어 대피 경로를 확보한 뒤였다.',
        '회수 뒤 돌려 본 2초 분량의 수중 영상에는 탁한 물속 굵은 잉어 비늘 하반신 위로, 길게 땋은 수염과 원뿔 관을 쓴 상반신이 두 팔을 들어 수문을 가리키는 모습이 담겨 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Fig39dagon_knecht.png (Public domain)
      image: 'media/blue/kulullu.webp',
      caption: '고대 아시리아 궁전 부조를 모사한 19세기 고전 판화 〈쿨룰루(Kulullû)〉 — 뿔 달린 신관을 쓴 수염 난 어인 수호령 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '쿨룰루(Kulullû, 여성형 쿨릴투·Kuliltu)는 고대 바빌로니아와 아시리아 신화에서 지혜와 심연의 신 에아(엔키)를 보좌하는 반인반어(半人半魚) 수호 존재다.',
            '뿔 달린 신관을 쓴 수염 난 인간의 상반신에 잉어 비늘로 덮인 거대한 물고기 하반신을 지녔으며, 악령을 막고 집안과 항해에 번영을 가져다주는 벽사 수호령으로 숭배되었다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '기원전 2천년기 바빌로니아 문헌과 신아시리아 사르곤 2세의 코르사바드(두르샤루킨) 궁전 해상 수송 부조에 선명하게 새겨져 있으며, 후대 유럽 인어(머맨) 도상의 가장 이른 조상 중 하나로 꼽힌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '지혜와 심연의 물(압수)을 관장하는 신 에아(수메르어 엔키)의 수행원으로, 악령을 막고 집안과 항해에 번영과 평안을 가져다주는 벽사 수호령으로 숭배되어 점토 소상을 집 바닥에 묻는 의례가 행해졌다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '초기 고고학계에서 서셈족의 신 ‘다곤(Dagon)’과 혼동되며 러브크래프트 신화의 심해 어인 모티프에도 간접적인 영향을 주었다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Kulullû', url: 'https://en.wikipedia.org/wiki/Kulull%C3%BB' },
        { label: 'Wikimedia Commons — Fig39dagon knecht.png', url: 'https://commons.wikimedia.org/wiki/File:Fig39dagon_knecht.png' }
      ]
    }
  },
  {
    id: 'ziz',
    no: 278,
    nameKo: '지즈',
    nameEn: 'ZIZ',
    nameOrig: 'Ziz / זִיז',
    aliases: ['천공의 거조', '지즈 괴조'],
    region: 'middle-east',
    regionLabel: 'MIDDLE EAST',
    caseType: 'entity',
    tags: ['중동', '괴조', '거인'],
    summary: '바다의 리바이어던, 땅의 베헤모스와 함께 하늘을 지배하며 두 날개를 펼치면 태양마저 가린다는 유대 신화의 태초 거대 괴조.',
    culture: ['유대 신화'],
    origin: {
      firstRecorded: '구약성경 《시편》 50:11·80:13, 바빌로니아 탈무드(바바 바트라) 및 13세기 《암브로시아 성경》 채색 사본',
      culture: '고대 유대교 아가다(Aggadah) 종말론·삼대 거수 전승',
      spread: '고대 레반트·중동 및 유럽 유대 공동체',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/ziz.webp',
      epigraph: '구름 위로 펼쳐진 두 날개가 정오의 태양을 가렸다.',
      paragraphs: [
        '구름층도 행성 통과 궤도도 없던 적도 지표가 9분간 한꺼번에 어둠에 잠겼고, 상층부를 때리던 열풍 전선마저 그 시간 이후 단숨에 꺾였다.',
        '고고도 기상 위성의 감광 관측 컷에 찍힌 거대 그림자의 윤곽은 폭 수십 킬로미터에 달하는 깃털 날개 한 쌍이었으며, 지상 관측자들은 하늘 끝에서 맹금 울음처럼 길게 울린 저주파 굉음만 들었다고 적었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Lev-Beh-Ziz.jpg (Public domain)
      image: 'media/blue/ziz.webp',
      caption: '13세기 유대 필사본 《암브로시아 성경》 채색 삽화 — 하늘의 거조 지즈(좌상단), 땅의 베헤모스(좌하단), 바다의 리바이어던(우측) (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '지즈(Ziz)는 유대교 아가다(전승 문학)에 등장하는 태초의 삼대 거수 중 하늘을 지배하는 초대형 괴조다.',
            '그리핀을 닮은 상상 초월의 거조로서 발목은 심해 바닥에 닿고 머리는 하늘에 닿으며, 두 날개를 펼치면 태양을 가려 파괴적인 남풍으로부터 대지를 지킨다고 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '구약성경 《시편》 50편 11절과 80편 13절에 언급된 히브리어 ‘지즈 사다이(들의 짐승/움직이는 것)’를 후대 랍비 문헌과 탈무드·미드라시가 하늘의 거대 새로 해석하며 서사가 정립되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '발목은 깊은 바다 바닥에 닿고 머리는 하늘에 닿을 만큼 거대하며, 날개를 펼치면 태양을 가려 파괴적인 남풍으로부터 대지를 지킨다. 세상의 끝날에는 리바이어던·베헤모스와 함께 의인들의 잔치에 올려진다고 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '베헤모스·리바이어던과 짝을 이루는 하늘의 최강 괴수 원형으로 현대 판타지 소설과 게임의 전설급 거조 보스로 자주 인용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Ziz', url: 'https://en.wikipedia.org/wiki/Ziz' },
        { label: 'Ambrosian Bible (13th c.) / Commons — Leviathan, Behemoth and Ziz', url: 'https://commons.wikimedia.org/wiki/File:Lev-Beh-Ziz.jpg' }
      ]
    }
  },
  {
    id: 'shedim',
    no: 279,
    nameKo: '셰딤',
    nameEn: 'SHEDIM',
    nameOrig: 'Shedim / שֵׁדִים',
    aliases: ['셰드', '황야의 악령'],
    region: 'middle-east',
    regionLabel: 'MIDDLE EAST',
    caseType: 'entity',
    tags: ['중동', '악마', '유령'],
    summary: '천사처럼 날개와 예지력을 지니고 인간처럼 먹고 번식하지만, 발바닥에 수탉의 발자국을 남긴다는 고대 유대 전승의 영적 존재.',
    culture: ['유대 신화', '메소포타미아 신화'],
    origin: {
      firstRecorded: '구약성경 《신명기》 32:17·《시편》 106:37, 바빌로니아 탈무드(하기가 16a) 및 18세기 마법 필사본',
      culture: '고대 유대교 탈무드·민속 영령 전승(아카드어 셰두와 어원 공유)',
      spread: '고대 레반트·바빌로니아 및 유대 디아스포라',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/shedim.webp',
      epigraph: '침대 곁 재에 수탉 발자국이 찍혔다면 사람이 아니다.',
      paragraphs: [
        "문과 창을 모두 잠근 석조 주택 침실 바닥에 목탄 재를 뿌렸다. 천장에서 내려오는 발소리의 주인을 가리려던 시험이었다.",
        "새벽 두 시, 허공 아래 재 위로 거대한 세 갈래 수탉 발자국이 찍히더니 침대 머리맡 앞에서 멈춘 뒤 천장 쪽으로 사라졌다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Compendium_rarissimum_totius_Artis_Magicae._Wellcome_L0027769.jpg (CC BY 4.0)
      image: 'media/blue/shedim.webp',
      caption: '웰컴 컬렉션 소장 18세기 마법 필사본 《Compendium rarissimum》 도판 — 탈무드에서 셰딤의 왕으로 불리는 아스모다이(날개와 발톱 달린 다리) (CC BY 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '셰딤(Shedim, 단수 셰드·Shed)은 유대교 경전과 탈무드에 등장하는 영적 존재이자 악령 집단이다.',
            '천사처럼 날개와 예지력을 지녀 하늘을 오가는 한편 인간처럼 먹고 마시며 죽음을 맞는 중간적 존재로, 평소 눈에 보이지 않으나 침대 주위에 재를 뿌려 두면 수탉의 발자국을 남긴다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '어원은 고대 메소포타미아의 수호령 ‘셰두(Shedu, 라마수)’와 연결되나, 《신명기》 32장 17절과 《시편》 106편 37절에서 이방 신·악령을 가리키는 말로 쓰이면서 유대 전승에 정착했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '바빌로니아 탈무드에 따르면 셰딤은 평소 눈에 보이지 않으나 침대 주위에 재를 뿌려 두면 아침에 수탉 발자국이 남아 존재를 확인할 수 있다고 하며, 아스모다이(아슈메다이)가 이들의 왕으로 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '서양 악마학과 오컬트 문학, 판타지 게임에서 보이지 않는 중간계 정령·악령의 고전적 원형으로 다뤄진다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Shedim', url: 'https://en.wikipedia.org/wiki/Shedim' },
        { label: 'Wellcome Collection — Compendium rarissimum (Asmodai)', url: 'https://commons.wikimedia.org/wiki/File:Compendium_rarissimum_totius_Artis_Magicae._Wellcome_L0027769.jpg' }
      ]
    }
  },
  {
    id: 'buraq',
    no: 280,
    nameKo: '부라크',
    nameEn: 'BURAQ',
    nameOrig: 'Buraq / البراق',
    aliases: ['알부라크', '번개 천마'],
    region: 'middle-east',
    regionLabel: 'MIDDLE EAST',
    caseType: 'entity',
    tags: ['중동', '키메라'],
    summary: '번개처럼 빠른 속도로 시선이 닿는 지평선 끝까지 한 걸음에 도약하며, 인간의 얼굴과 날개, 공작 꼬리를 지닌 이슬람 전승의 천마.',
    culture: ['이슬람 전승', '페르시아·무굴 미술'],
    origin: {
      firstRecorded: '이슬람 하디스(사히 알부하리·이스라와 미라즈 전승) 및 18세기 데칸 세밀화(메트로폴리탄 미술관)',
      culture: '이슬람교 야간 여행(이스라) 및 승천(미라즈) 신앙·페르시아 세밀화',
      spread: '중동·페르시아·인도·동남아시아 이슬람권 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/buraq.webp',
      epigraph: '지평선 끝에 닿은 발굽은 번개보다 먼저 일곱 문을 건넜다.',
      paragraphs: [
        '달 없는 사막 밤하늘 지평선에서 천정까지 단 한 번의 도약처럼 이어진 푸른 백광의 호선이 스친 직후, 천문대 일대의 정전기가 순식간에 사라졌다.',
        '전천 광각 카메라 0.08초 노출 컷에 걸린 건 왕관을 쓴 고요한 얼굴과 양옆으로 펼쳐진 흰 날개였고, 이튿날 아침 암반 위에는 말발굽보다 작고 단아한 자국 한 쌍만 백 미터 간격으로 두 번 찍혀 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Al_Buraq_-_1770-75.jpg (Public domain)
      image: 'media/blue/buraq.webp',
      caption: '1770~1775년경 인도 데칸 지방 세밀화 〈알부라크(Al-Buraq)〉 — 왕관을 쓴 인간의 얼굴과 날개, 합성수 몸체로 장식된 천마 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '부라크(al-Burāq, ‘번개’·‘섬광’)는 이슬람 전승에서 선지자 무함마드의 야간 여행(이스라)과 승천(미라즈)을 실어 나른 신성한 천마다.',
            '노새보다 작고 당나귀보다 큰 눈부신 흰 천마로 기록되었고, 페르시아·무굴 세밀화에서는 왕관을 쓴 인간의 얼굴과 날개, 화려한 공작 꼬리를 지녀 시선이 닿는 지평선 끝까지 한 걸음에 도약하는 영수로 그려졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '아랍어 ‘바르크(barq, 번개)’에서 이름이 비롯되었으며, 《사히 알부하리》 등 정통 하디스에 선지자 무함마드의 야간 여행(이스라)과 승천(미라즈)을 실어 나른 탈것으로 기록되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '한 걸음을 내디딜 때마다 시선이 닿는 지평선 끝까지 도달할 만큼 빠르며, 하룻밤 사이에 메카에서 예루살렘(성전산)을 거쳐 천국으로 올라갔다 돌아왔다고 전해진다. 이전의 아브라함 등 예언자들도 탔다는 전승이 있다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '이슬람 세밀화 예술의 대표적 환수 도상으로, 중동·남아시아 미술사와 신화 백과에서 날개 달린 천마의 상징으로 널리 소개된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Buraq', url: 'https://en.wikipedia.org/wiki/Buraq' },
        { label: 'Wikimedia Commons — Al Buraq (1770-75 Deccan miniature)', url: 'https://commons.wikimedia.org/wiki/File:Al_Buraq_-_1770-75.jpg' }
      ]
    }
  },
  {
    id: 'div',
    no: 281,
    nameKo: '디브',
    nameEn: 'DIV',
    nameOrig: 'Div / دیو',
    aliases: ['다에바', '백색 마왕 디브'],
    region: 'middle-east',
    regionLabel: 'MIDDLE EAST',
    caseType: 'entity',
    tags: ['중동', '악마', '거인'],
    summary: '뿔과 엄니, 얼룩무늬 거구를 지니고 어두운 동굴과 황야에 숨어 살며 요술과 괴력으로 영웅들과 맞서는 페르시아 신화의 악마 거인.',
    culture: ['페르시아 신화', '조로아스터교 전승'],
    origin: {
      firstRecorded: '조로아스터교 경전 《아베스타》(다에바) 및 페르도시 《샤나메》(1010, 백색 디브)',
      culture: '고대 이란 조로아스터교 및 페르시아 영웅 서사시 악마 전승',
      spread: '이란·코카서스·중앙아시아·터키',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/div.webp',
      epigraph: '동굴에서 일어난 흰 털과 굽은 뿔이 산을 들어 올렸다.',
      paragraphs: [
        '좁은 석회암 동굴 입구를 기어 들어가 지하 공동에 다다른 탐사대가 플래시를 터뜨린 건, 검은 바위 한가운데 몸을 말고 잠든 흰 점박이 털의 거구를 발견한 직후였다.',
        '셔터 소리에 두 눈을 뜬 거구가 굽은 뿔을 세우고 동굴 기둥을 움켜쥐자 천장에서 암석이 무너져 내렸고, 대원들은 장비 가방만 버려둔 채 지상으로 몸을 뺐다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Rostam_killing_the_White_Demon.jpg (Public domain)
      image: 'media/blue/div.webp',
      caption: '페르시아 서사시 《샤나메》 세밀화 〈백색 디브(Div-e Sepid)를 쓰러뜨리는 로스탐〉 — 검은 동굴 안에서 뿔 달린 백색 거인 마왕과 격투하는 장면 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '디브(Dīv, 고대 이란어 다에바·Daeva)는 페르시아 신화와 중앙아시아·코카서스 민속에서 요술과 괴력으로 영웅들과 맞서는 악마 거인이다.',
            '거대한 뿔과 엄니, 긴 꼬리, 얼룩무늬나 흰털이 덮인 거구의 마왕 형상으로 묘사되며, 어두운 동굴과 황야에 숨어 살며 변신술과 마법으로 인간 세계를 위협한다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '인도-이란어군에서 본래 신을 뜻하던 말(산스크리트어 ‘데바’)이었으나, 조로아스터교 개혁을 거치며 거짓과 혼돈을 따르는 악신 ‘다에바’로 반전되었고 페르시아 서사시에서 요술과 괴력의 마왕 ‘디브’로 정착했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '《샤나메》에서 영웅 로스탐이 일곱 시련 끝에 마잔다란의 어두운 동굴로 들어가 맹인이 된 왕의 눈을 고칠 피를 얻기 위해 쓰러뜨린 ‘백색 디브(Div-e Sepid)’와, 로스탐을 바다에 던진 ‘아크완 디브’가 가장 유명하다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '페르시아 세밀화의 대표적 마왕 도상으로, 판타지 게임 《페르시아의 왕자》와 《여신전생》 등에서 사막과 동굴의 거대 악마로 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Daeva / Div', url: 'https://en.wikipedia.org/wiki/Daeva' },
        { label: 'Wikimedia Commons — Rostam killing the White Demon', url: 'https://commons.wikimedia.org/wiki/File:Rostam_killing_the_White_Demon.jpg' }
      ]
    }
  },
  {
    id: 'pegasus',
    no: 282,
    nameKo: '페가수스',
    nameEn: 'PEGASUS',
    nameOrig: 'Pegasus / Πήγασος',
    aliases: ['페가소스', '날개 달린 천마'],
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '괴수'],
    summary: '메두사의 목에서 솟아올라 영웅 벨레로폰과 함께 키메라를 무찌르고, 발굽으로 바위를 차 영감의 샘을 열었다는 그리스 신화의 순백 천마.',
    culture: ['그리스 신화'],
    origin: {
      firstRecorded: '헤시오도스 《신통기》(기원전 8세기) 및 기원전 5세기 아티카 적회식 도기',
      culture: '고대 그리스 영웅·천마 신화',
      spread: '지중해·유럽 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/pegasus.webp',
      epigraph: '마른 봉우리에 발굽이 박히자 맑은 샘이 터졌다.',
      paragraphs: [
        "고산 절벽의 깊은 말발굽 자국 하나에서 지도에도 없던 차가운 광천수가 솟구치기 시작했다.",
        "지질 측량 대원의 5초짜리 영상 속 젖은 암반 끝엔 독수리 날개를 편 흰 말이 서 있었다. 말은 날개 두 번을 펄럭이고 잿빛 구름 속으로 수직 상승했다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Pegasos_Staatliche_Antikensammlungen_2504.jpg (Public domain)
      image: 'media/blue/pegasus.webp',
      caption: '기원전 5세기 아티카 적회식 레키토스(뮌헨 고대유물박물관 소장) — 날개를 펼치고 도약하는 페가수스 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '페가수스(Pegasus, 그리스어 페가소스)는 그리스 신화에 등장하는 순백의 날개 달린 신마(神馬)로, 영웅의 동반자이자 시적 영감의 상징이다.',
            '메두사의 목에서 쏟아진 피로 태어난 순백 천마로서 거대한 두 날개로 창공을 가르고, 발굽으로 바위를 차 뮤즈들의 영감의 샘을 열며 제우스의 벼락을 나르는 힘을 지녔다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '헤시오도스의 《신통기》에 따르면 페르세우스가 고르곤 메두사의 목을 베었을 때 쏟아진 피에서 거인 크리사오르와 함께 태어났으며, 대양(오케아노스)의 샘(페게) 근처에서 태어나 이름이 붙었다고 한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '아테나 여신이 준 황금 굴레로 길들여진 뒤 영웅 벨레로폰을 태우고 불 뿜는 괴수 키메라를 퇴치했다. 또한 헬리콘산 바위를 발굽으로 걷어차 뮤즈들의 영감의 샘 ‘히포크레네’를 열었으며, 끝내 제우스의 벼락을 나르다 별자리가 되었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '유니콘과 함께 서양 판타지 환수의 양대 상징으로 자리 잡았으며, 문학·항공·예술과 게임 전반에서 비상의 상징으로 쓰인다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Pegasus', url: 'https://en.wikipedia.org/wiki/Pegasus' },
        { label: 'Staatliche Antikensammlungen / Commons — Pegasos Lekythos', url: 'https://commons.wikimedia.org/wiki/File:Pegasos_Staatliche_Antikensammlungen_2504.jpg' }
      ]
    }
  },
  {
    "id": "echidna",
    "no": 283,
    "nameKo": "에키드나",
    "nameEn": "ECHIDNA",
    "nameOrig": "Echidna / Ἔχιδνα",
    "aliases": [
      "괴물들의 어머니",
      "반인반사 괴수"
    ],
    "region": "greco-roman",
    "regionLabel": "GREECE",
    "caseType": "entity",
    "tags": [
      "그리스",
      "괴수",
      "키메라"
    ],
    "summary": "아름다운 여인의 상반신과 거대한 얼룩 뱀의 하반신을 지니고 티폰과의 사이에서 케르베로스·히드라·키메라를 낳은 그리스 신화의 ‘괴물들의 어머니’.",
    "culture": [
      "그리스 신화"
    ],
    "origin": {
      "firstRecorded": "헤시오도스 《신통기》(기원전 8세기) 및 이탈리아 보마르초 정원 석조상(16세기)",
      "culture": "고대 그리스 지하 동굴 괴수 계보 신화",
      "spread": "고대 그리스·지중해 전역",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "graeae",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "헤시오도스 《신통기》에서 바다 태초신 포르키스와 케토의 후손 계보로 함께 기록된 그리스 괴수 혈통"
      }
    ],
    "relatedIds": [
      "graeae"
    ],
    "ready": true,
    "red": {
      "image": "media/red/echidna.webp",
      "epigraph": "고운 노랫소리 아래 바닥을 훑는 건 뱀의 두 꼬리였다.",
      "paragraphs": [
        "수직 갱도에 내린 로프 카메라 케이블을 조사팀이 끊고 입구를 폐쇄한 건 어둠 속 소리 때문이었다.",
        "조명이 닿은 선반 위에서 늙지 않은 여인의 상반신이 굵은 비늘 꼬리 두 갈래를 바위 틈에 감고 돌아섰다. 그 등 뒤에선 짐승 수십 마리의 으르렁거림이 한꺼번에 밀려 나왔다."
      ]
    },
    "blue": {
      "image": "media/blue/echidna.webp",
      "caption": "이탈리아 보마르초 괴물의 정원(16세기)에 세워진 에키드나 석조 조각상 — 여인의 상반신과 두 갈래 뱀 꼬리 하반신 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "에키드나(Echidna, ‘독사’)는 그리스 신화에서 폭풍 거인 티폰과의 사이에서 케르베로스·히드라·키메라 등을 낳은 ‘괴물들의 어머니’다.",
            "허리 위는 매혹적인 여인, 허리 아래는 거대한 얼룩 독사의 몸통을 지닌 불멸의 반인반사 괴수로, 어두운 지하 동굴에 깃들어 날고기를 먹는다고 묘사된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "헤시오도스의 《신통기》에서 킬리키아의 아리마 지하 동굴에 살며 날고기를 먹는 존재로 묘사되었다. 폭풍 괴수 티폰(Typhon)의 배우자이다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "티폰과의 사이에서 케르베로스, 오르트로스, 레르나의 히드라, 키메라, 스핑크스, 네메아의 사자 등 그리스 신화 대표 괴수들을 낳았다. 아폴로도로스의 《비블리오테케》에 따르면 잠든 사이 백 눈의 거인 아르고스 파놉테스에게 죽음을 맞았다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "고대 그리스 괴수 계보의 핵심 원형으로 판타지 게임·소설에서 반인반사 여왕이나 괴수들의 모신으로 자주 재해석된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Echidna (mythology)",
          "url": "https://en.wikipedia.org/wiki/Echidna_(mythology)"
        },
        {
          "label": "Wikimedia Commons — Echidna at Parco dei Mostri",
          "url": "https://commons.wikimedia.org/wiki/File:Echidna_-_Parco_dei_Mostri_-_Bomarzo,_Italy_-_DSC02642.jpg"
        }
      ]
    }
  },
  {
    id: 'stymphalian-birds',
    no: 284,
    nameKo: '스팀팔로스 새',
    nameEn: 'STYMPHALIAN BIRDS',
    nameOrig: 'Stymphalian Birds / Στυμφαλίδες ὄρνιθες',
    aliases: ['스팀팔리데스', '청동 깃털 괴조'],
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '괴조', '괴수'],
    summary: '청동 부리와 날카로운 금속 깃털을 화살처럼 쏘아 대며 독성 배설물로 대지를 황폐화하던 그리스 신화의 식인 괴조 떼.',
    culture: ['그리스 신화'],
    origin: {
      firstRecorded: '기원전 6세기 아티카 흑회식 암포라(대영박물관) 및 아폴로도로스 《비블리오테케》',
      culture: '고대 그리스 헤라클레스 12과업(제6과업) 신화',
      spread: '고대 그리스 아카디아·지중해 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/stymphalian-birds.webp',
      epigraph: '갈대숲에 쇳소리가 울린 뒤로 청동 깃털이 비처럼 쏟아졌다.',
      paragraphs: [
        '습지 조류 관측소의 강화유리 지붕과 차량 보닛을 뚫고 박힌 것은 탄환이 아니라 길이 25센티미터짜리 날카로운 구리 합금 깃털 수십 개였다.',
        '새벽 안개 속 왜가리 크기의 검은 새 떼가 비상하며 날개를 떨자 쇠 비처럼 쏟아져 내렸던 깃털들이고, 비상 경보 사이렌이 울리자 일제히 산 너머로 흩어진 뒤 주변 풀은 하루 만에 검게 말라죽었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Herakles_Stymphalian_BM_B163.jpg (Public domain)
      image: 'media/blue/stymphalian-birds.webp',
      caption: '기원전 540년경 아티카 흑회식 암포라(대영박물관 소장) — 투석기로 스팀팔로스 새 떼를 격추하는 헤라클레스 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '스팀팔로스 새(Stymphalian Birds)는 그리스 아카디아의 스팀팔로스 호수 늪지대에 서식하던 전쟁신 아레스 소속의 식인 괴조 떼다.',
            '단단한 청동 부리와 발톱을 지녔고 날카로운 금속 깃털을 화살처럼 쏘아 사람과 가축을 사냥하며, 독성 배설물로 대지를 황폐화한다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '아폴로도로스 《비블리오테케》와 파우사니아스의 기록에서 헤라클레스 12과업 중 여섯 번째 과업의 표적으로 정립되었으며, 기원전 6세기 그리스 도기에도 생생히 묘사되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '청동으로 된 부리와 발톱을 지녔고 날카로운 금속 깃털을 화살처럼 발사해 사람과 가축을 공격했다. 헤라클레스는 아테나에게 받은 헤파이스토스제 청동 딸랑이(크로탈라)를 울려 새들을 놀라게 해 하늘로 띄운 뒤 독화살과 투석기로 쫓아냈다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '금속 깃털을 발사하는 군집 괴조의 원형으로 《갓 오브 워》와 판타지 RPG의 대표적 공중 몬스터 모티프로 널리 쓰인다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Stymphalian birds', url: 'https://en.wikipedia.org/wiki/Stymphalian_birds' },
        { label: 'British Museum / Commons — Herakles and Stymphalian Birds (B163)', url: 'https://commons.wikimedia.org/wiki/File:Herakles_Stymphalian_BM_B163.jpg' }
      ]
    }
  },
  {
    id: 'ladon',
    no: 285,
    nameKo: '라돈',
    nameEn: 'LADON',
    nameOrig: 'Ladon / Λάδων',
    aliases: ['황금사과 수호룡', '헤스페리데스의 용'],
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '드래곤', '괴수'],
    summary: '백 개의 머리로 각기 다른 소리를 내며 잠들지 않는 눈으로 헤스페리데스 정원의 황금 사과나무를 휘감고 지키는 그리스 신화의 수호룡.',
    culture: ['그리스 신화'],
    origin: {
      firstRecorded: '헤시오도스 《신통기》(기원전 8세기) 및 뮌헨 고대유물박물관 로마 테라코타 부조',
      culture: '고대 그리스 헤라클레스 12과업(제11과업)·용자리 신화',
      spread: '고대 그리스·로마 지중해 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/ladon.webp',
      epigraph: '황금 사과나무를 휘감은 비늘은 결코 눈을 감지 않는다.',
      paragraphs: [
        "절벽 과수원에서 실종된 채집가의 마지막 수첩 기록이다. “황금빛 열매가 열린 고목에 손을 뻗자, 줄기를 감은 청동빛 비늘 뱀의 숱한 머리가 솟아올라 백 가지 짐승의 울음을 토했다.”",
        "옆엔 썩지 않은 열매 하나와 나선형 비늘 자국이 남았다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Herakles_Ladon_Staatliche_Antikensammlungen_SL89.jpg (Public domain)
      image: 'media/blue/ladon.webp',
      caption: '고대 로마 테라코타 원반 부조(뮌헨 고대유물박물관 소장) — 황금 사과나무를 휘감고 헤라클레스와 대치하는 수호룡 라돈 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '라돈(Ladon)은 그리스 신화에서 서쪽 끝 헤스페리데스의 정원에 자라는 불멸의 황금 사과나무를 지키는 거대한 수호룡이다.',
            '백 개의 머리를 지녀 각기 다른 소리로 포효하고 결코 잠들지 않는 눈으로 사과나무를 휘감고 감시하는 용으로 묘사됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '헤시오도스의 《신통기》에서 포르키스와 케토의 자식(후대 전승에서는 티폰과 에키드나의 자식)으로 기록되었으며, 헤라 여신이 황금 사과를 지키기 위해 정원에 배치했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '아폴로도로스의 《비블리오테케》에서는 백 개의 머리를 지녀 각기 다른 소리를 내고 결코 잠들지 않는다고 묘사된다. 헤라클레스의 열한 번째 과업에서 활에 맞아 쓰러진 뒤, 헤라가 그 충성을 기려 밤하늘의 용자리(Draco)로 올렸다고 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '보물과 성스러운 나무를 지키는 잠들지 않는 용(보물 수호룡) 원형의 대표적 사례로 문학과 판타지 창작물에서 꾸준히 인용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Ladon (mythology)', url: 'https://en.wikipedia.org/wiki/Ladon_(mythology)' },
        { label: 'Staatliche Antikensammlungen / Commons — Herakles and Ladon (SL89)', url: 'https://commons.wikimedia.org/wiki/File:Herakles_Ladon_Staatliche_Antikensammlungen_SL89.jpg' }
      ]
    }
  },
  {
    id: 'geryon',
    no: 286,
    nameKo: '게리온',
    nameEn: 'GERYON',
    nameOrig: 'Geryon / Γηρυών',
    aliases: ['게리오네스', '세 몸의 거인'],
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '거인', '괴수'],
    summary: '허리 위가 세 명의 완전한 무장 전사로 이어진 몸을 지니고 서쪽 끝 섬에서 붉은 소 떼를 지키던 그리스 신화의 거인 전사.',
    culture: ['그리스 신화'],
    origin: {
      firstRecorded: '헤시오도스 《신통기》·스테시코로스 《게리오네이스》 및 루브르 박물관 흑회식 암포라(기원전 540년경)',
      culture: '고대 그리스 헤라클레스 12과업(제10과업) 신화',
      spread: '고대 그리스·이베리아·지중해 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/geryon.webp',
      epigraph: '방패 하나를 뚫어도 같은 허리 위엔 둘이 더 남았다.',
      paragraphs: [
        '붉은 소 떼를 노리고 해안 목장 경계선으로 들이닥쳤던 밀렵 차량은 전조등을 켠 지 10초도 못 돼 엔진까지 한꺼번에 꺼지며 멈춰 섰다.',
        '야간 감시 영상 속 안개 낀 초원 한가운데엔 단일 하반신 위로 세 머리와 여섯 팔을 부채처럼 펼친 거인이 서서, 차를 향해 세 상반신으로 동시에 창을 치켜들고 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Heracles_Geryon_Louvre_F55.jpg (Public domain)
      image: 'media/blue/geryon.webp',
      caption: '기원전 540년경 아티카 흑회식 암포라(루브르 박물관 소장) — 세 개의 무장 상반신을 지닌 거인 게리온과 싸우는 헤라클레스 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '게리온(Geryon, 그리스어 게리오네스)은 그리스 신화에서 서쪽 끝 에리테이아 섬의 붉은 소 떼를 지키던 최강의 필멸 거인 전사다.',
            '하나의 허리 위에 세 명의 완전한 무장 전사(세 개의 머리·세 개의 몸통·여섯 개의 팔)가 이어진 거구로, 방패와 창을 한꺼번에 휘두르는 압도적 전투력을 지녔다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '크리사오르와 칼리로에의 아들이며, 헤시오도스의 《신통기》와 스테시코로스의 서사시 《게리오네이스》에 등장한다. 두 머리 사냥개 오르트로스와 함께 붉은 소 떼를 길렀다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '헤라클레스의 열 번째 과업인 ‘게리온의 붉은 소 떼 가져오기’에서 헤라클레스와 격전을 벌였으며, 헤라클레스가 히드라 독화살 한 발로 세 몸통을 일직선으로 꿰뚫어 쓰러뜨렸다. 훗날 단테의 《신곡》 지옥편에서는 사기를 상징하는 괴수로 재해석되었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '단테 《신곡》과 그리스 신화 양쪽에서 영감을 받아 문학·만화·게임에서 다중 신체 거인 또는 사기의 수호수로 자주 차용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Geryon', url: 'https://en.wikipedia.org/wiki/Geryon' },
        { label: 'Louvre / Commons — Heracles and Geryon (F55)', url: 'https://commons.wikimedia.org/wiki/File:Heracles_Geryon_Louvre_F55.jpg' }
      ]
    }
  },
  {
    id: 'hecatoncheires',
    no: 287,
    nameKo: '헤카톤케이레스',
    nameEn: 'HECATONCHEIRES',
    nameOrig: 'Hecatoncheires / Ἑκατόγχειρες',
    aliases: ['백수거인', '브리아레오스'],
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '거인', '신격'],
    summary: '백 개의 팔과 쉰 개의 머리를 지니고 티타노마키아에서 산봉우리를 집어 던져 제우스의 승리를 이끌고 타르타로스의 간수가 된 태초의 거인 삼형제.',
    culture: ['그리스 신화'],
    origin: {
      firstRecorded: '헤시오도스 《신통기》·호메로스 《일리아스》 1권 및 존 플랙스먼 판화(1795)',
      culture: '고대 그리스 태초 신화·티타노마키아 전승',
      spread: '고대 그리스·유럽 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/hecatoncheires.webp',
      epigraph: '지하 감옥의 청동 문은 백 개의 손이 붙들고 있었다.',
      paragraphs: [
        '심해 해저 케이블 탐사선이 규모 6.4 지진 직후 포착한 소나 기록이다. 깊은 단층 절벽 틈새에서 거대한 두상 주위로 셀 수 없이 많은 팔들이 부채꼴로 뻗어 나와 무너지는 해저 암반 수십 개를 동시에 붙잡고 있었다.',
        '그 수많은 팔이 심연 아래로 가라앉자 여진은 일순간 멎었고, 수중 청음기에는 거대한 지하 감옥의 철문을 닫는 듯한 쇠사슬 마찰음만 길게 남았다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:(2)_Flaxman_Ilias_1793,_gestochen_1795,_185_x_251_mm.jpg (Public domain)
      image: 'media/blue/hecatoncheires.webp',
      caption: '존 플랙스먼 《일리아스》 동판화(1795) — 테티스의 부름을 받고 바다에서 수많은 팔을 뻗으며 솟아오르는 백수거인 브리아레오스 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '헤카톤케이레스(Hecatoncheires, ‘백 개의 손을 가진 자들’)는 우라노스와 가이아 사이에서 태어난 브리아레오스·코토스·기에스 세 거인 형제다.',
            '각자 백 개의 팔과 쉰 개의 머리를 지닌 태초의 거구로서 한 번에 바위 삼백 개를 산봉우리째 던지는 가공할 힘을 휘둘렀으며, 티타노마키아 승리 후 타르타로스의 간수가 되었다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '헤시오도스의 《신통기》에서 흉측한 모습과 가공할 힘 때문에 아버지 우라노스에게 땅속 타르타로스에 감금되었으나, 티탄족과의 전쟁(티타노마키아) 때 제우스가 이들을 해방했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '삼형제는 백 개의 손으로 한 번에 바위 삼백 개를 티탄족에게 퍼부어 올림포스 신들의 승리를 결정지었고, 전쟁 후 패배한 티탄들이 갇힌 타르타로스의 간수가 되었다. 《일리아스》에서는 브리아레오스가 신들의 반란에서 제우스를 구해 낸다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '수많은 팔을 지닌 초거대 거인의 원형으로 《파이널 판타지》·《여신전생》·《갓 오브 워》 등 현대 게임과 문학에 널리 차용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Hecatoncheires', url: 'https://en.wikipedia.org/wiki/Hecatoncheires' },
        { label: 'Wikimedia Commons — Flaxman Iliad Briareus (1795)', url: 'https://commons.wikimedia.org/wiki/File:(2)_Flaxman_Ilias_1793,_gestochen_1795,_185_x_251_mm.jpg' }
      ]
    }
  },
  {
    id: 'lamia',
    no: 288,
    nameKo: '라미아',
    nameEn: 'LAMIA',
    nameOrig: 'Lamia / Λάμια',
    aliases: ['식아 요괴 라미아', '뱀 여인 라미아'],
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '괴수', '변신'],
    summary: '헤라의 저주로 자식을 잃고 잠들지 못하는 광기에 빠져, 밤마다 아이들을 노리고 청년들을 유혹하는 고대 그리스 신화의 요괴.',
    culture: ['그리스 신화', '유럽 중세 동물지'],
    origin: {
      firstRecorded: '디오도로스 시켈로스·아리스토파네스·필로스트라토스 및 에드워드 톱셀 《네발짐승의 역사》(1607)',
      culture: '고대 그리스 식아(食兒) 악령·중세 동물지 요괴 전승',
      spread: '고대 그리스·로마·유럽 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/lamia.webp',
      epigraph: '잠들지 못하는 여인은 밤마다 두 눈을 빼어 잔에 담았다.',
      paragraphs: [
        '자정 종소리가 거실에서 울리기 직전까지, 해안 별장 복도 끝 아이 방 문고리를 잡으려던 여인은 탁자 위 빈 유리잔에 자신의 두 눈알을 조심스레 올려놓고 있었다.',
        '텅 빈 눈구멍을 한 채 문턱을 넘으려던 여인은 거실 홈캠의 작동음이 들리자 하반신이 비늘 덮인 짐승처럼 길게 늘어나며 어둠 속으로 미끄러져 사라졌다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Topsell-91.jpg (Public domain)
      image: 'media/blue/lamia.webp',
      caption: '에드워드 톱셀 《네발짐승의 역사》(1607) 목판화 〈라미아(Lamia)〉 — 여인의 얼굴과 비늘 덮인 짐승의 몸을 지닌 고전 동물지 도상 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '라미아(Lamia)는 고대 그리스 신화와 민속에서 어린아이를 잡아먹거나 젊은 남성을 유혹해 피를 빨아먹는 공포의 여성 괴수·요괴이다.',
            '헤라의 저주로 잠들지 못해 두 눈을 빼어 보관할 수 있는 비극적 괴물로 출발했으며, 후대 문헌과 동물지를 거치며 뱀 하반신이나 비늘 덮인 짐승 몸통을 지닌 요부 도상으로 발전했다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '본래 아름다운 리비아의 여왕이었으나 제우스의 사랑을 받은 대가로 헤라의 질투를 사 모든 자식을 잃고 흉측한 괴물로 변했다. 헤라는 그녀가 영원히 잠들지 못하도록 눈꺼풀을 빼앗았고, 제우스가 가여워 두 눈을 빼어 보관할 수 있는 능력을 주었다고 전해진다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '고대 그리스에서는 아이들을 겁주는 ‘부기맨’ 격의 악령으로 널리 불렸으며, 로마 시대 필로스트라토스의 기록과 르네상스 동물지(에드워드 톱셀 등)를 거치며 비늘 덮인 네발짐승 혹은 뱀 하반신의 요부(妖婦) 이미지가 결합되었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '존 키츠의 시 《라미아》와 현대 판타지 RPG를 통해 반인반사(뱀 하반신) 몬스터의 대명사로 정착했다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Lamia', url: 'https://en.wikipedia.org/wiki/Lamia' },
        { label: 'Wikimedia Commons — Topsell Lamia (1607)', url: 'https://commons.wikimedia.org/wiki/File:Topsell-91.jpg' }
      ]
    }
  },
  {
    id: 'nemean-lion',
    no: 289,
    nameKo: '네메아 사자',
    nameEn: 'NEMEAN LION',
    nameOrig: 'Nemean Lion / Λέων τῆς Νεμέας',
    aliases: ['네메아의 사자', '불사신 황금사자'],
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '괴수'],
    summary: '어떠한 칼과 창, 화살도 뚫지 못하는 황금빛 가죽을 지니고 네메아 계곡을 공포로 몰아넣다 헤라클레스의 맨손에 제압된 거대 사자.',
    culture: ['그리스 신화'],
    origin: {
      firstRecorded: '헤시오도스 《신통기》·아폴로도로스 《비블리오테케》 및 루브르 박물관 아티카 도기(기원전 5세기)',
      culture: '고대 그리스 헤라클레스 12과업(제1과업)·사자자리 신화',
      spread: '고대 그리스·로마·유럽 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/nemean-lion.webp',
      epigraph: '탄환이 갈기에 튕기자 남은 건 맨손뿐이었다.',
      paragraphs: [
        '산악 사냥 금지 구역에서 벌어진 불법 밀렵 실패 사건의 탄도 감식 보고서다. 밀렵꾼 세 명이 동굴 입구에서 마주친 거대한 황금빛 사자를 향해 대구경 소총 열두 발을 발사했으나, 탄두 전부가 짐승의 털가죽에 닿자마자 납작하게 찌그러져 바닥에 떨어졌다.',
        '그 사자는 단 한 방울의 피도 흘리지 않은 채 총열을 앞발로 짓밟아 구부려 놓았고, 발톱 자국이 깊게 패인 강철 총신만 동굴 앞에 남겨 두었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Herakles_Nemean_lion_Louvre_L31.jpg (Public domain)
      image: 'media/blue/nemean-lion.webp',
      caption: '기원전 5세기 아티카 백지 레키토스(루브르 박물관 소장) — 네메아 사자를 맨손으로 제압하는 헤라클레스 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '네메아 사자(Nemean Lion)는 그리스 네메아 계곡을 공포로 몰아넣었던 헤라클레스 12과업 첫 번째 표적의 식인 괴수다.',
            '어떤 청동이나 강철 칼·창·화살도 결코 뚫지 못하는 무적의 황금빛 가죽과 갑옷까지 찢는 발톱을 지녔으며, 오직 맨손으로 목을 졸라 쓰러뜨린 뒤 제 발톱으로만 가죽을 벗길 수 있었다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '헤시오도스의 《신통기》에서 오르트로스와 에키드나(또는 티폰과 에키드나)의 자식으로 기록되었으며, 헤라 여신이 헤라클레스를 시험하기 위해 네메아 언덕에 풀어놓았다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '헤라클레스 12과업의 첫 번째 과업 표적이었다. 화살과 몽둥이가 모두 튕겨 나가자 헤라클레스는 사자를 두 출구가 있는 동굴로 몰아넣고 맨손으로 목을 졸라 쓰러뜨렸다. 이후 사자 자신의 날카로운 발톱으로 가죽을 벗겨 불사의 망토로 삼았고, 제우스는 사자를 밤하늘의 사자자리(Leo)로 올렸다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '무적의 외피와 헤라클레스의 사자 가죽 망토 모티프로 고전 미술과 판타지 게임의 대표적 야수 보스로 널리 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Nemean lion', url: 'https://en.wikipedia.org/wiki/Nemean_lion' },
        { label: 'Louvre / Commons — Herakles and the Nemean Lion (L31)', url: 'https://commons.wikimedia.org/wiki/File:Herakles_Nemean_lion_Louvre_L31.jpg' }
      ]
    }
  },
  {
    id: 'python',
    no: 290,
    nameKo: '피톤',
    nameEn: 'PYTHON',
    nameOrig: 'Python / Πύθων',
    aliases: ['파이톤', '델포이의 대사'],
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '드래곤', '괴수'],
    summary: '대지의 여신 가이아가 낳아 델포이 신탁소를 지키던 거대한 대지룡으로, 아폴론의 화살에 쓰러진 뒤 델포이 신탁의 이름(피티아)으로 남은 괴수.',
    culture: ['그리스 신화'],
    origin: {
      firstRecorded: '호메로스 찬가 〈아폴론 찬가〉(기원전 6세기)·오비디우스 《변신 이야기》 및 비르길 졸리스 목판화(1563)',
      culture: '고대 그리스 델포이 신탁·아폴론 대지룡 퇴치 신화',
      spread: '고대 그리스·로마·유럽 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/python.webp',
      epigraph: '바위 틈 유황 연기 속에서 썩지 않은 대지 뱀이 읊조렸다.',
      paragraphs: [
        '온천 단층대에서 환각성 가스가 분출되던 날, 지표에서 일하던 관측 요원이 알 수 없는 고대 운율로 사흘 뒤 지진 시각을 읊조렸고 그 예언은 정확히 맞아떨어졌다.',
        '같은 시각 시추공 카메라가 지하 암반 공동에서 잡아낸 건 유황 연기 속을 가득 메운 채 똬리를 튼 거대한 잿빛 뱀의 등줄기였다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Apollo_dan_Pithon.jpg (Public domain)
      image: 'media/blue/python.webp',
      caption: '비르길 졸리스(Virgil Solis)의 1563년 오비디우스 《변신 이야기》 목판화 — 화살에 맞아 쓰러진 대지룡 피톤과 활을 든 아폴론 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '피톤(Python)은 그리스 파르나소스산 기슭 델포이 신탁소를 지키던 거대한 대지룡으로, 아폴론의 황금 화살에 쓰러져 델포이 신탁의 어원(피티아)으로 남았다.',
            '대지모신 가이아의 진흙에서 태어난 태초의 거대 뱀·용으로서 온 산을 휘감을 만큼 거대한 몸집으로 성소와 샘을 지배했다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이름은 고대 그리스어로 ‘썩다(pythein)’에서 유래했다고 전해지며, 아폴론에게 죽은 뒤 태양열 아래 거대한 사체가 썩어 내린 데서 델포이의 옛 지명 ‘피토(Pytho)’가 붙었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '아폴론의 어머니 레토를 추격한 원한과 델포이 신탁을 차지하기 위해 아폴론이 수백 발의 황금 화살을 쏘아 피톤을 퇴치했다. 아폴론은 이 승리를 기려 피티아 제전을 열었고, 델포이의 여사제는 피톤의 이름을 따 ‘피티아(Pythia)’라 불렸다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '비단뱀 속명(Python)과 프로그래밍 언어 파이썬의 간접적 어원이 되었으며, 고대 신탁과 대지룡의 상징으로 널리 인용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Python (mythology)', url: 'https://en.wikipedia.org/wiki/Python_(mythology)' },
        { label: 'Wikimedia Commons — Virgil Solis Apollo and Python (1563)', url: 'https://commons.wikimedia.org/wiki/File:Apollo_dan_Pithon.jpg' }
      ]
    }
  },
  {
    id: 'argus-panoptes',
    no: 291,
    nameKo: '아르고스 파놉테스',
    nameEn: 'ARGUS PANOPTES',
    nameOrig: 'Argus Panoptes / Ἄργος Πανόπτης',
    aliases: ['백 눈의 거인', '아르고스'],
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '거인', '괴수'],
    summary: '온몸에 백 개의 눈이 돋아나 일부가 잠들어도 나머지는 늘 깨어 있어 결코 빈틈을 보이지 않던 헤라의 거인 파수꾼.',
    culture: ['그리스 신화'],
    origin: {
      firstRecorded: '기원전 5세기 아티카 적회식 히드리아(뷔르츠부르크 박물관) 및 오비디우스 《변신 이야기》 1권',
      culture: '고대 그리스 헤라·이오 감시 및 공작 깃털 기원 신화',
      spread: '고대 그리스·로마·유럽 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/argus-panoptes.webp',
      epigraph: '두 눈이 감겨도 등 뒤의 아흔여덟 개는 깨어 있다.',
      paragraphs: [
        '목초지 야간 경비원이 360도 카메라에 담은 키 3미터의 나체 거인은 흰 암소 곁에 기대어 선 채, 가슴과 팔뚝, 종아리 피부에 박힌 수십 개의 눈동자로 사방을 동시에 감시하고 있었다.',
        '언덕 아래서 단조로운 피리 소리가 길게 올라오자 그 수많은 눈꺼풀이 하나씩 감기기 시작했고, 마지막 눈이 닫히는 순간 거인의 윤곽도 안개처럼 흩어졌다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Eucharides_Painter_-_ARV_229_39extra_-_Hermes_liberating_Io_from_Argos_-_W%C3%BCrzburg_MvWM_Z_A_48_-_07.jpg (CC BY-SA 4.0)
      image: 'media/blue/argus-panoptes.webp',
      caption: '기원전 5세기 에우카리데스 화가의 아티카 적회식 히드리아(뷔르츠부르크 박물관) — 온몸에 눈이 그려진 거인 아르고스 파놉테스와 헤르메스 (CC BY-SA 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '아르고스 파놉테스(Argus Panoptes, ‘모든 것을 보는 아르고스’)는 그리스 신화에서 여신 헤라의 명을 수행하던 거인 파수꾼이다.',
            '머리부터 발끝까지 온몸에 백 개의 눈이 돋아나 잠들 때도 한 번에 두 눈만 감고 나머지 눈은 뜬 채 경계해 결코 빈틈을 보이지 않았다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '잠을 잘 때도 한 번에 두 눈만 감고 나머지 아흔여덟 개의 눈은 뜬 채로 경계할 수 있어 결코 잠들지 않는 완벽한 감시자로 꼽혔다. 괴물 에키드나를 퇴치한 영웅적 전승도 전한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '헤라 여신이 제우스의 연인 이오(흰 암소로 변한 상태)를 감시하도록 아르고스를 세웠으나, 제우스의 명을 받은 헤르메스가 갈대 피리 연주와 긴 이야기로 백 개의 눈을 모두 재운 뒤 목을 베었다. 헤라는 충직한 아르고스의 백 개 눈을 공작의 꼬리 깃털에 옮겨 기렸다고 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '‘모두 보는 눈’과 감시자(Panopticon)의 상징으로 문학·언론·보안 시스템 이름과 판타지 게임의 다안(多眼) 거인 보스로 널리 인용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Argus Panoptes', url: 'https://en.wikipedia.org/wiki/Argus_Panoptes' },
        { label: 'Wikimedia Commons — Eucharides Painter Hermes and Argos (Würzburg)', url: 'https://commons.wikimedia.org/wiki/File:Eucharides_Painter_-_ARV_229_39extra_-_Hermes_liberating_Io_from_Argos_-_W%C3%BCrzburg_MvWM_Z_A_48_-_07.jpg' }
      ]
    }
  },
  {
    id: 'valkyrie',
    no: 292,
    nameKo: '발키리',
    nameEn: 'VALKYRIE',
    nameOrig: 'Valkyrie / Valkyrja',
    aliases: ['발퀴레', '전사 선택자'],
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '신격', '유령'],
    summary: '전장 상공을 날며 쓰러질 영웅을 선택해 오딘의 전당 발할라로 인도하는 북유럽 신화의 여전사들.',
    culture: ['북유럽 신화'],
    origin: {
      firstRecorded: '《고 에다》·《산문 에다》(13세기) 및 로렌츠 프뢸리히 삽화(1895)',
      culture: '고대 북유럽 전사 사후세계(발할라·에인헤랴르) 신앙',
      spread: '스칸디나비아·아이슬란드·게르만 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/valkyrie.webp',
      epigraph: '부러진 칼 곁에선 죽은 이의 이름만 먼저 불렸다.',
      paragraphs: [
        '극지 산악 수색대의 야간 헬기 관측 영상이다. 조난된 대원 한 명이 마지막 숨을 거둔 직후, 영하 30도의 눈보라 속에서 투구와 창을 든 세 여성의 창백한 형상이 공중에 머문 채 쓰러진 대원 위로 손을 뻗었다.',
        '헬기가 착륙했을 때 시신 위 눈밭에는 말발굽도 발자국도 없었고, 얼어붙은 대원의 표정만 전장에 나서는 이처럼 담담하게 풀려 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Hild,_Thrud_and_Hl%C3%B8kk_by_Fr%C3%B8lich.jpg (Public domain)
      image: 'media/blue/valkyrie.webp',
      caption: '로렌츠 프뢸리히(Lorenz Frølich)의 1895년 삽화 〈발키리 힐드·스루드·흘뢰크〉 — 날개와 투구를 쓰고 발할라의 술잔을 나르는 발키리들 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '발키리(Valkyrie, 고대 노르드어 발키랴·Valkyrja)는 ‘전사자를 선택하는 자’라는 뜻으로, 전장에서 용맹하게 죽을 영웅을 가려내어 오딘의 발할라로 인도하는 북유럽 신화의 여성 존재들이다.',
            '백조 깃털 옷을 입거나 하늘을 달리는 군마를 타고 전장 상공을 날며 창과 갑옷으로 무장한 여전사 모습으로 묘사되며, 발할라에서는 영웅들에게 봉밀주를 따라 준다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《고 에다》와 스노리 스투를루손의 《산문 에다》에 힐드, 스루드, 브륀힐드, 군느 등 다양한 이름으로 기록되었다. 초기 게르만 전승에서는 전장의 운명을 짜는 무서운 존재였으나 점차 고귀한 여전사상으로 정착했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '라그나로크 최후의 전투에 대비해 오딘의 군대(에인헤랴르)를 모으며, 발할라에서는 영웅들에게 봉밀주를 따라 주는 역할도 맡는다. 백조 깃털 옷을 입거나 하늘을 달리는 말을 탄 모습으로 그려진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '바그너의 오페라 《발퀴레》를 거쳐 현대 판타지 문학·만화·게임에서 가장 널리 알려진 북유럽 여전사 원형이 되었다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Valkyrie', url: 'https://en.wikipedia.org/wiki/Valkyrie' },
        { label: 'Wikimedia Commons — Hild, Thrud and Hløkk by Frølich (1895)', url: 'https://commons.wikimedia.org/wiki/File:Hild,_Thrud_and_Hl%C3%B8kk_by_Fr%C3%B8lich.jpg' }
      ]
    }
  },
  {
    id: 'huginn-muninn',
    no: 293,
    nameKo: '후긴과 무닌',
    nameEn: 'HUGINN AND MUNINN',
    nameOrig: 'Huginn & Muninn',
    aliases: ['생각과 기억', '오딘의 까마귀'],
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '괴조'],
    summary: '매일 새벽 아홉 세계를 날아다니며 모든 소식을 듣고 돌아와 오딘의 양어깨에 앉아 속삭이는 ‘생각’과 ‘기억’이라는 이름의 두 까마귀.',
    culture: ['북유럽 신화'],
    origin: {
      firstRecorded: '《고 에다》(그림니르가 말하기를)·《산문 에다》 및 18세기 아이슬란드 필사본(NKS 1867 4to)',
      culture: '고대 북유럽 오딘 신앙·전령 까마귀 전승',
      spread: '스칸디나비아·아이슬란드·북유럽 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/huginn-muninn.webp',
      epigraph: '생각보다 기억이 돌아오지 않을까 두렵다.',
      paragraphs: [
        '북극권 기상 관측소 옥상 CCTV가 백야 새벽에 기록한 기이한 장면이다. 창틀에 나란히 내려앉은 칠흑 같은 큰까마귀 두 마리가 고개를 꺾어 안테나를 향해 번갈아 울더니, 그 순간 관측소 내부 녹음 장치에 전 세계 여러 도시의 낯선 대화 소리 수백 갈래가 10초간 압축되어 녹음됐다.',
        '녹음이 끊기자 두 까마귀는 동시에 북쪽 지평선으로 날아올랐고, 그날 관측소의 모든 디지털 저장 장치에서 직전 24시간의 기록만 깔끔하게 사라져 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Odin_hrafnar.jpg (Public domain)
      image: 'media/blue/huginn-muninn.webp',
      caption: '18세기 아이슬란드 필사본(NKS 1867 4to) 삽화 — 외눈의 신 오딘의 양어깨에 앉아 소식을 전하는 두 까마귀 후긴과 무닌 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '후긴(Huginn, ‘생각’)과 무닌(Muninn, ‘기억’)은 북유럽 신화의 최고신 오딘의 양어깨에 앉아 아홉 세계의 소식을 전하는 한 쌍의 신성한 큰까마귀이다.',
            '매일 새벽 아스가르드를 떠나 온 세상을 날아다니며 벌어지는 일을 살피고 저녁이면 돌아와 오딘의 귓가에 속삭이는 영물로 그려진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《고 에다》의 〈그림니르가 말하기를〉과 《산문 에다》에 기록되어 있으며, 스웨덴 벤델 시대(6~8세기) 투구 장식에서도 오딘과 두 새의 도상이 확인된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '매일 동이 틀 때 미드가르드와 아홉 세계로 날아가 세상에서 벌어지는 모든 일을 보고 들은 뒤 저녁이면 아스가르드로 돌아와 오딘의 귓가에 속삭인다. 오딘은 “생각이 돌아오지 않을까 걱정하지만, 기억을 잃는 것을 더 두려워한다”고 읊었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '지혜와 정보, 정찰의 상징으로 북유럽 신화 기반 게임과 판타지 소설에서 한 쌍의 영물 까마귀로 자주 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Huginn and Muninn', url: 'https://en.wikipedia.org/wiki/Huginn_and_Muninn' },
        { label: 'Icelandic MS NKS 1867 4to / Commons — Odin hrafnar', url: 'https://commons.wikimedia.org/wiki/File:Odin_hrafnar.jpg' }
      ]
    }
  },
  {
    id: 'norns',
    no: 294,
    nameKo: '노른',
    nameEn: 'NORNS',
    nameOrig: 'Norns / Nornir',
    aliases: ['운명의 세 여신', '우르드 베르단디 스쿨드'],
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '신격', '정령'],
    summary: '세계수 이그드라실의 뿌리 아래 우르드의 샘에 앉아 신과 인간 모두의 운명의 실을 잣고 새기는 북유럽 신화의 운명 여신들.',
    culture: ['북유럽 신화'],
    origin: {
      firstRecorded: '《고 에다》(무녀의 예언)·《산문 에다》 및 요하네스 게르츠 판화(1889)',
      culture: '고대 북유럽 숙명(외를뢰그)·세계수 신앙',
      spread: '스칸디나비아·아이슬란드·게르만 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/norns.webp',
      epigraph: '세 손이 잰 실의 길이는 나무줄기에도 새겨졌다.',
      paragraphs: [
        '현관 앞 물푸레나무 줄기에 어젯밤 새로 새겨진 듯 선명한 룬 문자 세 줄이 남아 있었고, 집주인은 곧장 아기 방 모니터링 영상을 열어 보았다.',
        '자정 직후 창가 그늘에서 나온 베일 쓴 세 여인이 요람 곁에 서서 허공의 실을 뽑아 매듭짓고, 마지막 여인이 요람 머리맡 나무에 손톱으로 깊은 금을 긋는 장면이 고스란히 찍혀 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Die_Nornen_(1889)_by_Johannes_Gehrts.jpg (Public domain)
      image: 'media/blue/norns.webp',
      caption: '요하네스 게르츠(Johannes Gehrts)의 1889년 판화 〈노른(Die Nornen)〉 — 요람 곁에서 아기의 운명을 잣고 정하는 세 여신 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '노른(Norns, 고대 노르드어 노르니르·Nornir)은 북유럽 신화에서 인간뿐 아니라 신들의 운명까지 관장하는 운명의 여신들로, 우르드(과거)·베르단디(현재)·스쿨드(미래) 세 자매가 대표적이다.',
            '세계수 이그드라실의 뿌리 아래 우르드의 샘에 거주하며 매일 샘물과 흰 진흙으로 나무를 돌보고, 신생아가 태어날 때 찾아와 일생의 운명을 실로 짜거나 나무에 새긴다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《고 에다》의 〈무녀의 예언〉과 《산문 에다》에 등장하며, 그리스의 모이라이(파르카이)와 마찬가지로 인도유럽 신화의 운명의 실 잣는 세 여신 원형을 공유한다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '세계수 이그드라실의 뿌리 아래 ‘우르드의 샘’ 곁에 거주하며 매일 샘물과 흰 진흙을 나무에 끼얹어 썩지 않게 돌본다. 아이가 태어날 때 찾아와 그 일생의 운명(외를뢰그)을 실로 짜거나 나무에 새기며, 신들조차 이들이 정한 라그나로크를 거스를 수 없다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '만화 《오! 나의 여신님》과 게임 《갓 오브 워: 라그나로크》 등 현대 창작물에서 과거·현재·미래의 세 여신으로 널리 변주된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Norns', url: 'https://en.wikipedia.org/wiki/Norns' },
        { label: 'Wikimedia Commons — Die Nornen (1889) by Johannes Gehrts', url: 'https://commons.wikimedia.org/wiki/File:Die_Nornen_(1889)_by_Johannes_Gehrts.jpg' }
      ]
    }
  },
  {
    id: 'gullinbursti',
    no: 295,
    nameKo: '굴린부르스티',
    nameEn: 'GULLINBURSTI',
    nameOrig: 'Gullinbursti',
    aliases: ['황금갈기 멧돼지', '슬리드룩탄니'],
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '괴수'],
    summary: '드워프 브로크와 신드리가 용광로에서 벼려 낸 황금 털의 멧돼지로, 칠흑 같은 밤에도 대낮처럼 빛나며 하늘과 바다를 말보다 빠르게 달리는 프레이르의 신수.',
    culture: ['북유럽 신화'],
    origin: {
      firstRecorded: '스노리 스투를루손 《산문 에다》(시어법) 및 요하네스 게르츠 판화(1901)',
      culture: '고대 북유럽 바니르 신족(프레이르)·드워프 대장장이 신화',
      spread: '스칸디나비아·아이슬란드·게르만 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/gullinbursti.webp',
      epigraph: '가장 짙은 밤도 달군 쇠 같은 빛 앞엔 숨지 못했다.',
      paragraphs: [
        "발전기 고장으로 전조등까지 꺼진 설원 순찰차의 블랙박스다. 칠흑 같은 눈보라 속에서 비상 정차한 대원들 앞을, 달군 황금빛 금속처럼 자체 발광하는 거대한 멧돼지가 가로질렀다.",
        "조명 없이도 센서가 과노출로 번져 짐승 주변 눈밭만 하얗게 날아갔고, 능선 너머로 사라지자 화면은 다시 칠흑으로 꺼졌다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Freyr_by_Johannes_Gehrts.jpg (Public domain)
      image: 'media/blue/gullinbursti.webp',
      caption: '요하네스 게르츠(Johannes Gehrts)의 1901년 삽화 〈프레이르와 굴린부르스티〉 — 태양빛을 배경으로 황금 멧돼지와 함께 선 풍요의 신 프레이르 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '굴린부르스티(Gullinbursti, ‘황금 털’·별칭 슬리드룩탄니)는 북유럽 신화에서 드워프 브로크와 신드리가 벼려 낸 풍요와 태양의 신 프레이르의 신성한 황금 멧돼지다.',
            '등에 돋은 찬란한 황금 강모가 스스로 눈부신 빛을 내어 칠흑 같은 밤과 지하 세계에서도 대낮처럼 길을 밝히며, 어떤 말보다 빠르게 하늘과 바다, 대지를 달린다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《산문 에다》의 〈시어법〉에 따르면 로키가 시프의 머리카락을 잘라 벌어진 대장장이 내기에서, 드워프 형제 브로크와 신드리가 돼지 가죽을 용광로에 넣고 풀무질해 만들어 낸 신보(神寶) 중 하나이다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '어떤 말보다도 빠르게 하늘과 바다, 땅을 가리지 않고 달릴 수 있으며, 등의 황금 강모가 스스로 찬란한 빛을 발해 아무리 어두운 밤이나 지하 세계에서도 대낮처럼 길을 밝힌다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '고대 게르만·바이킹 전사들의 멧돼지 문양 투구(수호 상징)와 연결되며, 현대 판타지 게임의 황금 신수 소환수로 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Gullinbursti', url: 'https://en.wikipedia.org/wiki/Gullinbursti' },
        { label: 'Wikimedia Commons — Freyr by Johannes Gehrts (1901)', url: 'https://commons.wikimedia.org/wiki/File:Freyr_by_Johannes_Gehrts.jpg' }
      ]
    }
  },
  {
    id: 'audhumla',
    no: 296,
    nameKo: '아우둠블라',
    nameEn: 'AUDHUMLA',
    nameOrig: 'Audhumla / Auðumbla',
    aliases: ['태초의 암소', '아우둠라'],
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '괴수'],
    summary: '태초의 얼음이 녹으며 생겨나 젖 네 줄기로 거인 이미르를 기르고, 소금기 서린 얼음 바위를 핥아 신들의 조상 부리를 탄생시킨 북유럽 창세의 암소.',
    culture: ['북유럽 신화'],
    origin: {
      firstRecorded: '스노리 스투를루손 《산문 에다》(길피의 속임수) 및 18세기 아이슬란드 필사본(SÁM 66)',
      culture: '고대 북유럽 창세(긴눙가가프)·신족 기원 신화',
      spread: '스칸디나비아·아이슬란드',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/audhumla.webp',
      epigraph: '얼음 절벽을 핥자 인간의 이마가 드러났다.',
      paragraphs: [
        '빙하 동굴 시추 조사대가 붕괴 직전의 푸른 빙벽 안쪽에서 촬영한 기록 사진이다. 사람의 손이 닿지 않은 수만 년 된 소금 빙층 표면이 거대한 짐승의 혀로 매끈하게 핥아낸 듯 움푹 패여 있었고, 그 투명한 얼음 안쪽에는 머리칼과 눈썹을 갖춘 거대한 인간의 두상 윤곽이 비쳐 보였다.',
        '동굴 바닥에는 빙하수가 아닌 따뜻하고 진한 우윳빛 액체가 네 갈래 시내를 이루어 흘러내리고 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:S%C3%81M_66,_74r,_Au%C3%B0umbla_and_B%C3%BAri.jpg (Public domain)
      image: 'media/blue/audhumla.webp',
      caption: '18세기 아이슬란드 필사본(SÁM 66, 74r) 채색 삽화 — 네 줄기 젖의 강을 흘리며 얼음 속에서 부리(Búri)를 핥아내는 태초의 암소 아우둠블라 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '아우둠블라(Auðumbla)는 북유럽 창세 신화에서 태초의 거인 이미르 직후에 얼음이 녹아 탄생한 거대한 태초의 암소이다.',
            '뿔 없는 풍요로운 암소로 젖꼭지에서 네 줄기의 강처럼 젖이 흘러나와 이미르를 길렀으며, 서리 낀 소금 얼음 바위를 핥아 신들의 조상 부리(Búri)를 드러나게 했다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '스노리 스투를루손의 《산문 에다》 〈길피의 속임수〉에 상세히 전해지며, 이름은 ‘풍요로운(auðr) 뿔 없는 암소’ 혹은 ‘젖이 풍부한 암소’로 풀이된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '젖꼭지에서 네 줄기의 강처럼 젖이 흘러나와 태초의 서리 거인 이미르를 먹여 살렸다. 자신은 서리가 낀 소금 얼음 바위를 핥으며 연명했는데, 첫날 저녁 얼음 속에서 머리카락이, 둘째 날 머리가, 셋째 날 완전한 인간 남자가 드러났으니 그가 바로 오딘의 할아버지인 신들의 조상 부리(Búri)이다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '세계의 시작과 생명의 양육을 상징하는 창세 모티프로 북유럽 신화 문학과 예술 작품에서 꾸준히 인용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Auðumbla', url: 'https://en.wikipedia.org/wiki/Au%C3%B0umbla' },
        { label: 'Árni Magnússon Institute / Commons — SÁM 66 Auðumbla and Búri', url: 'https://commons.wikimedia.org/wiki/File:S%C3%81M_66,_74r,_Au%C3%B0umbla_and_B%C3%BAri.jpg' }
      ]
    }
  },
  {
    id: 'skoll-hati',
    no: 297,
    nameKo: '스콜과 하티',
    nameEn: 'SKOLL AND HATI',
    nameOrig: 'Sköll & Hati',
    aliases: ['태양과 달의 늑대', '스콜 하티'],
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '괴수', '거인'],
    summary: '하늘을 가로지르는 태양 마차(솔)와 달 마차(마니)를 영원히 추격하다 라그나로크가 도래하면 둘을 삼켜 세상을 어둠에 잠기게 하는 두 거대 늑대.',
    culture: ['북유럽 신화'],
    origin: {
      firstRecorded: '《고 에다》(그림니르가 말하기를)·《산문 에다》 및 존 찰스 돌먼 삽화(1909)',
      culture: '고대 북유럽 일식·월식 및 라그나로크 종말 신화',
      spread: '스칸디나비아·아이슬란드',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/skoll-hati.webp',
      epigraph: '해와 달이 쉬지 못하는 건 등 뒤의 두 늑대 때문이다.',
      paragraphs: [
        "낮의 태양과 밤의 달 뒤를 따로 쫓던 두 그림자가 개기일식 시각, 가려진 원반 한 지점으로 동시에 모여들었다.",
        "극지방 관측소 고속 망원경 4초 노출 컷에는 코로나 서쪽을 문 거대한 검은 늑대와 달 그림자 뒤편에서 이빨을 드러낸 또 다른 늑대가 겹쳐 찍혀 있었다. 일식이 풀리자 두 그림자도 흩어졌다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:The_Wolves_Pursuing_Sol_and_Mani.jpg (Public domain)
      image: 'media/blue/skoll-hati.webp',
      caption: '존 찰스 돌먼(J. C. Dollman)의 1909년 삽화 〈솔과 마니를 쫓는 늑대들〉 — 태양과 달의 마차를 추격하는 스콜과 하티 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '스콜(Sköll)과 하티 흐로드비트니손(Hati)은 북유럽 신화에서 각각 태양 마차(솔)와 달 마차(마니)를 하늘 끝까지 뒤쫓는 한 쌍의 거대한 늑대이다.',
            '펜리르 혈통의 두 거대 늑대로 일식과 월식 때 해와 달을 물어뜯는 것으로 여겨졌으며, 라그나로크가 도래하면 마침내 둘을 삼켜 세상을 어둠에 잠기게 만든다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《고 에다》의 〈그림니르가 말하기를〉과 《산문 에다》에 기록되었으며, 늑대 괴수 펜리르(흐로드비트니르)의 혈통 혹은 철의 숲(야른비드)의 거녀가 낳은 자식들로 전해진다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '이들이 해와 달을 바짝 추격하기 때문에 낮과 밤이 멈추지 않고 순환하며, 일식과 월식은 늑대가 해와 달을 잠시 물어뜯을 때 일어나는 현상으로 여겨졌다. 라그나로크가 시작되면 마침내 두 늑대가 해와 달을 완전히 삼켜 하늘에서 별들이 떨어지게 된다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '《갓 오브 워: 라그나로크》와 판타지 게임·소설에서 낮과 밤, 종말의 징조를 상징하는 쌍둥이 거대 늑대로 자주 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Sköll', url: 'https://en.wikipedia.org/wiki/Sk%C3%B6ll' },
        { label: 'Wikimedia Commons — The Wolves Pursuing Sol and Mani (1909)', url: 'https://commons.wikimedia.org/wiki/File:The_Wolves_Pursuing_Sol_and_Mani.jpg' }
      ]
    }
  },
  {
    id: 'eikthyrnir',
    no: 298,
    nameKo: '에이크쉬르니르',
    nameEn: 'EIKTHYRNIR',
    nameOrig: 'Eikthyrnir / Eikþyrnir',
    aliases: ['참나무 뿔 사슴', '발할라의 사슴'],
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '괴수'],
    summary: '발할라 지붕 위에 서서 세계수의 잎을 뜯어 먹으며, 그 거대한 뿔에서 떨어지는 물방울이 지하의 샘 흐베르겔미르와 세상의 모든 강을 이룬다는 북유럽 신화의 거대 사슴.',
    culture: ['북유럽 신화'],
    origin: {
      firstRecorded: '《고 에다》(그림니르가 말하기를)·《산문 에다》 및 17세기 아이슬란드 필사본(AM 738 4to)',
      culture: '고대 북유럽 발할라·세계수·수원(水源) 우주론',
      spread: '스칸디나비아·아이슬란드',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/eikthyrnir.webp',
      epigraph: '넓은 사슴 뿔 끝의 물방울이 마른 계곡을 채웠다.',
      paragraphs: [
        '비 한 방울 내리지 않은 밤인데도 말라붙었던 협곡 바닥으로 불과 두 시간 만에 얼음처럼 차가운 강물이 넘쳐흘렀다.',
        '망원경에 잡힌 절벽 위 고목 가지 사이에는 참나무처럼 넓게 갈라진 뿔을 인 거대한 수사슴이 잎을 뜯어 먹고 있었고, 그 뿔 끝에서 맑은 물줄기가 폭포처럼 쏟아져 내리고 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:AM_738_4to_Eikthyrnir_Heidrun.jpg (Public domain)
      image: 'media/blue/eikthyrnir.webp',
      caption: '17세기 아이슬란드 필사본(AM 738 4to) 삽화 — 발할라 지붕 위에서 나무 잎을 뜯는 사슴 에이크쉬르니르(좌)와 산양 헤이드룬(우) (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '에이크쉬르니르(Eikþyrnir, ‘참나무 가시 뿔’)는 북유럽 신화에서 발할라의 지붕 위에 서서 세계수의 잎을 뜯어 먹는 신성한 거대 사슴이다.',
            '그 거대하고 무성한 뿔에서 맑은 물방울이 끊임없이 흘러내려 니플헤임의 태초 샘 흐베르겔미르와 세상의 모든 강·지하 수맥을 이룬다고 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《고 에다》의 〈그림니르가 말하기를〉과 《산문 에다》에 발할라의 산양 헤이드룬과 나란히 기록되어 있으며, 17세기 아이슬란드 필사본 AM 738 4to에 고전 도상이 남아 있다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '에이크쉬르니르의 거대한 뿔에서는 끊임없이 맑은 물방울이 흘러내려 니플헤임의 태초 샘 흐베르겔미르(Hvergelmir)로 떨어지며, 거기서 세상의 모든 신성한 강과 지하 수맥이 뻗어 나간다고 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '게임 《발헤임(Valheim)》의 첫 보스 에이크쉬르와 북유럽 판타지 작품의 신성한 거대 사슴 원형으로 널리 알려져 있다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Eikþyrnir', url: 'https://en.wikipedia.org/wiki/Eik%C3%BEyrnir' },
        { label: 'Icelandic MS AM 738 4to / Commons — Eikthyrnir & Heidrun', url: 'https://commons.wikimedia.org/wiki/File:AM_738_4to_Eikthyrnir_Heidrun.jpg' }
      ]
    }
  },
  {
    id: 'tanngrisnir-tanngnjostr',
    no: 299,
    nameKo: '탕그리스니르와 탕그뇨스트',
    nameEn: 'TANNGRISNIR AND TANNGNJOSTR',
    nameOrig: 'Tanngrisnir & Tanngnjóstr',
    aliases: ['토르의 염소', '천둥전차 산양'],
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '괴수'],
    summary: '천둥의 신 토르의 전차를 끌며, 밤에 잡아먹은 뒤 가죽 위에 뼈만 온전히 모아 묠니르로 축복하면 다음 날 아침 멀쩡히 되살아나는 두 신수 염소.',
    culture: ['북유럽 신화'],
    origin: {
      firstRecorded: '《고 에다》(히미르의 노래)·《산문 에다》(길피의 속임수) 및 로렌츠 프뢸리히 삽화(1895)',
      culture: '고대 북유럽 토르 신앙·부활 희생제 전승',
      spread: '스칸디나비아·아이슬란드',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/tanngrisnir-tanngnjostr.webp',
      epigraph: '뼈가 부러진 채 깨어난 짐승은 다리를 절었다.',
      paragraphs: [
        '산악 목축 지대의 농가 마당에서 벌어진 기이한 가축 소생 사건의 수의사 소견서다. 폭풍우 치던 밤 늑대 떼에게 뜯겨 뼈와 가죽만 남은 산양 두 마리를 농부가 천막에 덮어 두었는데, 새벽녘 마당에 강한 낙뢰가 한 차례 내리쳤다.',
        '동이 튼 뒤 천막을 걷어 보니 뼈만 남았던 두 산양이 멀쩡히 살아 숨 쉬고 있었고, 그중 한 마리만 뒷다리 골절 흔적 때문에 미세하게 발을 절고 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Tanngrisnir_and_Tanngnj%C3%B3str_by_Fr%C3%B8lich.jpg (Public domain)
      image: 'media/blue/tanngrisnir-tanngnjostr.webp',
      caption: '로렌츠 프뢸리히(Lorenz Frølich)의 1895년 삽화 〈탕그리스니르와 탕그뇨스트〉 — 천둥 전차 앞에 선 토르의 두 산양 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '탕그리스니르(‘이빨을 드러내는 자’)와 탕그뇨스트(‘이빨을 가는 자’)는 천둥의 신 토르의 전차를 끄는 한 쌍의 마법 숫염소이다.',
            '발굽과 전차 바퀴 소리로 천둥을 울리며, 밤에 잡아 구워 먹은 뒤 가죽 위에 뼈만 온전히 모아 묠니르로 축복하면 다음 날 아침 멀쩡히 되살아나는 능력을 지녔다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《산문 에다》의 〈길피의 속임수〉에 상세히 등장하며, 이 두 염소가 끄는 전차 바퀴 소리가 바로 천둥소리라고 여겨졌다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '토르가 여행 중 배가 고프면 두 염소를 잡아 구워 먹은 뒤, 뼈를 모두 가죽 위에 모아 놓고 망치 묠니르로 축복하면 다음 날 아침 온전한 모습으로 부활한다. 어느 농가 소년 탼피가 골수를 먹으려 넓적다리뼈를 깨뜨리는 바람에 염소 한 마리가 절뚝이게 되었고, 그 대가로 소년은 토르의 종자가 되었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '영화 《토르: 러브 앤 썬더》와 북유럽 신화 기반 게임·소설에서 토르의 상징적 동반자 염소로 널리 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Tanngrisnir and Tanngnjóstr', url: 'https://en.wikipedia.org/wiki/Tanngrisnir_and_Tanngnj%C3%B3str' },
        { label: 'Wikimedia Commons — Tanngrisnir and Tanngnjóstr by Frølich', url: 'https://commons.wikimedia.org/wiki/File:Tanngrisnir_and_Tanngnj%C3%B3str_by_Fr%C3%B8lich.jpg' }
      ]
    }
  },
  {
    id: 'tomte',
    no: 300,
    nameKo: '톰테',
    nameEn: 'TOMTE',
    nameOrig: 'Tomte / Nisse',
    aliases: ['니세', '농장 수호요정'],
    region: 'nordic',
    regionLabel: 'NORDIC',
    caseType: 'entity',
    tags: ['북유럽', '정령', '괴담'],
    summary: '고깔모자를 쓴 작은 노인 모습으로 농장과 마구간을 돌봐 주지만, 동짓날 버터 얹은 죽을 잊거나 홀대하면 끔찍한 앙갚음을 하는 북유럽의 가택 요정.',
    culture: ['북유럽 민속'],
    origin: {
      firstRecorded: '올라우스 마그누스 《북방 민족사》(1555) 및 요한 토마스 룬드뷔 삽화(1842)',
      culture: '스칸디나비아(스웨덴·노르웨이·덴마크) 농가 수호정령 민속',
      spread: '스웨덴·노르웨이·덴마크·핀란드 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/tomte.webp',
      epigraph: '동짓밤 버터 얹은 귀리죽 한 그릇을 잊지 마라.',
      paragraphs: [
        "북방 농가 마구간의 동짓밤 일지다. 들보에서 키 60센티미터 남짓의 회색 털옷과 뾰족 모자 차림 노인이 내려와 말 갈기를 빗겨 주었다.",
        "새 주인이 “미신”이라며 귀리죽을 치운 주말, 잠긴 마구간의 농기구가 천장에 거꾸로 매달렸고 젖소가 경련으로 쓰러졌다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Lundby_nissen_1842.jpg (Public domain)
      image: 'media/blue/tomte.webp',
      caption: '덴마크 화가 요한 토마스 룬드뷔(Johan Thomas Lundbye)의 1842년 펜화 〈마구간의 니세(톰테)〉 — 뾰족한 모자를 쓰고 말을 돌보는 농장 요정 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '톰테(Tomte, 노르웨이·덴마크명 니세·Nisse, 핀란드명 톤투·Tonttu)는 스칸디나비아 민속에서 농가와 마구간, 가축을 돌보아 주는 작은 노인 모습의 가택 수호 요정이다.',
            '회색 농부 옷과 붉은 고깔모자, 흰 수염을 지닌 작은 체구로 밤마다 농장을 번창시켜 주지만, 동짓날 버터 얹은 죽을 잊거나 홀대하면 가축을 해치는 끔찍한 앙갚음을 한다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '‘톰테’는 ‘집터·농지(tomt)’에서 유래했으며, 고대 북유럽에서 그 땅을 처음 개간한 조상령 신앙이 가택 요정으로 변모한 것으로 본다. 1555년 올라우스 마그누스의 《북방 민족사》에 이미 마구간을 돌보는 정령으로 기록되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '회색 농부 옷과 붉은 고깔모자를 쓰고 밤마다 말과 소를 돌보며 농장을 번창시켜 준다. 하지만 성미가 매우 까다로워 동지·성탄절 밤에 버터를 얹은 죽을 바치지 않거나 무례하게 대하면 가축을 해치거나 농장을 떠나 재앙을 부른다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '19세기 예니 뉘스트룀의 크리스마스 카드 삽화를 통해 현대 북유럽의 ‘산타 요정(율톰테)’ 이미지로 자리 잡았으며, 동화와 판타지 작품에 널리 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Nisse (folklore)', url: 'https://en.wikipedia.org/wiki/Nisse_(folklore)' },
        { label: 'Wikimedia Commons — Johan Thomas Lundbye Nissen (1842)', url: 'https://commons.wikimedia.org/wiki/File:Lundby_nissen_1842.jpg' }
      ]
    }
  },
  {
    id: 'unicorn',
    no: 301,
    nameKo: '유니콘',
    nameEn: 'UNICORN',
    nameOrig: 'Unicorn / Unicornus',
    aliases: ['일각수', '모노케로스'],
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'entity',
    tags: ['유럽', '괴수', '정령'],
    summary: '이마 한가운데 나선형 외뿔 하나를 지니고 사냥꾼에게는 결코 잡히지 않으나, 독을 정화하는 뿔의 힘으로 숭배된 유럽 전승의 영수.',
    culture: ['유럽 중세 민속', '고대 그리스·로마 박물지'],
    origin: {
      firstRecorded: '크테시아스 《인디카》(기원전 4세기)·플리니우스 《박물지》 및 15세기 말 《유니콘 태피스트리》(MET 클로이스터스)',
      culture: '고대 지중해·중세 유럽 동물지(Bestiary) 및 궁정 기사도 문학',
      spread: '유럽 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/unicorn.webp',
      epigraph: '나선 뿔 끝이 닿자 독수가 그 자리에서 맑아졌다.',
      paragraphs: [
        '중금속 유출로 폐쇄해 둔 산악 저수지의 자동 수질 센서가 새벽 안개 시간대 돌연 모든 독성 수치 0을 기록했다.',
        '연동 감시 카메라에 남은 건 염소 수염과 갈라진 발굽을 한 순백의 짐승이 이마의 나선형 뿔 끝을 검붉은 물에 담갔다가 숲으로 물러나는 찰나뿐이었고, 진흙 둑 위엔 사슴보다 큰 발굽 자국만 찍혀 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:The_Unicorn_in_Captivity_-_Google_Art_Project.jpg (Public domain)
      image: 'media/blue/unicorn.webp',
      caption: '1495~1505년경 네덜란드 직조 《유니콘 태피스트리: 사로잡힌 유니콘》(메트로폴리탄 미술관 클로이스터스 소장, Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '유니콘(Unicorn, 라틴어 우니코르누스)은 순결과 치유의 상징이자 중세 유럽의 대표적 전설 짐승이다.',
            '이마 한가운데에 길고 뾰족한 나선형 외뿔 하나를 지닌 순백의 말(고전 도상에서는 염소 수염·사자 꼬리·갈라진 발굽 겸비)로 묘사되며, 사냥꾼에게 결코 잡히지 않으나 뿔(알리콘)은 모든 독을 정화한다고 믿어졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '기원전 4세기 그리스 역사가 크테시아스가 인도의 외뿔 야생 당나귀를 기록한 데서 시작해, 로마의 플리니우스와 초기 기독교 동물지 《피지올로구스》를 거치며 중세 유럽의 순결과 치유의 상징으로 정립되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '사납고 발이 빨라 어떤 사냥꾼도 생포할 수 없으나 순결한 처녀의 무릎 앞에서는 온순하게 잠든다고 전해졌다. 그 뿔(알리콘)은 모든 독을 해독하는 신비한 효능이 있다고 믿어져 중세 왕실에서 일각고래(나왈)의 엄니가 천문학적 값에 거래되었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '스코틀랜드 왕실 문장의 지지수(Supporter)이며, 현대 판타지 문학·애니메이션·게임에서 순수와 마법의 대표적 환수로 널리 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Unicorn', url: 'https://en.wikipedia.org/wiki/Unicorn' },
        { label: 'The Met Cloisters — The Unicorn in Captivity', url: 'https://commons.wikimedia.org/wiki/File:The_Unicorn_in_Captivity_-_Google_Art_Project.jpg' }
      ]
    }
  },
  {
    id: 'phoenix',
    no: 302,
    nameKo: '피닉스',
    nameEn: 'PHOENIX',
    nameOrig: 'Phoenix / Φοῖνιξ',
    aliases: ['불사조', '포이닉스'],
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'entity',
    tags: ['유럽', '괴조'],
    summary: '수백 년의 수명을 마칠 때 향나무 둥지 위에서 스스로 불타 재가 된 뒤, 그 재 속에서 다시 태어나는 불멸과 부활의 신화적 영조.',
    culture: ['고대 그리스·로마 신화', '유럽 중세 동물지'],
    origin: {
      firstRecorded: '헤로도토스 《역사》(기원전 5세기)·오비디우스 《변신 이야기》 및 12세기 《애버딘 동물지》',
      culture: '고대 이집트(베누)·그리스·로마 및 중세 유럽 부활 상징 전승',
      spread: '지중해·유럽 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/phoenix.webp',
      epigraph: '아직 따뜻한 흰 재 속에서 진홍빛 날개가 솟구쳤다.',
      paragraphs: [
        '산불 진화가 끝나 불씨마저 식은 탄화림 한가운데 둥근 나뭇가지 더미에서 새벽녘 갑자기 황금빛 불기둥이 치솟아 잔불 순찰 대원의 발걸음을 멈춰 세웠다.',
        '불길이 꺼진 자리에는 그을음 대신 계피와 몰약 같은 짙은 향이 번졌고, 아직 따뜻한 흰 재 속에서 독수리 크기의 진홍빛 어린 새가 날개를 털며 솟구쳤다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Phoenix_detail_from_Aberdeen_Bestiary.jpg (Public domain)
      image: 'media/blue/phoenix.webp',
      caption: '12세기 중세 채색 필사본 《애버딘 동물지(Aberdeen Bestiary)》 삽화 — 타오르는 불꽃 둥지 속에서 부활하는 피닉스 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '피닉스(Phoenix, 불사조)는 수백 년의 수명을 마칠 때마다 스스로 불에 타 재가 된 뒤 다시 태어나는 서양 신화의 불멸의 영조다.',
            '붉고 금빛 찬란한 깃털을 지닌 독수리나 왜가리 같은 장엄한 새로 묘사되며, 계피와 몰약 등 향나무 가지로 둥지를 지어 불을 붙이고 재 속에서 부활하는 재생의 순환을 상징한다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 이집트의 태양 새 ‘베누(Bennu)’에서 영감을 받아 헤로도토스의 《역사》에 처음 상세히 소개되었으며, 로마 시인 오비디우스와 타키투스, 중세 기독교 《동물지(Bestiary)》를 거치며 불꽃 속 재생 모티프가 확립되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '죽음이 가까워지면 계피와 몰약 등 향기로운 나뭇가지로 둥지를 짓고 태양빛에 불을 붙여 스스로 재가 되며, 그 재에서 어린 피닉스가 부활해 이전의 재를 헬리오폴리스 태양 신전에 바친다고 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '《해리 포터》의 퍽스, 《파이널 판타지》의 부활 소환수 등 전 세계 문학·영화·게임에서 재생과 불멸의 보편적 상징으로 쓰인다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Phoenix (mythology)', url: 'https://en.wikipedia.org/wiki/Phoenix_(mythology)' },
        { label: 'University of Aberdeen / Commons — Aberdeen Bestiary Phoenix', url: 'https://commons.wikimedia.org/wiki/File:Phoenix_detail_from_Aberdeen_Bestiary.jpg' }
      ]
    }
  },
  {
    id: 'cockatrice',
    no: 303,
    nameKo: '코카트리스',
    nameEn: 'COCKATRICE',
    nameOrig: 'Cockatrice / Basilicok',
    aliases: ['바실리콕', '수탉룡'],
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'entity',
    tags: ['유럽', '드래곤', '키메라'],
    summary: '수탉이 낳은 알을 두꺼비나 뱀이 품어 태어나며, 수탉의 머리와 두 다리에 용의 날개와 독사 꼬리를 지닌 채 시선과 독기로 생명을 죽이는 중세 유럽의 괴수.',
    culture: ['유럽 중세 민속', '유럽 문장학'],
    origin: {
      firstRecorded: '알렉산더 네캄 《사물의 본성에 관하여》(12세기 말)·14세기 중세 영문 성서 및 아서 폭스-데이비스 《문장학 완전 지침》(1909)',
      culture: '중세 영국·유럽 동물지 및 문장학 괴수 전승',
      spread: '영국·프랑스·유럽 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/cockatrice.webp',
      epigraph: '두꺼비가 품은 수탉 알의 시선에 풀과 짐승이 굳었다.',
      paragraphs: [
        '석조 우물 위를 날던 새들이 공중에서 돌처럼 굳어 떨어지자, 현장 조사원은 긴 장대 끝에 점검 거울과 방수 카메라를 나란히 묶어 우물 안으로 내려보냈다.',
        '어둠 속 바닥에서 붉은 벼슬의 수탉 머리에 가죽 날개와 뱀 꼬리를 단 괴수가 고개를 들어 거울과 눈이 마주친 순간 거울 유리가 산산조각 났고, 조사원은 우물 입구부터 영구 봉쇄했다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Complete_Guide_to_Heraldry_Fig431.png (Public domain)
      image: 'media/blue/cockatrice.webp',
      caption: '아서 찰스 폭스-데이비스 《문장학 완전 지침》(1909) 도판 — 수탉의 머리와 두 다리, 용의 날개와 가시 꼬리를 지닌 코카트리스 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '코카트리스(Cockatrice)는 중세 유럽 전승과 문장학에서 시선과 독기로 생명을 죽인다고 전해진 두 발 달린 날개 괴수다.',
            '수탉이 낳은 알을 두꺼비나 뱀이 품어 부화하며 수탉의 머리·벼슬·두 다리에 용의 날개와 뱀의 꼬리를 지녔고, 거울로 자신의 모습을 보거나 족제비·수탉 울음소리를 만나면 죽는다고 여겨졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 그리스의 바실리스크 전승과 중세 라틴어 ‘칼카트릭스(악어·이쿠네우몬)’가 12~14세기 영국·프랑스에서 수탉(Cock)과 결합하며 독자적인 합성 괴수로 분화했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '수탉이 낳은 기형 알을 뱀이나 두꺼비가 품어 부화한다고 전해졌다. 눈빛만 마주쳐도 상대를 죽이거나 돌로 만들며, 거울에 자기 모습을 비추거나 수탉의 울음소리를 들으면 죽고, 천적은 족제비라고 여겨졌다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '《던전 앤 드래곤》, 《파이널 판타지》, 《더 위쳐》 등 현대 판타지 RPG에서 석화 능력을 지닌 대표적 닭머리 비룡 몬스터로 정착했다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Cockatrice', url: 'https://en.wikipedia.org/wiki/Cockatrice' },
        { label: 'Wikimedia Commons — Complete Guide to Heraldry Fig431 (1909)', url: 'https://commons.wikimedia.org/wiki/File:Complete_Guide_to_Heraldry_Fig431.png' }
      ]
    }
  },
  {
    id: 'wyvern',
    no: 304,
    nameKo: '와이번',
    nameEn: 'WYVERN',
    nameOrig: 'Wyvern / Wivre',
    aliases: ['비룡', '두 발 용'],
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'entity',
    tags: ['유럽', '드래곤', '괴수'],
    summary: '네 발 달린 전통 드래곤과 달리 두 개의 뒷다리와 거대한 박쥐 날개, 화살촉 모양 독침 꼬리를 지닌 중세 유럽 문장학과 민속의 비룡.',
    culture: ['유럽 중세 문장학', '웨일스·영국 민속'],
    origin: {
      firstRecorded: '13세기 중세 웨일스 필사본(페니아스 28, f.21r) 및 16~17세기 영국 문장학 문헌',
      culture: '중세 영국·웨일스·프랑스 문장학 및 전설 비룡 전승',
      spread: '영국·프랑스·유럽 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/wyvern.webp',
      epigraph: '앞다리 대신 가죽 날개를 편 그것은 가시 꼬리를 휘둘렀다.',
      paragraphs: [
        '고산 풍력 발전소 상공을 가로지른 날개폭 9미터짜리 회갈색 파충류는 앞다리 없이 두 날개 관절과 맹금 뒷다리만으로 암봉 끝에 내려앉았다.',
        '쇠화살촉 같은 꼬리 가시를 흔들던 짐승이 바람을 타고 협곡 아래로 활강하자, 인근 목장 양 떼가 일제히 울타리를 부수고 흩어졌다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:F._21r._Wyvern.jpg (CC0)
      image: 'media/blue/wyvern.webp',
      caption: '13세기 웨일스 법률 필사본(Peniarth MS 28, f.21r, 웨일스 국립도서관 소장) — 두 다리와 날개, 꼬리를 지닌 초기 와이번 삽화 (CC0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '와이번(Wyvern)은 유럽 중세 문장학과 전승에서 역병과 용맹, 악의를 상징하는 두 다리 날개 용이다.',
            '네 발과 날개를 모두 지닌 전통 드래곤과 구별되어 두 개의 튼튼한 뒷다리와 한 쌍의 거대한 박쥐 날개, 그리고 끝에 화살촉·가시 모양 독침이 달린 긴 뱀 꼬리를 지닌 것이 특징이다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이름은 라틴어 ‘비페라(vipera, 독사)’에서 고대 프랑스어 ‘위브르(wivre)’를 거쳐 중세 영어 ‘와이버(wyver)’로 변했다. 16세기 영국 문장학에서 네 발의 드래곤과 두 발의 와이번이 엄격히 구분되기 시작했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '웨섹스 왕국과 웨일스의 군기·문장으로 널리 쓰였으며, 용맹과 인내, 때로는 역병과 악의를 상징했다. 꼬리 끝이 화살촉이나 가시 모양으로 묘사되는 경우가 많다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '《왕좌의 게임》, 《몬스터 헌터》, 《던전 앤 드래곤》 등에서 두 발과 날개를 지닌 현실적 비룡 체형의 표준으로 널리 자리 잡았다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Wyvern', url: 'https://en.wikipedia.org/wiki/Wyvern' },
        { label: 'National Library of Wales / Commons — Peniarth 28 Wyvern', url: 'https://commons.wikimedia.org/wiki/File:F._21r._Wyvern.jpg' }
      ]
    }
  },
  {
    id: 'gargoyle',
    no: 305,
    nameKo: '가고일',
    nameEn: 'GARGOYLE',
    nameOrig: 'Gargoyle / Gargouille',
    aliases: ['석수 가고일', '빗물받이 괴수'],
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'entity',
    tags: ['유럽', '괴수', '악마'],
    summary: '중세 고딕 성당 처마 끝에서 빗물을 빼내고 악령을 막던 석조 배수구 조각으로, 20세기 현대 판타지에서 밤에 살아 움직이는 돌 괴수로 변주되었다.',
    culture: ['유럽 중세 건축·민속', '프랑스 루앙 전승'],
    origin: {
      firstRecorded: '프랑스 루앙 성 로마누스 ‘라 가르구유(La Gargouille)’ 전설(7세기 전승) 및 파리 노트르담 대성당 석조 조각(13세기)',
      culture: '중세 유럽 고딕 성당 벽사(辟邪) 건축 조각 및 용 퇴치 전설',
      spread: '프랑스·영국·유럽 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/gargoyle.webp',
      epigraph: '폭우 치는 밤이면 첨탑 끝의 돌짐승도 고개를 들었다.',
      paragraphs: [
        "대성당 외벽 보수용 비계를 타고 오른 야간 침입 경보에 관리소는 지붕 타임랩스 기록을 열었다.",
        "번개가 친 찰나 배수로 난간 위에 웅크린 날개 달린 석회암 괴수가 고개를 돌리더니, 다음 컷에서는 받침대만 빈 채 허공으로 솟구쳐 있었다. 동이 트기 전 석상은 제자리로 돌아와 있었고, 아래엔 도둑이 떨군 쇠지렛대와 젖은 석회 가루만 남았다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Notre-Dame_Rzygacze.JPG (CC BY-SA 4.0)
      image: 'media/blue/gargoyle.webp',
      caption: '프랑스 파리 노트르담 대성당 외벽에 설치된 중세 고딕 석조 가고일(빗물받이 괴수 조각, CC BY-SA 4.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '가고일(Gargoyle)은 중세 유럽 고딕 성당 처마 끝에서 지붕의 빗물을 멀리 뿜어내고 악령의 접근을 막던 괴수 모양 석조 배수구 조각이다.',
            '사자나 박쥐 날개 달린 괴수·용·인면수 형상으로 입을 크게 벌린 석조 돌출부로 제작되었으며, 밤에 살아 움직여 성을 지키는 돌 괴수 설정은 20세기 현대 판타지에서 형성된 변주다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '프랑스어 ‘가르구유(gargouille, 목구멍·물 흐르는 소리)’에서 유래했다. 7세기 루앙의 주교 성 로마누스가 센강을 괴롭히던 물용 ‘라 가르구유’를 십자가로 제압해 화형에 처했을 때 타지 않은 머리와 목을 성당 벽에 걸어 악령을 쫓았다는 전설과 연결된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '성당 벽면의 기괴한 괴수 조각은 빗물로부터 석조 외벽을 보호하는 실용적 기능과 함께, 흉측한 형상으로 악마와 잡귀가 성소 안으로 들어오지 못하게 막는 벽사 수호자의 의미를 지녔다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '애니메이션 《가고일즈》와 《던전 앤 드래곤》·《다크 소울》 등에서 낮에는 석상으로 굳어 있다가 밤에 깨어나 성을 지키는 수호 괴수로 널리 변주된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Gargoyle', url: 'https://en.wikipedia.org/wiki/Gargoyle' },
        { label: 'Wikimedia Commons — Notre-Dame Gargoyles', url: 'https://commons.wikimedia.org/wiki/File:Notre-Dame_Rzygacze.JPG' }
      ]
    }
  },
  {
    id: 'changeling',
    no: 306,
    nameKo: '체인질링',
    nameEn: 'CHANGELING',
    nameOrig: 'Changeling / Wechselbalg',
    aliases: ['바꿔치기 아이', '벡셀발크'],
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'entity',
    tags: ['유럽', '정령', '괴담'],
    summary: '요정이나 트롤이 인간의 갓난아기를 몰래 데려가고 그 요람에 대신 남겨 두고 간 늙고 기이한 요정 아이.',
    culture: ['유럽 민속', '켈트·게르만 민속'],
    origin: {
      firstRecorded: '중세 유럽 민속·마르틴 루터 《탁상담화》(16세기) 및 헨리 퓌슬리 유화 〈바꿔치기 아이〉(1780)',
      culture: '유럽 전역(아일랜드·스코틀랜드·독일·스칸디나비아) 요정 민속',
      spread: '서유럽·북유럽·아일랜드 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    hidden: true,
    red: {
      image: 'media/red/changeling.webp',
      epigraph: '요람의 아기가 늙은이처럼 웃으면 이미 늦었다.',
      paragraphs: [
        "시골 농가 아기 방의 야간 음성 녹음 파일과 소아과 의뢰서다. 생후 4개월 된 아이가 창문이 열린 밤 이후로 종일 울며 음식을 요구하더니, 빈방에서 쉰 목소리로 낡은 노래를 흥얼거리는 소리가 녹음됐다.",
        "어머니가 옛 방식대로 부엌에서 달걀 껍데기에 물을 끓이는 시늉을 하자, 요람 속 아기가 또렷한 노인의 목소리로 “내가 삼백 년을 살았어도 달걀 껍데기에 술 끓이는 꼴은 처음 본다”고 말한 뒤 창밖 안개 속으로 사라졌다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:F%C3%BCssli_-_Der_Wechselbalg_-_1780.jpeg (Public domain)
      image: 'media/blue/changeling.webp',
      caption: '헨리 퓌슬리(Henry Fuseli)의 1780년 회화 〈체인질링(Der Wechselbalg)〉 — 요람 속 바꿔치기된 기괴한 아이와 어둠 속 요정들 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '체인질링(Changeling, 독일어 벡셀발크)은 유럽 민속에서 요정·엘프·트롤이 인간의 갓난아기를 몰래 데려가고 그 요람에 대신 남겨 둔 기이한 존재다.',
            '겉모습은 아기지만 끝없이 먹어도 살이 찌지 않으며 쭈글쭈글한 노인의 얼굴이나 기괴한 식성, 어른처럼 말하고 악기를 연주하는 행동을 보여 나무토막이나 요정의 자식으로 구별된다고 전해진다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '아일랜드·스코틀랜드·영국·독일·스칸디나비아 전역에 광범위하게 전해지며, 중세와 근대 초기에 원인을 알 수 없던 영아의 발육 부진이나 기이한 행동 변화를 요정의 바꿔치기로 설명하던 민속에서 비롯되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '바꿔치기된 아이는 겉모습은 아기지만 끝없이 먹어도 살이 찌지 않고, 아무도 없을 때 어른처럼 말하거나 악기를 연주한다. 달걀 껍데기로 맥주를 끓이는 등 황당한 행동을 보여 주어 정체를 스스로 말하게 하면 진짜 아이를 되찾을 수 있다는 민담이 널리 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '현대 판타지와 호러 문학·영화에서 타자의 대체와 정체성 불안을 상징하는 대표적 요정 괴담 모티프로 쓰인다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Changeling', url: 'https://en.wikipedia.org/wiki/Changeling' },
        { label: 'Wikimedia Commons — Henry Fuseli Der Wechselbalg (1780)', url: 'https://commons.wikimedia.org/wiki/File:F%C3%BCssli_-_Der_Wechselbalg_-_1780.jpeg' }
      ]
    }
  },
  {
    "id": "black-shuck",
    "no": 307,
    "nameKo": "블랙 셔크",
    "nameEn": "BLACK SHUCK",
    "nameOrig": "Black Shuck",
    "aliases": [
      "검은 개 유령",
      "벙게이 흑견"
    ],
    "region": "europe",
    "regionLabel": "EUROPE",
    "caseType": "entity",
    "tags": [
      "유럽",
      "유령",
      "괴담"
    ],
    "summary": "송아지만 한 칠흑 같은 몸집에 불타는 붉은 눈을 번뜩이며 폭풍우 치는 밤 영국 동부 해안과 교회에 나타나 죽음을 예고하는 유령 흑견.",
    "culture": [
      "영국 민속"
    ],
    "origin": {
      "firstRecorded": "에이브러햄 플레밍 1577년 팸플릿 《A Straunge and Terrible Wunder》(서퍽 벙게이 교회 사건)",
      "culture": "영국 이스트앵글리아(노퍽·서퍽·에식스) 유령 흑견 민속",
      "spread": "영국 동부 해안 및 잉글랜드 전역",
      "certainty": "confirmed"
    },
    "relations": [],
    "relatedIds": [],
    "ready": true,
    "red": {
      "image": "media/red/black-shuck.webp",
      "epigraph": "비바람 치는 밤길에 붉은 눈빛을 마주치지 마라.",
      "paragraphs": [
        "폭풍우 직후 해안 석조 교회에서 작성된 시설 피해 보고서다. 자정 무렵 잠긴 참나무 문이 거세게 열렸고, 번개 빛이 스친 통로 안으로 송아지 크기의 검은 개가 붉은 두 눈을 드러내며 달려 지나갔다.",
        "기록상 침입 흔적이나 도난품은 없었으나, 참나무 문짝에 깊게 그을린 네 발톱 자국은 보수 뒤에도 지워지지 않았다."
      ]
    },
    "blue": {
      "image": "media/blue/black-shuck.webp",
      "caption": "1577년 에이브러햄 플레밍의 팸플릿 《A Straunge and Terrible Wunder》 목판화 — 1577년 8월 4일 벙게이 교회에 출현한 블랙 셔크 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "블랙 셔크(Black Shuck)는 잉글랜드 동부 이스트앵글리아 해안과 습지, 교회 묘지에 출몰한다고 전해지는 거대한 유령 검은 개이다.",
            "송아지나 말만큼 거대한 칠흑 같은 몸집에 접시처럼 붉거나 초록빛으로 불타는 눈을 번뜩이며 폭풍우 치는 밤 발소리 없이 달려, 목격한 자에게 1년 내 죽음을 예고한다고 전해진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "이름 ‘셔크(Shuck)’는 고대 영어 ‘scucca(악령)’ 또는 지역 방언 ‘털이 덥수룩한(shucky)’에서 유래했다. 1577년 8월 4일 서퍽 벙게이(Bungay)와 블리스버그 교회에 폭풍우 속 검은 개가 난입해 신도들을 죽이고 문에 불탄 발톱 자국을 남겼다는 에이브러햄 플레밍의 당대 팸플릿 기록이 가장 유명하다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "송아지나 말만큼 거대한 덩치에 접시처럼 크고 붉거나 초록빛으로 불타는 눈을 지녔으며, 발소리 없이 안개 속을 달린다. 이를 목격한 사람은 1년 안에 죽음을 맞는다는 불길한 전조로 여겨진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "아서 코난 도일의 소설 《바스커빌 가문의 개》와 현대 영국 고딕 호러, 게임의 헬하운드·유령 흑견 원형에 직접적인 영감을 주었다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Black Shuck",
          "url": "https://en.wikipedia.org/wiki/Black_Shuck"
        },
        {
          "label": "Wikimedia Commons — A Straunge and Terrible Wunder (1577)",
          "url": "https://commons.wikimedia.org/wiki/File:A_Staunge_and_terrible_Wunder.jpg"
        }
      ]
    },
    "hidden": false
  },
  {
    id: 'koschei',
    no: 308,
    nameKo: '코셰이',
    nameEn: 'KOSCHEI',
    nameOrig: 'Koschei / Кощей Бессмертный',
    aliases: ['불사신 코셰이', '카셰이'],
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'entity',
    tags: ['유럽', '언데드', '악마'],
    summary: '자신의 죽음(영혼)을 바늘 끝에 숨겨 달걀·오리·토끼·철궤·참나무 속에 겹겹이 봉인해 두고 결코 죽지 않는 슬라브 민담의 불사 마법사.',
    culture: ['슬라브 민속', '러시아 민담'],
    origin: {
      firstRecorded: '알렉산드르 아파나시예프 《러시아 민담집》(19세기) 및 빅토르 바스네초프 유화(1917~1926)',
      culture: '동슬라브(러시아·우크라이나·벨라루스) 민담 불사 악역 전승',
      spread: '러시아 및 동유럽 슬라브권 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/koschei.webp',
      epigraph: '바늘이 부러지기 전엔 심장도 멈추지 않는다.',
      paragraphs: [
        '바다 건너 외딴섬 고목 아래에서 녹슨 철궤를 파낸 항해사의 유고다. “궤짝 속 오리 배를 가르자 돌달걀이 나왔고, 달걀 안의 녹슨 바늘 끝을 부러뜨린 순간 귓가에 늙은 왕의 비명이 울렸다.”',
        '항해사가 배로 돌아왔을 때, 수십 년간 그 섬을 지배하며 화살도 칼도 통하지 않던 앙상한 해골 군주는 갑판 위에서 한 줌의 회색 재로 무너져 내려 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Viktor_Vasnetsov_Kashchey_the_Immortal.jpg (Public domain)
      image: 'media/blue/koschei.webp',
      caption: '빅토르 바스네초프(Viktor Vasnetsov)의 유화 〈불사신 코셰이〉(1917~1926) — 보물과 검에 둘러싸인 앙상한 불사 마법사 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '코셰이(Koschei the Deathless, 러시아어 코셰이 베스메르트니)는 슬라브 민담에서 공주를 납치하고 영웅을 시험하는 불사의 마법사 악역이다.',
            '뼈가 드러날 만큼 앙상하게 마른 노인 마법사의 모습을 지녔으나, 자신의 죽음(영혼)을 몸 밖에 있는 바늘 끝—달걀·오리·토끼·철궤·참나무 속—에 겹겹이 봉인해 어떤 무기로도 죽일 수 없다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '이름은 슬라브어로 ‘뼈(kost)’에서 유래해 ‘뼈만 남은 자’로 해석되거나, 고대 튀르크어 ‘포로·노예(košči)’에서 비롯되었다는 설이 있다. 19세기 아파나시예프의 《러시아 민담집》에 여러 판본이 채록되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '육신 안에 영혼(죽음)이 없어 어떤 칼과 화살로도 죽일 수 없다. 그의 죽음은 먼 바다 부얀섬의 참나무 아래 묻힌 궤짝 속 토끼 안의 오리, 그 오리 속 달걀 안에 든 바늘 끝에 숨겨져 있어, 오직 그 바늘을 부러뜨려야만 쓰러뜨릴 수 있다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '영혼을 외부 물건(성물함)에 숨겨 불사가 되는 설정은 현대 판타지의 ‘리치(Lich)’와 《해리 포터》의 호크룩스 모티프의 고전적 원형으로 꼽힌다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Koschei', url: 'https://en.wikipedia.org/wiki/Koschei' },
        { label: 'Wikimedia Commons — Viktor Vasnetsov Kashchey the Immortal', url: 'https://commons.wikimedia.org/wiki/File:Viktor_Vasnetsov_Kashchey_the_Immortal.jpg' }
      ]
    }
  },
  {
    id: 'melusine',
    no: 309,
    nameKo: '멜뤼진',
    nameEn: 'MELUSINE',
    nameOrig: 'Melusine / Mélusine',
    aliases: ['멜루지나', '쌍꼬리 물요정'],
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'entity',
    tags: ['유럽', '정령', '변신'],
    summary: '매주 토요일마다 허리 아래가 거대한 뱀이나 쌍꼬리 인어로 변하는 비밀을 지닌 채 성채와 가문을 번영시켰던 중세 유럽의 물요정.',
    culture: ['프랑스 민속', '유럽 중세 기사문학'],
    origin: {
      firstRecorded: '장 다라스 《멜뤼진 이야기》(1393) 및 15세기 프랑스 채색 필사본(BNF)',
      culture: '중세 프랑스(뤼지냥 가문)·룩셈부르크·독일 물요정 전승',
      spread: '프랑스·룩셈부르크·독일·서유럽 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/melusine.webp',
      epigraph: '토요일 밤 욕실 문만은 열지 말았어야 했다.',
      paragraphs: [
        '“결코 토요일에는 나를 보지 말라는 아내의 맹세를 어기고 잠긴 욕실 문틈을 엿보았다. 욕조 안에는 여인의 상반신 아래로 초록빛 비늘 꼬리와 날개가 꿈틀대고 있었다.”',
        '오래된 성채 가문의 비망록 끝장에는 시선이 마주친 순간 아내가 거대한 용으로 변해 창문을 부수고 날아올라 성탑 주위를 세 번 울부짖으며 돈 뒤 영영 사라졌다고 적혀 있다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Melusinediscovered.jpg (Public domain)
      image: 'media/blue/melusine.webp',
      caption: '15세기 프랑스 채색 필사본 《멜뤼진 이야기》 삽화 — 문틈으로 뱀 꼬리와 날개를 드러낸 멜뤼진의 목욕 장면을 엿보는 남편 레몽댕 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '멜뤼진(Mélusine)은 중세 유럽 민속과 로망스 문학에 등장하는 신성한 샘과 강의 여성 정령이자 성채와 가문의 수호자다.',
            '허리 위는 아름다운 귀부인이지만 매주 토요일 목욕할 때마다 허리 아래가 거대한 뱀이나 두 갈래 물고기 꼬리(때로는 용의 날개 겸비)로 변하는 비밀을 지녔다고 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '1393년 장 다라스(Jean d’Arras)가 프랑스 귀족 뤼지냥(Lusignan) 가문의 시조 전설을 집대성한 《멜뤼진 이야기》를 통해 유럽 전역에 널리 퍼졌으며, 룩셈부르크 시조 전설과도 연결된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '인간 기사 레몽댕과 결혼하면서 “매주 토요일에는 결코 나를 보지 말라”는 금기를 걸고 하룻밤 만에 거대한 성채들을 세워 가문을 번영시켰다. 그러나 남편이 금기를 깨고 목욕 장면을 엿보자 멜뤼진은 용의 모습으로 변해 성탑을 세 번 돌며 울부짖고 떠나 버렸다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '두 갈래 꼬리를 든 인어 도상은 오늘날 세계적 커피 브랜드 스타벅스 로고의 원형으로도 유명하며, 판타지 문학과 게임에 자주 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Melusine', url: 'https://en.wikipedia.org/wiki/Melusine' },
        { label: 'Wikimedia Commons — Melusine discovered (15th c. manuscript)', url: 'https://commons.wikimedia.org/wiki/File:Melusinediscovered.jpg' }
      ]
    }
  },
  {
    id: 'salamander',
    no: 310,
    nameKo: '살라만더',
    nameEn: 'SALAMANDER',
    nameOrig: 'Salamander / Salamandra',
    aliases: ['샐러맨더', '불의 정령 도롱뇽'],
    region: 'europe',
    regionLabel: 'EUROPE',
    caseType: 'entity',
    tags: ['유럽', '괴수', '정령'],
    summary: '타오르는 용광로와 불길 속에서 전혀 타지 않고 오히려 불을 먹고 살며 불꽃을 꺼뜨린다고 믿어진 고대 박물지와 연금술의 불 정령.',
    culture: ['고대 그리스·로마 박물지', '유럽 연금술'],
    origin: {
      firstRecorded: '아리스토텔레스 《동물지》·플리니우스 《박물지》·중세 《동물지》 및 파라켈수스 사대원소론(16세기)',
      culture: '고대 지중해 박물학·중세 동물지·르네상스 연금술 불 원소 정령관',
      spread: '유럽 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/salamander.webp',
      epigraph: '백열의 화로에서 기어 나온 도롱뇽이 불꽃을 털었다.',
      paragraphs: [
        '섭씨 800도가 넘는 백열의 숯더미가 타오르던 산간 숯가마 화덕에서, 길이 40센티미터 남짓한 검은 도롱뇽 한 마리가 젖은 가죽 한 점 그을리지 않은 채 기어 나왔다.',
        '작은 생물이 불길 위를 한 바퀴 가로지르자, 지나간 자리마다 거세게 타오르던 화염이 찬물을 끼얹은 듯 순식간에 꺼지며 새카만 재만 남았다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:A_salamander_unharmed_in_the_fire.jpg (Public domain)
      image: 'media/blue/salamander.webp',
      caption: '중세 채색 필사본 동물지(Bestiary) 삽화 〈불길 속에서 해를 입지 않는 살라만더〉 — 붉은 불꽃 위로 평온히 걸어가는 불의 생물 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '살라만더(Salamander)는 고대 박물지와 중세 동물지, 르네상스 연금술에서 불을 다스린다고 여겨진 신화적 도롱뇽·불의 정령이다.',
            '일반 도롱뇽이나 화염을 두른 도마뱀 모습으로 묘사되며, 타오르는 용광로와 장작불 속에서도 전혀 타지 않고 오히려 불을 먹고 살며 너무 차가운 냉기로 불꽃을 꺼뜨린다고 믿어졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '아리스토텔레스와 플리니우스의 《박물지》에서 썩은 통나무 속에 숨어 있던 실제 불도롱뇽이 장작불 속에서 기어 나오는 모습을 보고 “불 속에서 태어나 불을 끄는 냉혈 생물”이라는 전승이 형성되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '16세기 의사이자 연금술사 파라켈수스가 이를 사대 원소 중 ‘불의 정령’으로 정립하면서 신화적 위상이 확고해졌고, 프랑스 국왕 프랑수아 1세는 불꽃 속 살라만더를 왕실 문장으로 삼았다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '《던전 앤 드래곤》과 판타지 소설·게임 전반에서 사대 원소(불·물·바람·땅) 중 화염 정령의 대표적 명칭으로 쓰인다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Salamanders in folklore', url: 'https://en.wikipedia.org/wiki/Salamanders_in_folklore' },
        { label: 'Wikimedia Commons — A salamander unharmed in the fire', url: 'https://commons.wikimedia.org/wiki/File:A_salamander_unharmed_in_the_fire.jpg' }
      ]
    }
  },
  {
    "id": "yale",
    "no": 311,
    "nameKo": "예일",
    "nameEn": "YALE",
    "nameOrig": "Yale / Eale",
    "aliases": [
      "에알레",
      "회전뿔 환수"
    ],
    "region": "europe",
    "regionLabel": "EUROPE",
    "caseType": "entity",
    "tags": [
      "유럽",
      "괴수",
      "키메라"
    ],
    "summary": "영양이나 염소의 몸에 멧돼지 엄니를 지니고, 머리에 달린 긴 두 뿔을 싸울 때 자유자재로 앞뒤로 회전시켜 공격과 방어에 쓰는 중세 문장학의 환수.",
    "culture": [
      "고대 로마 박물지",
      "영국 중세 문장학"
    ],
    "origin": {
      "firstRecorded": "플리니우스 《박물지》 8권(1세기, Eale) 및 케임브리지 세인트존스 칼리지 정문 튜더 문장 조각(1511)",
      "culture": "고대 로마 박물학·중세 동물지·영국 튜더 왕실 문장학",
      "spread": "영국·유럽 전역",
      "certainty": "confirmed"
    },
    "relations": [],
    "relatedIds": [],
    "ready": true,
    "red": {
      "image": "media/red/yale.webp",
      "epigraph": "앞쪽 뿔이 꺾인다고 싸움이 끝나는 건 아니다.",
      "paragraphs": [
        "석조 성문 보수장 보안 영상에 말 크기의 점박이 짐승이 포착됐다. 담을 넘어온 개체가 돌벽을 들이받아 오른쪽 긴 뿔이 꺾이자, 등 뒤로 눕혀 두었던 왼쪽 뿔을 즉시 앞으로 돌려 세웠다.",
        "경비견들이 짖기를 멈추고 물러선 사이 짐승은 어둠 속으로 사라졌고, 벽돌 턱엔 파편 없이 깊은 홈만 남았다."
      ]
    },
    "blue": {
      "image": "media/blue/yale.webp",
      "caption": "1511년 영국 케임브리지 세인트존스 칼리지 정문 조각 — 보퍼트 가문 문장 양옆을 지키는 황금 점박이 회전뿔 환수 예일(Yale) 한 쌍 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "예일(Yale, 라틴어 에알레·Eale, 센티코어·Centicore)은 고대 로마 박물지에서 출발해 유럽 문장학에 정착한 전설 짐승이다.",
            "영양이나 염소의 몸에 멧돼지의 엄니와 코끼리 꼬리를 지니고, 머리에 달린 길고 유연한 두 뿔을 싸울 때 앞뒤로 자유자재로 회전시켜 공격과 방어에 번갈아 쓰는 독특한 특징을 지녔다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "1세기 로마 박물학자 플리니우스의 《박물지》에 아프리카 에티오피아의 말 크기 짐승 ‘에알레’로 처음 기록되었으며, 중세 영국 동물지를 거치며 황금 점박이 털의 문장학 환수로 정착했다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "전투할 때 한쪽 뿔을 앞으로 내밀어 싸우고 다른 쪽 뿔은 등 뒤로 젖혀 보호했다가, 앞쪽 뿔이 부러지거나 닳으면 뒤쪽 뿔을 앞으로 돌려 교체해 싸운다고 전해진다. 영국 튜더 왕조(레이디 마거릿 보퍼트)의 상징 지지수로 널리 쓰였다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "영국 왕실의 ‘여왕의 열 짐승(Queen’s Beasts)’ 중 하나로 런던 큐 가든 등에 조각되어 있으며, 문장학·판타지 백과에서 독특한 기믹의 고전 환수로 소개된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Yale (mythical creature)",
          "url": "https://en.wikipedia.org/wiki/Yale_(mythical_creature)"
        },
        {
          "label": "Wikimedia Commons — St John's College Gate Yales (1511)",
          "url": "https://commons.wikimedia.org/wiki/File:Cambridge_St_John's_College_Main_Gate_02.jpg"
        }
      ]
    },
    "hidden": false
  },
  {
    "id": "coatlicue",
    "no": 312,
    "nameKo": "코아틀리쿠에",
    "nameEn": "COATLICUE",
    "nameOrig": "Coatlicue / Cōātlīcue",
    "aliases": [
      "뱀 치마 여신",
      "아즈텍 대지모신"
    ],
    "region": "americas",
    "regionLabel": "AMERICAS",
    "caseType": "entity",
    "tags": [
      "아메리카",
      "신격",
      "괴수"
    ],
    "summary": "잘린 목에서 솟구친 두 마리 방울뱀 머리가 마주 보고 뱀으로 짠 치마와 해골 목걸이를 두른 아즈텍 신화의 대지와 생사의 여신.",
    "culture": [
      "아즈텍 신화"
    ],
    "origin": {
      "firstRecorded": "테노치티틀란 대석조 여신상(15세기 말, 멕시코 국립인류학박물관) 및 《피렌체 코덱스》",
      "culture": "메소아메리카 아즈텍(메시카) 대지·탄생·희생 신앙",
      "spread": "중앙 멕시코(테노치티틀란)",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "cihuateteo",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "아즈텍 우주관에서 출산·죽음·서쪽 하늘을 관장하는 대지모신 및 공포 여신 계보를 공유함"
      }
    ],
    "relatedIds": [
      "cihuateteo"
    ],
    "ready": true,
    "red": {
      "image": "media/red/coatlicue.webp",
      "epigraph": "사당 계단 아래선 떨어진 깃털을 밟지 않는 법이다.",
      "paragraphs": [
        "안개 낀 고산 석계단을 내려오던 조사원이 흰 깃털 뭉치를 피해 발을 멈췄다.",
        "앞쪽에서 건조한 비늘 마찰음이 울리자 터뜨린 플래시 한 장엔 목 위로 두 마리 뱀이 마주 솟고, 허리 아래를 얽힌 뱀으로 감싼 거구가 서 있었다. 손전등을 다시 비췄을 때 계단은 비어 있었고 짙은 흙비린내만 가시지 않았다."
      ]
    },
    "blue": {
      "image": "media/blue/coatlicue.webp",
      "caption": "멕시코 국립인류학박물관 소장 아즈텍 코아틀리쿠에 거대 석조상 — 두 방울뱀 머리, 해골 허리띠, 뱀 치마 도상 (CC BY-SA 4.0)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "코아틀리쿠에(Cōātlīcue, ‘뱀 치마를 입은 여인’)는 아즈텍 신화에서 삶과 죽음, 풍요와 파괴의 순환을 동시에 관장하는 대지모신이다.",
            "거대 석조상에서는 잘린 목에서 피가 분출해 두 마리 방울뱀 머리가 마주 보며 얼굴을 이루고, 잘린 손과 심장으로 엮은 목걸이와 뱀 치마, 독수리·재규어 발톱을 지닌 장엄하고 두려운 형상으로 조각됐다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "1790년 멕시코시티 소칼로 광장 지하에서 발굴된 높이 2.5미터의 거대 안산암 석조상이 가장 유명하다. 잘린 목에서 피가 분출해 두 마리 방울뱀 머리가 마주 보며 얼굴을 이루고, 잘린 손과 심장 목걸이, 뱀 치마, 재규어 발톱을 지녔다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "코아테펙 산에서 신전을 쓸다가 하늘에서 떨어진 깃털 뭉치를 품에 넣은 뒤 전쟁과 태양의 신 우이칠로포치틀리를 잉태했다. 이를 불명예로 여긴 딸 코욜샤우키와 400명의 아들이 어머니를 공격했으나, 완전 무장한 채 태어난 우이칠로포치틀리가 이들을 물리쳤다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "메소아메리카 조각 예술의 최고 걸작으로 꼽히며, 라틴아메리카 문학과 현대 신화 창작물에서 태초 대지모신의 상징으로 인용된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Cōātlīcue",
          "url": "https://en.wikipedia.org/wiki/C%C5%8D%C4%81tl%C4%ABcue"
        },
        {
          "label": "Wikimedia Commons — Coatlicue statue (MNA Mexico)",
          "url": "https://commons.wikimedia.org/wiki/File:Coatlicue.png"
        }
      ]
    },
    "hidden": false
  },
  {
    id: 'tlaltecuhtli',
    no: 313,
    nameKo: '틀랄테쿠틀리',
    nameEn: 'TLALTECUHTLI',
    nameOrig: 'Tlaltecuhtli / Tlāltecuhtli',
    aliases: ['대지 괴수신', '대지의 주인'],
    region: 'americas',
    regionLabel: 'AMERICAS',
    caseType: 'entity',
    tags: ['아메리카', '신격', '괴수'],
    summary: '두꺼비와 악어, 재규어의 발톱을 지니고 부싯돌 칼을 혀처럼 내민 채 밤마다 태양을 삼키고 새벽마다 다시 낳는 아즈텍의 대지 괴수신.',
    culture: ['아즈텍 신화'],
    origin: {
      firstRecorded: '템플로 마요르 채색 거대 석판(1502년경, 멕시코시티) 및 《코덱스 보르보니쿠스》',
      culture: '메소아메리카 아즈텍 창세·대지 희생 신앙',
      spread: '중앙 멕시코(테노치티틀란)',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/tlaltecuhtli.webp',
      epigraph: '서쪽 하늘이 잠길 때 땅의 입이 부싯돌 혀를 내밀었다.',
      paragraphs: [
        '[현장 기록 #14] 해 질 녘 석회암 함몰지 바닥이 갈라지며 짙은 피비린내와 습한 흙냄새가 치솟았다. 탐조등 아래 드러난 것은 땅바닥에 웅크린 거대한 두꺼비형 암반이었고, 벌어진 틈새 한가운데서 부싯돌 칼날처럼 붉게 달아오른 혀가 마지막 노을빛을 삼키듯 안으로 말려 들어갔다.',
        '동이 틀 때까지 인근 목장의 가축들은 단 한 마리도 울지 못했다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Tlaltecuhtli_monolith.jpg (CC0)
      image: 'media/blue/tlaltecuhtli.webp',
      caption: '멕시코시티 템플로 마요르 발굴 틀랄테쿠틀리 채색 거대 석판(1502년경) — 웅크린 자세로 부싯돌 혀를 내민 대지의 신 (CC0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '틀랄테쿠틀리(Tlāltecuhtli, ‘대지의 주인’)는 아즈텍 창세 신화에서 대지 그 자체이자 태양을 삼키고 낳는 태초의 괴수신이다.',
            '두꺼비와 악어·재규어의 발톱을 결합한 채 웅크린 출산 자세로 입에서 부싯돌 칼을 혀처럼 내밀고, 팔꿈치와 무릎·배마다 해골 장식을 달아 밤마다 태양을 삼켰다가 새벽에 다시 낳는다고 묘사됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '2006년 멕시코시티 템플로 마요르(대신전) 앞에서 발굴된 12톤 규모의 채색 거대 석판이 대표적 도상이다. 웅크린 출산 자세로 입에서 부싯돌 칼(테크파틀) 혀를 내밀고 팔꿈치와 무릎마다 해골 장식을 달았다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '창세 신화에서 케찰코아틀과 테스카틀리포카가 태초의 바다에 떠 있던 괴수 틀랄테쿠틀리의 몸을 둘로 찢어 대지와 하늘을 만들었다. 그 고통을 달래기 위해 인간은 피와 제물을 바쳐야 했으며, 매일 저녁 태양을 삼켰다가 아침에 다시 낳는다고 믿었다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '2006년 대형 석판 발굴 이후 아즈텍 우주관과 생사 순환을 대표하는 핵심 신격으로 학계와 대중문화에서 널리 재조명되고 있다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Tlaltecuhtli', url: 'https://en.wikipedia.org/wiki/Tlaltecuhtli' },
        { label: 'Templo Mayor / Commons — Tlaltecuhtli monolith', url: 'https://commons.wikimedia.org/wiki/File:Tlaltecuhtli_monolith.jpg' }
      ]
    }
  },
  {
    id: 'xiuhcoatl',
    no: 314,
    nameKo: '시우코아틀',
    nameEn: 'XIUHCOATL',
    nameOrig: 'Xiuhcoatl / Xiuhcōātl',
    aliases: ['불의 뱀', '터키석 화염뱀'],
    region: 'americas',
    regionLabel: 'AMERICAS',
    caseType: 'entity',
    tags: ['아메리카', '드래곤'],
    summary: '굽은 코와 마디진 꼬리에서 타오르는 불꽃을 뿜으며 태양신 우이칠로포치틀리의 살아 있는 화염 무기로 휘둘러진 아즈텍의 터키석 불뱀.',
    culture: ['아즈텍 신화'],
    origin: {
      firstRecorded: '아즈텍 석조 시우코아틀 조각(대영박물관)·태양의 돌 및 《피렌체 코덱스》',
      culture: '메소아메리카 아즈텍 태양·불·가뭄 신앙',
      spread: '중앙 멕시코 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/xiuhcoatl.webp',
      epigraph: '터키석 뱀이 몸을 펴자 밤하늘 별들이 불타 떨어졌다.',
      paragraphs: [
        "마른 번개 관측소 카메라에 잡힌 순간 프레임이다. 건조 연무 사이로 청록빛과 주황빛 화염 띠가 사선으로 내리꽂혔다.",
        "선단부엔 말린 주둥이와 톱니 마디를 지닌 뱀 머리가 뚜렷했고, 불줄기가 스친 암벽엔 유리질로 녹은 청록색 광물 띠가 남았다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Xiuhcoatl_British_Museum.jpg (CC BY-SA 3.0)
      image: 'media/blue/xiuhcoatl.webp',
      caption: '대영박물관 소장 아즈텍 화염 뱀 시우코아틀(Xiuhcōātl) 석조 조각 — 말려 올라간 주둥이와 마디진 화염 꼬리 도상 (CC BY-SA 3.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '시우코아틀(Xiuhcōātl, ‘터키석 뱀’·‘불의 뱀’)은 아즈텍 신화에서 불꽃과 가뭄, 태양의 빛줄기를 구현한 화염 뱀이자 전쟁신 우이칠로포치틀리의 살아 있는 무기이다.',
            '위로 들린 굽은 코와 마디진 꼬리, 등에 불꽃 장식이 솟은 터키석 빛깔의 거대한 뱀으로 묘사되며, 태양의 돌 가장자리를 두 마리가 감싸 안은 도상으로 널리 새겨졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '나와틀어 ‘시우이틀(xihuitl)’은 터키석·불·혜성·해(년)를 동시에 뜻한다. 아즈텍 ‘태양의 돌(아즈텍 달력)’ 가장자리를 두 마리의 시우코아틀이 양쪽에서 감싸며 태양을 하늘로 나르는 모습으로 새겨져 있다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '우이칠로포치틀리가 탄생하자마자 시우코아틀을 번개처럼 휘둘러 누나 코욜샤우키의 목을 베고 400명의 형제(별들)를 쫓아냈다. 또한 불의 신 시우테쿠틀리의 영적 화신(나우알)이기도 하다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '아즈텍 태양의 돌 문양과 불의 뱀 무기 모티프로 신화 기반 게임과 판타지 문학에서 화염룡·신기의 원형으로 인용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Xiuhcoatl', url: 'https://en.wikipedia.org/wiki/Xiuhcoatl' },
        { label: 'British Museum / Commons — Xiuhcoatl stone sculpture', url: 'https://commons.wikimedia.org/wiki/File:Xiuhcoatl_British_Museum.jpg' }
      ]
    }
  },
  {
    id: 'xolotl',
    no: 315,
    nameKo: '숄로틀',
    nameEn: 'XOLOTL',
    nameOrig: 'Xolotl / Xōlotl',
    aliases: ['개머리 저승신', '번개 개신'],
    region: 'americas',
    regionLabel: 'AMERICAS',
    caseType: 'entity',
    tags: ['아메리카', '신격', '괴수'],
    summary: '털 없는 검은 개의 머리와 뒤집힌 발을 지니고 번개와 불운, 쌍둥이를 관장하며 밤마다 태양을 지하 세계로 안내하는 케찰코아틀의 쌍둥이 신.',
    culture: ['아즈텍 신화'],
    origin: {
      firstRecorded: '15세기 《코덱스 보르기아》·《코덱스 보르보니쿠스》 및 《피렌체 코덱스》',
      culture: '메소아메리카 아즈텍 개(숄로이츠쿠인틀리)·금성·저승 인도 신앙',
      spread: '중앙 멕시코 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/xolotl.webp',
      epigraph: '강 앞의 검은 개가 남긴 뒤집힌 발자국을 따라 건너라.',
      paragraphs: [
        '폭우 속 산간 공동묘지 외곽 CCTV에 찍힌 짧은 장면이다. 벼락이 연달아 내리치던 밤, 철제 담장 너머 묘비 사이에 털 없는 검은 개의 머리를 한 비쩍 마른 인영이 붉은 혀를 길게 내민 채 서 있었다.',
        '그 형체가 묘지 안쪽으로 걸어 들어간 직후 수일간 이어지던 정전이 복구됐고, 다음 날 아침 진흙길에는 앞뒤가 반대로 찍힌 선명한 발자국만 남아 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Xolotl_from_Codex_Borgia.jpg (Public domain)
      image: 'media/blue/xolotl.webp',
      caption: '15세기 메소아메리카 채색 사본 《코덱스 보르기아》 도판 — 검은 개의 머리와 깃털 장식, 발톱을 지닌 숄로틀 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '숄로틀(Xōlotl)은 아즈텍 신화에서 불과 번개, 불운, 쌍둥이, 기형을 관장하며 저녁별(금성)과 저승 인도자 역할을 맡는 케찰코아틀의 쌍둥이 신이다.',
            '털 없는 검은 개(또는 멕시코 고유 견종)의 머리에 찢어진 귀, 뒤집힌 발을 지닌 모습으로 사본에 그려졌으며, 변신술에 능해 옥수수·도롱뇽(아홀로틀) 등으로 변신하기도 했다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '깃털 달린 뱀 케찰코아틀(샛별)의 쌍둥이 형제로, 《코덱스 보르기아》와 《피렌체 코덱스》에 검은 개 머리와 찢어진 귀, 뒤집힌 발을 한 모습으로 그려졌다. 멕시코 고유 견종 ‘숄로이츠쿠인틀리’와 도롱뇽 ‘아홀로틀’의 이름이 그에게서 유래했다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '다섯 번째 태양을 움직이기 위해 신들이 스스로 희생해야 했을 때, 숄로틀은 죽기를 두려워해 옥수수, 용설란, 그리고 물속의 도롱뇽(아홀로틀)으로 차례로 변신해 도망쳤으나 끝내 붙잡혔다. 밤에는 태양을 지하 세계 믹틀란으로 무사히 통과시키는 수호자이기도 하다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '아홀로틀(우파루파)의 신화적 기원이자 아즈텍 저승 안내자로 애니메이션과 게임, 신화 백과에 자주 소개된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Xolotl', url: 'https://en.wikipedia.org/wiki/Xolotl' },
        { label: 'Codex Borgia / Commons — Xolotl', url: 'https://commons.wikimedia.org/wiki/File:Xolotl_from_Codex_Borgia.jpg' }
      ]
    }
  },
  {
    "id": "mictlantecuhtli",
    "no": 316,
    "nameKo": "믹틀란테쿠틀리",
    "nameEn": "MICTLANTECUHTLI",
    "nameOrig": "Mictlantecuhtli / Mictlāntēcutli",
    "aliases": [
      "믹틀란의 주인",
      "아즈텍 해골신"
    ],
    "region": "americas",
    "regionLabel": "AMERICAS",
    "caseType": "entity",
    "tags": [
      "아메리카",
      "신격",
      "언데드"
    ],
    "summary": "피 묻은 해골과 튀어나온 눈알, 뼈 장식을 두르고 지하 세계 최하층 믹틀란을 다스리며 올빼미·박쥐·거미를 거느리는 아즈텍 죽음의 왕.",
    "culture": [
      "아즈텍 신화"
    ],
    "origin": {
      "firstRecorded": "15세기 《코덱스 보르기아》(56쪽) 및 템플로 마요르 독수리 전사의 집 대형 토우 조각",
      "culture": "메소아메리카 아즈텍 저승(믹틀란) 및 조상 제의 신앙",
      "spread": "중앙 멕시코 전역",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "cihuateteo",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "해골 얼굴과 발톱 도상을 공유하는 아즈텍 죽음·영혼 신앙권 존재"
      }
    ],
    "relatedIds": [
      "cihuateteo"
    ],
    "ready": true,
    "red": {
      "image": "media/red/mictlantecuhtli.webp",
      "epigraph": "아홉 겹 지하의 왕좌엔 눈알을 목에 건 해골이 앉아 있다.",
      "paragraphs": [
        "“아홉 번째 수직 굴 바닥에 닿았을 때 헤드랜턴이 꺼졌습니다. 어둠 속에서 뼈 부딪치는 소리가 나기에 불을 켰더니, 살점 없는 갈비뼈 사이로 검은 간을 드러낸 해골 군주가 부엉이 깃털을 두른 채 앉아 있었습니다.”",
        "구조대가 조난자를 끌어올린 뒤 확인한 심박 기록지에는, 그가 굴 바닥에 머문 4분 동안 맥박이 완전히 멎어 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/mictlantecuhtli.webp",
      "caption": "15세기 채색 사본 《코덱스 보르기아》 56쪽 — 삶과 죽음의 순환을 상징하며 케찰코아틀과 등을 맞댄 해골 신 믹틀란테쿠틀리(좌측) (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "믹틀란테쿠틀리(Mictlāntēcutli, ‘믹틀란의 주인’)는 아즈텍 신화에서 죽은 자들의 영혼이 머무는 지하 세계 최하층 믹틀란을 다스리는 죽음의 왕이다.",
            "살점이 벗겨져 피가 묻은 해골과 튀어나온 눈알, 뼈와 종이 깃발 장식을 두른 형상으로 묘사되며, 어둠 속에서 올빼미·박쥐·거미를 거느리는 존재로 그려졌다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "《코덱스 보르기아》와 《코덱스 페예르바리-마이어》, 테노치티틀란의 대형 점토 조각상에서 살점이 벗겨진 해골, 피 묻은 뼈, 눈알이 박힌 머리장식과 종이 깃발을 두른 모습으로 묘사된다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "전사나 출산으로 죽지 않은 평범한 인간들은 사후 4년에 걸쳐 아홉 겹의 험난한 저승을 통과한 뒤 믹틀란테쿠틀리 앞에 이르러 영원한 안식에 들었다. 케찰코아틀이 인류를 다시 창조하기 위해 믹틀란에서 옛 인간의 뼈를 훔쳐 달아난 신화가 유명하다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "멕시코 ‘죽은 자의 날(Día de los Muertos)’ 해골 문화의 고대적 뿌리 중 하나로 꼽히며, 현대 판타지와 게임에서 해골 군주 신격으로 자주 등장한다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Mictlāntēcutli",
          "url": "https://en.wikipedia.org/wiki/Mictl%C4%81nt%C4%93cutli"
        },
        {
          "label": "Codex Borgia (p.56) / Commons — Mictlantecuhtli & Quetzalcoatl",
          "url": "https://commons.wikimedia.org/wiki/File:Codex_Borgia_page_56.jpg"
        }
      ]
    }
  },
  {
    id: 'chaac',
    no: 317,
    nameKo: '차크',
    nameEn: 'CHAAC',
    nameOrig: 'Chaac / Chaahk',
    aliases: ['마야 비의 신', '차악'],
    region: 'americas',
    regionLabel: 'AMERICAS',
    caseType: 'entity',
    tags: ['아메리카', '신격', '수생'],
    summary: '길게 굽은 코와 파충류 비늘을 지니고 번개 도끼로 구름을 내리쳐 우기의 폭우와 천둥을 불러오는 고대 마야 신화의 비와 번개의 신.',
    culture: ['마야 신화'],
    origin: {
      firstRecorded: '12세기 마야 《드레스덴 코덱스》 및 우슈말·치첸이트사 석조 가면 부조',
      culture: '메소아메리카 마야 농경·우기·세노테(석회동굴 샘) 신앙',
      spread: '유카탄반도·과테말라·벨리즈·온두라스 마야 문명권',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/chaac.webp',
      epigraph: '굽은 코의 가면이 젖어 들자 붉은 도끼가 하늘을 갈랐다.',
      paragraphs: [
        '밀림 속 천연 석회동굴 샘 바닥까지 갈라지던 건기 끝자락 자정, 동굴 안쪽에서 벼락 소리가 한 번 울린 뒤 수위가 하룻밤 만에 만수위를 넘겼다.',
        '수위 센서와 함께 터진 플래시 컷 수면 위에는 길게 굽은 코를 지닌 푸른 형상이 붉게 타오르는 돌도끼를 치켜든 채 바깥 밀림 쪽을 올려다보고 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Chac_c%C3%B3dice_maya.jpg (Public domain)
      image: 'media/blue/chaac.webp',
      caption: '12세기 마야 채색 사본 《드레스덴 코덱스》 도판 — 길게 굽은 코와 푸른 몸을 지니고 불타는 횃불·번개 도끼를 든 비의 신 차크 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '차크(Chaac, 고전 마야어 차아크·Chaahk)는 고대 마야 문명에서 비와 번개, 천둥, 그리고 농경의 풍요를 관장하는 가장 중요한 자연신 중 하나이다.',
            '길게 굽은 코와 파충류·양서류 비늘을 지닌 푸른 신격으로 묘사되며, 손에 든 번개 도끼(또는 뱀 무기)로 구름을 내리쳐 우기의 폭우와 천둥을 불러온다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '《드레스덴 코덱스》와 《마드리드 코덱스》 등 현존 마야 사본에 가장 빈번하게 등장하며, 유카탄반도 우슈말과 치첸이트사의 신전 벽면 곳곳에 길게 굽은 코를 특징으로 하는 차크 가면 석조 부조가 새겨져 있다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '파충류와 양서류의 특징을 지닌 푸른 신격으로, 손에 든 번개 도끼(또는 뱀 모양 무기)로 먹구름을 내리쳐 비와 천둥을 일으킨다. 아즈텍의 비의 신 틀랄록(Tlaloc)에 대응하며, 동서남북 사방의 네 차크로 분화해 숭배되기도 했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '《스마이트》 등 신화 기반 게임과 라틴아메리카 대중문화에서 번개 도끼를 휘두르는 마야 폭풍 신으로 널리 등장한다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Chaac', url: 'https://en.wikipedia.org/wiki/Chaac' },
        { label: 'Dresden Codex / Commons — Chaac', url: 'https://commons.wikimedia.org/wiki/File:Chac_c%C3%B3dice_maya.jpg' }
      ]
    }
  },
  {
    id: 'piasa',
    no: 318,
    nameKo: '피아사',
    nameEn: 'PIASA',
    nameOrig: 'Piasa / Païssa',
    aliases: ['피아사 새', '인면익룡'],
    region: 'americas',
    regionLabel: 'AMERICAS',
    caseType: 'entity',
    tags: ['아메리카', '드래곤', '키메라'],
    summary: '사슴의 뿔과 수염 난 사람의 얼굴, 비늘 몸통, 거대한 날개, 몸을 휘감는 긴 꼬리를 지닌 채 미시시피강 절벽 암각화로 기록된 북미 원주민의 식인 괴수.',
    culture: ['북미 원주민 민속(일리니·마이애미족)'],
    origin: {
      firstRecorded: '자크 마르케트 신부 1673년 미시시피강 탐험 일지 및 윌리엄 맥애덤스 판화(1887)',
      culture: '북미 미시시피강 유역 일리니족(Illiniwek) 암각화·수중표범(Underwater Panther) 전승',
      spread: '미국 일리노이 알턴 및 미시시피강 상류',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/piasa.webp',
      epigraph: '절벽에 그려진 뿔 달린 날개가 카누 위로 발톱을 내렸다.',
      paragraphs: [
        '강폭 1킬로미터의 하천 상공을 가로질러 사슴 뿔을 단 날개 생물이 몸통 두 배 길이의 비늘 꼬리를 휘감고 저공으로 스쳐 지나갔다.',
        '야간 선박 갑판에서 그 그림자가 사라지는 쪽을 추적해 다음 날 절벽 아래 낡은 광산 갱도 입구를 살폈을 땐, 사람 몸통 폭만 한 맹금류 발톱 자국 옆에 뜯긴 사슴 뼈들만 흩어져 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:McAdams(1887)-p007-Piasa.png (Public domain)
      image: 'media/blue/piasa.webp',
      caption: '윌리엄 맥애덤스(William McAdams)의 1887년 저서 《고대 민족의 기록》 동판화 〈피아사(THE PIASA)〉 — 사슴 뿔, 수염 난 얼굴, 날개와 긴 꼬리를 지닌 괴수 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '피아사(Piasa, ‘인간을 삼키는 새’)는 북미 일리노이주 미시시피강 석회암 절벽 암각화로 기록된 원주민 전승의 식인 괴수이다.',
            '사슴의 뿔과 붉은 눈, 수염 난 사람의 얼굴에 비늘 덮인 몸, 거대한 날개와 독수리 발톱, 온몸을 휘감고 다리 사이로 빠져나오는 긴 물고기·용 꼬리를 지닌 복합 괴수로 기록됐다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '1673년 프랑스 탐험가 자크 마르케트 신부가 미시시피강을 내려가다 절벽에 붉은색·녹색·검은색으로 선명히 그려진 두 마리의 괴수 암각화를 목격하고 상세히 기록한 것이 최초의 문헌이다. 원본 암각화는 19세기 채석 작업으로 소실되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '사슴의 뿔, 붉은 눈, 수염 난 얼굴, 비늘로 덮인 몸, 독수리 발톱, 그리고 온몸을 휘감아 다리 사이로 빠져나오는 긴 물고기 꼬리를 지녔다고 묘사된다. 일리니족 전설에서는 추장 와토가가 독화살로 이 식인 괴수를 퇴치했다고 전해지며, 북미 원주민의 ‘수중 표범’ 신앙과 연결된다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '알턴 절벽에 대형 복원 벽화가 그려져 지역 상징이 되었으며, 북미 대표 드래곤형 키메라로 신화 백과와 창작물에 널리 소개된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Piasa', url: 'https://en.wikipedia.org/wiki/Piasa' },
        { label: 'Wikimedia Commons — McAdams (1887) The Piasa', url: 'https://commons.wikimedia.org/wiki/File:McAdams(1887)-p007-Piasa.png' }
      ]
    }
  },
  {
    id: 'horned-serpent',
    no: 319,
    nameKo: '뿔뱀',
    nameEn: 'HORNED SERPENT',
    nameOrig: 'Horned Serpent / Uktena',
    aliases: ['우크테나', '뿔 달린 대사'],
    region: 'americas',
    regionLabel: 'AMERICAS',
    caseType: 'entity',
    tags: ['아메리카', '드래곤', '수생'],
    summary: '사슴 뿔과 번쩍이는 이마의 수정(울룬수티)을 지니고 호수와 강 깊은 곳에 살며 천둥새(선더버드)와 영원히 대립하는 북미 원주민의 수중 대사.',
    culture: ['북미 원주민 신화(체로키·알곤킨·푸에블로)'],
    origin: {
      firstRecorded: '카사스 그란데스 채색 토기(1280~1450년경) 및 북미 동부·남서부 원주민 구전(체로키 우크테나)',
      culture: '북미 원주민 수중 세계·비·천둥새 대립 우주론',
      spread: '북미 오대호·남동부·남서부 전역',
      certainty: 'confirmed'
    },
    relations: [],
    relatedIds: [],
    ready: true,
    red: {
      image: 'media/red/horned-serpent.webp',
      epigraph: '호수 아래 수정 이마가 떠오르면 하늘에선 번개가 친다.',
      paragraphs: [
        '폭풍 전야 깊은 호수에서 그물을 걷던 어부는 어두운 수면 위로 사슴처럼 갈라진 두 뿔 끝과 눈 사이에서 수정처럼 하얗게 빛나는 돌이 막 솟아오르는 찰나를 보았다.',
        '그 빛이 물 밖 공기에 닿자마자 마른하늘에서 벼락 세 발이 호수 한가운데로 내리꽂혔고, 어부가 건져 올린 그물에는 무지갯빛 비늘 한 조각만 걸려 있었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Stati_uniti_o_messico,_casas_grandes,_giara_con_due_serpenti_piumati_e_cornuti,_uccelli_e_motivi_a_P,_new_mexico_o_chihuahua,_1280-1450_ca.jpg (CC BY 3.0)
      image: 'media/blue/horned-serpent.webp',
      caption: '1280~1450년경 카사스 그란데스(뉴멕시코·치와와) 채색 토기 항아리 — 머리 위로 굽은 뿔을 단 북미 원주민 뿔뱀 도상 (CC BY 3.0)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '뿔뱀(Horned Serpent)은 북미 대륙 전역의 원주민 신화에 광범위하게 등장하는 거대한 수중 뱀·용이다.',
            '사슴 같은 뿔과 빛나는 비늘(체로키 전승의 우크테나는 이마에 다이아몬드 수정 ‘울룬수티’)을 지니고 호수와 강 깊은 곳에 살며, 하늘의 천둥새와 대립해 물과 비·번개를 다스린다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '알곤킨족의 ‘미시기네빅’, 체로키족의 ‘우크테나(Uktena)’, 푸에블로족의 ‘아와뉴(Avanyu)’ 등 각 부족마다 고유한 이름으로 불리며, 13~15세기 미시시피 문화권과 카사스 그란데스 토기·석판에 선명한 도상이 남아 있다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '하늘을 지배하는 천둥새(선더버드)와 영원한 숙적 관계를 이루며 폭풍과 홍수를 일으킨다. 체로키 전승의 우크테나는 이마 한가운데에 다이아몬드처럼 빛나는 수정 ‘울룬수티’를 지녀, 이를 얻는 자는 예지력과 큰 주술력을 얻지만 그 숨결만 맡아도 목숨을 잃는다고 전해진다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '《신비한 동물사전》 시리즈와 북미 신화 판타지 작품에서 북미 대륙을 대표하는 수중 용 원형으로 널리 활용된다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Horned Serpent', url: 'https://en.wikipedia.org/wiki/Horned_Serpent' },
        { label: 'Wikimedia Commons — Casas Grandes Horned Serpent Jar (1280-1450)', url: 'https://commons.wikimedia.org/wiki/File:Stati_uniti_o_messico,_casas_grandes,_giara_con_due_serpenti_piumati_e_cornuti,_uccelli_e_motivi_a_P,_new_mexico_o_chihuahua,_1280-1450_ca.jpg' }
      ]
    }
  },
  {
    "id": "manaia",
    "no": 320,
    "nameKo": "마나이아",
    "nameEn": "MANAIA",
    "nameOrig": "Manaia",
    "aliases": [
      "마오리 수호령",
      "새머리 마나이아"
    ],
    "region": "oceania",
    "regionLabel": "OCEANIA",
    "caseType": "entity",
    "tags": ["오세아니아", "신격",
      "키메라",
      "유령"
    ],
    "summary": "새의 머리와 인간의 몸, 물고기의 꼬리를 지니고 세 손가락을 펼친 채 하늘과 땅, 바다와 영계 사이를 오가는 마오리 신화의 수호령.",
    "culture": [
      "마오리 신화",
      "폴리네시아 전승"
    ],
    "origin": {
      "firstRecorded": "뉴질랜드 마오리 전통 목조 조각(파레·포우포우 문설주) 및 구전 전승",
      "culture": "뉴질랜드 마오리족 영계 전령·벽사 조각(화카이로) 신앙",
      "spread": "뉴질랜드(아오테아로아) 전역",
      "certainty": "confirmed"
    },
    "relations": [],
    "relatedIds": [],
    "ready": true,
    "red": {
      "image": "media/red/manaia.webp",
      "epigraph": "바다를 향한 새 부리 앞에서는 성난 물결도 갈라졌다.",
      "paragraphs": [
        "해일 경보가 울린 밤, 정전된 해안 전통 회관의 문설주 양옆에서 자개 눈이 달빛을 받아 푸르게 번뜩이더니 곧 문틀에서 떨어져 나와 빗속 마당으로 미끄러져 나왔다. 회관 입구 비상 카메라에는 새의 부리를 한 얇은 그림자 한 쌍이 푸른 자개빛을 반사하며 바닷물 쪽을 가로질러 선 장면이 잡혔고, 문턱을 지키던 관리인은 어둠 속 그림자 끝에서 세 손가락이 펼쳐지는 윤곽을 보았다고 진술했다.",
        "파도는 마을 방파제를 넘었지만, 회관 문턱 앞에서만 양옆으로 갈라져 단 한 방울도 안으로 들지 않았다."
      ]
    },
    "blue": {
      "image": "media/blue/manaia.webp",
      "caption": "뉴질랜드 호키티카 마오리 전통 목조 조각(파레/포우포우) — 중앙 인물의 양옆을 감싸 지키는 측면 새머리 수호령 마나이아(Manaia) (CC BY-SA 4.0)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "마나이아(Manaia)는 뉴질랜드 마오리 신화와 전통 목조 조각(화카이로)에서 하늘과 땅, 바다와 영계 사이를 오가는 수호령이다.",
            "새의 머리와 부리, 인간의 몸통, 물고기의 꼬리를 지닌 측면 형상으로 조각되며, 탄생·삶·죽음의 순환 또는 세 영역의 균형을 뜻하는 세 손가락을 펼친 모습을 띤다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "새(하늘), 인간(땅), 물고기(바다)의 세 영역이 하나로 결합된 도상으로, 마오리 집회소(화레누이)의 문설주와 기둥, 녹옥(포우나무) 펜던트에 널리 새겨져 왔다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "이승의 인간 세계와 저승의 영계 사이를 오가는 메신저이자 악령으로부터 사람과 가문을 지키는 강력한 수호령(카이티아키)으로 여겨진다. 손가락이 셋으로 그려지는데, 이는 탄생·삶·죽음의 순환(또는 하늘·땅·바다의 균형)을 상징한다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "뉴질랜드 마오리 전통 예술과 보석 공예(포우나무 목걸이)의 대표적 상징 문양으로 오늘날에도 널리 계승되고 있다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Manaia (mythology)",
          "url": "https://en.wikipedia.org/wiki/Manaia_(mythology)"
        },
        {
          "label": "Wikimedia Commons — Wooden Maori carving of Manaia (Hokitika)",
          "url": "https://commons.wikimedia.org/wiki/File:Wooden_Maori_carving_of_Poupou_in_Hokitika.jpg"
        }
      ]
    },
    "hidden": true
  },
  {
    "id": "rainbow-serpent",
    "no": 321,
    "nameKo": "무지개 뱀",
    "nameEn": "RAINBOW SERPENT",
    "nameOrig": "Rainbow Serpent / Yingarna",
    "aliases": [
      "레인보우 서펀트",
      "와길"
    ],
    "region": "oceania",
    "regionLabel": "OCEANIA",
    "caseType": "entity",
    "tags": ["오세아니아", "드래곤",
      "신격",
      "수생"
    ],
    "summary": "태초의 꿈의 시대(드림타임)에 메마른 대지를 미끄러져 지나며 강과 계곡, 웅덩이를 빚어내고 비와 무지개를 관장하는 호주 원주민 신화의 창조 대사.",
    "culture": [
      "호주 원주민 신화(드림타임)"
    ],
    "origin": {
      "firstRecorded": "호주 아넘랜드·킴벌리 고대 원주민 황토 암각화(수천 년 전~) 및 대륙 전역 구전 신화",
      "culture": "호주 원주민(애버리지니) 꿈의 시대(Dreamtime) 창조·수원 신앙",
      "spread": "오스트레일리아 대륙 전역",
      "certainty": "confirmed"
    },
    "relations": [],
    "relatedIds": [],
    "ready": true,
    "red": {
      "image": "media/red/rainbow-serpent.webp",
      "epigraph": "땅속에서 잠든 오색 뱀이 깨어나면 마른 샘이 넘친다.",
      "paragraphs": [
        "2년간 비 한 방울 없던 사막 협곡의 성스러운 바위 웅덩이에 시추 장비를 박은 날 저녁, 비구름도 없는 하늘에서 붉고 노란 무지개 아치가 수면으로 곧장 내려꽂혔다.",
        "땅속이 찢어지는 굉음과 함께 웅덩이 바닥에서 지하수가 폭포처럼 솟구쳐 장비를 통째로 삼켰고, 물에 젖은 협곡 암벽에는 황토빛 거대 뱀의 윤곽이 길게 드러나 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/rainbow-serpent.webp",
      "caption": "호주 원주민(애버리지니) 고대 황토 암각화 〈무지개 뱀(Rainbow Serpent)〉 — 붉은 황토와 노란 안료로 그려진 창조의 대사 (CC BY 2.5)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "무지개 뱀(Rainbow Serpent)은 오스트레일리아 대륙 전역의 원주민(애버리지니) 신화에 공통으로 등장하는 태초의 창조신이자 물과 비, 법의 수호자이다.",
            "무지개처럼 찬란한 빛깔을 띤 거대한 뱀 형상으로 태초의 꿈의 시대(드림타임)에 메마른 대지를 기어 다니며 강과 계곡·웅덩이를 빚어냈고, 율법을 어긴 자에게는 홍수와 폭풍으로 벌을 내린다고 전해진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "아넘랜드의 ‘잉가르나(Yingarna)’·‘응갈료드(Ngalyod)’, 서호주의 ‘와길(Wagyl)’, 중앙 사막의 ‘와남비(Wanambi)’ 등 지역마다 다양한 이름으로 불리며, 수천 년 이상 된 원주민 암각화에서 세계에서 가장 오래 지속된 종교 도상 중 하나로 확인된다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "태초의 ‘꿈의 시대(Dreamtime)’에 땅속에서 깨어난 거대한 뱀이 평평한 대지를 기어 다니며 강과 협곡, 산맥과 물웅덩이를 빚어냈다. 맑은 물과 풍요로운 비를 내려 주지만, 성스러운 물가나 율법을 어긴 자에게는 홍수와 폭풍으로 엄격한 벌을 내린다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "호주 원주민 예술과 생태·대지 창조 신화의 핵심 상징으로 세계 신화학·문학·게임 전반에 널리 소개된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Rainbow Serpent",
          "url": "https://en.wikipedia.org/wiki/Rainbow_Serpent"
        },
        {
          "label": "Wikimedia Commons — Rainbow Serpent Aboriginal Rock Art",
          "url": "https://commons.wikimedia.org/wiki/File:RainbowSerpent.jpg"
        }
      ]
    },
    "hidden": true
  },
  {
    "id": "nurikabe",
    "nameKo": "누리카베",
    "nameEn": "Nurikabe",
    "nameOrig": "Nurikabe / 塗壁",
    "region": "east-asia",
    "regionLabel": "JAPAN",
    "caseType": "entity",
    "tags": [
      "일본",
      "괴수"
    ],
    "summary": "밤길에서 갑자기 앞을 가로막는 보이지 않는 벽 형태의 요괴·괴이",
    "culture": [
      "일본 민속"
    ],
    "origin": {
      "firstRecorded": "17~18세기 에도 시대 그림두루마리 『화물지회(化物之繪)』(명칭 표기) · 1938년 야나기타 구니오 『요괴명의』",
      "culture": "일본",
      "spread": "일본 규슈 북부(후쿠오카·오이타) 및 전국",
      "certainty": "probable"
    },
    "relations": [],
    "relatedIds": [],
    "ready": true,
    "red": {
      "epigraph": "위쪽은 아무리 두드려도 비켜주지 않는다",
      "paragraphs": [
        "해 질 녘 산길을 내려오던 순찰대원의 손전등 앞에 아무것도 보이지 않았으나, 뻗은 손바닥이 차갑고 평평한 면에 막혔다. 옆으로 걸어도 위를 더듬어도 끝이 닿지 않았다.",
        "지팡이로 가슴 높이의 허공을 내리쳤을 땐 묵직한 저항감만 돌아왔지만, 대원이 발치 바닥을 쓸어내자 막혀 있던 바람이 한꺼번에 밀려들었다."
      ],
      "image": "media/red/nurikabe.webp"
    },
    "blue": {
      "image": "media/blue/nurikabe.webp",
      "caption": "『화물지회(化物之繪)』 속 ‘누리카베(ぬりかべ)’ — 에도 시대(17세기 말~18세기 초), 브리검영대 소장",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "누리카베(塗壁, ぬりかべ)는 일본 규슈 북부 전승에 나타나는 괴이로, 밤길을 걷는 사람의 앞이 갑자기 벽처럼 막혀 앞으로 나아갈 수 없게 되는 현상을 가리킨다. 현대에는 눈과 팔다리가 달린 거대한 직사각형 벽의 모습으로 널리 알려져 있지만, 이는 20세기 만화가 미즈키 시게루가 민속 기록을 바탕으로 창작한 외형이며 본래 전승에는 정해진 모습이 없었다."
          ]
        },
        {
          "title": "어원과 문헌 기록",
          "paragraphs": [
            "이름은 ‘바르다(塗)’와 ‘벽(壁)’을 합친 말로, 원래 흙이나 회반죽을 바른 벽을 뜻한다. 문헌상 전국적으로 알려진 계기는 민속학자 야나기타 구니오가 1938년 『요괴명의(妖怪名彙)』에 채록하고 1956년 『요괴담의(妖怪談義)』에 수록한 기록이다. 그보다 앞선 17세기 말~18세기 초 에도 시대 요괴 그림두루마리 『화물지회(化物之繪)』(브리검영대 소장)에도 ‘ぬりかべ’라고 표기된 세 눈 달린 흰 짐승 그림이 남아 있음이 2007년에 확인됐으나, 민속학계에서는 이 도판과 규슈의 벽 전승 사이의 직접적인 관련성은 불분명하다고 본다."
          ]
        },
        {
          "title": "지역 전승과 대처법",
          "paragraphs": [
            "야나기타가 채록한 후쿠오카현 온가군 해안 일대 전승에 따르면, 밤길에서 갑자기 앞이 벽처럼 막혀 어디로도 갈 수 없을 때 막대기로 아래쪽을 쓸어내면 사라지지만 위쪽을 두드려도 효과가 없다. 오이타현에서는 너구리가 기모노 뒤쪽 허리띠(오비) 매듭에 올라타 두 손으로 눈을 가려 시야를 막는다고 보아, 매듭을 앞으로 매면 피할 수 있다고 여겼다."
          ]
        },
        {
          "title": "현대 대중문화에서의 변주",
          "paragraphs": [
            "오늘날 친숙한 거대한 벽 캐릭터는 미즈키 시게루가 제2차 세계대전 당시 뉴기니 정글에서 겪은 이상 체험과 야나기타의 기록을 결합해 『게게게의 기타로』에 등장시키면서 정착된 것이다. 원전의 불명확하고 불가해한 방해 현상이 동료를 감싸는 듬직한 방패 역할의 캐릭터로 재해석된 대표적인 사례다."
          ]
        }
      ],
      "refs": [
        {
          "label": "일본 문화청 미디어 예술 데이터베이스 — 妖怪に息づく怪獣王(ゴジラ)の遺伝子前編",
          "url": "https://mediag.bunka.go.jp/article/article-16788/"
        },
        {
          "label": "Wikipedia (JA) — 塗壁",
          "url": "https://ja.wikipedia.org/wiki/%E5%A1%97%E5%A3%81"
        },
        {
          "label": "Wikipedia (EN) — Nurikabe",
          "url": "https://en.wikipedia.org/wiki/Nurikabe"
        }
      ]
    },
    "hidden": false,
    "no": 322,
    "aliases": []
  },
  {
    id: 'arachne',
    no: 323,
    nameKo: '아라크네',
    nameEn: 'ARACHNE',
    nameOrig: 'Arachne / Ἀράχνη',
    aliases: ['Arachne', '거미 여인'],
    region: 'greco-roman',
    regionLabel: 'GREECE',
    caseType: 'entity',
    tags: ['그리스', '괴수', '변신'],
    summary: '베짜기 솜씨로 아테나에게 도전했다가 저주를 받아 거미로 변해 영원히 실을 뽑게 되었다는 그리스 신화의 직조 괴수.',
    culture: ['그리스·로마 신화'],
    origin: {
      firstRecorded: '베르길리우스 《농경시》 및 오비디우스 《변신 이야기》 제6권 (기원전 1세기~기원후 1세기)',
      culture: '고대 그리스·로마 신화 (리디아 지역 배경)',
      spread: '지중해권 및 서구 문학·미술 전역',
      certainty: 'confirmed'
    },
    relations: [
      { targetId: 'jorogumo', type: 'similar_to', confidence: 'probable', note: '여인과 거미가 결합되어 실로 상대를 얽매는 동서양 거미 괴이 모티프의 대표적 대응 사례' }
    ],
    relatedIds: ['jorogumo'],
    ready: true,
    red: {
      image: 'media/red/arachne.webp',
      epigraph: '신을 능가한 손끝은 끝내 제 배에서 실을 뽑았다.',
      paragraphs: [
        "폐업한 석조 방직공장 철거 전 점검 기록이다. 천장 대들보 사이로 강철선 같은 거미줄이 얽혀 있었고, 필름 사진 한 컷엔 낡은 베틀에 엎드린 여인의 상반신 아래로 부푼 검은 거미 복부와 여덟 다리가 기둥을 움켜쥔 모습이 찍혔다.",
        "철거는 사흘 미뤄졌고, 작업이 재개된 날 천장엔 빈 허물과 잘린 실타래만 늘어져 있었다."
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Athena_Changing_Arachne_into_a_Spider_LACMA_65.37.138.jpg (Public domain)
      image: 'media/blue/arachne.webp',
      caption: '안토니오 템페스타 《아테나에 의해 거미로 변하는 아라크네》(1606, LACMA 소장) 동판화 (Public Domain)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '아라크네(Arachne)는 그리스·로마 신화에서 지혜와 직조의 여신 아테나에게 베짜기 솜씨로 도전했다가 저주를 받아 거미로 변한 리디아의 직조공이자 신화적 변신 존재다.',
            '고전 문학에서는 머리와 몸이 오그라들어 배에서 실을 뽑아내는 거미로 묘사되었으며, 중세 이후 회화와 판화에서는 여인의 상반신과 거대한 거미의 하반신·여덟 다리가 결합된 반인반거미 도상으로 널리 그려졌다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '고대 그리스어 ‘아라크네(ἀράχνη)’는 문자 그대로 ‘거미’를 뜻하며, 오늘날 거미강을 뜻하는 생물학 분류명 ‘아라크니다(Arachnida)’와 거미 공포증(Arachnophobia)의 직접적 어원이 되었다. 베르길리우스의 《농경시》에 짧게 언급된 뒤, 오비디우스의 《변신 이야기》 제6권에서 서사가 완성되었다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '염색공의 딸 아라크네는 자신의 직조 실력이 아테나보다 낫다고 공언하자, 노파로 변장해 경고하던 아테나가 정체를 드러내며 경합이 벌어졌다. 아테나가 신들의 위엄을 짠 반면 아라크네는 제우스 등 신들의 부도덕한 변신과 기만을 흠잡을 데 없이 직조했고, 분노한 아테나가 베틀을 부수자 아라크네가 목을 매려 했다. 아테나는 그녀를 살려 두는 대신 약초 즙을 뿌려 거미로 바꾸어 영원히 허공에 매달려 실을 잣게 했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '단테 《신곡》 연옥편에서 오만의 본보기로 등장한 이래 디에고 벨라스케스의 명화 〈실 잣는 여인들〉로 재조명됐으며, 현대 판타지 RPG와 게임에서는 조로구모와 함께 반인반거미 몬스터의 대표 원형으로 자리 잡았다.'
          ]
        }
      ],
      refs: [
        { label: 'Wikipedia — Arachne', url: 'https://en.wikipedia.org/wiki/Arachne' },
        { label: 'LACMA — Athena Changing Arachne into a Spider', url: 'https://commons.wikimedia.org/wiki/File:Athena_Changing_Arachne_into_a_Spider_LACMA_65.37.138.jpg' }
      ]
    }
  },
  {
    "id": "serket",
    "no": 324,
    "nameKo": "세르케트",
    "nameEn": "SERKET",
    "nameOrig": "Serket / Srqt",
    "aliases": [
      "셀케트",
      "셀키스",
      "Selket",
      "Selkis"
    ],
    "region": "egypt",
    "regionLabel": "EGYPT",
    "caseType": "entity",
    "tags": [
      "이집트",
      "신격",
      "괴수"
    ],
    "summary": "정수리 위에 거대한 전갈 한 마리가 통째로 올라앉아 독침 꼬리를 치켜든 모습으로, 독충의 독을 다스리고 죽은 자의 숨통을 지켜 주던 고대 이집트의 전갈 여신.",
    "culture": [
      "고대 이집트"
    ],
    "origin": {
      "firstRecorded": "고왕국 《피라미드 텍스트》 및 제1왕조 유물 (기원전 3천년기)",
      "culture": "고대 이집트 (하이집트 나일 삼각주 기원)",
      "spread": "이집트 전역 및 누비아",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "taweret",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "위험한 맹수·독충의 힘을 역이용해 산모와 망자를 보호하는 고대 이집트 벽사 수호 여신 전통을 공유함"
      }
    ],
    "relatedIds": [
      "taweret"
    ],
    "ready": true,
    "red": {
      "image": "media/red/serket.webp",
      "epigraph": "독을 다스리는 자만이 독 앞의 숨을 허락한다.",
      "paragraphs": [
        "사막 암굴 탐사 중 독충에 쏘여 호흡이 멎어 가던 대원의 산소포화도가 이송 10분 전 정상으로 돌아왔다. 헬멧 영상에는 암벽 앞에 양팔을 벌린 여인의 정수리에서 검은 전갈이 꼬리를 치켜든 2초가 남았다.",
        "병원은 발목 교상 흔적은 있으나 독소가 검출되지 않았다며 시료 혼입으로 정리했다."
      ]
    },
    "blue": {
      "image": "media/blue/serket.webp",
      "caption": "투탕카멘 무덤 카노푸스 성소 황금 세르케트 여신상 — 머리 위 전갈 도상 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "세르케트(Serket, 또는 셀케트 Selket)는 고대 이집트 신화에서 전갈과 독사 같은 독충의 독을 다스리고, 치유와 마법, 그리고 죽은 자의 장기를 수호하는 여신이다.",
            "주로 정수리 위에 독침 꼬리를 치켜든 거대한 전갈 한 마리가 통째로 올라앉은 여인의 모습이나, 드물게 전갈의 몸통에 여인의 머리를 결합한 형상으로 묘사된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "고대 이집트어 원칭 ‘세르케트-헤티트(Srqt-ḥtyt)’는 ‘목구멍이 숨 쉬게 하는 여인’이라는 뜻을 지닌다. 전갈 독에 중독되면 호흡 곤란으로 질식하는 증상에서 비롯되어, 독을 내릴 수도 반대로 숨통을 트여 치유할 수도 있는 이독제독(以毒制毒)의 신격으로 숭배됐다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "이시스·네프티스·네이트와 함께 망자의 네 장기를 지키는 사대 수호 여신을 이루며, 특히 창자를 담은 카노푸스 단지의 수호신 케베흐세누에프를 보호한다. 이시스가 어린 호루스를 숨겨 기를 때 일곱 마리 전갈을 보내 호위했으며, 밤의 명계에서는 혼돈의 뱀 아펩을 묶어 감시하는 역할도 맡았다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "투탕카멘 무덤에서 출토된 양팔을 벌린 황금 세르케트 입상이 세계적인 고대 이집트 대표 유물로 알려졌으며, 게임 《스마이트(SMITE)》와 《에이지 오브 미쏠로지》·판타지 작품에서 맹독과 치유를 동시에 다루는 전갈 여신으로 등장한다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Serket",
          "url": "https://en.wikipedia.org/wiki/Serket"
        },
        {
          "label": "Wikimedia Commons — Selket canopy shrine statue (Tutankhamun)",
          "url": "https://commons.wikimedia.org/wiki/File:Vallei_der_Koningen._Tombe_van_Toetanchamon_Canopenschrijn_Selket_als_beschermgodin,_GDE002122_(cropped).jpg"
        }
      ]
    },
    "hidden": false
  },
  {
    "id": "cihuateteo",
    "no": 325,
    "nameKo": "시우아테테오",
    "nameEn": "CIHUATETEO",
    "nameOrig": "Cihuateteo / Cihuātēteoh",
    "aliases": [
      "시우아테오틀",
      "Cihuateotl",
      "Cihuateteo"
    ],
    "region": "americas",
    "regionLabel": "AMERICAS",
    "caseType": "entity",
    "tags": [
      "아메리카",
      "유령",
      "괴수"
    ],
    "summary": "출산 중 숨져 전사처럼 신격화된 여인들의 원혼으로, 분필빛 해골 얼굴과 독수리 발톱을 지닌 채 밤마다 사거리에 출몰해 아이를 노린다는 아즈텍의 악령.",
    "culture": [
      "아즈텍 신화"
    ],
    "origin": {
      "firstRecorded": "《피렌체 코덱스》, 《코덱스 보르기아》 및 15세기 아즈텍 석조상",
      "culture": "메소아메리카 아즈텍(메시카)",
      "spread": "중앙 멕시코 전역",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "coatlicue",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "아즈텍 우주관에서 출산·죽음·서쪽 하늘을 관장하는 대지모신 및 공포 여신 계보를 공유함"
      },
      {
        "targetId": "mictlantecuhtli",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "해골 얼굴과 발톱 도상을 공유하는 아즈텍 죽음·영혼 신앙권 존재"
      }
    ],
    "relatedIds": [
      "coatlicue",
      "mictlantecuhtli"
    ],
    "ready": true,
    "red": {
      "image": "media/red/cihuateteo.webp",
      "epigraph": "해 진 뒤 네 갈래 길모퉁이엔 아이를 세우지 마라.",
      "paragraphs": [
        "비포장 사거리에서 급정거한 통근 차량 블랙박스다. 전조등 앞 길바닥에 분필처럼 창백한 얼굴의 여인이 웅크리고 있다가, 굽은 양손을 치켜든 채 갓길 어둠 속으로 비틀거리며 사라졌다.",
        "조수석에 잠들어 있던 어린 아들은 이튿날 아침까지 한쪽 입꼬리가 굳은 채 깨어나지 못했다."
      ]
    },
    "blue": {
      "image": "media/blue/cihuateteo.webp",
      "caption": "메트로폴리탄 미술관 소장 아즈텍 시우아테오틀(시우아테테오) 석조상 — 해골 얼굴과 발톱 손 (CC0)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "시우아테테오(Cihuātēteoh, 단수형 시우아테오틀 Cihuāteōtl)는 아즈텍 신화에서 출산 도중 목숨을 잃은 여인들의 영혼이 신격화된 두려운 밤의 악령들이다.",
            "석조상과 사본에서는 분필처럼 하얗게 칠한 얼굴이나 살점이 벗겨진 해골 두상, 헝클어진 머리, 그리고 양손과 양발이 날카로운 독수리 발톱으로 변형된 채 웅크린 모습으로 묘사된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "나와틀어로 ‘신성한 여인들(Divine Women)’을 뜻한다. 아즈텍 사회에서는 출산을 전장에서 포로를 잡는 전투와 동격으로 여겼기 때문에, 산고 끝에 숨진 여성은 전사자들과 마찬가지로 태양을 수행하는 영광을 얻어 정오부터 해 질 녘까지 서쪽 하늘로 태양을 호위했다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "아즈텍 신성력(토날포우알리)에서 서쪽과 연결된 특정 다섯 날 밤이 되면 이들은 지상으로 내려와 사거리(교차로)에 숨어 있다가 어린아이를 훔치거나 지나가는 행인에게 발작·안면 마비·광기를 일으킨다고 믿어졌다. 이를 달래기 위해 아즈텍인들은 사거리에 사당을 세우고 빵과 제물을 바쳤으며, 전사들은 출산 사망 여인의 손가락이나 머리카락을 부적으로 훔치려 해 유족이 무덤을 밤새 지켰다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "후대 식민지 시기의 ‘라 요로나(우는 여인)’ 전설 형성에 깊은 영향을 준 선행 원형으로 연구되며, 메소아메리카 배경 다크 판타지와 TRPG·공포 게임에서 해골 얼굴과 발톱을 지닌 사거리 악령으로 재해석된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Cihuateteo",
          "url": "https://en.wikipedia.org/wiki/Cihuateteo"
        },
        {
          "label": "Metropolitan Museum of Art — Cihuateotl (00.5.34)",
          "url": "https://commons.wikimedia.org/wiki/File:Cihuateotl_MET_DT5116.jpg"
        }
      ]
    },
    "hidden": false
  },
  {
    "id": "ohaguro-bettari",
    "no": 326,
    "nameKo": "오하구로벳타리",
    "nameEn": "OHAGURO-BETTARI",
    "nameOrig": "Ohaguro-Bettari / お歯黒べったり",
    "aliases": [
      "하구로벳타리",
      "Ohaguro-bettari",
      "Haguro-bettari"
    ],
    "region": "east-asia",
    "regionLabel": "JAPAN",
    "caseType": "entity",
    "tags": [
      "일본",
      "유령",
      "괴담"
    ],
    "summary": "화려한 혼례 기모노 차림으로 신사 곁에 서 있다가 돌아보면, 눈과 코가 전혀 없는 얼굴에 검게 물든 치아의 거대한 입만 가로로 찢어져 웃는다는 일본의 요괴.",
    "culture": [
      "일본 민속"
    ],
    "origin": {
      "firstRecorded": "다케하라 슌센 화·도산진 덴보 문 《에혼 햐쿠모노가타리》(1841)",
      "culture": "에도 시대 후기 일본 요괴 문학·민속",
      "spread": "일본 전역",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "futakuchi-onna",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "비정상적인 입의 과장과 기괴한 안면 변형 공포를 공유하는 《에혼 햐쿠모노가타리》 동시대 요괴"
      }
    ],
    "relatedIds": [
      "futakuchi-onna"
    ],
    "ready": true,
    "red": {
      "image": "media/red/ohaguro-bettari.webp",
      "epigraph": "등을 보인 채 웃는 소리는 돌아보지 않는 게 낫다.",
      "paragraphs": [
        "비 오는 밤 사당 처마 아래 웅크린 혼례복 신고가 접수돼 순찰원이 바디캠을 켠 채 다가갔다. 대답 없이 고개만 돌리는 순간 영상은 백색 분칠과 검은 입 안쪽만 번진 채 바닥으로 굴렀다.",
        "뒤따라온 지원팀은 젖은 비단 대신 옻칠 냄새만 짙게 남은 텅 빈 마루를 인계받았다."
      ]
    },
    "blue": {
      "image": "media/blue/ohaguro-bettari.webp",
      "caption": "다케하라 슌센 《에혼 햐쿠모노가타리》(1841) 〈하구로벳타리(歯黒べったり)〉 목판화 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "오하구로벳타리(お歯黒べったり)는 에도 시대 요괴 화집에 등장하는 일본의 얼굴 기형 요괴로, 주로 저녁이나 밤중 오래된 신사나 절 근처에 나타난다.",
            "혼례용 쓰노카쿠시(흰 머리띠)와 화려한 기모노를 갖춰 입고 있으나, 돌아보면 눈과 코가 전혀 없는 밋밋한 얼굴 아래에 검게 물들인 치아(오하구로)를 드러낸 거대한 입 하나만 가로로 찢어진 모습으로 묘사된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "‘오하구로(お歯黒)’는 옛 일본에서 기혼 여성이 치아를 검게 물들이던 풍습을, ‘벳타리’는 찰싹 달라붙거나 얼굴이 납작하게 뭉개진 모양을 뜻한다. 1841년 간행된 《에혼 햐쿠모노가타리》에 ‘하구로벳타리(歯黒べったり)’라는 제목과 함께 도상이 처음 정립되었다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "얼굴에 이목구비가 없는 놋페라보(のっぺらぼう)의 변종으로 분류되기도 한다. 《에혼 햐쿠모노가타리》 본문에서는 어떤 남자가 옛 신사 앞을 지나다 엎드려 있는 여인을 보고 장난스레 말을 걸었더니, 돌아본 얼굴에 눈·코 없이 큰 입만 남아 “게라게라” 하고 기괴하게 웃어 두 번 다시 쳐다볼 수 없었다고 전한다. 생전 혼인을 이루지 못한 여인의 원한이나 여우·너구리의 둔갑으로 해석되기도 했다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "미즈키 시게루의 《게게게의 키타로》를 비롯해 일본 요괴 도감, 공포 만화, 인디 호러 게임에서 ‘뒷모습은 아름다운 신부지만 앞모습은 거대한 검은 입뿐인 반전 공포’의 대표 아이콘으로 널리 쓰인다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Ohaguro-bettari",
          "url": "https://en.wikipedia.org/wiki/Ohaguro-bettari"
        },
        {
          "label": "Wikimedia Commons — Shunsen Hagurobettari (1841)",
          "url": "https://commons.wikimedia.org/wiki/File:ShunsenHagurobettari.jpg"
        }
      ]
    },
    "hidden": false
  },
  {
    "id": "perchta",
    "no": 327,
    "nameKo": "페르히타",
    "nameEn": "PERCHTA",
    "nameOrig": "Perchta / Berchta",
    "aliases": [
      "베르히타",
      "프라우 페르히타",
      "Perchta",
      "Berchta",
      "Frau Perchta"
    ],
    "region": "europe",
    "regionLabel": "EUROPE",
    "caseType": "entity",
    "tags": [
      "유럽",
      "정령",
      "괴담"
    ],
    "summary": "기형적으로 큰 거위 발 한쪽과 긴 칼을 지니고 한겨울 십이야(十二夜)에 농가를 돌며, 물레질 금기를 어긴 자의 배를 갈라 짚과 돌을 채운다는 알프스의 겨울 정령.",
    "culture": [
      "알프스·게르만 민속"
    ],
    "origin": {
      "firstRecorded": "11~13세기 중세 독일 교회 설교문 및 19세기 야코프 그림 《독일 신화》",
      "culture": "오스트리아·바이에른·스위스 알프스 및 남부 독일 민속",
      "spread": "알프스 산악권 및 중앙유럽",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "krampus",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "동일한 알프스 겨울 축제(페르히텐라우프·크람푸스라우프)와 징벌적 겨울 존재 전통을 공유함"
      },
      {
        "targetId": "wild-hunt",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "겨울 폭풍 밤하늘을 가로지르는 영혼 행렬을 이끄는 존재로 와일드 헌트 전승과 깊이 연결됨"
      }
    ],
    "relatedIds": [
      "krampus",
      "wild-hunt"
    ],
    "ready": true,
    "red": {
      "image": "media/red/perchta.webp",
      "epigraph": "빈 물레 옆에 자고 든 밤은 편치 않다.",
      "paragraphs": [
        "폭설이 잦아든 새벽 농가 헛간 입구 적외선 카메라에 모피를 걸친 노파가 긴 쇠칼을 쥐고 다가오는 모습이 잡혔다. 문턱을 밟은 오른쪽 발목 아래가 커다란 물갈퀴 발이었다.",
        "이튿날 아침 잠겨 있던 헛간 문 안쪽 바닥에는 마른 짚단과 자갈 한 무더기만 가지런히 쌓여 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/perchta.webp",
      "caption": "오토 폰 라인스베르크-뒤링스펠트 《Das festliche Jahr》(1863) 〈프라우 홀레(페르히타)와 야간 영혼 행렬〉 목판 삽화 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "페르히타(Perchta, 또는 베르히타 Berchta)는 오스트리아와 바이에른·스위스 등 알프스 산악 문화권에서 동지와 주현절 사이의 ‘십이야(Rauhnächte)’에 나타나는 겨울의 초자연적 여성 존재다.",
            "눈처럼 빛나는 아름다운 여인(‘쇤페르히트’)과 쇠로 된 긴 코·험악한 주름·기형적으로 큰 거위(또는 백조) 발 한쪽을 지닌 누더기 노파(‘쉬히페르히트’)라는 두 얼굴을 지니며, 근면한 자에게는 은화를 주지만 금기를 어긴 자에게는 가혹한 벌을 내린다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "고대 고지독일어로 ‘빛나는 자’를 뜻하는 ‘베라흐트(beraht)’에서 유래했으며, 중부 독일의 ‘프라우 홀레(Frau Holle)’와 같은 뿌리를 공유한다. 19세기 야코프 그림의 《독일 신화》와 마리 안드레-아이스의 알프스 민속 채록을 통해 기독교 이전 겨울 여신 신앙의 잔재로 정리되었다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "민속에 따르면 페르히타는 1월 5~6일 밤 집집마다 찾아와 한 해 동안 아마실 물레질을 게을리했거나 축제 밤에 금지된 음식(전통 죽과 생선 외의 음식)을 먹었는지 검사한다. 규칙을 어긴 자를 발견하면 긴 칼로 배를 갈라 내장을 꺼낸 뒤 그 빈자리에 짚과 자갈을 채우고 다시 꿰매 놓는다는 잔혹한 경고담이 전해진다. 알프스 지방에서는 지금도 뿔과 험악한 가면을 쓴 ‘페르히텐라우프(Perchtenlauf)’ 행진으로 겨울 악령을 쫓는다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "크람푸스와 함께 중앙유럽의 어두운 겨울 민속을 대표하는 아이콘으로 재조명되며, 공포 영화·소설과 《여신전생》·《던전 앤 드래곤》 계열 판타지에서 거위 발과 배를 가르는 칼을 지닌 겨울 마녀로 변주된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Perchta",
          "url": "https://en.wikipedia.org/wiki/Perchta"
        },
        {
          "label": "Wikimedia Commons — Das festliche Jahr (1863) Perchta",
          "url": "https://commons.wikimedia.org/wiki/File:Das_festliche_Jahr_img021_Frau_Holle_(Perchta).jpg"
        }
      ]
    },
    "hidden": false
  },
  {
    "id": "sedna",
    "no": 328,
    "nameKo": "세드나",
    "nameEn": "SEDNA",
    "nameOrig": "Sedna / ᓴᓐᓇ",
    "aliases": [
      "산나",
      "누리아육",
      "Sanna",
      "Nuliajuk"
    ],
    "region": "americas",
    "regionLabel": "AMERICAS",
    "caseType": "entity",
    "tags": [
      "아메리카",
      "신격",
      "수생"
    ],
    "summary": "아버지에게 손가락 마디가 잘려 바다로 떨어진 뒤, 잘린 손가락이 바다표범과 고래가 되고 자신은 해초 엉킨 머리카락으로 심해 생물을 다스리게 된 이누이트의 바다 여신.",
    "culture": [
      "이누이트 신화"
    ],
    "origin": {
      "firstRecorded": "프란츠 보아스 《중앙 에스키모》(1888) 및 크누드 라스무센 민족지 채록",
      "culture": "북극권 캐나다·그린란드 이누이트 구전 신화",
      "spread": "배핀섬·허드슨만·그린란드 등 북극해 연안 전역",
      "certainty": "confirmed"
    },
    "relations": [],
    "relatedIds": [],
    "ready": true,
    "red": {
      "image": "media/red/sedna.webp",
      "epigraph": "잘린 열 마디가 돌아오지 않는 그물을 잡는다.",
      "paragraphs": [
        "빙해 아래 해저 지반을 점검하던 무인 잠수정 조명에 해초 기둥 같은 덩어리가 잡혔다. 수심을 낮추자 엉킨 머리칼 사이에 작은 물고기들이 갇힌 채 아래쪽이 회색 지느러미로 이어진 형체가 떠 있었다.",
        "렌즈로 들어 올린 양손은 첫째 마디부터 잘려 뭉툭했고, 급부상 직후 해역 전체의 어군 탐지가 사흘간 끊겼다."
      ]
    },
    "blue": {
      "image": "media/blue/sedna.webp",
      "caption": "이누이트 전통 동석 조각 〈손가락이 잘린 산나(세드나)〉 — 잘린 손과 바다짐승 꼬리 도상 (CC BY-SA 4.0)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "세드나(Sedna, 이누크티투트어 산나 Sanna)는 북극해 연안 이누이트 신화에서 바다와 모든 해양 포유류를 다스리는 최고위 심해 여신이다.",
            "이누이트 조각과 구전에서는 허리 아래가 물고기나 바다표범의 꼬리로 이어진 모습, 그리고 손가락이 마디마다 잘려 뭉툭해진 양손과 바다 생물들이 엉겨 붙은 거대한 검은 머리카락을 지닌 존재로 묘사된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "‘산나(Sanna)’는 이누크티투트어로 ‘저 아래에 있는 자’를 뜻하며, 지역에 따라 ‘누리아육(Nuliajuk)’, ‘탈릴라육(Taleelayuk)’, ‘아르나쿠아그사크(Arnaqquassaaq)’ 등으로 불린다. 1888년 인류학자 프란츠 보아스의 배핀섬 채록을 통해 서구 학계에 널리 알려졌다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "대표 판본에 따르면 세드나는 폭풍우 속에서 배가 뒤집히려 하자 두려움에 휩싸인 아버지에게 바다로 던져졌다. 그녀가 카약 뱃전을 붙잡고 매달리자 아버지가 노나 칼로 손가락 마디를 차례로 베어 냈는데, 물에 떨어진 마디들은 바다표범·바다코끼리·고래가 되었고 세드나는 심해 바닥으로 가라앉아 바다의 주인이 되었다. 인간이 사냥 금기를 어기면 죄악이 그녀의 머리카락에 엉켜 사냥감을 가두기 때문에, 이누이트 주술사(앙각쿠크)가 영혼 여행으로 심해에 내려가 그녀의 머리를 빗겨 주어야만 굶주림이 풀린다고 믿어졌다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "2003년 발견된 태양계 외곽 왜행성 후보 천체 ‘90377 세드나’의 이름이 그녀에게서 유래했다. 캐나다 이누이트 동석 조각의 대표 주제이자 현대 문학·생태 신화·판타지 게임에서 북극해의 비극적 여신으로 꾸준히 재해석된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Sedna (mythology)",
          "url": "https://en.wikipedia.org/wiki/Sedna_(mythology)"
        },
        {
          "label": "Wikimedia Commons — Sanna aux doigts coupés (Inuit soapstone carving)",
          "url": "https://commons.wikimedia.org/wiki/File:Sanna_aux_doigts_coup%C3%A9s.jpg"
        }
      ]
    },
    "hidden": false
  },
  {
    "id": "graeae",
    "no": 329,
    "nameKo": "그라이아이",
    "nameEn": "GRAEAE",
    "nameOrig": "Graeae / Γραῖαι",
    "aliases": [
      "그라이아",
      "포르키데스",
      "Graiae",
      "Phorcides"
    ],
    "region": "greco-roman",
    "regionLabel": "GREECE",
    "caseType": "entity",
    "tags": [
      "그리스",
      "괴수",
      "정령"
    ],
    "summary": "태어날 때부터 백발의 노파 모습이었으며, 세 자매가 단 하나의 눈과 단 하나의 이빨을 서로 손으로 건네며 돌려 쓴다는 그리스 신화의 기형 삼자매.",
    "culture": [
      "그리스 신화"
    ],
    "origin": {
      "firstRecorded": "헤시오도스 《신통기》(기원전 700년경) 및 아이스킬로스·아폴로도로스 《비블리오테케》",
      "culture": "고대 그리스 신화",
      "spread": "그리스·로마 지중해권 전역",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "echidna",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "헤시오도스 《신통기》에서 바다 태초신 포르키스와 케토의 후손 계보로 함께 기록된 그리스 괴수 혈통"
      }
    ],
    "relatedIds": [
      "echidna"
    ],
    "ready": true,
    "red": {
      "image": "media/red/graeae.webp",
      "epigraph": "하나뿐인 것이 셋의 몫이었다.",
      "paragraphs": [
        "갯바위 동굴에서 철새를 찍던 캠코더에 회색 외투 차림의 노파 셋이 잡혔다. 텅 빈 눈구멍 사이로 젖은 안구 하나가 건네지던 순간 세 고개가 동시에 렌즈 쪽으로 꺾였다.",
        "이어지는 음성에는 하나뿐인 이빨을 맞부딪치며 누가 먼저 볼 것인지 다투는 세 목소리가 겹쳐 남아 있다."
      ]
    },
    "blue": {
      "image": "media/blue/graeae.webp",
      "caption": "에드워드 번-존스 《페르세우스와 그라이아이》(1892) — 하나의 눈을 건네는 세 자매 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "그라이아이(Graeae, ‘백발의 노파들’)는 그리스 신화에서 바다 신 포르키스와 케토 사이에서 태어난 데이노·에니오·펨프레도 세 자매로, 고르곤 자매들의 언니이자 비밀의 수호자들이다.",
            "태어날 때부터 늙고 흰머리를 지닌 모습에 세 자매 통틀어 단 하나의 눈과 단 하나의 이빨만을 공유하며, 필요할 때마다 서로 손에서 손으로 빼내어 돌려 끼우는 극도로 기이한 신체 특성을 지닌다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "고대 그리스어 ‘그라이아(γραῖα)’는 ‘늙은 여인’을 뜻한다. 헤시오도스의 《신통기》에서는 ‘아름다운 뺨을 지녔으나 태생부터 백발인 자매’로 짧게 등장했고, 이후 아이스킬로스의 비극 《결박된 프로메테우스》와 아폴로도로스의 《비블리오테케》에서 하나의 눈과 이빨을 나눠 쓰는 흉측한 노파 삼자매(포르키데스) 도상이 확립됐다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "영웅 페르세우스가 메두사의 목을 베기 위해 고르곤들의 거처와 마법 도구(날개 달린 신발·하데스의 투구·주머니)를 지닌 님프들의 위치를 알아내려 했을 때, 오직 그라이아이만이 그 비밀을 알고 있었다. 페르세우스는 자매들이 하나의 눈을 건네받는 찰나를 노려 눈을 낚아챈 뒤, 길을 가르쳐 주지 않으면 호수에 던져 버리겠다고 위협해 답을 받아 냈다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "에드워드 번-존스의 1892년 연작 회화를 거쳐 영화 《타이탄의 멸망》(1981·2010), 디즈니 《헤라클레스》(운명의 여신 모이라이와 결합), 소설 《퍼시 잭슨》 시리즈 등에서 눈 하나를 주고받는 기괴한 삼자매 예언자 원형으로 널리 차용된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Graeae",
          "url": "https://en.wikipedia.org/wiki/Graeae"
        },
        {
          "label": "Wikimedia Commons — Edward Burne-Jones, Perseus and the Graiae (1892)",
          "url": "https://commons.wikimedia.org/wiki/File:Edward_Burne-Jones_-_Perseus_and_the_Graiae,_1892.jpg"
        }
      ]
    },
    "hidden": false
  },
  {
    "id": "xiwangmu",
    "no": 330,
    "nameKo": "서왕모",
    "nameEn": "XIWANGMU",
    "nameOrig": "Xiwangmu / 西王母",
    "aliases": [
      "곤륜 여신",
      "Xiwangmu",
      "Queen Mother of the West",
      "세이오보"
    ],
    "region": "east-asia",
    "regionLabel": "CHINA",
    "caseType": "entity",
    "tags": [
      "중국",
      "신격",
      "괴수"
    ],
    "summary": "후대에는 불로 복숭아의 도교 여선으로 순화되었으나, 《산해경》 원전에서는 표범 꼬리와 호랑이 이빨을 지니고 천상의 역병과 형벌을 주관하던 고대 중국의 반인반수 여신.",
    "culture": [
      "중국 신화",
      "도교"
    ],
    "origin": {
      "firstRecorded": "상대 갑골문 ‘서모(西母)’ 및 《산해경》 서산경·대황서경 (기원전 4~2세기)",
      "culture": "고대 중국 서북 곤륜산 신화 → 도교 최고 여신 체계",
      "spread": "중국·한국·일본 등 동아시아 전역",
      "certainty": "confirmed"
    },
    "relations": [
      {
        "targetId": "taotie",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "동일한 《산해경》 고대 반인반수 신격·괴수 문헌 계보를 공유함"
      },
      {
        "targetId": "samjogo",
        "type": "influenced_by",
        "confidence": "confirmed",
        "note": "서왕모를 위해 음식을 나르는 세 마리 푸른 새(삼청조) 전승이 동아시아 태양·신조 도상과 깊이 맞닿음"
      }
    ],
    "relatedIds": [
      "taotie",
      "samjogo"
    ],
    "ready": true,
    "red": {
      "image": "media/red/xiwangmu.webp",
      "epigraph": "재앙을 거두는 손과 내리는 손은 같다.",
      "paragraphs": [
        "고산 석굴 출입구의 야간 보안 화면에 해 질 녘 긴 머리장식을 꽂은 여인이 돌계단을 오르는 장면이 스쳤다. 입을 벌린 짧은 순간 송곳니만 희게 드러났을 뿐, 출입문 개폐 기록에는 아무 반응도 없었다.",
        "사흘간 인근 마을 가축 수백 마리가 폐사했으나 방역 당국은 계절성 감염으로 종결했다."
      ]
    },
    "blue": {
      "image": "media/blue/xiwangmu.webp",
      "caption": "청대 《고금도서집성》 신이전 〈서왕모도〉(《삼재도회》 기반) 목판화 (Public Domain)",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "서왕모(西王母)는 고대 중국 서쪽 끝 곤륜산(또는 옥산)의 동굴에 거처하며 천상의 재앙·역병·형벌과 불사의 영약을 함께 관장한 여신이다.",
            "《산해경》 원전에서는 사람의 형상에 표범의 꼬리와 호랑이의 이빨을 지니고 헝클어진 머리에 옥승(玉勝)을 꽂은 채 날카롭게 휘파람을 부는 야성적 반인반수로 기록되었으나, 한대 이후 도교가 성립하며 자애로운 최고 여선으로 도상이 순화되었다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "상나라 갑골문에 제사 대상으로 등장하는 ‘서모(西母)’에서 기원을 찾는 학설이 유력하며, 《산해경》 〈서산경〉에서 “모양은 사람 같으나 표범 꼬리에 호랑이 이빨을 지니고 휘파람을 잘 불며, 하늘의 여(厲, 역병)와 오잔(五殘, 형벌)을 주관한다”고 최초의 구체적 모습을 적었다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "《산해경》과 한대 화상석에서는 세 마리 푸른 새(삼청조)가 그녀에게 먹을 것을 나르고, 달의 두꺼비와 약 찧는 옥토끼·구미호가 곁을 지키는 불사 세계의 주재자로 그려진다. 영웅 예(羿)에게 불사약을 내렸다가 항아가 훔쳐 달로 달아난 이야기와, 주 목왕·한 무제에게 삼천 년에 한 번 열리는 불로 복숭아(반도)를 하사한 일화가 널리 전한다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "도교 신앙의 요지(瑤池) 여선 이미지가 대중적으로 굳어졌으나, 최근 《산해경》 원전 연구가 확산되며 《여신전생》 시리즈와 동아시아 다크 판타지에서 호랑이 이빨과 표범 꼬리를 지닌 고대 재앙·불사 여신의 이중 면모로 다시 조명되고 있다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wikipedia — Queen Mother of the West",
          "url": "https://en.wikipedia.org/wiki/Queen_Mother_of_the_West"
        },
        {
          "label": "Wikimedia Commons — 고금도서집성 〈서왕모도〉",
          "url": "https://commons.wikimedia.org/wiki/File:Imperial_Encyclopaedia_-_Spirits_and_the_Supernatural_-_pic18_-_%E8%A5%BF%E7%8E%8B%E6%AF%8D%E5%9C%96%EF%BC%88%E6%AD%A4%E5%9C%96%E6%93%9A%E4%B8%89%E6%89%8D%E5%9C%96%E6%9C%83%EF%BC%89.png"
        }
      ]
    },
    "hidden": false
  },
  {
    "id": "baphomet",
    "nameKo": "바포메트",
    "nameEn": "Baphomet",
    "nameOrig": "Baphomet",
    "region": "europe",
    "regionLabel": "EUROPE",
    "caseType": "entity",
    "tags": [
      "유럽",
      "악마",
      "신격"
    ],
    "summary": "성전기사단 심문 조서의 이름에서 비롯되어 19세기 오컬트 도상으로 정립된 대립과 균형의 상징",
    "culture": [
      "유럽 민속",
      "오컬트"
    ],
    "origin": {
      "firstRecorded": "1307년 성전기사단 카르카손 심문 기록 (도상은 1856년 엘리파스 레비)",
      "culture": "프랑스 · 유럽 오컬트",
      "spread": "중세 유럽 심문 기록 → 19세기 프랑스 오컬트 → 현대 대중문화",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/baphomet.webp",
      "epigraph": "위와 아래를 가리킨 자리에 같은 그을음이 남았다.",
      "paragraphs": [
        "철거 예정이던 석조 지하실에서 촛농에 잠긴 의자와 그을린 자백서 다발이 수거됐다. 실종된 현장 인부는 같은 이름을 일곱 번 적고 사라졌지만, CCTV 마지막 컷엔 오른손으로 천장을, 왼손으로 바닥을 가리키는 검은 형체만 찍혔다.",
        "다음 날 출입구가 봉쇄된 지하실 바닥에서 뿔 간격과 같은 크기의 붉은 그을음 두 줄이 새로 확인됐다."
      ]
    },
    "blue": {
      "image": "media/blue/baphomet.webp",
      "caption": "엘리파스 레비(Éliphas Lévi)의 ‘사바트 염소(Baphomet)’ — 《고등 마법의 교리와 의식》 제2권 권두화(1856), Public Domain",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "중세 성전기사단(Knights Templar) 이단 심문 기록에 처음 등장하고, 19세기 프랑스 오컬티스트 엘리파스 레비(Éliphas Lévi)의 도상을 거쳐 현대에 정착한 상징적 존재다.",
            "오늘날 널리 알려진 흑염소 머리·날개·양성구유의 도상은 중세 유물이 아니라 1856년에 제작된 근대 오컬트 삽화에서 비롯됐다."
          ]
        },
        {
          "title": "어원과 역사적 기록",
          "paragraphs": [
            "1307년 10월 프랑스 국왕 필리프 4세가 성전기사단을 이단·우상숭배 혐의로 체포한 뒤 진행된 심문에서 처음으로 기록됐다. 파리 심문(138명 중 9명만 우상 언급)에서는 수염 난 머리나 고양이 등 진술이 엇갈렸고, '바포메트(figura Baffometi)'라는 명칭 자체는 1307년 11월 카르카손(Carcassonne) 심문(레몽 뤼베이, 고세랑 드 몽페자)에서 확인된다.",
            "실물 우상은 단 한 점도 발견되지 않았으며 성전기사단 회칙에도 해당 이름은 없다. 어원적으로는 중세 유럽에서 이슬람 예언자 마호메트(Mahomet)가 와전된 표기로 보는 견해가 유력하다."
          ]
        },
        {
          "title": "19세기 도상 정립",
          "paragraphs": [
            "현재의 도상은 엘리파스 레비가 《고등 마법의 교리와 의식(Dogme et rituel de la haute magie)》 제2권(1856) 권두화로 그린 ‘사바트 염소(Sabbatic Goat)’다.",
            "뿔 사이의 횃불은 지성을, 이마의 오망성과 남녀가 결합된 신체는 양극의 합일을 뜻한다. 위아래를 가리키는 두 팔에는 라틴어 SOLVE(용해)와 COAGULA(응고)가 새겨져 연금술적 균형을 나타내며, 허리 아래 카두케우스와 배경의 초승달·그믐달 역시 대립물의 조화를 상징한다. 이는 본래 사탄 숭배의 상징으로 그려진 것이 아니다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "20세기 중반 이후 오컬트 문헌과 대중문화가 결합하면서 바포메트는 악마나 흑마술의 상징으로 재해석되는 경우가 많아졌다. 2015년 사타닉 템플(The Satanic Temple)의 청동상 등 현대적 파생 도상도 레비의 1856년 판화를 직접적 원형으로 삼는다.",
            "판타지 게임·소설에서는 대립과 균형이라는 원래의 상징보다 뿔 달린 악마 또는 강력한 마법적 보스 캐릭터의 원형으로 자주 소비된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Britannica — Baphomet",
          "url": "https://www.britannica.com/topic/Baphomet"
        },
        {
          "label": "Wikipedia (EN) — Baphomet",
          "url": "https://en.wikipedia.org/wiki/Baphomet"
        },
        {
          "label": "Wikimedia Commons — Baphomet by Éliphas Lévi (1856)",
          "url": "https://commons.wikimedia.org/wiki/File:Baphomet_by_%C3%89liphas_L%C3%A9vi.jpg"
        }
      ]
    },
    "relations": [],
    "no": 331,
    "ready": true,
    "relatedIds": [],
    "hidden": false,
    "aliases": []
  },
  {
    "id": "kaim",
    "nameKo": "카임",
    "nameEn": "Kaim",
    "nameOrig": "Kaim / Caim",
    "region": "europe",
    "regionLabel": "EUROPE",
    "caseType": "entity",
    "tags": [
      "유럽",
      "악마",
      "변신"
    ],
    "summary": "아르스 고에티아의 53번째 정령이자 30개 군단을 거느리는 지옥의 대총재. 지빠귀나 칼 든 사내의 모습으로 나타나 새·짐승·물의 언어를 이해하게 한다.",
    "culture": [
      "유럽 악마학",
      "서양 그리무아르"
    ],
    "origin": {
      "firstRecorded": "16세기 《악마의 위군주국》 · 17세기 《아르스 고에티아》",
      "culture": "유럽 악마학 · 서양 그리무아르",
      "spread": "근세 유럽 마도서 → 19세기 《지옥사전》 → 현대 대중문화",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/kaim.webp",
      "epigraph": "불 꺼진 화로 옆에서 짐승 소리가 말로 풀렸다.",
      "paragraphs": [
        "감시 초소 신고 녹음에 개 짖는 소리와 물소리 사이로 또렷한 남자 목소리가 섞여 들어왔다. 출동한 대원은 꺼진 화로 재 위에서 검은 지빠귀 깃털과 날 선 단도 한 자루를 수거했다.",
        "그날 밤 녹음을 반복 재생하던 조사관이 오래 숨겨 온 거짓 진술을 스스로 자백했고, 그의 발목엔 숯불에 덴 화상이 선명히 남아 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/kaim.webp",
      "caption": "콜랭 드 플랑시의 《지옥사전》(1863)에 실린 검은 새 형상의 카임(Caim) — Public Domain",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "《솔로몬의 작은 열쇠》 제1부 《아르스 고에티아》의 53번째 정령이자, 30개 군단을 통솔하는 지옥의 대총재(Great President)다.",
            "원래 천사 계급에 속했던 타락천사로 분류되며, 요한 바이어의 《악마의 위군주국》과 콜랭 드 플랑시의 《지옥사전》(1863)에도 같은 계열의 이름으로 수록됐다."
          ]
        },
        {
          "title": "형상과 전승",
          "paragraphs": [
            "처음에는 지빠귀(또는 검은 지빠귀)의 모습으로 나타나다가, 곧 날카로운 검을 쥔 사내로 바뀐다. 질문에 답할 때는 타오르는 재나 숯불 위에 선 것처럼 보인다고 적혀 있다.",
            "《지옥사전》에서는 깃털 장식과 공작 꼬리를 단 인물로도 묘사됐다."
          ]
        },
        {
          "title": "권능과 역할",
          "paragraphs": [
            "뛰어난 논객으로 소환사에게 모든 새의 울음, 소의 울음, 개 짖는 소리, 그리고 물의 소리를 이해하는 능력을 준다.",
            "미래에 일어날 일에 대해 참된 답을 내놓는 존재로 기록된다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "《아르스 고에티아》의 인장과 《지옥사전》의 검은 새 도상을 바탕으로, 현대 판타지 소설·만화·게임 등 대중문화에서 솔로몬의 72악마 계열 인물로 꾸준히 변주된다.",
            "새와 인간을 오가는 형상이나 날카로운 검, 동물의 언어를 해독하는 설정이 캐릭터 디자인과 능력으로 자주 차용된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Pseudomonarchia Daemonum (Johann Weyer, 1577) — Esoteric Archives",
          "url": "https://www.esotericarchives.com/solomon/weyer.htm"
        },
        {
          "label": "List of demons in the Ars Goetia — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/List_of_demons_in_the_Ars_Goetia"
        },
        {
          "label": "Wikimedia Commons — Caim in bird form (1863)",
          "url": "https://commons.wikimedia.org/wiki/File:Caim_in_bird_form_(large,_sepia).jpg"
        }
      ]
    },
    "relations": [],
    "no": 332,
    "ready": true,
    "aliases": [
      "카미오",
      "Camio",
      "Caim",
      "Caym"
    ],
    "relatedIds": []
  },
  {
    "id": "paimon",
    "nameKo": "파이몬",
    "nameEn": "Paimon",
    "nameOrig": "Paimon / Paymon",
    "region": "europe",
    "regionLabel": "EUROPE",
    "caseType": "entity",
    "tags": [
      "유럽",
      "악마"
    ],
    "summary": "아르스 고에티아의 9번째 정령이자 루시퍼에게 가장 충실한 지옥의 왕. 관을 쓰고 단봉낙타를 탄 모습으로 악대 행렬과 함께 나타나 예술과 학문, 비밀을 가르친다.",
    "culture": [
      "유럽 악마학",
      "서양 그리무아르"
    ],
    "origin": {
      "firstRecorded": "16세기 《악마의 위군주국》(제22위) · 17세기 《아르스 고에티아》(제9위)",
      "culture": "유럽 악마학 · 서양 그리무아르",
      "spread": "중세·근세 유럽 마도서 → 19세기 《지옥사전》 → 현대 대중문화",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/paimon.webp",
      "epigraph": "서쪽 복도에서 나팔 소리가 들린 뒤 문이 열렸다.",
      "paragraphs": [
        "정전 직후 서쪽 복도에서 나팔과 심벌즈 행렬 소리가 들렸다는 경비원의 진술 뒤, 잠겨 있던 열람실 문이 모두 풀린 채 발견됐다. 젖은 바닥엔 마른 모래와 넓은 낙타 발자국이 한 줄로 이어져 있었다.",
        "다음 날 경비원은 열람 기록도 없는 17세기 판본의 내용을 줄줄 외웠지만, 정작 본인 이름과 가족 얼굴은 전혀 기억하지 못했다."
      ]
    },
    "blue": {
      "image": "media/blue/paimon.webp",
      "caption": "루이 르 브르통 원화·자롤트 판각의 〈파이몬(Paymon)〉 — 《지옥사전》(1863), Public Domain",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "《아르스 고에티아》의 9번째 정령이자 아홉 명의 지옥 왕 중 하나다.",
            "요한 바이어의 《악마의 위군주국》에서는 22번째로, 《지옥사전》(1863)과 《아브라멜린의 책》 등에서도 주요 악마로 언급되며 다른 왕들보다 루시퍼의 뜻에 매우 순종적인 존재로 기록됐다."
          ]
        },
        {
          "title": "위계와 방위",
          "paragraphs": [
            "《고에티아》에는 명시되지 않으나 《에스페리츠의 서》, 《교황 호노리우스의 마도서》 등 여러 문헌에서는 동서남북 사방의 왕 중 서쪽의 지배자로 분류된다."
          ]
        },
        {
          "title": "형상과 권능",
          "paragraphs": [
            "여성스러운 얼굴에 값비싼 관을 쓰고 단봉낙타(dromedary)를 탄 사내로 묘사된다. 등장할 때는 나팔·심벌즈 등 온갖 악기를 연주하는 악마들의 행렬이 앞선다.",
            "예술과 학문, 숨겨진 비밀을 가르치며 존귀함과 훌륭한 사역마를 내려주고 타인을 묶는 힘을 준다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "아홉 지옥 왕 가운데 루시퍼에게 가장 충실한 왕이라는 위상 덕분에, 현대 오컬트·판타지 매체와 게임 등에서 주요 악마 또는 군주급 존재로 자주 등장한다.",
            "관을 쓰고 낙타를 탄 모습과 악대 행렬, 학문과 비밀을 가르치는 권능이 서사적 장치로 다양하게 재해석된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Paimon — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Paimon"
        },
        {
          "label": "List of demons in the Ars Goetia — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/List_of_demons_in_the_Ars_Goetia"
        }
      ]
    },
    "relations": [],
    "no": 333,
    "ready": true,
    "aliases": [
      "페이몬",
      "Paymon"
    ],
    "relatedIds": []
  },
  {
    "id": "abraxas",
    "nameKo": "아브락사스",
    "nameEn": "Abraxas",
    "nameOrig": "Abraxas / Ἀβρασαξ",
    "region": "greco-roman",
    "regionLabel": "GREECE",
    "caseType": "entity",
    "tags": [
      "그리스",
      "신격",
      "키메라"
    ],
    "summary": "초기 그리스어 표기 ‘아브라삭스(Ἀβρασαξ)’의 문자 수치가 365에 해당하는 영지주의 신성. 수탉 머리와 뱀 다리를 지닌 고대 호부 도상으로 널리 알려졌다.",
    "culture": [
      "헬레니즘",
      "영지주의"
    ],
    "origin": {
      "firstRecorded": "2세기 바실리데스 영지주의 관련 교부 문헌 · 로마-이집트 마법 보석",
      "culture": "헬레니즘 · 영지주의",
      "spread": "지중해 고대 호부 → 중세 아람어·히브리어 마법서 → 19~20세기 오컬트·문학",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/abraxas.webp",
      "epigraph": "갈라진 호부 하나가 일 년치 기록을 덮어썼다.",
      "paragraphs": [
        "이송 중 깨진 고대 호부에서 수탉 머리와 뱀 다리가 새겨진 푸른 돌이 수거됐다. 테두리의 일곱 문자를 촬영한 순간, 수장고 보안 카메라 시간이 멈추며 365일치 로그가 한꺼번에 지워졌다.",
        "다음 날 담당 연구원은 깨진 돌 조각을 쥔 채 ‘위도 아래도 같은 것’이라는 말만 되풀이했고, 출입문 안쪽엔 정체 모를 채찍 자국이 남아 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/abraxas.webp",
      "caption": "콜랭 드 플랑시의 《지옥사전》(1863)에 실린 〈아브락사스(Abraxas)〉 판화 — Public Domain",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "가장 이른 시기의 원형 표기는 그리스어 아브라삭스(Ἀβρασαξ)다. 2~5세기 이단 반박 문헌들이 알렉산드리아의 영지주의자 바실리데스(Basilides)와 연결해 기록했으나, 그의 실제 교리에서 맡은 정확한 역할은 불분명하다.",
            "나그 함마디 문서군의 세트파 텍스트에서는 우주적 위계에서 더 낮은 위치로 등장한다."
          ]
        },
        {
          "title": "어원과 수비학(365)",
          "paragraphs": [
            "‘아브라삭스’는 고대 이집트어에서 왔다는 설 등 여러 어원 가설이 제시됐으나 정설은 없다.",
            "일곱 그리스 문자의 수비학 합계가 365로, 일 년의 날수와 365개 하늘·유출 영들의 수를 상징한다고 해석됐다. ‘아브라카다브라’가 이 이름에서 파생됐다는 설도 언급된다."
          ]
        },
        {
          "title": "도상과 전승",
          "paragraphs": [
            "고대 ‘아브락사스 스톤’으로 불리는 각인 보석에는 수탉의 머리(선견과 경계의 상징), 갑옷 입은 상체, 채찍(힘)과 방패(지혜)를 든 두 손, 두 마리 뱀이 다리를 대신하는 모습이 자주 새겨졌다.",
            "이 이름은 고대 후기~중세 팔레스타인 아람어 마법 문헌, 메소포타미아 주술 사발, 카이로 게니자의 히브리어 문헌 등 셈족 계열 자료에도 널리 나타난다."
          ]
        },
        {
          "title": "근현대 수용",
          "paragraphs": [
            "카를 융은 《죽은 자에게 보내는 일곱 설교》에서 신과 악마 위에 자리한 존재로 아브락사스를 호명했다.",
            "헤르만 헤세의 소설 《데미안》에서는 신성과 악마성을 하나로 아우르는 상징으로 재해석됐다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Abraxas — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Abraxas"
        },
        {
          "label": "Old Book Illustrations — Abraxas (1863)",
          "url": "https://www.oldbookillustrations.com/illustrations/abraxas/"
        }
      ]
    },
    "relations": [],
    "no": 334,
    "ready": true,
    "aliases": [
      "아브라삭스",
      "Abrasax"
    ],
    "relatedIds": []
  },
  {
    "id": "anansi",
    "nameKo": "아난시",
    "nameEn": "Anansi",
    "nameOrig": "Anansi / Kwaku Ananse",
    "region": "africa",
    "regionLabel": "WEST AFRICA",
    "caseType": "entity",
    "tags": [
      "아프리카",
      "정령",
      "변신"
    ],
    "summary": "아칸족 구전 설화에서 지혜와 이야기의 주인으로 전해지는 거미 트릭스터 신격. 인간과 거미의 모습을 오가며 꾀와 말재주로 힘센 존재들을 굴복시킨다.",
    "culture": [
      "아칸족",
      "서아프리카",
      "카리브해"
    ],
    "origin": {
      "firstRecorded": "아칸족 구전 전승 · 19세기 말 서아프리카·자메이카 민속 채록집",
      "culture": "가나 아칸족",
      "spread": "서아프리카 구전 설화 → 대서양 노예무역을 통해 카리브해·남미·북미 남부로 전파",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/anansi.webp",
      "epigraph": "남의 입을 빌려야 비로소 제 이야기가 된다.",
      "paragraphs": [
        "구술 녹취 파일 여섯 개가 하룻밤 새 같은 목소리로 바뀌었다. 화자 목록은 제각각이었지만, 재생할 때마다 책상을 두드리는 여덟 박자 마디음 뒤로 채록 대장에 없던 우화가 이어졌다. 보관함을 점검한 기록관은 테이프 틈에 엉긴 굵은 거미줄만 떼어 냈고, 사건 목록의 순서는 그 뒤로 매일 아침 저절로 달라져 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/anansi.webp",
      "caption": "파멜라 콜먼 스미스(Pamela Colman Smith)의 《Annancy Stories》(1899/1905) 삽화 — Public Domain",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "가나를 중심으로 한 서아프리카 아칸족(Akan) 신화와 민담의 핵심 존재로, 지혜·이야기·교활함을 관장하는 거미 신격이자 트릭스터다.",
            "도상과 설화 속에서는 거미 본체로 나타나기도 하고, 가느다란 팔다리와 거미의 습성을 지닌 인간 남성의 모습으로 변신해 상대를 속이기도 한다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "아칸어(트위어)에서 ‘아난세(Ananse)’는 문자 그대로 ‘거미’를 뜻하며, 수요일에 태어난 남자아이를 뜻하는 ‘콰쿠(Kwaku)’를 붙여 ‘콰쿠 아난세’로 부르기도 한다.",
            "본래 구전 문화 속에서 전승되다가 대서양 노예무역 시기에 아칸족 이주민들과 함께 카리브해와 아메리카 대륙으로 건너가 ‘낸시(Nancy)’·‘브러 아난시(Brer Anancy)’ 등의 이름으로 자리 잡았다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "가장 유명한 설화는 하늘신 냐메(Nyame)가 독점하던 세상의 모든 이야기를 얻기 위해 거대한 비단뱀 오니니, 말벌 떼, 표범 오세보, 보이지 않는 요정 음모아티아를 기지로 사로잡아 바친 일화다.",
            "세상의 지혜를 호리병에 담아 독차지하려다 나무에 오르지 못해 병을 깨뜨려 온 세상에 지혜가 퍼졌다는 이야기도 널리 전해진다. 선악이 단선적이지 않으며 욕심과 재치가 공존하는 인물로 그려진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "닐 게이먼의 소설 《신들의 전쟁》과 《아난시 보이즈》에서 현대 사회에 섞여 사는 노신사 트릭스터 ‘미스터 낸시’로 재해석되며 대중적 인지도를 넓혔다.",
            "카리브해·아프리카계 디아스포라 문학과 애니메이션에서는 억압에 맞서는 지혜와 언어의 생존 전략을 상징하는 원형으로 자주 소환된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Encyclopaedia Britannica — Anansi",
          "url": "https://www.britannica.com/topic/Anansi"
        },
        {
          "label": "Anansi — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Anansi"
        },
        {
          "label": "Wikimedia Commons — Anansi-34.png (Pamela Colman Smith)",
          "url": "https://commons.wikimedia.org/wiki/File:Anansi-34.png"
        }
      ]
    },
    "relations": [],
    "no": 335,
    "ready": true,
    "aliases": [
      "아난세",
      "콰쿠 아난세",
      "Ananse",
      "Kwaku Ananse"
    ],
    "relatedIds": []
  },
  {
    "id": "eshu",
    "nameKo": "에슈",
    "nameEn": "Eshu",
    "nameOrig": "Eshu / Èṣù",
    "region": "africa",
    "regionLabel": "WEST AFRICA",
    "caseType": "entity",
    "tags": [
      "아프리카",
      "신격",
      "변신"
    ],
    "summary": "요루바 신화에서 갈림길과 언어, 점술의 문을 관장하는 오리샤(Orisha) 신격. 신과 인간 사이의 전령이자 예측 불가능한 시험을 던지는 트릭스터로 숭배된다.",
    "culture": [
      "요루바",
      "서아프리카",
      "아프로-아메리카"
    ],
    "origin": {
      "firstRecorded": "요루바 이파(Ifá) 구전 경전 · 19세기 서아프리카 민속·박물관 유물",
      "culture": "나이지리아·베냉 요루바족",
      "spread": "서아프리카 요루바 신앙 → 쿠바 산테리아(엘레구아)·브라질 칸돔블레(에슈)·아이티 부두(파파 레그바)",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/eshu.webp",
      "epigraph": "같은 길목에서 본 모자가 왜 둘로 나뉘었는가?",
      "paragraphs": [
        "사거리 폭행 조서 두 건이 같은 시각에 접수됐다. 동쪽에서 걸어온 목격자는 붉은 모자를 쓴 남자가 지나갔다고 진술했고, 서쪽 운전자는 분명 검은 모자였다며 조서 서명을 거부했다.",
        "현장 수색에서는 붉은 흙과 검은 숯이 반씩 칠해진 나무 조각 하나만 수거됐다. 분실물 대장 양쪽 난에는 담당자도 모르는 동일한 필체의 서명이 남아 있어 단순 오기로 종결됐다."
      ]
    },
    "blue": {
      "image": "media/blue/eshu.webp",
      "caption": "나이지리아 요루바족 〈에슈(Eshu)〉 목조상 (19세기 말, 뮌헨 오대륙박물관 소장) — Public Domain",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "서아프리카 요루바(Yoruba) 종교에서 교차로·문턱·언어·질서와 혼돈의 경계를 다스리는 핵심 신격(오리샤)이다.",
            "도상에서는 뒤로 길게 뻗은 머리장식이나 붉은색과 검은색이 반씩 배색된 모자·지팡이를 지닌 모습으로 표현되며, 의례 시작 전 반드시 가장 먼저 공물을 바쳐 길을 열어야 하는 존재로 여겨진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "요루바어 ‘에슈(Èṣù)’는 ‘구체(球體)’, ‘모으는 자’ 등 다양한 어원이 제시되며, 다호메이·폰족 전통의 ‘레그바(Legba)’, 쿠바의 ‘엘레구아(Eleguá)’와 긴밀한 계통을 이룬다.",
            "유럽 선교사들이 번역 과정에서 기독교의 악마(Devil)에 대응시키며 오해가 퍼졌으나, 본래 요루바 신앙에서는 악의 화신이 아니라 신탁과 운명의 균형을 시험하는 중립적 심판자에 가깝다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "대표적인 일화로 한쪽은 붉고 다른 쪽은 검은 모자를 쓴 채 평생 의형제처럼 지내던 두 농부 사이를 걸어가, 각자 본 색깔을 두고 다투다 파국에 이르게 만든 이야기가 유명하다.",
            "이는 인간의 시야가 지닌 한계와 절대적 확신의 위험을 일깨우는 가르침으로 해석된다. 또한 이파(Ifá) 점술 체계에서 신들의 뜻을 인간에게 전달하는 필수 통역자 역할을 맡는다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "헨리 루이스 게이츠 주니어의 문학 비평서 《The Signifying Monkey》에서 아프리카계 문학의 언어유희와 이중 의미를 상징하는 핵심 원형으로 분석되었다.",
            "현대 판타지 소설과 드라마에서는 교차로에서 거래와 선택을 유도하는 수수께끼의 문지기 캐릭터로 자주 등장한다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Encyclopaedia Britannica — Eshu",
          "url": "https://www.britannica.com/topic/Eshu"
        },
        {
          "label": "Eshu — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Eshu"
        },
        {
          "label": "Wikimedia Commons — Figure of deity Eshu, Yoruba (19th c.)",
          "url": "https://commons.wikimedia.org/wiki/File:Figure_of_deity_Eshu,_Yoruba,_Nigeria,_end_of_19th_century_-_Staatliches_Museum_f%C3%BCr_V%C3%B6lkerkunde_M%C3%BCnchen_-_DSC08551.JPG"
        }
      ]
    },
    "relations": [],
    "no": 336,
    "ready": true,
    "aliases": [
      "엘레그바",
      "엘레구아",
      "Elegba",
      "Elegua",
      "Exu"
    ],
    "relatedIds": []
  },
  {
    "id": "nommo",
    "nameKo": "놈모",
    "nameEn": "Nommo",
    "nameOrig": "Nommo",
    "region": "africa",
    "regionLabel": "WEST AFRICA",
    "caseType": "entity",
    "tags": [
      "아프리카",
      "신격",
      "수생",
      "정령"
    ],
    "summary": "말리 도곤족 창세 신화에 등장하는 원초적 물의 조상령. 양서류나 어류의 유연한 형질을 지닌 쌍둥이 존재로, 비와 말씀, 생명의 질서를 관장한다.",
    "culture": [
      "도곤족",
      "서아프리카"
    ],
    "origin": {
      "firstRecorded": "도곤족 구전 신화 · 11~15세기 반디아가라 절벽 목조 유물 · 20세기 마르셀 그리올 민족지",
      "culture": "말리 도곤족",
      "spread": "서아프리카 말리 도곤 지역 전통 신앙 → 20세기 비교신화학·인류학 담론",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/nommo.webp",
      "epigraph": "가뭄 든 절벽 아래로 두 쌍의 발자국이 고인다.",
      "paragraphs": [
        "건기 저수지 수위 측정기에 자정 무렵 급격한 수압 상승이 기록됐다. 현장에 출동한 관리인은 바싹 마른 콘크리트 바닥 위로 축축한 발자국 두 쌍이 나란히 이어지다 수문 앞에서 끊긴 것을 확인했다.",
        "비 한 방울 내리지 않은 밤이었는데도 수로 벽면에는 비늘 문양의 물때가 허리 높이까지 차올라 있었고, 관제실 로그는 오류 처리로 덮였다."
      ]
    },
    "blue": {
      "image": "media/blue/nommo.webp",
      "caption": "말리 도곤·텔렘 양식 〈양팔을 든 놈모(Nommo) 목조상〉 (브루클린 박물관 소장) — CC BY 3.0",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "서아프리카 말리의 반디아가라 절벽 일대에 거주하는 도곤족(Dogon)의 우주론에서 창조신 암마(Amma)가 최초로 빚어낸 원초적 조상령이자 물의 수호자다.",
            "전통 조각에서는 비를 기원하듯 두 팔을 머리 위로 곧게 치켜든 세장한 인체나, 남녀 양성과 어류·파충류의 유연한 지느러미·비늘 속성을 겸비한 존재로 묘사된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "‘놈모(Nommo)’라는 명칭은 도곤어로 ‘마시게 하다’라는 동사에서 유래했다고 전해지며, 생명의 근원인 물과 습기 그 자체를 가리킨다.",
            "반디아가라 절벽의 선주민 텔렘(Tellem)과 도곤족의 11~15세기 목조 제단상에서 양팔을 든 전형적인 도상이 확인되며, 1930~40년대 프랑스 인류학자 마르셀 그리올의 현지 조사를 통해 서구 학계에 널리 알려졌다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "도곤 신화에서 암마가 창조한 놈모는 본래 완벽한 쌍둥이 존재로서 물과 빛, 그리고 인간에게 언어와 직조 기술을 전하는 질서의 수호자 역할을 맡았다.",
            "형제 중 하나인 오고(유루구)의 반란으로 세상이 무질서에 빠지자, 놈모 중 하나가 스스로 희생되어 사지가 흩어짐으로써 대지를 정화하고 인간 문명의 토대를 세웠다고 전해진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "20세기 후반 시리우스 B성 전승을 둘러싼 논쟁이 대중 서적에 소개되면서, SF와 오컬트 장르에서는 별에서 내려온 수생 외계 지성체라는 현대적 재해석이 덧붙었다.",
            "그러나 현대 인류학과 아프리카 미술사에서는 외계인 가설을 배제하고, 가뭄이 잦은 사헬 지대의 강우 기원과 쌍둥이 우주론을 집약한 고유 신화로 연구한다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Nommo — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Nommo"
        },
        {
          "label": "Wikimedia Commons — Brooklyn Museum 1989.51.39 Nommo Figure",
          "url": "https://commons.wikimedia.org/wiki/File:Brooklyn_Museum_1989.51.39_Nommo_Figure_with_Raised_Arms.jpg"
        }
      ]
    },
    "relations": [],
    "no": 337,
    "ready": true,
    "aliases": [
      "노모",
      "Nommos"
    ],
    "relatedIds": []
  },
  {
    "id": "wandjina",
    "nameKo": "완지나",
    "nameEn": "Wandjina",
    "nameOrig": "Wandjina / Wanjina",
    "region": "oceania",
    "regionLabel": "AUSTRALIA",
    "caseType": "entity",
    "tags": [
      "오세아니아",
      "신격",
      "정령"
    ],
    "summary": "서호주 킴벌리 지역 원주민 신화에서 구름과 계절풍, 비를 다스리는 창조 정령. 입이 없는 하얀 얼굴과 커다란 검은 눈, 후광 같은 머리띠가 그려진 고대 암각화로 유명하다.",
    "culture": [
      "호주 원주민",
      "오세아니아"
    ],
    "origin": {
      "firstRecorded": "서호주 킴벌리 지역 고대 암각화 (최소 수천 년 전) · 1838년 조지 그레이 탐사 기록",
      "culture": "호주 킴벌리 원주민(워로라·응가리닌·우눔불족)",
      "spread": "서호주 킴벌리 전역 동굴·암벽 성소 → 현대 원주민 회화·민속학 기록",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/wandjina.webp",
      "epigraph": "입 없는 얼굴 앞에서는 빛도 소리도 꺼야 한다.",
      "paragraphs": [
        "출입 금지 암벽에서 흰 안료로 그려진 입 없는 얼굴을 플래시로 찍지 말라는 인계 사항을 무시한 조사팀이 있었다. 셔터음이 울린 직후 맑던 계곡에 폭우가 쏟아지며 수위가 십 분 만에 허리까지 차올랐고, 철수 뒤 확인한 사진 파일에는 커다란 검은 눈 두 쌍만 선명할 뿐 주변 암반은 물보라처럼 하얗게 날아가 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/wandjina.webp",
      "caption": "서호주 킴벌리 지역의 고대 〈완지나(Wandjina)〉 암각화 — CC BY 2.0",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "서호주 킴벌리(Kimberley) 지역의 워로라·응가리닌·우눔불 원주민 전승에서 대지를 빚고 우기의 비와 생명을 내리는 최고위 창조 정령이다.",
            "동굴 천장과 사암 절벽에 그려진 도상은 눈과 코만 크고 입이 전혀 없는 창백한 얼굴, 그리고 번개나 깃털·구름을 상징하는 붉은 방사형 머리 장식으로 즉시 식별된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "‘완지나(Wandjina/Wanjina)’는 킴벌리 지역 원주민 언어에서 ‘물의 근원 가까이에 머무는 존재’라는 뜻과 연결된다.",
            "암각화 연대 측정상 수천 년 전부터 반복 덧칠되며 전승되어 왔으며, 외부 세계에는 1838년 탐험가 조지 그레이가 글레넬그강 인근 동굴에서 발견해 스케치로 보고하면서 처음 알려졌다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "전승에 따르면 완지나는 입을 열면 너무 강한 힘으로 끝없는 홍수가 쏟아지기 때문에 아예 입이 없는 모습으로 존재한다.",
            "창조의 일을 마친 완지나들은 자신의 형상을 동굴 바위 위에 남기고 인근 연못 속으로 들어갔다고 하며, 원주민 장로들이 우기 직전 정해진 의례에 따라 암각화의 색을 새로 칠해야 적절한 비가 내리고 질서가 유지된다고 믿는다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "입 없는 얼굴과 후광 같은 도상 때문에 20세기 후반 유사역사학에서는 우주복 헬멧을 쓴 외계인으로 오독되기도 했으나, 학계와 원주민 공동체는 이를 명백한 문화적 왜곡으로 반박한다.",
            "2000년 시드니 올림픽 개막식에서 거대한 완지나 형상이 등장하는 등 호주 원주민의 신성한 자연관을 대표하는 상징으로 자리 잡았다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Wandjina — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Wandjina"
        },
        {
          "label": "National Museum of Australia — Kimberley Wandjina Rock Art",
          "url": "https://aws-digital-classroom.nma.gov.au/images/scientist-studies-rock-art-drysdale-river-region-northern-kimberley"
        },
        {
          "label": "Wikimedia Commons — Wandjina rock art painting",
          "url": "https://commons.wikimedia.org/wiki/File:Wandjina_rock_art_painting.jpg"
        }
      ]
    },
    "relations": [],
    "no": 338,
    "ready": true,
    "aliases": [
      "원지나",
      "Wanjina",
      "Wondjina"
    ],
    "relatedIds": []
  },
  {
    "id": "mimi",
    "nameKo": "미미",
    "nameEn": "Mimi",
    "nameOrig": "Mimi / Mimih",
    "region": "oceania",
    "regionLabel": "AUSTRALIA",
    "caseType": "entity",
    "tags": [
      "오세아니아",
      "정령",
      "괴담"
    ],
    "summary": "호주 북부 아넘랜드 원주민 전승에서 암벽 틈새에 거주하는 극도로 가늘고 긴 요정형 정령. 바람이 조금만 세게 불어도 목이 꺾일 만큼 연약해 고요한 날에만 모습을 드러낸다.",
    "culture": [
      "호주 원주민",
      "오세아니아"
    ],
    "origin": {
      "firstRecorded": "호주 북부 아넘랜드·카카두 고대 암각화(동적 인물화 양식)",
      "culture": "호주 아넘랜드 원주민(비닌지·쿤윈쿠족)",
      "spread": "호주 북부 아넘랜드·카카두 절벽 전역 암각화 및 구전 전승",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/mimi.webp",
      "epigraph": "바람이 멎은 밤에만 바위 틈이 조금 넓어진다.",
      "paragraphs": [
        "무풍 상태이던 새벽, 야생동물 감시 카메라에 바위 틈에서 빠져나온 가느다란 인영 셋이 잡혔다.",
        "키는 성인을 넘겼지만 팔다리가 나뭇가지처럼 가늘었고, 골짜기 바람이 일자마자 좁은 균열 속으로 미끄러져 들어갔다.",
        "낮에 확인한 균열은 손바닥조차 들어가지 않는 폭이었으나, 안쪽 벽면에는 마른 황토 가루가 새로 묻어 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/mimi.webp",
      "caption": "호주 카카두 국립공원 아방방(Anbangbang) 암벽의 고대 〈미미(Mimi)〉 정령 암각화 — CC BY-SA 2.5",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "호주 북부 아넘랜드(Arnhem Land) 원주민 전승에서 사암 절벽과 바위 틈새 속에 숨어 사는 가늘고 길쭉한 자연 정령이다.",
            "수천 년 된 암각화 속에서 창과 부메랑을 들고 달리거나 춤추는 극도로 세장한 막대 모양의 인체로 그려지며, 수줍지만 때로는 장난스럽고 변덕스러운 성격으로 묘사된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "아넘랜드 원주민 언어에서 ‘미미(Mimih)’로 불리며, 고고학계에서는 이들을 묘사한 오래된 단색 붉은 암각화를 ‘동적 인물화(Dynamic Figures)’ 양식으로 분류한다.",
            "원주민 구전에서는 인간이 아넘랜드에 도착하기 전부터 미미가 이미 바위 위에 그림을 그렸으며, 인간에게 사냥법과 요리법, 노래와 그림을 가르쳐 주었다고 전한다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "미미는 몸이 너무 가늘고 여려서 강한 바람이 불면 목이 부러질 수 있기 때문에, 평소에는 바위 틈새 깊은 곳의 지하 세계에 숨어 지낸다.",
            "인간이 가까이 다가가면 바위 틈을 열어 순식간에 숨어 버리며, 간혹 홀로 바위 지대를 걷는 사냥꾼을 유인해 동굴 속으로 데려가거나 길을 잃게 만든다는 괴담도 함께 전해진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "현대 호주 원주민 작가들의 목조 조각과 나무껍질 회화(Bark Painting)에서 아넘랜드 예술을 상징하는 대표 모티프로 활발히 제작된다.",
            "판타지 백과와 게임 등에서는 바위 틈과 바람을 다루는 고대 정령으로 소개된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Mimi (folklore) — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Mimi_(folklore)"
        },
        {
          "label": "National Gallery of Australia — Alive and Spirited (Mimih Spirits)",
          "url": "https://nga.gov.au/exhibitions/alive-and-spirited/"
        },
        {
          "label": "Wikimedia Commons — Anbangbang gallery Mimi rock art",
          "url": "https://commons.wikimedia.org/wiki/File:Anbangbang_gallery_Mimi_rock_art_cropped.jpg"
        }
      ]
    },
    "relations": [],
    "no": 339,
    "ready": true,
    "aliases": [
      "미미 정령",
      "Mimih"
    ],
    "relatedIds": []
  },
  {
    "id": "sarimanok",
    "nameKo": "사리마녹",
    "nameEn": "Sarimanok",
    "nameOrig": "Sarimanok / Papanok",
    "region": "southeast-asia",
    "regionLabel": "PHILIPPINES",
    "caseType": "entity",
    "tags": [
      "동남아",
      "괴조"
    ],
    "summary": "필리핀 민다나오 마라나오족 전승의 상서로운 전설의 새. 화려한 깃털과 정교한 볏을 지니고 부리나 발톱에 물고기를 움켜쥔 도상으로 널리 알려졌다.",
    "culture": [
      "마라나오족",
      "필리핀",
      "동남아"
    ],
    "origin": {
      "firstRecorded": "마라나오족 구전 설화 · 오키르(Okir) 전통 목조·금속 공예 유물",
      "culture": "필리핀 민다나오 마라나오족",
      "spread": "민다나오 라나오 호수 일대 전통 왕실 의례 → 필리핀 전역 상징 도상",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/sarimanok.webp",
      "epigraph": "물고기를 문 화려한 날개는 머물 자리를 고른다.",
      "paragraphs": [
        "호숫가 마을 잔칫날, 성인식을 마친 소녀가 행방불명됐다. 수색대가 마지막으로 확인한 항구 감시 화면에는 오색 깃털과 긴 볏을 세운 대형 조류가 은빛 물고기를 발톱에 쥔 채 부두 상공을 한 바퀴 돌고 사라지는 장면뿐이었다.",
        "소녀의 흔적은 끝내 나오지 않았으나, 잔치 마당 중앙 기둥 위에는 조각칼 자국 없는 오색 깃털 한 가닥이 꽂혀 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/sarimanok.webp",
      "caption": "필리핀 국립박물관 소장 마라나오족 전통 〈사리마녹(Sarimanok)〉 목조 조각 — CC0",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "필리핀 남부 민다나오섬 라나오 호수 일대의 마라나오족(Maranao) 신화와 전통 예술을 대표하는 전설 속 영조(靈鳥)다.",
            "화려한 다색 깃털과 말려 올라간 장식 볏·꼬리를 지닌 수탉 또는 물총새 형상으로 묘사되며, 거의 언제나 부리에 물고기를 물고 있거나 발톱으로 물고기 위를 딛고 선 모습으로 조형된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "‘사리마녹(Sarimanok)’은 마라나오어로 ‘옷감·다양한 색채’를 뜻하는 ‘사리(sari)’와 ‘닭·새’를 뜻하는 ‘마녹(manok)’의 합성어이며, 원래 토착 명칭은 ‘파파녹(Papanok)’으로 전해진다.",
            "이슬람 이전 토착 정령 신앙의 토템 조류에서 출발해, 훗날 이슬람 전래 이후 무함마드의 승천 설화에 등장하는 천상의 수탉 도상과 결합하며 마라나오족의 곡선 문양 예술(오키르, Okir)의 정수로 정착했다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "대표적인 설화에서는 라나오의 술탄 딸인 사리(Sari)가 성인식 잔치 날 하늘에서 내려온 거대한 수탉에 이끌려 사라지자, 술탄이 딸을 기리며 그 새의 형상을 나무로 깎아 세웠다고 전한다.",
            "또 다른 전승에서는 달의 여신을 사랑한 젊은이 라자 인다라파트라가 거대한 새의 도움을 받아 달로 올라갔다고 하며, 오늘날까지도 행운·권위·영혼의 인도를 상징하는 길조로 숭상된다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "필리핀 방송국 로고와 국영 행사, 현대 회화·조각에서 필리핀 남부 전통문화를 대표하는 아이콘으로 널리 쓰인다.",
            "동남아시아 신화를 다루는 판타지 작품에서는 하늘과 물의 경계를 오가며 길흉을 알리는 신수로 등장한다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Sarimanok — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Sarimanok"
        },
        {
          "label": "National Museum of the Philippines — Maranao Okir & Sarimanok",
          "url": "https://www.nationalmuseum.gov.ph/"
        },
        {
          "label": "Wikimedia Commons — Mindanao Bangsamoro Islamic Art (Sarimanok)",
          "url": "https://commons.wikimedia.org/wiki/File:Mindanao_Bangsamoro_Islamic_Art_-_24556180573.jpg"
        }
      ]
    },
    "relations": [],
    "no": 340,
    "ready": true,
    "aliases": [
      "파파녹",
      "Papanok"
    ],
    "relatedIds": []
  },
  {
    "id": "jinmenju",
    "nameKo": "인면수",
    "nameEn": "Jinmenju",
    "nameOrig": "Jinmenju / 人面樹",
    "region": "east-asia",
    "regionLabel": "EAST ASIA",
    "caseType": "entity",
    "tags": [
      "중국",
      "일본",
      "식생",
      "괴담"
    ],
    "summary": "중국 명대 백과사전과 일본 에도 시대 요괴 화집에 기록된 괴목. 가지마다 사람 얼굴을 닮은 열매가 달려 말은 못 하고 웃기만 하다가, 지나치게 웃으면 땅에 떨어져 시든다고 전해진다.",
    "culture": [
      "중국",
      "일본"
    ],
    "origin": {
      "firstRecorded": "명대 왕기 《삼재도회(三才圖會)》(1609) · 일본 《화한삼재도회》(1712) · 토리야마 세키엔 《금석화도속백귀》(1781)",
      "culture": "중국(원전) · 일본(에도 요괴 도감 정착)",
      "spread": "중국 명대 지리·박물 백과 → 일본 에도 시대 요괴 판화·괴담",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/jinmenju.webp",
      "epigraph": "웃음이 지나치게 길어지면 꼭지부터 먼저 시든다.",
      "paragraphs": [
        "격리 온실 음향 센서가 사흘째 밤마다 어린아이 웃음소리를 잡아냈다. 출입 기록이 비어 있는 시간대였으나, 아침 순찰에서 수거한 덜 익은 과실 일곱 알에는 눈과 입처럼 패인 주름이 그대로 굳어 있었다.",
        "가지 끝에 마지막으로 남은 열매 하나가 내 앞에서 한참을 마른 소리처럼 흔들리더니, 꼭지가 스스로 끊어지며 바닥으로 떨어졌다."
      ]
    },
    "blue": {
      "image": "media/blue/jinmenju.webp",
      "caption": "토리야마 세키엔(鳥山石燕) 《금석화도속백귀(今昔百鬼拾遺)》(1781)의 〈인면수(人面樹)〉 목판화 — Public Domain",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "중국 명대의 백과사전과 일본 에도 시대의 요괴 도감에 걸쳐 전해지는 사람 얼굴 열매가 열리는 전설의 나무다.",
            "줄기와 잎은 일반 교목과 비슷하나 가지 끝에 사람 두상 모양의 꽃이나 열매가 주렁주렁 매달리며, 소리를 내어 말하지는 못하고 사람을 보면 그저 미소 짓거나 소리 내어 웃는 특징을 지닌다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "한자 표기 ‘인면수(人面樹)’는 말 그대로 ‘사람 얼굴이 열리는 나무’를 뜻하며, 일본어로는 ‘진멘주’ 또는 ‘닌멘주’로 읽는다.",
            "1609년 중국 왕기의 《삼재도회》에 대식국(아라비아·서역)의 기이한 나무로 처음 도해되었고, 1712년 데라지마 료안의 《화한삼재도회》를 거쳐 1781년 토리야마 세키엔의 《금석화도속백귀》에 수록되면서 일본 요괴 도상의 정전으로 굳어졌다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "《삼재도회》와 《금석화도속백귀》의 해설에 따르면, 이 나무의 열매는 말을 걸어도 대답하지 않고 오직 웃기만 하며, 지나치게 오래 웃으면 꼭지가 떨어져 그대로 시들어 버린다고 한다.",
            "일부 학자들은 아라비아 전승의 ‘와크와크 나무(Waqwaq)’ 이야기가 실크로드와 해상 교역을 통해 동아시아로 전해지며 변용된 결과로 추정한다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "일본 괴담 만화와 요괴 사전, 다크 판타지 게임에서 시체나 영혼을 양분으로 삼는 불길한 식생 괴이로 자주 변주된다.",
            "고전 원전의 묘사 자체는 공격성이 없는 기이한 박물지적 존재였으나, 현대 매체에서는 사람을 유혹하거나 공포를 주는 호러 요소가 강화되었다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Jinmenju — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Jinmenju"
        },
        {
          "label": "Wikimedia Commons — SekienNinmenju.jpg (Toriyama Sekien, 1781)",
          "url": "https://commons.wikimedia.org/wiki/File:SekienNinmenju.jpg"
        }
      ]
    },
    "relations": [
      {
        "targetId": "waqwaq",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "명대 《삼재도회》가 인면수를 대식국(아라비아)의 기이한 나무로 기록한 점에서 중세 아랍 와크와크 나무 전승의 영향이 추정된다."
      }
    ],
    "no": 341,
    "ready": true,
    "aliases": [
      "진멘주",
      "닌멘주",
      "Ninmenju"
    ],
    "relatedIds": [
      "waqwaq"
    ]
  },
  {
    "id": "kodama",
    "nameKo": "코다마",
    "nameEn": "Kodama",
    "nameOrig": "Kodama / 木霊",
    "region": "east-asia",
    "regionLabel": "JAPAN",
    "caseType": "entity",
    "tags": [
      "일본",
      "정령",
      "식생"
    ],
    "summary": "일본 신도와 민속 전승에서 오랜 고목에 깃드는 나무의 정령. 산속 메아리의 원인으로 여겨졌으며, 정령이 깃든 나무를 함부로 베면 재앙이 닥친다고 전해진다.",
    "culture": [
      "일본"
    ],
    "origin": {
      "firstRecorded": "《고사기(古事記)》(712) 나무신 쿠쿠노치 · 《화명유취초(和名類聚抄)》(10세기) · 토리야마 세키엔 《화도백귀야행》(1776)",
      "culture": "일본",
      "spread": "일본 전역 산악·신목(神木) 신앙 → 에도 시대 요괴 화집 → 현대 애니메이션",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/kodama.webp",
      "epigraph": "산속에서 돌아온 메아리가 내 목소리가 맞던가.",
      "paragraphs": [
        "금줄이 둘린 고목 앞을 지나며 작업반장이 무전 테스트를 눌렀다. 계곡 건너편에서 돌아온 응답은 자기 목소리였지만, 하지도 않은 하산 지시가 세 박자 늦게 섞여 들어왔다. 그날 밤 같은 구역을 돌던 측량대원 둘이 세 시간째 제자리만 맴돌다 구조됐고, 무전기 녹음에는 마른 나뭇가지가 부딪치는 소리만 남았다."
      ]
    },
    "blue": {
      "image": "media/blue/kodama.webp",
      "caption": "토리야마 세키엔(鳥山石燕) 《화도백귀야행(画図百鬼夜行)》(1776)의 〈코다마(木魅)〉 목판화 — Public Domain",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "일본 고대 신앙과 민속에서 깊은 산속의 오래된 거목에 깃들어 숲의 영력을 지키는 나무 정령(목령)이다.",
            "에도 시대 토리야마 세키엔의 판화에서는 고목 아래 서 있는 노부부 형상으로 그려졌으며, 전승에 따라 투명한 빛이나 노인, 혹은 형태 없는 목소리·메아리 자체로 인식된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "‘코다마(こだま)’는 ‘나무의 혼’을 뜻하는 ‘목령(木霊)’·‘목매(木魅)’로 표기하며, 동시에 산울림(메아리)을 가리키는 단어이기도 하다.",
            "10세기 사전 《화명유취초》에는 나무 정령을 뜻하는 ‘고다마(古多萬)’가 이미 기록되어 있고, 《겐지모노가타리》 등 헤이안 시대 문학에서도 숲속의 신비로운 영적 존재로 자주 언급된다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "옛사람들은 산에서 소리를 질렀을 때 메아리가 돌아오는 현상을 나무에 깃든 코다마가 응답하는 것으로 여겼다.",
            "정령이 깃든 신목에는 금줄(시메나와)을 둘러 경외했으며, 이를 함부로 베면 나무에서 피가 흐르거나 벌목꾼과 마을 전체에 원인 모를 병과 흉사가 닥친다는 금기가 일본 각지에 남아 있다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "미야자키 하야오의 애니메이션 《모노노케 히메》에서 머리를 달그락거리며 흔드는 작고 하얀 인형 같은 숲의 정령으로 시각화되어 전 세계적으로 대중적 이미지가 각인되었다.",
            "게임과 판타지 문학에서도 고목과 생태계의 건강함을 가늠하는 지표 존재로 빈번히 차용된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Kodama (spirit) — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Kodama_(spirit)"
        },
        {
          "label": "Wikimedia Commons — SekienKodama.jpg (Toriyama Sekien, 1776)",
          "url": "https://commons.wikimedia.org/wiki/File:SekienKodama.jpg"
        }
      ]
    },
    "relations": [],
    "no": 342,
    "ready": true,
    "aliases": [
      "고다마",
      "목령",
      "목매"
    ],
    "relatedIds": []
  },
  {
    "id": "vegetable-lamb",
    "nameKo": "타타르의 식물양",
    "nameEn": "Vegetable Lamb of Tartary",
    "nameOrig": "Vegetable Lamb of Tartary / Agnus Scythicus",
    "region": "europe",
    "regionLabel": "EUROPE",
    "caseType": "entity",
    "tags": [
      "유럽",
      "식생",
      "키메라"
    ],
    "summary": "중세와 근세 유럽 박물지에 기록된 중앙아시아의 전설적 식생 괴이. 땅에서 솟은 줄기 끝 꼬투리나 탯줄에 살아 있는 어린 양이 매달려 자라며, 주변 풀을 다 뜯어 먹으면 시들어 죽는다고 전해졌다.",
    "culture": [
      "유럽",
      "중앙아시아"
    ],
    "origin": {
      "firstRecorded": "탈무드 야두아(Yadua) 주석 · 14세기 오도리코·존 맨더빌 여행기 · 1605년 클로드 뒤레 《식물경이지》",
      "culture": "중세·근세 유럽 박물학(중앙아시아·스키타이 전언 기반)",
      "spread": "유라시아 교역로 목화·양치식물 전언 → 16~17세기 유럽 본초서·왕립학회 표본 논쟁",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/vegetable-lamb.webp",
      "epigraph": "줄기가 닿는 반경까지만 살아 있고, 그 너머는 굶는다.",
      "paragraphs": [
        "수장고 이관 목록에 ‘건조 양치식물 뿌리줄기’로 분류된 상자를 열자, 젖은 양털에 덮인 네 발 짐승 형상의 표본이 나왔다. 배 한가운데에는 굵은 목질 줄기가 그대로 박혀 있었다.",
        "임시 보관대 위에 올려 둔 사흘 사이, 줄기 길이와 정확히 같은 반경 안에 놓인 시험용 이끼 화분들만 잎맥까지 남김없이 뜯긴 채 말라붙었다."
      ]
    },
    "blue": {
      "image": "media/blue/vegetable-lamb.webp",
      "caption": "헨리 리(Henry Lee) 《The Vegetable Lamb of Tartary》(1887)에 수록된 〈바로메츠(Barometz)〉 판화 — Public Domain",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "중세 말부터 17세기까지 유럽의 여행기와 본초학 문헌에 실재하는 동식물 중간체(Zoophyte)로 기록된 전설의 생물이다.",
            "박 모양의 열매가 터지며 작은 어린 양이 나오거나, 부드러운 줄기 끝에 배꼽으로 연결된 양 한 마리가 매달려 몸을 숙여 주변 풀을 뜯어 먹는 기묘한 도상으로 널리 그려졌다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "라틴어로는 ‘스키타이의 양(Agnus Scythicus)’, 러시아어 ‘바란(어린 양)’에서 유래한 ‘바로메츠(Barometz)’로도 불렸다.",
            "14세기 프란치스코회 선교사 오도리코와 《존 맨더빌의 여행기》가 동방의 목화나무를 과장해 전하면서 유럽에 퍼졌으며, 실제로는 부드러운 갈색 털로 덮인 아열대 양치식물 금모구척(Cibotium barometz)의 뿌리줄기를 뒤집어 다듬은 표본이 ‘식물양’으로 거래되기도 했다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "1605년 클로드 뒤레와 1629년 존 파킨슨의 저작 등은 이 양이 진짜 피와 살을 지녔으며 늑대만이 유일한 천적이라고 진지하게 기록했다.",
            "줄기가 닿는 반경의 풀을 모두 먹어 치우면 더 이상 먹이를 구하지 못해 식물과 양이 함께 시들어 죽는다는 설정이 대표적이며, 17세기 말 한스 슬론 경이 영국 왕립학회에 실물 양치식물 표본을 검증·보고하면서 신화의 정체가 밝혀졌다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "호르헤 루이스 보르헤스의 《상상동물사전》에 수록되며 문학계에서 기이한 박물지적 상상력의 대표 사례로 재조명되었다.",
            "판타지 게임과 일러스트에서는 면화·양치식물과 양이 결합된 환상 종족이나 연금술 소재로 종종 등장한다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Vegetable Lamb of Tartary — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Vegetable_Lamb_of_Tartary"
        },
        {
          "label": "Henry Lee, The Vegetable Lamb of Tartary (1887) — Project Gutenberg",
          "url": "https://www.gutenberg.org/ebooks/43343"
        },
        {
          "label": "Wikimedia Commons — Vegetable lamb (Lee, 1887)",
          "url": "https://commons.wikimedia.org/wiki/File:Vegetable_lamb_(Lee,_1887).jpg"
        }
      ]
    },
    "relations": [],
    "no": 343,
    "ready": true,
    "aliases": [
      "바로메츠",
      "스키타이의 양",
      "Barometz",
      "Agnus Scythicus"
    ],
    "relatedIds": []
  },
  {
    "id": "dryad",
    "nameKo": "드리아스",
    "nameEn": "Dryad",
    "nameOrig": "Dryad / Δρυάς",
    "region": "greco-roman",
    "regionLabel": "GREECE",
    "caseType": "entity",
    "tags": [
      "그리스",
      "정령",
      "식생"
    ],
    "summary": "그리스 신화에서 참나무를 비롯한 숲의 수목에 깃들어 사는 님프 정령. 특히 하마드리아스는 특정 나무와 생명을 완전히 공유해 나무가 베이면 함께 목숨을 잃는다.",
    "culture": [
      "그리스",
      "로마"
    ],
    "origin": {
      "firstRecorded": "고대 그리스 서사시·호메로스 찬가 · 오비디우스 《변신 이야기》",
      "culture": "고대 그리스",
      "spread": "고대 그리스·로마 신화 → 르네상스·19세기 라파엘전파 회화 → 현대 판타지",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/dryad.webp",
      "epigraph": "참나무에 도끼를 대면 껍질 안쪽에서 피가 돈다.",
      "paragraphs": [
        "보호수 고사 원인을 살피던 산림 감시원이 굵은 참나무 밑동에 패인 도끼 자국을 확인했다. 절단면에서는 송진 대신 붉은 액체와 갈색 머리카락 뭉치가 껍질 틈으로 밀려 나와 있었다.",
        "그 주에 벌목 허가를 내준 담당자는 원인 불명의 심부전으로 쓰러졌고, 감시원이 남긴 현장 사진 속 나무줄기에는 두 팔을 감싼 채 고개를 숙인 윤곽이 남아 있다."
      ]
    },
    "blue": {
      "image": "media/blue/dryad.webp",
      "caption": "에블린 드 모건(Evelyn De Morgan)의 유화 〈드리아스(The Dryad)〉 (1884–1885) — Public Domain",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "고대 그리스 신화에서 참나무(δρῦς)를 비롯한 숲의 나무들에 깃들어 수호하는 여성형 수목 정령(님프)이다.",
            "일반적으로 나뭇잎이나 녹색 천을 두르고 나무줄기에서 몸을 드러내는 우아한 젊은 여인의 모습으로 그려지며, 신들과 달리 불멸이 아니라 나무의 수명과 운명을 함께한다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "그리스어 ‘드리아스(Δρυάς)’는 ‘참나무’를 뜻하는 ‘드리스(δρῦς)’에서 유래했다. 초기에는 참나무 정령만을 가리켰으나 점차 모든 수목 정령을 아우르는 명칭으로 확장되었다.",
            "그중에서도 ‘함께’라는 접두어(ἅμα)가 붙은 ‘하마드리아스(Hamadryad)’는 한 그루의 특정 나무와 육체·생명이 일체화되어 나무를 떠날 수 없는 존재를 가리킨다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "오비디우스의 《변신 이야기》에서 테살리아의 왕 에뤼시크톤이 데메테르의 신성한 참나무를 도끼로 찍자, 나무에서 피가 솟구치며 안에 깃든 드리아스가 비명을 지르고 저주를 내린 뒤 숨을 거둔다.",
            "오르페우스의 아내 에우리디케 역시 전승에 따라 드리아스로 묘사되며, 숲의 나무를 해치는 자에게는 혹독한 응보를, 나무를 보호해 준 이에게는 보답을 내리는 수호 정령으로 전해진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "19세기 낭만주의와 라파엘전파 회화에서 자연과 인간의 경계를 상징하는 서정적 도상으로 즐겨 그려졌다.",
            "현대 판타지 소설과 RPG에서는 숲의 결계를 지키며 식물 마법을 부리는 수목 종족의 전형으로 자리 잡았다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Encyclopaedia Britannica — Dryad",
          "url": "https://www.britannica.com/topic/dryad"
        },
        {
          "label": "Dryad — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Dryad"
        },
        {
          "label": "Wikimedia Commons — Evelyn De Morgan, The Dryad (1884–1885)",
          "url": "https://commons.wikimedia.org/wiki/File:Evelyn_De_Morgan_-_The_Dryad.jpg"
        }
      ]
    },
    "relations": [],
    "no": 344,
    "ready": true,
    "aliases": [
      "드라이어드",
      "하마드리아스",
      "Hamadryad",
      "Dryades"
    ],
    "relatedIds": []
  },
  {
    "id": "barnacle-goose-tree",
    "nameKo": "따개비 거위 나무",
    "nameEn": "Barnacle Goose Tree",
    "nameOrig": "Barnacle Goose Tree / Arbor Anatifera",
    "region": "europe",
    "regionLabel": "EUROPE",
    "caseType": "entity",
    "tags": [
      "유럽",
      "식생",
      "괴조"
    ],
    "summary": "중세 유럽 박물지와 연대기에 기록된 해안의 기이한 나무. 가지에 달린 조개껍데기 모양 열매가 물 위로 떨어지면 그 안에서 어린 기러기가 깨어나 헤엄쳐 나간다고 믿어졌다.",
    "culture": [
      "유럽",
      "영국",
      "아일랜드"
    ],
    "origin": {
      "firstRecorded": "12세기 제럴드 오브 웨일스 《아일랜드 지리지》 · 1552년 뮌스터 《우주지》 · 1597년 존 제라드 《본초서》",
      "culture": "중세·근세 서유럽(영국·아일랜드·독일)",
      "spread": "북대서양 해안 유목(流木)·거북손 관측 → 중세 기독교 박물학·단식 규정 논쟁",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/barnacle-goose-tree.webp",
      "epigraph": "조개껍데기 속에서 깃털 달린 것이 깨어난다.",
      "paragraphs": [
        "폭풍 뒤 방파제에 떠밀려 온 고목 가지마다 흰 조개껍데기가 수십 개씩 매달려 있었다.",
        "생태 조사원이 표본을 떼어 내려고 껍질 하나를 벌리자, 안에서 젖은 솜털과 물갈퀴를 단 어린 새가 꿈틀거리며 수면으로 떨어졌다.",
        "회수한 껍질은 성분 분석 결과 패류도 식물도 아닌 미분류 각질로 기재됐고, 만조 뒤 고목은 자취를 감췄다."
      ]
    },
    "blue": {
      "image": "media/blue/barnacle-goose-tree.webp",
      "caption": "존 제라드(John Gerard) 《본초서》(1597) 계통의 〈거위 나무(The Goose Tree)〉 목판화 복각 — Public Domain",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "중세부터 근세 초까지 서유럽에서 흰뺨기러기(Barnacle goose)가 어미 알이 아니라 해안 나무의 열매나 조개껍데기에서 태어난다고 믿었던 전설 속 식생 괴이다.",
            "고전 목판화에서는 물가에 자란 나무의 가지 끝에 껍데기 모양의 꼬투리가 매달려 있고, 껍질이 벌어지며 부리와 날개가 돋은 어린 새들이 수면으로 떨어져 헤엄치는 모습으로 그려진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "라틴어 문헌에서는 ‘오리를 낳는 나무’라는 뜻의 ‘아르보르 아나티페라(Arbor Anatifera)’로 기록되었다.",
            "실제로 흰뺨기러기는 북극권에서 번식한 뒤 겨울에만 서유럽에 나타나므로 중세인들은 둥지와 알을 본 적이 없었고, 바다에 떠밀려 온 유목(流木)에 다닥다닥 붙어 흔들리는 조개따개비(거북손)의 촉수를 새의 깃털로 오인하면서 이 신화가 생겨났다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "12세기 제럴드 오브 웨일스는 《아일랜드 지리지》에서 나무와 조개에서 자란 새는 ‘살과 피에서 태어난 육류’가 아니라는 이유로 성직자들이 사순절 단식 기간에도 먹었다고 기록했으며, 1215년 제4차 라테라노 공의회에서 이를 금지하는 논쟁까지 벌어졌다.",
            "1552년 세바스티안 뮌스터의 《우주지》와 1597년 존 제라드의 《본초서》까지도 목격담과 정교한 판화를 실어 실재를 주장했으나, 16세기 말 네덜란드 북극 탐험대가 북극 섬에서 흰뺨기러기 둥지와 알을 직접 확인하며 전설은 막을 내렸다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "오늘날에도 영어권에서 흰뺨기러기를 ‘바너클 구스(Barnacle goose)’, 거북손류를 ‘구스 바너클(Goose barnacle)’이라 부르며 중세 신화의 흔적이 생물학 명칭에 그대로 남아 있다.",
            "박물학사와 상상동물 도감에서는 ‘타타르의 식물양’과 함께 중세 유럽의 동식물 경계 상상력을 대표하는 쌍벽으로 꼽힌다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Barnacle goose myth — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Barnacle_goose_myth"
        },
        {
          "label": "Encyclopaedia Britannica — Barnacle goose",
          "url": "https://www.britannica.com/animal/barnacle-goose"
        },
        {
          "label": "Wikimedia Commons — PSM V04 D585 The goose tree",
          "url": "https://commons.wikimedia.org/wiki/File:PSM_V04_D585_The_goose_tree.jpg"
        }
      ]
    },
    "relations": [],
    "no": 345,
    "ready": true,
    "aliases": [
      "거위 나무",
      "거위나무",
      "아르보르 아나티페라",
      "Goose Tree",
      "Arbor Anatifera"
    ],
    "relatedIds": []
  },
  {
    "id": "shango",
    "nameKo": "샹고",
    "nameEn": "Shango",
    "nameOrig": "Shango / Ṣàngó",
    "region": "africa",
    "regionLabel": "WEST AFRICA",
    "caseType": "entity",
    "tags": [
      "아프리카",
      "신격"
    ],
    "summary": "요루바 신화에서 천둥과 번개, 불과 정의를 다스리는 오리샤(Orisha) 신격. 신격화된 오요 제국의 왕으로 전해지며 양날 도끼(오셰 샹고)와 벼락돌을 상징으로 지닌다.",
    "culture": [
      "요루바",
      "서아프리카",
      "아프로-아메리카"
    ],
    "origin": {
      "firstRecorded": "요루바 구전 왕조 신화 · 19세기 오셰 샹고(Oshé Shango) 목조 의례 유물",
      "culture": "나이지리아 요루바족(오요 제국)",
      "spread": "서아프리카 요루바 신앙 → 쿠바 산테리아·브라질 칸돔블레·트리니다드 오리샤 신앙",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/shango.webp",
      "epigraph": "거짓 맹세 위에는 마른하늘에서도 불이 떨어진다.",
      "paragraphs": [
        "구름 한 점 없던 오후, 폐공장 지붕 한가운데로 마른번개가 꽂혔다. 화재 감식반은 잿더미에서 녹아내린 도난 장부와 함께 양날 도끼 모양으로 갈라진 검은 벼락돌 하나를 수거했다. 진화용 소방수가 닿자마자 그 돌 주변 물만 다시 끓어올랐으나, 조사서는 단순 낙뢰 화재로 종결됐다."
      ]
    },
    "blue": {
      "image": "media/blue/shango.webp",
      "caption": "나이지리아 요루바족 〈오셰 샹고(Oshé Shango)〉 의례 지팡이 (리버풀 월드 뮤지엄 소장) — CC BY-SA 3.0",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "서아프리카 요루바(Yoruba) 종교에서 천둥·번개·불·춤·정의의 심판을 관장하는 대표적 오리샤(Orisha) 신격이다.",
            "도상에서는 머리 위에 양날 도끼(오셰 샹고)를 이고 있는 형상으로 표현되며, 붉은색과 흰색 구슬·북소리·벼락돌(에둔 아라, edun ara)이 그의 임재를 상징한다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "요루바 구전 역사에 따르면 샹고는 본래 오요(Oyo) 제국의 제3대 또는 제4대 왕(알라핀)으로 실존했던 호전적이고 강력한 통치자였다.",
            "생전 번개를 불러내는 주술을 다루다 비극적 최후를 맞은 뒤 신격화되었으며, 대서양 노예무역을 거쳐 쿠바 산테리아와 브라질 칸돔블레에서도 핵심 신격으로 숭배된다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "전승에서 샹고는 거짓말쟁이와 도둑, 맹세를 어긴 자에게 하늘에서 벼락돌을 던져 응징하는 준엄한 심판자로 묘사된다.",
            "번개가 떨어진 자리에서 발견되는 신석기 시대 마제석기를 샹고가 던진 벼락돌(에둔 아라)로 여겨 신단에 모시며, 동시에 쌍둥이의 수호자이자 생명력과 풍요를 주는 신격으로도 기린다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "아프리카계 디아스포라 문학과 현대 판타지·그래픽노블에서 번개와 북소리를 다루는 카리스마 넘치는 전사 신으로 자주 등장한다.",
            "비교신화학에서는 북유럽의 토르, 그리스의 제우스와 함께 세계 각지의 뇌신(雷神) 원형을 비교할 때 빠지지 않는 사례로 다뤄진다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Encyclopaedia Britannica — Shango",
          "url": "https://www.britannica.com/topic/Shango"
        },
        {
          "label": "Shango — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Shango"
        },
        {
          "label": "Wikimedia Commons — Shango staff, World Museum Liverpool",
          "url": "https://commons.wikimedia.org/wiki/File:Shango_staff,_oshe_Shango,_World_Museum_Liverpool.JPG"
        }
      ]
    },
    "relations": [],
    "no": 346,
    "ready": true,
    "aliases": [
      "산고",
      "창고",
      "Sango",
      "Changó"
    ],
    "relatedIds": []
  },
  {
    "id": "chi-wara",
    "nameKo": "치와라",
    "nameEn": "Chi Wara",
    "nameOrig": "Chi Wara / Ci Wara",
    "region": "africa",
    "regionLabel": "WEST AFRICA",
    "caseType": "entity",
    "tags": [
      "아프리카",
      "정령",
      "키메라"
    ],
    "summary": "말리 밤바라족 신화에서 인류에게 농사법을 가르친 농경 정령. 영양의 긴 뿔과 천산갑·땅돼지의 속성이 결합된 모습으로, 언제나 암수 한 쌍의 의례 가면으로 표현된다.",
    "culture": [
      "밤바라족",
      "서아프리카"
    ],
    "origin": {
      "firstRecorded": "말리 밤바라족 구전 신화 · 19~20세기 목조 치와라(Ci Wara) 머리장식 유물",
      "culture": "말리 밤바라족(Bamana)",
      "spread": "서아프리카 말리 세구·니제르강 유역 농경 의례 → 세계 박물관 아프리카 미술 대표 도상",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/chi-wara.webp",
      "epigraph": "뿔로 대지를 긁는 자의 발끝에서 이랑이 열린다.",
      "paragraphs": [
        "가뭄으로 버려진 경작지 위성 사진에 밤사이 곧게 파인 이랑 열두 줄이 새로 잡혔다. 트랙터 진입 흔적은 없었고, 흙 위에는 나란히 이어진 발굽 자국 두 줄과 뿔 끝으로 깊게 긁고 지나간 흔적만 남아 있었다.",
        "측량팀이 흙 시료를 떠 간 주에 그 구획에서만 비 없이 싹이 올라왔다."
      ]
    },
    "blue": {
      "image": "media/blue/chi-wara.webp",
      "caption": "말리 밤바라족 〈치와라(Chi Wara)〉 목조 머리장식 (브루클린 박물관 소장) — CC BY 3.0",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "서아프리카 말리의 밤바라족(Bamana) 전승에서 인간에게 땅을 일구고 곡식을 기르는 법을 전해 준 반인반수 농경 정령이다.",
            "조각 도상에서는 태양을 상징하는 길고 곡선미 있는 영양의 뿔과 갈기, 땅을 파는 땅돼지·천산갑의 신체 특징을 결합한 세장한 목조 머리장식으로 표현되며, 반드시 수컷과 새끼를 업은 암컷 한 쌍으로 짝을 이룬다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "밤바라어로 ‘치(ci)’는 ‘노동·경작’을, ‘와라(wara)’는 ‘야생 짐승’을 뜻해, ‘농사짓는 야수’ 또는 ‘노동의 영수’라는 의미를 지닌다.",
            "실제 의례에서는 파종기와 수확기에 청년들이 나무로 깎은 치와라 머리장식을 쓰고 라피아 섬유로 몸을 덮은 채, 지팡이로 땅을 긁으며 영양처럼 도약하는 춤을 춘다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "신화에 따르면 치와라는 하늘의 여신 무소 코로니(Muso Koroni)와 대지의 뱀 사이에서 태어난 존재로, 날카로운 발톱과 뿔로 메마른 땅을 갈아엎어 잡초를 곡식으로 바꾸는 법을 인간에게 가르쳤다.",
            "그러나 인간들이 풍요에 취해 곡식을 낭비하고 교만해지자 치와라는 땅속으로 모습을 감추었으며, 밤바라족은 그의 영을 기리고 풍년을 기원하기 위해 치와라 가면을 깎아 의례를 이어 갔다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "유려한 기하학적 뿔과 투각 조형미 덕분에 20세기 초 유럽 모더니즘 조각가들에게 큰 영감을 주었으며, 아프리카 전통 예술을 대표하는 상징 중 하나로 꼽힌다.",
            "현대 판타지 세계관에서는 대지와 수확을 관장하는 뿔 달린 정령의 원형으로 참조된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Encyclopaedia Britannica — Chi Wara",
          "url": "https://www.britannica.com/art/chi-wara"
        },
        {
          "label": "Chiwara — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Chiwara"
        },
        {
          "label": "Wikimedia Commons — Brooklyn Museum 1989.51.13 Chi Wara Headdress",
          "url": "https://commons.wikimedia.org/wiki/File:Brooklyn_Museum_1989.51.13_Chi_Wara_Headdress.jpg"
        }
      ]
    },
    "relations": [],
    "no": 347,
    "ready": true,
    "aliases": [
      "시와라",
      "Ci Wara",
      "Chiwara"
    ],
    "relatedIds": []
  },
  {
    "id": "pele",
    "nameKo": "펠레",
    "nameEn": "Pele",
    "nameOrig": "Pele / Pelehonuamea",
    "region": "oceania",
    "regionLabel": "HAWAII",
    "caseType": "entity",
    "tags": [
      "오세아니아",
      "신격",
      "변신"
    ],
    "summary": "하와이 신화에서 화산과 용암, 불, 번개를 다스리는 여신. 킬라우에아 화산의 할레마우마우 분화구에 거주하며 젊은 여인이나 흰머리 노파로 변신해 인간을 시험한다고 전해진다.",
    "culture": [
      "하와이",
      "폴리네시아",
      "오세아니아"
    ],
    "origin": {
      "firstRecorded": "하와이 구전 찬가(멜레)·훌라 전승 · 19세기 선교사·지질학자 채록 기록",
      "culture": "하와이 원주민(폴리네시아)",
      "spread": "하와이 제도 화산 신앙·훌라 의례 → 현대 하와이 민속·화산학 용어",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/pele.webp",
      "epigraph": "검은 돌을 품고 떠난 길은 끝내 돌아오게 되어 있다.",
      "paragraphs": [
        "화산 국립공원 안내소로 발신인 없는 소포가 주마다 대여섯 건씩 도착한다. 상자 안에는 검은 현무암 조각과 함께 “가져간 뒤로 집안에 불이 끊이지 않는다”는 짧은 사과 메모가 들어 있다.",
        "분류 담당자는 돌을 바구니에 털어 넣으며, 상자 틈에 엉긴 가느다란 유리질 황금 실오라기만 핀셋으로 골라냈다."
      ]
    },
    "blue": {
      "image": "media/blue/pele.webp",
      "caption": "데이비드 하워드 히치콕(David Howard Hitchcock)의 유화 〈펠레(Pele)〉 (1929년경) — Public Domain",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "하와이 신화에서 화산과 불, 번개, 바람을 관장하며 용암으로 하와이 제도의 섬들을 빚어낸 창조이자 파괴의 여신이다.",
            "분출하는 용암 속에서 긴 머리카락을 휘날리는 여인의 모습으로 묘사되며, 일상에서는 아름다운 젊은 여성이나 흰머리 노파, 때로는 흰 개를 데리고 걷는 나그네로 변신해 나타난다고 믿어진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "정식 신명 중 하나인 ‘펠레호누아메아(Pelehonuamea)’는 ‘신성한 대지를 빚는 펠레’를 뜻하며, 하와이어 ‘펠레(pele)’ 자체가 용암과 화산을 가리킨다.",
            "전승에 따르면 펠레는 남쪽의 신화적 고향 카히키(Kahiki)에서 카누를 타고 항해해 카우아이섬부터 오아후·마우이를 거쳐 마침내 하와이섬의 킬라우에아 화산에 정착했다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "바다의 여신인 언니 나마카(Nāmaka)와의 격렬한 대립, 눈의 여신 폴리아후(Poliʻahu)와의 썰매 경주, 그리고 동생 히이아카(Hiʻiaka)와 관련된 사랑과 질투의 서사가 훌라(Hula) 찬가로 전해진다.",
            "현대 하와이에서도 화산 지대의 용암석이나 검은 모래를 함부로 가져가면 불운이 닥친다는 ‘펠레의 저주’가 널리 알려져 있으며, 실제로 국립공원으로 반송되는 돌 소포가 끊이지 않는다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "실제 화산학에서도 용암 방울이 바람에 가늘게 늘어나 굳은 유리질 섬유를 ‘펠레의 머리카락(Pele's hair)’, 눈물방울 모양 용암 입자를 ‘펠레의 눈물(Pele's tears)’이라 공식 명명했다.",
            "게임과 애니메이션에서는 화산과 열정을 상징하는 대표적인 폴리네시아 여신으로 빈번히 등장한다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Encyclopaedia Britannica — Pele",
          "url": "https://www.britannica.com/topic/Pele-Hawaiian-deity"
        },
        {
          "label": "Pele (deity) — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Pele_(deity)"
        },
        {
          "label": "Wikimedia Commons — 'Pele' by D. Howard Hitchcock, c. 1929",
          "url": "https://commons.wikimedia.org/wiki/File:%27Pele%27_by_D._Howard_Hitchcock,_c._1929.jpg"
        }
      ]
    },
    "relations": [],
    "no": 348,
    "ready": true,
    "aliases": [
      "마담 펠레",
      "펠레호누아메아",
      "Pelehonuamea"
    ],
    "relatedIds": []
  },
  {
    "id": "tangaroa",
    "nameKo": "탕가로아",
    "nameEn": "Tangaroa",
    "nameOrig": "Tangaroa / Taʻaroa",
    "region": "oceania",
    "regionLabel": "POLYNESIA",
    "caseType": "entity",
    "tags": [
      "오세아니아",
      "신격",
      "수생"
    ],
    "summary": "폴리네시아 전역에서 바다와 어류, 나아가 우주 창조를 관장하는 최고위 신격. 지역에 따라 타아로아·카날로아 등으로 불리며, 수많은 작은 신들을 몸 표면과 빈 등판 안에 품은 루루투섬 목조 신상으로 유명하다.",
    "culture": [
      "폴리네시아",
      "마오리",
      "오세아니아"
    ],
    "origin": {
      "firstRecorded": "폴리네시아 구전 창세 신화 · 16~17세기 루루투섬 목조 신상(대영박물관 소장)",
      "culture": "폴리네시아(타히티·오스트랄 제도·마오리·하와이)",
      "spread": "중앙 폴리네시아 창조신 타아로아 → 뉴질랜드 마오리(탕가로아)·하와이(카날로아)",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/tangaroa.webp",
      "epigraph": "비어 있는 등 안쪽에서 바다의 이름들이 자라난다.",
      "paragraphs": [
        "보존실 X선 촬영 중, 오래된 목조 신상의 텅 빈 등판 안쪽에서 목록에 없는 작은 인형 스물넷이 잡혔다.",
        "표면에 돋아난 미세한 돌기들마다 염분이 배어 나와 있었고, 제습기를 최대치로 돌려도 진열장 바닥에는 얇은 바닷물 자국이 고였다.",
        "촬영 직후 등판 덮개는 봉인됐으나, 다음 점검 때 안쪽 개수는 스물여섯으로 늘어 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/tangaroa.webp",
      "caption": "폴리네시아 루루투섬 〈아아(A'a) / 타아로아〉 목조 신상 (16~17세기, 대영박물관 소장) — CC BY 2.0",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "태평양 폴리네시아 신화 전반에서 대양과 바다 생물, 혹은 세계 자체를 낳은 최고 창조신으로 숭배되는 핵심 신격이다.",
            "오스트랄 제도 루루투섬에서 전해진 대표 목조 신상은 높이 1.17미터의 인체 표면 곳곳에 약 30개의 작은 신들이 돋아나 있고, 탈착 가능한 등판 안쪽이 비어 있어 그 안에 수많은 소형 신상을 품고 있던 독창적 구조로 알려져 있다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "폴리네시아 제언어에 걸쳐 뉴질랜드 마오리에서는 ‘탕가로아(Tangaroa)’, 타히티·소시에테 제도에서는 ‘타아로아(Taʻaroa)’, 사모아에서는 ‘타갈로아(Tagaloa)’, 하와이에서는 ‘카날로아(Kanaloa)’로 분화되었다.",
            "대영박물관에 소장된 루루투섬의 목조 신상 ‘아아(A'a)’는 1821년 런던선교회에 인도될 당시 몸체 안쪽에서 24개의 작은 신상이 발견되었으며, 19세기 기록에서는 타아로아와 동일시되기도 했다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "타히티 창세 신화에서 타아로아는 태초에 껍질(루미아) 속에 홀로 존재하다가 껍질을 깨고 나와 스스로의 몸과 껍질로 하늘과 바다, 대지를 빚어냈다.",
            "마오리 신화에서는 하늘 아버지 랑기누이와 대지 어머니 파파투아누쿠의 아들 중 하나로, 바다와 물고기·파충류의 주인이 되어 숲의 신 타네와 영원한 대립을 이어 간다고 전해진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "루루투섬의 목조 신상은 헨리 무어와 파블로 피카소 등 20세기 서구 거장들이 극찬하며 현대 조각사에 깊은 인상을 남겼다.",
            "대양을 무대로 한 현대 소설과 게임에서는 파도와 심해, 항해를 다스리는 폴리네시아 바다 신의 원형으로 자주 등장한다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Encyclopaedia Britannica — Tangaroa",
          "url": "https://www.britannica.com/topic/Tangaroa"
        },
        {
          "label": "Tangaroa — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Tangaroa"
        },
        {
          "label": "Wikimedia Commons — Wooden figure of A'a, British Museum",
          "url": "https://commons.wikimedia.org/wiki/File:Wooden_figure_of_A%27a_British_Museum_(2082156178).jpg"
        }
      ]
    },
    "relations": [],
    "no": 349,
    "ready": true,
    "aliases": [
      "타아로아",
      "카날로아",
      "아아",
      "Taaroa",
      "Kanaloa",
      "Tagaloa"
    ],
    "relatedIds": []
  },
  {
    "id": "phra-mae-thorani",
    "nameKo": "프라 매 토라니",
    "nameEn": "Phra Mae Thorani",
    "nameOrig": "Phra Mae Thorani / พระแม่ธรณี",
    "region": "southeast-asia",
    "regionLabel": "SOUTHEAST ASIA",
    "caseType": "entity",
    "tags": [
      "동남아",
      "신격",
      "수생"
    ],
    "summary": "태국·캄보디아·라오스·미얀마의 상좌부 불교와 민속에서 숭배되는 대지의 여신. 긴 머리카락을 비틀어 짜내어 거대한 홍수를 일으켜 악마 마라의 군대를 쓸어버린 일화로 널리 알려졌다.",
    "culture": [
      "태국",
      "캄보디아",
      "라오스",
      "동남아"
    ],
    "origin": {
      "firstRecorded": "동남아 상좌부 불교 전승(《파타마삼보디》 등) · 아유타야·앙코르 시기 사원 벽화 및 청동상",
      "culture": "동남아 상좌부 불교권(태국·캄보디아·라오스·미얀마)",
      "spread": "인도 대지 여신 프리티비·바순다라 계통 → 동남아 독자 도상(머리카락 짜는 여신) 정착",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/phra-mae-thorani.webp",
      "epigraph": "젖은 머리칼을 비틀어 짜면 대지가 먼저 증언한다.",
      "paragraphs": [
        "폐사원 법당에 침입해 불단 아래를 파헤치던 절도범 둘이 원인 불명의 급류에 휩쓸려 밖으로 밀려났다. 반경 수 킬로미터에 강우 기록은 없었으나, 법당 바닥은 무릎 높이까지 맑은 물이 차올랐다가 문턱 앞에서 선을 그은 듯 멎어 있었다. 출동 경찰은 배수관 파열로 종결하며 불단 옆에 엉긴 젖은 긴 머리카락 뭉치만 폐기했다."
      ]
    },
    "blue": {
      "image": "media/blue/phra-mae-thorani.webp",
      "caption": "방콕 국립박물관 소장 〈프라 매 토라니(Phra Mae Thorani)〉 청동상 — CC BY-SA 3.0",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "태국·캄보디아·라오스·미얀마 등 동남아시아 상좌부 불교권 전역에서 대지와 공덕의 증인으로 숭배되는 여신이다.",
            "사원 벽화와 조각에서는 아름다운 젊은 여인이 무릎을 꿇거나 선 자세로 허리까지 내려오는 긴 검은 머리카락을 두 손으로 비틀어 짜내고, 그 끝에서 거센 물줄기가 쏟아져 나오는 독특한 도상으로 묘사된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "‘프라 매 토라니(Phra Mae Thorani)’는 태국어로 ‘성스러운 대지의 어머니’를 뜻하며, ‘토라니’는 ‘대지·지탱하는 자’를 의미하는 산스크리트어·팔리어 ‘다라니(Dharaṇī)’에서 유래했다.",
            "고대 인도의 대지 여신 프리티비(Prithvi)와 불교의 견뢰지신(堅牢地神)에서 출발했으나, 긴 머리카락을 짜 홍수를 일으키는 극적인 도상은 인도 본토가 아니라 동남아시아에서 독자적으로 발전·확립되었다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "보리수 아래에서 깨달음을 얻으려던 붓다를 악마 마라(Māra)와 마군이 위협하자, 붓다는 오른손으로 땅을 짚어(항마촉지인) 대지를 증인으로 불렀다.",
            "이때 땅에서 솟아오른 프라 매 토라니가 붓다가 전생에 공덕을 쌓으며 땅에 부어 온 정화수(관수 의례의 물)를 머리카락에 머금고 있다가 힘껏 짜내자, 거대한 홍수가 쏟아져 마라의 군대를 모두 휩쓸어 버렸다고 전해진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "오늘날에도 태국과 캄보디아의 사원 분수, 도시 광장 기념비, 수자원 기관의 상징 문장으로 널리 조성되어 있다.",
            "동남아시아를 배경으로 한 현대 작품에서는 대지와 물의 정화를 동시에 상징하는 수호 여신으로 재해석된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Phra Mae Thorani — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Phra_Mae_Thorani"
        },
        {
          "label": "Wikimedia Commons — Phra Mae Thorani bronze statuette, Bangkok National Museum",
          "url": "https://commons.wikimedia.org/wiki/File:Phra_Mae_Thorani_815.jpg"
        }
      ]
    },
    "relations": [],
    "no": 350,
    "ready": true,
    "aliases": [
      "토라니",
      "다라니",
      "Preah Mae Thorani",
      "Nang Thorani"
    ],
    "relatedIds": []
  },
  {
    "id": "suvannamaccha",
    "nameKo": "수완나맛차",
    "nameEn": "Suvannamaccha",
    "nameOrig": "Suvannamaccha / สุพรรณมัจฉา",
    "region": "southeast-asia",
    "regionLabel": "SOUTHEAST ASIA",
    "caseType": "entity",
    "tags": [
      "동남아",
      "수생",
      "정령"
    ],
    "summary": "태국 《라마키엔》과 캄보디아 《레암케르》에 등장하는 황금 인어 공주. 악마왕 토사칸의 딸로, 원숭이 군대가 바다에 쌓은 돌다리의 돌을 물고기 떼와 함께 밤마다 몰래 치우는 일화로 유명하다.",
    "culture": [
      "태국",
      "캄보디아",
      "동남아"
    ],
    "origin": {
      "firstRecorded": "태국 서사시 《라마키엔(Ramakien)》 · 캄보디아 《레암케르(Reamker)》 · 방콕 왓 프라깨우 회랑 벽화",
      "culture": "태국·캄보디아(동남아 라마야나 전통)",
      "spread": "인도 《라마야나》의 동남아 토착화 → 태국·캄보디아·라오스 궁정 무극(콘)·사원 벽화·민간 부적",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/suvannamaccha.webp",
      "epigraph": "물밑에 쌓은 돌은 밤이 지나면 제자리에 남지 않는다.",
      "paragraphs": [
        "방파제 기초 공사가 사흘째 제자리걸음이다. 낮에 바지선으로 쏟아부은 사석 수십 톤이 새벽만 되면 감쪽같이 해저 바깥쪽으로 밀려나 있었다.",
        "잠수 점검을 마친 현장 소장은 조류 탓이라 적었지만, 수중 카메라 영상 끝부분에는 금빛 비늘 꼬리를 흔들며 돌을 떠미는 여인의 등 뒤로 물고기 떼가 일제히 흩어지는 장면이 남아 있다."
      ]
    },
    "blue": {
      "image": "media/blue/suvannamaccha.webp",
      "caption": "방콕 왓 프라깨우 회랑의 《라마키엔》 벽화 〈하누만과 수완나맛차〉 — CC BY 2.0",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "태국의 국민 서사시 《라마키엔》과 캄보디아의 《레암케르》에 등장하는 황금빛 인어 공주이자 바다 생물들의 우두머리다.",
            "벽화와 전통 가면극에서는 황금 장신구와 뾰족한 왕관을 쓴 아름다운 여인의 상반신에, 찬란한 금빛 비늘과 지느러미가 달린 물고기 하반신을 지닌 모습으로 그려진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "이름 ‘수완나맛차(Suvannamaccha)’는 산스크리트어·팔리어로 ‘황금’을 뜻하는 ‘수바르나(suvarṇa)’와 ‘물고기’를 뜻하는 ‘마트스야(matsya)’가 합쳐져 ‘황금 물고기’라는 의미를 지닌다.",
            "원전인 인도 발미키의 《라마야나》에는 없는 인물로, 동남아시아로 서사시가 전래되어 현지 해양 민속과 결합하면서 탄생한 독자적 캐릭터다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "랑카섬을 정복하기 위해 하누만과 원숭이 군대가 바다에 돌을 던져 다리를 놓기 시작하자, 랑카의 왕 토사칸(라바나)은 딸 수완나맛차에게 다리 건설을 방해하라고 명한다.",
            "수완나맛차는 물고기 떼를 이끌고 밤마다 바닷속으로 던져진 돌들을 모두 멀리 옮겨 놓았으나, 물속으로 뛰어든 하누만에게 붙잡힌 뒤 마음을 돌려 돌을 되돌려 놓아 주었고 훗날 두 사람 사이에서 반인반어 영웅 맛차누(Macchanu)가 태어난다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "태국 민간 신앙에서는 상점과 배에 수완나맛차 그림이나 깃발을 걸어 두면 행운과 풍요, 순조로운 항해를 가져다준다고 여긴다.",
            "현대 동남아 대중문화와 판타지 게임에서는 서양의 세이렌·인어와 구분되는 동남아 고유의 황금 인어 도상으로 널리 소개된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Suvannamaccha — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Suvannamaccha"
        },
        {
          "label": "Wikimedia Commons — Ramakien Mural of Suvannamaccha, Wat Phra Kaew",
          "url": "https://commons.wikimedia.org/wiki/File:072_Ramakien_Murals_(9150815520).jpg"
        }
      ]
    },
    "relations": [],
    "no": 351,
    "ready": true,
    "aliases": [
      "수판나맛차",
      "Suphannamatcha"
    ],
    "relatedIds": []
  },
  {
    "id": "waqwaq",
    "nameKo": "와크와크 나무",
    "nameEn": "Waqwaq Tree",
    "nameOrig": "Waqwaq Tree / شجرة الواق واق",
    "region": "middle-east",
    "regionLabel": "MIDDLE EAST",
    "caseType": "entity",
    "tags": [
      "중동",
      "식생",
      "괴담"
    ],
    "summary": "중세 아랍과 페르시아 지리지·《천일야화》에 등장하는 전설의 섬 와크와크에 자라는 괴목. 가지 끝에 사람이나 짐승의 형상이 열매처럼 매달려 동틀 녘 ‘와크, 와크’ 하고 울다 떨어져 시든다고 전해진다.",
    "culture": [
      "아랍",
      "페르시아",
      "이슬람권"
    ],
    "origin": {
      "firstRecorded": "9~10세기 이븐 후르다드비·알마수디 지리지 · 14세기 《경이의 서(Kitab al-Bulhan)》 · 《천일야화》",
      "culture": "중세 아랍·페르시아 이슬람 문헌",
      "spread": "중세 이슬람 지리지·세밀화 → 인도 무굴·데칸 회화 → 동아시아 《삼재도회》 인면수 전승에 영향 추정",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/waqwaq.webp",
      "epigraph": "동틀 녘 가지 끝에서 제 이름을 부르는 열매가 떨어진다.",
      "paragraphs": [
        "검역 온실에 반입된 미확인 묘목에서 해 뜰 무렵마다 두 음절의 쉰 울음소리가 녹음됐다. 출입문이 잠긴 상태였고, 가지 끝에는 사람 두상과 짐승 주둥이를 닮은 주먹만 한 열매가 매달려 있었다.",
        "소리가 멎은 직후 열매 세 알이 바닥으로 떨어지며 껍질이 검게 오그라들었고, 음향 분석실은 녹음 파일을 조류 혼입으로 분류했다."
      ]
    },
    "blue": {
      "image": "media/blue/waqwaq.webp",
      "caption": "17세기 초 골콘다(Golconda) 세밀화 〈와크와크 섬의 나무〉 (베를린 이슬람미술관 소장) — Public Domain",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "중세 아랍과 페르시아의 지리지, 《천일야화》, 《샤나메》 등에 기록된 전설의 땅 ‘알와크와크(al-Wāqwāq)’에 자라는 기이한 나무다.",
            "이슬람 세밀화와 페르시아·데칸 회화에서는 뒤엉킨 나뭇가지 끝마다 여인의 몸이나 사람 얼굴, 그리고 온갖 짐승의 머리가 꽃과 열매처럼 주렁주렁 피어나는 화려하고 기괴한 도상으로 그려진다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "‘와크와크(Waqwaq)’라는 이름은 이 나무의 열매가 바람에 흔들리거나 익어 떨어질 때 내는 울음소리 “와크, 와크”에서 유래했다고 전해진다.",
            "중세 아랍 지리학자들은 와크와크를 인도양 동쪽 끝(동남아·일본·마다가스카르 등 설이 분분함)에 위치한 미지의 군도로 비정했으며, 실제로는 중국·일본·동남아 해상 교역로에서 들려온 이국적 풍문이 결합된 지리적 상상물로 분석된다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "14세기 《경이의 서》와 《천일야화》의 〈바스라의 하산〉 이야기 등에 따르면, 이 나무에는 머리카락이 가지에 매달린 여인이나 짐승 모양의 열매가 열려 해가 뜰 때 “와크, 와크” 하고 외친다.",
            "열매가 가지에서 떨어지면 하루를 넘기지 못하고 시들어 죽으며, 페르시아 서사시 《샤나메》에서는 알렉산드로스 대왕(이스칸다르)이 세상의 끝에서 이 말하는 나무로부터 자신의 죽음을 예언받는 장면으로 등장한다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "동아시아 《삼재도회》와 에도 시대 《금석화도속백귀》에 실린 ‘인면수(人面樹)’ 전승의 원류 중 하나로 자주 비교된다.",
            "현대 판타지와 일러스트에서는 중동·페르시아 세밀화 특유의 아라베스크 식생 괴이 도상으로 재조명되고 있다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Al-Wakwak — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Al-Wakwak"
        },
        {
          "label": "Wikimedia Commons — Tree on the Island of Waqwaq, Golconda (17th c.)",
          "url": "https://commons.wikimedia.org/wiki/File:Tree_on_the_Island_of_Waqwaq._Golconda,_early_17th_century_Ink,_opaque_watercolor,_and_gold_on_paper_Museum_f%C3%BCr_Islamische_Kunst,_Staatliche_Museen_zu_Berlin.Crop.jpg"
        }
      ]
    },
    "relations": [
      {
        "targetId": "jinmenju",
        "type": "influenced_by",
        "confidence": "probable",
        "note": "중세 아랍의 와크와크 나무 전승이 해상·실크로드 교역을 통해 명대 《삼재도회》의 대식국 인면수 기록에 영향을 준 것으로 추정된다."
      }
    ],
    "no": 352,
    "ready": true,
    "aliases": [
      "와크와크",
      "알와크와크",
      "Waqwaq",
      "Al-Wakwak"
    ],
    "relatedIds": [
      "jinmenju"
    ]
  },
  {
    "id": "green-man",
    "nameKo": "그린 맨",
    "nameEn": "Green Man",
    "nameOrig": "Green Man / Foliate Head",
    "region": "europe",
    "regionLabel": "EUROPE",
    "caseType": "entity",
    "tags": [
      "유럽",
      "정령",
      "식생"
    ],
    "summary": "중세 유럽 성당과 수도원의 석조 조각에 널리 나타나는 잎사귀 얼굴 도상. 사람의 얼굴이 나뭇잎으로 덮여 있거나 입과 콧구멍에서 덩굴과 가지가 뿜어져 나오는 모습으로, 숲의 재생과 자연령을 상징한다.",
    "culture": [
      "영국",
      "서유럽",
      "유럽"
    ],
    "origin": {
      "firstRecorded": "고대 로마 잎사귀 가면 부조 · 11~16세기 유럽 로마네스크·고딕 성당 석조 조각 · 1939년 레이디 래글런 명명",
      "culture": "중세 서유럽(영국·프랑스·독일)",
      "spread": "고대 지중해 건축 장식 → 중세 유럽 교회 주두·천장 보스 조각 → 근현대 영국 민속·네오페이거니즘",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/green-man.webp",
      "epigraph": "돌로 깎은 입안에서도 덩굴은 숨을 쉰다.",
      "paragraphs": [
        "오래된 석조 성당 천장의 나뭇잎이 얽힌 얼굴 부조를 보수하던 석공이 작업을 중단하고 내려왔다.",
        "석회 먼지를 털어 내자 조각의 벌어진 입과 콧구멍 안쪽에서 축축한 생덩굴이 손가락 굵기로 밀려 나왔다는 진술이었다.",
        "비계 위에 남은 끌 끝에는 흙 대신 풋내 나는 진액이 묻어 있었고, 부조의 눈자위 주변 이끼가 하루 만에 다시 입술까지 덮었다."
      ]
    },
    "blue": {
      "image": "media/blue/green-man.webp",
      "caption": "영국 킬펙(Kilpeck) 성 마리아·성 다윗 교회의 12세기 로마네스크 〈그린 맨〉 석조 부조 — Public Domain",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "중세 유럽의 대성당과 교구 교회, 수도원 기둥머리와 천장 장식(보스)에 널리 새겨진 잎사귀 얼굴(Foliate Head) 존재다.",
            "도상은 크게 ① 얼굴 자체가 나뭇잎으로 이루어진 형태, ② 입에서 덩굴과 가지를 토해 내는 형태, ③ 눈·코·귀 등 얼굴의 모든 구멍에서 식물이 솟아 나오는 형태 세 가지로 분류된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "중세 당시에는 특정 고유명사 없이 건축 장식 도상으로 제작되었으나, 1939년 민속학자 레이디 래글런(Lady Raglan)이 학술지 《Folklore》에서 이를 영국 선술집 간판과 오월제 민속의 ‘그린 맨(Green Man)’과 연결하며 현재의 명칭이 정착되었다.",
            "미술사학계에서는 켈트 이교 신의 직접적 생존이라기보다 고대 로마의 디오니소스·아칸서스 잎사귀 가면 장식이 중세 기독교 건축에서 죄·부활·자연의 순환을 상징하는 모티프로 변용된 결과로 본다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "영국과 서유럽 민간에서는 봄철 오월제(May Day)에 온몸을 나뭇잎으로 감싸고 행진하는 ‘잭 인 더 그린(Jack-in-the-Green)’이나 중세 로망스 《가웨인 경과 녹색 기사》와 겹쳐지며 숲의 수호령·재생의 정령으로 인식되었다.",
            "성당의 가장 높고 어두운 천장 구석이나 기둥 뒤편에서 인간을 내려다보는 기묘한 시선 덕분에, 돌 속에 깃든 숲의 감시자라는 현대 민속 이미지도 강하게 형성되었다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "20세기 후반 판타지 문학과 생태주의 예술에서 숲의 의지를 대변하는 고대 수목 정령의 대표 도상으로 자리 잡았다.",
            "영국 포크 호러 영화와 소설에서는 문명의 석조 건축을 잠식하며 되돌아오는 야생 자연의 불길한 상징으로 자주 활용된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Green Man — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Green_Man"
        },
        {
          "label": "Wikimedia Commons — Kilpeck Green Man (12th century)",
          "url": "https://commons.wikimedia.org/wiki/File:Kilpeck_Green_Man.jpg"
        }
      ]
    },
    "relations": [],
    "no": 353,
    "ready": true,
    "aliases": [
      "그린맨",
      "잎사귀 얼굴",
      "Foliate Head"
    ],
    "relatedIds": []
  },
  {
    "id": "kalpavriksha",
    "nameKo": "칼파브릭샤",
    "nameEn": "Kalpavriksha",
    "nameOrig": "Kalpavriksha / कल्पवृक्ष",
    "region": "south-asia",
    "regionLabel": "INDIA",
    "caseType": "entity",
    "tags": [
      "인도",
      "식생"
    ],
    "summary": "힌두교·불교·자이나교 신화에 공통으로 등장하는 소원을 이루어 주는 신목. 우유 바다 휘젓기에서 솟아나 천계에 심어졌으며, 그 그늘 아래에서 품은 모든 생각과 바람을 현실로 구현한다고 전해진다.",
    "culture": [
      "인도",
      "힌두교",
      "불교"
    ],
    "origin": {
      "firstRecorded": "기원전 2세기 베스나가르 석조 주두(콜카타 인도 박물관 소장) · 《푸라나》·《마하바라타》 우유 바다 휘젓기 신화",
      "culture": "고대 인도",
      "spread": "인도 힌두·불교·자이나교 경전 → 동남아·티베트 불교 미술(여의수·보수)",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/kalpavriksha.webp",
      "epigraph": "그늘 아래서는 스쳐 지나간 생각조차 가려 품어야 한다.",
      "paragraphs": [
        "출입 통제 수칙 제4조: 고목 그늘 반경 십 미터 안에서는 사적인 바람이나 불안을 입 밖에 내지 말 것. 지난달 야간 순찰자 한 명이 “이 구역이 아예 사라졌으면 좋겠다”고 중얼거린 직후 초소 외벽과 진입로 표지판이 흔적 없이 지워졌다. 현장에 출입하는 인원은 반드시 표준 점검 문구만 낭독한다."
      ]
    },
    "blue": {
      "image": "media/blue/kalpavriksha.webp",
      "caption": "기원전 2세기 베스나가르(Besnagar) 출토 〈칼파브릭샤〉 석조 유물 (콜카타 인도 박물관 소장) — CC BY 3.0",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "인도의 힌두교·불교·자이나교 전통에서 아래에 선 자의 모든 소원을 그대로 이루어 주는 신성한 나무(여의수, 如意樹)다.",
            "고대 조각과 사원 부조에서는 거대한 반얀나무(벵골보리수)의 공중 뿌리와 가지 사이에 보물 주머니, 소라, 연꽃, 황금 화병이 주렁주렁 매달려 있는 풍요로운 도상으로 표현된다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "산스크리트어 ‘칼파브릭샤(Kalpavṛkṣa)’는 ‘겁(우주적 시간 주기)’ 또는 ‘소원·의지’를 뜻하는 ‘칼파(kalpa)’와 ‘나무’를 뜻하는 ‘브릭샤(vṛkṣa)’의 합성어이며, ‘칼파드루마(Kalpadruma)’라고도 불린다.",
            "인도 마디아프라데시주 베스나가르에서 출토된 기원전 2세기 석조 주두(콜카타 인도 박물관 소장)에 이미 보물이 매달린 반얀나무 형태로 정교하게 조각되어 있다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "《푸라나》의 우유 바다 휘젓기(사무드라 만타나) 신화에서 불로초 암리타, 신수 카마데누 등과 함께 바다에서 솟아올라 신들의 왕 인드라의 천계 정원에 옮겨 심어졌다.",
            "민담에서는 나그네가 나무 그늘 아래에서 목마름과 배고픔을 해결한 뒤, “혹시 호랑이가 나타나 나를 잡아먹으면 어쩌지” 하고 불길한 상상을 떠올리자 그 생각마저 즉시 현실이 되어 화를 입었다는 우화가 널리 전해진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "인도 문화권에서는 풍요와 자비의 상징으로 사원 문양과 현대 디자인에 널리 쓰이며, 반얀나무나 코코넛야자를 지상의 칼파브릭샤에 빗대어 부르기도 한다.",
            "판타지 창작물에서는 소원의 대가나 무의식적 욕망을 그대로 투영해 파국을 부르는 양면적 신목으로 자주 변주된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Kalpavriksha — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Kalpavriksha"
        },
        {
          "label": "Wikimedia Commons — Wish fulfilling tree (Kalpavriksha), Indian Museum Kolkata",
          "url": "https://commons.wikimedia.org/wiki/File:Wish_fulfilling_tree_in_Indian_Museum,_Kolkata.jpg"
        }
      ]
    },
    "relations": [],
    "no": 354,
    "ready": true,
    "aliases": [
      "칼파드루마",
      "여의수",
      "Kalpadruma",
      "Kalpataru"
    ],
    "relatedIds": []
  },
  {
    "id": "basho-no-sei",
    "nameKo": "파초정",
    "nameEn": "Basho-no-Sei",
    "nameOrig": "Basho-no-Sei / 芭蕉精",
    "region": "east-asia",
    "regionLabel": "EAST ASIA",
    "caseType": "entity",
    "tags": [
      "일본",
      "정령",
      "식생"
    ],
    "summary": "중국 명·청대 괴이담과 일본 에도 시대 요괴 화집에 기록된 파초(바나나잎)의 정령. 밤마다 녹색 옷을 입은 여인이나 승려의 모습으로 나타나며, 상처를 입히면 다음 날 파초 잎에 같은 자국이 남는다고 전해진다.",
    "culture": [
      "일본",
      "중국"
    ],
    "origin": {
      "firstRecorded": "명대 《전등신화》·청대 《요재지이》 계통 파초 정령담 · 1781년 토리야마 세키엔 《금석화도속백귀》",
      "culture": "중국·일본(에도 시대 요괴 도감 정착)",
      "spread": "중국 고전 필기소설 → 일본 무로마치 노(能) 〈파초〉·에도 시대 괴담 및 세키엔 판화",
      "certainty": "confirmed"
    },
    "red": {
      "image": "media/red/basho-no-sei.webp",
      "epigraph": "밤마다 푸른 옷자락이 스치는 자리에는 잎맥이 젖어 있다.",
      "paragraphs": [
        "아침 순찰 중 안뜰의 오래된 파초 잎 한가운데가 깊게 찢기고 꺾인 채 맑은 수액이 뚝뚝 흐르고 있는 것이 발견됐다.",
        "야간 경비 일지를 대조해 보니, 자정 무렵 녹색 긴 옷을 입은 여인이 마당을 서성이다 경비원의 삼단봉에 어깨를 맞은 뒤 담장 쪽으로 사라졌다는 기록이 남아 있었다."
      ]
    },
    "blue": {
      "image": "media/blue/basho-no-sei.webp",
      "caption": "토리야마 세키엔(鳥山石燕) 《금석화도속백귀(今昔百鬼拾遺)》(1781)의 〈파초정(芭蕉の精)〉 목판화 — Public Domain",
      "sections": [
        {
          "title": "개요",
          "paragraphs": [
            "오래 자란 파초(芭蕉)에 영력이 깃들어 사람의 모습으로 화하는 동아시아의 식물 정령이다.",
            "토리야마 세키엔의 판화에서는 커다란 파초 잎 사이로 홀연히 모습을 드러내는 여인의 형상으로 그려지며, 설화 속에서는 대개 푸른빛이나 녹색 옷을 입은 여인 또는 스님의 차림으로 밤에 나타난다."
          ]
        },
        {
          "title": "어원과 유래",
          "paragraphs": [
            "이름 ‘파초정(芭蕉精)’은 파초 나무의 정령을 뜻하며 일본어로는 ‘바쇼노세이(芭蕉の精)’라고 읽는다.",
            "중국 고전 괴이담에서 서생의 서재를 찾아오는 녹의 여인 이야기로 전승되다가, 일본 무로마치 시대의 노(能) 작품 〈파초(芭蕉)〉와 에도 시대 《금석화도속백귀》(1781)를 거치며 대표적인 식생 요괴로 자리 잡았다."
          ]
        },
        {
          "title": "전승",
          "paragraphs": [
            "전승에서는 한밤중 서재나 정원을 찾아온 낯선 여인을 의심해 칼로 베거나 쫓아낸 뒤, 다음 날 아침 뜰에 심어진 파초를 살펴보면 잎이 똑같이 베어져 있고 맑은 수액이 흘러내리고 있었다는 결말이 자주 나타난다.",
            "오키나와 류큐 전승에서는 임신부가 밤에 파초 나무 아래를 지나면 파초의 정령이 뱃속으로 들어온다는 민간 금기로도 전해진다."
          ]
        },
        {
          "title": "현대 미디어에서의 변주",
          "paragraphs": [
            "일본 요괴 도감과 괴담 소설에서는 바람에 쉽게 찢어지는 파초 잎의 무상함과 서늘한 아름다움을 상징하는 정령으로 묘사된다.",
            "현대 게임과 판타지에서도 녹색 잎을 두른 식물형 정령 캐릭터의 모티프로 종종 차용된다."
          ]
        }
      ],
      "refs": [
        {
          "label": "Konjaku Hyakki Shūi (Bashō-no-Sei) — Wikipedia",
          "url": "https://en.wikipedia.org/wiki/Konjaku_Hyakki_Sh%C5%ABi"
        },
        {
          "label": "Wikimedia Commons — SekienBasho-no-Sei.jpg (Toriyama Sekien, 1781)",
          "url": "https://commons.wikimedia.org/wiki/File:SekienBasho-no-Sei.jpg"
        }
      ]
    },
    "relations": [],
    "no": 355,
    "ready": true,
    "aliases": [
      "파초의 정령",
      "바쇼노세이",
      "Bashō-no-Sei"
    ],
    "relatedIds": []
  }
];

export const READY_ENTRIES = ENTRIES.filter((e) => e.ready && !e.hidden);
export const HIDDEN_ENTRIES = ENTRIES.filter((e) => e.hidden);
export const ENTRY_MAP = new Map(ENTRIES.map((e) => [e.id, e]));
export const VALID_ENTRY_IDS = new Set(READY_ENTRIES.map((e) => e.id));

const koCollator = new Intl.Collator('ko');
const enCollator = new Intl.Collator('en', { sensitivity: 'base' });

const KO_CHO = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const KO_JUNG = ['ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ'];
const KO_JONG = ['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const KO_JUNG_PHONETIC = { 'ㅐ': 'ㅔ', 'ㅒ': 'ㅖ', 'ㅙ': 'ㅞ', 'ㅚ': 'ㅞ' };
const PURE_CHO_RE = /^[ㄱ-ㅎ]+$/;
const HAS_HANGUL_RE = /[가-힣ㄱ-ㅎㅏ-ㅣ]/;

function normalizeSearchText(str = '') {
  return String(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[\s·・\-_'’"`.,/()\[\]:;!?~]+/g, '');
}

function decomposeHangul(str = '') {
  let jamo = '';
  let cho = '';
  for (let i = 0; i < str.length; i += 1) {
    const code = str.charCodeAt(i);
    if (code >= 0xac00 && code <= 0xd7a3) {
      const idx = code - 0xac00;
      const c = KO_CHO[Math.floor(idx / 588)];
      const jRaw = KO_JUNG[Math.floor((idx % 588) / 28)];
      const j = KO_JUNG_PHONETIC[jRaw] || jRaw;
      const t = KO_JONG[idx % 28];
      cho += c;
      jamo += c + j + t;
    } else {
      const ch = str[i];
      cho += ch;
      jamo += KO_JUNG_PHONETIC[ch] || ch;
    }
  }
  return { jamo, cho };
}

function buildNameToken(rawStr) {
  const norm = normalizeSearchText(rawStr);
  if (!norm) return null;
  const { jamo, cho } = decomposeHangul(norm);
  return { norm, jamo, cho, hasHangul: HAS_HANGUL_RE.test(norm) };
}

function isSubsequence(needle, haystack) {
  if (!needle || needle.length > haystack.length) return false;
  let ni = 0;
  for (let hi = 0; hi < haystack.length && ni < needle.length; hi += 1) {
    if (haystack[hi] === needle[ni]) ni += 1;
  }
  return ni === needle.length;
}

function damerauLevenshtein(a, b, maxDist) {
  const al = a.length;
  const bl = b.length;
  if (Math.abs(al - bl) > maxDist) return maxDist + 1;
  if (!al) return bl;
  if (!bl) return al;
  let prev2 = new Array(bl + 1);
  let prev = new Array(bl + 1);
  let curr = new Array(bl + 1);
  for (let j = 0; j <= bl; j += 1) prev[j] = j;
  for (let i = 1; i <= al; i += 1) {
    curr[0] = i;
    let rowMin = i;
    const ca = a[i - 1];
    for (let j = 1; j <= bl; j += 1) {
      const cost = ca === b[j - 1] ? 0 : 1;
      let val = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && ca === b[j - 2] && a[i - 2] === b[j - 1]) {
        val = Math.min(val, prev2[j - 2] + 1);
      }
      curr[j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return maxDist + 1;
    const tmp = prev2;
    prev2 = prev;
    prev = curr;
    curr = tmp;
  }
  return prev[bl];
}

function minWindowDistance(needle, haystack, maxDist) {
  const nl = needle.length;
  const hl = haystack.length;
  if (hl <= nl + maxDist) return damerauLevenshtein(needle, haystack, maxDist);
  let best = maxDist + 1;
  const minW = Math.max(1, nl - maxDist);
  const maxW = Math.min(hl, nl + maxDist);
  for (let start = 0; start <= hl - minW; start += 1) {
    for (let w = minW; w <= maxW && start + w <= hl; w += 1) {
      const d = damerauLevenshtein(needle, haystack.slice(start, start + w), best - 1);
      if (d < best) {
        best = d;
        if (best === 0) return 0;
      }
    }
  }
  return best;
}

const ENTRY_NAME_TOKENS = new Map(
  ENTRIES.map((e) => {
    const rawNames = [e.nameKo, e.nameEn, e.nameOrig, ...(e.aliases || [])].filter(Boolean);
    const tokens = [];
    const seen = new Set();
    for (const r of rawNames) {
      const tok = buildNameToken(r);
      if (tok && !seen.has(tok.norm)) {
        seen.add(tok.norm);
        tokens.push(tok);
      }
    }
    return [e.id, tokens];
  })
);

function scoreFuzzyNameMatch(qTok, targetTok) {
  if (!qTok || !targetTok) return Infinity;
  const qn = qTok.norm;
  const tn = targetTok.norm;
  if (tn === qn) return 0;
  if (tn.includes(qn)) return 0.2;

  if (PURE_CHO_RE.test(qn) && qn.length >= 2 && targetTok.cho.includes(qn)) {
    return 1;
  }

  const qLen = qn.length;
  const tLen = tn.length;
  if (qTok.hasHangul && targetTok.hasHangul) {
    if (qLen >= 2 && tLen <= qLen * 2 + 2 && isSubsequence(qn, tn)) {
      return 2;
    }
    const qj = qTok.jamo;
    const tj = targetTok.jamo;
    if (qj.length >= 4 && qLen >= 2 && tj.length <= qj.length + 5 && isSubsequence(qj, tj)) {
      return 2.5;
    }
    const maxJamoDist = qj.length >= 12 ? 4 : qj.length >= 9 ? 3 : qj.length >= 6 ? 2 : qj.length >= 4 ? 1 : 0;
    if (maxJamoDist > 0) {
      const jd = minWindowDistance(qj, tj, maxJamoDist);
      if (jd <= maxJamoDist) return 3 + jd * 0.4;
    }
  } else if (!qTok.hasHangul && !targetTok.hasHangul) {
    if (qLen >= 3 && tLen <= qLen * 2 + 3 && isSubsequence(qn, tn)) {
      return 2;
    }
  }

  const maxCharDist = qLen >= 8 ? 3 : qLen >= 5 ? 2 : qLen >= 3 ? 1 : 0;
  if (maxCharDist > 0) {
    const cd = minWindowDistance(qn, tn, maxCharDist);
    if (cd <= maxCharDist) return 3 + cd * 0.5;
  }
  return Infinity;
}

function getEntryTitleMatchScore(entry, qRaw, qTok) {
  if (
    entry.nameKo.toLowerCase().includes(qRaw)
    || (entry.nameEn || '').toLowerCase().includes(qRaw)
    || (entry.nameOrig || '').toLowerCase().includes(qRaw)
    || (entry.aliases || []).some((a) => a.toLowerCase().includes(qRaw))
  ) {
    return 0;
  }
  if (!qTok) return Infinity;
  let best = Infinity;
  for (const tok of ENTRY_NAME_TOKENS.get(entry.id) || []) {
    const sc = scoreFuzzyNameMatch(qTok, tok);
    if (sc < best) {
      best = sc;
      if (best <= 0.2) return best;
    }
  }
  return best;
}

export function filterEntries({ region = 'all', tag = 'all', tags = null, caseType = 'all', query = '', scope = 'all', sort = 'seq', hiddenMode = 'visible' } = {}) {
  const q = query.trim().toLowerCase();
  const qTok = q ? buildNameToken(q) : null;
  const normalizedScope = scope === 'title' || scope === 'body' ? scope : 'all';
  const selectedTags = Array.isArray(tags)
    ? tags.filter((t) => typeof t === 'string' && t && t !== 'all')
    : (Array.isArray(tag) ? tag.filter((t) => typeof t === 'string' && t && t !== 'all') : (tag && tag !== 'all' ? [tag] : []));
  const scored = [];
  for (const e of ENTRIES) {
    if (hiddenMode === 'visible' && e.hidden) continue;
    if (hiddenMode === 'only' && !e.hidden) continue;
    const regionOk = region === 'all' || e.region === region;
    const entryTags = e.tags || [];
    const tagOk = selectedTags.length === 0 || selectedTags.every((t) => entryTags.includes(t));
    const caseTypeOk = caseType === 'all' || e.caseType === caseType;
    if (!regionOk || !tagOk || !caseTypeOk) continue;

    let score = 0;
    if (q) {
      const titleScore = normalizedScope === 'body' ? Infinity : getEntryTitleMatchScore(e, q, qTok);
      if (normalizedScope === 'title') {
        if (!Number.isFinite(titleScore)) continue;
        score = titleScore;
      } else {
        const bodyHit =
          (e.summary || '').toLowerCase().includes(q)
          || (e.tags || []).some((t) => t.toLowerCase().includes(q))
          || (e.culture || []).some((c) => c.toLowerCase().includes(q))
          || (e.origin?.culture || '').toLowerCase().includes(q)
          || (e.origin?.firstRecorded || '').toLowerCase().includes(q)
          || (e.origin?.spread || '').toLowerCase().includes(q)
          || (e.red?.epigraph || '').toLowerCase().includes(q)
          || (e.red?.paragraphs || []).some((p) => p.toLowerCase().includes(q))
          || (e.blue?.sections || []).some((s) =>
            (s.title || '').toLowerCase().includes(q)
            || (s.paragraphs || []).some((p) => p.toLowerCase().includes(q))
          )
          || (e.traditions || []).some((tr) =>
            (tr.culture || '').toLowerCase().includes(q)
            || (tr.names || []).some((n) => n.toLowerCase().includes(q))
            || (tr.appearance || '').toLowerCase().includes(q)
            || (tr.characteristics || '').toLowerCase().includes(q)
            || (tr.folklore || '').toLowerCase().includes(q)
          );
        if (normalizedScope === 'body') {
          if (!bodyHit) continue;
          score = 0;
        } else {
          if (!Number.isFinite(titleScore) && !bodyHit) continue;
          score = Number.isFinite(titleScore) ? titleScore : 1.5;
        }
      }
    }
    scored.push({ entry: e, score });
  }
  if (q) {
    scored.sort((a, b) => {
      if (a.score !== b.score) return a.score - b.score;
      if (sort === 'ko') return koCollator.compare(a.entry.nameKo, b.entry.nameKo) || (a.entry.no - b.entry.no);
      if (sort === 'en') return enCollator.compare(a.entry.nameEn || a.entry.id, b.entry.nameEn || b.entry.id) || (a.entry.no - b.entry.no);
      return a.entry.no - b.entry.no;
    });
  } else if (sort === 'ko') {
    scored.sort((a, b) => koCollator.compare(a.entry.nameKo, b.entry.nameKo) || (a.entry.no - b.entry.no));
  } else if (sort === 'en') {
    scored.sort((a, b) => enCollator.compare(a.entry.nameEn || a.entry.id, b.entry.nameEn || b.entry.id) || (a.entry.no - b.entry.no));
  }
  return scored.map((item) => item.entry);
}
export const LEGACY_ENTRY_ID_MAP = Object.freeze({
  xiezhi: 'haetae'
});