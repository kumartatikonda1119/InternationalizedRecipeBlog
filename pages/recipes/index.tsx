import { useState, useMemo } from "react";
import { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import Head from "next/head";
import { getAllRecipes, getCategories, Recipe, Category } from "@/lib/cms";
import RecipeCard from "@/components/RecipeCard";

interface RecipesProps {
  recipes: Recipe[];
  categories: Category[];
}

export default function Recipes({ recipes, categories }: RecipesProps) {
  const { t } = useTranslation("common");
  const { locale, query } = useRouter();
  const currentLocale = locale as "en" | "es" | "fr";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(
    (query.category as string) || "all",
  );
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchesSearch =
        recipe.title[currentLocale]
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        recipe.description[currentLocale]
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "all" || recipe.category === selectedCategory;
      const matchesDifficulty =
        selectedDifficulty === "all" ||
        recipe.difficulty === selectedDifficulty;

      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [
    recipes,
    searchQuery,
    selectedCategory,
    selectedDifficulty,
    currentLocale,
  ]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedDifficulty("all");
  };

  return (
    <>
      <Head>
        <title>{`${t("all_recipes")} - ${t("site_name")}`}</title>
        <meta name="description" content={t("hero_subtitle")} />
      </Head>

      {/* Hero Banner */}
      <section className="relative bg-gradient-to-r from-[#e94560] via-[#ff6b35] to-[#f39c12] py-16">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-4">{t("all_recipes")}</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              {t("featured_description")}
            </p>
          </div>
        </div>
        {/* Decorative Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 100"
            className="w-full h-12 text-[#faf7f5]"
            preserveAspectRatio="none"
          >
            <path
              fill="currentColor"
              d="M0,50 C300,100 600,0 900,50 C1200,100 1350,0 1440,50 L1440,100 L0,100 Z"
            />
          </svg>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Search and Filter */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-10 -mt-20 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search Input */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t("search_placeholder")}
              </label>
              <div className="relative">
                <svg
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  type="text"
                  data-testid="search-input"
                  placeholder={t("search_placeholder")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#e94560] focus:border-[#e94560] transition-all"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t("cuisine")}
              </label>
              <select
                data-testid="category-filter"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#e94560] focus:border-[#e94560] transition-all bg-white"
              >
                <option value="all">{t("all_categories")}</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name[currentLocale]}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t("difficulty")}
              </label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#e94560] focus:border-[#e94560] transition-all bg-white"
              >
                <option value="all">{t("all_categories")}</option>
                <option value="Easy">{t("difficulty_easy")}</option>
                <option value="Medium">{t("difficulty_medium")}</option>
                <option value="Hard">{t("difficulty_hard")}</option>
              </select>
            </div>
          </div>

          {/* Active Filters & Results Count */}
          <div className="flex flex-wrap items-center justify-between mt-4 pt-4 border-t border-gray-100">
            <p className="text-gray-600">
              {t("showing_results", { count: filteredRecipes.length })}
            </p>
            {(searchQuery ||
              selectedCategory !== "all" ||
              selectedDifficulty !== "all") && (
              <button
                onClick={clearFilters}
                className="text-[#e94560] font-medium hover:underline flex items-center gap-1"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                {t("clear_filters")}
              </button>
            )}
          </div>
        </div>

        {/* Recipe Grid */}
        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
              <svg
                className="w-12 h-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {t("no_recipes_found")}
            </h3>
            <p className="text-gray-500 mb-6">
              Try adjusting your search or filter criteria
            </p>
            <button
              onClick={clearFilters}
              className="btn-primary px-6 py-3 text-white font-semibold rounded-xl"
            >
              {t("clear_filters")}
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  const recipes = await getAllRecipes();
  const categories = await getCategories();

  return {
    props: {
      recipes,
      categories,
      ...(await serverSideTranslations(locale || "en", ["common"])),
    },
    revalidate: 60,
  };
};
