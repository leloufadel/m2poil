// app/[locale]/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing } from "../../i18n/routing";


export const metadata: Metadata = {
  title: "M2P-OIL SA - Mauritanienne des Produits Pétroliers",
  description:
    "Leading petroleum products distributor in Mauritania. Specializing in bitumen, fuel, and hydrocarbons with nationwide service stations.",
  keywords:
    "M2P-OIL, Mauritania, hydrocarbons, bitumen, fuel, gasoil, petrol, kerosene, distribution",
  icons: {
    icon: [
      { url: "/logo.png", sizes: "32x32", type: "image/png" },
      { url: "/logo.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/logo.png", sizes: "180x180", type: "image/png" }],
  },
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
  themeColor: "#23FF84",
  manifest: "/manifest.json",
};

// Static rendering support for all locales
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Validate locale
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Enable static rendering for this locale
  setRequestLocale(locale);

  // Load translations for client components (useTranslations)
  const messages = (await import(`../../messages/${locale}.json`)).default;

  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <body className="antialiased font-sans" suppressHydrationWarning>
        <NextIntlClientProvider locale={locale} messages={messages}>
        
          <main className="min-h-screen">{children}</main>
      
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
