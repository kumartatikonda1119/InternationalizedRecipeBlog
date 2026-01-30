import { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import {
  getFeaturedRecipes,
  getAllRecipes,
  getCategories,
  Recipe,
  Category,
} from "@/lib/cms";
import RecipeCard from "@/components/RecipeCard";
import NewsletterForm from "@/components/NewsletterForm";
import { useRouter } from "next/router";

interface HomeProps {
  featuredRecipes: Recipe[];
  latestRecipes: Recipe[];
  categories: Category[];
}

export default function Home({
  featuredRecipes,
  latestRecipes,
  categories,
}: HomeProps) {
  const { t } = useTranslation("common");
  const { locale } = useRouter();
  const currentLocale = locale as "en" | "es" | "fr";

  return (
    <>
      <Head>
        <title>
          {t("site_name")} - {t("site_tagline")}
        </title>
        <meta name="description" content={t("hero_subtitle")} />
      </Head>

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920"
            alt="Cooking background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 hero-gradient"></div>
        </div>

        {/* Floating Food Icons */}
        <div className="absolute top-20 left-10 text-6xl float-animation opacity-20">
          🍕
        </div>
        <div
          className="absolute top-40 right-20 text-5xl float-animation opacity-20"
          style={{ animationDelay: "1s" }}
        >
          🥗
        </div>
        <div
          className="absolute bottom-32 left-20 text-7xl float-animation opacity-20"
          style={{ animationDelay: "0.5s" }}
        >
          🍜
        </div>
        <div
          className="absolute bottom-20 right-32 text-6xl float-animation opacity-20"
          style={{ animationDelay: "1.5s" }}
        >
          🍰
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm font-medium mb-6">
              🌍 {t("available_in_languages")}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              {t("hero_title")}
              <span className="block text-[#ffd93d]">
                {t("hero_title_highlight")}
              </span>
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-2xl">
              {t("hero_subtitle")}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/recipes"
                className="btn-primary px-8 py-4 text-white font-semibold rounded-full inline-flex items-center gap-2"
              >
                {t("explore_recipes")}
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
              <a
                href="#featured"
                className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-full hover:bg-white/30 transition-all inline-flex items-center gap-2"
              >
                {t("featured_recipes")}
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-12">
              <div className="text-center">
                <div className="text-4xl font-bold text-white">
                  {latestRecipes.length}+
                </div>
                <div className="text-white/70 text-sm">{t("recipes")}</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white">
                  {categories.length}
                </div>
                <div className="text-white/70 text-sm">{t("cuisines")}</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white">3</div>
                <div className="text-white/70 text-sm">{t("languages")}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            className="w-8 h-8 text-white/70"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#e94560] font-semibold text-sm uppercase tracking-wider">
              {t("explore")}
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2">
              {t("browse_by_cuisine")}
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                href={`/recipes?category=${category.id}`}
                className="group relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${
                    [
                      "from-red-400 to-rose-600",
                      "from-blue-400 to-indigo-600",
                      "from-green-400 to-emerald-600",
                      "from-amber-400 to-orange-600",
                      "from-purple-400 to-violet-600",
                      "from-pink-400 to-rose-600",
                      "from-cyan-400 to-teal-600",
                    ][index % 7]
                  } opacity-90 group-hover:opacity-100 transition-opacity`}
                ></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
                  <span className="text-3xl mb-2">
                    {["🇪🇸", "🇫🇷", "🇮🇹", "🇹🇭", "🇲🇽", "🇮🇳", "🇯🇵"][index % 7]}
                  </span>
                  <span className="font-semibold text-center text-sm">
                    {category.name[currentLocale]}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Recipes Section */}
      <section
        id="featured"
        className="py-20 bg-gradient-to-b from-[#faf7f5] to-white"
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
            <div>
              <span className="text-[#e94560] font-semibold text-sm uppercase tracking-wider">
                {t("handpicked")}
              </span>
              <h2 className="text-4xl font-bold text-gray-900 mt-2">
                {t("featured_recipes")}
              </h2>
              <p className="text-gray-600 mt-2 max-w-xl">
                {t("featured_description")}
              </p>
            </div>
            <Link
              href="/recipes"
              className="group flex items-center gap-2 text-[#e94560] font-semibold hover:gap-4 transition-all"
            >
              {t("view_all")}
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>

          <div
            data-testid="featured-recipes"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {featuredRecipes.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Recipes Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-[#e94560] font-semibold text-sm uppercase tracking-wider">
              {t("fresh_from_kitchen")}
            </span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2">
              {t("latest_recipes")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestRecipes.slice(0, 8).map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-[#f39c12] font-semibold text-sm uppercase tracking-wider">
              {t("why_us")}
            </span>
            <h2 className="text-4xl font-bold mt-2">{t("why_choose_us")}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-[#e94560] to-[#ff6b35] flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">
                {t("feature_multilingual")}
              </h3>
              <p className="text-gray-300">{t("feature_multilingual_desc")}</p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-[#f39c12] to-[#ffd93d] flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">{t("feature_tested")}</h3>
              <p className="text-gray-300">{t("feature_tested_desc")}</p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-[#7cb342] to-[#a8e6cf] flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">
                {t("feature_customizable")}
              </h3>
              <p className="text-gray-300">{t("feature_customizable_desc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-r from-[#ffecd2] via-[#fcb69f] to-[#ffecd2]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  const featuredRecipes = await getFeaturedRecipes();
  const latestRecipes = await getAllRecipes();
  const categories = await getCategories();

  return {
    props: {
      featuredRecipes,
      latestRecipes,
      categories,
      ...(await serverSideTranslations(locale || "en", ["common"])),
    },
    revalidate: 60,
  };
};
