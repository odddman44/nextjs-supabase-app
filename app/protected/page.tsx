import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">대시보드</h1>
        <p className="mt-1 text-muted-foreground">{data.claims.email}</p>
      </div>
      <div className="rounded-lg border p-6 text-sm text-muted-foreground">
        여기에 앱의 주요 기능을 추가하세요.
      </div>
    </div>
  );
}
