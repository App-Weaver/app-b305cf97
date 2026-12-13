import { getServerSession, isAuthConfigured } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/db";
import { GameShell } from "@/components/GameShell";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const session = await getServerSession();
  return (
    <GameShell
      initialUser={session?.user ?? null}
      authConfigured={isAuthConfigured()}
      dbConfigured={isDatabaseConfigured()}
    />
  );
}
