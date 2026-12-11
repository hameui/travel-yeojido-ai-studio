export type RegionPoster = {
  slug: string;
  name: string;
  fileName: string;
  format: "jpg" | "png";
};

const storageBase =
  "https://rvmkhqynxjsmqpwspuok.supabase.co/storage/v1/object/public/posters/regions";

export const regionPosters: Record<string, RegionPoster[]> = {
  gyeongnam: [
    { slug: "changwon", name: "창원시", fileName: "changwon.jpg", format: "jpg" },
    { slug: "jinju", name: "진주시", fileName: "jinju.jpg", format: "jpg" },
    { slug: "tongyeong", name: "통영시", fileName: "tongyeong.jpg", format: "jpg" },
    { slug: "sacheon", name: "사천시", fileName: "sacheon.jpg", format: "jpg" },
    { slug: "miryang", name: "밀양시", fileName: "miryang.jpg", format: "jpg" },
    { slug: "yangsan", name: "양산시", fileName: "yangsan.jpg", format: "jpg" },
    { slug: "uiryeong", name: "의령군", fileName: "uiryeong.jpg", format: "jpg" },
    { slug: "haman", name: "함안군", fileName: "haman.jpg", format: "jpg" },
    { slug: "changnyeong", name: "창녕군", fileName: "changnyeong.jpg", format: "jpg" },
    { slug: "hadong", name: "하동군", fileName: "hadong.jpg", format: "jpg" },
    { slug: "sancheong", name: "산청군", fileName: "sancheong.jpg", format: "jpg" },
    { slug: "hamyang", name: "함양군", fileName: "hamyang.jpg", format: "jpg" },
    { slug: "hapcheon", name: "합천군", fileName: "hapcheon.jpg", format: "jpg" },
    { slug: "geochang", name: "거창군", fileName: "geochang.png", format: "png" },
    { slug: "geoje", name: "거제시", fileName: "geoje.png", format: "png" },
    { slug: "gimhae", name: "김해시", fileName: "gimhae.png", format: "png" },
    { slug: "goseong", name: "고성군", fileName: "goseong.png", format: "png" },
  ],
};

export function getRegionPosters(regionSlug: string): (RegionPoster & { imageUrl: string })[] {
  return (regionPosters[regionSlug] ?? []).map((poster) => ({
    ...poster,
    imageUrl: `${storageBase}/${regionSlug}/${poster.fileName}`,
  }));
}
