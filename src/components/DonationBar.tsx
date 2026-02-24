import { Heart } from "lucide-react";

export default function DonationBar() {
  return (
    <section className="bg-accent py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-primary font-heading text-lg font-semibold text-center sm:text-left">
          Your generosity transforms lives.
        </p>
        <a
          href="https://app.easytithe.com/app/giving/hope1105214"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-light text-white font-semibold text-sm rounded-lg transition-colors"
        >
          <Heart size={16} />
          Give Today
        </a>
      </div>
    </section>
  );
}
