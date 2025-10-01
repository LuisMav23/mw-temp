import Hero from "@/components/hero";

import HeroBackground from "@/public/images/hero-background.jpg";

export default function Home() {
  return (
    <main className="w-full">
      <Hero
        title={"Mystical Wardrobes — Timeless Gowns & Bespoke Creations"}
        tagline={"Elevate your moments with curated rental gowns and made-to-own couture."}
        description={"Book fittings, browse our portfolio, or explore custom creations. We help you find the perfect gown for every occasion — whether you rent, customize, or commission."}
        backgroundImage={HeroBackground}
        ctaText={"Browse Gowns"}
        ctaHref={"/gown/rental-collection"}
        altctaText={"Book A Fitting"}
        altctaHref={"/book"}
      />
    </main>
  );
}
