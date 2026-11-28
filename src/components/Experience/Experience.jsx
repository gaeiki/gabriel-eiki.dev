import { useTranslation } from "react-i18next";
import ExperienceCard from "./ExperienceCard";

const experiences = [
  {
    id: "reivax",
    company: "Reivax Automação e Controle — WEG Group",
    isCurrent: true,
    technologies: [
      "React",
      "TypeScript",
      "Electron",
      "Python",
      "Flask",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Modbus / IEC 61850",
      "GitLab CI/CD",
    ],
  },
  {
    id: "brametec",
    company: "Brametec",
    isCurrent: false,
    technologies: [
      "React",
      "JavaScript",
      "Java",
      "Kotlin",
      "PostgreSQL",
      "MySQL",
      "C/C++",
      "Figma",
    ],
  },
  {
    id: "horus",
    company: "Horus Smart Detections",
    isCurrent: false,
    technologies: [
      "Python",
      "QGIS",
      "GIS",
      "Computer Vision",
      "Machine Learning",
    ],
  },
];

export default function Experience() {
  const { t } = useTranslation();

  return (
    <section
      id="experience"
      className="relative py-16 px-6 sm:px-10 md:px-16 bg-light-100 dark:bg-dark-100 border-b border-slate-300/60 dark:border-slate-700/60 duration-300 overflow-x-clip"
    >
      <div className="flex flex-col items-center text-center mb-14">
        <h3 className="titulo-secao">{t("experience.title")}</h3>
        <p className="mt-3 text-gray-600 dark:text-gray-300 text-base md:text-lg max-w-2xl">
          {t("experience.subtitle")}
        </p>
      </div>

      <div className="relative max-w-5xl mx-auto">
        {/* Linha vertical da linha do tempo */}
        <div
          className="absolute top-0 bottom-0 left-4 md:left-1/2 md:-translate-x-1/2 w-0.5 bg-gradient-to-b from-sky-500 via-[#00d2df] to-teal-400 rounded-full"
          aria-hidden="true"
        />

        {/* Itens da linha do tempo */}
        <div className="space-y-10 md:space-y-14">
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
