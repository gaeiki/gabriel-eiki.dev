import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import NavLinks from "../NavLinks/NavLinks";
import ToggleTheme from "../ToggleTheme/ToggleTheme";
import LanguageSelector from "../LanguageSelector/LanguageSelector";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";

const MOBILE_BREAKPOINT = 768;
const MIN_SWIPE_DISTANCE = 55;
const HORIZONTAL_DOMINANCE_RATIO = 1.5;
const RIGHT_ACTIVATION_ZONE_RATIO = 0.35;
const MAX_SWIPE_DURATION_MS = 800;

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);
  const { t } = useTranslation();
  const openMenuRef = useRef(openMenu);
  const touchStartRef = useRef(null);

  useEffect(() => {
    openMenuRef.current = openMenu;
  }, [openMenu]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && openMenuRef.current) {
        setOpenMenu(false);
      }
    };

    const handleTouchStart = (event) => {
      if (window.innerWidth >= MOBILE_BREAKPOINT) return;
      if (event.touches.length !== 1) {
        touchStartRef.current = null;
        return;
      }

      const target = event.target;
      if (
        !openMenuRef.current &&
        target instanceof Element &&
        target.closest(".swiper")
      ) {
        touchStartRef.current = null;
        return;
      }

      const touch = event.touches[0];
      touchStartRef.current = {
        x: touch.clientX,
        y: touch.clientY,
        time: Date.now(),
      };
    };

    const handleTouchCancel = () => {
      touchStartRef.current = null;
    };

    const handleTouchEnd = (event) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;

      if (!start || window.innerWidth >= MOBILE_BREAKPOINT) return;
      if (event.changedTouches.length !== 1) return;

      const touch = event.changedTouches[0];
      const deltaX = touch.clientX - start.x;
      const deltaY = touch.clientY - start.y;
      const elapsed = Date.now() - start.time;

      if (elapsed > MAX_SWIPE_DURATION_MS) return;
      if (Math.abs(deltaX) < MIN_SWIPE_DISTANCE) return;
      if (Math.abs(deltaX) <= Math.abs(deltaY) * HORIZONTAL_DOMINANCE_RATIO) {
        return;
      }

      if (!openMenuRef.current) {
        const rightZoneStart =
          window.innerWidth * (1 - RIGHT_ACTIVATION_ZONE_RATIO);
        if (deltaX < 0 && start.x >= rightZoneStart) {
          setOpenMenu(true);
        }
      } else if (deltaX > 0) {
        setOpenMenu(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchcancel", handleTouchCancel, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchcancel", handleTouchCancel);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  const menuLinks = [
    { name: t("nav.home"), link: "#home" },
    { name: t("nav.about"), link: "#about" },
    { name: t("nav.experience"), link: "#experience" },
    { name: t("nav.portfolio"), link: "#portfolio" },
    { name: t("nav.skills"), link: "#skills" },
    { name: t("nav.contact"), link: "#contact" },
  ];

  return (
    <header>
      <nav className="navbar">
        <div className="h-20 flex items-center justify-between">
          <div className="mx-7">
            <h4>
              <a href="#home" className="text-sky-600 text-xl hover:text-teal-400 transition duration-300">
                ‹GEO/›
              </a>
            </h4>
          </div>

          <div className="text-gray-100 hidden md:block px-7 py-2">
            <NavLinks />
          </div>

          <div className="hidden md:flex items-center gap-4 px-7">
            <LanguageSelector />
            <div className="hover:scale-110 duration-300">
              <ToggleTheme />
            </div>
          </div>

          {/* Botão Hambúrguer Mobile */}
          <div
            onClick={() => setOpenMenu(!openMenu)}
            className={`z-[999] p-7 md:hidden cursor-pointer ${
              openMenu ? "text-gray-100" : "text-gray-700 dark:text-gray-500"
            }`}
          >
            {openMenu ? <XMarkIcon className="h-10" /> : <Bars3Icon className="h-10" />}
          </div>

          {/* Backdrop para fechar o menu ao clicar/tocar fora */}
          <div
            data-testid="mobile-menu-backdrop"
            onClick={() => setOpenMenu(false)}
            className={`md:hidden fixed inset-0 h-screen w-screen bg-black/50 backdrop-blur-[1px] transition-opacity duration-300 z-[997] ${
              openMenu
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            }`}
          />

          {/* Menu Lateral Mobile */}
          <div
            aria-hidden={!openMenu}
            className={`md:hidden fixed w-3/4 sm:w-2/3 max-w-xs h-screen px-5 sm:px-7 py-2 top-0 right-0 bg-light-300 dark:bg-dark-300 duration-300 z-[998] overflow-hidden ${
              openMenu
                ? "translate-x-0 shadow-2xl"
                : "translate-x-full pointer-events-none"
            }`}
          >
            <ul className="flex flex-col justify-center items-end h-full gap-8 py-2 text-xl">
              {menuLinks.map((menu, i) => (
                <li key={i} className="px-2 sm:px-6 text-gray-100 hover:text-[#9346bc]">
                  <a onClick={() => setOpenMenu(false)} href={menu.link}>
                    {menu.name}
                  </a>
                </li>
              ))}
              <li className="px-2 sm:px-6 max-w-full">
                <LanguageSelector isMobile={true} />
              </li>
              <li className="px-2 sm:px-6">
                <ToggleTheme />
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
