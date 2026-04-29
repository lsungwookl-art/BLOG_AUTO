import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const content = await prisma.content.findUnique({ where: { id } });
  if (!content) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(content);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await prisma.content.delete({ where: { id } });
  return Response.json({ success: true });
}
