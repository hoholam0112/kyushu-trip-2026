(() => {
  const STORAGE_KEYS = {
    theme: "kyushu2026_theme_d1",
    checks: "kyushu2026_checks",
    konbiniChecks: "kyushu2026_konbini_checks",
    packingChecks: "kyushu2026_packing_checks",
    packingCustom: "kyushu2026_packing_custom",
    fxRate: "kyushu2026_fxRate",
    activeTab: "kyushu2026_activeTab",
    savedPass: "kyushu2026_pass",
    weatherCache: "kyushu2026_weather_v1"
  };

  const PACKING_DATA = [
    {
      catId: "docs",
      catName: "필수 서류 · 결제",
      icon: "🛂",
      items: [
        { id: "pk-d-1", name: "여권 (3인 전원)", required: true, note: "유효기간 6개월 이상 확인 · 공항 출발 전 반드시 실물 체크" },
        { id: "pk-d-2", name: "항공권 · 고속버스 모바일 티켓 캡처", required: true, note: "진에어 LJ467/LJ456, 고속버스 47910/47905 오프라인 대비 스크린샷" },
        { id: "pk-d-3", name: "비짓재팬웹(Visit Japan Web) QR 코드", required: true, note: "입국심사·세관신고 사전 등록 후 QR 화면 캡처 (3인 각각)" },
        { id: "pk-d-4", name: "엔화 현금 + 동전지갑", required: true, note: "유후인 간식·신사·코인락커·택시용 · 100엔 동전 챙기면 편리" },
        { id: "pk-d-5", name: "해외결제 카드 (트래블월렛·신용카드)", required: true, note: "결제 오류 대비 2장 이상 분산 소지 · 해외결제 차단 해제 확인" },
        { id: "pk-d-6", name: "여행자 보험 가입 증서 (3인)", required: true, note: "부모님 포함 가족 전원 가입 후 모바일 증서 저장" },
        { id: "pk-d-7", name: "숙소 주소 · 체크인 안내문", required: true, note: "오니야마 호텔 & 미노시마 에어비앤비 셀프 체크인 코드 저장" }
      ]
    },
    {
      catId: "tech",
      catName: "전자기기 · 통신",
      icon: "🔌",
      items: [
        { id: "pk-t-1", name: "일본 eSIM / 유심 / 로밍", required: true, note: "3인 전원 데이터 개통 여부 및 현지 전환 방법 사전 확인" },
        { id: "pk-t-2", name: "110V 돼지코 어댑터 (2~3개) + 멀티탭", required: true, note: "일본 110V 전용 · 멀티탭 1개 챙기면 가족 휴대폰·보조배터리 동시 충전" },
        { id: "pk-t-3", name: "보조배터리 & 충전 케이블", required: true, note: "반드시 기내 수하물 휴대 (위탁 수하물 반입 금지!)" },
        { id: "pk-t-4", name: "필수 여행 앱 설치 & 로그인", required: true, note: "구글맵, 파파고(번역), Uber/GO 택시, 카카오톡·라인" },
        { id: "pk-t-5", name: "이어폰", required: false, note: "비행기 및 벳푸↔하카타 고속버스(약 2시간 30분) 이동 시 유용" },
        { id: "pk-t-6", name: "카메라 / 미니 삼각대 · 셀카봉", required: false, note: "긴린코 호수·다자이후·후쿠오카 타워 가족 단체 사진용" }
      ]
    },
    {
      catId: "wear",
      catName: "겨울 의류 · 온천 용품",
      icon: "🧥",
      items: [
        { id: "pk-w-1", name: "따뜻한 겨울 외투 (패딩 · 코트)", required: true, note: "12월 말 규슈 최저 2~5℃ · 바람 막아주는 외투 필수" },
        { id: "pk-w-2", name: "히트텍 · 기모 내의 & 겹쳐 입을 상의", required: true, note: "실내는 난방이 강하므로 탈착 편한 니트·경량패딩 레이어드 추천" },
        { id: "pk-w-3", name: "목도리 · 장갑 · 모자(비니)", required: true, note: "유후인 이른 아침·후쿠오카 타워 바닷바람·나카스 야간 크루즈 대비" },
        { id: "pk-w-4", name: "발 편한 운동화 / 워킹화", required: true, note: "부모님 필수 · 지옥순례·유후인·다자이후 도보 이동이 많음" },
        { id: "pk-w-5", name: "속옷 · 두꺼운 양말 (5일분 + 여분)", required: true, note: "온천욕 후 새 양말·속옷으로 갈아입을 여분 1~2세트 추가" },
        { id: "pk-w-6", name: "편한 실내복 · 잠옷", required: true, note: "3~4일차 에어비앤비 2박용 (1~2일차 오니야마 호텔은 유카타 제공)" },
        { id: "pk-w-7", name: "온천용 작은 파우치 · 머리끈", required: false, note: "대욕장 이동 시 객실 키·스킨케어·안경 보관용" }
      ]
    },
    {
      catId: "health",
      catName: "세면 · 화장품 · 상비약",
      icon: "💊",
      items: [
        { id: "pk-h-1", name: "부모님 평소 복용 처방약", required: true, note: "혈압·당뇨 등 필수 약품은 1~2일분 넉넉히 기내 수하물에 보관" },
        { id: "pk-h-2", name: "기본 상비약 세트", required: true, note: "소화제, 지사제, 진통제, 종합감기약, 반창고, 멀미약(고속버스 대비)" },
        { id: "pk-h-3", name: "파스 / 휴족시간", required: false, note: "일정 후 부모님 다리·허리 피로 회복용 (현지 드럭스토어 구매도 가능)" },
        { id: "pk-h-4", name: "칫솔 · 치약 · 개인 세면도구", required: true, note: "에어비앤비 비치 여부 대비 · 액체류 기내 반입 시 개당 100ml 이하" },
        { id: "pk-h-5", name: "고보습 로션 · 립밤 · 핸드크림", required: true, note: "겨울철 건조함 + 잦은 온천욕 후 피부 보습 필수" },
        { id: "pk-h-6", name: "선크림 · 선글라스", required: false, note: "겨울 맑은 날 유후인·모모치 해변 자외선 및 눈부심 차단" },
        { id: "pk-h-7", name: "마스크 · 인공눈물", required: false, note: "비행기·버스·호텔 실내 건조함 및 겨울 감기 예방" }
      ]
    },
    {
      catId: "etc",
      catName: "편의 · 이동 · 가족 용품",
      icon: "🎒",
      items: [
        { id: "pk-e-1", name: "핫팩 (붙이는 핫팩 + 손난로)", required: true, note: "유후인 오전 산책과 4일차 나카스 리버크루즈 야간 탑승 시 필수!" },
        { id: "pk-e-2", name: "초경량 접이식 우산", required: false, note: "규슈 겨울철 갑작스러운 소나기 대비" },
        { id: "pk-e-3", name: "접이식 보조가방 / 에코백", required: true, note: "치이카와 랜드·하카타 한큐·편의점 쇼핑 시 비닐봉지 유료화 대비" },
        { id: "pk-e-4", name: "지퍼백 · 여분 비닐봉지", required: false, note: "입은 빨래 분리, 젖은 물건, 기내 액체류 보관용" },
        { id: "pk-e-5", name: "휴대용 물티슈 · 티슈", required: true, note: "일본 길거리 간식·편의점 식사 시 유용" }
      ]
    }
  ];

  const KONBINI_DATA = [
    {
      brandId: "kyushu",
      brandName: "규슈 · 후쿠오카 한정",
      brandEn: "KYUSHU ONLY",
      brandColor: "#C81E1E",
      items: [
        {
          id: "kb-k-1",
          name: "블랙 몽블랑 (규슈 아이스크림 1위)",
          jpName: "ブラックモンブラン",
          priceJpy: 170,
          priceLabel: "약 ¥160~¥173",
          tag: "규슈 필수",
          tip: "바닐라 아이스크림에 초콜릿과 바삭한 쿠키 크런치가 듬뿍 · 막대 당첨 뽑기 재미까지!",
          photo: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Black_Mont_Blanc_2.JPG"
        },
        {
          id: "kb-k-2",
          name: "맨해튼 도넛 (료유빵)",
          jpName: "マンハッタン (リョーユーパン)",
          priceJpy: 160,
          priceLabel: "약 ¥150~¥170",
          tag: "규슈 소울푸드",
          tip: "폭신한 도넛이 아니라 단단하고 바삭한 식감에 진한 초코 코팅 · 흰 우유·커피와 환상 궁합",
          photo: "https://www.ryoyupan.co.jp/files/bgeditor/img/2864__MDBf44Oe44Oz44OP44OD44K-44OzXzI0MDc-d-.jpg"
        },
        {
          id: "kb-k-3",
          name: "우마캇짱 돈코츠 라면",
          jpName: "うまかっちゃん",
          priceJpy: 210,
          priceLabel: "약 ¥180~¥250",
          tag: "규슈 국민라면",
          tip: "규슈 방언으로 '진짜 맛있다'는 뜻 · 진한 돈코츠 국물에 참기름 풍미 · 야식·선물 1순위",
          photo: "https://housefoods.jp/products/special/umakachan/img/top/lineup_teiban.png"
        },
        {
          id: "kb-k-4",
          name: "후쿠오카 아마오우 딸기 한정 디저트",
          jpName: "あまおう苺スイーツ",
          priceJpy: 350,
          priceLabel: "약 ¥250~¥420",
          tag: "12월 제철",
          tip: "후쿠오카 최고급 딸기 '아마오우' 제철 시즌 · 3사 디저트 코너에서 'あまおう' 표시 있으면 무조건 픽!",
          photo: "https://img-afd.7api-01.dp1.sej.co.jp/item-image/110589/18464DE9ACAC7BAF1BDEA4A5C6D42943.jpg"
        },
        {
          id: "kb-k-5",
          name: "가루비 포테토칩 규슈 간장맛",
          jpName: "カルビー ポテトチップス 九州しょうゆ",
          priceJpy: 175,
          priceLabel: "약 ¥160~¥190",
          tag: "맥주 안주",
          tip: "규슈 특유의 달콤·짭조름한 간장 시즈닝 감자칩 · 도쿄엔 없는 규슈 한정 필수 과자",
          photo: "https://www.calbee.co.jp/common/utility/binout.php?db=products&f=6315"
        },
        {
          id: "kb-k-6",
          name: "하카타 명란(카네후쿠) 파스타·오니기리",
          jpName: "博多明太子パスタ / おにぎり",
          priceJpy: 480,
          priceLabel: "약 ¥180~¥550",
          tag: "하카타 명물",
          tip: "규슈 편의점은 유명 명란 브랜드(카네후쿠·후쿠야)와 협업한 한정 명란 파스타·오니기리 판매",
          photo: "https://img-afd.7api-01.dp1.sej.co.jp/item-image/091850/ABECB3A63DD58C772392C364759AF880.jpg"
        }
      ]
    },
    {
      brandId: "seven",
      brandName: "세븐일레븐",
      brandEn: "7-Eleven",
      brandColor: "#007B43",
      items: [
        {
          id: "kb-7-1",
          name: "타마고 산도 (달걀 샌드위치)",
          jpName: "たまごサンド",
          priceJpy: 280,
          priceLabel: "약 ¥280",
          tag: "부동의 1위",
          tip: "촉촉한 식빵에 진하고 부드러운 달걀 샐러드가 듬뿍 · 3사 중 달걀 풍미 1위",
          photo: "https://img-afd.7api-01.dp1.sej.co.jp/item-image/054037/732B812D0D811A6E4261E109C18FA077.jpg"
        },
        {
          id: "kb-7-2",
          name: "저지 우유 푸딩",
          jpName: "ジャージー牛乳プリン",
          priceJpy: 190,
          priceLabel: "약 ¥190",
          tag: "디저트 필수",
          tip: "위는 부드러운 크림, 아래는 진한 우유 푸딩 · 부모님도 부담 없이 좋아하는 달콤함",
          photo: "https://www.ohayo-milk.co.jp/dessert/14050_01.png"
        },
        {
          id: "kb-7-3",
          name: "7프리미엄 커스터드 슈크림",
          jpName: "たっぷりカスタードシュー",
          priceJpy: 190,
          priceLabel: "약 ¥180~¥220",
          tag: "가성비 디저트",
          tip: "얇은 슈 안에 바닐라빈 향 진한 커스터드 크림이 꽉 차 있음 · 온천 후 간식 추천",
          photo: "https://img-afd.7api-01.dp1.sej.co.jp/item-image/114843/4A846642551957EFC594ADCB33AEC0A6.jpg"
        },
        {
          id: "kb-7-4",
          name: "7프리미엄 명점 컵라멘 (잇푸도·스미레)",
          jpName: "セブンプレミアム 名店カップ麺",
          priceJpy: 300,
          priceLabel: "약 ¥298~¥330",
          tag: "야식 · 선물",
          tip: "세븐 단독 협업 컵라멘 · 국물 퀄리티가 가게 수준이라 숙소 야식이나 기념품으로 인기",
          photo: "https://7premium.jp/files/item/1705GMD/4902105280898.jpg"
        },
        {
          id: "kb-7-5",
          name: "세븐 카페 커피 · 아이스 라떼",
          jpName: "セブンカフェ コーヒー / カフェラテ",
          priceJpy: 180,
          priceLabel: "약 ¥120~¥240",
          tag: "모닝 커피",
          tip: "갓 내린 원두 향과 고소한 우유 폼으로 가성비 최강 · 컵을 계산대에서 받아 머신에서 직접 추출",
          photo: "https://img-afd.7api-01.dp1.sej.co.jp/item-image/140469/AD9B8C5B9409AA25ACF610D38ECD9738.jpg"
        },
        {
          id: "kb-7-6",
          name: "매장에서 직접 튀긴 카레빵",
          jpName: "お店で揚げたカレーパン",
          priceJpy: 160,
          priceLabel: "약 ¥160",
          tag: "핫스낵 인기",
          tip: "계산대 옆 핫스낵 코너 · 겉은 바삭하고 속은 진한 일본식 소고기 카레가 듬뿍",
          photo: "https://img-afd.7api-01.dp1.sej.co.jp/item-image/150416/73A9CB644E78B141FC0B7195883AA835.jpg"
        },
        {
          id: "kb-7-7",
          name: "겨울 세븐 어묵 (오뎅)",
          jpName: "セブンのおでん (大根・たまご・ちくわ)",
          priceJpy: 140,
          priceLabel: "개당 약 ¥120~¥170",
          tag: "겨울 야식",
          tip: "추운 겨울밤 무(다이콘)·달걀·곤약에 따뜻한 다시 국물 조합 · 규슈 특제 유즈코쇼(유자후추) 추천",
          photo: "https://www.sej.co.jp/library/component/products/a/images/oden/mainvisual202203.jpg"
        },
        {
          id: "kb-7-8",
          name: "7프리미엄 촉촉 바움쿠헨",
          jpName: "しっとりバウムクーヘン",
          priceJpy: 195,
          priceLabel: "약 ¥180~¥210",
          tag: "빵 · 간식",
          tip: "부드럽고 촉촉한 식감의 겹겹이 케이크 · 퍽퍽하지 않아 부모님 차·커피 간식으로 인기",
          photo: "https://img-afd.7api-01.dp1.sej.co.jp/item-image/115269/1D8E33559045527FAD594741EF5FF72F.jpg"
        },
        {
          id: "kb-7-9",
          name: "두툼한 돈카츠 샌드위치",
          jpName: "ジューシーとんかつサンド",
          priceJpy: 450,
          priceLabel: "약 ¥420~¥480",
          tag: "든든한 한끼",
          tip: "고속버스 이동 전이나 공항 대기 중 간편 식사로 훌륭한 두툼한 등심 카츠산도",
          photo: "https://img-afd.7api-01.dp1.sej.co.jp/item-image/054170/B7A565AF7DAD7DD416E8976D6D050A60.jpg"
        },
        {
          id: "kb-7-10",
          name: "딸기 다이후쿠 · 크림 모찌",
          jpName: "いちご大福 / クリーム大福",
          priceJpy: 230,
          priceLabel: "약 ¥210~¥260",
          tag: "겨울 화과자",
          tip: "쫀득한 찹쌀떡 안에 팥앙금·생크림·통딸기가 들어있는 겨울 한정 일본식 디저트",
          photo: "https://img-afd.7api-01.dp1.sej.co.jp/item-image/115696/76824FCB857A11BE5AB236AF74B89C47.jpg"
        }
      ]
    },
    {
      brandId: "lawson",
      brandName: "로손",
      brandEn: "LAWSON",
      brandColor: "#0068B7",
      items: [
        {
          id: "kb-l-1",
          name: "우치카페 프리미엄 롤케이크",
          jpName: "プレミアムロールケーキ",
          priceJpy: 227,
          priceLabel: "약 ¥227",
          tag: "로손 시그니처",
          tip: "진한 홋카이도 생크림을 숟가락으로 떠먹는 로손 대표 디저트 · 저녁엔 품절 잦음",
          photo: "https://www.lawson.co.jp/recommend/original/detail/img/l788180.png"
        },
        {
          id: "kb-l-2",
          name: "가라아게군 (레귤러 · 레드 · 치즈)",
          jpName: "からあげクン",
          priceJpy: 250,
          priceLabel: "약 ¥248~¥259",
          tag: "핫스낵 1위",
          tip: "계산대 옆 따뜻한 한입 치킨 너겟 · 레드(매콤)와 치즈 맛이 한국인에게 가장 인기",
          photo: "https://www.lawson.co.jp/recommend/original/detail/img/l456071_8.png"
        },
        {
          id: "kb-l-3",
          name: "바스치 (바스크 치즈케이크)",
          jpName: "バスチー バスク風チーズケーキ",
          priceJpy: 286,
          priceLabel: "약 ¥286",
          tag: "꾸덕 치즈",
          tip: "겉은 은은한 카라멜, 속은 촉촉하고 진한 치즈 · 커피와 찰떡궁합",
          photo: "https://www.lawson.co.jp/lab/tsuushin/art/__icsFiles/afieldfile/2026/10/23/261124_product_008_800_600.jpg"
        },
        {
          id: "kb-l-4",
          name: "야키소바빵 (볶음면 빵)",
          jpName: "焼きそばパン",
          priceJpy: 210,
          priceLabel: "약 ¥200~¥230",
          tag: "든든한 간식",
          tip: "일본 특유의 짭조름한 볶음면이 들어간 빵 · 아침 대용이나 버스 이동 전 간식으로 딱",
          photo: "https://www.lawson.co.jp/recommend/original/detail/img/l821554.png"
        },
        {
          id: "kb-l-5",
          name: "우치카페 모찌롤 (쫀득 식감 롤)",
          jpName: "もち食感ロール (北海道産生クリーム)",
          priceJpy: 397,
          priceLabel: "약 ¥397",
          tag: "가족 공유용",
          tip: "6조각으로 잘려 있어 가족 3명이 나눠 먹기 딱 좋은 쫀득한 떡 식감의 생크림 롤케이크",
          photo: "https://www.lawson.co.jp/recommend/original/detail/img/l814228.png"
        },
        {
          id: "kb-l-6",
          name: "우치카페 도라모찌 (생크림 도라야키)",
          jpName: "どらもっち (あんこ＆ホイップ)",
          priceJpy: 215,
          priceLabel: "약 ¥200~¥225",
          tag: "쫀득 디저트",
          tip: "마(山芋)를 넣어 쫀득한 도라야키 피 안에 홋카이도 팥앙금과 생크림이 꽉 찬 인기템",
          photo: "https://www.lawson.co.jp/recommend/original/detail/img/l825453.png"
        },
        {
          id: "kb-l-7",
          name: "L치키 (로손 시그니처 치킨)",
          jpName: "Lチキ (レギュラー / レッド)",
          priceJpy: 240,
          priceLabel: "약 ¥240",
          tag: "육즙 치킨",
          tip: "파미치키와 쌍벽을 이루는 로손 뼈 없는 치킨 · 바삭한 튀김옷과 육즙이 풍부함",
          photo: "https://www.lawson.co.jp/recommend/original/detail/img/l534447_3.png"
        },
        {
          id: "kb-l-8",
          name: "우치카페 진한 커스터드 에클레어",
          jpName: "濃厚カスタードエクレア",
          priceJpy: 195,
          priceLabel: "약 ¥180~¥210",
          tag: "초코 디저트",
          tip: "쌉싸름한 다크초콜릿 코팅과 진한 커스터드 크림 조합 · 디저트 강자 로손의 숨은 인기템",
          photo: "https://www.lawson.co.jp/recommend/original/detail/img/l825776.png"
        },
        {
          id: "kb-l-9",
          name: "우치카페 생크림 크레페",
          jpName: "生クリームクレープ",
          priceJpy: 310,
          priceLabel: "약 ¥290~¥340",
          tag: "부드러운 식감",
          tip: "쫀득한 크레페 반죽에 신선한 생크림과 초코/딸기를 감싼 간편 디저트",
          photo: "https://www.lawson.co.jp/recommend/original/detail/img/l795290.png"
        },
        {
          id: "kb-l-10",
          name: "홋카이도 감자 고로케",
          jpName: "北海道産じゃがいものコロッケ",
          priceJpy: 120,
          priceLabel: "약 ¥110~¥130",
          tag: "100엔대 간식",
          tip: "계산대 옆 핫스낵 · 포슬포슬한 홋카이도 감자에 달콤한 다진 고기가 들어간 가성비 간식",
          photo: "https://www.lawson.co.jp/recommend/original/detail/img/l791357.png"
        }
      ]
    },
    {
      brandId: "famima",
      brandName: "패밀리마트",
      brandEn: "FamilyMart",
      brandColor: "#00A040",
      items: [
        {
          id: "kb-f-1",
          name: "파미치키 (시그니처 치킨)",
          jpName: "ファミチキ",
          priceJpy: 230,
          priceLabel: "약 ¥230~¥240",
          tag: "3사 치킨 1위",
          tip: "뼈 없는 바삭·촉촉 닭다리살 치킨 · 계산대에서 '파미치키 쿠다사이' 한 마디로 주문!",
          photo: "https://www.family.co.jp/content/dam/family/goods/0253116.jpg"
        },
        {
          id: "kb-f-2",
          name: "후르츠 산도 (과일 생크림 샌드)",
          jpName: "フルーツサンド",
          priceJpy: 360,
          priceLabel: "약 ¥350~¥398",
          tag: "겨울 딸기",
          tip: "12월 겨울철 달콤한 딸기와 부드러운 생크림이 꽉 찬 인기 디저트 샌드위치",
          photo: "https://www.family.co.jp/content/dam/family/goods/0911016.jpg"
        },
        {
          id: "kb-f-3",
          name: "명란마요 · 참치마요 오니기리",
          jpName: "手巻おむすび (明太マヨ)",
          priceJpy: 180,
          priceLabel: "약 ¥160~¥220",
          tag: "규슈 명란",
          tip: "후쿠오카·규슈 지역 한정 명란(멘타이코) 삼각김밥 · 바삭한 김과 짭조름한 명란 조합",
          photo: "https://www.family.co.jp/content/dam/family/goods/0410113.jpg"
        },
        {
          id: "kb-f-4",
          name: "겨울 니쿠만 (흑돼지 고기호빵)",
          jpName: "極旨 黒豚まん",
          priceJpy: 210,
          priceLabel: "약 ¥180~¥240",
          tag: "겨울 별미",
          tip: "추운 12월 밤 계산대 옆 찜기에서 꺼내주는 육즙 가득 흑돼지 호빵 · 부모님 추천!",
          photo: "https://www.family.co.jp/content/dam/family/goods/0240611.jpg"
        },
        {
          id: "kb-f-5",
          name: "파미마 스플레 푸딩",
          jpName: "スフレ・プリン",
          priceJpy: 330,
          priceLabel: "약 ¥320~¥348",
          tag: "파미마 1위",
          tip: "위는 폭신한 치즈 수플레 케이크, 아래는 부드러운 커스터드 푸딩 · 패밀리마트 디저트 판매 1위",
          photo: "https://www.family.co.jp/content/dam/family/goods/1940145.jpg"
        },
        {
          id: "kb-f-6",
          name: "버터 크루아상 메론빵",
          jpName: "バタークロワッサンメロンパン",
          priceJpy: 160,
          priceLabel: "약 ¥150~¥170",
          tag: "빵 1위",
          tip: "겉은 바삭한 쿠키 메론빵, 속은 버터 향 진한 크루아상 결이 살아있는 인기 빵",
          photo: "https://www.family.co.jp/content/dam/family/goods/1530902.jpg"
        },
        {
          id: "kb-f-7",
          name: "숯불 야키토리 꼬치 (닭다리·네기마)",
          jpName: "炭火焼きとり (もも・かわ)",
          priceJpy: 150,
          priceLabel: "개당 약 ¥140~¥160",
          tag: "야식 · 안주",
          tip: "계산대 옆 핫스낵 · 숯불 향이 살아있어 숙소에서 맥주·하이볼과 함께 즐기기 딱 좋습니다",
          photo: "https://www.family.co.jp/content/dam/family/goods/0254786.jpg"
        },
        {
          id: "kb-f-8",
          name: "쫀득 크림 타이야키 (붕어빵)",
          jpName: "クリームたい焼き (カスタード)",
          priceJpy: 180,
          priceLabel: "약 ¥170~¥190",
          tag: "냉장 디저트",
          tip: "차갑고 쫀득한 붕어빵 피 안에 진한 커스터드 크림이 가득 · 겨울에도 인기",
          photo: "https://www.family.co.jp/content/dam/family/goods/1941951.jpg"
        },
        {
          id: "kb-f-9",
          name: "부드러운 마스카포네 티라미수",
          jpName: "とろけるティラミス",
          priceJpy: 340,
          priceLabel: "약 ¥320~¥360",
          tag: "고급 디저트",
          tip: "홋카이도 마스카포네 치즈와 에스프레소 시럽이 어우러진 카페 퀄리티 컵 디저트",
          photo: "https://www.family.co.jp/content/dam/family/company/news_releases/2024/tiramisu.jpg"
        },
        {
          id: "kb-f-10",
          name: "파미마 스위츠 마카롱 (2입)",
          jpName: "ファミマルSweets マカロン",
          priceJpy: 290,
          priceLabel: "약 ¥250~¥320",
          tag: "달콤 간식",
          tip: "라즈베리·바닐라·피스타치오 등 쫀득한 꼬끄와 진한 필링 · 가벼운 디저트로 인기",
          photo: "https://www.family.co.jp/content/dam/family/company/news_releases/2025/macaronsand.jpg"
        }
      ]
    }
  ];

  const DAY_DATES = {
    day1: { date: "2026-12-26", cityKey: "beppu", cityLabel: "벳푸 간나와" },
    day2: { date: "2026-12-27", cityKey: "yufuin", cityLabel: "유후인" },
    day3: { date: "2026-12-28", cityKey: "fukuoka", cityLabel: "다자이후 · 후쿠오카" },
    day4: { date: "2026-12-29", cityKey: "fukuoka", cityLabel: "후쿠오카 · 모모치" },
    day5: { date: "2026-12-30", cityKey: "fukuoka", cityLabel: "후쿠오카" }
  };

  const WEATHER_COORDS = {
    beppu: { lat: 33.2846, lon: 131.4912, label: "벳푸" },
    yufuin: { lat: 33.2665, lon: 131.3550, label: "유후인" },
    fukuoka: { lat: 33.5902, lon: 130.4017, label: "후쿠오카" }
  };

  let weatherData = loadJSON(STORAGE_KEYS.weatherCache, null);
  let weatherLoading = false;

  let DATA = null;
  let appInitialized = false;

  let state = {
    activeTab: "day1",
    lastDayTab: "day1",
    categoryFilter: "전체",
    checklistFilter: "전체",
    konbiniFilter: "all",
    packingFilter: "전체",
    searchQuery: "",
    accordionsExpanded: null, // null = auto (open on desktop, collapsed on mobile)
    checks: loadJSON(STORAGE_KEYS.checks, {}),
    konbiniChecks: loadJSON(STORAGE_KEYS.konbiniChecks, {}),
    packingChecks: loadJSON(STORAGE_KEYS.packingChecks, {}),
    packingCustom: loadJSON(STORAGE_KEYS.packingCustom, []),
    fxRate: parseFloat(localStorage.getItem(STORAGE_KEYS.fxRate) || "9.3") || 9.3
  };

  function isMobileViewport() {
    return window.matchMedia && window.matchMedia("(max-width: 720px)").matches;
  }

  function shouldExpandDetails(forceOpen = false) {
    if (forceOpen) return true;
    if (state.accordionsExpanded !== null) return state.accordionsExpanded;
    return !isMobileViewport();
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function b64ToBytes(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  async function decryptTripData(password) {
    const enc = window.ENCRYPTED_TRIP;
    if (!enc) throw new Error("암호화된 데이터를 찾을 수 없습니다.");

    const salt = b64ToBytes(enc.salt);
    const iv = b64ToBytes(enc.iv);
    const mac = b64ToBytes(enc.mac);
    const ct = b64ToBytes(enc.ct);

    const pwBytes = new TextEncoder().encode(password);
    const baseKey = await crypto.subtle.importKey("raw", pwBytes, "PBKDF2", false, ["deriveBits"]);
    const derived = await crypto.subtle.deriveBits(
      { name: "PBKDF2", salt, iterations: enc.iter, hash: "SHA-256" },
      baseKey,
      512
    );

    const keyBytes = new Uint8Array(derived);
    const encKeyRaw = keyBytes.slice(0, 32);
    const macKeyRaw = keyBytes.slice(32, 64);

    const macKey = await crypto.subtle.importKey(
      "raw",
      macKeyRaw,
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );

    const macInput = new Uint8Array(iv.length + ct.length);
    macInput.set(iv, 0);
    macInput.set(ct, iv.length);

    const valid = await crypto.subtle.verify("HMAC", macKey, mac, macInput);
    if (!valid) throw new Error("INVALID_PASSWORD");

    const encKey = await crypto.subtle.importKey("raw", encKeyRaw, { name: "AES-CBC" }, false, ["decrypt"]);
    const plainBuf = await crypto.subtle.decrypt({ name: "AES-CBC", iv }, encKey, ct);
    const jsonText = new TextDecoder().decode(plainBuf);
    return JSON.parse(jsonText);
  }

  function getJstNow() {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    return new Date(utcMs + 9 * 3600000);
  }

  function getJstDateString() {
    const d = getJstNow();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function getTodayTripDayId() {
    const todayStr = getJstDateString();
    for (const [dayId, info] of Object.entries(DAY_DATES)) {
      if (info.date === todayStr) return dayId;
    }
    return null;
  }

  function parseTimeRangeMinutes(timeStr = "") {
    const m = timeStr.match(/(\d{1,2}):(\d{2})\s*[~-]\s*(\d{1,2}):(\d{2})/);
    if (!m) return null;
    return {
      start: parseInt(m[1], 10) * 60 + parseInt(m[2], 10),
      end: parseInt(m[3], 10) * 60 + parseInt(m[4], 10)
    };
  }

  function getDayTimelineStatus(day) {
    const todayDayId = getTodayTripDayId();
    if (todayDayId !== day.id) return { isToday: false, statuses: [], focusIndex: -1 };

    const jst = getJstNow();
    const nowMin = jst.getHours() * 60 + jst.getMinutes();
    let nextAssigned = false;
    let focusIndex = -1;

    const statuses = day.items.map((item, idx) => {
      const range = parseTimeRangeMinutes(item.time);
      if (!range) return null;
      if (nowMin >= range.start && nowMin <= range.end) {
        if (focusIndex === -1) focusIndex = idx;
        return { kind: "now", label: "지금 진행 중" };
      }
      if (nowMin < range.start && !nextAssigned) {
        nextAssigned = true;
        if (focusIndex === -1) focusIndex = idx;
        const diff = range.start - nowMin;
        const waitText = diff >= 60
          ? `${Math.floor(diff / 60)}시간 ${diff % 60 ? (diff % 60) + "분 " : ""}후`
          : `${diff}분 후`;
        return { kind: "next", label: `다음 일정 · ${waitText}` };
      }
      if (nowMin > range.end) {
        return { kind: "past", label: "완료" };
      }
      return null;
    });

    return { isToday: true, statuses, focusIndex };
  }

  function wmoToInfo(code) {
    if (code === 0) return { icon: "☀️", text: "맑음" };
    if (code <= 2) return { icon: "⛅", text: "구름 조금" };
    if (code === 3) return { icon: "☁️", text: "흐림" };
    if (code === 45 || code === 48) return { icon: "🌫️", text: "안개" };
    if (code >= 51 && code <= 67) return { icon: "🌧️", text: "비" };
    if (code >= 71 && code <= 77) return { icon: "❄️", text: "눈" };
    if (code >= 80 && code <= 82) return { icon: "🌦️", text: "소나기" };
    if (code >= 85 && code <= 86) return { icon: "🌨️", text: "눈보라" };
    if (code >= 95) return { icon: "⛈️", text: "뇌우" };
    return { icon: "🌤️", text: "변동" };
  }

  async function fetchKyushuWeather() {
    if (weatherLoading) return;
    const now = Date.now();
    if (weatherData && weatherData.fetchedAt && now - weatherData.fetchedAt < 30 * 60 * 1000) {
      return;
    }
    if (!navigator.onLine) return;

    weatherLoading = true;
    try {
      const entries = await Promise.all(
        Object.entries(WEATHER_COORDS).map(async ([key, c]) => {
          const url = `https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FTokyo&forecast_days=14`;
          const res = await fetch(url);
          if (!res.ok) throw new Error("Weather HTTP " + res.status);
          const json = await res.json();
          return [key, json];
        })
      );
      weatherData = {
        fetchedAt: Date.now(),
        cities: Object.fromEntries(entries)
      };
      localStorage.setItem(STORAGE_KEYS.weatherCache, JSON.stringify(weatherData));
      if (DATA) render();
    } catch {
      // Keep cached weather or fail silently offline
    } finally {
      weatherLoading = false;
    }
  }

  function renderWeatherStrip(day) {
    const meta = DAY_DATES[day.id];
    if (!meta) return "";
    const city = weatherData && weatherData.cities && weatherData.cities[meta.cityKey];

    if (!city) {
      return `
        <div class="weather-strip weather-loading">
          <span>🌤️ ${escapeHtml(meta.cityLabel)} 현지 날씨 불러오는 중...</span>
        </div>
      `;
    }

    const cur = city.current;
    const curInfo = cur ? wmoToInfo(cur.weather_code) : null;
    const daily = city.daily;
    let forecastHtml = "";
    let tipBadge = "";

    if (daily && daily.time) {
      const idx = daily.time.indexOf(meta.date);
      if (idx !== -1) {
        const dInfo = wmoToInfo(daily.weather_code[idx]);
        const tMin = Math.round(daily.temperature_2m_min[idx]);
        const tMax = Math.round(daily.temperature_2m_max[idx]);
        const rain = daily.precipitation_probability_max ? daily.precipitation_probability_max[idx] : null;
        forecastHtml = `
          <div class="weather-main">
            <span class="weather-icon" aria-hidden="true">${dInfo.icon}</span>
            <div>
              <div class="weather-title">${escapeHtml(meta.cityLabel)} · ${escapeHtml(day.date)} 예보</div>
              <div class="weather-metrics mono-num">
                <strong>${dInfo.text}</strong>
                <span>최저 ${tMin}° / 최고 ${tMax}°</span>
                ${rain !== null && rain !== undefined ? `<span>강수 ${rain}%</span>` : ""}
              </div>
            </div>
          </div>
        `;
        if (rain >= 40) tipBadge = `<span class="weather-tip warn">☔ 우산 챙기기</span>`;
        else if (tMin <= 4) tipBadge = `<span class="weather-tip">🧣 아침·저녁 방한 필수</span>`;
      }
    }

    const currentHtml = cur && curInfo ? `
      <div class="weather-now">
        <span class="weather-now-label">현지 현재</span>
        <strong class="mono-num">${curInfo.icon} ${Math.round(cur.temperature_2m)}°</strong>
        <span class="weather-now-sub">체감 ${Math.round(cur.apparent_temperature)}°</span>
        ${tipBadge}
      </div>
    ` : "";

    return `
      <div class="weather-strip">
        ${forecastHtml || `<div class="weather-main"><strong>${escapeHtml(meta.cityLabel)} 현지 날씨</strong></div>`}
        ${currentHtml}
      </div>
    `;
  }

  function loadActiveTab() {
    const hash = window.location.hash.replace("#", "");
    const valid = [...DATA.days.map(d => d.id), "reservations", "checklist", "convenience", "packing"];
    if (valid.includes(hash)) return hash;
    const todayTripDay = getTodayTripDayId();
    if (todayTripDay) return todayTripDay;
    const saved = localStorage.getItem(STORAGE_KEYS.activeTab);
    return valid.includes(saved) ? saved : "day1";
  }

  function escapeHtml(str = "") {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function linkifyPhones(text = "") {
    const safe = escapeHtml(text);
    return safe.replace(/(\+81-\d{2,3}-\d{2,4}-\d{4}|\b0\d{1,2}-\d{3,4}-\d{4}\b)/g, (m) => {
      const tel = m.replace(/[^+\d]/g, "");
      return `<a href="tel:${tel}" title="전화 걸기">${m}</a>`;
    });
  }

  function formatJPY(n) {
    return "¥" + Number(n).toLocaleString("ko-KR");
  }

  function formatKRW(jpy) {
    return "₩" + Math.round(Number(jpy) * state.fxRate).toLocaleString("ko-KR");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
  }

  async function copyText(text, label = "텍스트") {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} 복사 완료!`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(`${label} 복사 완료!`);
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const moon = document.querySelector(".icon-moon");
    const sun = document.querySelector(".icon-sun");
    if (!moon || !sun) return;
    if (theme === "dark") {
      moon.classList.add("hidden");
      sun.classList.remove("hidden");
    } else {
      moon.classList.remove("hidden");
      sun.classList.add("hidden");
    }
  }

  // D-1 defaults to crisp Pocket Guidebook Light Mode unless user toggles dark
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    applyTheme(saved || "light");
  }

  function updateDDay() {
    const badge = document.getElementById("ddayBadge");
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const start = new Date(2026, 11, 26);
    const end = new Date(2026, 11, 30);
    const diff = Math.round((start - today) / (1000 * 60 * 60 * 24));
    if (diff > 0) {
      badge.textContent = `D-${diff}`;
    } else if (today <= end) {
      const dayNum = Math.round((today - start) / (1000 * 60 * 60 * 24)) + 1;
      badge.textContent = `DAY ${dayNum}`;
    } else {
      badge.textContent = "4박 5일";
    }
  }

  function updateChecklistSummary() {
    const total = DATA.checklist.length;
    const done = DATA.checklist.filter(item => state.checks[item.id]).length;
    const pill = document.getElementById("heroCheckPill");
    if (pill) pill.textContent = `체크 ${done}/${total}`;
    const mobBadge = document.getElementById("mobCheckBadge");
    if (mobBadge) mobBadge.textContent = `${done}/${total}`;
  }

  function updateMobileBottomNav() {
    const nav = document.getElementById("mobileBottomNav");
    if (!nav) return;
    const activeKey = state.activeTab === "reservations"
      ? "reservations"
      : state.activeTab === "checklist"
        ? "checklist"
        : "itinerary";
    nav.querySelectorAll("[data-mob-nav]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.mobNav === activeKey);
    });
  }

  function openContactsSheet() {
    const sheet = document.getElementById("contactsSheet");
    const body = document.getElementById("contactsSheetBody");
    if (!sheet || !body) return;

    const contacts = [
      {
        role: "숙소 1 · 벳푸",
        name: "오니야마 호텔 (おにやまホテル)",
        sub: "체크인 15:00~18:00 (18시 이후 지연 시 필수 연락) · 확정번호 20261126282200298",
        phone: "+81-977-66-1121",
        mapUrl: ONIYAMA_MAP_URL
      },
      {
        role: "숙소 2 · 하카타",
        name: "에어비앤비 운영사 (주식회사 구스쿠)",
        sub: "영업 10:00~19:00 · 긴급 22:00까지 · 미노시마 3丁目22-42",
        phone: "+81-92-753-6509",
        mapUrl: AIRBNB_MAP_URL
      },
      {
        role: "고속버스",
        name: "고속버스 예약센터 (47910 / 47905편)",
        sub: "12/26 47910편 취소 마감 12:21 · 항공 지연 시 연락",
        phone: "092-734-2727"
      },
      {
        role: "벳푸 식당",
        name: "오기야 칸나와점 (야키토리)",
        sub: "18:00~00:30 (화 휴무) · 전화 예약 권장",
        phone: "+81-977-67-7722",
        mapUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ2yZiGaKnRjURQoVM00cg7Iw"
      }
    ];

    body.innerHTML = contacts.map(c => `
      <div class="contact-item">
        <div class="contact-top">
          <span class="contact-name">${escapeHtml(c.name)}</span>
          <span class="contact-role">${escapeHtml(c.role)}</span>
        </div>
        <div class="contact-sub">${escapeHtml(c.sub)}</div>
        <div class="contact-actions">
          <a class="cta-link" href="tel:${c.phone.replace(/[^+\d]/g, "")}">📞 ${escapeHtml(c.phone)} 전화</a>
          ${c.mapUrl ? `<a class="map-pill-link" href="${escapeHtml(c.mapUrl)}" target="_blank" rel="noopener noreferrer">📍 지도 ↗</a>` : ""}
        </div>
      </div>
    `).join("");

    sheet.classList.add("open");
    sheet.setAttribute("aria-hidden", "false");
  }

  function closeContactsSheet() {
    const sheet = document.getElementById("contactsSheet");
    if (!sheet) return;
    sheet.classList.remove("open");
    sheet.setAttribute("aria-hidden", "true");
  }

  function renderTabs() {
    const container = document.getElementById("tabsContainer");
    const doneCount = DATA.checklist.filter(i => state.checks[i.id]).length;
    const totalChecks = DATA.checklist.length;
    const allPackingItems = [...PACKING_DATA.flatMap(c => c.items), ...state.packingCustom];
    const packedDone = allPackingItems.filter(i => state.packingChecks[i.id]).length;
    const packedTotal = allPackingItems.length;

    const todayDayId = getTodayTripDayId();
    const tabs = [
      ...DATA.days.map(d => ({
        id: d.id,
        label: d.shortLabel,
        sub: d.date.split(" ")[0],
        isToday: d.id === todayDayId
      })),
      { id: "reservations", label: "확정 예약 · 비용", accent: true },
      { id: "convenience", label: "편의점" },
      { id: "packing", label: "준비물", badge: `${packedDone}/${packedTotal}` },
      { id: "checklist", label: "체크리스트", badge: `${doneCount}/${totalChecks}` }
    ];

    container.innerHTML = tabs.map(t => {
      const isActive = state.activeTab === t.id && !state.searchQuery;
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isActive}"
          class="tab-btn ${t.accent ? "tab-accent" : ""} ${isActive ? "active" : ""}"
          data-tab="${t.id}"
        >
          <span>${t.label}</span>
          ${t.sub ? `<span class="tab-sub">${t.sub}</span>` : ""}
          ${t.isToday ? `<span class="today-dot-badge">오늘</span>` : ""}
          ${t.badge ? `<span class="tab-badge">${t.badge}</span>` : ""}
        </button>
      `;
    }).join("");

    container.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeTab = btn.dataset.tab;
        if (state.activeTab.startsWith("day")) state.lastDayTab = state.activeTab;
        state.categoryFilter = "전체";
        if (state.searchQuery) {
          state.searchQuery = "";
          document.getElementById("globalSearch").value = "";
          document.getElementById("clearSearch").classList.add("hidden");
        }
        localStorage.setItem(STORAGE_KEYS.activeTab, state.activeTab);
        history.replaceState(null, "", `#${state.activeTab}`);
        render();
      });
    });
  }

  const ONIYAMA_MAP_URL = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("おにやまホテル 大分県別府市鉄輪335-1");
  const AIRBNB_MAP_URL = "https://maps.app.goo.gl/2CszbbEwfZePvczN8";

  function gmapSearch(query) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
  }

  function getPlaceMapLinks(item) {
    const t = item.title || "";
    const links = [];

    if (t.includes("오니야마 호텔")) {
      links.push({ label: "오니야마 호텔 지도", url: ONIYAMA_MAP_URL });
    }
    if (t.includes("간나와 지옥순례")) {
      links.push(
        { label: "우미지고쿠 지도", url: gmapSearch("海地獄 別府") },
        { label: "오니야마 지옥 지도", url: gmapSearch("鬼山地獄 別府") },
        { label: "가마도 지옥 지도", url: gmapSearch("かまど地獄 別府") }
      );
    }
    if (t.includes("긴린코 호수")) {
      links.push({ label: "긴린코 호수 지도", url: gmapSearch("金鱗湖 由布院") });
    }
    if (t.includes("유노쓰보 거리")) {
      links.push(
        { label: "유노쓰보 거리 지도", url: gmapSearch("湯の坪街道 由布院") },
        { label: "플로랄 빌리지 지도", url: gmapSearch("湯布院フローラルヴィレッジ") }
      );
    }
    if (t.includes("오후 유후인 산책")) {
      links.push({ label: "유후인역 족욕 지도", url: gmapSearch("由布院駅 足湯") });
    }
    if (t.includes("다자이후 텐만구")) {
      links.push(
        { label: "다자이후 텐만구 지도", url: gmapSearch("太宰府天満宮") },
        { label: "스타벅스 다자이후 지도", url: gmapSearch("スターバックス コーヒー 太宰府天満宮表参道店") },
        { label: "코묘젠지 지도", url: gmapSearch("光明禅寺 太宰府") }
      );
    }
    if (t.includes("하카타역 일루미네이션")) {
      links.push({ label: "하카타역 앞 광장 지도", url: gmapSearch("JR博多駅前広場") });
    }
    if (t.includes("치이카와 랜드")) {
      links.push({ label: "치이카와 랜드(파르코 8F) 지도", url: gmapSearch("ちいかわらんど 福岡パルコ店") });
    }
    if (t.includes("구시다 신사")) {
      links.push(
        { label: "구시다 신사 지도", url: gmapSearch("櫛田神社 福岡") },
        { label: "가와바타 상점가 지도", url: gmapSearch("川端通商店街 福岡") }
      );
    }
    if (t.includes("캐널시티")) {
      links.push({ label: "캐널시티 하카타 지도", url: gmapSearch("キャナルシティ博多") });
    }
    if (t.includes("텐진 지하상가")) {
      links.push({ label: "텐진 지하상가 지도", url: gmapSearch("天神地下街 福岡") });
    }
    if (t.includes("오호리 공원")) {
      links.push({ label: "오호리 공원 지도", url: gmapSearch("大濠公園 福岡") });
    }
    if (t.includes("후쿠오카 타워")) {
      links.push({ label: "후쿠오카 타워 지도", url: gmapSearch("福岡タワー") });
    }
    if (t.includes("모모치하마 해변")) {
      links.push({ label: "모모치하마 해변 지도", url: gmapSearch("シーサイドももち海浜公園") });
    }
    if (t.includes("나카스 리버크루즈")) {
      links.push({ label: "리버크루즈 승선장(후쿠하쿠 데아이 다리) 지도", url: gmapSearch("福博であい橋 乗船場 福岡") });
    }
    if (t.includes("나카스 히카리노")) {
      links.push({ label: "나카스 강변 지도", url: gmapSearch("中洲川端 福岡") });
    }
    if (t.includes("에어비앤비 체크아웃")) {
      links.push({ label: "에어비앤비 숙소 지도", url: AIRBNB_MAP_URL });
    }
    if (t.includes("아뮤플라자") || t.includes("한큐 백화점")) {
      links.push(
        { label: "하카타 한큐 백화점 지도", url: gmapSearch("博多阪急") },
        { label: "아뮤플라자 하카타 지도", url: gmapSearch("アミュプラザ博多") },
        { label: "하카타 데이토스 지도", url: gmapSearch("博多デイトス") }
      );
    }

    return links;
  }

  function getStayMapUrl(stayText = "") {
    if (stayText.includes("오니야마")) return ONIYAMA_MAP_URL;
    if (stayText.includes("Hakata Rivage") || stayText.includes("미노시마")) return AIRBNB_MAP_URL;
    return "";
  }

  function getSpotPhotos(item) {
    const t = item.title || "";
    if (t.includes("간나와 지옥순례")) {
      return [
        {
          caption: "우미지고쿠 (코발트빛 열탕)",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Beppu_Umi-jigoku04n4272.jpg/960px-Beppu_Umi-jigoku04n4272.jpg",
          mapUrl: gmapSearch("海地獄 別府")
        },
        {
          caption: "벳푸 온천가 증기 풍경",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Beppu_City.jpg/960px-Beppu_City.jpg",
          mapUrl: gmapSearch("鉄輪温泉 別府")
        }
      ];
    }
    if (t.includes("긴린코 호수")) {
      return [
        {
          caption: "긴린코 호수 (金鱗湖)",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Lake_Kinrin_in_Yufuin%2C_Oita_-_Aug_24%2C_2018_%281%29.jpg/960px-Lake_Kinrin_in_Yufuin%2C_Oita_-_Aug_24%2C_2018_%281%29.jpg",
          mapUrl: gmapSearch("金鱗湖 由布院")
        }
      ];
    }
    if (t.includes("유노쓰보 거리")) {
      return [
        {
          caption: "유노쓰보 거리 & 유후다케 전망",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Mount_Yufudake_from_Yunotsubo_Street.JPG/960px-Mount_Yufudake_from_Yunotsubo_Street.JPG",
          mapUrl: gmapSearch("湯の坪街道 由布院")
        }
      ];
    }
    if (t.includes("다자이후 텐만구")) {
      return [
        {
          caption: "다자이후 텐만구 본전",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/20100719_Dazaifu_Tenmangu_Shrine_3328.jpg/960px-20100719_Dazaifu_Tenmangu_Shrine_3328.jpg",
          mapUrl: gmapSearch("太宰府天満宮")
        },
        {
          caption: "쿠마 겐고 스타벅스 다자이후",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Dazaifu-sutaba.JPG/960px-Dazaifu-sutaba.JPG",
          mapUrl: gmapSearch("スターバックス コーヒー 太宰府天満宮表参道店")
        }
      ];
    }
    if (t.includes("하카타역 일루미네이션")) {
      return [
        {
          caption: "하카타역 겨울 일루미네이션",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Fukuoka-hakata-station-winter-illumination-2018.jpg/960px-Fukuoka-hakata-station-winter-illumination-2018.jpg",
          mapUrl: gmapSearch("JR博多駅前広場")
        }
      ];
    }
    if (t.includes("구시다 신사")) {
      return [
        {
          caption: "구시다 신사 (櫛田神社)",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Kushidajinjafukuoka01.jpg/960px-Kushidajinjafukuoka01.jpg",
          mapUrl: gmapSearch("櫛田神社 福岡")
        }
      ];
    }
    if (t.includes("캐널시티")) {
      return [
        {
          caption: "캐널시티 하카타",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Canal_City_HAKATA_%2C_%E3%82%AD%E3%83%A3%E3%83%8A%E3%83%AB%E3%82%B7%E3%83%86%E3%82%A3%E5%8D%9A%E5%A4%9A_-_panoramio.jpg/960px-Canal_City_HAKATA_%2C_%E3%82%AD%E3%83%A3%E3%83%8A%E3%83%AB%E3%82%B7%E3%83%86%E3%82%A3%E5%8D%9A%E5%A4%9A_-_panoramio.jpg",
          mapUrl: gmapSearch("キャナルシティ博多")
        }
      ];
    }
    if (t.includes("텐진 지하상가")) {
      return [
        {
          caption: "텐진 지하상가 (天神地下街)",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Tenjin-underground-mall.jpg/960px-Tenjin-underground-mall.jpg",
          mapUrl: gmapSearch("天神地下街 福岡")
        }
      ];
    }
    if (t.includes("오호리 공원")) {
      return [
        {
          caption: "오호리 공원 (大濠公園)",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/%E5%A4%A7%E6%BF%A0%E5%85%AC%E5%9C%92_%283359545709%29.jpg/960px-%E5%A4%A7%E6%BF%A0%E5%85%AC%E5%9C%92_%283359545709%29.jpg",
          mapUrl: gmapSearch("大濠公園 福岡")
        }
      ];
    }
    if (t.includes("후쿠오카 타워")) {
      return [
        {
          caption: "후쿠오카 타워 (福岡タワー)",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Fukuoka_Tower_2010-01-18.jpg/960px-Fukuoka_Tower_2010-01-18.jpg",
          mapUrl: gmapSearch("福岡タワー")
        }
      ];
    }
    if (t.includes("모모치하마 해변")) {
      return [
        {
          caption: "시사이드 모모치 해변공원",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Seaside_Momochi_Seaside_Park_Jigy%C5%8Dhama_Ch%C5%AB%C5%8D-ku_Momochihama_Sawara-ku_Fukuoka_City_20221225.jpg/960px-Seaside_Momochi_Seaside_Park_Jigy%C5%8Dhama_Ch%C5%AB%C5%8D-ku_Momochihama_Sawara-ku_Fukuoka_City_20221225.jpg",
          mapUrl: gmapSearch("シーサイドももち海浜公園")
        }
      ];
    }
    if (t.includes("나카스 히카리노") || t.includes("나카스 리버크루즈")) {
      return [
        {
          caption: "나카스 강변 야경 (리버크루즈)",
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Nakasu02.jpg/960px-Nakasu02.jpg",
          mapUrl: gmapSearch("福博であい橋 乗船場 福岡")
        }
      ];
    }
    return [];
  }

  function openPhotoLightbox(url, caption, mapUrl) {
    let lb = document.getElementById("photoLightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "photoLightbox";
      lb.className = "lightbox";
      lb.innerHTML = `
        <div class="lightbox-dialog" role="dialog" aria-modal="true">
          <button type="button" class="lightbox-close" aria-label="닫기">&times;</button>
          <img class="lightbox-img" src="" alt="" referrerpolicy="no-referrer" />
          <div class="lightbox-footer">
            <span class="lightbox-caption"></span>
            <a class="cta-link lightbox-map" href="#" target="_blank" rel="noopener noreferrer">📍 구글 지도 열기 ↗</a>
          </div>
        </div>
      `;
      lb.addEventListener("click", (e) => {
        if (e.target === lb || e.target.closest(".lightbox-close")) {
          lb.classList.remove("open");
        }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") lb.classList.remove("open");
      });
      document.body.appendChild(lb);
    }
    lb.querySelector(".lightbox-img").src = url;
    lb.querySelector(".lightbox-img").alt = caption;
    lb.querySelector(".lightbox-caption").textContent = caption;
    const mapA = lb.querySelector(".lightbox-map");
    if (mapUrl) {
      mapA.href = mapUrl;
      mapA.classList.remove("hidden");
    } else {
      mapA.classList.add("hidden");
    }
    lb.classList.add("open");
  }

  function getRestaurantWaitInfo(name = "") {
    if (name.includes("카메쇼")) return { level: "high", time: "저녁 피크 40분~1시간+", tip: "재료 소진 조기 마감 잦음 · 17시대 이른 방문 추천" };
    if (name.includes("로바타 진")) return { level: "low", time: "예약 시 대기 없음", tip: "인기 화로구이 이자카야 · 주말 사전 예약 권장" };
    if (name.includes("야키니쿠 본")) return { level: "low", time: "예약 시 대기 없음", tip: "한국어 메뉴 · 주말 저녁 만석 대비 예약 권장" };
    if (name.includes("유후마부시 신")) return { level: "high", time: "12시 피크 1시간~1.5시간+", tip: "10:00~10:30 사전 접수 또는 13:30 이후 추천" };
    if (name.includes("코하루 우동")) return { level: "mid", time: "12시 피크 20~40분", tip: "유후마부시 대안 1위 · 회전 빠른 편" };
    if (name.includes("유노타케안")) return { level: "low", time: "예약 시 대기 없음 (워크인 20~30분)", tip: "11시 오픈 직후 또는 사전 예약 추천" };
    if (name.includes("나미만")) return { level: "mid", time: "13시대 20~40분", tip: "13:30 이후 대기 감소 · 재료 소진 유의" };
    if (name.includes("카구라")) return { level: "mid", time: "13시대 20~30분", tip: "참배길 초입 인기 덮밥 · 회전 무난" };
    if (name.includes("이치란 다자이후")) return { level: "mid", time: "13시대 20~40분", tip: "오각형 합격 라멘 · 1인석 많아 회전 빠름" };
    if (name.includes("마에다야 하카타점")) return { level: "high", time: "19시 워크인 40분~1시간+", tip: "연말 피크 · 온라인 사전 예약 필수" };
    if (name.includes("오오야마")) return { level: "mid", time: "19시 워크인 40~50분+", tip: "하카타역 직결 혼잡 · 사전 예약 권장" };
    if (name.includes("하나미도리")) return { level: "mid", time: "19시 워크인 만석 잦음", tip: "예약 비중 높음 · 온라인 사전 예약 권장" };
    if (name.includes("효탄 스시")) return { level: "mid", time: "11:30 기준 30분~1시간", tip: "오픈 직후 줄 형성 · 11시 오픈런 추천" };
    if (name.includes("사시스")) return { level: "mid", time: "11:30 기준 30~50분", tip: "오픈 직후 방문 유리 · 테이블 회전 빠른 편" };
    if (name.includes("신신 라멘") && name.includes("텐진")) return { level: "mid", time: "11:30 기준 20~40분", tip: "라멘 특성상 회전 빠름 · 12시 전 방문 유리" };
    if (name.includes("니쿠이치")) return { level: "high", time: "19:30 워크인 거의 불가", tip: "후쿠오카 1위 와규 · 온라인 사전 예약 필수" };
    if (name.includes("마에다야 총본점")) return { level: "high", time: "19:30 워크인 1시간+", tip: "연말 저녁 피크 · 온라인 사전 예약 필수" };
    if (name.includes("탄야 하카타")) return { level: "low", time: "10:15 기준 10~20분 (여유)", tip: "아침 피크(7:30~8:30) 이후라 수월 · 아침정식 10시 마감" };
    if (name.includes("다이치노 우동")) return { level: "low", time: "11시 오픈 직후 10~20분", tip: "키오스크 주문 · 회전 매우 빠름 (11:30 이후 혼잡)" };
    if (name.includes("신신 라멘") && name.includes("데이토스")) return { level: "low", time: "10:15 기준 10~15분 (여유)", tip: "10시 오픈 직후라 대기 짧음 · 역 구내 이동 편리" };
    return null;
  }

  function getRestaurantMapUrl(r) {
    if (r.mapUrl) return r.mapUrl;
    if (r.name && r.name.includes("오기야")) {
      return "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ2yZiGaKnRjURQoVM00cg7Iw";
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((r.name || "") + " 벳푸")}`;
  }

  function renderScheduleRow(item, dayTagLabel = "", forceExpand = false, liveStatus = null, rowId = "") {
    const expandOpen = shouldExpandDetails(forceExpand || (liveStatus && (liveStatus.kind === "now" || liveStatus.kind === "next")));

    const restCardsHtml = item.restaurants && item.restaurants.length ? `
      <div class="restaurants-grid">
        ${item.restaurants.map(r => {
          const mapUrl = getRestaurantMapUrl(r);
          const waitInfo = getRestaurantWaitInfo(r.name);
          const badgeCls = r.badge.includes("필수")
            ? "badge-required"
            : r.badge.includes("권장") || r.badge.includes("부분")
              ? "badge-recommended"
              : "badge-walkin";
          return `
            <div class="rest-card" data-map-url="${escapeHtml(mapUrl)}" role="link" tabindex="0" title="${escapeHtml(r.name)} — 구글 지도 열기">
              <div class="rest-top">
                <span class="rest-name">${escapeHtml(r.name)}</span>
                <span class="rest-badge ${badgeCls}">${escapeHtml(r.badge)}</span>
              </div>
              <div class="rest-menu">${escapeHtml(r.menu)}</div>
              ${waitInfo ? `
                <div class="rest-wait wait-${waitInfo.level}">
                  <strong>⏱ ${escapeHtml(waitInfo.time)}</strong>
                  <span>${escapeHtml(waitInfo.tip)}</span>
                </div>
              ` : ""}
              ${(r.rating || r.location) ? `
                <div class="rest-meta">
                  ${r.rating ? `<span class="rest-rating">★ ${escapeHtml(r.rating)}</span>` : ""}
                  ${r.location ? `<span>${escapeHtml(r.location)}</span>` : ""}
                </div>
              ` : ""}
              ${r.hours ? `<div class="rest-hours">${linkifyPhones(r.hours)}</div>` : ""}
              <div class="rest-map-btn">
                <a href="${escapeHtml(mapUrl)}" target="_blank" rel="noopener noreferrer">구글 지도 열기 ↗</a>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    ` : "";

    const restHtml = item.restaurants && item.restaurants.length ? `
      <details class="detail-accordion" ${expandOpen ? "open" : ""}>
        <summary>🍽️ ${escapeHtml(item.restaurantsLabel || "추천 식당 후보")} (${item.restaurants.length}곳 · 지도 이동)</summary>
        <div class="detail-accordion-body">${restCardsHtml}</div>
      </details>
    ` : "";

    const existingLinks = item.links || [];
    const autoMapLinks = getPlaceMapLinks(item).filter(
      ml => !existingLinks.some(el => el.url === ml.url)
    );
    const allLinks = [...autoMapLinks.map(l => ({ ...l, isMap: true })), ...existingLinks];

    const linksHtml = allLinks.length ? `
      <div class="action-links">
        ${allLinks.map(l => `
          <a class="${l.isMap ? "map-pill-link" : "cta-link"}" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${l.isMap ? "📍 " : ""}${escapeHtml(l.label)} ↗</a>
        `).join("")}
      </div>
    ` : "";

    const alertsHtml = item.alerts && item.alerts.length ? item.alerts.map(a => `
      <div class="callout callout-alert">
        <span class="callout-label">주의</span>${linkifyPhones(a)}
      </div>
    `).join("") : "";

    const planBHtml = item.planB ? `
      <div class="callout callout-planb">
        <span class="callout-label">Plan B</span>${linkifyPhones(item.planB)}
      </div>
    ` : "";

    const tipsNeedFold = item.tips && (item.tips.length >= 2 || (item.tips[0] && item.tips[0].length > 90));
    const tipsHtml = item.tips && item.tips.length ? (
      tipsNeedFold ? `
        <details class="detail-accordion" ${expandOpen ? "open" : ""}>
          <summary>💡 상세 팁 · 볼거리 (${item.tips.length})</summary>
          <div class="detail-accordion-body">
            <ul class="tips-list" style="margin-top:0;">
              ${item.tips.map(t => `<li>${linkifyPhones(t)}</li>`).join("")}
            </ul>
          </div>
        </details>
      ` : `
        <ul class="tips-list">
          ${item.tips.map(t => `<li>${linkifyPhones(t)}</li>`).join("")}
        </ul>
      `
    ) : "";

    const spotPhotos = getSpotPhotos(item);
    const photosHtml = spotPhotos.length ? `
      <div class="spot-photos ${spotPhotos.length === 1 ? "single" : ""}">
        ${spotPhotos.map(p => `
          <figure class="spot-photo-card" data-photo-url="${escapeHtml(p.url)}" data-photo-caption="${escapeHtml(p.caption)}" data-photo-map="${escapeHtml(p.mapUrl || "")}" tabindex="0" role="button" title="${escapeHtml(p.caption)} 크게 보기">
            <img src="${escapeHtml(p.url)}" alt="${escapeHtml(p.caption)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.closest('.spot-photo-card').style.display='none'" />
            <figcaption>${escapeHtml(p.caption)}</figcaption>
          </figure>
        `).join("")}
      </div>
    ` : "";

    const statusCls = liveStatus ? `row-status-${liveStatus.kind}` : "";
    const statusBadgeHtml = liveStatus
      ? `<span class="live-badge live-${liveStatus.kind}">${escapeHtml(liveStatus.label)}</span>`
      : "";

    return `
      <article class="schedule-row ${statusCls}" ${rowId ? `id="${rowId}"` : ""}>
        <div class="row-left">
          <div>
            ${dayTagLabel ? `<div class="row-day-tag">${escapeHtml(dayTagLabel)}</div>` : ""}
            <div class="row-time mono-num">${escapeHtml(item.time)}</div>
            ${statusBadgeHtml}
          </div>
          <span class="row-cat cat-${escapeHtml(item.category)}">
            <span class="cat-dot" aria-hidden="true"></span>
            ${escapeHtml(item.category)}
          </span>
        </div>

        <div class="row-body">
          <h3 class="row-title">${escapeHtml(item.title)}</h3>
          ${photosHtml}
          ${item.transit ? `<p class="row-transit">${linkifyPhones(item.transit)}</p>` : ""}
          ${item.cost && item.cost !== "-" ? `
            <div class="tag-row">
              <span class="info-tag">💴 ${linkifyPhones(item.cost)}</span>
            </div>
          ` : ""}
          ${alertsHtml}
          ${planBHtml}
          ${tipsHtml}
          ${linksHtml}
          ${restHtml}
        </div>
      </article>
    `;
  }

  function renderDayView(day) {
    const categories = ["전체", ...new Set(day.items.map(i => i.category))];
    const filtered = state.categoryFilter === "전체"
      ? day.items
      : day.items.filter(i => i.category === state.categoryFilter);

    const stayMapUrl = getStayMapUrl(day.stay);
    const stayHtml = stayMapUrl
      ? `<a class="day-strip-stay day-stay-link" href="${escapeHtml(stayMapUrl)}" target="_blank" rel="noopener noreferrer">🏨 ${escapeHtml(day.stay)} · 지도 ↗</a>`
      : `<span class="day-strip-stay">🏨 ${escapeHtml(day.stay)}</span>`;

    const allExpanded = shouldExpandDetails(false);
    const liveInfo = getDayTimelineStatus(day);
    const focusItem = liveInfo.focusIndex >= 0 ? day.items[liveInfo.focusIndex] : null;
    const focusStatus = liveInfo.focusIndex >= 0 ? liveInfo.statuses[liveInfo.focusIndex] : null;

    const liveBannerHtml = liveInfo.isToday && focusItem && focusStatus ? `
      <div class="live-today-bar">
        <div class="live-today-text">
          <span class="live-badge live-${focusStatus.kind}">${escapeHtml(focusStatus.label)}</span>
          <strong>${escapeHtml(focusItem.time)} · ${escapeHtml(focusItem.title)}</strong>
        </div>
        <button type="button" class="copy-btn" id="jumpLiveItem">바로 이동 ↓</button>
      </div>
    ` : "";

    return `
      <div class="day-strip">
        <h2 class="day-strip-title">DAY ${day.dayNumber} · ${escapeHtml(day.fullTitle)}</h2>
        ${stayHtml}
      </div>

      ${renderWeatherStrip(day)}
      ${liveBannerHtml}

      <div class="filter-bar-wrap">
        <div class="filter-bar" role="group" aria-label="카테고리 필터">
          ${categories.map(cat => `
            <button type="button" class="filter-chip ${state.categoryFilter === cat ? "active" : ""}" data-cat="${cat}">
              ${cat}
            </button>
          `).join("")}
        </div>
        <button type="button" id="toggleAllDetails" class="accordion-toggle-all">
          ${allExpanded ? "상세 모두 접기 ▴" : "상세 모두 펼치기 ▾"}
        </button>
      </div>

      <div class="schedule-list">
        ${filtered.map(item => {
          const origIdx = day.items.indexOf(item);
          const st = liveInfo.isToday ? liveInfo.statuses[origIdx] : null;
          const rid = origIdx === liveInfo.focusIndex ? "liveFocusCard" : "";
          return renderScheduleRow(item, "", false, st, rid);
        }).join("")}
      </div>
    `;
  }

  function renderReservationsView() {
    const totalJPY = DATA.costs.confirmedTotal;
    const perPersonJPY = Math.round(totalJPY / DATA.meta.travelerCount);

    const resCards = DATA.reservations.map(r => {
      const resLinks = [...(r.links || [])];
      if (r.title && r.title.includes("오니야마") && !resLinks.some(l => l.url === ONIYAMA_MAP_URL)) {
        resLinks.unshift({ label: "구글 지도", url: ONIYAMA_MAP_URL });
      }
      return `
      <article class="res-card">
        <div class="res-card-top">
          <span class="res-type">${escapeHtml(r.type)}</span>
          <span class="res-pax">${escapeHtml(r.pax)}</span>
        </div>
        <h3 class="res-title">${escapeHtml(r.title)}</h3>
        <div class="res-datetime mono-num">📅 ${escapeHtml(r.datetime)}</div>

        <div class="res-code-row">
          <div>
            <small style="color:var(--text-muted);display:block;font-size:0.71rem;font-weight:700;">${escapeHtml(r.codeLabel || "예약번호 / 편명")}</small>
            <span class="res-code">${escapeHtml(r.code)}</span>
          </div>
          <button type="button" class="copy-btn" data-copy="${escapeHtml(r.code)}" data-label="예약번호">복사</button>
        </div>

        <div class="res-status ${r.urgentDeadline ? "urgent" : ""}">
          ${escapeHtml(r.paymentStatus)}
        </div>

        ${r.address ? `
          <div class="res-info-line">
            <span>📍 ${escapeHtml(r.address)}</span>
            <button type="button" class="copy-btn" data-copy="${escapeHtml(r.address)}" data-label="주소">주소 복사</button>
          </div>
        ` : ""}

        ${r.phone ? `
          <div class="res-info-line">
            <span>📞 ${linkifyPhones(r.phone)}</span>
          </div>
        ` : ""}

        ${r.notes && r.notes.length ? `
          <ul class="tips-list" style="margin-top:2px;">
            ${r.notes.map(n => `<li>${linkifyPhones(n)}</li>`).join("")}
          </ul>
        ` : ""}

        ${resLinks.length ? `
          <div class="action-links" style="margin-top:4px;">
            ${resLinks.map(l => `
              <a class="cta-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${l.label.includes("지도") ? "📍 " : ""}${escapeHtml(l.label)} ↗</a>
            `).join("")}
          </div>
        ` : ""}
      </article>
    `;
    }).join("");

    return `
      <h2 class="section-title">확정 예약 요약 <span class="info-tag">성인 3명 기준</span></h2>
      <div class="res-grid">${resCards}</div>

      <h2 class="section-title">확정 비용 요약 &amp; 1/N 환산</h2>
      <div class="budget-panel">
        <div class="fx-bar">
          <label class="fx-input-group">
            <span>적용 환율: ¥1 =</span>
            <input id="fxRateInput" type="number" step="0.1" min="1" max="50" value="${state.fxRate}" />
            <span>원</span>
          </label>
          <div class="fx-summary">
            <span>팀 합계: <strong class="mono-num">${formatJPY(totalJPY)}</strong> (<span id="fxTotalKRW" class="mono-num">${formatKRW(totalJPY)}</span>)</span>
            <span>1인 (÷3): <strong class="mono-num">${formatJPY(perPersonJPY)}</strong> (<span id="fxPerPersonKRW" class="mono-num">${formatKRW(perPersonJPY)}</span>)</span>
          </div>
        </div>

        <div class="table-wrap">
          <table class="cost-table">
            <thead>
              <tr>
                <th>구분</th>
                <th>항목</th>
                <th class="num">단가</th>
                <th class="num">수량</th>
                <th class="num">금액 (JPY)</th>
                <th class="num">원화 환산</th>
                <th>비고</th>
              </tr>
            </thead>
            <tbody>
              ${DATA.costs.confirmed.map(c => `
                <tr>
                  <td>${escapeHtml(c.category)}</td>
                  <td><strong>${escapeHtml(c.item)}</strong></td>
                  <td class="num">${formatJPY(c.unitPrice)}</td>
                  <td class="num">${c.qty}</td>
                  <td class="num">${formatJPY(c.total)}</td>
                  <td class="num fx-cell" data-jpy="${c.total}">${formatKRW(c.total)}</td>
                  <td style="color:var(--text-muted);font-size:0.8rem;">${escapeHtml(c.note)}</td>
                </tr>
              `).join("")}
              <tr class="total-row">
                <td colspan="4">확정 비용 합계 (${escapeHtml(DATA.costs.confirmedNote)})</td>
                <td class="num">${formatJPY(totalJPY)}</td>
                <td class="num fx-cell" data-jpy="${totalJPY}">${formatKRW(totalJPY)}</td>
                <td>1인 ${formatJPY(perPersonJPY)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <h3 class="section-title" style="font-size:1rem;margin-top:22px;">참고 비용 (미확정 · 정가 기준, 합계 제외)</h3>
      <div class="budget-panel">
        <div class="table-wrap">
          <table class="cost-table">
            <thead>
              <tr>
                <th>구분</th>
                <th>항목</th>
                <th class="num">단가</th>
                <th class="num">수량</th>
                <th class="num">예상 금액</th>
                <th class="num">원화 환산</th>
                <th>비고</th>
              </tr>
            </thead>
            <tbody>
              ${DATA.costs.reference.map(c => `
                <tr>
                  <td>${escapeHtml(c.category)}</td>
                  <td>${escapeHtml(c.item)}</td>
                  <td class="num">${formatJPY(c.unitPrice)}</td>
                  <td class="num">${c.qty}</td>
                  <td class="num">${formatJPY(c.total)}</td>
                  <td class="num fx-cell" data-jpy="${c.total}">${formatKRW(c.total)}</td>
                  <td style="color:var(--text-muted);font-size:0.8rem;">${escapeHtml(c.note)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderConvenienceView() {
    const allItems = KONBINI_DATA.flatMap(b => b.items);
    const triedCount = allItems.filter(i => state.konbiniChecks[i.id]).length;
    const brandsToShow = state.konbiniFilter === "all"
      ? KONBINI_DATA
      : KONBINI_DATA.filter(b => b.brandId === state.konbiniFilter);

    const filterBtns = [
      { id: "all", label: `전체 (${allItems.length})` },
      ...KONBINI_DATA.map(b => ({ id: b.brandId, label: `${b.brandName} (${b.items.length})` }))
    ];

    return `
      <div class="day-strip">
        <h2 class="day-strip-title">🏪 일본 편의점 3사 추천 아이템</h2>
        <span class="day-strip-stay mono-num">먹어본 아이템 ${triedCount} / ${allItems.length}</span>
      </div>

      <div class="filter-bar-wrap">
        <div class="filter-bar" role="group" aria-label="편의점 브랜드 필터">
          ${filterBtns.map(f => `
            <button type="button" class="filter-chip ${state.konbiniFilter === f.id ? "active" : ""}" data-kb-filter="${f.id}">
              ${escapeHtml(f.label)}
            </button>
          `).join("")}
        </div>
        <span class="konbini-fx-note">세금 포함 예상가 · 현재 환율(¥1=${state.fxRate}원) 기준 원화 병기</span>
      </div>

      <div class="konbini-sections">
        ${brandsToShow.map(brand => `
          <section class="konbini-brand-block">
            <div class="konbini-brand-head" style="--brand-color: ${brand.brandColor}">
              <span class="konbini-brand-pill">${escapeHtml(brand.brandEn)}</span>
              <h3>${escapeHtml(brand.brandName)} 추천 ${brand.items.length}선</h3>
            </div>
            <div class="konbini-grid">
              ${brand.items.map(item => {
                const tried = !!state.konbiniChecks[item.id];
                return `
                  <article class="konbini-card ${tried ? "tried" : ""}">
                    <div class="konbini-img-wrap" data-photo-url="${escapeHtml(item.photo)}" data-photo-caption="${escapeHtml(brand.brandName + " · " + item.name + " (" + item.priceLabel + ")")}" data-photo-map="">
                      <img src="${escapeHtml(item.photo)}" alt="${escapeHtml(item.name)}" loading="lazy" referrerpolicy="no-referrer" />
                      <span class="konbini-tag">${escapeHtml(item.tag)}</span>
                    </div>
                    <div class="konbini-body">
                      <div class="konbini-title-row">
                        <div>
                          <h4 class="konbini-name">${escapeHtml(item.name)}</h4>
                          <div class="konbini-jp">${escapeHtml(item.jpName)}</div>
                        </div>
                        <label class="konbini-chk-label" title="먹어봄 체크">
                          <input type="checkbox" class="konbini-chk" data-kb-chk="${item.id}" ${tried ? "checked" : ""} />
                          <span>${tried ? "먹음" : "체크"}</span>
                        </label>
                      </div>
                      <div class="konbini-price mono-num">
                        <strong>${escapeHtml(item.priceLabel)}</strong>
                        <span>(${formatKRW(item.priceJpy)})</span>
                      </div>
                      <p class="konbini-tip">${escapeHtml(item.tip)}</p>
                    </div>
                  </article>
                `;
              }).join("")}
            </div>
          </section>
        `).join("")}
      </div>
    `;
  }

  function renderPackingView() {
    const groups = [
      ...PACKING_DATA,
      ...(state.packingCustom.length ? [{
        catId: "custom",
        catName: "직접 추가한 준비물",
        icon: "📝",
        items: state.packingCustom
      }] : [])
    ];

    const allItems = groups.flatMap(g => g.items);
    const total = allItems.length;
    const done = allItems.filter(i => state.packingChecks[i.id]).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    const filters = [
      { id: "전체", label: `전체 (${total})` },
      { id: "미완료", label: `미완료 (${total - done})` },
      { id: "필수", label: "필수만" },
      ...PACKING_DATA.map(c => ({ id: c.catId, label: `${c.icon} ${c.catName}` }))
    ];

    const filteredGroups = groups
      .filter(g => {
        if (["전체", "미완료", "필수"].includes(state.packingFilter)) return true;
        return g.catId === state.packingFilter;
      })
      .map(g => ({
        ...g,
        items: g.items.filter(item => {
          if (state.packingFilter === "미완료") return !state.packingChecks[item.id];
          if (state.packingFilter === "필수") return !!item.required;
          return true;
        })
      }))
      .filter(g => g.items.length > 0);

    return `
      <div class="checklist-header-card">
        <div class="progress-row">
          <div>
            <strong style="font-size:1.05rem;">🧳 겨울 규슈 가족여행 준비물</strong>
            <span class="mono-num" style="color:var(--text-muted);font-size:0.84rem;margin-left:8px;">${done} / ${total}개 챙김 (${pct}%)</span>
          </div>
          ${done > 0 ? `<button type="button" id="resetPackingChecks" class="copy-btn">체크 초기화</button>` : ""}
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
        <p class="packing-subnote">12월 말(12/26~30) 벳푸·유후인 온천 + 후쿠오카 4박 5일 · 부모님 동반 3인 기준 맞춤 목록 (체크 상태는 자동 저장됩니다)</p>
      </div>

      <form id="addPackingForm" class="packing-add-form" autocomplete="off">
        <input id="customPackingInput" type="text" placeholder="개인 준비물 직접 추가 (예: 부모님 혈압약, 면세점 쇼핑백...)" aria-label="준비물 추가" maxlength="60" />
        <button type="submit" class="packing-add-btn">+ 추가</button>
      </form>

      <div class="filter-bar">
        ${filters.map(f => `
          <button type="button" class="filter-chip ${state.packingFilter === f.id ? "active" : ""}" data-pk-filter="${f.id}">
            ${f.label}
          </button>
        `).join("")}
      </div>

      <div class="packing-groups">
        ${filteredGroups.length ? filteredGroups.map(g => {
          const gDone = g.items.filter(i => state.packingChecks[i.id]).length;
          return `
            <section class="packing-group">
              <div class="packing-group-head">
                <h3><span>${g.icon}</span> ${escapeHtml(g.catName)}</h3>
                <span class="packing-group-count mono-num">${gDone}/${g.items.length}</span>
              </div>
              <div class="packing-list">
                ${g.items.map(item => {
                  const isDone = !!state.packingChecks[item.id];
                  const isCustom = item.id.startsWith("pk-c-");
                  return `
                    <div class="packing-item ${isDone ? "done" : ""}">
                      <input type="checkbox" class="chk-box" id="${item.id}" data-pk-chk="${item.id}" ${isDone ? "checked" : ""} />
                      <label class="packing-item-body" for="${item.id}">
                        <div class="packing-item-top">
                          <span class="packing-item-name">${escapeHtml(item.name)}</span>
                          <span class="packing-badge ${item.required ? "req" : "opt"}">${item.required ? "필수" : "권장"}</span>
                        </div>
                        ${item.note ? `<p class="packing-item-note">${escapeHtml(item.note)}</p>` : ""}
                      </label>
                      ${isCustom ? `<button type="button" class="packing-del-btn" data-pk-del="${item.id}" title="삭제" aria-label="삭제">&times;</button>` : ""}
                    </div>
                  `;
                }).join("")}
              </div>
            </section>
          `;
        }).join("") : `<div class="empty-state">모든 준비물을 다 챙겼거나 해당 조건의 항목이 없습니다! 🎉</div>`}
      </div>
    `;
  }

  function renderChecklistView() {
    const total = DATA.checklist.length;
    const done = DATA.checklist.filter(i => state.checks[i.id]).length;
    const pct = Math.round((done / total) * 100);

    const filters = ["전체", "미완료", "완료", "마감 주의"];
    const items = DATA.checklist.filter(i => {
      if (state.checklistFilter === "미완료") return !state.checks[i.id];
      if (state.checklistFilter === "완료") return !!state.checks[i.id];
      if (state.checklistFilter === "마감 주의") return !!i.urgent;
      return true;
    });

    return `
      <div class="checklist-header-card">
        <div class="progress-row">
          <div>
            <strong style="font-size:1.05rem;">출발 전 체크리스트</strong>
            <span class="mono-num" style="color:var(--text-muted);font-size:0.84rem;margin-left:8px;">${done} / ${total}건 완료 (${pct}%)</span>
          </div>
          ${done > 0 ? `<button type="button" id="resetChecks" class="copy-btn">초기화</button>` : ""}
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </div>

      <div class="filter-bar">
        ${filters.map(f => `
          <button type="button" class="filter-chip ${state.checklistFilter === f ? "active" : ""}" data-chk-filter="${f}">
            ${f}
          </button>
        `).join("")}
      </div>

      <div class="checklist-list">
        ${items.length ? items.map(item => {
          const isDone = !!state.checks[item.id];
          return `
            <div class="chk-card ${isDone ? "done" : ""}">
              <input type="checkbox" class="chk-box" id="${item.id}" data-chk="${item.id}" ${isDone ? "checked" : ""} />
              <div class="chk-body">
                <div class="chk-badges">
                  <span class="chk-cat">${escapeHtml(item.category)}</span>
                  <span class="chk-target">${escapeHtml(item.target)}</span>
                  <span class="chk-deadline ${item.urgent ? "urgent" : ""}">⏰ ${escapeHtml(item.deadline)}</span>
                </div>
                <label class="chk-title" for="${item.id}">${escapeHtml(item.task)}</label>
                <p class="chk-note">${linkifyPhones(item.note)}</p>
                ${item.links && item.links.length ? `
                  <div class="action-links" style="margin-top:8px;">
                    ${item.links.map(l => `
                      <a class="cta-link" href="${l.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>
                    `).join("")}
                  </div>
                ` : ""}
              </div>
            </div>
          `;
        }).join("") : `<div class="empty-state">해당 조건의 체크리스트 항목이 없습니다.</div>`}
      </div>
    `;
  }

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const matches = [];

    DATA.days.forEach(day => {
      day.items.forEach(item => {
        const blob = JSON.stringify(item).toLowerCase();
        if (blob.includes(q)) {
          matches.push({ day, item });
        }
      });
    });

    return `
      <div class="search-banner">
        <span><strong>"${escapeHtml(query)}"</strong> 검색 결과: <strong>${matches.length}건</strong></span>
        <button type="button" class="copy-btn" id="exitSearchBtn">검색 닫기</button>
      </div>
      ${matches.length ? `
        <div class="schedule-list">
          ${matches.map(m => renderScheduleRow(m.item, `${m.day.shortLabel} ${m.day.date}`, true)).join("")}
        </div>
      ` : `
        <div class="empty-state">일치하는 일정이나 식당을 찾지 못했습니다.</div>
      `}
    `;
  }

  function bindContentEvents() {
    const main = document.getElementById("mainContent");

    const jumpLiveBtn = document.getElementById("jumpLiveItem");
    if (jumpLiveBtn) {
      jumpLiveBtn.addEventListener("click", () => {
        const el = document.getElementById("liveFocusCard");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }

    const toggleAllBtn = document.getElementById("toggleAllDetails");
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        const next = !shouldExpandDetails(false);
        state.accordionsExpanded = next;
        render();
      });
    }

    main.querySelectorAll("[data-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.categoryFilter = btn.dataset.cat;
        render();
      });
    });

    main.querySelectorAll("[data-kb-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.konbiniFilter = btn.dataset.kbFilter;
        render();
      });
    });

    main.querySelectorAll("[data-kb-chk]").forEach(box => {
      box.addEventListener("change", () => {
        state.konbiniChecks[box.dataset.kbChk] = box.checked;
        localStorage.setItem(STORAGE_KEYS.konbiniChecks, JSON.stringify(state.konbiniChecks));
        render();
      });
    });

    main.querySelectorAll(".konbini-img-wrap[data-photo-url]").forEach(el => {
      el.addEventListener("click", () => {
        openPhotoLightbox(el.dataset.photoUrl, el.dataset.photoCaption, "");
      });
    });

    main.querySelectorAll("[data-pk-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.packingFilter = btn.dataset.pkFilter;
        render();
      });
    });

    main.querySelectorAll("[data-pk-chk]").forEach(box => {
      box.addEventListener("change", () => {
        state.packingChecks[box.dataset.pkChk] = box.checked;
        localStorage.setItem(STORAGE_KEYS.packingChecks, JSON.stringify(state.packingChecks));
        render();
      });
    });

    main.querySelectorAll("[data-pk-del]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.pkDel;
        state.packingCustom = state.packingCustom.filter(i => i.id !== id);
        delete state.packingChecks[id];
        localStorage.setItem(STORAGE_KEYS.packingCustom, JSON.stringify(state.packingCustom));
        localStorage.setItem(STORAGE_KEYS.packingChecks, JSON.stringify(state.packingChecks));
        showToast("추가한 준비물을 삭제했습니다.");
        render();
      });
    });

    const addPackingForm = document.getElementById("addPackingForm");
    if (addPackingForm) {
      addPackingForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = document.getElementById("customPackingInput");
        const val = input.value.trim();
        if (!val) return;
        state.packingCustom.push({
          id: "pk-c-" + Date.now(),
          name: val,
          required: true,
          note: "직접 추가한 항목"
        });
        localStorage.setItem(STORAGE_KEYS.packingCustom, JSON.stringify(state.packingCustom));
        showToast(`"${val}" 준비물에 추가됨`);
        render();
      });
    }

    const resetPackingBtn = document.getElementById("resetPackingChecks");
    if (resetPackingBtn) {
      resetPackingBtn.addEventListener("click", () => {
        state.packingChecks = {};
        localStorage.setItem(STORAGE_KEYS.packingChecks, JSON.stringify(state.packingChecks));
        showToast("준비물 체크를 초기화했습니다.");
        render();
      });
    }

    main.querySelectorAll("[data-chk-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.checklistFilter = btn.dataset.chkFilter;
        render();
      });
    });

    main.querySelectorAll(".spot-photo-card[data-photo-url]").forEach(fig => {
      const open = () => openPhotoLightbox(fig.dataset.photoUrl, fig.dataset.photoCaption, fig.dataset.photoMap);
      fig.addEventListener("click", open);
      fig.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    main.querySelectorAll(".rest-card[data-map-url]").forEach(card => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        const url = card.dataset.mapUrl;
        if (url) window.open(url, "_blank", "noopener,noreferrer");
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const url = card.dataset.mapUrl;
          if (url) window.open(url, "_blank", "noopener,noreferrer");
        }
      });
    });

    main.querySelectorAll("[data-copy]").forEach(btn => {
      btn.addEventListener("click", () => {
        copyText(btn.dataset.copy, btn.dataset.label || "텍스트");
      });
    });

    main.querySelectorAll("[data-chk]").forEach(box => {
      box.addEventListener("change", () => {
        state.checks[box.dataset.chk] = box.checked;
        localStorage.setItem(STORAGE_KEYS.checks, JSON.stringify(state.checks));
        updateChecklistSummary();
        render();
      });
    });

    const resetBtn = document.getElementById("resetChecks");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.checks = {};
        localStorage.setItem(STORAGE_KEYS.checks, JSON.stringify(state.checks));
        updateChecklistSummary();
        showToast("체크리스트를 초기화했습니다.");
        render();
      });
    }

    const fxInput = document.getElementById("fxRateInput");
    if (fxInput) {
      fxInput.addEventListener("input", () => {
        const val = parseFloat(fxInput.value);
        if (!isNaN(val) && val > 0) {
          state.fxRate = val;
          localStorage.setItem(STORAGE_KEYS.fxRate, String(val));
          const totalJPY = DATA.costs.confirmedTotal;
          const perPersonJPY = Math.round(totalJPY / DATA.meta.travelerCount);
          document.getElementById("fxTotalKRW").textContent = formatKRW(totalJPY);
          document.getElementById("fxPerPersonKRW").textContent = formatKRW(perPersonJPY);
          main.querySelectorAll(".fx-cell").forEach(cell => {
            cell.textContent = formatKRW(cell.dataset.jpy);
          });
        }
      });
    }

    const exitSearch = document.getElementById("exitSearchBtn");
    if (exitSearch) {
      exitSearch.addEventListener("click", () => {
        state.searchQuery = "";
        document.getElementById("globalSearch").value = "";
        document.getElementById("clearSearch").classList.add("hidden");
        render();
      });
    }
  }

  function render() {
    renderTabs();
    updateMobileBottomNav();
    const main = document.getElementById("mainContent");

    if (state.searchQuery.trim()) {
      main.innerHTML = renderSearchResults(state.searchQuery);
    } else if (state.activeTab === "reservations") {
      main.innerHTML = renderReservationsView();
    } else if (state.activeTab === "convenience") {
      main.innerHTML = renderConvenienceView();
    } else if (state.activeTab === "packing") {
      main.innerHTML = renderPackingView();
    } else if (state.activeTab === "checklist") {
      main.innerHTML = renderChecklistView();
    } else {
      const day = DATA.days.find(d => d.id === state.activeTab) || DATA.days[0];
      main.innerHTML = renderDayView(day);
    }

    bindContentEvents();
  }

  function bootApp(decryptedData) {
    DATA = decryptedData;
    state.activeTab = loadActiveTab();

    const perPersonJPY = Math.round(DATA.costs.confirmedTotal / DATA.meta.travelerCount);
    document.title = `${DATA.meta.title} 4박 5일 가이드`;
    document.getElementById("heroTitle").textContent = DATA.meta.title;
    document.getElementById("heroSubtitle").textContent =
      `${DATA.meta.dateRange} · ${DATA.meta.travelers} · 확정 예산 ${formatJPY(DATA.costs.confirmedTotal)} (1인 ${formatJPY(perPersonJPY)})`;
    document.getElementById("footerTitle").textContent = `${DATA.meta.title} 4박 5일 포켓 가이드`;
    document.getElementById("sheetLink").href = DATA.meta.sheetUrl;

    document.getElementById("lockScreen").classList.add("hidden");
    document.getElementById("appShell").classList.remove("hidden");

    updateDDay();
    updateChecklistSummary();
    fetchKyushuWeather();

    if (!appInitialized) {
      appInitialized = true;

      const topbarContactsBtn = document.getElementById("topbarContactsBtn");
      if (topbarContactsBtn) {
        topbarContactsBtn.addEventListener("click", openContactsSheet);
      }

      document.getElementById("themeToggle").addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        localStorage.setItem(STORAGE_KEYS.theme, next);
      });

      document.getElementById("lockBtn").addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEYS.savedPass);
        sessionStorage.removeItem(STORAGE_KEYS.savedPass);
        DATA = null;
        document.title = "가족 여행 가이드 | 2026";
        document.getElementById("appShell").classList.add("hidden");
        document.getElementById("lockScreen").classList.remove("hidden");
        document.getElementById("passwordInput").value = "";
        document.getElementById("lockError").classList.add("hidden");
        document.getElementById("passwordInput").focus();
        showToast("일정이 잠겼습니다.");
      });

      const searchInput = document.getElementById("globalSearch");
      const clearBtn = document.getElementById("clearSearch");

      searchInput.addEventListener("input", () => {
        state.searchQuery = searchInput.value;
        clearBtn.classList.toggle("hidden", !state.searchQuery);
        render();
      });

      clearBtn.addEventListener("click", () => {
        state.searchQuery = "";
        searchInput.value = "";
        clearBtn.classList.add("hidden");
        render();
      });

      document.querySelectorAll("[data-jump]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.activeTab = btn.dataset.jump;
          if (state.activeTab.startsWith("day")) state.lastDayTab = state.activeTab;
          state.searchQuery = "";
          searchInput.value = "";
          clearBtn.classList.add("hidden");
          localStorage.setItem(STORAGE_KEYS.activeTab, state.activeTab);
          history.replaceState(null, "", `#${state.activeTab}`);
          render();
          document.querySelector(".tabs-bar").scrollIntoView({ behavior: "smooth" });
        });
      });

      document.querySelectorAll("[data-mob-nav]").forEach(btn => {
        btn.addEventListener("click", () => {
          const target = btn.dataset.mobNav;
          if (target === "contacts") {
            openContactsSheet();
            return;
          }
          state.activeTab = target === "itinerary" ? (state.lastDayTab || "day1") : target;
          state.searchQuery = "";
          searchInput.value = "";
          clearBtn.classList.add("hidden");
          localStorage.setItem(STORAGE_KEYS.activeTab, state.activeTab);
          history.replaceState(null, "", `#${state.activeTab}`);
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });

      const sheet = document.getElementById("contactsSheet");
      const closeSheetBtn = document.getElementById("closeContactsSheet");
      if (closeSheetBtn) closeSheetBtn.addEventListener("click", closeContactsSheet);
      if (sheet) {
        sheet.addEventListener("click", (e) => {
          if (e.target === sheet) closeContactsSheet();
        });
      }
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeContactsSheet();
      });
    }

    render();
  }

  function initOfflinePWA() {
    const banner = document.getElementById("offlineBanner");
    const readyBadge = document.getElementById("offlineReadyBadge");

    const syncOnlineStatus = () => {
      if (!banner) return;
      banner.classList.toggle("hidden", navigator.onLine);
    };

    window.addEventListener("online", () => {
      syncOnlineStatus();
      showToast("인터넷에 다시 연결되었습니다.");
    });
    window.addEventListener("offline", () => {
      syncOnlineStatus();
      showToast("오프라인 모드: 저장된 일정으로 계속 볼 수 있습니다.");
    });
    syncOnlineStatus();

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").then(() => {
        return navigator.serviceWorker.ready;
      }).then(() => {
        if (readyBadge) readyBadge.classList.remove("hidden");
      }).catch(() => {
        // Ignore registration errors on non-HTTPS local file previews
      });
    }
  }

  async function initGate() {
    initTheme();
    initOfflinePWA();

    const form = document.getElementById("unlockForm");
    const input = document.getElementById("passwordInput");
    const btn = document.getElementById("unlockBtn");
    const remember = document.getElementById("rememberPass");
    const errEl = document.getElementById("lockError");
    const card = document.getElementById("lockCard");

    async function tryUnlock(pw, silent = false) {
      btn.disabled = true;
      btn.textContent = "확인 중...";
      errEl.classList.add("hidden");

      try {
        const decrypted = await decryptTripData(pw);
        if (!silent) {
          if (remember.checked) {
            localStorage.setItem(STORAGE_KEYS.savedPass, pw);
          } else {
            sessionStorage.setItem(STORAGE_KEYS.savedPass, pw);
            localStorage.removeItem(STORAGE_KEYS.savedPass);
          }
        }
        bootApp(decrypted);
      } catch (e) {
        if (silent) {
          localStorage.removeItem(STORAGE_KEYS.savedPass);
          sessionStorage.removeItem(STORAGE_KEYS.savedPass);
        } else {
          errEl.textContent = e.message === "INVALID_PASSWORD"
            ? "비밀번호가 올바르지 않습니다. 다시 확인해 주세요."
            : "복호화 중 오류가 발생했습니다. HTTPS 환경에서 열어주세요.";
          errEl.classList.remove("hidden");
          card.classList.remove("shake");
          void card.offsetWidth;
          card.classList.add("shake");
          input.select();
        }
      } finally {
        btn.disabled = false;
        btn.textContent = "열기";
      }
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const pw = input.value.trim();
      if (!pw) return;
      tryUnlock(pw, false);
    });

    const saved = localStorage.getItem(STORAGE_KEYS.savedPass) || sessionStorage.getItem(STORAGE_KEYS.savedPass);
    if (saved) {
      await tryUnlock(saved, true);
    }
  }

  document.addEventListener("DOMContentLoaded", initGate);
})();
