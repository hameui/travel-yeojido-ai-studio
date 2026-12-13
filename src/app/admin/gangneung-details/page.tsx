import GangneungDetailUploader from "@/components/GangneungDetailUploader";

export const metadata = {
  title: "강릉 상세페이지 이미지 등록 | 여행여지도",
  robots: { index: false, follow: false },
};

export default function GangneungDetailsAdminPage() {
  return <GangneungDetailUploader />;
}
