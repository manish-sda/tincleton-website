import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

const types = ["service", "post", "faq", "review"];

/** Sanity calls this when content is published, so edits appear without a new deployment. */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return NextResponse.json({ message: "Not configured" }, { status: 503 });
  const { isValidSignature, body } = await parseBody<{ _type?: string }>(req, secret, true);
  if (!isValidSignature) return NextResponse.json({ message: "Invalid signature" }, { status: 401 });
  if (!body?._type || !types.includes(body._type)) return NextResponse.json({ message: "Ignored" });
  revalidateTag(body._type, { expire: 0 });
  return NextResponse.json({ revalidated: body._type });
}
