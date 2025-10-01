"use client";

import Image, { StaticImageData } from "next/image";
import Link from "next/link";

export default function Hero(props: {
  title: string;
  tagline?: string;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
  altctaText?: string;
  altctaHref?: string;
  backgroundImage?: StaticImageData;
}) {
  const {
    title,
    tagline,
    description,
    ctaText = "Rent A Gown",
    ctaHref = "/gown/rental-collection",
    altctaText = "Book A Fitting",
    altctaHref = "/book",
    backgroundImage,
  } = props;

  return (
    <section className="relative w-full min-h-[60vh] flex items-center justify-center overflow-hidden">

      <div className="relative z-10 max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">{title}</h1>
        {tagline && <p className="text-lg text-gray-700 mb-6">{tagline}</p>}
        {description && <p className="text-base text-gray-600 max-w-3xl mx-auto mb-8">{description}</p>}

        <div className="w-full flex flex-row justify-center items-center gap-12 mb-4">
            <div className="flex justify-center">
            <Link href={ctaHref} className="inline-block bg-black text-white px-6 py-3 rounded-md font-medium transition-all duration-300 hover:opacity-95 hover:shadow-lg hover:shadow-gray-400/50">
                {ctaText}
            </Link>
            </div>
            <div className="flex justify-center">
            <Link href={altctaHref} className="inline-block bg-transparent text-black border-black border-2 px-6 py-3 rounded-md font-medium transition-all duration-300 hover:opacity-95 hover:shadow-lg hover:shadow-black/20">
                {altctaText}
            </Link>
            </div>
        </div>
      </div>
    </section>
  );
}
