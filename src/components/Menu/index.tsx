"use client";
import { useFooter } from "@/contexts/FooterContext";
import { useMenu } from "@/contexts/MenuContext";
import { gsap } from "gsap";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import CloseButton from "../../../public/assets/icons/Close-button.png";
import MenuButton from "../../../public/assets/icons/Menu-button.png";
import { useRouter } from "next/navigation";
import AnimatedSvgLogo from "../AnimatedSvgLogo";

export default function AnimatedMenu() {
  const router = useRouter();
  const [isActive, setIsActive] = useState(false);
  const { setIsMenuOpen } = useMenu();
  const { showBackToTop } = useFooter();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const itemsRef = useRef<(HTMLParagraphElement | null)[]>([]);
  const leftRef = useRef<(HTMLParagraphElement | null)[]>([]);
  const hasOpenedOnce = useRef(false);

  // Inicializa o painel fora da tela
  useEffect(() => {
    if (panelRef.current) {
      gsap.set(panelRef.current, { xPercent: 100 });
    }
  }, []);

  useEffect(() => {
    setIsMenuOpen(isActive);
  }, [isActive, setIsMenuOpen]);

  useEffect(() => {
    if (isActive) {
      hasOpenedOnce.current = true;
      const tl = gsap.timeline();

      // abre o painel
      tl.fromTo(
        panelRef.current,
        { xPercent: 100 },
        { xPercent: 0, duration: 0.6, ease: "power4.out" }
      );

      // anima links da direita
      tl.fromTo(
        itemsRef.current,
        { y: 60, opacity: 0, rotate: 5 },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          duration: 0.8,
          ease: "power4.out",
          stagger: 0.08,
        },
        "-=0.3"
      );

      // anima opções de idioma
      tl.fromTo(
        leftRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.1,
        },
        "-=0.5"
      );
    } else if (hasOpenedOnce.current) {
      // animação de fechamento - inverso da abertura
      // só executa se o menu já foi aberto pelo menos uma vez
      const tl = gsap.timeline();

      // Filtra elementos válidos
      const leftItems = leftRef.current.filter(Boolean);
      const rightItems = itemsRef.current.filter(Boolean);

      // anima opções de idioma (primeiro a sair)
      if (leftItems.length > 0) {
        tl.to(leftItems, {
          y: 40,
          opacity: 0,
          duration: 0.6,
          ease: "power2.in",
          stagger: 0.1,
        });
      }

      // anima links da direita (segundo a sair)
      if (rightItems.length > 0) {
        tl.to(
          rightItems,
          {
            y: 60,
            opacity: 0,
            rotate: 5,
            duration: 0.8,
            ease: "power4.in",
            stagger: 0.08,
          },
          leftItems.length > 0 ? "-=0.4" : 0
        );
      }

      // fecha o painel (último)
      if (panelRef.current) {
        tl.to(
          panelRef.current,
          { xPercent: 100, duration: 0.6, ease: "power4.in" },
          rightItems.length > 0 || leftItems.length > 0 ? "-=0.5" : 0
        );
      }
    }
  }, [isActive]);

  return (
    <>
      {!isActive && (
        <div
          onClick={() => setIsActive(true)}
          className={`fixed top-14 right-12 cursor-pointer z-1000 transition-all duration-300 ${
            showBackToTop
              ? "opacity-0 pointer-events-none"
              : "opacity-100 pointer-events-auto"
          }`}
        >
          <Image src={MenuButton} width={48} height={48} alt="menu" />
        </div>
      )}

      <div
        ref={panelRef}
        className="fixed inset-0 bg-[#737373] flex flex-col justify-between px-12  z-999 overflow-hidden"
        style={{
          pointerEvents: isActive ? "auto" : "none",
        }}
      >
        {/* Botão fechar */}
        {isActive && (
          <div
            onClick={() => setIsActive(false)}
            className="fixed top-14 right-12 cursor-pointer z-1000"
          >
            <Image src={CloseButton} width={32} height={32} alt="close" />
          </div>
        )}

        {/* Idiomas */}
        <div className="flex flex-col gap-1 absolute top-[68px] left-12">
          {["português", "english"].map((lang, i) => (
            <p
              key={lang}
              ref={(el) => {
                leftRef.current[i] = el;
              }}
              className={`text-[20px] h-10 ${
                i === 1 ? "text-[#464646]" : "text-black"
              }`}
            >
              {lang}
            </p>
          ))}
        </div>

        {/* Links principais */}
        <div className="grid grid-cols-12 row-span-2 h-full">
          <div className="flex flex-col gap-6 col-start-6 lg:col-start-7 xl:col-start-8 2xl:col-start-9 col-span-4 h-full mt-[104px]">
            {[
              { text: "Home", link: "/" },
              { text: "Cases", link: "/cases" },
              { text: "Quem somos", link: "/about" },
              { text: "Contato", link: "/contact" },
            ].map((item, i) => (
              <p
                key={item.link}
                ref={(el) => {
                  itemsRef.current[i] = el;
                }}
                onClick={() => router.push(item.link)}
                className="text-[4rem] leading-[100%] w-fit text-black border-b border-black cursor-pointer transition-colors duration-300 hover:text-[#c6c4c4] hover:border-[#c6c4c4] whitespace-nowrap"
              >
                {item.text}
              </p>
            ))}
          </div>
          <div className="col-start-1 col-end-13 row-start-2 self-end">
            <AnimatedSvgLogo
              className="w-full relative"
              delay={2000}
              staggerDelay={250}
              color="black"
              isActive={isActive}
              animateOnView={false}
              closeDuration={250}
            />
          </div>
        </div>
      </div>
    </>
  );
}
