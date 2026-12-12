import Link from "next/link";
import { notFound } from "next/navigation";
import { getRegionBySlug } from "@/data/regions";
import { getRegionPosters, regionPosters } from "@/data/region-posters";

const categories = [
  { icon: "⌖", name: "관광지", english: "ATTRACTIONS", description: "지역의 대표 명소와 숨은 여행지" },
  { icon: "♨", name: "맛집", english: "LOCAL FOOD", description: "지역의 맛을 만나는 식당" },
  { icon: "☕", name: "카페", english: "CAFÉS", description: "잠시 쉬어 가기 좋은 공간" },
  { icon: "⌂", name: "숙소", english: "STAYS", description: "여행의 하루를 마무리할 공간" },
] as const;

export function generateStaticParams() {
  return Object.entries(regionPosters).flatMap(([regionSlug, posters]) =>
    posters.map((poster) => ({ regionSlug, citySlug: poster.slug })),
  );
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ regionSlug: string; citySlug: string }>;
}) {
  const { regionSlug, citySlug } = await params;
  const region = getRegionBySlug(regionSlug);
  const city = getRegionPosters(regionSlug).find((poster) => poster.slug === citySlug);

  if (!region || !city) notFound();

  return (
    <main
      className="city-page"
      style={{ "--region-color": region.color, "--region-pale": region.paleColor } as React.CSSProperties}
    >
      <div className="city-page-inner">
        <header className="city-topbar">
          <Link className="brand" href="/" aria-label="여행여지도 홈">
            <span className="brand-mark" aria-hidden="true"><span /></span>
            <span className="brand-copy"><strong>여행여지도</strong><small>TRAVEL YEOJIDO</small></span>
          </Link>
          <Link className="city-back-link" href={`/regions/${regionSlug}`}>← {region.name} 전체 보기</Link>
        </header>

        <section className="city-hero">
          <div className="city-hero-copy">
            <p className="city-kicker">{region.englishName} · LOCAL JOURNEY</p>
            <p className="city-index">TRAVEL YEOJIDO <span>—</span> SELECTED DESTINATION</p>
            <h1>{city.name}</h1>
            <p className="city-description">{city.name}의 풍경과 이야기를 따라 떠나는 여행</p>
            <span className="city-status"><i /> 여행 안내 페이지</span>
          </div>
          <a className="city-poster" href={city.imageUrl} target="_blank" rel="noreferrer" aria-label={`${city.name} 여행 포스터 크게 보기`}>
            <img src={city.imageUrl} alt={`${city.name} 여행 포스터`} />
            <span>포스터 크게 보기 ↗</span>
          </a>
        </section>

        <section className="city-category-section" aria-labelledby="city-category-heading">
          <div className="city-section-heading">
            <div>
              <p className="city-kicker">EXPLORE THIS AREA</p>
              <h2 id="city-category-heading">{city.name} 여행 정보</h2>
            </div>
            <span>04 CATEGORIES</span>
          </div>
          <div className="city-category-grid">
            {categories.map((category) => (
              <article className="city-category-card" key={category.name}>
                <span className="city-category-icon" aria-hidden="true">{category.icon}</span>
                <p>{category.english}</p>
                <h3>{category.name}</h3>
                <span className="city-category-description">{category.description}</span>
                <span className="city-category-pending">여행 정보 연결 준비 중</span>
              </article>
            ))}
          </div>
          <p className="city-data-note">
            관광지·맛집·카페·숙소의 실제 장소 정보와 지도는 다음 단계에서 지역별 자료를 연결합니다.
          </p>
        </section>

        <footer className="city-footer">© 2026 TRAVEL YEOJIDO · 대한민국의 모든 여행을 위하여</footer>
      </div>
    </main>
  );
}
