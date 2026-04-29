import { prisma } from "@/lib/prisma";

export async function GET() {
  const contents = await prisma.content.findMany({
    orderBy: { createdAt: "desc" },
    select: { id: true, type: true, title: true, createdAt: true },
  });
  return Response.json(contents);
}
