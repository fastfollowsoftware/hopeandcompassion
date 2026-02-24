import Link from "next/link";
import Image from "next/image";
import Hero from "@/components/Hero";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { Heart, Users, TrendingUp, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Addiction Recovery",
    description:
      "We help people get free from substance abuse, behavioral addictions, and more by identifying and addressing the root causes -- not just treating symptoms.",
    image: "/images/addictions.jpg",
    href: "/services#addictions",
  },
  {
    title: "Root Issues",
    description:
      "Most problems stem from trauma formed early in life. We address shame, rejection, guilt, abandonment, and other deep-seated wounds that drive destructive patterns.",
    image: "/images/depressed-girl.jpg",
    href: "/services#root-issues",
  },
  {
    title: "Inner Healing & Deliverance",
    description:
      "We help those struggling with co-dependencies, depression, anxiety, spiritual oppression, insomnia, and communication issues find lasting freedom.",
    image: "/images/inner-healing.jpg",
    href: "/services#inner-healing",
  },
];

const stats = [
  { value: "30+", label: "Years of Experience", icon: Users },
  { value: "40%", label: "Recovery Rate", icon: TrendingUp },
  { value: "3", label: "Areas of Specialized Care", icon: Heart },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <Hero
        split
        title="Helping People Get Free"
        subtitle="Christ-centered recovery from addiction, trauma, and emotional bondage. There's always hope and compassion for those who are struggling."
        rightContent={
          <YouTubeEmbed
            videoId="6GISQ8Jg8W4"
            title="Hope and Compassion Ministries Promo"
          />
        }
      >
        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent hover:bg-accent-light text-primary font-semibold rounded-lg transition-colors text-lg"
          >
            Get Help Today
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/30 hover:border-white/60 text-white font-semibold rounded-lg transition-colors text-lg"
          >
            Learn More
          </Link>
        </div>
        <p className="mt-6 text-white/40 italic text-sm">
          &ldquo;The Axe is laid to the root of the trees.&rdquo; &mdash;
          Matthew 3:10
        </p>
      </Hero>

      {/* Impact Stats */}
      <section className="section bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-4">
              A Recovery Approach That Works
            </h2>
            <p className="text-text-light max-w-2xl mx-auto text-lg">
              We go beyond surface-level treatment to address the root causes of
              addiction and emotional pain, achieving results far beyond
              traditional programs.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon size={32} className="mx-auto mb-3 text-accent" />
                <p className="font-heading text-5xl font-bold text-primary mb-2">
                  {stat.value}
                </p>
                <p className="text-text-light font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section bg-bg-warm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-4">
              How We Help
            </h2>
            <p className="text-text-light max-w-2xl mx-auto text-lg">
              Three specialized areas of care, all rooted in Christ-centered
              healing.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold text-primary mb-3">
                    {service.title}
                  </h3>
                  <p className="text-text-light text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-accent font-semibold text-sm group-hover:gap-2 transition-all">
                    Learn More <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Books Teaser */}
      <section className="section bg-bg-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
              Books by Greg Hogan
            </h2>
            <p className="text-white/60 text-lg">
              Resources for healing, hope, and spiritual growth.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <a
              href="https://www.amazon.com/dp/B0DLLJRFQT"
              target="_blank"
              rel="noopener noreferrer"
              className="group text-center"
            >
              <div className="relative mx-auto w-48 h-72 mb-4 rounded-lg overflow-hidden shadow-xl group-hover:shadow-2xl transition-shadow">
                <Image
                  src="/images/book-oh-daddy.jpg"
                  alt="Oh Daddy, Where Art Thou?"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-heading text-lg font-bold text-white mb-1">
                Oh Daddy, Where Art Thou?
              </h3>
              <p className="text-white/50 text-sm mb-3">2024</p>
              <span className="inline-flex items-center gap-1 text-accent font-semibold text-sm group-hover:gap-2 transition-all">
                View on Amazon <ArrowRight size={14} />
              </span>
            </a>
            <a
              href="https://www.amazon.com/dp/1492201782"
              target="_blank"
              rel="noopener noreferrer"
              className="group text-center"
            >
              <div className="relative mx-auto w-48 h-72 mb-4 rounded-lg overflow-hidden shadow-xl group-hover:shadow-2xl transition-shadow">
                <Image
                  src="/images/book-glory-to-glory.jpg"
                  alt="Glory to Glory: from the Pigpen to the Palace"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-heading text-lg font-bold text-white mb-1">
                Glory to Glory
              </h3>
              <p className="text-white/50 text-sm mb-3">2014</p>
              <span className="inline-flex items-center gap-1 text-accent font-semibold text-sm group-hover:gap-2 transition-all">
                View on Amazon <ArrowRight size={14} />
              </span>
            </a>
          </div>
          <div className="text-center mt-10">
            <Link
              href="/books"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white/20 hover:border-accent text-white hover:text-accent font-semibold text-sm rounded-lg transition-colors"
            >
              View All Books <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
