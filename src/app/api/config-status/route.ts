import { NextResponse } from "next/server";
import { isAuthConfigured } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/db";
import { isAiConfigured } from "@/lib/ai-runtime";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    authConfigured: isAuthConfigured(),
    dbConfigured: isDatabaseConfigured(),
    aiConfigured: isAiConfigured(),
  });
}
