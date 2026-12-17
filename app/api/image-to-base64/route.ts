import { NextRequest, NextResponse } from "next/server";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

const getAllowedOrigin = () => {
  try {
    return new URL(BASE_URL).origin;
  } catch {
    return "";
  }
};

export async function GET(request: NextRequest) {
  const path = request.nextUrl.searchParams.get("path");

  if (!path)
    return NextResponse.json({ message: "path is required" }, { status: 400 });

  if (/^data:/i.test(path))
    return NextResponse.json({
      base64: path.replace(/^data:[^;,]+;base64,/, ""),
    });

  let url: string;

  if (/^https?:\/\//i.test(path)) {
    let parsed: URL;
    try {
      parsed = new URL(path);
    } catch {
      return NextResponse.json({ message: "invalid path" }, { status: 400 });
    }

    const allowedOrigin = getAllowedOrigin();
    if (allowedOrigin && parsed.origin !== allowedOrigin)
      return NextResponse.json({ message: "invalid origin" }, { status: 403 });

    url = parsed.toString();
  } else {
    if (!BASE_URL)
      return NextResponse.json(
        { message: "API base url is not configured" },
        { status: 500 },
      );

    url = `${BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
  }

  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok)
      return NextResponse.json(
        { message: "image fetch failed" },
        { status: response.status },
      );

    const buffer = Buffer.from(await response.arrayBuffer());

    return NextResponse.json({ base64: buffer.toString("base64") });
  } catch (error) {
    console.log("ERROR_IN_IMAGE_BASE64_ROUTE", error);
    return NextResponse.json(
      { message: "image fetch failed" },
      { status: 502 },
    );
  }
}
