import { useTranslation } from "react-i18next";
import { useState, useRef, useEffect, useId } from "react";
import { GlobeAltIcon } from "@heroicons/react/24/outline";

function BrazilFlag({ className = "w-5 h-3.5" }) {
  const clipId = useId();
  return (
    <svg
      viewBox="0 0 28 20"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="14" cy="10" r="4.5" />
        </clipPath>
      </defs>
      <rect width="28" height="20" fill="#009B3A" />
      <polygon points="14,2 26,10 14,18 2,10" fill="#FEDF00" />
      <circle cx="14" cy="10" r="4.5" fill="#002776" />
      <path
        d="M8.5 8.8 Q14.2 7.5 19.5 11.2"
        stroke="#FFFFFF"
        strokeWidth="1.1"
        fill="none"
        clipPath={`url(#${clipId})`}
      />
    </svg>
  );
}

function UsaFlag({ className = "w-5 h-3.5" }) {
  return (
    <svg
      viewBox="0 0 28 20"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="28" height="20" fill="#B22234" />
      <rect y="1.54" width="28" height="1.54" fill="#FFFFFF" />
      <rect y="4.62" width="28" height="1.54" fill="#FFFFFF" />
      <rect y="7.69" width="28" height="1.54" fill="#FFFFFF" />
      <rect y="10.77" width="28" height="1.54" fill="#FFFFFF" />
      <rect y="13.85" width="28" height="1.54" fill="#FFFFFF" />
      <rect y="16.92" width="28" height="1.54" fill="#FFFFFF" />
      <rect width="12.6" height="10.77" fill="#3C3B6E" />
      <g fill="#FFFFFF">
        <circle cx="2.2" cy="2" r="0.55" />
        <circle cx="4.9" cy="2" r="0.55" />
        <circle cx="7.6" cy="2" r="0.55" />
        <circle cx="10.3" cy="2" r="0.55" />
        <circle cx="3.55" cy="3.8" r="0.55" />
        <circle cx="6.25" cy="3.8" r="0.55" />
        <circle cx="8.95" cy="3.8" r="0.55" />
        <circle cx="2.2" cy="5.6" r="0.55" />
        <circle cx="4.9" cy="5.6" r="0.55" />
        <circle cx="7.6" cy="5.6" r="0.55" />
        <circle cx="10.3" cy="5.6" r="0.55" />
        <circle cx="3.55" cy="7.4" r="0.55" />
        <circle cx="6.25" cy="7.4" r="0.55" />
        <circle cx="8.95" cy="7.4" r="0.55" />
        <circle cx="2.2" cy="9.1" r="0.55" />
        <circle cx="4.9" cy="9.1" r="0.55" />
        <circle cx="7.6" cy="9.1" r="0.55" />
        <circle cx="10.3" cy="9.1" r="0.55" />
      </g>
    </svg>
  );
}

function SpainFlag({ className = "w-5 h-3.5" }) {
  return (
    <svg
      viewBox="0 0 28 20"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="28" height="20" fill="#AA151B" />
      <rect y="5" width="28" height="10" fill="#F1BF00" />
      <g transform="translate(6.2, 6.4)">
        <rect x="0" y="2.2" width="0.8" height="4.4" fill="#AD1519" />
        <rect x="4.4" y="2.2" width="0.8" height="4.4" fill="#AD1519" />
        <path d="M1.1 2.2 H4.1 V5.1 C4.1 6.1 2.6 6.8 2.6 6.8 C2.6 6.8 1.1 6.1 1.1 5.1 Z" fill="#AD1519" />
        <rect x="1.5" y="2.6" width="1" height="1.2" fill="#F1BF00" />
        <rect x="2.7" y="3.9" width="1" height="1.2" fill="#F1BF00" />
        <path d="M1.4 1.6 C1.4 0.8 3.8 0.8 3.8 1.6 Z" fill="#AD1519" />
        <rect x="1.3" y="1.6" width="2.6" height="0.4" fill="#C89B00" />
      </g>
    </svg>
  );
}

const languages = [
  { code: "pt", label: "PT", fullName: "Português", Flag: BrazilFlag },
  { code: "en", label: "EN", fullName: "English", Flag: UsaFlag },
  { code: "es", label: "ES", fullName: "Español", Flag: SpainFlag },
];

export default function LanguageSelector({ isMobile = false }) {
  const { i18n, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentLangCode = (i18n.resolvedLanguage || i18n.language || "pt").split("-")[0];
  const currentLang = languages.find((l) => l.code === currentLangCode) || languages[0];
  const CurrentFlag = currentLang.Flag;

  const handleLanguageChange = (code) => {
    i18n.changeLanguage(code);
    setIsOpen(false);
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (isMobile) {
    return (
      <div className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2 py-2 max-w-full">
        <span className="text-sm text-gray-300 flex items-center shrink-0">
          <GlobeAltIcon className="w-5 h-5 text-sky-400" />
        </span>
        <div className="flex flex-wrap justify-end gap-1.5 sm:gap-2">
          {languages.map(({ code, label, fullName, Flag }) => (
            <button
              key={code}
              type="button"
              onClick={() => handleLanguageChange(code)}
              className={`px-2 py-1 text-xs sm:text-sm rounded-md transition-all duration-200 flex items-center gap-1 font-medium border ${
                currentLangCode === code
                  ? "bg-sky-600/30 border-sky-400 text-sky-300 font-bold shadow-sm"
                  : "border-gray-600/40 text-gray-300 hover:border-sky-400/60 hover:text-white"
              }`}
              title={fullName}
            >
              <Flag className="w-4 h-3 sm:w-5 sm:h-3.5 rounded-[2px] shrink-0 shadow-sm" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-400/30 dark:border-gray-600/50 hover:border-sky-500/80 bg-light-100/40 dark:bg-dark-100/40 text-gray-800 dark:text-gray-100 transition-all duration-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-500/50"
        aria-label={t("language.select")}
      >
        <CurrentFlag className="w-5 h-3.5 rounded-[2px] shrink-0 shadow-sm" />
        <span className="tracking-wide uppercase">{currentLang.label}</span>
        <svg
          className={`w-3.5 h-3.5 transition-transform duration-200 text-gray-500 dark:text-gray-300 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-36 rounded-lg bg-light-100 dark:bg-dark-200 border border-gray-200 dark:border-gray-700 shadow-xl py-1 z-50 animate-fadeIn backdrop-blur-sm">
          {languages.map(({ code, fullName, Flag }) => (
            <button
              key={code}
              type="button"
              onClick={() => handleLanguageChange(code)}
              className={`w-full text-left px-3 py-2 text-sm flex items-center justify-between transition-colors duration-150 ${
                currentLangCode === code
                  ? "bg-sky-500/15 text-sky-600 dark:text-sky-400 font-semibold"
                  : "text-gray-700 dark:text-gray-200 hover:bg-gray-200/50 dark:hover:bg-gray-700/50"
              }`}
            >
              <span className="flex items-center gap-2">
                <Flag className="w-5 h-3.5 rounded-[2px] shrink-0 shadow-sm" />
                <span>{fullName}</span>
              </span>
              {currentLangCode === code && (
                <span className="text-xs text-sky-500 font-bold">✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
