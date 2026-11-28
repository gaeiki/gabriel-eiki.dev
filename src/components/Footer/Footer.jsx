import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="p-4 text-center flex flex-col items-center justify-center bg-light-500 dark:bg-dark-400 duration-300">
      <h4 className="text-gray-200 dark:text-gray-100 text-md duration-300">
        {t("footer.developedBy")}
        <span className="text-transparent font-semibold bg-clip-text bg-gradient-to-r from-sky-600 to-teal-400">
          Gabriel Eiki
        </span>
      </h4>
      <p className="text-gray-200 dark:text-gray-100 text-sm duration-300">
        &#169; 2026
      </p>
    </footer>
  );
}
