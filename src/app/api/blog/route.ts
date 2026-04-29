import { NextRequest } from "next/server";
import { generateText } from "@/lib/groq";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  const { topic, keywords, tone } = await request.json();

  if (!topic) {
    return Response.json({ error: "주제를 입력해주세요" }, { status: 400 });
  }

  const prompt = `당신은 전문 블로그 작가입니다. 다음 조건에 맞는 SEO 최적화된 블로그 글을 작성해주세요.

주제: ${topic}
${keywords ? `핵심 키워드: ${keywords}` : ""}
${tone ? `글의 톤: ${tone}` : "톤: 전문적이고 친근하게"}

요구사항:
1. 제목 (H1): 클릭을 유도하는 SEO 최적화 제목
2. 도입부: 독자의 관심을 끄는 2-3문단
3. 본문: 소제목(H2, H3)을 활용한 구조화된 내용 (최소 800자)
4. 결론: 핵심 요약 및 행동 촉구(CTA)
5. SEO 메타 설명: 150자 이내

마크다운 형식으로 작성해주세요.`;

  const content = await generateText(prompt);

  const titleMatch = content.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1] : topic;

  const saved = await prisma.content.create({
    data: {
      type: "BLOG",
      title,
      body: content,
      metadata: { topic, keywords, tone },
    },
  });

  return Response.json({ id: saved.id, title, body: content });
}
