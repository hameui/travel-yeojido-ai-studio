export const gangneungPlaces = [
  { id: "01", slug: "gyeongpodae", name: "경포대", english: "Gyeongpodae" },
  { id: "02", slug: "ojukheon", name: "오죽헌", english: "Ojukheon" },
  { id: "03", slug: "gangmun-beach", name: "강문해변", english: "Gangmun Beach" },
  { id: "04", slug: "gyeongpo-aquarium", name: "경포아쿠아리움", english: "Gyeongpo Aquarium" },
  { id: "05", slug: "jeongdongjin-station", name: "정동진역", english: "Jeongdongjin Station" },
  { id: "06", slug: "haslla-art-world", name: "하슬라아트월드", english: "Haslla Art World" },
  { id: "07", slug: "anbandegi", name: "안반데기", english: "Anbandegi" },
  { id: "08", slug: "jumunjin-fish-market", name: "주문진수산시장", english: "Jumunjin Fish Market" },
  { id: "09", slug: "gangneung-jungang-market", name: "강릉중앙시장", english: "Gangneung Jungang Market" },
  { id: "10", slug: "jeongdong-simgok-trail", name: "정동심곡바다부채길", english: "Jeongdong-Simgok Badabuchaegil" },
  { id: "11", slug: "arte-museum-gangneung", name: "아르떼뮤지엄 강릉", english: "Arte Museum Gangneung" },
  { id: "12", slug: "gangneung-solhyang-arboretum", name: "강릉솔향수목원", english: "Gangneung Solhyang Arboretum" },
] as const;

export const gangneungDetailImageUrl = (id: string) =>
  `https://rvmkhqynxjsmqpwspuok.supabase.co/storage/v1/object/public/posters/regions/gangwon/gangneung/details/${id}.webp`;
