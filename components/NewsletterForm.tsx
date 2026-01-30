import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "next-i18next";

interface NewsletterFormData {
  email: string;
}

export default function NewsletterForm() {
  const { t } = useTranslation("common");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<NewsletterFormData>();

  const onSubmit = (data: NewsletterFormData) => {
    // Simulate newsletter subscription
    console.log("Newsletter subscription:", data);
    setIsSubmitted(true);
    reset();
  };

  if (isSubmitted) {
    return (
      <div
        data-testid="newsletter-success"
        className="bg-white rounded-3xl p-10 text-center shadow-2xl"
      >
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-emerald-400 to-green-500 flex items-center justify-center">
          <svg
            className="w-10 h-10 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">
          {t("subscribe_success")}
        </h3>
        <p className="text-gray-600">{t("newsletter_success_message")}</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-10 shadow-2xl">
      <div className="text-center mb-8">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-[#e94560] to-[#ff6b35] flex items-center justify-center">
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
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </div>
        <h3 className="text-3xl font-bold text-gray-800 mb-2">
          {t("newsletter_title")}
        </h3>
        <p className="text-gray-600 max-w-md mx-auto">
          {t("newsletter_description")}
        </p>
      </div>

      <form
        data-testid="newsletter-form"
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-md mx-auto"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <input
              type="email"
              data-testid="newsletter-email"
              placeholder={t("email_placeholder")}
              {...register("email", {
                required: true,
                pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              })}
              className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#e94560] focus:border-[#e94560] transition-all text-gray-700"
            />
          </div>
          <button
            type="submit"
            data-testid="newsletter-submit"
            className="btn-primary px-8 py-4 text-white font-semibold rounded-xl whitespace-nowrap"
          >
            {t("subscribe")}
          </button>
        </div>
        {errors.email && (
          <p
            data-testid="newsletter-error"
            className="text-red-500 text-sm mt-2 text-center"
          >
            {t("invalid_email")}
          </p>
        )}
        <p className="text-xs text-gray-500 text-center mt-4">
          {t("newsletter_privacy")}
        </p>
      </form>
    </div>
  );
}
