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
  { text: "Quem somos", link: "/about" },
  { text: "Contato", link: "/contact" },
];

export default function AnimatedMenu() {
  const router = useRouter();
  const pathname = usePathname();
  const [isActive, setIsActive] = useState(false);
  const { setIsMenuOpen } = useMenu();
  const { showBackToTop } = useFooter();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const itemsRef = useRef<(HTMLLIElement | null)[]>([]);
  const leftRef = useRef<(HTMLLIElement | null)[]>([]);
  // Mobile refs
  const mobilePanelRef = useRef<HTMLDivElement | null>(null);
  const mobileItemsRef = useRef<(HTMLLIElement | null)[]>([]);
  const mobileLeftRef = useRef<(HTMLLIElement | null)[]>([]);
  const hasOpenedOnce = useRef(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detecta e monitora mudanças de tamanho de tela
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
    if (panelRef.current) {
      gsap.set(panelRef.current, { xPercent: 100 });
    }
    if (mobilePanelRef.current) {
      gsap.set(mobilePanelRef.current, { xPercent: 100 });
    }
  }, []);

  useEffect(() => {
    setIsMenuOpen(isActive);
  }, [isActive, setIsMenuOpen]);

  useEffect(() => {
    if (isActive) {
      hasOpenedOnce.current = true;
      if (isMobile) {
        // Animação de abertura mobile
        const tl = gsap.timeline();
        tl.fromTo(
          mobilePanelRef.current,
          { xPercent: 100 },
          { xPercent: 0, duration: 0.5, ease: "power4.out" }
        );
        tl.fromTo(
          mobileItemsRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.08,
          },
          "-=0.3"
        );
      } else {
        // Animação de abertura desktop
        const tl = gsap.timeline();
        tl.fromTo(
          panelRef.current,
          { xPercent: 100 },
          { xPercent: 0, duration: 0.6, ease: "power4.out" }
        );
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
      }
    } else if (hasOpenedOnce.current) {
      if (isMobile) {
        // Animação de fechamento mobile
        const tl = gsap.timeline();
        const mobileItems = mobileItemsRef.current.filter(Boolean);
        if (mobileItems.length > 0) {
          tl.to(mobileItems, {
            y: 40,
            opacity: 0,
            duration: 0.5,
            ease: "power2.in",
            stagger: 0.08,
          });
        }
        if (mobilePanelRef.current) {
          tl.to(
            mobilePanelRef.current,
            { xPercent: 100, duration: 0.5, ease: "power4.in" },
            mobileItems.length > 0 ? "-=0.3" : 0
          );
        }
      } else {
        // Animação de fechamento desktop
        const tl = gsap.timeline();
        const leftItems = leftRef.current.filter(Boolean);
        const rightItems = itemsRef.current.filter(Boolean);
        if (leftItems.length > 0) {
          tl.to(leftItems, {
            y: 40,
            opacity: 0,
            duration: 0.6,
            ease: "power2.in",
            stagger: 0.1,
          });
        }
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
        if (panelRef.current) {
          tl.to(
            panelRef.current,
            { xPercent: 100, duration: 0.6, ease: "power4.in" },
            rightItems.length > 0 || leftItems.length > 0 ? "-=0.5" : 0
          );
        }
      }
    }
  }, [isActive, isMobile]);

  return (
    <>
      {!isActive && (
        <div
          onClick={() => setIsActive(true)}
          className={`fixed top-8 right-4 md:top-14 md:right-11 cursor-pointer z-1000 transition-all duration-300 ${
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
        className="hidden md:flex fixed inset-0 bg-[#737373] flex-col justify-between px-12  z-999 overflow-hidden"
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
        <ul className="flex flex-col gap-1 absolute top-[68px] left-12">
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
        </ul>

        {/* Links principais */}
        <nav className="grid grid-cols-12 row-span-2 h-full">
          <ul className="flex flex-col gap-6 col-start-6 lg:col-start-7 xl:col-start-8 2xl:col-start-9 col-span-4 h-full mt-[104px] list-none">
            {menuItems.map((item, i) => (
              <li
                key={item.link}
                ref={(el) => {
                  itemsRef.current[i] = el;
                }}
                onClick={() => router.push(item.link)}
                className={`text-[4rem] leading-[100%] w-fit border-b cursor-pointer transition-colors duration-300 whitespace-nowrap ${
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
              delay={2000}
              staggerDelay={250}
              color="black"
              isActive={isActive}
              animateOnView={false}
              closeDuration={250}
            />
          </div>
        </nav>
      </div>
      <div
        className="w-full h-dvh bg-[#737373] z-999 inset-0 fixed px-4 text-center py-8 md:hidden overflow-hidden"
        ref={mobilePanelRef}
        style={{
          pointerEvents: isActive ? "auto" : "none",
          display: isActive ? "block" : "none",
        }}
      >
        {isActive && (
          <>
            <div
              onClick={() => setIsActive(false)}
              className="w-full flex justify-end cursor-pointer z-1000"
            >
              <Image
                src={CloseButton}
                width={32}
                height={32}
                alt="close"
                className="w-8 h-8"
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
                      onClick={() => router.push(item.link)}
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
            <ul className="flex flex-col gap-1 relative bottom-24 w-full text-center">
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
            </ul>
          </>
        )}
      </div>
    </>
  );
}
