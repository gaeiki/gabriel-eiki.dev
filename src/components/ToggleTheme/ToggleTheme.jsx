import { MoonIcon, SunIcon } from "@heroicons/react/24/solid";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../context/ThemeContext";

export default function ToggleTheme() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useTranslation();

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t("theme.switchToLight") : t("theme.switchToDark")}
      className="flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-sky-500/50 rounded-lg p-1"
    >
      {isDark ? (
        <SunIcon className="h-9 text-gray-100 cursor-pointer" />
      ) : (
        <MoonIcon className="h-9 text-gray-100 cursor-pointer" />
      )}
    </button>
  );
}
