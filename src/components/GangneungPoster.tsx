"use client";

import Link from "next/link";

const places = [
  { id: "01", slug: "gyeongpodae", name: "경포대", x: 42.1, y: 5.5 },
  { id: "02", slug: "ojukheon", name: "오죽헌", x: 80.1, y: 19.5 },
  { id: "03", slug: "gangmun-beach", name: "강문해변", x: 80.5, y: 37.9 },
  { id: "04", slug: "gyeongpo-aquarium", name: "경포아쿠아리움", x: 80.5, y: 52.8 },
  { id: "05", slug: "jeongdongjin-station", name: "정동진역", x: 81.8, y: 68 },
  { id: "06", slug: "haslla-art-world", name: "하슬라아트월드", x: 77.5, y: 82.2 },
  { id: "07", slug: "anbandegi", name: "안반데기", x: 45.4, y: 85.5 },
  { id: "08", slug: "jumunjin-fish-market", name: "주문진수산시장", x: 26.1, y: 84.2 },
  { id: "09", slug: "gangneung-jungang-market", name: "강릉중앙시장", x: 16.8, y: 75.2 },
  { id: "10", slug: "jeongdong-simgok-trail", name: "정동심곡바다부채길", x: 16.7, y: 64 },
  { id: "11", slug: "arte-museum-gangneung", name: "아르떼뮤지엄 강릉", x: 15.9, y: 48.6 },
  { id: "12", slug: "gangneung-solhyang-arboretum", name: "강릉솔향수목원", x: 19.2, y: 34.1 },
];

export default function GangneungPoster() {
  return (
    <main className="gangneung-poster-page">
      <header className="gangneung-poster-header">
        <Link href="/regions/gangwon">← 강원특별자치도 시·군 지도</Link>
        <span>TRAVEL YEOJIDO · GANGNEUNG</span>
      </header>
      <section className="gangneung-poster-intro">
        <p>YOUR LOCAL JOURNEY</p>
        <h1>강릉, 꼭 가봐야 할 명소 12</h1>
        <div>포스터의 명소 번호를 선택하면 해당 관광지의 상세페이지가 열립니다.</div>
        <Link className="gangneung-admin-link" href="/admin/gangneung-details">상세 이미지 등록·관리</Link>
      </section>
      <section className="gangneung-poster-stage" aria-label="강릉 여행 명소 포스터">
        <div className="gangneung-poster-image-wrap">
          <img className="gangneung-poster-image" src="/images/강릉.png" alt="강릉의 대표 여행 명소 12곳 포스터" />
          {places.map((place) => (
            <Link
              key={place.id}
              href={`/places/gangneung/${place.id}`}
              className="gangneung-hotspot"
              style={{ left: `${place.x}%`, top: `${place.y}%` }}
              aria-label={`${place.id}번 ${place.name} 상세페이지 열기`}
              title={`${place.id}번 ${place.name}`}
            >
              <span>{place.id}</span>
            </Link>
          ))}
        </div>
      </section>
      <p className="gangneung-poster-help">명소 번호를 누르면 해당 장소의 상세 이미지와 여행 이야기를 볼 수 있습니다.</p>
      <footer className="gangneung-poster-footer">© 2026 TRAVEL YEOJIDO</footer>
    </main>
  );
}
