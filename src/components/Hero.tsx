interface HeroProps {
  title: string;
  subtitle?: string;
  full?: boolean;
  split?: boolean;
  rightContent?: React.ReactNode;
  children?: React.ReactNode;
}

export default function Hero({
  title,
  subtitle,
  full = false,
  split = false,
  rightContent,
  children,
}: HeroProps) {
  if (split) {
    return (
      <section className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light/20 to-bg-dark" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left: Text */}
            <div className="text-center lg:text-left">
              <p className="text-accent font-medium tracking-wider uppercase text-sm mb-4 animate-fade-in-up">
                Hope & Compassion Ministries
              </p>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                {title}
              </h1>
              {subtitle && (
                <p className="text-lg text-white/70 max-w-xl mx-auto lg:mx-0 mb-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                  {subtitle}
                </p>
              )}
              {children && (
                <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
                  {children}
                </div>
              )}
            </div>
            {/* Right: Video / Content */}
            <div className="animate-fade-in-up" style={{ animationDelay: "0.35s" }}>
              {rightContent}
            </div>
          </div>
        </div>
        {/* Decorative gradient at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-background to-transparent" />
      </section>
    );
  }

  if (full) {
    return (
      <section className="relative min-h-screen flex items-center justify-center bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light/30 to-primary opacity-90" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center pt-20">
          <p className="text-accent font-medium tracking-wider uppercase text-sm mb-4 animate-fade-in-up">
            Hope & Compassion Ministries
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              {subtitle}
            </p>
          )}
          {children && (
            <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              {children}
            </div>
          )}
        </div>
        {/* Decorative gradient at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>
    );
  }

  return (
    <section className="bg-primary pt-32 pb-16 sm:pt-36 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg text-white/70 max-w-2xl mx-auto">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
