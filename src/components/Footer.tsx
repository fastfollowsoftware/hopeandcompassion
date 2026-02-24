import Link from "next/link";
import { Phone, Mail, MapPin, Facebook } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/books", label: "Books" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-bg-dark text-white/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-bold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-lg font-bold text-white mb-4">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-accent shrink-0 mt-0.5" />
                <span>
                  1105 Deer St. Suite 14
                  <br />
                  Conway, AR 72034
                </span>
              </li>
              <li>
                <a
                  href="tel:501-514-1625"
                  className="flex items-center gap-3 hover:text-accent transition-colors"
                >
                  <Phone size={18} className="text-accent shrink-0" />
                  501-514-1625
                </a>
              </li>
              <li>
                <a
                  href="mailto:ghogan@hopeandcompassion.org"
                  className="flex items-center gap-3 hover:text-accent transition-colors"
                >
                  <Mail size={18} className="text-accent shrink-0" />
                  ghogan@hopeandcompassion.org
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-heading text-lg font-bold text-white mb-4">
              Connect
            </h3>
            <a
              href="https://www.facebook.com/hopecompassionministries"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/80 hover:text-accent transition-colors mb-6"
            >
              <Facebook size={20} />
              Follow us on Facebook
            </a>
            <div className="mt-4">
              <a
                href="https://app.easytithe.com/app/giving/hope1105214"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2.5 bg-accent hover:bg-accent-light text-primary font-semibold text-sm rounded-lg transition-colors"
              >
                Make a Donation
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-white/50">
          <p>
            &copy; {new Date().getFullYear()} Hope & Compassion Ministries Inc.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
