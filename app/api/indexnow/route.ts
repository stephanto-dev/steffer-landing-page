import { NextResponse } from "next/server";
import { submitToIndexNow } from "@/lib/indexnow";

type IndexNowRequestBody = {
  urls: string[];
};

export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json(
      { message: "Missing SANITY_REVALIDATE_SECRET" },
      { status: 500 },
    );
  }

  const incomingSecret =
    request.headers.get("x-revalidate-secret") ||
    new URL(request.url).searchParams.get("secret");

  if (incomingSecret !== secret) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as IndexNowRequestBody;

    if (!body.urls || !Array.isArray(body.urls)) {
      return NextResponse.json(
        { message: "Invalid request: urls array required" },
        { status: 400 },
      );
    }

    const result = await submitToIndexNow(body.urls);

    return NextResponse.json({
      submitted: result.ok,
      status: result.status,
      urls: body.urls,
      timestamp: new Date().toISOString(),
      error: result.error,
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: "Error processing request",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
