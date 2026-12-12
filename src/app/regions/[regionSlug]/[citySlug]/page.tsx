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

const gangneungPlaces = [
  { slug: "gyeongpodae", name: "경포대", x: 42.1, y: 5.5 },
  { slug: "ojukheon", name: "오죽헌", x: 80.1, y: 19.5 },
  { slug: "gangmun", name: "강문해변", x: 80.5, y: 37.9 },
  { slug: "aquarium", name: "경포아쿠아리움", x: 80.5, y: 52.8 },
  { slug: "jeongdongjin", name: "정동진역", x: 81.8, y: 68 },
  { slug: "haslla", name: "하슬라아트월드", x: 77.5, y: 82.2 },
  { slug: "anbandegi", name: "안반데기", x: 45.4, y: 85.5 },
  { slug: "jumunjin", name: "주문진수산시장", x: 26.1, y: 84.2 },
  { slug: "jungang", name: "강릉중앙시장", x: 16.8, y: 75.2 },
  { slug: "badabuchae", name: "정동심곡 바다부채길", x: 16.7, y: 64 },
  { slug: "arte", name: "아르떼뮤지엄 강릉", x: 15.9, y: 48.6 },
  { slug: "solhyang", name: "강릉솔향수목원", x: 19.2, y: 34.1 },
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
  const isGangneung = regionSlug === "gangwon" && citySlug === "gangneung";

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
          {isGangneung ? (
            <div>
              <div className="city-poster" style={{ padding: 9 }}>
                <div style={{ position: "relative", width: "100%" }}>
                  <img src={city.imageUrl} alt="강릉 여행 포스터, 명소 12곳 선택 영역" />
                  {gangneungPlaces.map((place, index) => (
                    <Link
                      key={place.slug}
                      href={`/places/gangneung/${place.slug}`}
                      aria-label={`${index + 1}번 ${place.name} 안내 보기`}
                      title={place.name}
                      style={{
                        position: "absolute", left: `${place.x}%`, top: `${place.y}%`,
                        width: 28, height: 28, transform: "translate(-50%, -50%)",
                        borderRadius: "50%", border: "2px solid #fff", background: "#243f35",
                        color: "#fff", display: "grid", placeItems: "center",
                        fontSize: 11, fontWeight: 700, textDecoration: "none",
                        boxShadow: "0 2px 8px #0005"
                      }}
                    >{index + 1}</Link>
                  ))}
                </div>
                <span>포스터의 번호를 누르면 해당 명소 안내로 이동합니다.</span>
              </div>
              <p style={{ textAlign: "right", margin: "10px 0 0" }}>
                <a href={city.imageUrl} target="_blank" rel="noreferrer" style={{ fontSize: 11, color: "#657c69" }}>포스터 크게 보기 ↗</a>
              </p>
            </div>
          ) : (
            <a className="city-poster" href={city.imageUrl} target="_blank" rel="noreferrer" aria-label={`${city.name} 여행 포스터 크게 보기`}>
              <img src={city.imageUrl} alt={`${city.name} 여행 포스터`} />
              <span>포스터 크게 보기 ↗</span>
            </a>
          )}
        </section>

        {isGangneung && (
          <section aria-labelledby="gangneung-guide-heading" style={{ padding: "8px 0 42px" }}>
            <div className="city-section-heading">
              <div><p className="city-kicker">12 PLACES · LOCAL STORIES</p><h2 id="gangneung-guide-heading">강릉 명소 안내</h2></div>
              <span>01 — 12</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 10 }}>
              {gangneungPlaces.map((place, index) => (
                <Link key={place.slug} href={`/places/gangneung/${place.slug}`} style={{
                  display: "flex", alignItems: "center", gap: 12, padding: "14px 16px",
                  background: "#fff", border: "1px solid #e9e5dc", color: "#3f453d",
                  textDecoration: "none", fontSize: 13
                }}>
                  <span style={{ color: "#718775", fontSize: 11, minWidth: 22 }}>{String(index + 1).padStart(2, "0")}</span>
                  <strong style={{ fontWeight: 500 }}>{place.name}</strong>
                  <span style={{ marginLeft: "auto", color: "#8a9587" }}>↗</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="city-category-section" aria-labelledby="city-category-heading">
          <div className="city-section-heading">
            <div><p className="city-kicker">EXPLORE THIS AREA</p><h2 id="city-category-heading">{city.name} 여행 정보</h2></div>
            <span>04 CATEGORIES</span>
          </div>
          <div className="city-category-grid">
            {categories.map((category) => (
              <article className="city-category-card" key={category.name}>
                <span className="city-category-icon" aria-hidden="true">{category.icon}</span>
                <p>{category.english}</p><h3>{category.name}</h3>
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
