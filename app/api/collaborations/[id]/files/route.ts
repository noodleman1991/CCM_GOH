import { NextRequest, NextResponse } from "next/server";
import { authorizeCollab } from "@/lib/collaboration/service";
// Prisma from lib/prisma, not generated/: SQL fragments must come from the
// same module copy as the client (see the note in lib/prisma.ts).
import { Prisma, prisma, safeQuery } from "@/lib/prisma";
import { fileUrl, r2Configured } from "@/lib/r2";

/**
 * GET /api/collaborations/[id]/files
 * Authorize collab:readFiles (MEMBERS files require membership; staff are NOT
 * auto-granted). Returns file metadata + a short-TTL URL per file. Never logged.
 */
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    await authorizeCollab(id, "collab:readFiles");
  } catch {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const r = await safeQuery(() =>
    prisma.collaborationFile.findMany({
      where: { collaborationId: id },
      orderBy: { createdAt: "desc" },
      select: { id: true, fileName: true, contentType: true, size: true, r2Key: true, createdAt: true, uploadedById: true },
      take: 200,
    })
  );
  const rows = r.success ? r.data : [];

  // How many marks/notes each PDF carries (counted in the database; the lists
  // themselves can be large).
  const pdfIds = rows.filter((f) => f.contentType === "application/pdf").map((f) => f.id);
  const notes = new Map<string, number>();
  if (pdfIds.length) {
    const counts = await safeQuery(() =>
      prisma.$queryRaw<{ fileId: string; n: number }[]>(
        Prisma.sql`SELECT "fileId", jsonb_array_length(data)::int AS n FROM "CollaborationFileAnnotations" WHERE "fileId" IN (${Prisma.join(pdfIds)}) AND jsonb_typeof(data) = 'array'`
      )
    );
    if (counts.success) for (const c of counts.data) notes.set(c.fileId, c.n);
  }

  const files = await Promise.all(
    rows.map(async (f) => ({
      id: f.id,
      fileName: f.fileName,
      contentType: f.contentType,
      size: f.size,
      createdAt: f.createdAt.toISOString(),
      uploadedById: f.uploadedById,
      // PDFs get a longer-lived URL: the reader dialog holds it open for a
      // whole session and never refreshes (a 120s link 403s mid-read).
      url: r2Configured()
        ? await fileUrl(f.r2Key, f.contentType === "application/pdf" ? 3600 : 120)
        : null,
      isPdf: f.contentType === "application/pdf",
      notes: notes.get(f.id) ?? 0,
    }))
  );

  return NextResponse.json({ files }, { headers: { "Cache-Control": "private, no-store" } });
}
