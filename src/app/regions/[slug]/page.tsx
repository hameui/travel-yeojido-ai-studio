import Link from "next/link";
import { notFound } from "next/navigation";
import { getRegionBySlug } from "@/data/regions";
import { getRegionPosters } from "@/data/region-posters";
import GangwonDistrictSelector from "@/components/GangwonDistrictSelector";
import RegionalDistrictSelector from "@/components/RegionalDistrictSelector";

const regionOrder = ["gyeonggi", "gangwon", "chungbuk", "chungnam", "jeonbuk", "jeonnam", "gyeongbuk", "gyeongnam"];

export function generateStaticParams() {
  return regionOrder.map((slug) => ({ slug }));
}

export default async function RegionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const region = getRegionBySlug(slug);
  if (!region) notFound();

  const posters = getRegionPosters(slug);

  return (
    <main className="region-page" style={{ "--region-color": region.color, "--region-pale": region.paleColor } as React.CSSProperties}>
      <div className="region-page-inner">
        <Link className="brand region-page-brand" href="/">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span className="brand-copy"><strong>여행여지도</strong><small>TRAVEL YEOJIDO</small></span>
        </Link>

        <header className="region-heading">
          <span className="region-page-kicker">{region.englishName} · TRAVEL JOURNAL</span>
          <p className="region-page-index">TRAVEL YEOJIDO <span>—</span> 0{regionOrder.indexOf(slug) + 1}</p>
          <h1>{region.name}</h1>
          <p className="region-page-description">{region.description}</p>
          <Link className="back-home" href="/">← 전체 여행지도 보기</Link>
        </header>

        {slug === "gangwon" ? <GangwonDistrictSelector /> : <RegionalDistrictSelector regionSlug={slug} />}

        <section className="poster-section" aria-labelledby="poster-heading">
          <div className="poster-section-heading">
            <div>
              <p className="poster-eyebrow">LOCAL TRAVEL POSTERS</p>
              <h2 id="poster-heading">지역별 여행 포스터</h2>
            </div>
            <span className="poster-count">{posters.length.toString().padStart(2, "0")} PLACES</span>
          </div>

          {posters.length > 0 ? (
            <>
              <p className="poster-note">포스터를 누르면 큰 화면으로 볼 수 있습니다.</p>
              <div className="poster-grid">
                {posters.map((poster) => (
                  <Link className="poster-card" href={`/places/${poster.slug}`} key={poster.slug}>
                    <div className="poster-image-wrap">
                      <img src={poster.imageUrl} alt={`${poster.name} 여행 포스터`} loading="lazy" decoding="async" />
                    </div>
                    <div className="poster-card-caption">
                      <strong>{poster.name}</strong>
                      <span>포스터 크게 보기 ↗</span>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <div className="poster-empty">
              <span className="poster-empty-mark">✳</span>
              <strong>여행 포스터를 준비하고 있습니다.</strong>
              <p>이 지역의 포스터 파일이 Supabase에 업로드되면 이곳에 자동으로 연결할 예정입니다.</p>
            </div>
          )}
        </section>

        <footer className="region-page-footer">© 2026 TRAVEL YEOJIDO · 대한민국의 모든 여행을 위하여</footer>
      </div>
    </main>
  );
}
