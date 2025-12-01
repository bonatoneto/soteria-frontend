import BackToTop from "@/components/BackToTop";
import { DividersProvider } from "@/contexts/DividersContext";
import { FooterProvider } from "@/contexts/FooterContext";
import { MenuProvider } from "@/contexts/MenuContext";
import { VideoProvider } from "@/contexts/VideoContext";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { GoogleTagManager } from "@next/third-parties/google";

const soteriaDiatype = localFont({
  src: [
    {
      path: "../../public/fonts/SoteriaDiatype-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/SoteriaDiatype-Regular.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-soteria",
  display: "block",
});

export const metadata: Metadata = {
  title: "Soteria - Orquestradores de Mudanças para o Futuro",
  description: "Consultoria boutique que transforma empresas através de estratégia, tecnologia e pessoas. Orquestramos sua jornada para o futuro com profundidade e maestria.",
  appleWebApp: {
    title: "Soteria - Orquestradores de Mudanças para o Futuro",
    statusBarStyle: "black",
    capable: true,
  },
  alternates: {
    canonical: '/',
  },
  keywords: [
    'Transformação Digital',
    'Consultoria Salesforce',
    'CRM Salesforce',
    'Estratégia Empresarial',
    'Cultura Organizacional',
    'Automação de Processos',
    'Marketing Cloud',
    'Sales Cloud',
    'Service Cloud',
    'Digital Engagement',
    'WhatsApp Business',
    'Inteligência Artificial',
    'Business Intelligence',
    'Customer Experience',
    'Jornada do Cliente',
    'Implementação CRM',
    'Consultoria Tecnológica',
    'Transformação Cultural',
    'Diagnóstico Empresarial',
    'Data Analytics',
    'Integração de Sistemas',
    'Planejamento Estratégico',
    'Design Organizacional',
    'Soteria',
  ],
  openGraph: {
    title: 'Soteria | Transformação Digital, CRM e Estratégia Empresarial',
    description:
      'Consultoria estratégica que conecta estratégia, cultura e tecnologia. Especialistas em Salesforce, transformação digital e crescimento sustentável para empresas de alto impacto.',
    // url: 'https://soteria.com.br',
    siteName: 'Soteria',
    // images: [
    //   {
    //     url: '/og-image.png',
    //     width: 1200,
    //     height: 630,
    //     alt: 'Soteria - Transformação Digital e Estratégia Empresarial',
    //   },
    // ],
    locale: 'pt_BR',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/favicon.ico',
        sizes: '32x32',
      },
      {
        url: '/favicon.svg',
        type: 'image/svg+xml',
      },
      {
        url: '/favicon-16x16.png',
        type: 'image/png',
        sizes: '96x96',
      },
      {
        url: '/favicon-32x32.png',
        type: 'image/png',
        sizes: '32x32',
      },
      {
        url: '/favicon-16x16.png',
        type: 'image/png',
        sizes: '16x16',
      },
    ],
    apple: [
      {
        url: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // const jsonLd = {
  //   "@context": "https://schema.org",
  //   "@type": "ProfessionalService",
  //   "name": "Soteria",
  //   "description": "Consultoria estratégica especializada em transformação digital, implementação de CRM Salesforce, cultura organizacional e tecnologia.",
  //   "url": "https://soteria.com.br",
  //   "logo": "https://soteria.com.br/assets/logos/SoteriaLogo.svg",
  //   "image": "https://soteria.com.br/og-image.png",
  //   "telephone": "+55-11-XXXX-XXXX",
  //   "address": {
  //     "@type": "PostalAddress",
  //     "addressCountry": "BR",
  //     "addressLocality": "Brasil"
  //   },
  //   "sameAs": [
  //     "https://www.linkedin.com/company/soteria"
  //   ],
  //   "areaServed": {
  //     "@type": "Country",
  //     "name": "Brasil"
  //   },
  //   "serviceType": [
  //     "Transformação Digital",
  //     "Consultoria Salesforce",
  //     "Implementação CRM",
  //     "Cultura Organizacional",
  //     "Estratégia Empresarial",
  //     "Automação de Processos",
  //     "Business Intelligence",
  //     "Customer Experience"
  //   ],
  //   "priceRange": "$$$$",
  //   "knowsAbout": [
  //     "Salesforce",
  //     "CRM",
  //     "Marketing Cloud",
  //     "Sales Cloud",
  //     "Service Cloud",
  //     "Digital Engagement",
  //     "Inteligência Artificial",
  //     "Data Analytics"
  //   ]
  // };

  return (
    <html lang="pt-BR" className={soteriaDiatype.variable}>
      <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID!} />
      <body className={`font-(family-name:--font-soteria) antialiased`}>
        {/* <Script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        /> */}
        <VideoProvider>
          <DividersProvider>
            <FooterProvider>
              <MenuProvider>
                <BackToTop />
                {children}
              </MenuProvider>
            </FooterProvider>
          </DividersProvider>
        </VideoProvider>
      </body>
    </html>
  );
}
