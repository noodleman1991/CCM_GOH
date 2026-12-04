import { NextRequest, NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { prisma } from "@/lib/prisma"
import { rateLimitRequest } from "@/lib/rate-limit-route"
import { readDraftBody } from "@/lib/profile/draft"

/**
 * The signed-in member's private profile draft (see lib/profile/draft.ts).
 * Every handler is scoped to the caller: nobody else can read or change it,
 * and nothing here reaches the public profile. Publishing goes through
 * PUT /api/profile, which then clears this.
 */

const PRIVATE = { "Cache-Control": "private, no-store" }

export async function GET() {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const draft = await prisma.profileDraft.findUnique({
    where: { userId },
    select: { fields: true, updatedAt: true },
  })
  return NextResponse.json({ draft }, { headers: PRIVATE })
}

/** Autosave: keeps `{ fields }` as the draft; no fields left means no draft. */
export async function PUT(request: NextRequest) {
  // The editor saves 1.5 s after typing stops and at most every 3 s, so a
  // long session stays well under this.
  const limited = await rateLimitRequest(request, "profile:draft", { limit: 300, windowSeconds: 600 })
  if (limited) return limited

  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const parsed = readDraftBody(await request.text())
  if (!parsed.ok) {
    return NextResponse.json(
      { error: parsed.reason === "too_large" ? "Draft too large" : "Invalid draft", code: parsed.reason },
      { status: parsed.reason === "too_large" ? 413 : 400 }
    )
  }

  if (Object.keys(parsed.fields).length === 0) {
    await prisma.profileDraft.deleteMany({ where: { userId } })
    return NextResponse.json({ draft: null }, { headers: PRIVATE })
  }

  const fields = parsed.fields as object
  const draft = await prisma.profileDraft.upsert({
    where: { userId },
    create: { userId, fields },
    update: { fields },
    select: { updatedAt: true },
  })
  return NextResponse.json({ savedAt: draft.updatedAt }, { headers: PRIVATE })
}

/** Discard: the editor goes back to the live profile. */
export async function DELETE(request: NextRequest) {
  const limited = await rateLimitRequest(request, "profile:draft", { limit: 300, windowSeconds: 600 })
  if (limited) return limited

  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  await prisma.profileDraft.deleteMany({ where: { userId } })
  return NextResponse.json({ draft: null }, { headers: PRIVATE })
}
