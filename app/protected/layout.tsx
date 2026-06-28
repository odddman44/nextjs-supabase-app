import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex flex-1 flex-col items-center">
        <div className="flex w-full max-w-5xl flex-1 flex-col gap-8 p-8">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
