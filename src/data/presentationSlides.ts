import { Slide } from '../types';

export const slidesData: Slide[] = [
  // 1막. 시작과 공감 (01 ~ 07)
  {
    id: 'slide-01',
    number: 1,
    act: 1,
    actTitle: '1막. 시작과 공감',
    layout: 'cover',
    bgType: 'graphite',
    title: ['생각을 콘텐츠로,', '배움을 결과물로.'],
    subtitle: 'AI 콘텐츠 크리에이터 과정',
    badge: 'AI WORKER CREATOR',
  },
  {
    id: 'slide-02',
    number: 2,
    act: 1,
    actTitle: '1막. 시작과 공감',
    layout: 'statement',
    bgType: 'navy',
    title: ['여러분은 무엇을 만들고 싶어서', '이곳에 왔나요?'],
    highlightText: '이미지, 영상, 책, 채널, 웹사이트.',
    highlightSub: '시작은 달라도 제작의 과정은 연결됩니다.'
  },
  {
    id: 'slide-03',
    number: 3,
    act: 1,
    actTitle: '1막. 시작과 공감',
    layout: 'list',
    bgType: 'graphite',
    title: '도구는 많아졌지만 완성은 더 어려워졌습니다',
    listItems: [
      { title: '무엇부터 시작해야 할지 모릅니다', description: '많은 툴과 AI 서비스 중 나에게 진짜 필요한 한 걸음을 떼지 못합니다.' },
      { title: '여러 프로그램이 서로 연결되지 않습니다', description: '포토샵, 프리미어, AI 도구가 제각각 겉돌아 하나의 콘텐츠로 모이지 않습니다.' },
      { title: '연습파일은 있지만 보여줄 결과물이 없습니다', description: '예제를 그대로 따라 하는 실습만 반복하여, 나만의 포트폴리오가 부재합니다.' }
    ]
  },
  {
    id: 'slide-04',
    number: 4,
    act: 1,
    actTitle: '1막. 시작과 공감',
    layout: 'process',
    bgType: 'ivory',
    title: '이 과정은 기능을 나열하지 않습니다',
    highlightText: '하나의 아이디어를 실제 결과물로 완성하는 과정을 배웁니다.',
    processSteps: [
      { label: '기획' },
      { label: '제작' },
      { label: '편집' },
      { label: '공개' },
      { label: '포트폴리오' }
    ]
  },
  {
    id: 'slide-05',
    number: 5,
    act: 1,
    actTitle: '1막. 시작과 공감',
    layout: 'split',
    bgType: 'navy',
    title: '프로그램을 배우는 것이 최종 목표는 아닙니다',
    highlightText: '도구의 사용법을 넘어 스스로 기획하고 완성하는 3대 핵심 역량을 배양합니다.',
    listItems: [
      { title: '01 기획하는 능력', description: '아이디어를 구조화하고 설득력 있는 기획안과 스토리보드로 도출하는 힘' },
      { title: '02 완성하는 능력', description: '포토샵, 프리미어, 생성형 AI 도구를 융합하여 퀄리티 높은 실물을 완성하는 힘' },
      { title: '03 설명하고 보여주는 능력', description: '완성본을 전자책, 유튜브, 개인 웹 포트폴리오로 공개해 증명하는 힘' }
    ]
  },
  {
    id: 'slide-06',
    number: 6,
    act: 1,
    actTitle: '1막. 시작과 공감',
    layout: 'split',
    bgType: 'white',
    title: '처음부터 잘할 필요는 없습니다',
    highlightText: '현재 실력보다 중요한 것은 작은 결과물을 끝까지 완성하는 경험입니다.',
    listItems: [
      { title: '초보자 맞춤 시작', description: '처음 포토샵을 실행하는 사람도 막힘없이 도구를 제어할 수 있도록 돕습니다.' },
      { title: '디자인 비전공자 환영', description: '영상을 다뤄보지 않은 사람도 흐름에 따라 직관적으로 컷을 편집합니다.' },
      { title: '코딩 없는 웹 빌드', description: '코드 한 줄 모르는 상태에서도 깃허브와 클라우드를 사용해 웹사이트를 배포합니다.' }
    ]
  },
  {
    id: 'slide-07',
    number: 7,
    act: 1,
    actTitle: '1막. 시작과 공감',
    layout: 'statement',
    bgType: 'graphite',
    title: ['처음부터 잘하는 사람보다', '끝까지 수정하는 사람이', '결과물을 남깁니다.'],
  },

  // 2막. 성장 과정 (08 ~ 11)
  {
    id: 'slide-08',
    number: 8,
    act: 2,
    actTitle: '2막. 성장 과정',
    layout: 'process',
    bgType: 'navy',
    title: '수강생의 성장 과정',
    processSteps: [
      { label: 'LEARN', description: '기본 기능을 완벽히 이해합니다' },
      { label: 'MAKE', description: '예제를 따라 결과물을 만듭니다' },
      { label: 'CREATE', description: '자신의 주제로 콘텐츠를 제작합니다' },
      { label: 'PRESENT', description: '작업을 포트폴리오로 정리합니다' }
    ]
  },
  {
    id: 'slide-09',
    number: 9,
    act: 2,
    actTitle: '2막. 성장 과정',
    layout: 'split',
    bgType: 'ivory',
    title: '과정 전과 후의 변화',
    beforeAfter: {
      beforeTitle: 'BEFORE',
      beforeItems: [
        '무엇부터 시작할지 몰라 막막함',
        '프로그램들이 각각 따로 작동하여 비효율적',
        '열심히 따라했으나 정리된 포트폴리오 부재'
      ],
      afterTitle: 'AFTER',
      afterItems: [
        '아이디어 기획부터 제작 배포까지 전체 흐름 파악',
        '이미지와 영상 미디어를 직접 주도적으로 완성',
        'PDF 북과 웹 포트폴리오로 나만의 역량 실시간 공개'
      ]
    }
  },
  {
    id: 'slide-10',
    number: 10,
    act: 2,
    actTitle: '2막. 성장 과정',
    layout: 'process',
    bgType: 'graphite',
    title: '하나의 아이디어가 완성되는 과정',
    processSteps: [
      { label: '주제 설정' },
      { label: '자료조사' },
      { label: '이미지 제작' },
      { label: '디자인' },
      { label: '영상 제작' },
      { label: '공개' },
      { label: '포트폴리오' }
    ]
  },
  {
    id: 'slide-11',
    number: 11,
    act: 2,
    actTitle: '2막. 성장 과정',
    layout: 'grid',
    bgType: 'navy',
    title: '전체 학습 구성',
    gridItems: [
      { number: '01', title: 'PLANNING', description: 'AI 기획과 구조화된 자료조사' },
      { number: '02', title: 'DESIGN', description: '그래픽 자산과 정교한 편집디자인' },
      { number: '03', title: 'MEDIA', description: '스토리텔링 기반 영상, 음악, 음성 프로덕션' },
      { number: '04', title: 'PUBLISH', description: '유튜브 채널, 라이브 웹 포트폴리오 배포' }
    ]
  },

  // 3막. 제작과 성과 (12 ~ 29)
  {
    id: 'slide-12',
    number: 12,
    act: 3,
    actTitle: '3막. 제작과 성과',
    layout: 'split',
    bgType: 'white',
    title: '먼저 생각을 구조화합니다',
    highlightText: '좋은 결과물은 프로그램을 실행하기 전에 목적과 대상을 정하는 것에서 시작됩니다.',
    listItems: [
      { title: '핵심 주제 정의', description: '무엇을 말하고자 하는지, 단 하나의 메시지를 선명하게 잡는 기획 설계' },
      { title: '대상 고객 타겟팅', description: '콘텐츠를 소비할 명확한 잠재층을 정의하고 페르소나 분석' },
      { title: '스토리보드 & 구성안', description: '레이아웃과 타임라인을 단계별로 가이드하는 설계 시트 구축' }
    ]
  },
  {
    id: 'slide-13',
    number: 13,
    act: 3,
    actTitle: '3막. 제작과 성과',
    layout: 'list',
    bgType: 'graphite',
    title: 'AI는 생각을 대신하는 것이 아니라 생각을 구체화하는 도구입니다',
    listItems: [
      { title: 'ChatGPT', description: '아이디어의 발전, 내러티브 구성 및 카피라이팅 도출' },
      { title: 'Gemini', description: '시장 자료와 레퍼런스 이미지의 다각적 맥락 분석' },
      { title: 'NotebookLM', description: '복잡한 수강 자료 및 자체 수집 문서를 핵심 요약 및 정리' }
    ]
  },
  {
    id: 'slide-14',
    number: 14,
    act: 3,
    actTitle: '3막. 제작과 성과',
    layout: 'statement',
    bgType: 'navy',
    title: ['AI의 첫 번째 답변은', '최종 결과물이 아닙니다.'],
    highlightText: '확인하고, 선택하고, 수정하는 과정에서',
    highlightSub: '자신의 결과물이 됩니다.'
  },
  {
    id: 'slide-15',
    number: 15,
    act: 3,
    actTitle: '3막. 제작과 성과',
    layout: 'split',
    bgType: 'ivory',
    title: '생각을 시각적인 메시지로 바꿉니다',
    highlightText: '그래픽 디자인은 화려한 기술이 아니라 정보를 시각적 위계로 정리하는 예술입니다.',
    listItems: [
      { title: 'IMAGE (비주얼 아이덴티티)', description: '컨셉에 적합한 메인 그래픽과 에셋 소스 메이킹' },
      { title: 'TYPE (타이포그래피 구성)', description: '가독성과 무드를 모두 챙기는 글꼴 선택 및 정렬' },
      { title: 'COLOR / LAYOUT (색상과 여백)', description: '시선이 편안한 그리드와 메시지 주목도 극대화' }
    ]
  },
  {
    id: 'slide-16',
    number: 16,
    act: 3,
    actTitle: '3막. 제작과 성과',
    layout: 'list',
    bgType: 'graphite',
    title: 'Photoshop',
    subtitle: '이미지를 선택하고, 보정하고, 합성합니다',
    listItems: [
      { title: 'AI 생성 이미지 고도화', description: '화질 개선, 디테일 브러싱 및 자연스러운 마스킹 수정' },
      { title: '실전 광고 포스터 & 카드뉴스', description: '시선을 붙잡는 구도 구성과 텍스트 배치법 습득' },
      { title: '유튜브 썸네일 & SNS 에셋', description: '작은 화면에서도 선명하게 메시지를 전하는 그래픽 제작' }
    ],
    imagePlaceholder: { title: 'AI 광고 포스터 프로젝트', aspect: '16:9', type: 'editor' }
  },
  {
    id: 'slide-17',
    number: 17,
    act: 3,
    actTitle: '3막. 제작과 성과',
    layout: 'list',
    bgType: 'white',
    title: 'Illustrator',
    subtitle: '형태와 글자로 브랜드를 설계합니다',
    listItems: [
      { title: '개인 브랜드 로고 & 심볼', description: '벡터 정합을 이용한 유니크하고 선명한 심볼 개발' },
      { title: '커스텀 타이포그래피', description: '글자를 형태적으로 만지고 수정하여 새로운 타이틀 구축' },
      { title: '브랜드 그래픽 패키지', description: '서식류, 포스터 전면에 일관되게 활용할 패턴 자산' }
    ],
    imagePlaceholder: { title: '개인 브랜드 로고 디자인', aspect: '1:1', type: 'brand' }
  },
  {
    id: 'slide-18',
    number: 18,
    act: 3,
    actTitle: '3막. 제작과 성과',
    layout: 'statement',
    bgType: 'navy',
    title: ['좋은 편집디자인은', '내용을 꾸미는 것이 아니라', '읽는 순서를 만드는 작업입니다.'],
    highlightText: '정보를 읽기 좋은 페이지로 정밀하게 설계합니다.'
  },
  {
    id: 'slide-19',
    number: 19,
    act: 3,
    actTitle: '3막. 제작과 성과',
    layout: 'list',
    bgType: 'graphite',
    title: 'InDesign',
    subtitle: '내용을 정교한 책과 문서로 엮어냅니다',
    listItems: [
      { title: '마스터 페이지 & 다단 그리드', description: '일관성 있는 책의 규격을 잡고 단을 구분하여 레이아웃 제어' },
      { title: '단락/문자 스타일 & 자동 목차', description: '작업 효율을 극대화하는 텍스트 속성 제어와 구성 자동화' },
      { title: '출판용 인쇄 & 인터랙티브 PDF', description: '전자책 규격 및 종이 인쇄용 고해상도 PDF 가이드' }
    ],
    imagePlaceholder: { title: '전자책 & 포트폴리오 PDF', aspect: '4:3', type: 'editor' }
  },
  {
    id: 'slide-20',
    number: 20,
    act: 3,
    actTitle: '3막. 제작과 성과',
    layout: 'split',
    bgType: 'ivory',
    title: '정지된 이미지를 시간이 흐르는 콘텐츠로 바꿉니다',
    highlightText: '스마트한 컷 흐름과 음향, 움직임을 조합해 강력한 메세지를 만듭니다.',
    listItems: [
      { title: 'CUT & TIMING (리듬감 조절)', description: '무의미한 공백을 지우고 스피디한 이야기를 이끄는 컷 타임' },
      { title: 'TEXT & GRAPHICS (자막과 모션)', description: '영상 몰입도를 높이는 반응형 타이틀과 가독성 자막 설계' },
      { title: 'SOUND (사운드 레이어링)', description: '내레이션, 배경음악, 효과음을 한데 모으는 믹싱 원리' }
    ]
  },
  {
    id: 'slide-21',
    number: 21,
    act: 3,
    actTitle: '3막. 제작과 성과',
    layout: 'list',
    bgType: 'graphite',
    title: 'Premiere Pro',
    subtitle: '장면을 연결해 이야기를 완성합니다',
    listItems: [
      { title: '이야기 중심의 정밀 컷 편집', description: '호흡을 조율하고 지루한 구간을 찾아 걷어내는 편집 기술' },
      { title: '자막 및 인포 모션 템플릿', description: '메시지를 직관적으로 전하는 고화질 디자인 자막 레이아웃' },
      { title: '시네마틱 사운드와 컬러 그레이딩', description: '영상 무드를 풍부하게 전환하는 고급 톤 연출법' },
      { title: '트렌디 세로형 숏폼 포맷', description: '유튜브 쇼츠, 인스타그램 릴스를 정조준하는 9:16 모바일 편집' }
    ],
    imagePlaceholder: { title: 'AI 이미지 기반 숏폼 영상', aspect: '16:9', type: 'video' }
  },
  {
    id: 'slide-22',
    number: 22,
    act: 3,
    actTitle: '3막. 제작과 성과',
    layout: 'list',
    bgType: 'white',
    title: 'After Effects',
    subtitle: '움직임으로 메시지를 강조합니다',
    listItems: [
      { title: '키프레임 & 타이포그래피 모션', description: '텍스트가 부드럽게 강조되며 나타나는 디자이너급 모션 그래픽' },
      { title: '마스크, 매트 및 영상 합성', description: '원하는 영역만 오려내어 다채로운 비주얼 콜라주 구현' },
      { title: '모션 트래킹 & 카메라 제어', description: '피사체의 위치를 추적하여 정보 레이블을 부착하는 테크닉' }
    ],
    imagePlaceholder: { title: '개인 브랜드 로고 애니메이션', aspect: '16:9', type: 'video' }
  },
  {
    id: 'slide-23',
    number: 23,
    act: 3,
    actTitle: '3막. 제작과 성과',
    layout: 'grid',
    bgType: 'navy',
    title: '하나의 아이디어를 이미지·영상·음악·음성으로 확장합니다',
    gridItems: [
      { number: '01', title: 'Google Flow / Midjourney', description: '상상하는 컨셉의 최적 장면과 고화질 일러스트 에셋 확보' },
      { number: '02', title: 'Suno AI / Udio', description: '기획 가사에 딱 어울리는 스타일의 고품질 배경 음악과 노래 작곡' },
      { number: '03', title: '클로바더빙 / ElevenLabs', description: '감정과 뉘앙스를 자연스럽게 연출하는 고밀도 내레이션 생성' }
    ]
  },
  {
    id: 'slide-24',
    number: 24,
    act: 3,
    actTitle: '3막. 제작과 성과',
    layout: 'process',
    bgType: 'ivory',
    title: 'AI 미디어 제작 흐름',
    highlightText: 'AI가 제작의 시작을 빠르게 만들고, 최종 품질은 사람의 선택과 편집이 결정합니다.',
    processSteps: [
      { label: '기획' },
      { label: '이미지' },
      { label: '장면' },
      { label: '음악' },
      { label: '음성' },
      { label: '편집' },
      { label: '완성' }
    ]
  },
  {
    id: 'slide-25',
    number: 25,
    act: 3,
    actTitle: '3막. 제작과 성과',
    layout: 'split',
    bgType: 'white',
    title: '연습파일을 실제 콘텐츠로 공개합니다',
    highlightText: '내 드라이브에만 갇혀 있던 작업물을 퍼블릭 영역으로 발행합니다.',
    listItems: [
      { title: '채널 아이덴티티 구성', description: '컨셉에 어우러지는 채널 주제 설정 및 브랜드 네이밍 도출' },
      { title: '채널아트 & 아트웍 세팅', description: '사용자의 첫인상을 책임지는 대형 헤더 그래픽과 프로필 구축' },
      { title: '타겟 썸네일 & 영상 업로드', description: '클릭을 유도하는 최적의 자막 디자인과 알고리즘 등록 최적화' }
    ]
  },
  {
    id: 'slide-26',
    number: 26,
    act: 3,
    actTitle: '3막. 제작과 성과',
    layout: 'split',
    bgType: 'navy',
    title: '완성한 작업을 하나의 웹사이트로 연결합니다',
    highlightText: '자기소개와 프로젝트를 정리하고 직접 수정할 수 있는 포트폴리오 사이트로 배포합니다.',
    listItems: [
      { title: 'Google AI Studio & API', description: '콘텐츠를 동적으로 제어하고 구조화하는 기획 연결' },
      { title: 'GitHub 형상 관리', description: '내 작업 소스를 안전하게 원격 저장하고 버전 히스토리 등록' },
      { title: 'Vercel 실시간 배포', description: '모든 기기에서 즉시 확인 가능한 나만의 웹 주소 획득' }
    ]
  },
  {
    id: 'slide-27',
    number: 27,
    act: 3,
    actTitle: '3막. 제작과 성과',
    layout: 'grid',
    bgType: 'ivory',
    title: '과정을 통해 완성하는 결과물',
    gridItems: [
      { number: 'A', title: '브랜드 디자인 패키지', description: '심볼, 로고, 포스터 및 가이드라인 가치 전달', isLarge: true },
      { number: 'B', title: '편집디자인 북', description: '내용 구성을 한눈에 보여주는 완성형 전자책 PDF 파일', isLarge: true },
      { number: 'C', title: '시네마틱 영상 콘텐츠', description: 'AI 사운드와 모션그래픽이 가미된 풀 고화질 MP4 콘텐츠', isLarge: true }
    ],
    imagePlaceholder: { title: '실전 학생 창작 결과물 미리보기', aspect: '16:9', type: 'web' }
  },
  {
    id: 'slide-28',
    number: 28,
    act: 3,
    actTitle: '3막. 제작과 성과',
    layout: 'grid',
    bgType: 'graphite',
    title: '결과물은 다양한 형태로 남습니다',
    gridItems: [
      { tag: 'IMAGE', title: 'JPG · PNG', description: '광고 포스터, 상세페이지, 유튜브 썸네일' },
      { tag: 'DOCUMENT', title: 'PDF', description: '출판 인쇄용 도서, 전자책 구성, 기획 포트폴리오' },
      { tag: 'VIDEO', title: 'MP4', description: '숏폼 필름, 로고 인트로 모션, 브랜드 캠페인 비디오' },
      { tag: 'WEB', title: 'Portfolio URL', description: '전 세계 누구나 즉시 방문해 조회 가능한 개인 웹사이트' }
    ]
  },
  {
    id: 'slide-29',
    number: 29,
    act: 3,
    actTitle: '3막. 제작과 성과',
    layout: 'statement',
    bgType: 'navy',
    title: ['과정이 끝났을 때', '프로그램 이름이 아니라', '내가 만든 결과물이 남아야 합니다.'],
  },

  // 4막. 신뢰와 출발 (30 ~ 45)
  {
    id: 'slide-30',
    number: 30,
    act: 4,
    actTitle: '4막. 신뢰와 출발',
    layout: 'process',
    bgType: 'white',
    title: '수업은 이렇게 진행됩니다',
    processSteps: [
      { label: '설명', description: '핵심 원리를 명쾌히 짚어줍니다' },
      { label: '시연', description: '실무 노하우가 담긴 제작 시범' },
      { label: '따라 하기', description: '완전한 1:1 안착을 돕는 단계' },
      { label: '개인 응용', description: '자신만의 콘텐츠 기획 접목' },
      { label: '피드백', description: '디테일을 꼼꼼하게 교정' },
      { label: '수정', description: '결과물을 다듬는 장인 과정' },
      { label: '완성', description: '공식 포트폴리오로 등록' }
    ]
  },
  {
    id: 'slide-31',
    number: 31,
    act: 4,
    actTitle: '4막. 신뢰와 출발',
    layout: 'split',
    bgType: 'ivory',
    title: '혼자 두지 않습니다',
    highlightText: '모든 수강생이 이탈 없이 끝까지 완주하도록 4대 서포트 시스템을 상시 가동합니다.',
    listItems: [
      { title: '단계별 실전 예제파일', description: '복잡한 기능 연습을 단숨에 줄여줄 맞춤 디자인 리소스 팩 제공' },
      { title: '실습 & 보충 녹화자료', description: '수업 후 막히는 구간을 집에서 편안히 복습할 요약 가이드 제공' },
      { title: '1:1 밀착 결과물 피드백', description: '수강생 개인 진도와 목표치에 최적화된 맞춤 보정 피드백' },
      { title: '웹 포트폴리오 빌드업', description: '면접 및 비즈니스에 실제 투입 가능한 고품질 사이트 제작 설계' }
    ]
  },
  {
    id: 'slide-32',
    number: 32,
    act: 4,
    actTitle: '4막. 신뢰와 출발',
    layout: 'list',
    bgType: 'graphite',
    title: '좋은 결과물은 좋은 작업습관에서 시작됩니다',
    listItems: [
      { title: '파일명과 폴더 구조 통일', description: '날짜, 기수, 파일 내용 및 버전 표기를 명확히 정해 협업 신뢰성 확보' },
      { title: '원본(소스)과 결과물 분리', description: '재작업 및 클라이언트 요청에 즉각 대응 가능하도록 안전하게 구조화' },
      { title: '작업파일 수시 자동 백업', description: '프로젝트가 날아가는 사고를 막고 안전을 기하는 롤백 환경 조성' }
    ]
  },
  {
    id: 'slide-33',
    number: 33,
    act: 4,
    actTitle: '4막. 신뢰와 출발',
    layout: 'list',
    bgType: 'navy',
    title: 'AI를 사용할수록 확인과 책임이 중요합니다',
    listItems: [
      { title: 'AI 데이터의 교차 사실관계 확인', description: '할루시네이션(환각)을 피하고 정합성을 올리기 위한 2차 검증' },
      { title: '민감 정보 및 개인정보 철저 보호', description: '공개 클라우드 프롬프트 입력 시 보안 규정 및 정책 가이드 준수' },
      { title: '저작권 유효 범위 및 출처 표시', description: '상업적 릴리즈에 장애가 없도록 라이선스 필터링 및 올바른 사용 표기' }
    ]
  },
  {
    id: 'slide-34',
    number: 34,
    act: 4,
    actTitle: '4막. 신뢰와 출발',
    layout: 'profile',
    bgType: 'graphite',
    title: '실무에서 시작해 교육으로 연결한 디자이너',
    subtitle: 'INSTRUCTOR PROFILE',
    badge: 'CHAE SOO HOON / 채수훈',
    listItems: [
      { title: 'VISUAL DESIGNER', description: '15년 경력의 풍부한 실무 디자인 및 크리에이티브 총괄' },
      { title: 'CONTENT EDUCATOR', description: '전공자와 비전공자 모두를 빠르게 실전형 인재로 이끄는 검증된 강사' },
      { title: 'AI CREATIVE INSTRUCTOR', description: '최신 인공지능 엔지니어링 기술을 디자인과 영상 분야에 가장 실질적으로 융합하는 전문가' }
    ]
  },
  {
    id: 'slide-35',
    number: 35,
    act: 4,
    actTitle: '4막. 신뢰와 출발',
    layout: 'list',
    bgType: 'white',
    title: '15년 이상의 디자인 실무 경험',
    listItems: [
      { title: '브랜드 아이덴티티 (CI / BI) 설계', description: '기업의 미션과 비전을 담는 로고 디자인, 그래픽 스타일 가이드 수립' },
      { title: '축제 및 대형 지자체 광고 기획', description: '공간 구성부터 메인 키 비주얼, 오프라인 및 소셜 채널 통합 마케팅' },
      { title: '출판 에디토리얼 & 비주얼 웹 콘텐츠', description: '보고서, 기획서, 도서 출판 편집디자인과 반응형 광고 콘텐츠 디렉팅' }
    ]
  },
  {
    id: 'slide-36',
    number: 36,
    act: 4,
    actTitle: '4막. 신뢰와 출발',
    layout: 'grid',
    bgType: 'navy',
    title: 'Selected Projects',
    gridItems: [
      { number: '01', title: '지속가능광산 BI', description: '광주 광산구 통합 브랜드 아이덴티티 수립 및 가이드라인 총괄' },
      { number: '02', title: '양동통맥축제 키 비주얼', description: '지역 상생 대표 축제의 비주얼 연출 및 대규모 야외 공간 그래픽 지휘' },
      { number: '03', title: '해남미남축제 홍보 총괄', description: '매해 진행되는 대규모 지자체 먹거리 페스티벌 통합 홍보 디자인' },
      { number: '04', title: '광주MBC 지오마라톤 BI', description: '마라톤 대회의 역동적 정체성을 드러내는 마크 및 굿즈 총괄' }
    ]
  },
  {
    id: 'slide-37',
    number: 37,
    act: 4,
    actTitle: '4막. 신뢰와 출발',
    layout: 'grid',
    bgType: 'ivory',
    title: 'Brand & Commercial Projects',
    gridItems: [
      { number: 'A', title: '삼성디지털프라자 광고', description: '신제품 소셜 홍보 프로모션 카드뉴스 및 현수막 통합 비주얼 제작' },
      { number: 'B', title: 'LG전자 SNS 콘텐츠', description: '라이프스타일 가전 중심의 고가독성 모바일 인포그래픽 설계' },
      { number: 'C', title: '건담샵 패키지 디자인', description: '프라모델 패키지 리뉴얼, 온라인 상세페이지 및 론칭 프로모션 디렉팅' },
      { number: 'D', title: '천옥고 브랜드 디자인', description: '프리미엄 한방 에센스 브랜드의 로고 및 럭셔리 패키징 디자인 설계' },
      { number: 'E', title: '하얀생활 세제 리뉴얼', description: '친환경 세제 브랜드의 내추럴 아이덴티티 복원 및 용기 라벨 리뉴얼' }
    ]
  },
  {
    id: 'slide-38',
    number: 38,
    act: 4,
    actTitle: '4막. 신뢰와 출발',
    layout: 'split',
    bgType: 'white',
    title: '실무경험을 교육과정으로 연결합니다',
    highlightText: '산업 현장의 니즈를 분석하여, 수강생이 실무에서 막힘없는 인재로 성장하도록 커리큘럼을 연동합니다.',
    listItems: [
      { title: '핵심 교육 분야', description: '정교한 벡터 디자인, 그리드 편집디자인, 멀티미디어 믹싱 및 AI 배포 파이프라인' },
      { title: '주요 교육 대상', description: '취업준비생, 직업훈련 수강생, 고등학교 위탁 학생 및 실무 역량 강화를 원하는 현직자' }
    ]
  },
  {
    id: 'slide-39',
    number: 39,
    act: 4,
    actTitle: '4막. 신뢰와 출발',
    layout: 'profile',
    bgType: 'navy',
    title: '제가 가르치는 것은 버튼의 위치만이 아닙니다',
    subtitle: 'TEACHING PHILOSOPHY',
    highlightText: '도구는 단지 수단일 뿐입니다.',
    listItems: [
      { title: '생각의 힘 기르기', description: '스스로 주제를 잡고, 대상을 규정하며, 기획을 구조적으로 푸는 훈련' },
      { title: '끝까지 만지고 고치기', description: '한 번에 완벽할 수 없음을 이해하고, 수정 피드백을 수용하여 한 단계 완성도를 당기는 근성' },
      { title: '실제로 증명해내기', description: '수료증만이 아닌 실존하는 디지털 결과물과 포트폴리오를 웹상에 띄우는 것' }
    ]
  },
  {
    id: 'slide-40',
    number: 40,
    act: 4,
    actTitle: '4막. 신뢰와 출발',
    layout: 'statement',
    bgType: 'graphite',
    title: ['저 역시 처음부터', '모든 프로그램을 잘했던 것은 아닙니다.'],
    highlightText: '필요한 작업을 하나씩 해결하며 배웠고,',
    highlightSub: '수많은 수정 끝에 결과물을 완성했습니다.'
  },
  {
    id: 'slide-41',
    number: 41,
    act: 4,
    actTitle: '4막. 신뢰와 출발',
    layout: 'split',
    bgType: 'ivory',
    title: '수강생에게 처음부터 완벽한 결과물을 요구하지 않습니다',
    highlightText: '지속적인 계단식 성장을 신뢰합니다.',
    listItems: [
      { title: '첫 결과물을 만들고', description: '부족하더라도 온 힘을 다해 한 개의 완성본을 마침표 찍습니다.' },
      { title: '피드백을 받아 수정하고', description: '현업 실무자의 눈높이 조율을 통해 디테일의 밀도를 높입니다.' },
      { title: '이전보다 나아진 결과를 확인하도록', description: '나 자신이 성장하는 것을 체감하고 다음 과제로 당당히 진입합니다.' }
    ]
  },
  {
    id: 'slide-42',
    number: 42,
    act: 4,
    actTitle: '4막. 신뢰와 출발',
    layout: 'statement',
    bgType: 'navy',
    title: ['완벽한 준비보다', '첫 번째 결과물이 먼저입니다.'],
  },
  {
    id: 'slide-43',
    number: 43,
    act: 4,
    actTitle: '4막. 신뢰와 출발',
    layout: 'process',
    bgType: 'white',
    title: '처음에는 따라 하는 것만으로 충분합니다',
    processSteps: [
      { label: '따라 하기', description: '시작이 두렵다면 그대로 카피합니다' },
      { label: '하나 바꾸기', description: '색상이나 글자체 하나만 내 맘대로 바꿔봅니다' },
      { label: '자신의 주제 넣기', description: '내 기획 주제를 담은 리소스를 직접 탑재합니다' },
      { label: '자신만의 결과 완성', description: '어느새 세상에 없는 내 결과물이 되어있습니다' }
    ]
  },
  {
    id: 'slide-44',
    number: 44,
    act: 4,
    actTitle: '4막. 신뢰와 출발',
    layout: 'statement',
    bgType: 'navy',
    title: ['무엇을 배웠는가를 넘어', '무엇을 만들었는가를 보여주세요.'],
    highlightText: '여러분의 작업은 단순 파일이 아니라,',
    highlightSub: '경험과 포트폴리오로 남습니다.'
  },
  {
    id: 'slide-45',
    number: 45,
    act: 4,
    actTitle: '4막. 신뢰와 출발',
    layout: 'closing',
    bgType: 'graphite',
    title: 'CREATE. COMPLETE. PRESENT.',
    subtitle: '생각하고, 만들고, 완성하고, 보여주세요.',
    badge: 'AI WORKER CREATOR'
  }
];
