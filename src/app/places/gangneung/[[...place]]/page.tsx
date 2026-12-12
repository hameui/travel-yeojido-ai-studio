import Link from "next/link";
import styles from "./page.module.css";
import { notFound } from "next/navigation";

const guides = {
  gyeongpodae: {
    title: "경포대", subtitle: "호수와 누각이 어우러진 강릉의 풍경",
    address: "강원특별자치도 강릉시 경포로 365",
    mapQuery: "강릉 경포대", sourceUrl: "https://www.kogl.or.kr/recommend/recommendDivView.do?division=img&recommendIdx=42946",
    firstPart: "강릉 여행의 첫 번째 이야기는 경포대에서 시작해 보겠습니다. 이곳은 경포호 북쪽 언덕에 자리한 누각으로, 고려시대인 1326년에 처음 세워졌습니다. 이후 현재의 자리로 옮겨졌고 여러 차례 보수를 거치며 오늘날의 모습을 갖추었지요.",
    secondPart: "누각에 올라 주변을 바라보면 소나무 숲과 경포호가 어우러진 풍경이 펼쳐집니다. 특히 달빛이 호수에 비치는 밤에는 옛 선비들이 이곳에서 시를 읊고 풍류를 즐겼던 이유를 짐작할 수 있습니다. 서두르지 말고 잠시 머물러 강릉의 아름다움을 눈에 담아 보세요.",
    sourceNote: "대표사진 후보는 국가유산청 제공 「강릉 경포대_28」(2022)입니다. 공공누리 제1유형 조건과 출처 표시를 확인한 뒤 등록해야 합니다."
  },
  ojukheon: {
    title: "오죽헌", subtitle: "검은 대나무 곁에 남겨진 두 사람의 이야기",
    address: "강원특별자치도 강릉시 율곡로3139번길 24",
    mapQuery: "강릉 오죽헌", sourceUrl: "https://www.gn.go.kr/museum/",
    firstPart: "강릉의 두 번째 이야기는 오죽헌에서 이어집니다. 이곳은 신사임당과 율곡 이이가 태어난 유서 깊은 집입니다. 건물 뒤뜰에 줄기가 검은 대나무가 자라 ‘오죽헌’이라는 이름이 붙었다고 전해집니다. 오래된 집 한 채가 한 시대의 인물과 삶을 함께 품고 있는 곳이지요.",
    secondPart: "경내에서는 율곡 이이가 태어난 몽룡실을 비롯해 문성사와 어제각, 율곡기념관 등을 차례로 둘러볼 수 있습니다. 소박한 건물과 마당을 천천히 걷다 보면 책 속에서 만났던 신사임당과 율곡 이이가 조금 더 가까운 인물처럼 느껴집니다. 강릉의 역사와 사람을 만나고 싶다면 시간을 넉넉히 두고 둘러보세요.",
    sourceNote: "장소·역사 정보는 국가유산청 및 강릉시 오죽헌·시립박물관 자료를 바탕으로 작성했습니다. 사진은 공식 자료의 개별 이용 조건을 확인한 뒤 등록합니다."
  },
  gangmun: {
    title: "강문해변", subtitle: "바다와 다리가 이어 주는 작은 해안 산책",
    address: "강원특별자치도 강릉시 창해로 352",
    mapQuery: "강릉 강문해변", sourceUrl: "https://korean.visitkorea.or.kr/",
    firstPart: "세 번째로 만날 곳은 강문해변입니다. 경포해변 남쪽에 이어지는 이곳은 넓은 백사장과 맑은 동해 바다, 해안 산책로가 어우러진 해변입니다. 바다 쪽으로 걸어가면 강문솟대다리가 시선을 끌고, 다리 주변에는 바다를 배경으로 사진을 남기기 좋은 풍경이 펼쳐집니다.",
    secondPart: "강문해변은 파도 소리를 들으며 천천히 걷기 좋은 곳입니다. 해변을 따라 걷다가 솟대다리 위에서 수평선을 바라보고, 바람이 잠잠해지면 모래사장 가까이에 앉아 잠시 쉬어 보세요. 화려한 일정보다 바다와 마주하는 여유가 여행의 기억으로 남는 곳입니다.",
    sourceNote: "주소와 장소 안내는 한국관광공사 및 강릉시 관광 자료를 기준으로 정리했습니다. 해변은 계절과 기상에 따라 안전·이용 안내가 달라질 수 있습니다."
  },
  aquarium: {
    title: "경포아쿠아리움", subtitle: "동해의 생명과 세계의 물속 풍경을 만나는 곳",
    address: "강원특별자치도 강릉시 난설헌로 131",
    mapQuery: "강릉 경포아쿠아리움", sourceUrl: "https://www.gpaquarium.co.kr/",
    firstPart: "네 번째 목적지는 경포호 가까이에 자리한 경포아쿠아리움입니다. 바닷속 생물을 가까이에서 관찰할 수 있는 실내 전시 공간으로, 날씨가 좋지 않은 날에도 여유롭게 둘러보기 좋습니다. 다양한 수조를 따라 이동하다 보면 평소 쉽게 보기 어려운 수중 생물들의 움직임을 만날 수 있습니다.",
    secondPart: "수조 앞에서는 서두르지 말고 생물들의 움직임을 잠시 지켜보세요. 아이들과 함께라면 생김새와 습성을 이야기하며 관람하는 재미도 있습니다. 관람 시간과 체험 프로그램, 입장 요금은 시기별로 바뀔 수 있으니 방문 전 공식 홈페이지에서 확인하는 것이 좋습니다.",
    sourceNote: "주소는 강릉시 난설헌로 131입니다. 운영시간·요금 및 전시 내용은 방문 전 경포아쿠아리움 공식 홈페이지에서 확인하세요."
  },
  jeongdongjin: {
    title: "정동진역", subtitle: "기차가 바다 곁에 닿는 동해의 역",
    address: "강원특별자치도 강릉시 강동면 정동역길 17",
    mapQuery: "강릉 정동진역", sourceUrl: "https://www.kric.go.kr/jsp/board/portal/sub05/est/estation_BasicDetail.jsp?q_station=A030280549&q_stationNm=%EC%A0%95%EB%8F%99%EC%A7%84%EC%97%AD",
    firstPart: "다섯 번째 이야기는 바다와 가장 가까운 역으로 널리 알려진 정동진역에서 시작합니다. 강릉시 강동면 정동진리에 있는 이 역은 1962년 문을 열었습니다. 서울 광화문을 기준으로 정동쪽에 자리한다는 뜻에서 마을과 역의 이름이 정동진이 되었다고 전해집니다.",
    secondPart: "역에서 바다 쪽으로 시선을 돌리면 철길과 푸른 동해가 한 장면에 들어옵니다. 드라마 ‘모래시계’를 계기로 전국에 알려진 뒤 해돋이 명소로 사랑받아 왔지요. 열차 운행 시간은 날짜에 따라 달라지므로 출발 전 시간표를 확인하고, 역 주변 해변과 산책길도 함께 둘러보세요.",
    sourceNote: "역 주소와 연혁은 철도산업정보센터의 정동진역 기본정보를 참고했습니다. 열차 시간표와 운행 여부는 코레일에서 별도로 확인해야 합니다."
  },
  haslla: {
    title: "하슬라아트월드", subtitle: "바다를 향해 열린 예술 정원",
    address: "강원특별자치도 강릉시 강동면 율곡로 1441",
    mapQuery: "강릉 하슬라아트월드", sourceUrl: "https://www.haslla.kr/",
    firstPart: "여섯 번째 장소는 정동진 가까운 바닷가 언덕에 자리한 하슬라아트월드입니다. 실내 전시 공간과 야외 조각공원, 바다 전망이 한데 어우러진 복합 예술 공간이지요. 작품을 감상하는 동안 창밖으로 동해가 펼쳐지고, 자연과 예술이 서로를 배경으로 삼는 독특한 장면을 만날 수 있습니다.",
    secondPart: "야외 정원을 천천히 걸으면 바람과 바다, 조각 작품이 계절마다 다른 표정을 보여 줍니다. 실내 전시와 야외 공간을 함께 둘러보려면 여유 있는 시간을 잡는 편이 좋습니다. 전시 구성과 관람 동선, 입장 요금은 변경될 수 있으니 방문 전 공식 안내를 확인해 주세요.",
    sourceNote: "주소와 전시 공간 소개를 바탕으로 작성했습니다. 전시·운영시간·요금은 하슬라아트월드 공식 홈페이지에서 확인하세요."
  },
  anbandegi: {
    title: "안반데기", subtitle: "높은 산등성이에 펼쳐진 고랭지 마을",
    address: "강원특별자치도 강릉시 왕산면 안반데기길 428",
    mapQuery: "강릉 안반데기", sourceUrl: "https://www.gn.go.kr/tour/",
    firstPart: "일곱 번째 목적지는 해발 약 1,100미터에 자리한 안반데기입니다. ‘안반’은 떡메를 칠 때 쓰는 넓고 오목한 받침판을, ‘데기’는 평평한 땅을 가리키는 말로 알려져 있습니다. 산비탈을 개간해 만든 고랭지 밭이 능선을 따라 이어져, 마을의 이름처럼 넓고 평평한 풍경을 보여 줍니다.",
    secondPart: "이곳에서는 계절에 따라 배추밭과 초지, 산 능선의 색이 달라집니다. 구름이 낮게 흐르는 날에는 산과 하늘의 경계가 희미해지고, 맑은 밤에는 별을 관찰하려는 사람들이 찾기도 합니다. 산길과 날씨의 영향을 크게 받는 곳이므로 차량 운행과 방문 전 기상 상황을 꼭 확인하세요.",
    sourceNote: "마을의 지명 유래와 고랭지 개간 이야기는 농촌진흥청 자료를 참고했습니다. 주소는 강릉시 왕산면 안반데기길 428이며, 기상·도로 상황을 확인한 뒤 방문하세요."
  },
  jumunjin: {
    title: "주문진수산시장", subtitle: "동해의 바다와 사람 냄새가 모이는 시장",
    address: "강원특별자치도 강릉시 주문진읍 시장길 38",
    mapQuery: "강릉 주문진수산시장", sourceUrl: "https://www.gn.go.kr/tour/",
    firstPart: "여덟 번째 장소는 주문진항 가까이에 자리한 주문진수산시장입니다. 동해에서 들어온 수산물과 활기찬 상인들의 목소리가 어우러져 항구 도시의 일상을 가까이에서 느낄 수 있는 곳이지요. 계절과 어획 상황에 따라 시장에 진열되는 생선과 해산물의 종류도 달라집니다.",
    secondPart: "시장 안을 천천히 걸으며 그날 들어온 수산물을 구경하고, 상인에게 제철 해산물 이야기를 들어 보세요. 주변 항구와 방파제까지 함께 둘러보면 주문진의 바다 풍경도 만날 수 있습니다. 점포마다 영업시간과 판매 품목이 다르므로 방문 목적에 맞춰 현장에서 확인하는 것이 좋습니다.",
    sourceNote: "시장 위치는 주문진항 인근의 주문진수산시장으로 안내합니다. 시장 내 점포별 영업시간과 취급 품목은 다를 수 있습니다."
  },
  jungang: {
    title: "강릉중앙시장", subtitle: "강릉 사람들의 일상이 모이는 도심 시장",
    address: "강원특별자치도 강릉시 금성로 21",
    mapQuery: "강릉중앙시장", sourceUrl: "https://www.gn.go.kr/tour/",
    firstPart: "아홉 번째 목적지는 강릉 도심의 강릉중앙시장입니다. 오래도록 지역 주민의 장보기와 먹거리를 책임져 온 전통시장으로, 골목마다 농수산물과 생활용품, 지역 음식 가게가 이어집니다. 관광객에게는 강릉의 맛을 만나는 장소이면서, 주민들의 생활 풍경을 엿볼 수 있는 공간이기도 합니다.",
    secondPart: "시장 골목을 걸을 때는 유명한 먹거리만 찾기보다 좌판과 가게의 풍경도 함께 살펴보세요. 상인들의 손길과 오가는 사람들의 표정 속에서 도시의 일상이 전해집니다. 주말이나 휴일에는 붐빌 수 있으니 여유를 두고 둘러보고, 주차와 점포 운영 여부는 현장 안내를 확인해 주세요.",
    sourceNote: "주소는 강릉시 금성로 21입니다. 점포별 운영시간과 주차 안내는 강릉중앙시장 및 강릉시 공식 안내를 방문 전에 확인하세요."
  },
  badabuchae: {
    title: "정동심곡 바다부채길", subtitle: "오랜 지각의 시간이 드러난 해안 산책로",
    address: "강원특별자치도 강릉시 강동면 심곡리 114-3 (심곡매표소)",
    mapQuery: "정동심곡 바다부채길 심곡매표소", sourceUrl: "https://gtdc.or.kr/pub/searoad.do",
    firstPart: "열 번째 장소는 정동진과 심곡항 사이 해안선을 따라 조성된 정동심곡 바다부채길입니다. 이 길은 바다를 향해 부채를 펼친 듯한 지형에서 이름을 얻었습니다. 약 200만 년 전에서 250만 년 전 사이의 지각 변동 흔적을 살필 수 있는 해안단구가 이어져, 바다 풍경과 지질의 시간을 함께 만나는 탐방로입니다.",
    secondPart: "길을 따라가면 푸른 바다와 기암괴석, 바위 절벽이 번갈아 나타납니다. 전체 탐방로는 약 3.01킬로미터로, 바다 가까이에서 자연의 힘을 느끼며 걷는 코스입니다. 기상특보가 있으면 입장이 통제될 수 있고 코스 안에는 화장실이 없으므로 출발 전 공식 홈페이지에서 개방 여부와 이용 안내를 확인하세요.",
    sourceNote: "강릉관광개발공사 공식 안내 기준 약 3.01km 탐방로입니다. 심곡매표소 주소는 강릉시 강동면 심곡리 114-3이며, 기상 상황에 따라 통제될 수 있습니다."
  },
  arte: {
    title: "아르떼뮤지엄 강릉", subtitle: "빛과 소리로 다시 만나는 강원의 자연",
    address: "강원특별자치도 강릉시 난설헌로 131",
    mapQuery: "아르떼뮤지엄 강릉", sourceUrl: "https://kr.artemuseum.com/gangneung",
    firstPart: "열한 번째 목적지는 경포호 인근의 아르떼뮤지엄 강릉입니다. ‘밸리’를 주제로 강원과 강릉의 자연을 미디어아트로 풀어낸 몰입형 전시 공간이지요. 넓은 실내 공간에 펼쳐지는 영상과 음악, 향기가 어우러져 실제 자연 속에 들어온 듯한 감각을 전합니다.",
    secondPart: "전시실마다 빛과 소리의 분위기가 달라 천천히 걸으며 장면이 바뀌는 순간을 즐기기 좋습니다. 작품 앞에서 잠시 멈춰 서서 영상의 움직임과 음악을 함께 느껴 보세요. 운영시간과 입장 요금, 전시 구성은 바뀔 수 있으니 방문 전 공식 홈페이지에서 최신 내용을 확인하시기 바랍니다.",
    sourceNote: "전시 주제와 주소는 아르떼뮤지엄 공식 홈페이지 및 한국관광공사 안내를 참고했습니다. 운영시간은 공식 안내 기준으로 방문 전 재확인하세요."
  },
  solhyang: {
    title: "강릉솔향수목원", subtitle: "금강소나무 숲길에서 만나는 깊은 쉼",
    address: "강원특별자치도 강릉시 구정면 수목원길 156",
    mapQuery: "강릉솔향수목원", sourceUrl: "https://www.gn.go.kr/solhyang/index.do",
    firstPart: "마지막 열두 번째 장소는 강릉솔향수목원입니다. 칠성산 자락 용소골에 자리한 이 수목원은 금강소나무 숲과 계곡, 여러 테마 정원이 어우러진 공간입니다. 숲 생태관찰로와 솔숲광장, 야생화 전시원 등을 따라 걸으면 계절마다 달라지는 나무와 꽃의 모습을 만날 수 있습니다.",
    secondPart: "대표 산책길인 천년숨결 치유의 길을 천천히 걸으며 솔향기와 계곡 물소리에 귀를 기울여 보세요. 낮에는 숲의 결을 살피고, 야간 개장 시간에는 조명으로 달라진 숲의 분위기도 경험할 수 있습니다. 휴원일과 야간 운영 시간은 계절과 공휴일에 따라 달라질 수 있으니 출발 전 수목원 홈페이지를 확인하세요.",
    sourceNote: "주소와 수목원 구성은 한국관광공사 및 강릉시 공식 자료를 참고했습니다. 월요일 휴원과 계절별 주·야간 관람시간을 방문 전에 확인하세요."
  }
} as const;

const order = [
  "gyeongpodae", "ojukheon", "gangmun", "aquarium", "jeongdongjin", "haslla",
  "anbandegi", "jumunjin", "jungang", "badabuchae", "arte", "solhyang"
] as const;

function PhotoPending({ label, sourceUrl, imageUrl, credit, licenseUrl }: { label: string; sourceUrl: string; imageUrl?: string; credit?: string; licenseUrl?: string }) {
  if (imageUrl) {
    return (
      <figure style={{ margin: 0 }}>
        <img src={imageUrl} alt={label} loading="eager" referrerPolicy="no-referrer" decoding="async" style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", border: "1px solid #d9d9cf", background: "#e7e6de" }} />
        <figcaption style={{ padding: "9px 2px", fontSize: 10, lineHeight: 1.7, color: "#85867e" }}>
          {credit} · <a href={sourceUrl} target="_blank" rel="noreferrer" style={{ color: "#657c69", textDecoration: "underline" }}>원본 및 이용 조건</a> · <a href={licenseUrl} target="_blank" rel="noreferrer" style={{ color: "#657c69", textDecoration: "underline" }}>라이선스</a>
        </figcaption>
      </figure>
    );
  }
  return (
    <div className={styles.photoPending} role="img" aria-label={`${label} 사진 준비 중`}>
      <span className={styles.photoMark} aria-hidden="true">✳</span>
      <strong>{label}</strong>
      <span>이용 조건을 확인한 사진을 이 자리에 넣겠습니다.</span>
      <a href={sourceUrl} target="_blank" rel="noreferrer">사진 출처 및 이용 조건 확인 ↗</a>
    </div>
  );
}

export function generateStaticParams() {
  return order.map((place) => ({ place: [place] }));
}

export default async function GangneungGuidePage({
  params,
}: {
  params: Promise<{ place?: string[] }>;
}) {
  const { place } = await params;
  const slug = place?.[0] ?? "gyeongpodae";
  if (place && place.length > 1) notFound();
  if (!(order as readonly string[]).includes(slug)) notFound();

  const guide = guides[slug as keyof typeof guides];
  const index = order.indexOf(slug as (typeof order)[number]);
  const previous = index > 0 ? order[index - 1] : null;
  const next = index < order.length - 1 ? order[index + 1] : null;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(guide.mapQuery)}`;

  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.topbar}>
          <Link className="brand" href="/">
            <span className="brand-mark" aria-hidden="true"><span /></span>
            <span className="brand-copy"><strong>여행여지도</strong><small>TRAVEL YEOJIDO</small></span>
          </Link>
          <Link className={styles.back} href="/">← 전국 여행지도</Link>
        </header>

        <article className={styles.article}>
          <p className={styles.kicker}>GANGNEUNG · TRAVEL GUIDE {String(index + 1).padStart(2, "0")} / 12</p>
          <h1>{guide.title}</h1>
          <p className={styles.subtitle}>{guide.subtitle}</p>

          <PhotoPending label={`${guide.title} 대표 전경`} sourceUrl={guide.sourceUrl} imageUrl={slug === "gyeongpodae" ? "https://upload.wikimedia.org/wikipedia/commons/b/ba/Gyeongpodae_Pavilion_Gangneung.JPG" : undefined} credit={slug === "gyeongpodae" ? "사진: Scroozle, Wikimedia Commons, CC BY-SA 3.0" : undefined} licenseUrl={slug === "gyeongpodae" ? "https://creativecommons.org/licenses/by-sa/3.0/" : undefined} />
          <div className={styles.narration}><p>{guide.firstPart}</p></div>
          <PhotoPending label={`${guide.title} 현장 세부 풍경`} sourceUrl={guide.sourceUrl} imageUrl={slug === "gyeongpodae" ? "https://upload.wikimedia.org/wikipedia/commons/8/88/Gyeongpo_Lake_20220502_001.jpg" : undefined} credit={slug === "gyeongpodae" ? "사진: Mobius6, Wikimedia Commons, CC BY-SA 4.0" : undefined} licenseUrl={slug === "gyeongpodae" ? "https://creativecommons.org/licenses/by-sa/4.0/" : undefined} />
          <div className={`${styles.narration} ${styles.lastNarration}`}><p>{guide.secondPart}</p></div>

          <section className={styles.placeInfo} aria-label="여행지 정보">
            <div><span>LOCATION</span><p>{guide.address}</p></div>
            <a href={mapUrl} target="_blank" rel="noreferrer">지도에서 위치 보기 ↗</a>
          </section>
          <p className={styles.photoPolicy}>{guide.sourceNote}</p>

          <nav aria-label="명소 이동" style={{ display: "flex", justifyContent: "space-between", gap: 16, marginTop: 28 }}>
            {previous ? <Link href={`/places/gangneung/${previous}`} style={{ color: "#657c69" }}>← 이전 명소</Link> : <span />}
            {next ? <Link href={`/places/gangneung/${next}`} style={{ color: "#657c69" }}>다음 명소 →</Link> : <Link href="/" style={{ color: "#657c69" }}>여행여지도 홈으로 →</Link>}
          </nav>
        </article>
        <footer className={styles.footer}>© 2026 TRAVEL YEOJIDO · 대한민국의 모든 여행을 위하여</footer>
      </div>
    </main>
  );
}
