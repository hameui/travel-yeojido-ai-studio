import Link from "next/link";
import { notFound } from "next/navigation";
import { regionPosters, getRegionPosters } from "@/data/region-posters";
import { getRegionBySlug } from "@/data/regions";

const regionSlugs = Object.keys(regionPosters);

export function generateStaticParams() {
  return regionSlugs.flatMap((regionSlug) =>
    (regionPosters[regionSlug] ?? []).map((poster) => ({ slug: poster.slug }))
  );
}

export default async function PlacePosterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let match: { regionSlug: string; poster: ReturnType<typeof getRegionPosters>[number] } | undefined;

  for (const regionSlug of regionSlugs) {
    const poster = getRegionPosters(regionSlug).find((item) => item.slug === slug);
    if (poster) { match = { regionSlug, poster }; break; }
  }

  if (!match) notFound();
  const region = getRegionBySlug(match.regionSlug);
  return (
    <main className="region-page">
      <div className="region-page-inner">
        <Link className="brand region-page-brand" href={`/regions/${match.regionSlug}`}>
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span className="brand-copy"><strong>여행여지도</strong><small>TRAVEL YEOJIDO</small></span>
        </Link>
        <header className="region-heading">
          <span className="region-page-kicker">{region?.englishName ?? "LOCAL"} · TRAVEL JOURNAL</span>
          <h1>{match.poster.name}</h1>
          <p className="region-page-description">선택한 지역의 여행 포스터입니다.</p>
          <Link className="back-home" href={`/regions/${match.regionSlug}`}>← {region?.name ?? "지역"} 시·군 지도</Link>
        </header>
        <section style={{ width: "min(760px, 100%)", margin: "0 auto" }}>
          <img src={match.poster.imageUrl} alt={`${match.poster.name} 여행 포스터`} style={{ display: "block", width: "100%", height: "auto", boxShadow: "0 12px 34px #463c2818" }} />
        </section>
        <footer className="region-page-footer">© 2026 TRAVEL YEOJIDO · 대한민국의 모든 여행을 위하여</footer>
      </div>
    </main>
  );
}
