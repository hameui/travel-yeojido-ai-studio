import Link from "next/link";
import styles from "./page.module.css";
import { notFound } from "next/navigation";

const guide = {
  title: "경포대",
  subtitle: "호수와 누각이 어우러진 강릉의 풍경",
  address: "강원특별자치도 강릉시 경포로 365",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=%EA%B0%95%EB%A6%89%20%EA%B2%BD%ED%8F%AC%EB%8C%80",
  photoLicenseUrl: "https://www.kogl.or.kr/recommend/recommendDivView.do?division=img&recommendIdx=42946",
  firstPart:
    "강릉 여행의 첫 번째 이야기는 경포대에서 시작해 보겠습니다. 이곳은 경포호 북쪽 언덕에 자리한 아름다운 누각으로, 고려시대인 1326년에 처음 세워졌습니다. 이후 지금의 자리로 옮겨져 여러 차례 보수를 거치며 오늘날의 모습을 갖추었지요.",
  secondPart:
    "누각에 올라 주변을 바라보면 소나무 숲과 경포호가 어우러진 풍경이 펼쳐집니다. 특히 달빛이 호수에 비치는 밤에는 왜 옛 선비들이 이곳에서 시와 풍류를 즐겼는지 자연스럽게 느끼실 수 있습니다. 서두르지 말고 잠시 머물러 강릉의 아름다움을 눈에 담아 보세요.",
};

function PhotoPending({ label }: { label: string }) {
  return (
    <div className={styles.photoPending} role="img" aria-label={`${label} 사진 준비 중`}>
      <span className={styles.photoMark} aria-hidden="true">✳</span>
      <strong>{label}</strong>
      <span>사용 권한을 확인한 사진을 이 자리에 넣겠습니다.</span>
      <a href={guide.photoLicenseUrl} target="_blank" rel="noreferrer">국가유산청 사진 · 공공누리 제1유형 확인 ↗</a>
    </div>
  );
}

export default async function GangneungGuidePage({
  params,
}: {
  params: Promise<{ place?: string[] }>;
}) {
  const { place } = await params;
  if (place?.length && place[0] !== "gyeongpodae") notFound();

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
          <p className={styles.kicker}>GANGNEUNG · TRAVEL GUIDE 01</p>
          <h1>{guide.title}</h1>
          <p className={styles.subtitle}>{guide.subtitle}</p>

          <PhotoPending label="경포대 대표 전경" />

          <div className={styles.narration}>
            <p>{guide.firstPart}</p>
          </div>

          <PhotoPending label="경포대 누각에서 바라본 경포호 풍경" />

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
          <p className={styles.photoPolicy}>대표사진 후보: 국가유산청 제공 「강릉 경포대_28」(2022), 공공누리 제1유형. 실제 파일을 앱에 등록할 때는 다운로드 약관 동의 및 출처 표기를 적용합니다. 두 번째 사진은 경포호 풍경에 맞는 별도 자료의 이용 조건을 확인한 뒤 등록합니다.</p>
        </article>

        <footer className={styles.footer}>© 2026 TRAVEL YEOJIDO · 대한민국의 모든 여행을 위하여</footer>
      </div>
    </main>
  );
}
