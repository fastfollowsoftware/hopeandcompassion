import type { Metadata } from "next";
import Hero from "@/components/Hero";
import { Calendar, User } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles and reflections from Hope & Compassion Ministries on faith, healing, and recovery.",
};

export default function BlogPage() {
  return (
    <>
      <Hero title="Blog" subtitle="Reflections on faith, healing, and hope" />

      <section className="section bg-background">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Blog Post */}
          <article className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
            <div className="p-8 md:p-10">
              <div className="flex flex-wrap items-center gap-4 text-sm text-text-light mb-4">
                <span className="inline-flex items-center gap-1.5">
                  <User size={14} className="text-accent" />
                  Greg Hogan
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} className="text-accent" />
                  Hope &amp; Compassion Blog
                </span>
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-primary mb-6">
                Spiritual Accountability in Prayer and Worship
              </h2>

              <div className="prose prose-lg max-w-none text-text-light leading-relaxed space-y-4">
                <p>
                  During a time of praise and worship, God captured my spirit
                  and began to reveal something I hadn&apos;t recognized in
                  myself. I had been struggling to truly enter into praise, and
                  God showed me that I had been carrying responsibilities that
                  were never mine to carry.
                </p>
                <p>
                  There is a difference between praying in faith and taking on a
                  spiritual burden that belongs to God alone. I had been
                  investing myself so deeply into the outcomes of my prayers that
                  when things didn&apos;t go as I expected, it shook me.
                </p>
                <p>
                  I remember praying for a young girl who was battling brain
                  cancer. I prayed with everything in me, believing for her
                  healing. When she passed away, the grief and confusion were
                  overwhelming. God had to deal with my heart about it &mdash;
                  gently showing me that my responsibility was to pray and
                  believe, but the outcome was always His.
                </p>
                <p>
                  This was a turning point for me. I began to learn that prayer
                  should flow from love and compassion, not from a sense of duty
                  or the need to control outcomes. God is faithful, and He is
                  sovereign. Our role is to trust Him with the results.
                </p>
                <p>
                  I share this because many of us carry burdens in our prayer
                  life that God never asked us to carry. If you find yourself
                  struggling under the weight of unanswered prayers, I
                  encourage you to surrender the outcomes to God. Pray out of
                  love. Trust Him with the rest.
                </p>
              </div>
            </div>
          </article>

          {/* More posts placeholder */}
          <div className="mt-12 text-center">
            <p className="text-text-light">
              More articles coming soon. Follow us on{" "}
              <a
                href="https://www.facebook.com/hopecompassionministries"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent font-semibold hover:underline"
              >
                Facebook
              </a>{" "}
              for updates.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
