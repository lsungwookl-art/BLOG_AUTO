import { NextRequest } from "next/server";
import { generateText } from "@/lib/groq";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  const { brand, audience, goals, count } = await request.json();

  if (!brand) {
    return Response.json({ error: "브랜드/주제를 입력해주세요" }, { status: 400 });
  }

  const prompt = `당신은 SNS 마케팅 전문가입니다. 다음 정보를 바탕으로 콘텐츠 기획안을 작성해주세요.

브랜드/주제: ${brand}
${audience ? `타겟 독자: ${audience}` : ""}
${goals ? `마케팅 목표: ${goals}` : ""}
콘텐츠 아이디어 수: ${count ?? 5}개

각 아이디어마다 다음 형식으로 작성해주세요:

## 아이디어 N: [제목]
- **형식**: (블로그/SNS/카드뉴스/숏폼 중 선택)
- **핵심 메시지**: 한 문장 요약
- **후킹 포인트**: 독자의 관심을 끄는 첫 문장
- **주요 내용**: 3-5개 불릿 포인트
- **CTA**: 행동 촉구 문구
- **추천 해시태그**: #태그1 #태그2 #태그3`;

  const body = await generateText(prompt);

  const title = `[기획] ${brand} 콘텐츠 ${count ?? 5}개 아이디어`;

  const saved = await prisma.content.create({
    data: {
      type: "PLANNING",
      title,
      body,
      metadata: { brand, audience, goals, count },
    },
  });

  return Response.json({ id: saved.id, title, body });
}
