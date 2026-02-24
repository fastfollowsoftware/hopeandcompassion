import type { Metadata } from "next";
import Image from "next/image";
import Hero from "@/components/Hero";
import { Phone, Mail, Facebook } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the team behind Hope & Compassion Ministries. Over 30 years of Christ-centered addiction recovery and inner healing in Conway, Arkansas.",
};

const team = [
  {
    name: "Sophia Hogan",
    title: "Admin Assistant / Board Member",
    image: "/images/sophia-office.png",
    bio: "Sophia serves as the organizational backbone of Hope & Compassion Ministries, handling administration and serving on the board of directors.",
    social: {
      facebook: "https://www.facebook.com/sophia.hogan.9",
    },
  },
  {
    name: "Pete Hance",
    title: "Counselor / Board Member",
    image: "/images/pete-office.png",
    bio: "Pete is passionate about helping people who are struggling. A former addict who found freedom, he holds a Substance Abuse Counseling diploma and is working toward a Psychology degree. He has been with the organization for several years.",
    phone: "501-581-8046",
    email: "Phance098@gmail.com",
    social: {
      facebook: "https://www.facebook.com/christy.hance.5",
    },
  },
];

export default function AboutPage() {
  return (
    <>
      <Hero
        title="About Us"
        subtitle="Meet the people behind Hope & Compassion Ministries"
      />

      {/* Mission */}
      <section className="section bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-6">
              Our Mission
            </h2>
            <div className="space-y-4 text-text-light text-lg leading-relaxed">
              <p>
                Hope &amp; Compassion Ministries is dedicated to helping people
                get free. We specialize in those who are struggling with
                addictions, behavioral issues, and emotional disorders. Our
                approach is rooted in the belief that lasting freedom comes from
                addressing root causes, not just treating symptoms.
              </p>
              <p>
                For over 30 years, we&apos;ve witnessed lives transformed
                through Christ-centered counseling that goes deeper than
                traditional programs. Where most addiction programs report around
                an 8% recovery rate, our approach achieves approximately 40%
                &mdash; because we get to the root.
              </p>
              <p>
                No matter who you are, the circumstance, or the situation,
                there&apos;s always Hope &amp; Compassion.
              </p>
            </div>
            <blockquote className="mt-8 pl-6 border-l-4 border-accent italic text-text-light">
              &ldquo;The Axe is laid to the root of the trees.&rdquo;
              <span className="block mt-1 text-sm not-italic font-medium">
                &mdash; Matthew 3:10
              </span>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Founder Feature */}
      <section className="section bg-bg-warm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-12 text-center">
            Our Team
          </h2>

          {/* Greg - Featured */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative aspect-[4/5] md:aspect-auto md:min-h-full">
                <Image
                  src="/images/greg-office.png"
                  alt="Greg Hogan"
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">
                  Founder &amp; Director
                </p>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-primary mb-4">
                  Greg Hogan
                </h3>
                <div className="space-y-3 text-text-light leading-relaxed">
                  <p>
                    Greg founded Hope &amp; Compassion Ministries in Conway,
                    Arkansas with a passion for seeing people set free from
                    addictions and mental and emotional disorders.
                  </p>
                  <p>
                    With over 30 years of experience, Greg has witnessed
                    countless people find freedom after years of struggling
                    through traditional recovery programs. His approach focuses
                    on identifying and addressing the root causes that drive
                    destructive behaviors.
                  </p>
                  <p>
                    Greg is married to Sophia and they have two children
                    together.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 mt-6">
                  <a
                    href="tel:501-514-1625"
                    className="inline-flex items-center gap-2 text-sm text-primary hover:text-accent transition-colors"
                  >
                    <Phone size={16} /> 501-514-1625
                  </a>
                  <a
                    href="mailto:ghogan@hopeandcompassion.org"
                    className="inline-flex items-center gap-2 text-sm text-primary hover:text-accent transition-colors"
                  >
                    <Mail size={16} /> ghogan@hopeandcompassion.org
                  </a>
                  <a
                    href="https://www.facebook.com/greg.hogan.10"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-primary hover:text-accent transition-colors"
                  >
                    <Facebook size={16} /> Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Sophia & Pete */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-2xl shadow-sm overflow-hidden"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-1">
                    {member.title}
                  </p>
                  <h3 className="font-heading text-xl font-bold text-primary mb-3">
                    {member.name}
                  </h3>
                  <p className="text-text-light text-sm leading-relaxed mb-4">
                    {member.bio}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {member.phone && (
                      <a
                        href={`tel:${member.phone}`}
                        className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-accent transition-colors"
                      >
                        <Phone size={14} /> {member.phone}
                      </a>
                    )}
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-accent transition-colors"
                      >
                        <Mail size={14} /> Email
                      </a>
                    )}
                    {member.social?.facebook && (
                      <a
                        href={member.social.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-accent transition-colors"
                      >
                        <Facebook size={14} /> Facebook
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
