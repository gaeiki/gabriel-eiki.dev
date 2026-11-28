import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { BriefcaseIcon, CalendarDaysIcon } from "@heroicons/react/24/outline";

export default function ExperienceCard({ experience, index }) {
  const { t } = useTranslation();
  const itemRef = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === "undefined"
  );

  const isLeft = index % 2 === 0;
  const highlights = t(`experience.items.${experience.id}.highlights`, {
    returnObjects: true,
  });

  useEffect(() => {
    const element = itemRef.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={itemRef}
      className={`relative flex items-start md:items-center ${
        isLeft ? "md:justify-start" : "md:justify-end"
      }`}
    >
      {/* Marcador (nó) na linha do tempo */}
      <div
        className={`absolute left-4 md:left-1/2 -translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 z-10 flex items-center justify-center transition-all duration-500 ease-out motion-reduce:transition-none ${
          isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
        }`}
        aria-hidden="true"
      >
        {experience.isCurrent && (
          <span className="absolute w-7 h-7 rounded-full bg-sky-400/35 animate-ping motion-reduce:animate-none" />
        )}
        <span
          className={`relative w-4 h-4 rounded-full border-2 border-light-100 dark:border-dark-100 shadow-md ${
            experience.isCurrent
              ? "bg-[#00d2df] ring-4 ring-sky-500/25"
              : "bg-sky-600 dark:bg-sky-400 ring-4 ring-sky-500/15"
          }`}
        />
      </div>

      {/* Conector horizontal entre o nó central e o card no desktop */}
      <div
        className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-0.5 w-8 transition-all duration-700 ease-out motion-reduce:transition-none ${
          isLeft
            ? "left-[calc(50%-2rem)] origin-right bg-gradient-to-l from-sky-500/80 to-transparent"
            : "left-1/2 origin-left bg-gradient-to-r from-sky-500/80 to-transparent"
        } ${isVisible ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"}`}
        aria-hidden="true"
      />

      {/* Card da experiência */}
      <article
        className={`w-full pl-12 md:pl-0 md:w-[calc(50%-2rem)] transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="bg-light-200/80 dark:bg-dark-200/90 border border-slate-300/80 dark:border-slate-700/80 hover:border-sky-500/60 dark:hover:border-sky-400/60 rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
          {/* Cabeçalho: Período e badge Atual */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-light-100 dark:bg-dark-300 text-gray-700 dark:text-gray-200 border border-slate-300/70 dark:border-slate-600/60">
              <CalendarDaysIcon className="w-3.5 h-3.5 text-sky-600 dark:text-[#00d2df]" />
              {t(`experience.items.${experience.id}.period`)}
            </span>

            {experience.isCurrent && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-500/15 text-sky-700 dark:text-[#00d2df] border border-sky-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-[#00d2df]" />
                {t("experience.currentBadge")}
              </span>
            )}
          </div>

          {/* Cargo e Empresa */}
          <h4 className="text-xl font-bold text-blue-900 dark:text-blue-300">
            {t(`experience.items.${experience.id}.role`)}
          </h4>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-sky-700 dark:text-[#00d2df]">
            <BriefcaseIcon className="w-4 h-4 shrink-0" />
            <span>{experience.company}</span>
          </p>

          {/* Resumo */}
          <p className="mt-3 text-justify text-sm md:text-[15px] text-gray-700 dark:text-gray-200 leading-relaxed">
            {t(`experience.items.${experience.id}.summary`)}
          </p>

          {/* Destaques */}
          {Array.isArray(highlights) && highlights.length > 0 && (
            <ul className="mt-4 space-y-2 text-sm text-gray-700 dark:text-gray-300">
              {highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-600 dark:bg-[#00d2df] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Tecnologias */}
          <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-slate-300/70 dark:border-slate-700/70">
            {experience.technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs font-medium px-2.5 py-1 rounded-md bg-sky-500/10 dark:bg-sky-400/10 text-sky-800 dark:text-sky-300 border border-sky-500/20"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
