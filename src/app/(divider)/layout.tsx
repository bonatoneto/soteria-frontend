import BackToTop from "@/components/BackToTop";
import { DividersProvider } from "@/contexts/DividersContext";
import { FooterProvider } from "@/contexts/FooterContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <FooterProvider>
      <DividersProvider>
        <BackToTop />
        {children}
      </DividersProvider>
    </FooterProvider>
  );
}
