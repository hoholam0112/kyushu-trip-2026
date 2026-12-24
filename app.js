(() => {
  const STORAGE_KEYS = {
    theme: "kyushu2026_theme_d1",
    checks: "kyushu2026_checks",
    konbiniChecks: "kyushu2026_konbini_checks",
    packingChecks: "kyushu2026_packing_checks",
    packingCustom: "kyushu2026_packing_custom",
    souvenirChecks: "kyushu2026_souvenir_checks",
    fxRate: "kyushu2026_fxRate_v2",
    fxCache: "kyushu2026_fxCache_v1",
    activeTab: "kyushu2026_activeTab",
    savedPass: "kyushu2026_pass",
    weatherCache: "kyushu2026_weather_v1"
  };

  const SOUVENIR_DATA = [
    {
      catId: "sweets",
      catName: "과자 · 디저트 (선물 1순위)",
      catEn: "SWEETS & BAKERY",
      catColor: "#B45309",
      items: [
        {
          id: "sv-s-1",
          name: "하카타 토리몬 (명월당)",
          jpName: "博多通りもん (明月堂)",
          priceJpy: 1200,
          priceLabel: "5입 ¥720 · 8입 ¥1,180",
          tag: "부동의 1위",
          where: "하카타역 데이토스 · 공항 면세점",
          tip: "부드러운 버터 향과 촉촉한 백앙금이 녹는 후쿠오카 대표 만주 · 어르신·직장 선물 모두 실패 없음",
          photo: "https://www.meigetsudo.co.jp/img/item/1708/1708_1st.jpg"
        },
        {
          id: "sv-s-2",
          name: "멘베이 (명란 센베이)",
          jpName: "辛子めんたい風味 めんべい (福太郎)",
          priceJpy: 600,
          priceLabel: "16매(2×8봉) 약 ¥600",
          tag: "가성비 · 대량 선물",
          where: "하카타역 데이토스 · 공항 면세점",
          tip: "바삭하고 짭짤·매콤한 명란 쌀과자 · 플레인·마요네즈·매운맛·파맛 인기 · 맥주 안주로도 최고",
          photo: "https://www.fukutaro.co.jp/wp-content/uploads/2019/06/23936.jpg"
        },
        {
          id: "sv-s-3",
          name: "아만베리 (AMANBERRY)",
          jpName: "アマンベリー (博多阪急限定)",
          priceJpy: 1350,
          priceLabel: "5입 ¥886 · 8입 ¥1,350",
          tag: "하카타 한큐 한정",
          where: "5일차 하카타 한큐 B1 (10시 오픈)",
          tip: "아마오우 딸기+생크림+바삭한 랑그드샤 · 오후엔 품절 잦아 5일차 오전 10시 한큐 오픈 직후 구매 추천!",
          photo: "https://storage.googleapis.com/studio-design-asset-files/projects/BRO3Q6ApaD/s-1050x750_d04846bb-874e-489d-be2e-a162b58967f3.webp"
        },
        {
          id: "sv-s-4",
          name: "히요코 만주 (병아리 만주)",
          jpName: "名菓ひよ子",
          priceJpy: 980,
          priceLabel: "5입 ¥790 · 9입 ¥1,400",
          tag: "후쿠오카 원조",
          where: "하카타역 데이토스 · 공항 면세점",
          tip: "도쿄보다 후쿠오카가 본고장인 귀여운 병아리 모양 만주 · 12월엔 후쿠오카 한정 딸기(아마오우) 맛도 체크!",
          photo: "https://www.hiyoko.co.jp/hiyoko/img/mainimg.jpg"
        },
        {
          id: "sv-s-5",
          name: "티롤리안 롤 쿠키 (치도리야)",
          jpName: "チロリアン (千鳥屋本家)",
          priceJpy: 864,
          priceLabel: "약 ¥648~¥1,296",
          tag: "레트로 캔 인기",
          where: "하카타역 마잉구 · 공항",
          tip: "바삭한 롤 쿠키 안에 바닐라·커피·딸기·초코 크림이 듬뿍 · 예쁜 틴케이스 제품은 소장용 선물로 인기",
          photo: "https://www.chidorishop.com/cdn/shop/files/1_e290f630-3599-48ba-bb53-3afc08cfbdb0.jpg?v=1788595023&width=400"
        },
        {
          id: "sv-s-6",
          name: "이토킹 도라킹 (아마오우 딸기)",
          jpName: "伊都きんぐ どらきんぐ生",
          priceJpy: 700,
          priceLabel: "1개 약 ¥650~¥750",
          tag: "12월 제철 한정",
          where: "하카타역 데이토스 · 텐진 · 공항",
          tip: "12월~5월에만 나오는 후쿠오카 명물 · 쫀득한 도라야키 안에 생크림과 통 아마오우 딸기가 통째로!",
          photo: "https://www.itoking.jp/assets/img/shohin_top_01_.jpg"
        }
      ]
    },
    {
      catId: "food",
      catName: "명란 · 라멘 · 식료품 (부모님 · 집밥)",
      catEn: "MENTAIKO & GOURMET",
      catColor: "#C81E1E",
      items: [
        {
          id: "sv-f-1",
          name: "후쿠야 · 카네후쿠 명란젓 / 튜브",
          jpName: "ふくや 味の明太子 / チューブ明太子",
          priceJpy: 1200,
          priceLabel: "약 ¥864~¥1,620",
          tag: "하카타 명물",
          where: "하카타역 데이토스 · 공항",
          tip: "일본 명란 원조 후쿠오카의 대표 특산품 · 튜브형은 먹기 편함 · 냉장 보냉백 필수 & 반드시 위탁 수하물!",
          photo: "https://upload.wikimedia.org/wikipedia/commons/4/43/Fukuya_mentaiko_Fukkoku.JPG"
        },
        {
          id: "sv-f-2",
          name: "카야노야 다시팩 (茅乃舎 だし)",
          jpName: "茅乃舎だし (久原本家)",
          priceJpy: 2268,
          priceLabel: "30포 약 ¥2,268 (12포 ¥972)",
          tag: "부모님 만족도 1위",
          where: "5일차 하카타역 데이토스 · 아뮤플라자",
          tip: "구운 날치(아고)·가쓰오부시·다시마 천연 국물팩 · 국·찌개·우동에 넣으면 깊은 맛 · 어머님 선물 최강자",
          photo: "https://www.kubara.jp/files/products/20260323143411_NSkKl9tX_410.jpg?1797492556"
        },
        {
          id: "sv-f-3",
          name: "이치란 라멘 밀키트 (5입 박스)",
          jpName: "一蘭ラーメン 博多細麺 (5食入)",
          priceJpy: 2100,
          priceLabel: "5입 약 ¥2,000~¥2,200",
          tag: "하카타 라멘",
          where: "하카타역 · 공항 면세점 · 이치란 매장",
          tip: "진한 돈코츠 육수와 비법 빨간 소스가 그대로 들어있는 5인분 박스 · 집에서 먹는 후쿠오카 추억",
          photo: "https://www.ichiranstore.com/img/goods/1/9699004_a41284150bcf4c6a97f60846dd5b79b5.jpg"
        },
        {
          id: "sv-f-4",
          name: "야마야 명란 마요네즈 튜브",
          jpName: "やまや めんたいマヨネーズタイプ",
          priceJpy: 594,
          priceLabel: "약 ¥540~¥650",
          tag: "한국인 쟁여템",
          where: "하카타역 데이토스 · 공항 · 돈키호테",
          tip: "식빵이나 바게트에 발라 에어프라이어에 3분 구우면 하카타 명란 바게트 완성! (액체/튜브라 위탁 수하물)",
          photo: "https://www.yamaya.com/assets_onlineshop/img/item_l/06323_03.webp"
        },
        {
          id: "sv-f-5",
          name: "야메차 (후쿠오카 고급 녹차)",
          jpName: "八女茶 (福岡銘茶)",
          priceJpy: 1080,
          priceLabel: "약 ¥650~¥1,500",
          tag: "고급 차 선물",
          where: "하카타 한큐 B1 · 데이토스",
          tip: "후쿠오카 야메 지역은 일본 최고급 옥로차 산지 · 떫지 않고 감칠맛이 깊어 부모님·어르신 선물로 제격",
          photo: "https://www.hoshitea.com/storage/products/0328184403_6422b6e366809.jpg"
        }
      ]
    },
    {
      catId: "regional",
      catName: "벳푸 · 유후인 · 다자이후 · 한정 굿즈",
      catEn: "REGIONAL & DUTY-FREE",
      catColor: "#0D9488",
      items: [
        {
          id: "sv-r-1",
          name: "유후인 미르히 치즈케이크",
          jpName: "由布院 ミルヒ ケーゼクーヘン",
          priceJpy: 1440,
          priceLabel: "1개 ¥240 · 6입 박스 약 ¥1,440",
          tag: "2일차 유후인",
          where: "2일차 유후인 유노쓰보 거리 · 하카타역",
          tip: "유후인 우유로 만든 진한 미니 치즈케이크 · 현지에서 따뜻하게 1개 맛보고, 하카타역 지점에서 포장도 가능",
          photo: "https://www.milch-japan.co.jp/wp-content/uploads/2024/01/products_01.jpg"
        },
        {
          id: "sv-r-2",
          name: "벳푸 유노하나 (천연 온천 입욕제)",
          jpName: "別府 湯の花 (みょうばん湯の里)",
          priceJpy: 1100,
          priceLabel: "약 ¥800~¥1,500",
          tag: "1~2일차 벳푸",
          where: "1~2일차 벳푸 간나와 · 호텔 매점",
          tip: "벳푸 명반온천의 천연 온천 성분을 그대로 결정화한 입욕제 · 욕조에 풀면 집에서도 유황 온천 기분!",
          photo: "https://image.raku-uru.jp/01/29120/40/P005_1772957886232_400.jpg"
        },
        {
          id: "sv-r-3",
          name: "다자이후 우메가에모찌 (매화떡)",
          jpName: "太宰府 梅ヶ枝餅",
          priceJpy: 750,
          priceLabel: "1개 ¥150 · 5입 약 ¥750",
          tag: "3일차 다자이후",
          where: "3일차 다자이후 텐만구 참배길 (카사노야 등)",
          tip: "겉은 바삭하고 속은 따뜻한 팥앙금이 가득한 매화 도장 떡 · 참배길에서 갓 구운 걸 바로 드시는 게 최고!",
          photo: "https://upload.wikimedia.org/wikipedia/commons/2/27/Umegaemochi_in_Dazaifu.jpg"
        },
        {
          id: "sv-r-4",
          name: "치이카와 랜드 후쿠오카 한정 굿즈",
          jpName: "ちいかわらんど 福岡パルコ限定",
          priceJpy: 1100,
          priceLabel: "키링·인형 약 ¥550~¥2,200",
          tag: "4일차 파르코 8F",
          where: "4일차 텐진 후쿠오카 파르코 본관 8층",
          tip: "명란·아마오우 딸기·돈코츠 라멘 버전 후쿠오카 지역 한정 치이카와 키링·마스코트 · 10시 오픈 직후 방문!",
          photo: "https://chiikawa-info.jp/chiikawaland/fukuoka/img/main.jpg"
        },
        {
          id: "sv-r-5",
          name: "로이스(ROYCE') 생초콜릿 (면세점)",
          jpName: "ロイズ 生チョコレート (オーレ)",
          priceJpy: 864,
          priceLabel: "약 ¥800~¥900 (보냉백 ¥100)",
          tag: "5일차 공항 면세",
          where: "5일차 후쿠오카 공항 국제선 면세점",
          tip: "귀국 직전 면세점에서 시로이 코이비토·도쿄바나나와 함께 구매 · 한국보다 절반 가격이라 필수 마감 쇼핑!",
          photo: "https://upload.wikimedia.org/wikipedia/commons/5/59/Ganache_%28ROYCE%27%29.jpg"
        }
      ]
    }
  ];

  const PACKING_DATA = [
    {
      catId: "docs",
      catName: "필수 서류 · 결제",
      icon: "🛂",
      items: [
        { id: "pk-d-1", name: "여권 (3인 전원)", required: true, note: "유효기간 6개월 이상 확인 · 공항 출발 전 반드시 실물 체크" },
        { id: "pk-d-4", name: "엔화 현금 + 동전지갑 (+ 지옥온천 쿠폰)", required: true, note: "현금 ¥4~5만 권장(1,000엔권 섞기) · 지옥온천 쿠폰 제시+현금 ¥2,200, 유후인 간식·코인락커용" },
        { id: "pk-d-5", name: "해외결제 카드 · 일본 교통카드(IC)", required: true, note: "트래블월렛/트래블로그·컨택리스 신용카드 2장 이상 (벳푸·유후인·후쿠오카 버스/지하철 결제)" },
        { id: "pk-d-6", name: "여행자 보험 가입 증서 (3인)", required: true, note: "부모님 포함 가족 전원 가입 후 모바일 증서 저장" }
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
  let restModalRegistry = [];

  let DATA = null;
  let appInitialized = false;

  let state = {
    activeTab: "day1",
    lastDayTab: "day1",
    lastShoppingTab: "convenience",
    lastPrepTab: "packing",
    categoryFilter: "전체",
    checklistFilter: "전체",
    konbiniFilter: "all",
    souvenirFilter: "all",
    packingFilter: "전체",
    searchQuery: "",
    accordionsExpanded: null, // null = auto (open on desktop, collapsed on mobile)
    checks: loadJSON(STORAGE_KEYS.checks, {}),
    konbiniChecks: loadJSON(STORAGE_KEYS.konbiniChecks, {}),
    souvenirChecks: loadJSON(STORAGE_KEYS.souvenirChecks, {}),
    packingChecks: loadJSON(STORAGE_KEYS.packingChecks, {}),
    packingCustom: loadJSON(STORAGE_KEYS.packingCustom, []),
    fxRate: parseFloat(localStorage.getItem(STORAGE_KEYS.fxRate) || "8.3") || 8.3,
    fxLiveDate: ""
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

  async function fetchLiveFxRate() {
    if (localStorage.getItem(STORAGE_KEYS.fxRate)) return; // user manually customized
    const cached = loadJSON(STORAGE_KEYS.fxCache, null);
    if (cached && cached.rate && cached.fetchedAt && Date.now() - cached.fetchedAt < 6 * 3600 * 1000) {
      state.fxRate = cached.rate;
      state.fxLiveDate = cached.date || "";
      if (DATA) render();
      return;
    }
    if (!navigator.onLine) return;

    try {
      let rate = null;
      let dateStr = "";
      try {
        const res = await fetch("https://api.frankfurter.dev/v1/latest?base=JPY&symbols=KRW");
        if (res.ok) {
          const json = await res.json();
          if (json && json.rates && json.rates.KRW) {
            rate = Math.round(json.rates.KRW * 100) / 100;
            dateStr = json.date || "";
          }
        }
      } catch {
        // Fallback below
      }
      if (!rate) {
        const res2 = await fetch("https://open.er-api.com/v6/latest/JPY");
        if (res2.ok) {
          const json2 = await res2.json();
          if (json2 && json2.rates && json2.rates.KRW) {
            rate = Math.round(json2.rates.KRW * 100) / 100;
            dateStr = "실시간";
          }
        }
      }
      if (rate && rate > 1 && rate < 30) {
        state.fxRate = rate;
        state.fxLiveDate = dateStr;
        localStorage.setItem(STORAGE_KEYS.fxCache, JSON.stringify({ rate, date: dateStr, fetchedAt: Date.now() }));
        if (DATA) render();
      }
    } catch {
      // Keep default 8.3 offline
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
    const valid = [...DATA.days.map(d => d.id), "reservations", "checklist", "convenience", "souvenirs", "packing"];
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

  function getSectionForTab(tabId) {
    if (tabId === "reservations") return "reservations";
    if (tabId === "convenience" || tabId === "souvenirs") return "shopping";
    if (tabId === "packing" || tabId === "checklist") return "prep";
    return "itinerary";
  }

  function rememberTabForSection(tabId) {
    if (tabId.startsWith("day")) state.lastDayTab = tabId;
    else if (tabId === "convenience" || tabId === "souvenirs") state.lastShoppingTab = tabId;
    else if (tabId === "packing" || tabId === "checklist") state.lastPrepTab = tabId;
  }

  function updateMobileBottomNav() {
    const nav = document.getElementById("mobileBottomNav");
    if (!nav) return;
    const activeKey = getSectionForTab(state.activeTab);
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

  function switchToTab(tabId) {
    state.activeTab = tabId;
    rememberTabForSection(tabId);
    state.categoryFilter = "전체";
    if (state.searchQuery) {
      state.searchQuery = "";
      document.getElementById("globalSearch").value = "";
      document.getElementById("clearSearch").classList.add("hidden");
    }
    localStorage.setItem(STORAGE_KEYS.activeTab, state.activeTab);
    history.replaceState(null, "", `#${state.activeTab}`);
    render();
  }

  function renderTabs() {
    const primaryContainer = document.getElementById("primaryTabsContainer");
    const subWrap = document.getElementById("subTabsWrap");
    const subContainer = document.getElementById("tabsContainer");

    const doneCount = DATA.checklist.filter(i => state.checks[i.id]).length;
    const totalChecks = DATA.checklist.length;
    const allPackingItems = [...PACKING_DATA.flatMap(c => c.items), ...state.packingCustom];
    const packedDone = allPackingItems.filter(i => state.packingChecks[i.id]).length;
    const packedTotal = allPackingItems.length;
    const konbiniTotal = KONBINI_DATA.reduce((s, b) => s + b.items.length, 0);
    const souvenirTotal = SOUVENIR_DATA.reduce((s, c) => s + c.items.length, 0);

    const activeSection = getSectionForTab(state.activeTab);
    const todayDayId = getTodayTripDayId();

    const primaryTabs = [
      { id: "itinerary", icon: "📅", label: "일정", target: state.lastDayTab || "day1" },
      { id: "reservations", icon: "💴", label: "예산 · 환전", target: "reservations" },
      { id: "shopping", icon: "🛍️", label: "쇼핑 · 먹거리", target: state.lastShoppingTab || "convenience" },
      { id: "prep", icon: "✅", label: "출발 준비", target: state.lastPrepTab || "packing" }
    ];

    primaryContainer.innerHTML = primaryTabs.map(p => {
      const isActive = activeSection === p.id && !state.searchQuery;
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isActive}"
          class="primary-tab-btn ${isActive ? "active" : ""}"
          data-primary-target="${p.target}"
        >
          <span class="primary-tab-icon" aria-hidden="true">${p.icon}</span>
          <span>${p.label}</span>
        </button>
      `;
    }).join("");

    primaryContainer.querySelectorAll(".primary-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        switchToTab(btn.dataset.primaryTarget);
      });
    });

    let subTabs = [];
    if (activeSection === "itinerary") {
      subTabs = DATA.days.map(d => ({
        id: d.id,
        label: d.shortLabel,
        sub: d.date.split(" ")[0],
        isToday: d.id === todayDayId
      }));
    } else if (activeSection === "shopping") {
      subTabs = [
        { id: "convenience", label: "🏪 편의점", badge: `${konbiniTotal}` },
        { id: "souvenirs", label: "🎁 기념품 · 특산품", badge: `${souvenirTotal}` }
      ];
    } else if (activeSection === "prep") {
      subTabs = [
        { id: "packing", label: "🧳 준비물", badge: `${packedDone}/${packedTotal}` },
        { id: "checklist", label: "📋 출발 체크리스트", badge: `${doneCount}/${totalChecks}` }
      ];
    }

    if (subTabs.length === 0 || state.searchQuery) {
      subWrap.classList.add("hidden");
      subContainer.innerHTML = "";
      return;
    }

    subWrap.classList.remove("hidden");
    subContainer.innerHTML = subTabs.map(t => {
      const isActive = state.activeTab === t.id && !state.searchQuery;
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isActive}"
          class="tab-btn ${isActive ? "active" : ""}"
          data-tab="${t.id}"
        >
          <span>${t.label}</span>
          ${t.sub ? `<span class="tab-sub">${t.sub}</span>` : ""}
          ${t.isToday ? `<span class="today-dot-badge">오늘</span>` : ""}
          ${t.badge ? `<span class="tab-badge">${t.badge}</span>` : ""}
        </button>
      `;
    }).join("");

    subContainer.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        switchToTab(btn.dataset.tab);
      });
    });
  }

  const ONIYAMA_MAP_URL = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("おにやまホテル 大分県別府市鉄輪335-1");
  const AIRBNB_MAP_URL = "https://maps.app.goo.gl/2CszbbEwfZePvczN8";
  const AIRBNB_COPY_ADDR = "福岡県福岡市博多区美野島3-22-42 アクシオン博多リバージュ";

  function gmapSearch(query) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
  }

  function isMapUrl(url = "") {
    return url.includes("google.com/maps") || url.includes("maps.app.goo.gl");
  }

  function extractMapCopyQuery(url = "", fallbackName = "") {
    if (url.includes("2CszbbEwfZePvczN8")) return AIRBNB_COPY_ADDR;
    const m = url.match(/[?&]query=([^&]+)/);
    if (m && m[1]) {
      try {
        return decodeURIComponent(m[1].replace(/\+/g, " "));
      } catch {
        return m[1];
      }
    }
    const n = fallbackName || "";
    if (n.includes("유후마부시")) return "由布まぶし 心 金鱗湖本店";
    if (n.includes("탄야")) return "たんやHAKATA 博多1番街";
    if (n.includes("효탄 스시")) return "ひょうたん寿司 天神 福岡";
    if (n.includes("마에다야 총본점")) return "博多もつ鍋 前田屋 総本店";
    if (n.includes("마에다야")) return "博多もつ鍋 前田屋 博多店";
    if (n.includes("하나미도리 KITTE")) return "博多華味鳥 KITTE博多店";
    if (n.includes("하나미도리")) return "博多華味鳥 博多駅前店";
    if (n.includes("오니야마")) return "おにやまホテル 大分県別府市鉄輪335-1";
    if (n.includes("에어비앤비") || n.includes("숙소")) return AIRBNB_COPY_ADDR;
    return n.replace(/\s*(구글\s*)?지도(\s*열기)?$/g, "").trim() || "福岡";
  }

  function formatCopyMapLabel(label = "") {
    const clean = label.replace(/\s*(구글\s*)?지도(\s*열기)?$/g, "").trim();
    return clean ? `${clean} 주소 복사` : "주소 복사";
  }

  function triggerMapCopy(btn, addr) {
    copyText(addr, `「${addr}」`);
    showToast(`📋 「${addr}」 복사됨 · 구글 지도에 붙여넣기 하세요`);
    if (btn) {
      if (!btn.dataset.origHtml) btn.dataset.origHtml = btn.innerHTML;
      btn.classList.add("copied");
      btn.textContent = "✓ 복사됨!";
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(() => {
        btn.classList.remove("copied");
        if (btn.dataset.origHtml) btn.innerHTML = btn.dataset.origHtml;
      }, 1800);
    }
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
    if (t.includes("긴린코 호수") && item.category !== "이동") {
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
    if (t.includes("긴린코 호수") && item.category !== "이동") {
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
    if (t.includes("치이카와 랜드")) {
      return [
        {
          caption: "치이카와 랜드 후쿠오카 파르코점 (본관 8F)",
          url: "https://chiikawa-info.jp/chiikawaland/fukuoka/img/main.jpg",
          mapUrl: gmapSearch("ちいかわらんど 福岡パルコ店")
        }
      ];
    }
    if (t.includes("한큐 백화점") || t.includes("아뮤플라자")) {
      return [
        {
          caption: "하카타 한큐 백화점 · JR 하카타 시티",
          url: "https://upload.wikimedia.org/wikipedia/commons/7/7f/Hakata_Hankyu_Depart_2011.jpg",
          mapUrl: gmapSearch("博多阪急")
        }
      ];
    }
    return [];
  }

  function openPhotoLightbox(url, caption, mapUrl, isQr = false) {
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
    const imgEl = lb.querySelector(".lightbox-img");
    imgEl.src = url;
    imgEl.alt = caption;
    imgEl.style.background = isQr ? "#FFFFFF" : "#111111";
    imgEl.style.padding = isQr ? "16px" : "0";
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
    if (name.includes("우오가시")) return { level: "mid", time: "저녁 피크 15~30분", tip: "하카타역 지하 직결 · 초밥 특성상 회전 빠른 편" };
    if (name.includes("키와미야")) return { level: "mid", time: "저녁 피크 25~45분", tip: "하카타역 지하가점 · 버스터미널 본점 대비 대기 짧음" };
    if (name.includes("킨탄") || name.includes("kintan")) return { level: "low", time: "예약 확정 · 대기 없음 (20:00)", tip: "예약 ID: V59ZPM · 15분 이상 지각 주의 (092-401-1729)" };
    if (name.includes("타카오")) return { level: "mid", time: "저녁 피크 20~35분", tip: "파르코 본관 B1F · 갓 튀긴 튀김 + 명란젓 무한리필" };
    if (name.includes("이치란") && name.includes("텐진")) return { level: "mid", time: "저녁 피크 15~30분", tip: "1인 집중석 · 회전 매우 빠름 (한정 찬합 그릇)" };
    if (name.includes("키스이마루")) return { level: "mid", time: "09:10 기준 10~20분", tip: "하카타 1번가 인기 아침 · 명란젓 무한리필 · 회전 빠름" };
    if (name.includes("다이후쿠 우동")) return { level: "low", time: "09:10 기준 대기 거의 없음", tip: "07:00 오픈 · 우동/생선구이 아침정식 · 회전 매우 빠름" };
    if (name.includes("이즈츠")) return { level: "mid", time: "18시 오픈 전후 15~30분", tip: "18:00 저녁 오픈 · 재료 소진 조기 마감 주의" };
    if (name.includes("토요츠네")) return { level: "mid", time: "18시 기준 20~40분", tip: "본점(키타하마) 이용 · 17:30경 방문 시 대기 짧음" };
    if (name.includes("도요켄")) return { level: "mid", time: "18시 기준 15~30분", tip: "좌석 많아 회전 빠름 · 정식은 워크인 전용" };
    return null;
  }

  function getRestaurantMapUrl(r) {
    if (r.mapUrl) return r.mapUrl;
    if (r.name && r.name.includes("오기야")) {
      return "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ2yZiGaKnRjURQoVM00cg7Iw";
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((r.name || "") + " 벳푸")}`;
  }

  function getRestaurantMedia(name = "") {
    if (name.includes("카메쇼")) {
      return {
        photo: "https://ximg.retty.me/crop/s800x800/q80/das/-/retty/img_repo/2l/01/40122448.jpg",
        dish: "제철 회전초밥 (세키아지·참치 등)",
        priceLabel: "¥130~¥450/접시 · 1인 약 ¥2,000",
        priceJpy: 2000
      };
    }
    if (name.includes("로바타 진")) {
      return {
        photo: "https://ximg.retty.me/crop/s800x800/q80/das/-/retty/img_repo/2l/01/39452075.jpg",
        dish: "토리텐 · 제철 사시미 & 화로구이",
        priceLabel: "토리텐 ¥580 · 사시미 ¥1,200 · 1인 약 ¥3,500",
        priceJpy: 3500
      };
    }
    if (name.includes("야키니쿠 본")) {
      return {
        photo: "https://www.yakitoribon.com/shared/img/yakiniku/sec3_img01.jpg",
        dish: "오이타 분고규 · 와규 야키니쿠",
        priceLabel: "갈비 ¥990~ · 1인 약 ¥3,500",
        priceJpy: 3500
      };
    }
    if (name.includes("유후마부시")) {
      return {
        photo: "https://yufumabushi-shin.com/img/menu_001_beef.jpg",
        dish: "분고규 · 장어 · 토종닭 마부시 솥밥",
        priceLabel: "분고규/장어 ¥3,200 · 토종닭 ¥2,850",
        priceJpy: 3200
      };
    }
    if (name.includes("코하루 우동")) {
      return {
        photo: "https://ximg.retty.me/crop/s800x800/q80/das/-/retty/img_repo/2l/01/16778232.jpg",
        dish: "고보텐(우엉튀김) 우동",
        priceLabel: "고보텐 우동 ¥780 (런치 ~¥1,000)",
        priceJpy: 780
      };
    }
    if (name.includes("유노타케안")) {
      return {
        photo: "https://www.kamenoi-bessou.jp/assets/img/orig/1_yunotakean_0411_001.jpg",
        dish: "분고규 스테이크 덮밥 · 장어덮밥",
        priceLabel: "스테이크 덮밥 ¥2,980 · 장어 ¥5,500",
        priceJpy: 2980
      };
    }
    if (name.includes("탄야")) {
      return {
        photo: "https://www.hakata-1bangai.com/data/recommends/330/330_1_l.jpg",
        dish: "우설 아침 정식 · 우설 구이 정식",
        priceLabel: "아침 정식 ¥790 · 일반 정식 ¥1,780~",
        priceJpy: 790
      };
    }
    if (name.includes("다이치노 우동")) {
      return {
        photo: "https://daichinoudon.com/wp-content/uploads/2020/02/20200211_menu_image03.jpg",
        dish: "거대 우엉튀김(고보텐) 우동",
        priceLabel: "고보텐 우동 ¥600 · 고기 우엉 ¥800",
        priceJpy: 800
      };
    }
    if (name.includes("신신") || name.includes("ShinShin")) {
      return {
        photo: "https://www.hakata-shinshin.com/wordpress/wp-content/uploads/2013/12/1.jpg",
        dish: "하카타 신신 돈코츠 라멘",
        priceLabel: "하카타 라멘 ¥870 (교자·볶음밥 별도)",
        priceJpy: 870
      };
    }
    if (name.includes("마에다야")) {
      return {
        photo: "https://motsunabe-maedaya.com/media/CACHE/images/maedaya/pot/2025/09/18/b3b0832b-9cbc-419c-98df-199c47de5bf7/e5bb13c640e2b6ff4bf758716bdf1efb.png",
        dish: "와규 미소 모츠나베",
        priceLabel: "와규 모츠나베 1인 ¥2,068 (2인 이상)",
        priceJpy: 2068
      };
    }
    if (name.includes("오오야마")) {
      return {
        photo: "https://www.motu-ooyama.com/wp/wp-content/themes/motu-ooyama/common/images/visual.jpg",
        dish: "미소 모츠나베 · 런치 정식",
        priceLabel: "1인 ¥2,398 (런치 정식 ¥2,068)",
        priceJpy: 2398
      };
    }
    if (name.includes("하나미도리")) {
      return {
        photo: "https://www.hanamidori.net/img/menu/course_aji.jpg",
        dish: "하카타 미즈타키 (닭전골 아지 코스)",
        priceLabel: "미즈타키 코스 1인 ¥4,500~",
        priceJpy: 4500
      };
    }
    if (name.includes("효탄 스시")) {
      return {
        photo: "https://ximg.retty.me/crop/s388x388/q80/das/-/retty/img_repo/2l/01/40096816.jpg",
        dish: "효탄 모듬 스시 · 런치 정식",
        priceLabel: "런치 정식 ¥1,300~¥1,400대 · 오마카세 ¥2,000~",
        priceJpy: 1500
      };
    }
    if (name.includes("사시스")) {
      return {
        photo: "https://ximg.retty.me/crop/s388x388/q80/das/-/retty/img_repo/2l/01/33227744.jpg",
        dish: "토로텟카마키 (참치 김밥) · 스시",
        priceLabel: "토로텟카 ¥1,078 · 초밥 2피스 ¥165~",
        priceJpy: 1078
      };
    }
    if (name.includes("니쿠이치")) {
      return {
        photo: "https://ximg.retty.me/crop/s700x700/q80/das/-/retty/img_repo/2l/01/8430119.jpg",
        dish: "특선 규슈 와규 7종 모듬",
        priceLabel: "7종 모듬(2~3인) ¥4,708 (1인 약 ¥3,500)",
        priceJpy: 4708
      };
    }
    if (name.includes("라 루슈") || name.includes("LA RUCHE")) {
      return {
        photo: "https://cafelaruche.jp/wp-content/uploads/2020/08/420ec2827c242fea85c264f0ac37a1e4-750x750.jpg",
        dish: "긴린코 호수 테라스 · 베이커리 & 커피",
        priceLabel: "음료 ¥600~¥800 · 빵·디저트 ¥400~",
        priceJpy: 700
      };
    }
    if (name.includes("텐죠사지키")) {
      return {
        photo: "https://www.kamenoi-bessou.jp/assets/img/orig/a__mg_7789.jpg",
        dish: "시그니처 치즈케이크 몽유후(モン・ユフ) & 커피",
        priceLabel: "몽유후 약 ¥600대 · 커피 약 ¥700대",
        priceJpy: 1300
      };
    }
    if (name.includes("조한케이") || name.includes("효탄온천")) {
      return {
        photo: "https://www.hyotan-onsen.com/assets/img/food/2026/shop-02.webp",
        dish: "온천 증기 지옥찜 요리 · 토리텐 · 솥밥",
        priceLabel: "지옥찜·정식 1인 약 ¥1,500~¥2,500",
        priceJpy: 2000
      };
    }
    if (name.includes("야키토리 오오노")) {
      return {
        photo: "https://imgfp.hotp.jp/m/090/0032998090/r50/J000630616_20251007A04050_3.jpeg",
        dish: "야키토리 · 오이타 명물 토리텐 & 류큐",
        priceLabel: "1인 약 ¥2,500~¥3,500",
        priceJpy: 3000
      };
    }
    if (name.includes("마루만") || name.includes("센바야")) {
      return {
        photo: "https://imgfp.hotp.jp/IMGH/58/42/P038705842/P038705842_480.jpg",
        dish: "토종닭 숯불구이(지토리 스미비야키)",
        priceLabel: "1인 약 ¥2,500~¥3,500",
        priceJpy: 3000
      };
    }
    if (name.includes("후라리")) {
      return {
        photo: "https://images.miil.me/j/d0b30eb4-57a5-11ec-a3fc-065b59c82905.orig.jpg",
        dish: "진한 돈코츠 어패류 라멘",
        priceLabel: "라멘 약 ¥850~¥1,000",
        priceJpy: 950
      };
    }
    if (name.includes("우오가시")) {
      return {
        photo: "https://www.hakata-1bangai.com/data/shops/13/13_2_m.jpg",
        dish: "어시장 직송 제철 초밥 · 돈타쿠/사쿠라 세트",
        priceLabel: "세트 약 ¥2,340~¥2,820 · 단품 주문 가능",
        priceJpy: 2500
      };
    }
    if (name.includes("키와미야")) {
      return {
        photo: "https://www.e-ekichika.com/cms/wp-content/uploads/2024/07/e685941ba3fc852ee0abb86d731652e0.jpg",
        dish: "규슈 와규 철판 함바그 스테이크 (M 150g)",
        priceLabel: "M ¥1,639 · 세트(밥·국·샐러드·아이스크림) +¥385",
        priceJpy: 2024
      };
    }
    if (name.includes("킨탄") || name.includes("kintan")) {
      return {
        photo: "https://www.kintan.restaurant/shop/wp-content/uploads/2025/05/%E3%83%AA%E3%83%83%E3%83%81%E3%82%B3%E3%83%BC%E3%82%B9-scaled.jpg",
        dish: "숙성 우설(KINTAN) · 흑모 와규 야키니쿠",
        priceLabel: "1인 약 ¥7,000~¥8,500 (좌석만 예약 · 봉사료 5%)",
        priceJpy: 7500
      };
    }
    if (name.includes("타카오")) {
      return {
        photo: "https://tempura-takao.jp/aawtMRT/wp-content/uploads/2023/07/%E3%81%9F%E3%81%8B%E3%81%8A%E5%A4%A9%E5%AE%9A%E9%A3%9F.jpg",
        dish: "타카오 텐푸라 정식 + 명란젓·절임 무한리필",
        priceLabel: "타카오 정식 ¥1,480 · 상(上) 정식 ¥2,100",
        priceJpy: 1480
      };
    }
    if (name.includes("이치란") && name.includes("텐진")) {
      return {
        photo: "https://ichiran.com/ramen/img/menu-menu_main02b.png",
        dish: "카마다레 돈코츠 라멘 (텐진 니시도리 한정 찬합)",
        priceLabel: "돈코츠 라멘 약 ¥980~¥1,080 (반숙계란 ¥140)",
        priceJpy: 1080
      };
    }
    if (name.includes("키스이마루")) {
      return {
        photo: "https://www.hakata-1bangai.com/data/shops/22/22_2_m.jpg",
        dish: "아침 고등어구이·사시미 정식 + 명란젓 무한리필",
        priceLabel: "고등어 정식 ¥1,090 · 사시미 정식 ¥1,290",
        priceJpy: 1190
      };
    }
    if (name.includes("다이후쿠 우동")) {
      return {
        photo: "https://www.hakata-1bangai.com/data/shops/1_2_m.jpg",
        dish: "하카타 우엉튀김(고보텐) 우동 · 아침 생선구이 정식",
        priceLabel: "아침 정식 ¥690~¥730 · 고보텐 우동 약 ¥700",
        priceJpy: 720
      };
    }
    if (name.includes("이즈츠")) {
      return {
        photo: "https://beppu-tourism.com/wp-content/uploads/2025/03/A7F02886.jpg",
        dish: "어시장 직송 카이센동(해물덮밥) · 류큐동",
        priceLabel: "카이센동 약 ¥1,250 · 정식 약 ¥1,400",
        priceJpy: 1400
      };
    }
    if (name.includes("토요츠네")) {
      return {
        photo: "https://libs.edit.pref.oita.jp/wp/wp-content/uploads/2024/07/07205854/series-local-gourmet-026-photo1.jpg",
        dish: "특상 새우 텐동 · 오이타 토리텐 정식",
        priceLabel: "특상 텐동 약 ¥1,100~¥1,300 · 토리텐 ¥1,200대",
        priceJpy: 1250
      };
    }
    if (name.includes("도요켄")) {
      return {
        photo: "https://www.toyoken-beppu.co.jp/wp-content/uploads/2018/11/slide10.jpg.webp",
        dish: "원조 본가 벳푸 토리텐(닭튀김) 정식",
        priceLabel: "본가 토리텐 정식 약 ¥1,450",
        priceJpy: 1450
      };
    }
    return null;
  }

  function getRestaurantDetails(name = "") {
    if (name.includes("카메쇼")) {
      return {
        menuGuide: [
          { name: "세키아지 · 세키사바 (関あじ・関さば)", desc: "오이타현 사가노세키 앞바다에서 잡히는 최고급 브랜드 전갱이·고등어 초밥. 비린내 없이 탱글하고 고소한 식감이 특징!" },
          { name: "네타(ネタ) 제철 초밥", desc: "일반 회전초밥보다 생선 회가 훨씬 두툼하고 크게 올라가는 카메쇼의 시그니처 초밥들(참치 중뱃살·연어·방어 등)." },
          { name: "아라지루 (あら汁 · 무료 셀프)", desc: "생선 뼈와 살을 푹 끓여낸 진한 일본식 미소된장국. 셀프 코너에서 무료로 떠 드실 수 있습니다." }
        ],
        orderTip: "오이타 명물 세키아지(전갱이)·세키사바(고등어)·참치 중뱃살·연어 초밥이 인기! 셀프 미소된장국(무료)도 꼭 챙겨 드세요.",
        payment: "현금 결제 권장 (소규모 로컬 회전초밥집)",
        reviews: [
          { tag: "호평", text: "회전초밥 가격인데 네타(생선회)가 두툼하고 신선도가 오마카세급! 벳푸 가면 무조건 다시 가고 싶은 집." },
          { tag: "호평", text: "접시당 ¥130~¥450대로 가성비가 미쳤고, 무료로 떠먹는 생선 뼈 미소된장국이 엄청 진하고 맛있어요." },
          { tag: "참고", text: "예약 불가·인기가 엄청 많아 17시대 이른 저녁 방문 추천! 재료 소진되면 20시 전에도 마감될 수 있습니다." }
        ]
      };
    }
    if (name.includes("로바타 진")) {
      return {
        menuGuide: [
          { name: "로바타야키 (炉端焼き)", desc: "손님 앞 커다란 숯불 화로에서 신선한 제철 생선·조개·채소를 바로 구워 내어주는 일본 전통 화로구이 요리." },
          { name: "토리텐 (とり天)", desc: "오이타현 대표 향토음식! 부드러운 닭고기를 튀김옷 입혀 바삭하게 튀긴 뒤 새콤한 폰즈 간장·겨자에 찍어 먹는 닭튀김." },
          { name: "류큐 (りゅうきゅう)", desc: "고등어·방어 등 신선한 생선회를 달콤짭짤한 규슈 간장·참깨·파 양념에 무쳐낸 오이타식 회무침." }
        ],
        orderTip: "오이타 명물 토리텐(닭튀김), 모듬 사시미, 화로구이 생선(노도구로/고등어) + 생맥주·하이볼 조합이 최고입니다.",
        payment: "카드·현금 모두 가능 (사전 예약 강력 권장)",
        reviews: [
          { tag: "호평", text: "직원분들이 정말 친절하고 활기찬 분위기! 토리텐이 겉바속촉이고 제철 회가 비린내 없이 싱싱합니다." },
          { tag: "호평", text: "벳푸역 바로 앞이라 이동이 편하고, 부모님 모시고 가도 정갈하게 여러 향토 요리를 맛보기 좋아요." },
          { tag: "참고", text: "저녁 피크(18~20시)엔 워크인 만석이 잦아 사전 예약이 안전하며, 이자카야 특성상 기본 오토시(자릿세)가 있습니다." }
        ]
      };
    }
    if (name.includes("야키니쿠 본")) {
      return {
        menuGuide: [
          { name: "분고규 (豊後牛)", desc: "오이타현이 자랑하는 최고급 흑모 와규(소고기) 브랜드! 마블링이 곱고 기름이 느끼하지 않아 입에서 부드럽게 녹습니다." },
          { name: "죠탄 · 아츠기리 탄 (厚切りタン)", desc: "두툼하게 썬 소 혀(우설) 구이. 소금·레몬즙만 살짝 뿌려 먹으면 쫄깃하고 담백해 일본 야키니쿠 첫 점으로 인기!" },
          { name: "칼비 · 로스 (カルビ・ロース)", desc: "갈비살(칼비)과 등심(로스). 달콤한 일본식 야키니쿠 타레(간장 소스)에 찍어 흰쌀밥과 먹으면 완벽합니다." }
        ],
        orderTip: "오이타 특산 분고규 갈비·로스·두툼한 우설(탄) + 비빔밥/냉면으로 마무리하면 부모님 만족도 최상!",
        payment: "카드·현금 가능 · 한국어 메뉴판 구비",
        reviews: [
          { tag: "호평", text: "분고규 마블링이 입에서 사르르 녹고 고기 질 대비 가격이 합리적이라 가족 외식으로 딱이었어요." },
          { tag: "호평", text: "한국어 메뉴판이 잘 되어 있어 주문이 편하고, 환기가 잘 되어 옷에 냄새가 덜 배는 편입니다." },
          { tag: "참고", text: "금·토·일 저녁엔 현지인 예약이 많아 출발 전 온라인/전화 예약 후 방문하시는 게 안전합니다." }
        ]
      };
    }
    if (name.includes("유후마부시")) {
      return {
        menuGuide: [
          { name: "마부시 (まぶし · 솥밥)", desc: "따끈한 뚝배기 솥밥 위에 숯불에 구운 고기·장어를 듬뿍 올려 3단계(그대로 → 양념 비벼서 → 육수 부어 오차즈케)로 먹는 요리." },
          { name: "분고규 · 지토리 · 우나기", desc: "분고규(豊後牛)=오이타 와규 소고기, 지토리(地鶏)=쫄깃한 규슈 토종닭, 우나기(鰻)=민물장어 구이. 3명이 하나씩 나눠 먹기 좋아요!" },
          { name: "유즈코쇼 (柚子胡椒)", desc: "유자 껍질과 청양고추·소금을 갈아 만든 규슈 특제 양념. 느끼함을 싹 잡아줘 고기·오차즈케에 조금 넣으면 별미!" }
        ],
        orderTip: "1) 그대로 솥밥 맛보기 → 2) 유즈코쇼·와사비·양념 곁들이기 → 3) 마지막에 따뜻한 육수 부어 오차즈케로 3단계 즐기기!",
        payment: "카드·현금 가능 · 사전 예약 불가 (현장 접수)",
        reviews: [
          { tag: "호평", text: "숯불 향 가득한 분고규가 밥 위에 듬뿍! 특히 마지막에 육수 부어 먹는 오차즈케가 부모님 입맛에 딱 맞았어요." },
          { tag: "호평", text: "식전 전채 반찬(오토시) 구성도 정갈하고, 토종닭·장어·소고기 3종류를 나눠 먹으면 다양한 맛을 즐길 수 있어요." },
          { tag: "참고", text: "12시 점심 피크엔 1시간 이상 대기 필수! 10:00~10:30 미리 명단 적거나 13:30 이후 방문을 추천합니다." }
        ]
      };
    }
    if (name.includes("코하루 우동")) {
      return {
        menuGuide: [
          { name: "고보텐 우동 (ごぼ天うどん)", desc: "얇게 썰어 바삭하게 튀긴 우엉튀김(고보텐)을 따뜻한 가쓰오·다시마 우동 위에 듬뿍 올린 규슈 대표 우동." },
          { name: "카시와메시 (かしわ飯)", desc: "닭고기·우엉·당근을 간장 육수에 지어낸 규슈식 닭고기 영양밥(주먹밥/밥). 우동과 찰떡궁합!" }
        ],
        orderTip: "바삭한 우엉튀김(고보텐) 우동 + 닭고기 영양밥(카시와메시) 세트가 대표 인기 조합!",
        payment: "현금 준비 권장 · 빠른 회전율",
        reviews: [
          { tag: "호평", text: "유후마부시 웨이팅 포기하고 갔는데 오히려 대만족! 국물이 깔끔하고 면발이 탱글탱글합니다." },
          { tag: "호평", text: "우엉튀김이 기름지지 않고 고소하며, 가격(¥780)이 유후인 관광지 치고 정말 착해서 가성비 최고예요." },
          { tag: "참고", text: "점심 영업(11~15시)만 하며 재료 소진 시 조기 마감될 수 있어 14시 전 방문이 좋습니다." }
        ]
      };
    }
    if (name.includes("유노타케안")) {
      return {
        menuGuide: [
          { name: "비후테키동 (ビフテキ丼)", desc: "부드럽게 구운 오이타 와규 스테이크를 밥 위에 올리고 특제 간장 소스를 곁들인 고급 스테이크 덮밥." },
          { name: "우나기쥬 (鰻重 · 장어덮밥)", desc: "달콤짭짤한 타레 소스를 발라 숯불에 구운 통장어를 네모난 찬합 밥 위에 얹은 정통 일식 장어덮밥." }
        ],
        orderTip: "카메노이 베소 료칸이 운영하는 고급 식당! 분고규 스테이크 덮밥, 장어덮밥(우나기쥬), 계절 정식 추천.",
        payment: "카드·현금 가능 · 사전 예약 권장",
        reviews: [
          { tag: "호평", text: "긴린코 호수 바로 옆 조용한 고택 분위기라 부모님께서 이번 여행 식당 중 가장 고급스럽고 편하다고 하셨어요." },
          { tag: "호평", text: "음식이 자극적이지 않고 정갈하며, 식사 후 바로 옆 '사보 텐죠사지키' 카페로 이어지는 동선이 완벽합니다." },
          { tag: "참고", text: "가격대가 있는 편(¥3,000~¥5,500)이지만 분위기·서비스·맛을 고려하면 충분히 만족스럽다는 평이 많습니다." }
        ]
      };
    }
    if (name.includes("탄야")) {
      return {
        menuGuide: [
          { name: "규탄 (牛たん · 우설 구이)", desc: "소 혀를 얇게 썰어 숯불에 짭조름하게 구워낸 요리. 질기지 않고 아삭·고소해 아침 식사로도 부담이 없습니다." },
          { name: "무기토로로 (麦とろろ)", desc: "보리밥(무기메시) 위에 곱게 간 생마(토로로)를 부어 먹는 건강식. 우설 정식에 곁들이면 부드럽고 소화가 잘 돼요." }
        ],
        orderTip: "아침 7~10시 한정 '우설 아침 정식(¥790)'이 압도적 가성비! 날달걀·명란·낫토·토로로 중 취향껏 추가 가능.",
        payment: "카드·현금·교통카드 가능",
        reviews: [
          { tag: "호평", text: "790엔에 숯불 우설 구이·밥·국까지 나오는 후쿠오카 아침 가성비 끝판왕! 얇게 구워 나와 질기지 않아요." },
          { tag: "호평", text: "하카타역 지하 1번가라 코인락커에 짐 맡기고 바로 먹기 동선이 정말 편합니다." },
          { tag: "참고", text: "오전 9시 전후엔 줄이 길 수 있지만 회전이 빨라 15~25분이면 입장! 아침 정식은 10시 마감입니다." }
        ]
      };
    }
    if (name.includes("다이치노 우동")) {
      return {
        menuGuide: [
          { name: "니쿠 고보텐 우동 (肉ごぼう天うどん)", desc: "그릇보다 큰 원반 모양의 바삭한 거대 우엉튀김 + 달콤하게 졸인 소불고기(니쿠)가 함께 올라간 시그니처 메뉴!" },
          { name: "부젠 우라다카이 생면", desc: "일반 사누키 우동과 달리 살짝 투명하고 쫀득·부드러운 식감이 특징인 하카타식 수타 생면." }
        ],
        orderTip: "그릇을 덮는 거대한 원반 모양 '고기 우엉튀김 우동(니쿠 고보텐, ¥800)'이 시그니처! 자판기 식권 구매 방식.",
        payment: "입구 식권 자판기 현금 결제 필수!",
        reviews: [
          { tag: "호평", text: "투명하고 쫄깃한 생면 식감이 신세계! 바삭한 거대 우엉튀김을 국물에 살짝 적셔 먹으면 고소함이 폭발합니다." },
          { tag: "호평", text: "가격이 600~800엔대라 부담 없고, 국물이 달짝지근·깔끔해 어르신들도 아주 잘 드세요." },
          { tag: "참고", text: "하카타역 지하 아사히빌딩 B2에 위치해 처음엔 표지판을 잘 보고 가야 하며, 현금 식권 자판기만 받습니다." }
        ]
      };
    }
    if (name.includes("신신") || name.includes("ShinShin")) {
      return {
        menuGuide: [
          { name: "하카타 돈코츠 라멘 (博多らーめん)", desc: "돼지뼈와 닭뼈·채소를 푹 고아 잡내 없이 고소하고 부드러운 뽀얀 육수 + 머리카락처럼 가는 생면(극세면)." },
          { name: "챠한 (焼きめし) · 히토쿠치 교자", desc: "불향 가득한 일본식 볶음밥(챠한)과 한입 크기로 바삭하게 구운 하카타식 군만두(교자)." }
        ],
        orderTip: "기본 '하카타 ShinShin 라멘(¥870)' + 한입 교자 + 볶음밥(챠한) 조합이 정석! 면 익힘은 보통(후츠) 추천.",
        payment: "카드·현금 가능 (지점별 상이, 데이토스점 카드 OK)",
        reviews: [
          { tag: "호평", text: "돼지 잡내가 전혀 없고 고소·크리미한 국물이라 돈코츠 처음 먹는 부모님도 한 그릇 뚝딱 비우셨어요." },
          { tag: "호평", text: "면이 아주 얇고 부드러워 술술 넘어가고, 볶음밥(챠한)과 교자도 같이 시키면 조합이 환상적입니다." },
          { tag: "참고", text: "텐진 본점은 웨이팅이 30~50분 길어질 수 있으며, 하카타역 데이토스점이 회전이 빠르고 접근성이 좋습니다." }
        ]
      };
    }
    if (name.includes("마에다야")) {
      return {
        menuGuide: [
          { name: "모츠나베 (もつ鍋 · 대창전골)", desc: "쫄깃·고소한 소 대창(모츠)에 양배추·부추·두부·마늘을 넣고 진한 일본식 미소(된장) 육수에 끓여 먹는 후쿠오카 대표 전골." },
          { name: "고마사바 (ごまさば)", desc: "신선한 생고등어회에 달콤한 규슈 간장과 듬뿍 간 참깨를 버무린 하카타 별미! 비리지 않고 고소해 사이드 1순위." },
          { name: "시메 짬뽕면 (〆ちゃんぽん麺)", desc: "전골을 다 먹은 뒤 남은 진한 국물에 굵은 짬뽕면을 넣어 끓여 먹는 마무리 필수 코스." }
        ],
        orderTip: "와규 모츠나베 '미소(된장) 맛' 강력 추천! 사이드로 '고마사바(참깨 고등어회)'와 마지막 '짬뽕면 사리'는 필수 코스.",
        payment: "카드·현금 가능 · 온라인 사전 예약 필수급 (노쇼 1인 ¥4,000 주의)",
        reviews: [
          { tag: "호평", text: "와규 대창이 잡내 없이 고소하고 탱글! 진한 미소 국물에 양배추·부추 단맛이 어우러져 겨울 밤 최고의 메뉴." },
          { tag: "호평", text: "한국어 메뉴판이 있고 직원 응대가 친절하며, 마지막에 끓여 먹는 짬뽕면 사리가 진짜 별미입니다." },
          { tag: "참고", text: "연말 저녁 워크인은 1시간+ 대기하거나 마감되므로 반드시 사전 예약 권장! (12/26~30 정상 영업)" }
        ]
      };
    }
    if (name.includes("오오야마")) {
      return {
        menuGuide: [
          { name: "미소 모츠나베 (みそ味 もつ鍋)", desc: "규슈 된장 등 여러 된장을 블렌딩한 진하고 크리미한 국물에 소 대창·양배추·부추를 끓여 먹는 오오야마의 대표 메뉴." },
          { name: "야와라카 스모츠 (柔らか酢もつ)", desc: "삶은 내장을 얇게 썰어 새콤한 폰즈와 유즈코쇼에 무친 시원한 전채 안주. 모츠나베 끓기 전에 먹기 좋아요!" }
        ],
        orderTip: "가장 인기 있는 '미소(된장) 모츠나베' 추천! 하카타역 데이토스 지하 직결이라 추운 날 야외 이동 없이 방문 가능.",
        payment: "카드·현금 가능 (15시 이후 오토시 1인 ¥380)",
        reviews: [
          { tag: "호평", text: "후쿠오카 모츠나베 입문자도 실패 없는 진하고 감칠맛 나는 미소 국물! 마늘 풍미가 한국인 입맛에 딱 맞아요." },
          { tag: "호평", text: "하카타역 안쪽이라 쇼핑·이동 후 바로 들르기 편하고 좌석도 깔끔합니다." },
          { tag: "참고", text: "국물이 다소 진하고 짭조름한 편이라 밥이나 우롱차·생맥주와 함께 곁들이면 균형이 딱 맞습니다." }
        ]
      };
    }
    if (name.includes("하나미도리")) {
      return {
        menuGuide: [
          { name: "미즈타키 (水炊き · 닭전골)", desc: "규슈 브랜드 닭 '하나미도리'를 뼈째 푹 고아낸 뽀얗고 담백한 콜라겐 닭백숙 전골. 새콤한 폰즈 간장에 찍어 먹습니다." },
          { name: "츠쿠네 (つくね · 닭완자)", desc: "다진 닭고기를 동그랗게 빚어 육수에 익혀 먹는 부드러운 닭완자. 직원이 직접 빚어 넣어줍니다." },
          { name: "조스이 (雑炊 · 마무리 죽)", desc: "닭과 채소 맛이 우러난 육수에 밥과 달걀·파를 넣어 끓이는 마무리 닭죽. 부모님께서 가장 좋아하시는 코스!" }
        ],
        orderTip: "직원이 처음부터 끝까지 직접 조리해 주는 '미즈타키 아지 코스(¥4,500)' 추천! 콜라겐 닭육수 → 닭고기 → 완자 → 채소 → 죽(조스이) 순서.",
        payment: "카드·현금 가능 · 온라인 사전 예약 권장",
        reviews: [
          { tag: "호평", text: "기름지지 않고 뽀얗고 담백한 닭육수가 보양식 그 자체! 부모님께서 후쿠오카에서 먹은 음식 중 1등으로 꼽으셨어요." },
          { tag: "호평", text: "직원이 육수 맛보기부터 마지막 계란죽까지 직접 만들어줘서 어르신 모시고 편하게 식사하기 최고입니다." },
          { tag: "참고", text: "모츠나베보다 담백한 맛이라 자극적인 음식을 원하면 유즈코쇼(유자후추)·폰즈 소스를 듬뿍 곁들여 드세요." }
        ]
      };
    }
    if (name.includes("효탄 스시")) {
      return {
        menuGuide: [
          { name: "야키아나고 (焼あなご · 구운 붕장어)", desc: "효탄 스시 부동의 명물! 바다장어(붕장어)를 겉은 바삭·속은 폭신하게 구워 달콤한 장어 소스를 발라낸 초밥." },
          { name: "효탄 정식 (ひょうたん定食)", desc: "제철 니기리(생선초밥) 8~10피스 + 롤 + 국물이 한 번에 나오는 고가성비 런치 세트." },
          { name: "카니 크림 고로케 (カニクリームコロッケ)", desc: "대게살과 진한 베샤멜 크림이 꽉 찬 바삭한 고로케. 초밥과 함께 시키는 인기 사이드!" }
        ],
        orderTip: "평일/주말 가성비 최고 '효탄 런치 정식(¥1,300~¥1,400대)' + 명물 '구운 장어(야키아나고)' & '게살 크림 고로케' 추가 추천!",
        payment: "카드·현금 가능 · 예약 불가 (오픈런 추천)",
        reviews: [
          { tag: "호평", text: "셰프가 바로 앞에서 쥐어주는 신선한 초밥을 1,400엔대 런치로 먹는 압도적 가성비! 구운 아나고가 입에서 녹아요." },
          { tag: "호평", text: "텐진역 도보 3분이라 치이카와 랜드(파르코) 다녀와서 점심 먹기 동선이 완벽합니다." },
          { tag: "참고", text: "11:30 오픈 전부터 계단에 줄이 길어지므로 11:00~11:15 도착 또는 14시 이후 방문하면 대기를 줄일 수 있어요." }
        ]
      };
    }
    if (name.includes("사시스")) {
      return {
        menuGuide: [
          { name: "토로텟카마키 (とろ鉄火巻)", desc: "김밥 양끝으로 기름진 참치 뱃살(토로)이 통째로 삐져나올 만큼 듬뿍 들어간 사시스 대표 메뉴!" },
          { name: "에비 세븐 (エビ7-SEVEN-)", desc: "탱글한 생새우 7마리를 접시에 가지런히 담고 가운데 진한 달걀 노른자를 올린 인기 안주." },
          { name: "우니쿠 (うにく)", desc: "살짝 불에 그을린 소고기 위에 성게알(우니)을 얹은 고급 한입 초밥." }
        ],
        orderTip: "참치가 양옆으로 삐져나온 시그니처 '토로텟카마키(¥1,078)', 생새우 7마리 '에비세븐', 초밥 단품(2피스 ¥165~) 필수 주문!",
        payment: "카드·현금 가능 · 예약 불가",
        reviews: [
          { tag: "호평", text: "비주얼부터 압도적인 토로텟카마키가 진짜 고소하고, 초밥 2피스 165엔부터라 이것저것 마음껏 시켜도 저렴해요." },
          { tag: "호평", text: "텐진·하카타 KITTE 등 지점이 깔끔하고 생맥주·레몬사와가 저렴해 점심 반주하기에도 좋습니다." },
          { tag: "참고", text: "매장이 아담하고 인기가 많아 식사 피크 시간대엔 20~40분 정도 대기가 생길 수 있습니다." }
        ]
      };
    }
    if (name.includes("니쿠이치")) {
      return {
        menuGuide: [
          { name: "특선 와규 7종 모듬 (特選7種盛り)", desc: "그날 가장 상태 좋은 A4~A5급 규슈 흑모 와규 7개 부위(안심·등심·갈비·치마살 등)를 부위 이름표와 함께 내어주는 간판 메뉴." },
          { name: "조탄시오 (上タン塩 · 상우설)", desc: "소 혀 중 부드러운 부위를 소금 간해 구워 레몬즙에 찍어 먹는 첫 점 필수 메뉴." },
          { name: "야키스키 (焼きすき)", desc: "얇게 썬 특상 등심을 살짝 구워 달콤한 스키야키 소스와 신선한 날달걀에 찍어 먹는 별미!" }
        ],
        orderTip: "부위 이름표가 함께 나오는 시그니처 '특선 와규 7종 모듬(2~3인 ¥4,708)' + 상우설 + 김치·냉면 조합이 국룰!",
        payment: "카드·현금 가능 · 온라인 사전 예약 필수급",
        reviews: [
          { tag: "호평", text: "이 가격에 A4~A5급 규슈 와규 7가지 부위를 맛볼 수 있는 후쿠오카 부동의 1위 가성비 야키니쿠!" },
          { tag: "호평", text: "한국인 손님이 워낙 많아 한국어 메뉴와 응대가 편하고, 3명이 배불리 먹어도 1인 3~4만원대라 만족도 최상." },
          { tag: "참고", text: "저녁 시간대 워크인은 거의 불가능하므로 출발 전 공식/타베로그·테이블체크 예약을 꼭 잡으셔야 합니다." }
        ]
      };
    }
    if (name.includes("라 루슈") || name.includes("LA RUCHE")) {
      return {
        menuGuide: [
          { name: "수제 크루아상 · 계절 과일 타르트", desc: "매장 내 베이커리에서 매일 아침 직접 구워내는 겉바속촉 페이스트리와 제철 과일 디저트." },
          { name: "핸드드립 커피 · 카페라떼", desc: "긴린코 호수 물안개를 바라보며 마시는 깔끔한 스페셜티 커피." }
        ],
        orderTip: "1층 베이커리에서 갓 구운 크루아상·타르트와 드립 커피를 골라 호수가 보이는 창가·테라스 좌석에서 여유롭게 즐기세요!",
        payment: "카드·현금 가능 · 2층 샤갈 갤러리 함께 관람 가능",
        reviews: [
          { tag: "호평", text: "긴린코 호수 수면이 바로 눈앞에 펼쳐지는 유후인 최고의 뷰 맛집! 아침 물안개 보며 마시는 커피가 예술이에요." },
          { tag: "호평", text: "베이커리 퀄리티가 높고 10시 전후 이른 시간에 가면 창가 명당에 여유롭게 앉을 수 있습니다." },
          { tag: "참고", text: "12시~15시엔 창가 자리가 금방 차고, 16:00 라스트오더(16:30 마감)로 일찍 닫으니 시간을 꼭 체크하세요." }
        ]
      };
    }
    if (name.includes("텐죠사지키")) {
      return {
        menuGuide: [
          { name: "몽유후 (モン・ユフ)", desc: "눈 덮인 유후다케 산을 형상화한 시그니처 디저트! 진한 크림치즈 위에 생크림·슈가파우더를 올리고 속에 럼 건포도가 들어있어 덜 달고 고급스러워요." },
          { name: "오리지널 블렌드 커피", desc: "고즈넉한 2층 다락방 분위기 속에서 몽유후와 함께 즐기는 진하고 향긋한 드립 커피." }
        ],
        orderTip: "눈 덮인 유후다케 모양의 시그니처 크림치즈 케이크 '몽유후(モン・ユフ)' + 하우스 블렌드 커피 세트 강력 추천!",
        payment: "카드·현금 가능 · 카메노이 베소 료칸 정원 내 2층",
        reviews: [
          { tag: "호평", text: "에도 시대 양조장을 옮겨 지은 고즈넉한 목조 다락방 분위기와 클래식 음악이 어우러져 부모님 만족도 100%!" },
          { tag: "호평", text: "몽유후 치즈케이크가 달지 않고 진하면서 럼 레이즌 향이 은은해 커피와 정말 잘 어울립니다." },
          { tag: "참고", text: "조용한 분위기라 대화는 차분하게 나누는 분위기이며, 점심 직후(13~14시)엔 약간의 대기가 생길 수 있습니다." }
        ]
      };
    }
    if (name.includes("조한케이") || name.includes("효탄온천")) {
      return {
        menuGuide: [
          { name: "지고쿠무시 세이로 (地獄蒸しせいろ)", desc: "벳푸 100℃ 천연 온천 증기로 대나무 찜기에 돼지고기·채소·함바그를 쪄낸 요리! 기름기 쏙 빠지고 재료 본연의 단맛이 살아나요." },
          { name: "단고지루 (だんご汁)", desc: "넓적하고 쫄깃한 밀가루 수제비 면과 뿌리채소를 구수한 된장 국물에 끓여낸 오이타 전통 보양 국물 요리." },
          { name: "타이 카마메시 (鯛釜めし · 도미 솥밥)", desc: "도미 살과 다시 육수로 갓 지어낸 담백한 일본식 솥밥. 어르신 입맛에 최상!" }
        ],
        orderTip: "온천 이용 없이 식사만 가능! 100℃ 온천 증기로 찐 지옥찜 세이로(돼지고기·채소·함바그) + 토리텐 + 도미 솥밥 추천.",
        payment: "카드·현금 가능 · 밤 22:00까지(L.O. 21:00) 넉넉한 영업",
        reviews: [
          { tag: "호평", text: "간나와에서 저녁 8시 이후에도 편하게 식사할 수 있는 귀한 맛집! 지옥찜이 담백하고 채소가 달달해 부모님이 좋아하셨어요." },
          { tag: "호평", text: "리뉴얼되어 매장이 넓고 깨끗하며, 오니야마 호텔에서 걸어서 5분 거리라 접근성이 최고입니다." },
          { tag: "참고", text: "온천 입구 프런트에서 '식사만 이용한다(食事のみ)'고 말씀하시면 바로 식당으로 안내해 줍니다." }
        ]
      };
    }
    if (name.includes("야키토리 오오노")) {
      return {
        menuGuide: [
          { name: "토리텐 (とり天) & 류큐 (りゅうきゅう)", desc: "오이타 대표 닭튀김(토리텐)과 신선한 생선회를 달콤한 간장·참깨에 버무린 향토 회무침(류큐)." },
          { name: "야키토리 (焼鳥 · 숯불 꼬치)", desc: "닭다리·파닭(네기마)·삼겹살(부타바라) 등을 숯불에 구워 소금 또는 간장 소스로 즐기는 꼬치구이." },
          { name: "지옥찜 감자버터 (地獄蒸しじゃがバター)", desc: "온천 증기로 포슬포슬하게 찐 감자에 고소한 버터를 녹여 먹는 간나와만의 별미 안주." }
        ],
        orderTip: "숯불 꼬치 모듬 + 오이타 명물 토리텐 + 류큐(간장 절임 회) + 지옥찜 감자버터 추천!",
        payment: "현금 준비 권장 · 토요일 저녁은 호텔 프런트 통해 전화 확인 추천",
        reviews: [
          { tag: "호평", text: "오니야마 호텔에서 걸어서 3~5분! 관광객보다 현지 단골이 많은 정겨운 분위기에서 토리텐과 꼬치가 정말 맛있어요." },
          { tag: "호평", text: "지옥찜 감자버터나 류큐 같은 벳푸 향토 안주가 골고루 있어 온천 후 가볍게 한잔하기 완벽합니다." },
          { tag: "참고", text: "규모가 아담해 토요일 저녁엔 만석일 수 있으니 체크인 시 호텔 프런트에 자리 확인 부탁하시면 편합니다." }
        ]
      };
    }
    if (name.includes("마루만") || name.includes("센바야")) {
      return {
        menuGuide: [
          { name: "지토리 모모 스미비야키 (地鶏もも炭火焼)", desc: "쫄깃한 규슈 토종닭 다리살을 센 숯불에 거뭇하게 불향을 입혀 구워낸 남규슈 명물! (겉이 까맣지만 탄 게 아니라 숯불 향입니다)" },
          { name: "토리 타타키 (鶏のたたき)", desc: "신선한 닭고기 겉면만 숯불에 살짝 익혀 얇게 썬 뒤 파·마늘·폰즈 간장에 찍어 먹는 규슈 별미." }
        ],
        orderTip: "강한 숯불에 구워 불향이 가득한 '토종닭 숯불구이(모모야키)'와 '닭 타타키'가 시그니처! 유즈코쇼(유자후추)를 꼭 찍어 드세요.",
        payment: "카드·현금 가능 · 심야 00:30까지 영업",
        reviews: [
          { tag: "호평", text: "숯불 향이 진하게 배어 쫄깃하고 고소한 토종닭 구이가 맥주와 환상 궁합! 밤늦게까지 열어 아주 유용해요." },
          { tag: "호평", text: "간나와에서 벳푸역까지 나가지 않고 걸어서 5분 만에 제대로 된 규슈 숯불구이를 즐길 수 있습니다." },
          { tag: "참고", text: "건물 2층에 위치해 간판을 잘 보고 올라가야 하며, 술자리 분위기라 식사 위주라면 조한케이가 더 차분합니다." }
        ]
      };
    }
    if (name.includes("후라리")) {
      return {
        menuGuide: [
          { name: "돈코츠 교카이 라멘 (豚骨魚介ラーメン)", desc: "진한 돼지뼈(돈코츠) 육수에 가쓰오·멸치 등 어패류 감칠맛을 더해 깊고 깔끔한 국물의 라멘." },
          { name: "츠케멘 (つけ麺)", desc: "쫄깃한 굵은 면을 따로 나오는 진한 소스에 콕 찍어 먹는 일본식 찍먹 라멘." }
        ],
        orderTip: "진한 돈코츠 어패류 육수 라멘 또는 츠케멘 추천! 18시 오픈 직후 방문하면 대기 없이 맛볼 수 있어요.",
        payment: "현금 준비 권장",
        reviews: [
          { tag: "호평", text: "간나와 현지인들도 줄 서서 먹는 로컬 라멘 맛집! 진하면서도 깔끔한 감칠맛이 일품입니다." },
          { tag: "호평", text: "1인 1,000엔 이하로 부담 없이 든든한 저녁을 해결하고 호텔 온천으로 돌아가기 좋아요." },
          { tag: "참고", text: "저녁 영업은 18:00~21:00이지만 육수 소진 시 조기 마감되므로 18시~19시 사이 방문을 추천합니다." }
        ]
      };
    }
    if (name.includes("우오가시")) {
      return {
        menuGuide: [
          { name: "돈타쿠 · 사쿠라 세트 (どんたく・桜)", desc: "참치 중뱃살(주토로)·연어알·도미·새우·장어 등 나가하마 어시장 직송 제철 초밥 7~8피스를 알차게 담은 인기 모듬 세트." },
          { name: "즉석 니기리 (握り)", desc: "이름은 회전초밥이지만 모바일/태블릿으로 주문하면 셰프가 바로 쥐어 주는 방식이라 생선이 신선하고 밥이 따뜻합니다." }
        ],
        orderTip: "세트(돈타쿠·사쿠라)로 기본을 시키고 부족한 네타(참치·장어·엔가와)를 단품으로 추가하면 가장 만족스럽습니다.",
        payment: "카드·IC카드·현금 모두 가능 · 하카타역 B1F 직결",
        reviews: [
          { tag: "호평", text: "하카타역 지하 1번가에 바로 있어 날씨·동선 걱정 없고, 어시장 직송이라 네타가 신선하고 쫄깃해요." },
          { tag: "호평", text: "예약 없이 워크인으로 들르기 좋고, 회전이 빨라 저녁 시간에도 부담이 덜합니다." },
          { tag: "참고", text: "테이블석이 많지 않고 카운터 중심이라 3인은 피크 시 살짝 대기할 수 있습니다." }
        ]
      };
    }
    if (name.includes("키와미야")) {
      return {
        menuGuide: [
          { name: "키와미야 함바그 (極味やハンバーグ)", desc: "규슈 흑모 와규·이마리규를 겉면만 살짝 익혀 내어주면, 개인 앞 뜨거운 '야키이시(불돌)'에 한 점씩 직접 구워 먹는 후쿠오카 명물!" },
          { name: "리필 세트 (+¥385)", desc: "흰쌀밥·된장국·샐러드·소프트아이스크림이 모두 무한 리필되는 필수 추가 세트. 달콤한 소스와 밥 조합이 최고입니다." }
        ],
        orderTip: "M 사이즈(150g) + 리필 세트(+¥385) + 달콤한 소스(甘ダレ) 또는 유자폰즈 조합이 한국인 베스트!",
        payment: "카드·현금 가능 · 예약 불가 (워크인 전용)",
        reviews: [
          { tag: "호평", text: "버스터미널 본점보다 하카타역 지하가점이 줄이 훨씬 짧아서 쾌적하게 먹을 수 있었어요!" },
          { tag: "호평", text: "불돌에 직접 지글지글 구워 먹는 재미가 있고 육즙이 살아있어 부모님도 신기해하며 잘 드셨어요." },
          { tag: "참고", text: "고기 굽는 연기가 약간 날 수 있고, 마지막 접수 마감이 20:30 전후라 저녁엔 19:30 이전 도착을 권장합니다." }
        ]
      };
    }
    if (name.includes("킨탄") || name.includes("kintan")) {
      return {
        menuGuide: [
          { name: "30일 숙성 KINTAN (우설 구이)", desc: "킨탄의 이름을 딴 시그니처 메뉴! 30일간 드라이에이징 숙성한 소 혀(우설)로 쫄깃하면서도 고소한 감칠맛이 일품입니다." },
          { name: "흑모 와규 모듬 · 서빙 육회", desc: "등심(로스)·갈비(칼비)·안창살(하라미) 등 최상급 일본 흑모 와규 부위와 일본에서 인증받은 신선한 와규 육회(유케)." },
          { name: "포아그라 트러플 돌솥비빔밥 / 냉면", desc: "고기 식사 후 입안을 깔끔하게 정리해 주는 킨탄 인기 마무리 식사 메뉴." }
        ],
        orderTip: "30일 숙성 우설(KINTAN) + 흑모 와규 갈비·등심 + 마무리 냉면/비빔밥 조합 추천! 좌석만 예약이라 취향껏 자유 주문 가능합니다.",
        payment: "카드·현금 모두 가능 · 디너 봉사료 5% · 이용시간 120분",
        reviews: [
          { tag: "호평", text: "후쿠오카 다이묘 가든시티 2층 최신 매장이라 인테리어가 고급스럽고 연기 냄새가 거의 안 나 부모님 만족도가 최고였어요!" },
          { tag: "호평", text: "숙성 우설과 흑모 와규 퀄리티가 도쿄 고급 야키니쿠 수준이고, 직원 응대가 정말 세련되고 친절합니다." },
          { tag: "참고", text: "예약 시간 24시간 이내 취소 시 1인 ¥5,000 수수료가 있으며, 15분 이상 연락 없이 지각하면 자리가 넘어갈 수 있으니 시간 엄수!" }
        ]
      };
    }
    if (name.includes("타카오")) {
      return {
        menuGuide: [
          { name: "타카오 텐푸라 정식 (たかお天定食)", desc: "돼지고기·새우·오징어·제철 채소를 주방에서 바로 튀겨 2~3차례에 나눠 따끈하고 바삭하게 서빙해 주는 하카타식 튀김 정식." },
          { name: "콘부 멘타이코 (昆布明太子 · 무한리필)", desc: "명란 전문 회사(히로쇼)가 운영해 다시마 풍미가 깊은 하카타 명란젓과 아사즈케(야채절임)를 테이블에서 무료 리필해 먹는 시그니처!" }
        ],
        orderTip: "기본 '타카오 정식(¥1,480)'만 시켜도 밥·국·갓 튀긴 튀김 7종 + 명란젓 무한리필이라 가성비 최고입니다!",
        payment: "카드·IC카드·현금 가능 · 전 지점 예약 불가 (워크인 전용)",
        reviews: [
          { tag: "호평", text: "갓 튀겨 바로바로 놓아주는 바삭한 튀김에 명란젓 무한리필이라 흰밥이 순식간에 사라져요!" },
          { tag: "호평", text: "파르코 본관 지하 1층이라 다이묘·텐진에서 접근성이 좋고 부모님도 느끼하지 않게 맛있게 드셨습니다." },
          { tag: "참고", text: "L.O. 21:00이므로 저녁 백업으로 방문 시 20:30 이전 도착을 권장합니다." }
        ]
      };
    }
    if (name.includes("이치란") && name.includes("텐진")) {
      return {
        menuGuide: [
          { name: "카마다레 돈코츠 라멘 (釜だれとんこつ)", desc: "이치란 텐진 니시도리점과 캐널시티점 등 일부 매장에서만 맛볼 수 있는 한정판! 차슈 조림 간장 소스를 더해 깊고 진한 감칠맛이 특징." },
          { name: "주바코(重箱 · 사각 찬합 그릇)", desc: "둥근 라멘 그릇 대신 고급스러운 사각 찬합(도시락 상자) 형태로 나와 뚜껑을 여는 재미가 있는 한정 비주얼." }
        ],
        orderTip: "주문 용지(한국어 있음)에서 맛 '기본', 기름기 '담백/기본', 마늘 '1/2쪽', 비밀 소스 '2~3배'로 고르면 한국인 입맛에 딱 맞습니다!",
        payment: "키오스크 현금·카드 가능 · 예약 불가 (워크인 전용)",
        reviews: [
          { tag: "호평", text: "다이묘 가든시티에서 걸어서 3분! 일반 이치란보다 국물이 더 진하고 고소해서 텐진 니시도리점 한정 메뉴가 확실히 맛있어요." },
          { tag: "호평", text: "1인 집중석이라 회전이 빨라 저녁에도 대기가 길지 않고, 밤늦게까지 열어 백업으로 든든합니다." },
          { tag: "참고", text: "좌석 사이 칸막이는 가족끼리 앉으면 옆으로 접어 개방할 수 있습니다." }
        ]
      };
    }
    if (name.includes("키스이마루")) {
      return {
        menuGuide: [
          { name: "아침 고등어구이 · 사시미 정식", desc: "노릇하게 구운 소금 고등어(시오사바) 또는 신선한 아침 회에 따뜻한 밥·미소된장국이 함께 나오는 일본 가정식 아침." },
          { name: "하카타 명란젓 · 타카나 무한리필", desc: "정식을 시키면 테이블 위의 하카타 명란젓과 갓김치(타카나), 흰쌀밥·미소된장국을 원하는 만큼 무료 리필해 먹을 수 있어 가성비 최강!" }
        ],
        orderTip: "아침 고등어구이 정식(¥1,090)이나 사시미 정식(¥1,290)에 테이블 명란젓을 듬뿍 올려 드시면 출국 전 최고의 아침 한 끼!",
        payment: "카드·IC카드·현금 가능 · 예약 불가 (워크인 전용)",
        reviews: [
          { tag: "호평", text: "아침 7시 30분부터 명란젓 무한리필에 따끈한 생선구이 정식을 먹을 수 있어 부모님 만족도가 정말 높았어요!" },
          { tag: "호평", text: "탄야 하카타 바로 옆이라 줄이 덜한 곳으로 바로 들어가기 딱 좋습니다." },
          { tag: "참고", text: "아침정식 메뉴는 10:00(또는 10:30)까지 주문 가능하므로 09:10 도착 시 여유롭게 이용 가능합니다." }
        ]
      };
    }
    if (name.includes("다이후쿠 우동")) {
      return {
        menuGuide: [
          { name: "하카타 고보텐 우동 (ごぼう天うどん)", desc: "1950년 창업한 하카타 노포 우동! 쫄깃하면서도 부드러운 하카타식 면발에 바삭한 우엉튀김을 올린 담백하고 속 편한 국물 우동." },
          { name: "아침 연어 · 고등어 정식 (¥690~¥730)", desc: "구운 연어·고등어에 밥과 미소된장국이 나오는 가성비 일식 아침정식 (07:00~10:30 한정)." }
        ],
        orderTip: "속 편하게 따뜻한 국물이 당기면 고보텐 우동(¥700), 밥이 당기면 연어/고등어 아침정식(¥690~¥730)을 추천합니다!",
        payment: "카드·IC카드·현금 가능 · 예약 불가 (워크인 전용)",
        reviews: [
          { tag: "호평", text: "아침 7시부터 문을 열고 웨이팅이 거의 없어 출국 날 아침에 부모님 모시고 편하게 먹기 최고였어요." },
          { tag: "호평", text: "국물이 깔끔하고 면이 부드러워 아침 속이 편안하고 가격도 정말 착합니다." },
          { tag: "참고", text: "하카타 1번가(B1F) 안에 있어 식사 후 바로 10시 오픈하는 한큐 백화점 B1 식품관으로 이동하기 완벽합니다." }
        ]
      };
    }
    if (name.includes("이즈츠")) {
      return {
        menuGuide: [
          { name: "카이센동 (海鮮丼 · 해물덮밥)", desc: "원래 생선가게였던 주인이 분고수도에서 잡힌 제철 생선회를 두툼하게 올려 내어주는 대표 해물덮밥." },
          { name: "류큐동 (りゅうきゅう丼)", desc: "고등어·방어 등 신선한 회를 달콤짭짤한 오이타 특제 간장·참깨 양념에 절여 밥 위에 올린 향토 덮밥." }
        ],
        orderTip: "카이센동 정식(약 ¥1,400)과 류큐동을 나눠 드시면서 오이타 제철 해산물(세키아지/세키사바)이 있으면 함께 추천!",
        payment: "현금 준비 권장 · 예약 불가 (워크인 전용)",
        reviews: [
          { tag: "호평", text: "생선가게 직영이라 회가 말도 안 되게 신선하고 두툼한데 가격이 1,200~1,400엔대라 가성비가 최고예요!" },
          { tag: "호평", text: "벳푸역 도보 6분 거리라 찾기 쉽고, 부모님이 비린내 없이 깔끔하다며 정말 만족하셨어요." },
          { tag: "참고", text: "저녁은 18:00 오픈이며 재료 소진 시 일찍 마감할 수 있으니 18시 전후 방문이 가장 안전합니다." }
        ]
      };
    }
    if (name.includes("토요츠네")) {
      return {
        menuGuide: [
          { name: "특상 텐동 (特上天丼)", desc: "팔뚝만 한 큼지막한 새우튀김 2마리와 제철 채소 튀김을 수북이 쌓고 달콤짭짤한 비법 타레 소스를 뿌린 벳푸 명물 튀김덮밥." },
          { name: "토리텐 정식 (とり天定食)", desc: "오이타 향토 음식인 부드러운 닭튀김 정식! 텐동과 하나씩 시켜 나눠 먹으면 느끼하지 않고 조합이 딱 좋습니다." }
        ],
        orderTip: "특상 텐동 2개 + 토리텐 정식 1개 조합으로 가족 3인이 나눠 드시면 벳푸 2대 명물을 한 번에 즐기실 수 있어요!",
        payment: "현금·카드 가능 · 워크인 중심 (역전점은 2026 휴업, 반드시 키타하마 본점 방문!)",
        reviews: [
          { tag: "호평", text: "새우튀김이 탱글하고 바삭한 데다 단짠 소스가 밥에 스며들어 한국인 입맛에 100% 호불호 없는 인생 텐동!" },
          { tag: "호평", text: "본점이 깔끔하고 회전율이 빨라 줄이 있어도 생각보다 금방 들어갑니다." },
          { tag: "참고", text: "저녁 피크(18:30~19:30) 전인 17:30~18:00 사이 방문하면 대기를 크게 줄일 수 있습니다." }
        ]
      };
    }
    if (name.includes("도요켄")) {
      return {
        menuGuide: [
          { name: "본가 벳푸 토리텐 (本家別府とり天)", desc: "1926년 창업한 도요켄이 일본 최초로 개발한 원조 닭튀김! 국산 닭다리살을 특제 간장·마늘에 재워 부드럽게 튀긴 뒤 폰즈·겨자에 찍어 먹습니다." },
          { name: "유즈 토리텐 (ゆずとり天)", desc: "오이타 특산 유자 향을 은은하게 더한 상큼한 토리텐. 일반 토리텐과 비교해 먹는 재미가 있어요." }
        ],
        orderTip: "대표 메뉴 '본가 토리텐 정식(약 ¥1,450)'을 기본으로 시키고, 중화풍 볶음밥이나 마파두부를 곁들여 나눠 먹어도 좋습니다.",
        payment: "카드·현금 가능 · 단품/정식은 예약 불가 (워크인 전용)",
        reviews: [
          { tag: "호평", text: "토리텐 원조답게 닭고기가 정말 촉촉하고 튀김옷이 가벼워 어르신도 부담 없이 맛있게 드셨어요!" },
          { tag: "호평", text: "오니야마 호텔에서 택시로 7~10분이면 도착하고 매장이 넓어 회전이 아주 빠릅니다." },
          { tag: "참고", text: "주말 저녁엔 대기표 뽑고 15~30분 기다릴 수 있으며, 주차장·로비가 넓어 대기하기 편합니다." }
        ]
      };
    }
    return null;
  }

  function openRestaurantModal(rest) {
    let modal = document.getElementById("restaurantModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "restaurantModal";
      modal.className = "rest-modal-backdrop";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.innerHTML = `<div class="rest-modal-panel" id="restaurantModalPanel"></div>`;
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeRestaurantModal();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("open")) closeRestaurantModal();
      });
      document.body.appendChild(modal);
    }

    const panel = document.getElementById("restaurantModalPanel");
    const mapUrl = getRestaurantMapUrl(rest);
    const media = getRestaurantMedia(rest.name);
    const waitInfo = getRestaurantWaitInfo(rest.name);
    const details = getRestaurantDetails(rest.name);
    const badgeCls = rest.badge.includes("필수")
      ? "badge-required"
      : rest.badge.includes("권장") || rest.badge.includes("부분")
        ? "badge-recommended"
        : "badge-walkin";

    panel.innerHTML = `
      <div class="rest-modal-hero">
        ${media && media.photo ? `<img src="${escapeHtml(media.photo)}" alt="${escapeHtml(rest.name)}" referrerpolicy="no-referrer" />` : ""}
        <button type="button" class="rest-modal-close" id="closeRestModal" aria-label="닫기">&times;</button>
        <div class="rest-modal-hero-badges">
          <span class="rest-modal-badge ${badgeCls}">${escapeHtml(rest.badge)}</span>
          ${rest.rating ? `<span class="rest-modal-rating">★ ${escapeHtml(rest.rating)}</span>` : ""}
        </div>
      </div>

      <div class="rest-modal-body">
        <h3 class="rest-modal-title">${escapeHtml(rest.name)}</h3>
        <p class="rest-modal-menu">${escapeHtml(rest.menu)}</p>

        <div class="rest-modal-info-grid">
          ${media && media.priceLabel ? `
            <div class="rest-modal-info-row">
              <span class="rest-modal-info-label">💴 예상 가격</span>
              <span class="mono-num"><strong>${escapeHtml(media.priceLabel)}</strong> <em class="rest-modal-krw">(약 ${formatKRW(media.priceJpy)})</em></span>
            </div>
          ` : ""}
          ${rest.location ? `
            <div class="rest-modal-info-row">
              <span class="rest-modal-info-label">📍 위치</span>
              <span>${escapeHtml(rest.location)}</span>
            </div>
          ` : ""}
          ${rest.hours ? `
            <div class="rest-modal-info-row">
              <span class="rest-modal-info-label">🕒 영업 · 안내</span>
              <span>${linkifyPhones(rest.hours)}</span>
            </div>
          ` : ""}
          ${details && details.payment ? `
            <div class="rest-modal-info-row">
              <span class="rest-modal-info-label">💳 결제 · 팁</span>
              <span>${escapeHtml(details.payment)}</span>
            </div>
          ` : ""}
        </div>

        ${waitInfo ? `
          <div class="rest-wait wait-${waitInfo.level}" style="margin-top:10px;">
            <strong>⏱ 웨이팅 예상: ${escapeHtml(waitInfo.time)}</strong>
            <span>${escapeHtml(waitInfo.tip)}</span>
          </div>
        ` : ""}

        ${details && details.menuGuide && details.menuGuide.length ? `
          <div class="rest-modal-menu-guide">
            <strong>📖 어떤 음식인가요? (대표 메뉴 설명)</strong>
            <div class="rest-menu-guide-list">
              ${details.menuGuide.map(m => `
                <div class="rest-menu-guide-item">
                  <span class="rest-menu-guide-name">${escapeHtml(m.name)}</span>
                  <p>${escapeHtml(m.desc)}</p>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}

        ${details && details.orderTip ? `
          <div class="rest-modal-tip-box">
            <strong>🍽️ 추천 주문 · 이용 팁</strong>
            <p>${escapeHtml(details.orderTip)}</p>
          </div>
        ` : ""}

        ${details && details.reviews && details.reviews.length ? `
          <div class="rest-modal-reviews">
            <div class="rest-modal-reviews-head">
              <strong>💬 실제 방문객 대표 리뷰 요약</strong>
              <span>한국인·현지인 공통 후기 정리</span>
            </div>
            <div class="rest-review-list">
              ${details.reviews.map(rv => `
                <div class="rest-review-item">
                  <span class="rest-review-tag ${rv.tag === "참고" ? "warn" : "good"}">${escapeHtml(rv.tag)}</span>
                  <p>"${escapeHtml(rv.text)}"</p>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <div class="rest-modal-footer">
          <button type="button" class="rest-modal-map-cta copy-map-btn" id="copyRestModalAddr" data-copy-addr="${escapeHtml(extractMapCopyQuery(mapUrl, rest.name))}">📋 구글 지도용 주소 복사</button>
          <button type="button" class="btn-outline" id="closeRestModalBottom">닫기</button>
        </div>
      </div>
    `;

    panel.querySelector("#closeRestModal").addEventListener("click", closeRestaurantModal);
    panel.querySelector("#closeRestModalBottom").addEventListener("click", closeRestaurantModal);
    const modalCopyBtn = panel.querySelector("#copyRestModalAddr");
    if (modalCopyBtn) {
      modalCopyBtn.addEventListener("click", () => {
        triggerMapCopy(modalCopyBtn, modalCopyBtn.dataset.copyAddr);
      });
    }

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeRestaurantModal() {
    const modal = document.getElementById("restaurantModal");
    if (modal) {
      modal.classList.remove("open");
      document.body.style.overflow = "";
    }
  }

  function getSpotGuide(item) {
    const t = item.title || "";
    if (t.includes("간나와 지옥순례")) {
      return {
        summary: "📖 알고 보면 더 재밌는 벳푸 지옥온천 이야기",
        facts: [
          { title: "왜 '지옥(地獄)'이라 부를까?", text: "1,000년 넘게 98℃ 끓는 열탕과 하얀 증기가 뿜어져 나와 옛 사람들이 '사람이 다가갈 수 없는 지옥 같다'고 부른 데서 유래했습니다." },
          { title: "우미지고쿠의 코발트블루 비밀", text: "바다처럼 새파란 물빛은 온천수에 녹아있는 '황산철' 성분 때문! 수온 98℃·깊이 200m이며, 이 증기로 찐 지고쿠무시 푸딩이 명물입니다." },
          { title: "오니야마 지옥 & 가마도 지옥", text: "호텔 옆 오니야마 지옥은 1923년 일본 최초로 온천열로 악어(약 80마리)를 키운 곳! 가마도 지옥은 향 연기를 불면 증기가 폭발하듯 피어오르는 쇼가 재밌어요." },
          { title: "온천 용출량 일본 1위", text: "벳푸는 원천 수·용출량 모두 일본 1위! 특히 간나와 마을은 길가 맨홀과 하수구에서도 온천 김이 모락모락 올라오는 독특한 풍경이 장관입니다." }
        ]
      };
    }
    if (t.includes("긴린코 호수") && item.category !== "이동") {
      return {
        summary: "📖 알고 보면 더 재밌는 긴린코 호수 이야기",
        facts: [
          { title: "'금빛 비늘(金鱗)' 이름의 유래", text: "1884년 학자 모리 쿠소가 저녁노을에 비친 호수 속 물고기 비늘이 금빛으로 반짝이는 모습을 보고 '긴린코'라 이름 붙였습니다." },
          { title: "겨울 아침 물안개의 비밀", text: "호수 바닥 한쪽에서는 차가운 샘물, 다른 한쪽에서는 뜨거운 온천수가 함께 솟아나 수온이 연중 따뜻합니다. 추운 12월 아침엔 호수 위로 몽환적인 물안개가 피어올라요!" },
          { title: "물 위 도리이(텐소 신사)", text: "호수 끝자락 물 위에 떠 있는 작은 붉은 도리이가 긴린코 최고의 포토스팟입니다." }
        ]
      };
    }
    if (t.includes("유노쓰보 거리")) {
      return {
        summary: "📖 알고 보면 더 재밌는 유후인 마을 이야기",
        facts: [
          { title: "주민들이 직접 만든 동화 마을", text: "1970년대 유후인 주민들이 '대형 환락가 대신 자연과 조화로운 온천 마을을 지키자'며 직접 독일 온천 마을을 견학하고 고층 건물을 규제해 지금의 아기자기한 거리를 만들었습니다." },
          { title: "병풍처럼 펼쳐진 '분고 후지'", text: "거리 끝으로 보이는 해발 1,583m 쌍봉 '유후다케(由布岳)'는 후지산을 닮아 '분고 후지'로 불리며 유후인 최고의 배경이 되어줍니다." },
          { title: "플로랄 빌리지 & 유후인역", text: "영국 코츠월드(해리포터 촬영지)를 재현한 플로랄 빌리지는 사진 명소! 유후인역은 거장 이소자키 아라타가 설계했고 승강장 안에 실제 온천 족욕탕이 있는 이색 역입니다." }
        ]
      };
    }
    if (t.includes("다자이후 텐만구")) {
      return {
        summary: "📖 알고 보면 더 재밌는 다자이후 텐만구 이야기",
        facts: [
          { title: "학문의 신 & 전국 1만 2천 신사의 본산", text: "헤이안 시대 천재 학자 스가와라노 미치자네가 억울하게 좌천되어 생을 마감한 곳에 세워진 신사로, 입시·합격을 기원하는 일본 전국 텐만구의 총본산입니다." },
          { title: "황소 동상(고신규)을 만지면?", text: "미치자네의 시신을 실은 수레를 끌던 소가 갑자기 멈춰 움직이지 않은 자리가 바로 이곳! 소 머리를 쓰다듬으면 지혜가 생기고 아픈 부위를 만지면 낫는다는 전설이 있어요." },
          { title: "과거 · 현재 · 미래를 건너는 3개 다리", text: "연못 위 붉은 태고다리 3개는 각각 과거·현재·미래를 뜻합니다. 뒤를 돌아보지 않고 건너야 과거를 털고 미래로 나아간다는 재미있는 이야기가 전해져요." },
          { title: "지붕 위에 숲이 자라는 '2026 한정 가설 본전'", text: "현재 본전이 124년 만의 대보수 중이라, 세계적 건축가 후지모토 소우가 설계한 '지붕 위 숲' 가설 본전을 볼 수 있는 아주 특별한 시기입니다." },
          { title: "못 없이 지은 스타벅스 & 우메가에모찌", text: "참배길 스타벅스는 쿠마 겐고가 못을 하나도 쓰지 않고 나무 2,000개를 짜맞춰 지은 건축 명소! 매화떡(우메가에모찌)은 좌천된 미치자네에게 할머니가 매화가지에 떡을 꽂아 준 데서 유래했습니다." }
        ]
      };
    }
    if (t.includes("하카타역 일루미네이션")) {
      return {
        summary: "📖 알고 보면 더 재밌는 하카타 일루미네이션",
        facts: [
          { title: "80만 개 LED '빛의 거리 하카타'", text: "매년 11월~1월 초 하카타역 앞 광장을 약 80만 개의 전구로 수놓는 규슈 최대 겨울 일루미네이션입니다." },
          { title: "14.9m 심볼 트리 & 빛의 게이트", text: "크리스마스(12/25) 이후인 12/28은 마켓 인파가 빠져 오히려 훨씬 여유롭게 대형 트리와 푸른 은하수 터널 사진을 찍기 좋아요." }
        ]
      };
    }
    if (t.includes("치이카와 랜드")) {
      return {
        summary: "📖 알고 보면 더 재밌는 치이카와 랜드 포인트",
        facts: [
          { title: "규슈 유일 공식 상설 스토어", text: "'작고 귀여운 녀석(なんか小さくてかわいいやつ)'의 줄임말 치이카와! 귀여운 그림체와 달리 짠한 일상·우정 스토리로 어른 팬층이 탄탄합니다." },
          { title: "후쿠오카 지역 한정 굿즈 체크!", text: "하카타 명란젓·아마오우 딸기·돈코츠 라멘 콘셉트의 후쿠오카 한정 키링과 매장 입구 대형 캐릭터 포토존을 놓치지 마세요." }
        ]
      };
    }
    if (t.includes("텐진 지하상가")) {
      return {
        summary: "📖 알고 보면 더 재밌는 텐진 지하상가 이야기",
        facts: [
          { title: "19세기 유럽 거리를 옮겨 놓은 590m 지하도시", text: "1976년 개업한 규슈 최대 지하상가로, 돌바닥·아르누보 철제 장식·스테인드글라스 조명으로 꾸며져 일본에서 가장 아름다운 지하상가로 꼽힙니다." },
          { title: "추위 걱정 없는 백화점 직결 동선", text: "파르코·솔라리아·미츠코시·이와타야 백화점이 모두 지하로 연결되어 있어 겨울 바람을 피하며 부모님과 여유롭게 쉬고 쇼핑하기 딱 좋습니다." }
        ]
      };
    }
    if (t.includes("후쿠오카 타워")) {
      return {
        summary: "📖 알고 보면 더 재밌는 후쿠오카 타워 이야기",
        facts: [
          { title: "거울 8,000장의 '일본 최고 높이 해변 타워'", text: "높이 234m로 일본 해변 타워 중 가장 높습니다. 외벽 전체가 8,000장의 반투명 거울로 덮여 있어 별명이 '미러 세일(거울 돛)'이에요." },
          { title: "70초 만에 123m 전망대 & 12월 노을", text: "초속 4m 고속 엘리베이터로 단 70초 만에 도착! 12월 말 일몰(17:15경) 무렵 낮 바다→붉은 노을→반짝이는 야경까지 한 번에 감상하기 좋습니다." },
          { title: "바로 앞 이국적 인공 해변 모모치하마", text: "바다 위에 유럽풍 웨딩홀(마리존)이 떠 있는 모모치하마 해변은 타워 위에서 내려다볼 때 특히 예쁩니다." }
        ]
      };
    }
    if (t.includes("캐널시티")) {
      return {
        summary: "📖 알고 보면 더 재밌는 캐널시티 하카타 이야기",
        facts: [
          { title: "쇼핑몰 한가운데로 흐르는 180m 운하", text: "1996년 미국 건축가 존 저디가 '도시의 극장'을 콘셉트로 설계한 복합몰로, 건물 사이로 실제 인공 운하(Canal)가 흐르는 독특한 구조입니다." },
          { title: "무료 3D 프로젝션 매핑 & 음악 분수쇼", text: "매시 정각·30분마다 음악에 맞춰 분수가 춤추며, 해가 진 뒤에는 건물 벽면 전체를 스크린으로 쓰는 대형 3D 아쿠아 파노라마 쇼를 무료로 볼 수 있어요." }
        ]
      };
    }
    if (t.includes("나카스 리버크루즈")) {
      return {
        summary: "📖 알고 보면 더 재밌는 나카스 강 이야기",
        facts: [
          { title: "'후쿠오카'와 '하카타'를 나누던 역사적 강", text: "나카가와 강 서쪽은 무사(사무라이)의 도시 '후쿠오카', 동쪽은 상인의 도시 '하카타'였습니다. 두 도시 사이의 중주(모래섬)가 바로 '나카스(中洲)'예요!" },
          { title: "걷지 않고 즐기는 일본 최대 야타이 야경", text: "강변을 따라 늘어선 붉은 포장마차(야타이) 불빛과 캐널시티·하카타만 야경을 30분간 편히 앉아 감상할 수 있어 부모님 만족도가 높습니다." }
        ]
      };
    }
    if (t.includes("한큐 백화점") || t.includes("아뮤플라자")) {
      return {
        summary: "📖 알고 보면 더 재밌는 하카타역 쇼핑 팁",
        facts: [
          { title: "한 건물에서 끝나는 규슈 특산품 총집합", text: "JR 하카타 시티는 일본 최대급 역 복합 빌딩! 밖으로 나가지 않고 한큐 B1(아만베리·고급 디저트) → 데이토스 미야게몬 시장(토리몬·멘베이·카야노야)까지 원스톱으로 해결됩니다." },
          { title: "10시 오픈런 추천 포인트", text: "하카타 한큐 B1 한정 '아만베리' 딸기 과자는 오후에 품절이 잦아 10시 오픈 직후 먼저 들르시면 가장 좋습니다." }
        ]
      };
    }
    return null;
  }

  function renderScheduleRow(item, dayTagLabel = "", forceExpand = false, liveStatus = null, rowId = "") {
    const expandOpen = shouldExpandDetails(forceExpand || (liveStatus && (liveStatus.kind === "now" || liveStatus.kind === "next")));

    const restCardsHtml = item.restaurants && item.restaurants.length ? `
      <div class="restaurants-carousel-track" role="region" aria-label="추천 식당 캐러셀">
        ${item.restaurants.map(r => {
          const mapUrl = getRestaurantMapUrl(r);
          const waitInfo = getRestaurantWaitInfo(r.name);
          const media = getRestaurantMedia(r.name);
          const restIdx = restModalRegistry.push(r) - 1;
          const isConfirmed = !!r.confirmed || (r.badge && r.badge.includes("확정"));
          const isBackup = !!r.backup || (r.badge && r.badge.includes("백업"));
          const badgeCls = isConfirmed
            ? "badge-confirmed"
            : r.badge.includes("필수")
              ? "badge-required"
              : r.badge.includes("권장") || r.badge.includes("부분")
                ? "badge-recommended"
                : "badge-walkin";
          return `
            <div class="rest-card ${isConfirmed ? "rest-card-confirmed" : ""} ${isBackup ? "rest-card-backup" : ""}" data-rest-idx="${restIdx}" data-map-url="${escapeHtml(mapUrl)}" role="button" tabindex="0" title="${escapeHtml(r.name)} — 상세 정보 및 대표 리뷰 보기">
              ${media && media.photo ? `
                <div class="rest-photo-wrap" title="가게 상세 정보 · 메뉴 설명 · 리뷰 보기">
                  <img src="${escapeHtml(media.photo)}" alt="${escapeHtml(r.name + " 대표 메뉴")}" loading="lazy" referrerpolicy="no-referrer" onerror="this.closest('.rest-photo-wrap').style.display='none'" />
                  ${isConfirmed ? `<span class="rest-photo-ribbon confirmed">${escapeHtml(r.confirmedBadge || "✓ 예약 확정")}</span>` : ""}
                  ${!isConfirmed && isBackup ? `<span class="rest-photo-ribbon backup">백업 후보</span>` : ""}
                </div>
              ` : ""}
              <div class="rest-top">
                <span class="rest-name">${escapeHtml(r.name)}</span>
                <span class="rest-badge ${badgeCls}">${escapeHtml(r.badge)}</span>
              </div>
              <div class="rest-menu">${escapeHtml(r.menu)}</div>
              ${media && media.priceLabel ? `
                <div class="rest-price mono-num">
                  <strong>💴 ${escapeHtml(media.priceLabel)}</strong>
                  <span>(약 ${formatKRW(media.priceJpy)})</span>
                </div>
              ` : ""}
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
              <div class="rest-map-btn rest-card-actions">
                <button type="button" class="rest-detail-trigger" data-rest-idx="${restIdx}">💬 상세 · 리뷰</button>
                <button type="button" class="rest-copy-cta copy-map-btn" data-copy-addr="${escapeHtml(extractMapCopyQuery(mapUrl, r.name))}" title="구글 지도에 붙여넣을 주소 복사">📋 주소 복사</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    ` : "";

    const restHtml = item.restaurants && item.restaurants.length ? `
      <div class="restaurants-carousel-section">
        <div class="restaurants-carousel-head">
          <span class="restaurants-carousel-title">🍽️ ${escapeHtml(item.restaurantsLabel || "추천 식당 후보")} <em>(${item.restaurants.length}곳 · 옆으로 넘기기)</em></span>
          ${item.restaurants.length > 1 ? `
            <div class="carousel-nav-btns">
              <button type="button" class="carousel-nav-btn" data-carousel-dir="-1" aria-label="이전 식당">‹</button>
              <button type="button" class="carousel-nav-btn" data-carousel-dir="1" aria-label="다음 식당">›</button>
            </div>
          ` : ""}
        </div>
        ${restCardsHtml}
      </div>
    ` : "";

    const existingLinks = item.links || [];
    const autoMapLinks = getPlaceMapLinks(item).filter(
      ml => !existingLinks.some(el => el.url === ml.url)
    );
    const allLinks = [
      ...autoMapLinks.map(l => ({ ...l, isMap: true })),
      ...existingLinks.map(l => ({ ...l, isMap: isMapUrl(l.url) }))
    ];

    const qrBtnsHtml = item.qrImages && item.qrImages.length ? item.qrImages.map(qr => {
      const qrIdx = (window.__qrRegistry = window.__qrRegistry || []).push(qr) - 1;
      return `<button type="button" class="cta-link qr-view-btn" data-qr-idx="${qrIdx}">${escapeHtml(qr.label)}</button>`;
    }).join("") : "";

    const linksHtml = (qrBtnsHtml || allLinks.length) ? `
      <div class="action-links">
        ${qrBtnsHtml}
        ${allLinks.map(l => {
          if (l.isMap) {
            const addr = extractMapCopyQuery(l.url, l.label);
            return `<button type="button" class="map-pill-link copy-map-btn" data-copy-addr="${escapeHtml(addr)}" title="클릭 시 구글 지도 검색용 주소 복사: ${escapeHtml(addr)}">📋 ${escapeHtml(formatCopyMapLabel(l.label))}</button>`;
          }
          return `<a class="cta-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`;
        }).join("")}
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

    const spotGuide = getSpotGuide(item);
    const guideHtml = spotGuide ? `
      <details class="detail-accordion spot-guide-accordion" ${expandOpen ? "open" : ""}>
        <summary>${escapeHtml(spotGuide.summary)} (${spotGuide.facts.length})</summary>
        <div class="detail-accordion-body">
          <div class="spot-guide-list">
            ${spotGuide.facts.map(f => `
              <div class="spot-guide-item">
                <strong class="spot-guide-title">✦ ${escapeHtml(f.title)}</strong>
                <p class="spot-guide-text">${escapeHtml(f.text)}</p>
              </div>
            `).join("")}
          </div>
        </div>
      </details>
    ` : "";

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
          ${guideHtml}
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
      <h2 class="section-title">💱 현지 예상 지출 &amp; 환전 가이드 <span class="info-tag">첫날 호텔비 제외 · 성인 3명</span></h2>
      <div class="budget-panel" style="margin-bottom:12px;">
        <div class="fx-bar" style="margin-bottom:0;">
          <label class="fx-input-group">
            <span>적용 환율: ¥1 =</span>
            <input id="fxRateInput" type="number" step="0.01" min="1" max="50" value="${state.fxRate}" />
            <span>원</span>
            ${state.fxLiveDate ? `<span class="info-tag" style="margin-left:4px;">실시간 ${escapeHtml(state.fxLiveDate)}</span>` : ""}
          </label>
          <div class="fx-summary">
            <span>표준 합계: <strong class="mono-num">¥176,600</strong> (<span class="mono-num fx-cell" data-jpy="176600">${formatKRW(176600)}</span>)</span>
            <span>1인 (÷3): <strong class="mono-num">¥58,867</strong> (<span class="mono-num fx-cell" data-jpy="58867">${formatKRW(58867)}</span>)</span>
          </div>
        </div>
      </div>

      <div class="fx-guide-grid">
        <div class="fx-guide-card cash">
          <div class="fx-guide-top">
            <span class="fx-guide-pill cash">현금 환전</span>
            <strong class="mono-num">¥40,000 ~ ¥50,000</strong>
          </div>
          <div class="fx-guide-krw mono-num">
            기준 ¥45,000 ≈ <strong class="fx-cell" data-jpy="45000">${formatKRW(45000)}</strong>
          </div>
          <p class="fx-guide-desc">지옥온천 쿠폰가(¥6,600), 벳푸 온천세(¥1,500), 유후인·다자이후 간식, 코인락커, 일부 현금 위주 식당(카메쇼·다이치노 우동 등) · <strong>1,000엔권 15~20장 섞기 추천!</strong></p>
        </div>
        <div class="fx-guide-card card">
          <div class="fx-guide-top">
            <span class="fx-guide-pill card">트래블카드 충전</span>
            <strong class="mono-num">¥110,000 ~ ¥150,000</strong>
          </div>
          <div class="fx-guide-krw mono-num">
            기준 ¥130,000 ≈ <strong class="fx-cell" data-jpy="130000">${formatKRW(130000)}</strong>
          </div>
          <p class="fx-guide-desc">대부분 식당·택시(Uber/GO)·백화점·편의점·후쿠오카 타워·공항 면세점 카드 결제 · 부족하면 현지에서 앱으로 즉시 추가 충전</p>
        </div>
      </div>

      <div class="budget-panel" style="margin-top:12px;">
        <div class="table-wrap">
          <table class="cost-table">
            <thead>
              <tr>
                <th>항목</th>
                <th>세부 내역 (성인 3명 · 4박 5일)</th>
                <th class="num">예상 범위 (JPY)</th>
                <th class="num">표준 원화 환산</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>교통 · 락커</strong></td>
                <td style="font-size:0.82rem;color:var(--text-secondary);">벳푸↔유후인 버스(¥7,200) + 다자이후 버스(¥4,800) + 시내·공항 택시 6~7회(¥11,000~¥14,000) + 코인락커(¥2,800)</td>
                <td class="num mono-num">¥25,000 ~ ¥29,000</td>
                <td class="num mono-num fx-cell" data-jpy="27000">${formatKRW(27000)}</td>
              </tr>
              <tr>
                <td><strong>입장료 · 온천세</strong></td>
                <td style="font-size:0.82rem;color:var(--text-secondary);">지옥온천 쿠폰가(¥6,600) + 벳푸 온천세 2박(¥1,500) + 후쿠오카 타워(¥3,000) + 나카스 크루즈(¥4,500) + 족욕 등(¥1,000)</td>
                <td class="num mono-num">¥16,600</td>
                <td class="num mono-num fx-cell" data-jpy="16600">${formatKRW(16600)}</td>
              </tr>
              <tr>
                <td><strong>식사 · 카페 · 편의점</strong></td>
                <td style="font-size:0.82rem;color:var(--text-secondary);">1~5일차 점심·저녁·간단 조식 + 유후인·텐진 카페 + 편의점 야식 (일정 내 실제 식당 가격 기준)</td>
                <td class="num mono-num">¥85,000 ~ ¥110,000</td>
                <td class="num mono-num fx-cell" data-jpy="98000">${formatKRW(98000)}</td>
              </tr>
              <tr>
                <td><strong>쇼핑 · 기념품</strong></td>
                <td style="font-size:0.82rem;color:var(--text-secondary);">치이카와 랜드 + 하카타 한큐·데이토스 특산품 + 공항 면세점 (개인차 큼)</td>
                <td class="num mono-num">¥25,000 ~ ¥50,000</td>
                <td class="num mono-num fx-cell" data-jpy="35000">${formatKRW(35000)}</td>
              </tr>
              <tr class="total-row">
                <td colspan="2">현지 예상 지출 합계 (첫날 호텔비 제외 · 표준 ¥176,600 기준 / 1인 약 ¥58,900)</td>
                <td class="num mono-num">¥152,000 ~ ¥205,000</td>
                <td class="num mono-num fx-cell" data-jpy="176600">${formatKRW(176600)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="fx-guide-footnote">※ 1일차 오니야마 호텔 가이세키 석식(3인 약 ¥25,000~¥30,000) 또는 호텔 조식(3인 ¥9,900) 추가 시 식비에 약 +¥15,000~¥25,000 별도 반영하세요.</div>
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

  function renderSouvenirsView() {
    const totalItems = SOUVENIR_DATA.reduce((sum, c) => sum + c.items.length, 0);
    const boughtCount = SOUVENIR_DATA.reduce(
      (sum, c) => sum + c.items.filter(i => state.souvenirChecks[i.id]).length,
      0
    );

    const filters = [
      { id: "all", label: `전체 (${totalItems})` },
      ...SOUVENIR_DATA.map(c => ({ id: c.catId, label: `${c.catName.split(" (")[0]} (${c.items.length})` })),
      { id: "bought", label: `구매 완료 (${boughtCount})` }
    ];

    const groups = SOUVENIR_DATA
      .filter(c => state.souvenirFilter === "all" || state.souvenirFilter === "bought" || c.catId === state.souvenirFilter)
      .map(c => ({
        ...c,
        items: state.souvenirFilter === "bought"
          ? c.items.filter(i => state.souvenirChecks[i.id])
          : c.items
      }))
      .filter(c => c.items.length > 0);

    return `
      <div class="konbini-header-card">
        <div class="progress-row" style="margin-bottom:8px;">
          <div>
            <strong style="font-size:1.05rem;">🎁 후쿠오카 · 규슈 특산품 & 기념품</strong>
            <span class="mono-num" style="color:var(--text-muted);font-size:0.84rem;margin-left:8px;">구매 체크 ${boughtCount} / ${totalItems}</span>
          </div>
          ${boughtCount > 0 ? `<button type="button" id="resetSouvenirChecks" class="copy-btn">초기화</button>` : ""}
        </div>
        <div class="konbini-filter-row">
          <div class="filter-bar" style="margin:0;">
            ${filters.map(f => `
              <button type="button" class="filter-chip ${state.souvenirFilter === f.id ? "active" : ""}" data-sv-filter="${f.id}">
                ${f.label}
              </button>
            `).join("")}
          </div>
          <span class="konbini-rate-note">세금 포함 예상가 · 현재 환율(¥1=${state.fxRate}원) 기준 원화 병기 · 5일차 하카타역/공항 쇼핑 참고</span>
        </div>
      </div>

      <div class="konbini-brands">
        ${groups.length ? groups.map(group => `
          <section class="konbini-brand-section">
            <div class="konbini-brand-head" style="--brand-color:${group.catColor}">
              <span class="konbini-brand-pill">${group.catEn}</span>
              <h3>${escapeHtml(group.catName)}</h3>
            </div>
            <div class="konbini-grid">
              ${group.items.map(item => {
                const bought = !!state.souvenirChecks[item.id];
                return `
                  <article class="konbini-card ${bought ? "tried" : ""}">
                    <div class="konbini-img-wrap" data-photo-url="${escapeHtml(item.photo)}" data-photo-caption="${escapeHtml(item.name + " (" + item.priceLabel + ") · " + item.where)}" data-photo-map="">
                      <img src="${escapeHtml(item.photo)}" alt="${escapeHtml(item.name)}" loading="lazy" referrerpolicy="no-referrer" />
                      <span class="konbini-tag">${escapeHtml(item.tag)}</span>
                    </div>
                    <div class="konbini-body">
                      <div class="konbini-title-row">
                        <div>
                          <h4 class="konbini-name">${escapeHtml(item.name)}</h4>
                          <div class="konbini-jp">${escapeHtml(item.jpName)}</div>
                        </div>
                        <label class="konbini-chk-label" title="구매 완료 체크">
                          <input type="checkbox" class="konbini-chk" data-sv-chk="${item.id}" ${bought ? "checked" : ""} />
                          <span>${bought ? "구매" : "체크"}</span>
                        </label>
                      </div>
                      <div class="konbini-price mono-num">
                        <strong>${escapeHtml(item.priceLabel)}</strong>
                        <span>(${formatKRW(item.priceJpy)})</span>
                      </div>
                      <div class="souvenir-where">📍 ${escapeHtml(item.where)}</div>
                      <p class="konbini-tip">${escapeHtml(item.tip)}</p>
                    </div>
                  </article>
                `;
              }).join("")}
            </div>
          </section>
        `).join("") : `<div class="empty-state">아직 구매 체크한 기념품이 없습니다.</div>`}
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

    main.querySelectorAll("[data-sv-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.souvenirFilter = btn.dataset.svFilter;
        render();
      });
    });

    main.querySelectorAll("[data-sv-chk]").forEach(box => {
      box.addEventListener("change", () => {
        state.souvenirChecks[box.dataset.svChk] = box.checked;
        localStorage.setItem(STORAGE_KEYS.souvenirChecks, JSON.stringify(state.souvenirChecks));
        render();
      });
    });

    const resetSouvenirBtn = document.getElementById("resetSouvenirChecks");
    if (resetSouvenirBtn) {
      resetSouvenirBtn.addEventListener("click", () => {
        state.souvenirChecks = {};
        localStorage.setItem(STORAGE_KEYS.souvenirChecks, JSON.stringify(state.souvenirChecks));
        showToast("기념품 구매 체크를 초기화했습니다.");
        render();
      });
    }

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

    main.querySelectorAll(".carousel-nav-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const section = btn.closest(".restaurants-carousel-section");
        const track = section && section.querySelector(".restaurants-carousel-track");
        if (!track) return;
        const dir = parseInt(btn.dataset.carouselDir, 10) || 1;
        track.scrollBy({ left: dir * 285, behavior: "smooth" });
      });
    });

    main.querySelectorAll(".rest-card[data-rest-idx]").forEach(card => {
      const openModal = () => {
        const idx = parseInt(card.dataset.restIdx, 10);
        const restObj = restModalRegistry[idx];
        if (restObj) openRestaurantModal(restObj);
      };
      card.addEventListener("click", (e) => {
        if (e.target.closest("a, .copy-map-btn")) return;
        openModal();
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal();
        }
      });
    });

    main.querySelectorAll(".qr-view-btn[data-qr-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.qrIdx, 10);
        const qr = (window.__qrRegistry || [])[idx];
        if (qr) openPhotoLightbox(qr.dataUrl, qr.title || qr.label, "", true);
      });
    });

    main.querySelectorAll(".copy-map-btn[data-copy-addr]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        triggerMapCopy(btn, btn.dataset.copyAddr);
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
    restModalRegistry = [];
    renderTabs();
    updateMobileBottomNav();
    const main = document.getElementById("mainContent");

    if (state.searchQuery.trim()) {
      main.innerHTML = renderSearchResults(state.searchQuery);
    } else if (state.activeTab === "reservations") {
      main.innerHTML = renderReservationsView();
    } else if (state.activeTab === "convenience") {
      main.innerHTML = renderConvenienceView();
    } else if (state.activeTab === "souvenirs") {
      main.innerHTML = renderSouvenirsView();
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
    rememberTabForSection(state.activeTab);

    const perPersonJPY = Math.round(DATA.costs.confirmedTotal / DATA.meta.travelerCount);
    document.title = `${DATA.meta.title} 4박 5일 가이드`;
    document.getElementById("heroTitle").textContent = DATA.meta.title;
    document.getElementById("heroSubtitle").textContent =
      `${DATA.meta.dateRange} · ${DATA.meta.travelers}`;
    document.getElementById("footerTitle").textContent = `${DATA.meta.title} 4박 5일 포켓 가이드`;
    document.getElementById("sheetLink").href = DATA.meta.sheetUrl;

    document.getElementById("lockScreen").classList.add("hidden");
    document.getElementById("appShell").classList.remove("hidden");

    updateDDay();
    updateChecklistSummary();
    fetchKyushuWeather();
    fetchLiveFxRate();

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
          const nextTab = target === "itinerary"
            ? (state.lastDayTab || "day1")
            : target === "shopping"
              ? (state.lastShoppingTab || "convenience")
              : target === "prep"
                ? (state.lastPrepTab || "packing")
                : target;
          switchToTab(nextTab);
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
