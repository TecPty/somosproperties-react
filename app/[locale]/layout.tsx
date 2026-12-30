import type React from "react"
import type { Metadata } from "next"
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { locales } from '@/i18n'

import RootLayoutClient from "@/components/root-layout-client"
import ConsentLayout from "@/components/consent-layout"
import Navbar from "@/components/navbar"
import { PropertySearchBridgeProvider } from "@/components/property-search-bridge"
import Footer from "@/components/footer"
import { NavidadSnow } from "@/components/navidad"

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.home' })
  return {
    title: t('title'),
    description: t('description'),
    icons: {
      icon: [
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon.ico" },
        { url: "/favicon.png", type: "image/png" },
      ],
      shortcut: "/favicon.png",
      apple: "/apple-touch-icon.png"
    }
  }
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ locale: string }>
}>) {
  // Await params en Next.js 15+
  const { locale } = await params
  
  // Validar locale
  if (!locales.includes(locale as (typeof locales)[number])) {
    notFound()
  }

  // Cargar mensajes
  const messages = await getMessages()
  const gaId = process.env.NEXT_PUBLIC_GA_ID

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ConsentLayout>
          <NextIntlClientProvider messages={messages}>

            <RootLayoutClient gaId={gaId}>
              <PropertySearchBridgeProvider>
                <Navbar />
                <main className="min-h-screen">
                  {children}
                </main>
                <Footer />
                {/* Navidad: nevada ligera en toda la web (solo en diciembre o con ?navidad=1) */}
                <NavidadSnow variant="page" />
              </PropertySearchBridgeProvider>
            </RootLayoutClient>
          </NextIntlClientProvider>
        </ConsentLayout>
      </body>
    </html>
  )
}
