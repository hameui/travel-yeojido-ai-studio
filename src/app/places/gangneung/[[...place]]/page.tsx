import Link from "next/link";
import styles from "./page.module.css";
import { notFound } from "next/navigation";

const guides = {
  gyeongpodae: {
    title: "경포대",
    subtitle: "호수와 누각이 어우러진 강릉의 풍경",
    address: "강원특별자치도 강릉시 경포로 365",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=%EA%B0%95%EB%A6%89%20%EA%B2%BD%ED%8F%AC%EB%8C%80",
    photoLicenseUrl: "https://www.kogl.or.kr/recommend/recommendDivView.do?division=img&recommendIdx=42946",
    firstPart:
      "강릉 여행의 첫 번째 이야기는 경포대에서 시작해 보겠습니다. 이곳은 경포호 북쪽 언덕에 자리한 누각으로, 고려시대인 1326년에 처음 세워졌습니다. 이후 현재의 자리로 옮겨졌고 여러 차례 보수를 거치며 오늘날의 모습을 갖추었지요.",
    secondPart:
      "누각에 올라 주변을 바라보면 소나무 숲과 경포호가 어우러진 풍경이 펼쳐집니다. 특히 달빛이 호수에 비치는 밤에는 옛 선비들이 이곳에서 시를 읊고 풍류를 즐겼던 이유를 짐작할 수 있습니다. 서두르지 말고 잠시 머물러 강릉의 아름다움을 눈에 담아 보세요.",
    sourceNote:
      "대표사진 후보: 국가유산청 제공 「강릉 경포대_28」(2022), 공공누리 제1유형. 실제 파일 등록 시 제공 페이지의 다운로드 절차와 출처 표시를 적용합니다. 두 번째 사진도 이용 조건을 확인한 뒤 등록합니다.",
  },
  ojukheon: {
    title: "오죽헌",
    subtitle: "검은 대나무 곁에 남겨진 두 사람의 이야기",
    address: "강원특별자치도 강릉시 율곡로3139번길 24",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=%EA%B0%95%EB%A6%89%20%EC%98%A4%EC%A3%BD%ED%97%8C",
    photoLicenseUrl: "https://www.gn.go.kr/museum/",
    firstPart:
      "강릉의 두 번째 이야기는 오죽헌에서 이어집니다. 이곳은 신사임당과 율곡 이이가 태어난 유서 깊은 집입니다. 건물 뒤뜰에 줄기가 검은 대나무가 자라 ‘오죽헌’이라는 이름이 붙었다고 전해집니다. 오래된 집 한 채가 한 시대의 인물과 삶을 함께 품고 있는 곳이지요.",
    secondPart:
      "경내에서는 율곡 이이가 태어난 몽룡실을 비롯해 문성사와 어제각, 율곡기념관 등을 차례로 둘러볼 수 있습니다. 소박한 건물과 마당을 천천히 걷다 보면 책 속에서 만났던 신사임당과 율곡 이이가 조금 더 가까운 인물처럼 느껴집니다. 강릉의 역사와 사람을 만나고 싶다면 시간을 넉넉히 두고 둘러보세요.",
    sourceNote:
      "장소·역사 정보는 국가유산청 및 강릉시 오죽헌·시립박물관 자료를 바탕으로 작성했습니다. 사진은 강릉시 공식 자료의 개별 이용 조건을 확인한 뒤 등록합니다.",
  },
} as const;

function PhotoPending({
  label,
  sourceUrl,
}: {
  label: string;
  sourceUrl: string;
}) {
  return (
    <div className={styles.photoPending} role="img" aria-label={`${label} 사진 준비 중`}>
      <span className={styles.photoMark} aria-hidden="true">✳</span>
      <strong>{label}</strong>
      <span>이용 조건을 확인한 사진을 이 자리에 넣겠습니다.</span>
      <a href={sourceUrl} target="_blank" rel="noreferrer">사진 출처 및 이용 조건 확인 ↗</a>
    </div>
  );
}

export default async function GangneungGuidePage({
  params,
}: {
  params: Promise<{ place?: string[] }>;
}) {
  const { place } = await params;
  const slug = place?.[0] ?? "gyeongpodae";
  if (place && place.length > 1) notFound();
  if (slug !== "gyeongpodae" && slug !== "ojukheon") notFound();

  const guide = guides[slug];
  const previousHref = slug === "ojukheon" ? "/places/gangneung/gyeongpodae" : "/";
  const nextHref = slug === "gyeongpodae" ? "/places/gangneung/ojukheon" : null;

  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.topbar}>
          <Link className="brand" href="/">
            <span className="brand-mark" aria-hidden="true"><span /></span>
            <span className="brand-copy"><strong>여행여지도</strong><small>TRAVEL YEOJIDO</small></span>
          </Link>
          <Link className={styles.back} href={previousHref}>← {slug === "ojukheon" ? "이전 명소" : "전국 여행지도"}</Link>
        </header>

        <article className={styles.article}>
          <p className={styles.kicker}>GANGNEUNG · TRAVEL GUIDE {slug === "gyeongpodae" ? "01" : "02"}</p>
          <h1>{guide.title}</h1>
          <p className={styles.subtitle}>{guide.subtitle}</p>

          <PhotoPending label={`${guide.title} 대표 전경`} sourceUrl={guide.photoLicenseUrl} />

          <div className={styles.narration}>
            <p>{guide.firstPart}</p>
          </div>

          <PhotoPending label={`${guide.title} 현장 세부 풍경`} sourceUrl={guide.photoLicenseUrl} />

          <div className={`${styles.narration} ${styles.lastNarration}`}>
            <p>{guide.secondPart}</p>
          </div>

          <section className={styles.placeInfo} aria-label="여행지 정보">
            <div>
              <span>LOCATION</span>
              <p>{guide.address}</p>
            </div>
            <a href={guide.mapUrl} target="_blank" rel="noreferrer">지도에서 위치 보기 ↗</a>
          </section>
          <p className={styles.photoPolicy}>{guide.sourceNote}</p>
          {nextHref && (
            <p style={{ textAlign: "right", marginTop: 28 }}>
              <Link href={nextHref} style={{ color: "#657c69", borderBottom: "1px solid #9eae9f", paddingBottom: 6 }}>
                다음 명소 · 오죽헌 이야기 →
              </Link>
            </p>
          )}
        </article>

        <footer className={styles.footer}>© 2026 TRAVEL YEOJIDO · 대한민국의 모든 여행을 위하여</footer>
      </div>
    </main>
  );
}
