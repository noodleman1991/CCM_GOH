import { NextResponse } from "next/server";
import { prisma, safeQuery } from "@/lib/prisma";
import { authorizeCollab } from "@/lib/collaboration/service";

/**
 * GET /api/collaborations/:id/docs/:docId → { id, title, content, updatedAt }
 *
 * The doc editor polls this (cheap, private, never cached) to pick up a
 * teammate's saves: applied live when you have no unsaved edits, offered as
 * "load theirs / keep mine" when you do. Same read rule as the workspace.
 */
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string; docId: string }> }
) {
  const { id, docId } = await params;
  try {
    await authorizeCollab(id, "collab:read");
  } catch {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const r = await safeQuery(() =>
    prisma.collaborationDoc.findFirst({
      where: { id: docId, collaborationId: id },
      select: { id: true, title: true, content: true, updatedAt: true },
    })
  );
  if (!r.success) return NextResponse.json({ error: "Unavailable" }, { status: 503 });
  if (!r.data) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(
    { ...r.data, updatedAt: r.data.updatedAt.toISOString() },
    { headers: { "Cache-Control": "private, no-store" } }
  );
}
