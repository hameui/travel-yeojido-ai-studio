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
  
  gangwon: [
    { slug: "cheorwon", name: "철원군", fileName: "cheorwon.png", format: "png" },
    { slug: "chuncheon", name: "춘천시", fileName: "chuncheon.png", format: "png" },
    { slug: "donghae", name: "동해시", fileName: "donghae.png", format: "png" },
    { slug: "goseong", name: "고성군", fileName: "goseong.png", format: "png" },
    { slug: "hoengseong", name: "횡성군", fileName: "hoengseong.png", format: "png" },
    { slug: "hongcheon", name: "홍천군", fileName: "hongcheon.png", format: "png" },
    { slug: "hwacheon", name: "화천군", fileName: "hwacheon.png", format: "png" },
    { slug: "inje", name: "인제군", fileName: "inje.png", format: "png" },
    { slug: "jeongseon", name: "정선군", fileName: "jeongseon.png", format: "png" },
    { slug: "pyeongchang", name: "평창군", fileName: "pyeongchang.png", format: "png" },
    { slug: "samcheok", name: "삼척시", fileName: "samcheok.png", format: "png" },
    { slug: "sokcho", name: "속초시", fileName: "sokcho.png", format: "png" },
    { slug: "taebaek", name: "태백시", fileName: "taebaek.png", format: "png" },
    { slug: "yanggu", name: "양구군", fileName: "yanggu.png", format: "png" },
    { slug: "yangyang", name: "양양군", fileName: "yangyang.png", format: "png" },
    { slug: "yeongwol", name: "영월군", fileName: "yeongwol.png", format: "png" },
  ],
    chungbuk: [
    { slug: "boeun", name: "보은군", fileName: "boeun.png", format: "png" },
    { slug: "cheongju", name: "청주시", fileName: "cheongju.png", format: "png" },
    { slug: "chungju", name: "충주시", fileName: "chungju.png", format: "png" },
    { slug: "danyang", name: "단양군", fileName: "danyang.png", format: "png" },
    { slug: "eumseong", name: "음성군", fileName: "eumseong.png", format: "png" },
    { slug: "goesan", name: "괴산군", fileName: "goesan.png", format: "png" },
    { slug: "jecheon", name: "제천시", fileName: "jecheon.png", format: "png" },
    { slug: "jeungpyeong", name: "증평군", fileName: "jeungpyeong.png", format: "png" },
    { slug: "jincheon", name: "진천군", fileName: "jincheon.png", format: "png" },
    { slug: "okcheon", name: "옥천군", fileName: "okcheon.png", format: "png" },
    { slug: "yeongdong", name: "영동군", fileName: "yeongdong.png", format: "png" },
  ],
    chungnam: [
    { slug: "boryeong", name: "보령시", fileName: "boryeong.png", format: "png" },
    { slug: "buyeo", name: "부여군", fileName: "buyeo.png", format: "png" },
    { slug: "cheonan", name: "천안시", fileName: "cheonan.png", format: "png" },
    { slug: "cheongyang", name: "청양군", fileName: "cheongyang.png", format: "png" },
    { slug: "dangjin", name: "당진시", fileName: "dangjin.png", format: "png" },
    { slug: "geumsan", name: "금산군", fileName: "geumsan.png", format: "png" },
    { slug: "gongju", name: "공주시", fileName: "gongju.png", format: "png" },
    { slug: "gyeryong", name: "계룡시", fileName: "gyeryong.png", format: "png" },
    { slug: "hongseong", name: "홍성군", fileName: "hongseong.png", format: "png" },
    { slug: "nonsan", name: "논산시", fileName: "nonsan.png", format: "png" },
    { slug: "seocheon", name: "서천군", fileName: "seocheon.png", format: "png" },
    { slug: "seosan", name: "서산시", fileName: "seosan.png", format: "png" },
    { slug: "taean", name: "태안군", fileName: "taean.png", format: "png" },
    { slug: "yesan", name: "예산군", fileName: "yesan.png", format: "png" },
  ],
gyeonggi: [
    { slug: "ansan", name: "안산시", fileName: "ansan.png", format: "png" },
    { slug: "anseong", name: "안성시", fileName: "anseong.png", format: "png" },
    { slug: "anyang", name: "안양시", fileName: "anyang.png", format: "png" },
    { slug: "bucheon", name: "부천시", fileName: "bucheon.png", format: "png" },
    { slug: "dongducheon", name: "동두천시", fileName: "dongducheon.png", format: "png" },
    { slug: "gapyeong", name: "가평군", fileName: "gapyeong.png", format: "png" },
    { slug: "gimpo", name: "김포시", fileName: "gimpo.png", format: "png" },
    { slug: "goyang", name: "고양시", fileName: "goyang.png", format: "png" },
    { slug: "gunpo", name: "군포시", fileName: "gunpo.png", format: "png" },
    { slug: "guri", name: "구리시", fileName: "guri.png", format: "png" },
    { slug: "gwacheon", name: "과천시", fileName: "gwacheon.png", format: "png" },
    { slug: "gwangju", name: "광주시", fileName: "gwangju.png", format: "png" },
    { slug: "gwangmyeong", name: "광명시", fileName: "gwangmyeong.png", format: "png" },
    { slug: "hanam", name: "하남시", fileName: "hanam.png", format: "png" },
    { slug: "hwaseong", name: "화성시", fileName: "hwaseong.png", format: "png" },
    { slug: "icheon", name: "이천시", fileName: "icheon.png", format: "png" },
    { slug: "namyangju", name: "남양주시", fileName: "namyangju.png", format: "png" },
    { slug: "osan", name: "오산시", fileName: "osan.png", format: "png" },
    { slug: "paju", name: "파주시", fileName: "paju.png", format: "png" },
    { slug: "pocheon", name: "포천시", fileName: "pocheon.png", format: "png" },
    { slug: "pyeongtaek", name: "평택시", fileName: "pyeongtaek.png", format: "png" },
    { slug: "seongnam", name: "성남시", fileName: "seongnam.png", format: "png" },
    { slug: "siheung", name: "시흥시", fileName: "siheung.png", format: "png" },
    { slug: "suwon", name: "수원시", fileName: "suwon.png", format: "png" },
    { slug: "uijeongbu", name: "의정부시", fileName: "uijeongbu.png", format: "png" },
    { slug: "uiwang", name: "의왕시", fileName: "uiwang.png", format: "png" },
    { slug: "yangju", name: "양주시", fileName: "yangju.png", format: "png" },
    { slug: "yangpyeong", name: "양평군", fileName: "yangpyeong.png", format: "png" },
    { slug: "yeoju", name: "여주시", fileName: "yeoju.png", format: "png" },
    { slug: "yeoncheon", name: "연천군", fileName: "yeoncheon.png", format: "png" },
    { slug: "yongin", name: "용인시", fileName: "yongin.png", format: "png" },
  ],  
};

export function getRegionPosters(regionSlug: string): (RegionPoster & { imageUrl: string })[] {
  return (regionPosters[regionSlug] ?? []).map((poster) => ({
    ...poster,
    imageUrl: `${storageBase}/${regionSlug}/${poster.fileName}`,
  }));
}
