import { type NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

export async function GET(request: NextRequest) {
  const tag = request.nextUrl.searchParams.get("tag");
  if (tag === null) {
    return NextResponse.json({ error: "Missing tag" }, { status: 400 });
  }

  const start = Date.now();
  const device = await prisma.device.findUnique({ where: { assetTag: tag } });
  console.log("query took:", Date.now() - start, "ms");

  if (!device) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(device);
}
