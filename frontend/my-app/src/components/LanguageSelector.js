import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";

const languages = [
  { code: "en", lang: "English" },
  { code: "hi", lang: "Hindi" },
  { code: "ar", lang: "Arabic" },
];

const LanguageSelector = () => {
  const { i18n } = useTranslation();

  useEffect(() => {
    // Automatically flips the layout for Arabic
    if (i18n.dir) {
      document.body.dir = i18n.dir();
    }
  }, [i18n.language]);

  return (
    <div className="flex gap-3 p-4 bg-gray-800/80 border-b border-gray-700 backdrop-blur-sm">
      <Globe size={18} className="text-blue-500" />
      {languages.map((lng) => (
        <button
          key={lng.code}
          onClick={() => i18n.changeLanguage(lng.code)}
          className={`px-4 py-1 text-xs rounded-full font-bold transition-all ${
            i18n.language === lng.code ? "bg-blue-600 text-white shadow-lg" : "bg-gray-700 text-gray-400 hover:bg-gray-600"
          }`}
        >
          {lng.lang}
        </button>
      ))}
    </div>
  );
};

export default LanguageSelector;