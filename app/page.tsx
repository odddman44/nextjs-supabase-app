import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex flex-1 flex-col items-center justify-center gap-12 p-8 text-center">
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            My App
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            Next.js + Supabase 스타터킷 기반 프로젝트입니다.
          </p>
        </div>
        <div className="flex gap-4">
          <Button asChild size="lg">
            <Link href="/auth/sign-up">시작하기</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/auth/login">로그인</Link>
          </Button>
        </div>
        <div className="grid max-w-3xl grid-cols-1 gap-4 text-left sm:grid-cols-3">
          <div className="rounded-lg border p-4">
            <h3 className="font-semibold">🔐 인증</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              이메일/비밀번호 + Google OAuth, 세션 관리 포함
            </p>
          </div>
          <div className="rounded-lg border p-4">
            <h3 className="font-semibold">🗄️ 데이터베이스</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Supabase PostgreSQL + RLS, profiles 테이블 기본 제공
            </p>
          </div>
          <div className="rounded-lg border p-4">
            <h3 className="font-semibold">🎨 UI</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              shadcn/ui + Tailwind CSS, 다크모드 기본 지원
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
