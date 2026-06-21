import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { restaurant } from "@/lib/restaurant";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import PopularDishes from "@/components/sections/PopularDishes";
import Atmosphere from "@/components/sections/Atmosphere";
import Delivery from "@/components/sections/Delivery";
import Gallery from "@/components/sections/Gallery";
import InstagramFeed from "@/components/sections/InstagramFeed";
import Contacts from "@/components/sections/Contacts";
import Footer from "@/components/sections/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "MOKKOS",
    image: "https://mokkos-kokshetau.kz/og-image.jpg",
    address: {
      "@type": "PostalAddress",
      streetAddress: restaurant.addressShort,
      addressLocality: restaurant.city,
      addressCountry: "KZ",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: restaurant.coordinates.lat,
      longitude: restaurant.coordinates.lng,
    },
    telephone: restaurant.phone,
    servesCuisine: "European",
    priceRange: "₸₸",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: restaurant.rating.value,
      reviewCount: restaurant.rating.count,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
      ],
      opens: restaurant.hours.open,
      closes: restaurant.hours.close,
    },
    sameAs: [restaurant.instagram.href],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <About />
        <WhyChooseUs />
        <PopularDishes />
        <Atmosphere />
        <Delivery />
        <Gallery />
        <InstagramFeed />
        <Contacts />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
