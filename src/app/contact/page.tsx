import type { Metadata } from "next";
import Hero from "@/components/Hero";
import { Phone, Mail, MapPin, Facebook, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Hope & Compassion Ministries in Conway, Arkansas. Call 501-514-1625 for addiction recovery, counseling, and support.",
};

export default function ContactPage() {
  return (
    <>
      <Hero
        title="Contact Us"
        subtitle="Take the first step toward freedom"
      />

      {/* Contact Info */}
      <section className="section bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Get In Touch */}
            <div>
              <h2 className="font-heading text-3xl font-bold text-primary mb-6">
                Get In Touch
              </h2>
              <p className="text-text-light text-lg mb-8">
                If you or someone you know is struggling with addiction,
                emotional pain, or spiritual bondage, reach out today. We&apos;re
                here to help.
              </p>

              <div className="space-y-6">
                {/* Greg */}
                <div className="bg-bg-warm rounded-xl p-6">
                  <h3 className="font-heading text-lg font-bold text-primary mb-3">
                    Greg Hogan &mdash; Founder / Director
                  </h3>
                  <div className="space-y-2">
                    <a
                      href="tel:501-514-1625"
                      className="flex items-center gap-3 text-text-light hover:text-accent transition-colors"
                    >
                      <Phone size={18} className="text-accent shrink-0" />
                      501-514-1625
                    </a>
                    <a
                      href="mailto:ghogan@hopeandcompassion.org"
                      className="flex items-center gap-3 text-text-light hover:text-accent transition-colors"
                    >
                      <Mail size={18} className="text-accent shrink-0" />
                      ghogan@hopeandcompassion.org
                    </a>
                  </div>
                </div>

                {/* Pete */}
                <div className="bg-bg-warm rounded-xl p-6">
                  <h3 className="font-heading text-lg font-bold text-primary mb-3">
                    Pete Hance &mdash; Counselor
                  </h3>
                  <div className="space-y-2">
                    <a
                      href="tel:501-581-8046"
                      className="flex items-center gap-3 text-text-light hover:text-accent transition-colors"
                    >
                      <Phone size={18} className="text-accent shrink-0" />
                      501-581-8046
                    </a>
                    <a
                      href="mailto:Phance098@gmail.com"
                      className="flex items-center gap-3 text-text-light hover:text-accent transition-colors"
                    >
                      <Mail size={18} className="text-accent shrink-0" />
                      Phance098@gmail.com
                    </a>
                  </div>
                </div>

                {/* Social */}
                <a
                  href="https://www.facebook.com/hopecompassionministries"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-text-light hover:text-accent transition-colors"
                >
                  <Facebook size={18} className="text-accent shrink-0" />
                  Follow us on Facebook
                </a>
              </div>
            </div>

            {/* Visit Us */}
            <div>
              <h2 className="font-heading text-3xl font-bold text-primary mb-6">
                Visit Us
              </h2>
              <div className="flex items-start gap-3 mb-6">
                <MapPin size={20} className="text-accent shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-primary">
                    Hope &amp; Compassion Ministries Inc.
                  </p>
                  <p className="text-text-light">
                    1105 Deer St. Suite 14
                    <br />
                    Conway, AR 72034
                  </p>
                </div>
              </div>

              {/* Google Map */}
              <div className="rounded-2xl overflow-hidden shadow-sm border border-border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3282.8!2d-92.4413!3d35.0887!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87d2a1f3c6e4b2d7%3A0x1234567890!2s1105+Deer+St+%23+14%2C+Conway%2C+AR+72034!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="350"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Hope & Compassion Ministries Location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DOORS Meetings */}
      <section className="section bg-bg-warm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-4">
              Find a DOORS Meeting
            </h2>
            <p className="text-text-light text-lg max-w-2xl mx-auto">
              DOORS meetings are available at multiple locations across Arkansas.
              Call us for current meeting times and locations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
              <MapPin size={24} className="text-accent mb-3" />
              <h3 className="font-heading text-lg font-bold text-primary mb-2">
                Conway, AR
              </h3>
              <p className="text-text-light text-sm mb-3">
                Fairfield Inn &amp; Suites
                <br />
                Conway, Arkansas
              </p>
              <div className="flex items-center gap-2 text-sm text-text-light">
                <Clock size={14} className="text-accent" />
                Call for meeting times
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
              <MapPin size={24} className="text-accent mb-3" />
              <h3 className="font-heading text-lg font-bold text-primary mb-2">
                Little Rock, AR
              </h3>
              <p className="text-text-light text-sm mb-3">
                GoodWill Headquarters
                <br />
                Little Rock, Arkansas
              </p>
              <div className="flex items-center gap-2 text-sm text-text-light">
                <Clock size={14} className="text-accent" />
                Call for meeting times
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
              <MapPin size={24} className="text-accent mb-3" />
              <h3 className="font-heading text-lg font-bold text-primary mb-2">
                Springfield, AR
              </h3>
              <p className="text-text-light text-sm mb-3">
                Cove Chapel
                <br />
                Springfield, Arkansas
              </p>
              <div className="flex items-center gap-2 text-sm text-text-light">
                <Clock size={14} className="text-accent" />
                Call for meeting times
              </div>
            </div>
          </div>

          <div className="text-center mt-10">
            <a
              href="tel:501-514-1625"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-light text-primary font-semibold rounded-lg transition-colors"
            >
              <Phone size={16} />
              Call 501-514-1625 for More Info
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
