export const CULTURE_TAGS = ['한국', '일본', '중국', '그리스', '북유럽', '유럽', '중동', '아메리카'];
export const TYPE_TAGS = ['신격', '악마', '괴수', '드래곤', '거인', '키메라', '괴조', '수생', '요정', '언데드', '유령', '유물', '장소'];
export const TRAIT_TAGS = ['자연', '변신', '금기', '괴담'];
export const UNIFIED_TAGS = [...CULTURE_TAGS, ...TYPE_TAGS, ...TRAIT_TAGS];

export const REGIONS = [
  { id: 'all', label: '전체' },
  { id: 'east-asia', label: '동아시아' },
  { id: 'greco-roman', label: '그리스' },
  { id: 'nordic', label: '북유럽' },
  { id: 'europe', label: '유럽' },
  { id: 'middle-east', label: '중동' },
  { id: 'americas-other', label: '아메리카' }
];

export const ENTRIES = [
  {
    id: 'zeus',
    no: 1,
    nameKo: '제우스',
    nameEn: 'ZEUS',
    nameOrig: 'Ζεύς / Zeus',
    region: 'greco-roman',
    regionLabel: 'GREECE',
    tags: ['그리스', '신격', '변신', '자연'],
    summary: '폭풍과 백조·황소의 형상으로 내려와 필멸자의 삶에 개입하는 천공의 신격.',
    relatedIds: ['gumiho'],
    ready: true,
    red: {
      image: 'media/red/zeus.webp',
      epigraph: '그것이 백조나 황소의 가죽을 뒤집어쓰고 내려오던 건 자비가 아니라, 인간의 신경이 한 번에 타 버리지 않게 막는 완충 장치였을지도 모른다.',
      paragraphs: [
        '면담 중 제보자는 장마철 고속도로에서 천둥 대신 대기 전체가 찢어지는 저주파를 들었다며 끝내 두 손을 떨었다. 회수한 블랙박스 0.3초 정지 화면엔 구름층 위 성층권까지 뻗은 날개와 수염의 윤곽이 백색 낙뢰 너머로 도로를 내려다보고 있었고, 제보자는 진신(眞身)을 본 자가 재가 된다는 신화처럼 아스팔트가 유리질로 녹아내린 섬광 이후 낮에도 눈을 감을 때마다 시야 안쪽에서 하늘의 거대한 윤곽이 지워지지 않는다고 호소했다.'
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
    nameEn: 'GUMIHO',
    nameOrig: '九尾狐',
    region: 'east-asia',
    regionLabel: 'EAST ASIA',
    tags: ['한국', '중국', '괴수', '변신'],
    summary: '청구산에서 유래한 아홉 꼬리의 여우. 신수와 요호의 양면성을 지닌 동아시아 전승.',
    relatedIds: ['eoduksini', 'zeus'],
    ready: true,
    red: {
      image: 'media/red/gumiho.webp',
      epigraph: '안개 낀 고갯길에서 아기 울음소리가 난다는 신고는 세 번째였고, 차를 세운 운전자는 모두 자기 이름의 앞 글자를 잊은 채 돌아왔다.',
      paragraphs: [
        '새벽 세 시 십사 분, 안개가 자욱한 산길 임도에 비상등을 켜고 멈춰 선 제보자의 블랙박스에는 길 한가운데 소복을 입고 선 여인의 등 뒤로 희뿌연 아홉 갈래 꼬리가 안개와 뒤섞여 펼쳐진 순간이 그대로 남아 있었다. 제보자는 입안에 파란 구슬을 품고 입을 맞춰 정기를 훔친다는 옛 이야기처럼 창문 너머로 숨결이 스민 뒤부터 가족 얼굴과 기억이 뭉텅이로 지워졌다고 떨었는데—견인된 차량을 직접 점검하던 중 조수석 유리 안쪽에 동그랗고 차가운 결로 자국이 선명히 남아 있는 걸 보고서야 나는 서둘러 차 문을 닫았다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Imperial_Encyclopaedia_-_Animal_Kingdom_-_pic176_-_%E4%B9%9D%E5%B0%BE%E7%8B%90%E5%9C%96.png (Public domain)
      image: 'media/blue/gumiho.webp',
      caption: '청대 《고금도서집성》(古今圖書集成, 1726) 금충전 〈구미호도(九尾狐圖)〉 목판화 (Public Domain)',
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
    nameEn: 'EODUKSINI',
    nameOrig: '어둑서니',
    region: 'east-asia',
    regionLabel: 'KOREA',
    tags: ['한국', '괴수', '금기'],
    summary: '어둠 속에서 올려다볼수록 끝없이 거대해지지만, 내려다보거나 외면하면 사라지는 괴이.',
    relatedIds: ['gumiho'],
    ready: true,
    red: {
      image: 'media/red/eoduksini.webp',
      epigraph: '그 골목에 새로 단 보안등이 자꾸만 나가는 이유를 알아내려 고개를 들었을 때, 나 역시 같은 실수를 저지를 뻔했다.',
      paragraphs: [
        '실종 직전 제보자가 공중전화 수화기 너머로 남긴 마지막 말은 "저게 전봇대보다 커지는데 하늘 별빛까지 뒤로 밀려난다"는 이해하기 힘든 문장이었다. 골목 막다른 곳에서 수습한 일회용 필름을 인화해 책상 위에 올려두자 2층 슬래브 지붕 너머까지 길게 치솟아 밤공기를 짓누르는 검은 그림자가 찍혀 있었고—발끝을 내려다보고 지나쳐야 사라진다는 옛사람들의 일침이 떠올라 나는 사진 속 전깃줄 너머를 오래 들여다보려던 시선을 서둘러 거두었다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Masayoshi(1788)-Y%C5%8Dkai_chakut%C5%8Dch%C5%8D-fol01b-mikoshinyudo.jpg (Public domain)
      image: 'media/blue/eoduksini.webp',
      caption: '비교 민속 도판: 기타오 마사요시 《요괴착도첩》(1788) 〈미코시뉴도〉 목판화 — 시선에 따라 커지는 동아시아 밤 요괴 도상 (Public Domain)',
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
    nameEn: 'AMATERASU',
    nameOrig: '天照大御神',
    region: 'east-asia',
    regionLabel: 'JAPAN',
    tags: ['일본', '신격', '장소', '자연'],
    summary: '바위 동굴 뒤로 숨는 순간 세상의 모든 빛을 거두어 암흑으로 가두는 태양의 주재신.',
    relatedIds: ['zeus', 'eoduksini'],
    ready: true,
    red: {
      image: 'media/red/amaterasu.webp',
      epigraph: '정오인데도 숲의 빛이 통째로 꺼져 버린 계곡에서는, 절대 거울을 거치지 않은 맨눈으로 그 바위 틈을 들여다보면 안 된다.',
      paragraphs: [
        '일식도 기상 이변도 없던 오후 두 시에 계곡 전체가 밤처럼 암전됐다는 제보를 받고, 나는 산속 안내인이 우편함에 넣고 간 35mm 필름을 직접 현상했다. 암실에서 건진 컷 속 금줄 감긴 바위 틈새에서는 노출계의 한계를 뚫고 나온 백색 광선이 숲의 모든 그림자를 지워 버릴 듯 뿜어져 나오고 있었는데, 정작 셔터를 눌렀던 안내인은 거울이 아니라 맨눈으로 그 빛의 틈을 정면에서 마주한 뒤부터 대낮의 햇빛 아래서도 자기가 바위 안쪽의 영원한 어둠 속에 갇혀 있다고 중얼거릴 뿐이었다.'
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
            '아마테라스 오미카미(天照大御神)는 일본 신토에서 가장 높은 지위를 차지하는 태양신이자 다카마가하라(高天原)의 주재신이다. 《고사기》와 《일본서기》에서 일본 황실의 조상신(황조신)으로 자리매김하며, 농업·직물·광명을 관장하는 최고신으로 숭배된다.'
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
    region: 'americas-other',
    regionLabel: 'NORTH AMERICA',
    tags: ['아메리카', '괴수', '금기', '괴담'],
    summary: '끝없는 굶주림과 식인의 금기 속에서 태어나 겨울 숲을 배회하는 북미 원주민 전승의 기아 괴수.',
    relatedIds: ['eoduksini', 'gumiho'],
    ready: true,
    red: {
      image: 'media/red/wendigo.webp',
      epigraph: '그들이 숲에서 들은 목소리는 분명 실종된 동료의 것이었지만, 음정 사이사이에 영하 삼십 도의 얼음 갈리는 소리가 섞여 있었다.',
      paragraphs: [
        '산림 조난 수색대가 회수한 방수 카메라의 마지막 한 장을 보는 내내 손끝이 시려 장갑을 껴야 할 것 같은 한기가 가시지 않았다. 눈보라를 가르는 손전등 불빛 끝에 잡힌 것은 사슴 뿔 따위가 아니라 잿빛 가죽이 갈비뼈에 달라붙은 채 전나무 키만큼 비정상적으로 늘어난 인간형 그림자였고, 유일한 생존자는 눈밭에 찍힌 보폭 3미터짜리 맨발 자국이 나무 꼭대기 높이에서 허공으로 끊긴 뒤부터 자기 배 속에서도 끝 모를 허기가 멎지 않고 체온이 얼음장처럼 식어 간다고 고백했다.'
      ]
    },
    blue: {
      // 확인된 고전·역사 삽화가 없어 이미지 칸을 비워 둠 (규칙: 검증된 고전 도판 부재 시 null)
      image: null,
      caption: '',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '웬디고(Wendigo 또는 Wetiko)는 미국 북부와 캐나다 오대호·북부 삼림 지대의 알곤킨어족 원주민(오지브와족, 크리족, 소토족, 나스카피족, 인누족 등) 전승에 등장하는 초자연적 존재다. 혹한, 기근, 탐욕, 그리고 식인의 금기와 깊이 결부된 악령이자 괴수로 전해진다.'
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
        { label: '위키백과 — 웬디고', url: 'https://ko.wikipedia.org/wiki/%EC%9B%AC%EB%94%94%EA%B3%A0' },
        { label: '나무위키 — 웬디고', url: 'https://namu.wiki/w/%EC%9B%AC%EB%94%94%EA%B3%A0' },
        { label: '예스24 작가 소개 — 앨저넌 블랙우드', url: 'https://www.yes24.com/product/author/398500' }
      ]
    }
  },
  {
    id: 'pazuzu',
    no: 17,
    nameKo: '파주주',
    nameEn: 'PAZUZU',
    nameOrig: 'Pazuzu',
    region: 'middle-east',
    regionLabel: 'MIDDLE EAST',
    tags: ['중동', '악마', '자연'],
    summary: '열병과 모래폭풍을 몰고 오면서도 더 흉악한 악귀를 쫓는 부적으로 숭배된 메소포타미아 바람의 악마.',
    relatedIds: ['zeus', 'wendigo'],
    ready: true,
    red: {
      image: 'media/red/pazuzu.webp',
      epigraph: '그 유적 문턱에 박혀 있던 흉측한 청동 머리는 악을 부르는 우상이 아니라, 바깥의 더 큰 무언가를 틀어막고 있던 빗장이었다.',
      paragraphs: [
        '사막 야간 발굴단의 기록원이 내게 넘긴 메모에는 "흙벽 출입구에서 손바닥만 한 청동 두상을 떼어낸 직후 모래바람이 돌며 누군가 문설주 안쪽에 서 있었다"고만 적혀 있었다. 삼각대 할로겐등이 꺼지기 직전 찍힌 흐릿한 컷 속 아치 문 너머로는 찢긴 날개와 매 발톱을 세운 형체가 먼지 장막을 가르며 서 있었는데, 정작 가뭄과 열병의 서남풍을 막으려 산모 문턱에 걸던 옛 부적처럼 이튿날 새벽 봉인 테이프를 뜯지 않은 수습 상자가 텅 빈 채 두상만 원래 돌벽 자리에 되박혀 있더라는 기록을 읽자 발굴단이 무엇을 풀어 버릴 뻔했는지 등골이 서늘해졌다.'
      ]
    },
    blue: {
      // Source: https://commons.wikimedia.org/wiki/File:Pazuzu_MNB467_mp3h9179.jpg (CC BY-SA 2.0 fr, Rama / Musée du Louvre MNB 467)
      image: 'media/blue/pazuzu.webp',
      caption: '루브르 박물관 소장 신아시리아 기원전 1천년기 파주주 청동상(MNB 467) 실물 유물 사진 (Rama 촬영, CC BY-SA 2.0 FR)',
      sections: [
        {
          title: '개요',
          paragraphs: [
            '파주주(Pazuzu)는 기원전 1천년경 고대 메소포타미아(아시리아·바빌로니아)에서 널리 알려진 바람의 악마이자 악령들의 왕이다. 사자나 개를 닮은 머리, 비늘 덮인 몸, 독수리의 발톱과 네 장의 날개, 전갈의 꼬리를 결합한 기괴한 도상으로 묘사된다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '루브르 박물관에 소장된 기원전 7세기 청동상 비문에는 ‘악한 바람 요괴의 왕, 한비(Hanbi)의 아들 파주주’라고 기록되어 있다. 단일한 서사 신화보다는 고대 우루크와 아시리아 일대에서 발굴된 주술 비문, 의례 문서, 호신용 청동·석제 부적을 통해 전승의 실체가 확인된다.'
          ]
        },
        {
          title: '전승',
          paragraphs: [
            '파주주는 사막에서 불어오는 뜨거운 남서풍과 함께 가뭄·메뚜기 떼·열병을 몰고 오는 두려움의 대상이었다. 그러나 동시에 임산부와 신생아를 해치는 악귀 라마슈투(Lamashtu)의 천적이었기 때문에, 고대인들은 악으로 악을 물리치는 주술적 원리에 따라 파주주의 두상 부적을 집안과 산모의 침상에 걸어 수호신처럼 활용했다.'
          ]
        },
        {
          title: '현대 미디어에서의 변주',
          paragraphs: [
            '현대 대중문화에서는 윌리엄 피터 블래티의 소설(1971)과 영화 《엑소시스트》(1973)에 등장하는 빙의 악마로 전 세계에 각인되었다. 영화 도입부 이라크 발굴 현장에서 파주주 석상이 발견되는 장면은 고대 메소포타미아의 악마를 현대 오컬트 호러의 상징으로 끌어올리는 계기가 되었다.'
          ]
        }
      ],
      refs: [
        { label: '나무위키 — 파주주', url: 'https://namu.wiki/w/%ED%8C%8C%EC%A3%BC%EC%A3%BC' },
        { label: 'Fairytalez — 파주주: 메소포타미아의 바람의 악마이자 수호자', url: 'https://fairytalez.com/ko/%EC%8B%A0%ED%99%94%ED%95%99/pazuzu/' }
      ]
    }
  },
  {
    id: 'fafnir',
    no: 18,
    nameKo: '파프니르',
    nameEn: 'FAFNIR',
    nameOrig: 'Fáfnir',
    region: 'nordic',
    regionLabel: 'NORDIC',
    tags: ['북유럽', '드래곤', '변신', '금기'],
    summary: '저주받은 황금에 대한 탐욕 끝에 독을 품은 거대한 용으로 변모해 보물을 지키는 북유럽 신화의 악룡.',
    relatedIds: ['ymir', 'wendigo'],
    ready: true,
    red: {
      image: 'media/red/fafnir.webp',
      epigraph: '제보자가 틈새 진흙 속에서 동전 하나를 집어 든 날부터, 계곡의 유황 냄새가 아니라 자기 피부 밑에서 쇠 비린내가 올라온다고 했다.',
      paragraphs: [
        '북부 화산 황무지 지질 조사원이 낸 사직서 봉투에는 아직도 눅눅한 유황 냄새가 배어 있는 현장 인화 사진이 끼워져 있었다. 이끼 낀 현무암 균열 아래 축축한 어둠을 채운 강철빛 비늘 똬리와 흩어진 옛 금화 너머에서, 조사원은 저주받은 황금을 독차지하려 피붙이를 해친 자가 끝내 사람의 형상을 잃고 바위 밑으로 기어들어 간다는 북쪽 설화처럼 며칠 밤을 먹지도 자지도 못한 채 돌 긁는 숨소리만 엿들었다고 적었으며—면담 말미에 손목을 걷어 올렸을 때 이미 손등 주름이 마른 비늘처럼 차갑고 검게 각질화되어 가는 걸 나는 보지 못한 척했다.'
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
            '파프니르(Fáfnir)는 《고 에다》와 13세기 아이슬란드 산문 《볼숭 일족의 사가(Vǫlsunga saga)》에 등장하는 북유럽 신화의 대표적인 드래곤이다. 본래부터 용이었던 것이 아니라, 저주받은 황금에 눈이 멀어 스스로 괴물로 타락한 존재라는 점에서 탐욕의 상징으로 꼽힌다.'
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
    tags: ['북유럽', '거인', '자연'],
    summary: '얼음과 불의 틈새에서 태어나 죽음 이후 그 육신 자체가 대지와 바다, 하늘이 된 북유럽 신화의 태초 거인.',
    relatedIds: ['zeus', 'fafnir'],
    ready: true,
    red: {
      image: 'media/red/ymir.webp',
      epigraph: '우리는 땅 위에 서 있다고 믿었지만, 빙하 아래 심층 음향기가 잡은 것은 지진이 아니라 대지 전체의 맥박이었다.',
      paragraphs: [
        '북극권 빙벽 측량팀이 철수하며 넘긴 필름을 확대해 보다가, 나는 화면 하단 고무보트가 단순한 빙산이 아니라 거대한 두개골의 측면 아래 떠 있다는 사실을 깨닫고 숨을 멈췄다. 해 질 녘 서리 안개가 걷힌 수백 미터 빙벽 한가운데서 고드름 수염을 드리운 채 눈 감고 잠든 형상이 암반과 한 몸처럼 모습을 드러낸 순간에도 지진계 바늘은 단 1밀리미터도 흔들리지 않았지만, 수중 음향기만은 얼음 심연 밑에서 4분 넘게 느린 심장 박동 같은 저주파를 빨아들이고 있었으며—우리가 딛고 선 대지와 바다 전체가 본래 누군가의 살과 뼈였다는 북방의 창세 전승 앞에서 인간의 측량 단위는 아무 의미도 없어 보였다.'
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
            '이미르(Ymir, 원음에 가깝게는 위미르)는 북유럽 신화에서 가장 먼저 탄생한 태초의 존재이자 모든 서리 거인(요툰)의 조상이다. 《고 에다》와 스노리 스투를루손의 《신 에다》에서는 아우르겔미르(Aurgelmir) 등의 이명으로도 불린다.'
          ]
        },
        {
          title: '어원과 유래',
          paragraphs: [
            '역사언어학과 비교신화학에서는 ‘이미르’의 어원을 원시 인도유럽 신화의 태초 쌍둥이 존재 ‘예모(*Yemo)’와 연결해 ‘쌍둥이’라는 뜻으로 해석한다. 《신 에다》에 따르면 니플헤임의 얼어붙은 강 엘리바가르에서 떨어진 독기 어린 서리(에이트)가 공허한 심연 긴눙가가프에서 무스펠헤임의 열기를 만나 녹아내리며 이미르가 탄생했고, 함께 태어난 태초의 암소 아우둠블라의 젖을 먹고 자랐다.'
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
    tags: ['중동', '키메라', '괴수'],
    summary: '사자의 몸통에 사람의 얼굴과 전갈의 독침 꼬리를 결합한 페르시아 기원의 식인 괴수.',
    relatedIds: ['pazuzu', 'gumiho'],
    ready: true,
    red: {
      image: 'media/red/manticore.webp',
      epigraph: '수색대가 찾은 것은 핏자국도 뼈 조각도 없는 빈 야영지였고, 어둠 속에서 피리와 나팔을 섞어 부는 듯한 음정이 되울려 왔다.',
      paragraphs: [
        '고원 협곡 실종자 수색팀장이 넘긴 야간 투시 테이프의 마지막 구간은 지금 다시 돌려 보아도 목덜미가 서늘해진다. 서치라이트를 따라 자갈 비탈 덤불 위로 고개를 든 사자만 한 짐승은 기묘하게 사람의 얼굴과 번뜩이는 흰 눈을 하고서 마디마다 독가시가 돋친 긴 꼬리를 등 위로 말아 올리고 있었고, 정작 스피커에서는 짐승의 포효 대신 피리와 트럼펫을 동시에 부는 듯 맑고 불길한 화음이 협곡 벽을 타고 번져 나오더니—차량이 후진하기 무섭게 뼈 하나 남기지 않고 사냥감을 삼킨다는 옛 기록의 구절만 남긴 채 화면이 백색 노이즈로 끊겼다.'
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
            '만티코어(Manticore)는 고대 페르시아 전승에서 기원해 그리스·로마 박물지와 중세 유럽 동물우화집(베스티아리)을 통해 널리 퍼진 전설의 키메라 괴수다. 사자의 몸통, 인간의 얼굴, 전갈 또는 호저의 독가시 꼬리를 결합한 포식자로 묘사된다.'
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
        { label: '나무위키 — 만티코어', url: 'https://namu.wiki/w/%EB%A7%8C%ED%8B%B0%EC%BD%94%EC%96%B4' },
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
    region: 'americas-other',
    regionLabel: 'NORTH AMERICA',
    tags: ['아메리카', '괴조', '자연'],
    summary: '거대한 날갯짓으로 천둥과 폭풍을 일으키며 하늘을 수호하는 북미 원주민 신화의 전설적 거대 맹금.',
    relatedIds: ['zeus', 'wendigo'],
    ready: true,
    red: {
      image: 'media/red/thunderbird.webp',
      epigraph: '해안에서 수십 킬로미터 떨어진 내륙 전나무 꼭대기에 고래의 갈비뼈가 걸려 있던 날, 산림 관측소의 모든 기압계가 동시에 멎었다.',
      paragraphs: [
        '퇴직 직전의 주립 산림청 감시원이 개인 서랍에서 꺼내 준 사진에는, 맑던 오후 하늘이 순식간에 검은 구름으로 뒤덮인 채 전나무 능선 전체를 가릴 만한 날개 그림자가 스쳐 지나가는 찰나가 담겨 있었다. 감시원은 그 새가 눈을 한 번 깜빡일 때마다 능선 너머로 마른번개가 내리꽂히며 무전기와 기압계가 먹통이 되었다고 증언했는데, 폭풍이 지난 뒤 헬기 수색 보고서에 실제로 내륙 산 정상의 나무 꼭대기에서 거대한 해양 포유류의 뼈 조각과 젖은 해조류가 수거됐다고 적혀 있는 걸 읽고 나서야 나는 이 사진이 원근 착시가 아님을 인정할 수밖에 없었다.'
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
            '선더버드(Thunderbird, 천둥새)는 북아메리카 전역의 여러 원주민 부족(태평양 북서부 연안, 대평원, 오대호 일대 등) 신화에 공통적으로 등장하는 거대한 영적 조류다. 단순한 괴수를 넘어 하늘과 폭풍, 비를 관장하는 강력한 신격이자 수호령으로 숭배된다.'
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
            '현대 대중문화에서는 《포켓몬스터》의 전설의 포켓몬 ‘썬더’와 토템 모티프의 ‘네이티오’, 《디지몬》 시리즈의 ‘썬더버드몬’, 그리고 게임 《레인보우 식스 시즈》의 원주민 출신 오퍼레이터 코드명 ‘썬더버드’ 등 수많은 작품에 번개와 수호의 상징으로 변주되었다.'
          ]
        }
      ],
      refs: [
        { label: '나무위키 — 천둥새', url: 'https://namu.wiki/w/%EC%B2%9C%EB%91%A5%EC%83%88' },
        { label: 'Reddit r/Cryptozoology — 선더버드 전승 및 사진 논의', url: 'https://www.reddit.com/r/Cryptozoology/comments/1jxlb0n/someone_explain_the_most_famous_photo_of_a/?tl=ko' }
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
    tags: ['북유럽', '수생', '괴수', '자연'],
    summary: '섬처럼 거대한 몸체와 수많은 촉수로 북대서양의 선박을 심해로 끌어내리는 북유럽 항해 전설의 바다 괴수.',
    relatedIds: ['ymir', 'fafnir'],
    ready: true,
    red: {
      image: 'media/red/kraken.webp',
      epigraph: '수심 2천 미터 심해 한가운데서 어군 탐지기가 갑자기 얕은 암초를 찍거든, 절대 그 섬을 향해 닻을 내리지 마라.',
      paragraphs: [
        '북대서양 원양 어선 기관장이 건넨 젖은 비디오테이프에서 내가 가장 섬뜩했던 대목은 거대한 촉수가 치솟기 직전의 정적이었다. 수심 이천 미터 해역인데 탐지기가 돌연 수심 십오 미터를 가리키며 멈추자 선원들이 해도에 없는 새 섬이 솟았다고 착각한 찰나, 갑판 등불 너머 검푸른 파도 사이로 전봇대 굵기의 촉수 두 가닥과 암초처럼 둔중한 등줄기가 수면 위로 밀려 올라왔으며—기관장은 닻줄을 도끼로 찍어 끊고 소용돌이 바깥으로 빠져나온 뒤에도 바다 밑바닥 전체가 통째로 숨 쉬던 감각이 발바닥에서 가시지 않는다고 기록했다.'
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
            '크라켄(Kraken)은 노르웨이와 아이슬란드 등 북유럽 해역의 선원들 사이에서 전해 내려온 초대형 해양 괴물이다. 흔히 그리스 신화의 괴물로 오해되기도 하지만, 본래는 북대서양 항해 민속에서 형성된 북유럽 고유의 전설이다.'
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
        { label: 'RogueGods — 크라켄: 북유럽 전설의 바다 괴물', url: 'https://roguegods.com/ko/creatures/acto4_kraken' },
        { label: 'Reddit r/norsemythology — 크라켄 문헌 기원(왕의 거울·폰토피단)', url: 'https://www.reddit.com/r/norsemythology/comments/1kz4njp/need_help_with_info_on_the_kraken/?tl=ko' }
      ]
    }
  }
];

export const READY_ENTRIES = ENTRIES.filter((e) => e.ready);
export const ENTRY_MAP = new Map(ENTRIES.map((e) => [e.id, e]));
export const VALID_ENTRY_IDS = new Set(READY_ENTRIES.map((e) => e.id));

const koCollator = new Intl.Collator('ko');

export function filterEntries({ region = 'all', tag = 'all', query = '', sort = 'seq' } = {}) {
  const q = query.trim().toLowerCase();
  const list = ENTRIES.filter((e) => {
    const regionOk = region === 'all' || e.region === region;
    const tagOk = tag === 'all' || (e.tags || []).includes(tag);
    const qOk = !q
      || e.nameKo.toLowerCase().includes(q)
      || (e.nameOrig || '').toLowerCase().includes(q)
      || (e.summary || '').toLowerCase().includes(q)
      || (e.tags || []).some((t) => t.toLowerCase().includes(q));
    return regionOk && tagOk && qOk;
  });
  if (sort === 'ko') {
    list.sort((a, b) => koCollator.compare(a.nameKo, b.nameKo) || (a.no - b.no));
  }
  return list;
}
export const LEGACY_ENTRY_ID_MAP = Object.freeze({});
