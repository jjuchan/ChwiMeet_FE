// 안내 페이지(landing/)용 Vercel 함수: 데모 서버가 켜져 있는지 확인
// 주소는 코드에 두지 않고 Vercel 환경 변수 DEMO_URL로 받음 → 서버를 옮기면 값만 바꾸고 재배포
const TIMEOUT_MS = 5000;

export async function GET() {
  const url = process.env.DEMO_URL?.trim().replace(/\/+$/, "");
  const up = url ? await isUp(url) : false;

  return Response.json(up ? { up, url } : { up }, {
    headers: { "Cache-Control": "no-store" },
  });
}

// 프론트만 살아 있는 경우를 걸러내려고 DB까지 거치는 게시글 API로 확인
async function isUp(url) {
  try {
    const res = await fetch(`${url}/api/v1/posts`, {
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    await res.body?.cancel();
    return res.status === 200;
  } catch {
    return false;
  }
}
