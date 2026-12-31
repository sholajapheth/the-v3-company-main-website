import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { HeaderReveal } from "@/components/site/header-reveal";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <div data-site data-theme="light" className="flex flex-1 flex-col bg-background">
      <HeaderReveal>
        <Header />
      </HeaderReveal>
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
