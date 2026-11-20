import { NextRequest, NextResponse } from "next/server";
import { authorizeCollab } from "@/lib/collaboration/service";
import { prisma } from "@/lib/prisma";
import { fileUrl, r2Configured } from "@/lib/r2";

/**
 * GET /api/collaborations/[id]/files/[fileId] → 302 to the file.
 *
 * Members-only files are served by short-lived signed links. The file list
 * used to carry them directly, so a "Download" clicked a few minutes after
 * the list loaded hit an expired link. This signs a fresh one per click,
 * after the same read check as the list. The link itself is never logged.
 */
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string; fileId: string }> }) {
  const { id, fileId } = await params;
  try {
    await authorizeCollab(id, "collab:readFiles");
  } catch {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (!r2Configured()) return NextResponse.json({ error: "File storage is not configured." }, { status: 503 });

  const file = await prisma.collaborationFile.findUnique({
    where: { id: fileId },
    select: { collaborationId: true, r2Key: true },
  });
  if (!file || file.collaborationId !== id) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const res = NextResponse.redirect(await fileUrl(file.r2Key, 60), 302);
  res.headers.set("Cache-Control", "private, no-store");
  res.headers.set("Referrer-Policy", "no-referrer");
  return res;
}
