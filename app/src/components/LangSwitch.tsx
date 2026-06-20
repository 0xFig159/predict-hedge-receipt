import { useTranslation } from "react-i18next";

export default function LangSwitch() {
  const { i18n } = useTranslation();

  const toggle = () => {
    const next = i18n.language.startsWith("zh") ? "en" : "zh";
    i18n.changeLanguage(next);
  };

  return (
    <button
      className="lang-switch"
      onClick={toggle}
      aria-label={i18n.language.startsWith("zh") ? "Switch to English" : "切换到中文"}
    >
      {i18n.language.startsWith("zh") ? "EN" : "中文"}
    </button>
  );
}
