import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { useTranslation } from "next-i18next";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const { t } = useTranslation("common");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();

  const isActive = (path: string) => router.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-lg no-print">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#e94560] via-[#ff6b35] to-[#f39c12] flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all group-hover:scale-105">
              <svg
                className="w-7 h-7 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2C8.43 2 5.23 3.54 3.01 6L12 22l8.99-16C18.77 3.54 15.57 2 12 2zM7 7c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2zm5 8c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
              </svg>
            </div>
            <div className="hidden sm:block">
              <span className="text-2xl font-bold gradient-text">
                {t("site_name")}
              </span>
              <p className="text-xs text-gray-500">{t("site_tagline")}</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className={`relative font-medium transition-colors animated-underline ${
                isActive("/")
                  ? "text-[#e94560]"
                  : "text-gray-700 hover:text-[#e94560]"
              }`}
            >
              {t("home")}
            </Link>
            <Link
              href="/recipes"
              className={`relative font-medium transition-colors animated-underline ${
                isActive("/recipes")
                  ? "text-[#e94560]"
                  : "text-gray-700 hover:text-[#e94560]"
              }`}
            >
              {t("all_recipes")}
            </Link>
            <Link
              href="/#featured"
              className="relative font-medium text-gray-700 hover:text-[#e94560] transition-colors animated-underline"
            >
              {t("featured_recipes")}
            </Link>

            <div className="h-6 w-px bg-gray-300"></div>

            <LanguageSwitcher />
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 animate-fadeIn">
            <nav className="flex flex-col gap-4">
              <Link
                href="/"
                className={`font-medium px-4 py-2 rounded-lg transition-colors ${
                  isActive("/")
                    ? "bg-gradient-to-r from-[#e94560]/10 to-[#ff6b35]/10 text-[#e94560]"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {t("home")}
              </Link>
              <Link
                href="/recipes"
                className={`font-medium px-4 py-2 rounded-lg transition-colors ${
                  isActive("/recipes")
                    ? "bg-gradient-to-r from-[#e94560]/10 to-[#ff6b35]/10 text-[#e94560]"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {t("all_recipes")}
              </Link>
              <Link
                href="/#featured"
                className="font-medium px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t("featured_recipes")}
              </Link>
              <div className="px-4 pt-2 border-t border-gray-100">
                <LanguageSwitcher />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
