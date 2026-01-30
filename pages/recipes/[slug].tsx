import { GetStaticPaths, GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import Image from "next/image";
import Head from "next/head";
import Link from "next/link";
import {
  getRecipeBySlug,
  getAllRecipeSlugs,
  getAllRecipes,
  Recipe,
} from "@/lib/cms";
import SocialShare from "@/components/SocialShare";
import RecipeCard from "@/components/RecipeCard";

interface RecipeDetailProps {
  recipe: Recipe;
  relatedRecipes: Recipe[];
}

export default function RecipeDetail({
  recipe,
  relatedRecipes,
}: RecipeDetailProps) {
  const { t } = useTranslation("common");
  const { locale } = useRouter();
  const currentLocale = locale as "en" | "es" | "fr";

  const handlePrint = () => {
    window.print();
  };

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
    <>
      <Head>
        <title>{`${recipe.title[currentLocale]} - ${t("site_name")}`}</title>
        <meta name="description" content={recipe.description[currentLocale]} />
        <meta property="og:title" content={recipe.title[currentLocale]} />
        <meta
          property="og:description"
          content={recipe.description[currentLocale]}
        />
        <meta property="og:image" content={recipe.featuredImage} />
        <meta property="og:type" content="article" />
      </Head>

      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px]">
        <Image
          src={recipe.featuredImage}
          alt={recipe.title[currentLocale]}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container mx-auto max-w-5xl">
            {/* Category Badge */}
            <Link href={`/recipes?category=${recipe.category}`}>
              <span className="inline-block px-4 py-1 bg-[#e94560] text-white text-sm font-semibold rounded-full mb-4 hover:bg-[#c73e54] transition-colors">
                {recipe.category.charAt(0).toUpperCase() +
                  recipe.category.slice(1)}
              </span>
            </Link>

            <h1
              data-testid="recipe-title"
              className="text-4xl md:text-5xl font-bold text-white mb-4"
            >
              {recipe.title[currentLocale]}
            </h1>

            <p className="text-white/90 text-lg max-w-3xl mb-6">
              {recipe.description[currentLocale]}
            </p>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-4 items-center">
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white">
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
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>
                  {recipe.cookingTime} {t("minutes")}
                </span>
              </div>

              <div
                className={`px-4 py-2 rounded-full font-semibold ${getDifficultyStyle(recipe.difficulty)}`}
              >
                {t(`difficulty_${recipe.difficulty.toLowerCase()}`)}
              </div>

              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white">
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
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <span>4 {t("servings")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <article className="container mx-auto px-4 py-12 max-w-5xl">
        {/* Action Bar */}
        <div className="flex flex-wrap gap-4 items-center justify-between mb-8 pb-8 border-b border-gray-200 no-print">
          <SocialShare
            title={recipe.title[currentLocale]}
            description={recipe.description[currentLocale]}
          />
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-medium"
          >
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
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
              />
            </svg>
            {t("print_recipe")}
          </button>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {recipe.tags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-50 text-gray-600 rounded-full text-sm font-medium hover:from-[#e94560]/10 hover:to-[#ff6b35]/10 hover:text-[#e94560] transition-colors cursor-pointer"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Video (if available) */}
            {recipe.videoUrl && recipe.videoUrl.includes("youtube") && (
              <section className="no-print">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-gradient-to-r from-red-500 to-red-600 flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                  Video Tutorial
                </h2>
                <div className="aspect-video rounded-2xl overflow-hidden shadow-lg">
                  <iframe
                    src={recipe.videoUrl.replace("watch?v=", "embed/")}
                    className="w-full h-full"
                    allowFullScreen
                    title="Recipe Video"
                  />
                </div>
              </section>
            )}

            {/* Instructions */}
            <section>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-gradient-to-r from-[#e94560] to-[#ff6b35] flex items-center justify-center text-white">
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
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                </span>
                {t("instructions")}
              </h2>
              <ol data-testid="recipe-instructions" className="space-y-6">
                {recipe.instructions[currentLocale].map(
                  (instruction, index) => (
                    <li key={index} className="flex gap-4 group">
                      <span className="flex-shrink-0 w-10 h-10 bg-gradient-to-r from-[#e94560] to-[#ff6b35] text-white rounded-full flex items-center justify-center font-bold shadow-lg group-hover:scale-110 transition-transform">
                        {index + 1}
                      </span>
                      <div className="flex-1 pt-2">
                        <p className="text-gray-700 leading-relaxed">
                          {instruction}
                        </p>
                      </div>
                    </li>
                  ),
                )}
              </ol>
            </section>

            {/* Tips Section */}
            <section className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-200">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-amber-800">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
                {t("tips_and_notes")}
              </h3>
              <ul className="space-y-2 text-amber-900">
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span>
                    For best results, use fresh ingredients and let them reach
                    room temperature before cooking.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span>
                    Adjust seasoning to your taste preferences. You can always
                    add more, but can't take it away!
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span>
                    This dish can be stored in an airtight container in the
                    refrigerator for up to 3 days.
                  </span>
                </li>
              </ul>
            </section>

            {/* Comments Section */}
            {recipe.comments && recipe.comments.length > 0 && (
              <section data-testid="comments-list" className="no-print">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-gradient-to-r from-[#0f3460] to-[#16213e] flex items-center justify-center text-white">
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
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                      />
                    </svg>
                  </span>
                  {t("comments")} ({recipe.comments.length})
                </h2>
                <div className="space-y-4">
                  {recipe.comments.map((comment) => (
                    <div
                      key={comment.id}
                      className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
                    >
                      <div className="flex items-center gap-4 mb-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#e94560] to-[#ff6b35] flex items-center justify-center text-white font-bold text-lg">
                          {comment.author.charAt(0)}
                        </div>
                        <div>
                          <span className="font-semibold text-gray-800">
                            {comment.author}
                          </span>
                          <p className="text-sm text-gray-500">
                            {comment.date}
                          </p>
                        </div>
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        {comment.content[currentLocale]}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Ingredients Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <h2
                  data-testid="ingredients-heading"
                  className="text-xl font-bold mb-4 flex items-center gap-2"
                >
                  <span className="w-8 h-8 rounded-full bg-gradient-to-r from-[#7cb342] to-[#a8e6cf] flex items-center justify-center text-white">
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
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                      />
                    </svg>
                  </span>
                  {t("ingredients")}
                </h2>
                <ul data-testid="recipe-ingredients" className="space-y-3">
                  {recipe.ingredients[currentLocale].map(
                    (ingredient, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-gray-700"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#7cb342] mt-2 flex-shrink-0"></span>
                        <span>{ingredient}</span>
                      </li>
                    ),
                  )}
                </ul>
              </div>

              {/* Nutrition Card */}
              <div className="bg-gradient-to-br from-[#ffecd2] to-[#fcb69f] rounded-2xl p-6">
                <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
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
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                  {t("nutrition")}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/60 rounded-xl p-3 text-center">
                    <p className="text-2xl font-bold text-gray-800">320</p>
                    <p className="text-xs text-gray-600">{t("calories")}</p>
                  </div>
                  <div className="bg-white/60 rounded-xl p-3 text-center">
                    <p className="text-2xl font-bold text-gray-800">25g</p>
                    <p className="text-xs text-gray-600">{t("protein")}</p>
                  </div>
                  <div className="bg-white/60 rounded-xl p-3 text-center">
                    <p className="text-2xl font-bold text-gray-800">35g</p>
                    <p className="text-xs text-gray-600">{t("carbs")}</p>
                  </div>
                  <div className="bg-white/60 rounded-xl p-3 text-center">
                    <p className="text-2xl font-bold text-gray-800">12g</p>
                    <p className="text-xs text-gray-600">{t("fat")}</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Recipes */}
        {relatedRecipes.length > 0 && (
          <section className="mt-16 pt-16 border-t border-gray-200">
            <h2 className="text-3xl font-bold mb-8 text-center">
              {t("related_recipes")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedRecipes.map((relatedRecipe) => (
                <RecipeCard key={relatedRecipe.slug} recipe={relatedRecipe} />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async ({ locales }) => {
  const slugs = await getAllRecipeSlugs();

  const paths = slugs.flatMap((slug) =>
    (locales || ["en"]).map((locale) => ({
      params: { slug },
      locale,
    })),
  );

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params, locale }) => {
  const slug = params?.slug as string;
  const recipe = await getRecipeBySlug(slug);

  if (!recipe) {
    return {
      notFound: true,
    };
  }

  // Get related recipes (same category, excluding current)
  const allRecipes = await getAllRecipes();
  const relatedRecipes = allRecipes
    .filter((r) => r.category === recipe.category && r.slug !== recipe.slug)
    .slice(0, 3);

  return {
    props: {
      recipe,
      relatedRecipes,
      ...(await serverSideTranslations(locale || "en", ["common"])),
    },
    revalidate: 60,
  };
};
