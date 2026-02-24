import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-background pt-20">
      <div className="text-center px-4">
        <p className="text-accent font-heading text-8xl font-bold mb-4">404</p>
        <h1 className="font-heading text-3xl font-bold text-primary mb-4">
          Page Not Found
        </h1>
        <p className="text-text-light text-lg mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center px-6 py-3 bg-accent hover:bg-accent-light text-primary font-semibold rounded-lg transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
