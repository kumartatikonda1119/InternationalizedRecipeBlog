import Link from "next/link";
import Image from "next/image";
import { Recipe } from "@/lib/cms";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const { locale } = useRouter();
  const { t } = useTranslation("common");
  const currentLocale = locale as "en" | "es" | "fr";

  const getDifficultyStyle = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-gradient-to-r from-emerald-400 to-green-500 text-white";
      case "Medium":
        return "bg-gradient-to-r from-amber-400 to-orange-500 text-white";
      case "Hard":
        return "bg-gradient-to-r from-red-400 to-rose-600 text-white";
      default:
        return "bg-gray-200 text-gray-700";
    }
  };

  return (
    <div
      data-testid="recipe-card"
      className="recipe-card group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl border border-gray-100"
    >
      <Link href={`/recipes/${recipe.slug}`}>
        <div className="relative h-56 w-full overflow-hidden">
          <Image
            src={recipe.featuredImage}
            alt={recipe.title[currentLocale]}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

          {/* Featured Badge */}
          {recipe.isFeatured && (
            <div className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-[#e94560] to-[#ff6b35] text-white text-xs font-semibold rounded-full shadow-lg featured-badge">
              ⭐ {t("featured")}
            </div>
          )}

          {/* Difficulty Badge */}
          <div
            className={`absolute top-4 right-4 px-3 py-1 text-xs font-semibold rounded-full shadow-lg ${getDifficultyStyle(recipe.difficulty)}`}
          >
            {t(`difficulty_${recipe.difficulty.toLowerCase()}`)}
          </div>

          {/* Quick View on Hover */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
            <span className="px-4 py-2 bg-white/95 text-[#e94560] text-sm font-semibold rounded-full shadow-lg backdrop-blur-sm">
              {t("view_recipe")} →
            </span>
          </div>
        </div>

        <div className="p-5">
          {/* Category Tag */}
          <div className="mb-2">
            <span className="text-xs font-medium text-[#e94560] uppercase tracking-wider">
              {recipe.category}
            </span>
          </div>

          <h3 className="text-xl font-bold mb-2 text-gray-800 group-hover:text-[#e94560] transition-colors line-clamp-1">
            {recipe.title[currentLocale]}
          </h3>

          <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
            {recipe.description[currentLocale]}
          </p>

          {/* Meta Info */}
          <div className="flex justify-between items-center pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2 text-gray-500">
              <div className="flex items-center gap-1 bg-gray-50 px-3 py-1 rounded-full">
                <svg
                  className="w-4 h-4 text-[#f39c12]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-sm font-medium">
                  {recipe.cookingTime} {t("min")}
                </span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex gap-1">
              {recipe.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-gradient-to-r from-gray-100 to-gray-50 text-gray-600 px-2 py-1 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
