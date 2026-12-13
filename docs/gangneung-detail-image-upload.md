# 강릉 상세페이지 이미지 등록

## 기능
- `/admin/gangneung-details`에서 12개 이미지를 순서대로 등록합니다.
- 입력 영역에 포커스를 둔 뒤 이미지 복사 후 Ctrl+V로 붙여넣거나, 파일 선택/드래그앤드롭으로 등록할 수 있습니다.
- 저장이 성공하면 다음 관광지로 자동 이동합니다.
- 이미지는 Supabase Storage의 public `posters` 버킷에 저장됩니다.
- 포스터의 01~12번 클릭 영역은 각각 `/places/gangneung/01` ~ `/places/gangneung/12` 상세페이지로 이동합니다.

## Vercel Preview 환경변수
다음 3개 값을 Vercel 프로젝트의 Preview 환경에 등록해야 합니다.
- `SUPABASE_URL`: `https://rvmkhqynxjsmqpwspuok.supabase.co`
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase 프로젝트의 service_role secret. 서버에서만 사용하며 절대 브라우저에 노출하지 않습니다.
- `TRAVEL_ADMIN_PASSWORD`: 이미지 등록 화면에 접근할 관리 비밀번호.

운영(Production) 환경에는 아직 등록하지 말고 Preview에만 등록합니다.

## 저장 경로
`posters/regions/gangwon/gangneung/details/01.webp` 부터 `12.webp`까지 저장합니다.

## 주의
- service role key는 코드, GitHub, 채팅에 붙여 넣지 마세요. Vercel 환경변수 입력란에만 입력합니다.
- 업로드 API는 관리자 비밀번호가 일치해야 동작합니다.
- 이미지 형식은 PNG/JPG/WEBP, 최대 15MB입니다.
