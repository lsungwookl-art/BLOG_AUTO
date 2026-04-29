import { NextRequest } from "next/server";
import { generateText } from "@/lib/groq";
import { prisma } from "@/lib/prisma";
import * as cheerio from "cheerio";

async function fetchPageText(url: string): Promise<string> {
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; MirrBot/1.0)" },
    signal: AbortSignal.timeout(10000),
  });
  const html = await res.text();
  const $ = cheerio.load(html);
  $("script, style, nav, footer, header, aside").remove();
  return $("body").text().replace(/\s+/g, " ").trim().slice(0, 4000);
}

export async function POST(request: NextRequest) {
  const { url, outputType } = await request.json();

  if (!url) {
    return Response.json({ error: "URL을 입력해주세요" }, { status: 400 });
  }

  let pageText: string;
  try {
    pageText = await fetchPageText(url);
  } catch {
    return Response.json({ error: "URL에서 내용을 가져올 수 없습니다" }, { status: 422 });
  }

  const typeGuide: Record<string, string> = {
    blog: "SEO 최적화된 블로그 포스트 (마크다운, 최소 600자)",
    sns: "인스타그램/페이스북용 SNS 게시글 (이모지 포함, 300자 이내, 해시태그 포함)",
    card: "카드뉴스용 텍스트 (슬라이드 5장, 각 슬라이드별 제목+내용 3줄 이내)",
  };

  const guide = typeGuide[outputType] ?? typeGuide.blog;
  const prompt = `다음 웹페이지 내용을 바탕으로 ${guide}를 작성해주세요.\n\n원본 내용:\n${pageText}\n\n출처 URL: ${url}`;

  const body = await generateText(prompt);

  const titleMatch = body.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1] : `URL 변환: ${url.slice(0, 40)}`;

  const saved = await prisma.content.create({
    data: {
      type: "URL_CONVERT",
      title,
      body,
      metadata: { url, outputType },
    },
  });

  return Response.json({ id: saved.id, title, body });
}
