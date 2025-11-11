import BackToTop from "@/components/BackToTop";
import DividersLayout from "@/components/DividersLayout";
import { DividersProvider } from "@/contexts/DividersContext";
import { FooterProvider } from "@/contexts/FooterContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <FooterProvider>
      <DividersProvider>
        <BackToTop />
        <DividersLayout>{children}</DividersLayout>
      </DividersProvider>
    </FooterProvider>
  );
}
