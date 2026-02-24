import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import { ArrowRight, ExternalLink, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Books",
  description:
    "Books by Greg Hogan. Resources for healing, fatherhood, and spiritual growth from the founder of Hope & Compassion Ministries.",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = Math.min(1, Math.max(0, rating - (i - 1)));
        return (
          <span key={i} className="relative w-5 h-5">
            {/* Empty star (background) */}
            <Star size={20} className="absolute inset-0 text-accent/30" />
            {/* Filled star with clip */}
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}
            >
              <Star size={20} className="text-accent" fill="currentColor" />
            </span>
          </span>
        );
      })}
    </span>
  );
}

export default function BooksPage() {
  return (
    <>
      <Hero
        title="Books by Greg Hogan"
        subtitle="Resources for healing and spiritual growth"
      />

      {/* Book 1 - Oh Daddy */}
      <section className="section bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <div className="relative w-64 h-96 rounded-xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/book-oh-daddy.jpg"
                  alt="Oh Daddy, Where Art Thou? by Greg Hogan"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div>
              <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">
                New Release &mdash; 2024
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-4">
                Oh Daddy, Where Art Thou?
              </h2>
              <p className="text-text-light text-sm mb-4">
                by Greg Hogan &bull; 120 pages &bull; Christian Faith Publishing
              </p>
              <div className="space-y-4 text-text-light leading-relaxed">
                <p>
                  This book addresses the breakdown of the father&apos;s role in
                  families and how it has affected society. It explores how
                  divorce, dysfunction, and spiritual attacks have caused men to
                  lose their influence as the leaders God designed them to be.
                </p>
                <p>
                  Greg digs into the root issues that have contributed to this
                  breakdown &mdash; rejection, shame, codependency, and
                  dysfunctional family patterns &mdash; and how these issues
                  have stolen fatherhood from many men.
                </p>
                <p>
                  A must-read for anyone seeking to understand the crisis of
                  fatherlessness and find a path forward toward healing.
                </p>
              </div>
              <div className="flex items-center gap-2 mt-4 text-sm font-medium text-accent">
                <StarRating rating={5} /> 5.0 rating
              </div>
              <a
                href="https://www.amazon.com/dp/B0DLLJRFQT"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-accent hover:bg-accent-light text-primary font-semibold rounded-lg transition-colors"
              >
                Buy on Amazon <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Book 2 - Glory to Glory */}
      <section className="section bg-bg-warm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="md:order-2 flex justify-center">
              <div className="relative w-64 h-96 rounded-xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/book-glory-to-glory.jpg"
                  alt="Glory to Glory: from the Pigpen to the Palace by Greg Hogan"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="md:order-1">
              <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">
                2014
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-4">
                Glory to Glory: from the Pigpen to the Palace
              </h2>
              <p className="text-text-light text-sm mb-4">
                by Greg Hogan &bull; 120 pages
              </p>
              <div className="space-y-4 text-text-light leading-relaxed">
                <p>
                  Glory to Glory is a book to encourage Christians who are
                  passionate about serving God. It paints a picture of God&apos;s
                  desire for His people to have a full and abundant life.
                </p>
                <p>
                  Serving God is not boring &mdash; there is excitement in
                  serving the true and living God. This book takes you through
                  the journey of watching God work in miraculous ways in one
                  man&apos;s life, from the lowest places to the highest.
                </p>
                <p>
                  Read how Greg&apos;s journey unfolds as he follows God in
                  every area of his life, discovering that God is faithful even
                  in the most difficult seasons.
                </p>
              </div>
              <div className="flex items-center gap-2 mt-4 text-sm font-medium text-accent">
                <StarRating rating={4.6} /> 4.6 rating
              </div>
              <a
                href="https://www.amazon.com/dp/1492201782"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-accent hover:bg-accent-light text-primary font-semibold rounded-lg transition-colors"
              >
                Buy on Amazon <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Author Bio */}
      <section className="section bg-background">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="relative w-24 h-24 rounded-full overflow-hidden mx-auto mb-6 shadow-lg">
            <Image
              src="/images/greg-office.png"
              alt="Greg Hogan"
              fill
              className="object-cover"
            />
          </div>
          <h2 className="font-heading text-2xl font-bold text-primary mb-4">
            About the Author
          </h2>
          <p className="text-text-light leading-relaxed mb-6">
            Greg Hogan has been serving the Lord for over 30 years. He is the
            founder and director of Hope &amp; Compassion Ministries in Conway,
            Arkansas, where he helps people find freedom from addictions and
            emotional disorders through Christ-centered counseling. He has served
            on the mission field in Mexico, England, Guyana, and Africa.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all"
          >
            Read Full Bio <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
