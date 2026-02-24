import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import { Phone, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Addiction recovery, root issues counseling, and inner healing & deliverance. Learn about our Christ-centered approach to lasting freedom.",
};

const rootIssues = [
  "Shame",
  "Rejection",
  "Guilt",
  "Grief",
  "Abandonment",
  "Anger",
  "Bitterness",
  "Unforgiveness",
  "Father Issues",
  "Sexual Abuse",
  "Spiritual Abuse",
  "Physical Abuse",
  "Mental Abuse",
];

export default function ServicesPage() {
  return (
    <>
      <Hero
        title="What We Do"
        subtitle="A Christ-centered approach to lasting freedom"
      />

      {/* Approach Overview */}
      <section className="section bg-background">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-6">
            We Address Root Causes
          </h2>
          <p className="text-text-light text-lg leading-relaxed mb-4">
            Most recovery programs treat symptoms. We go deeper. Our approach
            identifies and addresses the root causes of addiction, emotional
            pain, and destructive behaviors &mdash; leading to lasting freedom
            rather than temporary relief.
          </p>
          <p className="text-text-light text-lg leading-relaxed">
            With a recovery rate of approximately 40% &mdash; about five times
            higher than traditional 12-step programs &mdash; our Christ-centered
            methodology has helped countless people find the breakthrough they
            couldn&apos;t find elsewhere.
          </p>
        </div>
      </section>

      {/* Addictions */}
      <section id="addictions" className="section bg-bg-warm scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">
                Service Area
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-6">
                Addiction Recovery
              </h2>
              <div className="space-y-4 text-text-light leading-relaxed">
                <p>
                  Over 21 million Americans aged 12 and older are struggling
                  with addiction. When most people think of addiction, they think
                  of drugs and alcohol &mdash; but addictions come in many
                  forms, and all of them have a root cause.
                </p>
                <p>
                  We believe that individuals don&apos;t choose to be addicts.
                  The lifestyle becomes a part of them through underlying wounds
                  and trauma. Many can&apos;t identify where the root of their
                  addiction lies, but our counselors are experienced at finding
                  those deep-seated issues.
                </p>
                <p>
                  For example, a person who has been rejected throughout their
                  life will often reject those around them and fall into
                  destructive patterns. Getting to the root is the key to being
                  set free.
                </p>
                <p>
                  The process of touching on root issues is often very emotional.
                  Our counselors use great care when dealing with sensitive
                  subjects and take as much time as needed with each individual
                  until breakthroughs occur.
                </p>
              </div>
              <div className="mt-8 p-4 bg-white rounded-xl border border-border">
                <p className="font-heading text-lg font-bold text-primary">
                  ~40% Recovery Rate
                </p>
                <p className="text-text-light text-sm">
                  Approximately five times higher than traditional 12-step
                  programs. Many of our success stories come from people who
                  spent years in other programs without finding lasting freedom.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-accent hover:bg-accent-light text-primary font-semibold rounded-lg transition-colors"
              >
                Get Help <ArrowRight size={16} />
              </Link>
            </div>
            <div className="relative">
              <div className="bg-primary/5 rounded-2xl p-8 text-center">
                <p className="font-heading text-6xl font-bold text-primary mb-2">
                  21M+
                </p>
                <p className="text-text-light">
                  Americans aged 12+ struggling with addiction
                </p>
                <div className="mt-6 w-16 h-0.5 bg-accent mx-auto" />
                <p className="mt-6 text-text-light italic">
                  &ldquo;There&apos;s always Hope &amp; Compassion for those
                  struggling with addictions.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Root Issues */}
      <section id="root-issues" className="section bg-background scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="lg:order-2">
              <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">
                Service Area
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-6">
                Root Issues
              </h2>
              <div className="space-y-4 text-text-light leading-relaxed">
                <p>
                  We believe that most problems stem from trauma and issues
                  formed early in life, often by age seven. These root issues
                  become the hidden drivers of addiction, broken relationships,
                  and emotional pain.
                </p>
                <p>
                  <strong className="text-foreground">Shame</strong> can be
                  healthy or toxic. Healthy shame brings remorse that leads to
                  correction. But toxic shame &mdash; implanted through verbal,
                  physical, or sexual abuse &mdash; makes a person feel like
                  they are a mistake, not that they made one.
                </p>
                <p>
                  <strong className="text-foreground">Rejection</strong> causes
                  people to feel unwanted and often leads them to sabotage
                  relationships and success, creating a cycle of pain.
                </p>
                <p>
                  <strong className="text-foreground">Guilt</strong> is a
                  combination of shame and rejection that makes people feel they
                  don&apos;t deserve help and can never measure up.
                </p>
                <p>
                  <strong className="text-foreground">Unforgiveness</strong>{" "}
                  causes bitterness, anger, and resentment. We practice
                  incident-specific forgiveness &mdash; forgiving particular
                  events at particular ages &mdash; rather than blanket
                  forgiveness.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-accent hover:bg-accent-light text-primary font-semibold rounded-lg transition-colors"
              >
                Get Help <ArrowRight size={16} />
              </Link>
            </div>
            <div className="lg:order-1">
              <div className="bg-bg-warm rounded-2xl p-8">
                <h3 className="font-heading text-xl font-bold text-primary mb-4">
                  Common Root Issues We Address
                </h3>
                <div className="flex flex-wrap gap-2">
                  {rootIssues.map((issue) => (
                    <span
                      key={issue}
                      className="px-3 py-1.5 bg-white text-primary text-sm font-medium rounded-full border border-border"
                    >
                      {issue}
                    </span>
                  ))}
                </div>
                <blockquote className="mt-6 pl-4 border-l-4 border-accent italic text-text-light text-sm">
                  &ldquo;The Axe is laid to the root of the trees.&rdquo;
                  <span className="block mt-1 not-italic font-medium">
                    &mdash; Matthew 3:10
                  </span>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inner Healing & Deliverance */}
      <section id="inner-healing" className="section bg-bg-warm scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-2">
                Service Area
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-6">
                Inner Healing &amp; Deliverance
              </h2>
              <div className="space-y-4 text-text-light leading-relaxed">
                <p>
                  We also help those who struggle with social and behavioral
                  issues such as co-dependencies, depression, spiritual
                  oppression, anxiety, restlessness, insomnia, and communication
                  issues. Jesus came to set the captives free.
                </p>
                <p>
                  Our team has had countless successes helping individuals find
                  freedom from spiritual attacks and demonic activity. From early
                  childhood, people receive either acceptance or the extremes of
                  abuse. When abuse happens, it opens the door for the enemy to
                  plant seeds of hate and anger.
                </p>
                <p>
                  These emotions often go undetected until close relationships
                  bring them to the surface. If the root anger isn&apos;t
                  addressed, it can develop into depression and hatred, making it
                  difficult to cultivate any healthy relationship.
                </p>
                <p>
                  We believe both God and the devil are real, and that through
                  the authority of Jesus Christ, every person can find freedom
                  and healing.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-accent hover:bg-accent-light text-primary font-semibold rounded-lg transition-colors"
              >
                Get Help <ArrowRight size={16} />
              </Link>
            </div>
            <div>
              <div className="bg-white rounded-2xl p-8 border border-border">
                <h3 className="font-heading text-xl font-bold text-primary mb-4">
                  We Help With
                </h3>
                <ul className="space-y-3">
                  {[
                    "Co-dependencies",
                    "Depression",
                    "Anxiety",
                    "Spiritual Oppression",
                    "Restlessness & Insomnia",
                    "Communication Issues",
                    "Anger & Bitterness",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-text-light"
                    >
                      <span className="w-2 h-2 bg-accent rounded-full shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-primary text-center">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Take the First Step?
          </h2>
          <p className="text-white/70 text-lg mb-8">
            If you or someone you know is struggling, give us a call today.
            There&apos;s always hope.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:501-514-1625"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent hover:bg-accent-light text-primary font-semibold rounded-lg transition-colors text-lg"
            >
              <Phone size={20} /> Call 501-514-1625
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/30 hover:border-white/60 text-white font-semibold rounded-lg transition-colors text-lg"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
