/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import { useFooter } from "@/contexts/FooterContext";
import { useMenu } from "@/contexts/MenuContext";
import { gsap } from "gsap";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CloseButton from "../../../public/assets/icons/Close-button.png";
import MenuButton from "../../../public/assets/icons/Menu-button.png";
import AnimatedSvgLogo from "../AnimatedSvgLogo";

const menuItems = [
  { text: "Home", link: "/" },
  { text: "Cases", link: "/cases" },
  { text: "Quem somos", link: "/quem-somos" },
  { text: "Contato", link: "/contato" },
];

export default function AnimatedMenu() {
  const router = useRouter();
  const pathname = usePathname();
  const [isActive, setIsActive] = useState(false);
  const [showMenuButton, setShowMenuButton] = useState(true);
  const { setIsMenuOpen } = useMenu();
  const { showBackToTop } = useFooter();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const itemsRef = useRef<(HTMLLIElement | null)[]>([]);
  const leftRef = useRef<(HTMLLIElement | null)[]>([]);
  const mobilePanelRef = useRef<HTMLDivElement | null>(null);
  const mobileItemsRef = useRef<(HTMLLIElement | null)[]>([]);
  const mobileLeftRef = useRef<(HTMLLIElement | null)[]>([]);
  const animationRef = useRef<gsap.core.Timeline | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Detecta mudanças de tamanho de tela
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Inicializa o painel fora da tela
  useEffect(() => {
    const panel = isMobile ? mobilePanelRef.current : panelRef.current;
    if (panel) {
      gsap.set(panel, { xPercent: 100 });
    }
  }, [isMobile]);

  useEffect(() => {
    setIsMenuOpen(isActive);
  }, [isActive, setIsMenuOpen]);

  useEffect(() => {
    // Cancela qualquer animação em andamento
    if (animationRef.current) {
      animationRef.current.kill();
    }

    const panel = isMobile ? mobilePanelRef.current : panelRef.current;
    if (!panel) return;

    if (isActive) {
      setShowMenuButton(false);

      // Habilita a visibilidade
      panel.style.visibility = "visible";
      panel.style.pointerEvents = "auto";

      const tl = gsap.timeline();
      animationRef.current = tl;

      if (isMobile) {
        // Animação de abertura mobile
        tl.fromTo(
          mobilePanelRef.current,
          { xPercent: 100 },
          { xPercent: 0, duration: 0.5, ease: "power4.out" }
        );
        tl.fromTo(
          mobileItemsRef.current.filter(Boolean),
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: "power2.out",
            stagger: 0.1,
          },
          "-=0.3"
        );
        tl.fromTo(
          mobileLeftRef.current.filter(Boolean),
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
            stagger: 0.05,
          },
          "-=0.4"
        );
      } else {
        // Animação de abertura desktop
        tl.fromTo(
          panelRef.current,
          { xPercent: 100 },
          { xPercent: 0, duration: 1.0, ease: "power4.out" }
        );
        tl.fromTo(
          itemsRef.current.filter(Boolean),
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.3,
            ease: "power2.out",
            stagger: 0.1,
          },
          "-=0.3"
        );
        tl.fromTo(
          leftRef.current.filter(Boolean),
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
      }
    } else {
      // Animação de fechamento
      const tl = gsap.timeline({
        onComplete: () => {
          panel.style.visibility = "hidden";
          panel.style.pointerEvents = "none";
          // Mostra o botão do menu só após a animação terminar
          setShowMenuButton(true);
        },
      });
      animationRef.current = tl;

      if (isMobile) {
        // Animação de fechamento mobile
        const mobileItems = mobileItemsRef.current.filter(Boolean);
        const mobileLeft = mobileLeftRef.current.filter(Boolean);

        if (mobileLeft.length > 0) {
          tl.to(mobileLeft, {
            y: 20,
            opacity: 0,
            duration: 0.4,
            ease: "power2.in",
            stagger: 0.05,
          });
        }

        if (mobileItems.length > 0) {
          tl.to(
            mobileItems,
            {
              y: 20,
              opacity: 0,
              duration: 0.7,
              ease: "power2.in",
              stagger: 0.08,
            },
            "-=0.3"
          );
        }

        if (mobilePanelRef.current) {
          tl.to(
            mobilePanelRef.current,
            { xPercent: 100, duration: 0.5, ease: "power4.in" },
            "-=0.2"
          );
        }
      } else {
        // Animação de fechamento desktop
        const leftItems = leftRef.current.filter(Boolean);
        const rightItems = itemsRef.current.filter(Boolean);

        if (leftItems.length > 0) {
          tl.to(leftItems, {
            y: 40,
            opacity: 0,
            duration: 0.5,
            ease: "power2.in",
            stagger: 0.08,
          });
        }

        if (rightItems.length > 0) {
          tl.to(
            rightItems,
            {
              y: 20,
              opacity: 0,
              duration: 0.8,
              ease: "power2.in",
              stagger: 0.08,
            },
            "-=0.3"
          );
        }

        if (panelRef.current) {
          tl.to(
            panelRef.current,
            { xPercent: 100, duration: 0.6, ease: "power4.in" },
            "-=0.3"
          );
        }
      }
    }
  }, [isActive, isMobile]);

  const handleNavigation = (link: string) => {
    // Se o link é o mesmo da página atual, recarrega a página
    if (pathname === link) {
      window.location.reload();
    } else {
      router.push(link);
    }
  };

  return (
    <>
      {showMenuButton && (
        <div
          onClick={() => setIsActive(true)}
          className={`fixed top-8 right-4 md:top-14 md:right-11 cursor-pointer! z-1000 transition-all duration-500
            ${
              showBackToTop
                ? "opacity-0 pointer-events-none"
                : "opacity-100 pointer-events-auto"
            }
          `}
          style={{ mixBlendMode: "plus-lighter" }}
        >
          <div className="relative min-h-12 min-w-12 3xl:min-h-16 3xl:min-w-16 4xl:min-h-24 4xl:min-w-24">
            <Image
              src={MenuButton}
              width={48}
              height={48}
              alt="menu"
              className="relative invert w-full h-full"
            />
          </div>
        </div>
      )}

      <div
        ref={panelRef}
        className="hidden md:flex fixed bg-[#737373] flex-col justify-between px-12 z-999 top-0 left-0 right-0 bottom-0"
        style={{
          visibility: "hidden",
          pointerEvents: "none",
        }}
      >
        {/* Botão fechar desktop */}
        <div
          onClick={() => setIsActive(false)}
          className="fixed top-14 right-12 cursor-pointer z-1000"
        >
          <Image src={CloseButton} width={48} height={48} alt="close" className="min-h-12 min-w-12 3xl:min-h-16 3xl:min-w-16 4xl:min-h-24 4xl:min-w-24"/>
        </div>

        {/* Idiomas */}
        {/* <ul className="flex flex-col gap-1 absolute top-16 left-12">
          {["português", "english"].map((lang, i) => (
            <li
              key={lang}
              ref={(el) => {
                leftRef.current[i] = el;
              }}
              className={`text-[20px] h-10 ${
                i === 1 ? "text-[#464646]" : "text-black"
              }`}
            >
              {lang}
            </li>
          ))}
        </ul> */}

        {/* Links principais */}
        <nav className="grid grid-cols-12 row-span-2 h-full">
          <ul className="flex flex-col gap-6 col-start-6 lg:col-start-7 xl:col-start-8 2xl:col-start-9 col-span-4 h-full mt-[9.63vh] list-none">
            {menuItems.map((item, i) => (
              <li
                key={item.link}
                ref={(el) => {
                  itemsRef.current[i] = el;
                }}
                onClick={() => handleNavigation(item.link)}
                className={`text-[4.167vw] leading-[100%] w-fit border-b cursor-pointer transition-colors duration-300 whitespace-nowrap ${
                  pathname === item.link
                    ? "text-basic-off-white border-basic-off-white"
                    : "text-black border-black hover:text-basic-off-white hover:border-basic-off-white"
                }`}
              >
                {item.text}
              </li>
            ))}
          </ul>
          <div className="col-start-1 col-end-13 row-start-2 self-end">
            <AnimatedSvgLogo
              className="w-full relative"
              delay={1000}
              color="black"
              isActive={isActive}
              animateOnView={false}
              closeDuration={800}
            />
          </div>
        </nav>
      </div>
      <div
        className="w-full h-dvh bg-[#737373] z-999 fixed px-4 text-center py-8 md:hidden top-0 left-0 right-0 bottom-0"
        ref={mobilePanelRef}
        style={{
          visibility: "hidden",
          pointerEvents: "none",
        }}
      >
        {/* Botão fechar mobile */}
        <div
          onClick={() => setIsActive(false)}
          className="w-full flex justify-end cursor-pointer z-1000"
        >
          <Image
            src={CloseButton}
            width={32}
            height={32}
            alt="close"
            className="w-12 h-12"
          />
        </div>
        <div className="flex w-full h-full items-center justify-center">
          <nav>
            <ul className="flex flex-col gap-6 items-center pb-12">
              {menuItems.map((item, i) => (
                <li
                  key={item.link}
                  ref={(el) => {
                    mobileItemsRef.current[i] = el;
                  }}
                  onClick={() => handleNavigation(item.link)}
                  className={`text-[2.25rem] leading-[100%] w-fit border-b cursor-pointer whitespace-nowrap ${
                    pathname === item.link
                      ? "text-basic-off-white border-basic-off-white"
                      : "text-black border-black hover:text-basic-off-white hover:border-basic-off-white"
                  }`}
                >
                  {item.text}
                </li>
              ))}
            </ul>
          </nav>
        </div>
        {/* <ul className="flex flex-col gap-1 relative bottom-32 w-full text-center">
          {["português", "english"].map((lang, i) => (
            <li
              key={lang}
              ref={(el) => {
                mobileLeftRef.current[i] = el;
              }}
              className={`text-[1.25rem] leading-[100%] p-2 ${
                i === 1 ? "text-[#464646]" : "text-black"
              }`}
            >
              {lang}
            </li>
          ))}
        </ul> */}
      </div>
    </>
  );
}
