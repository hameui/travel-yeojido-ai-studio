import { NextRequest, NextResponse } from "next/server";
import { gangneungPlaces } from "@/data/gangneung-places";

export const runtime = "nodejs";

const allowedTypes = new Set(["image/png", "image/jpeg", "image/webp"]);
const MAX_BYTES = 15 * 1024 * 1024;

export async function POST(request: NextRequest) {
  const adminPassword = process.env.TRAVEL_ADMIN_PASSWORD;
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!adminPassword || !supabaseUrl || !serviceKey) {
    return NextResponse.json(
      { error: "서버 환경변수가 아직 설정되지 않았습니다. Vercel 환경변수 설정이 필요합니다." },
      { status: 503 }
    );
  }

  if (request.headers.get("x-admin-password") !== adminPassword) {
    return NextResponse.json({ error: "관리자 비밀번호가 올바르지 않습니다." }, { status: 401 });
  }

  const form = await request.formData();
  const id = String(form.get("id") ?? "");
  const image = form.get("image");

  if (!/^\d{2}$/.test(id) || !gangneungPlaces.some((place) => place.id === id)) {
    return NextResponse.json({ error: "등록 순서가 올바르지 않습니다." }, { status: 400 });
  }
  if (!(image instanceof File)) {
    return NextResponse.json({ error: "이미지 파일을 선택하거나 붙여넣어 주세요." }, { status: 400 });
  }
  if (!allowedTypes.has(image.type) || image.size > MAX_BYTES) {
    return NextResponse.json({ error: "PNG, JPG, WEBP 형식의 15MB 이하 이미지만 등록할 수 있습니다." }, { status: 400 });
  }

  const bytes = Buffer.from(await image.arrayBuffer());
  const endpoint = `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/posters/regions/gangwon/gangneung/details/${id}.webp`;
  const upload = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${serviceKey}`,
      apikey: serviceKey,
      "Content-Type": image.type,
      "x-upsert": "true",
    },
    body: bytes,
    cache: "no-store",
  });

  if (!upload.ok) {
    const detail = await upload.text();
    return NextResponse.json({ error: `Supabase 저장 실패: ${detail.slice(0, 400)}` }, { status: 502 });
  }

  return NextResponse.json({
    success: true,
    id,
    name: gangneungPlaces.find((place) => place.id === id)?.name,
    publicUrl: `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/posters/regions/gangwon/gangneung/details/${id}.webp`,
  });
}
