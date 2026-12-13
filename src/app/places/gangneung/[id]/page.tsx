import Link from "next/link";
import { notFound } from "next/navigation";
import { gangneungDetailImageUrl, gangneungPlaces } from "@/data/gangneung-places";

export function generateStaticParams() {
  return gangneungPlaces.map((place) => ({ id: place.id }));
}

export default async function GangneungDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const place = gangneungPlaces.find((item) => item.id === id);
  if (!place) notFound();

  return (
    <main className="gangneung-detail-page">
      <header><Link href="/places/gangneung">← 강릉 명소 12 포스터</Link><span>TRAVEL YEOJIDO · GANGNEUNG</span></header>
      <section>
        <p className="gangneung-detail-kicker">GANGNEUNG TRAVEL GUIDE {place.id} / 12</p>
        <h1>{place.name}</h1>
        <p className="gangneung-detail-english">{place.english}</p>
        <img src={gangneungDetailImageUrl(place.id)} alt={`${place.name} 상세 여행 안내`} />
        <p className="gangneung-detail-caption">강릉의 열두 명소 중 {place.id}번째 여행 이야기</p>
        <Link className="gangneung-detail-back" href="/places/gangneung">다른 강릉 명소 보기</Link>
      </section>
    </main>
  );
}
