import { NextResponse } from "next/server";
import { draftMode } from "next/headers";
import { getActor } from "@/lib/authz";
import { isStaff } from "@/lib/authz-core";
import { getPayload } from "payload";
import config from "@payload-config";
import { projectPagePath, safePreviewPath } from "@/lib/preview/safe-path";

/**
 * Live preview's entry point (spec §3.4): turns on draft mode for staff and
 * sends them to the page, which then reads its newest draft. The Payload admin
 * opens this in its preview frame (same site, so the sign-in comes along).
 * Only site paths are accepted — never a redirect to somewhere else.
 */
export async function GET(request: Request) {
  const actor = await getActor();
  if (!actor || !isStaff(actor)) return NextResponse.json({ error: "Not allowed" }, { status: 403 });

  const params = new URL(request.url).searchParams;
  // A project page names itself by id: its address needs its project's slug (2026-11-20).
  const projectPage = params.get("projectPage");
  let projectPath: string | null = null;
  if (projectPage) {
    const payload = await getPayload({ config });
    const doc = await payload
      .findByID({ collection: "projectPages", id: projectPage, draft: true, depth: 1, overrideAccess: true, disableErrors: true })
      .catch(() => null);
    projectPath = projectPagePath(doc as { slug?: unknown; project?: unknown } | null, params.get("locale") ?? undefined);
    if (!projectPath) return NextResponse.json({ error: "Save the page once (with its project) to preview it." }, { status: 400 });
  }
  const path = projectPath ?? safePreviewPath(params.get("path"));
  if (!path) return NextResponse.json({ error: "That isn't a page on this site." }, { status: 400 });

  (await draftMode()).enable();
  return NextResponse.redirect(new URL(path, request.url), 307);
}
