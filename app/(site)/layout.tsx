import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { RouteFunctionIndex } from "@/components/v2/RouteFunctionIndex";
import { ConciergeChat } from "@/components/v2/ConciergeChat";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <RouteFunctionIndex />
      <Footer />
      <ConciergeChat />
    </div>
  );
}
