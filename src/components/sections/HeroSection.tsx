
const HeroSection = () => (
  <section
    id="home"
    aria-labelledby="hero-title"
    className="relative pt-20 pb-32 overflow-hidden snap-start animate-fadein-section"
    style={{ background: "linear-gradient(135deg, var(--color-bg-alt), var(--color-bg))" }}
  >
    {/* Decorative Background Pattern */}
    <div
      className="absolute inset-0 opacity-5"
      aria-hidden="true"
    >
      <div className="w-full h-full bg-gradient-to-r from-primary-100 to-transparent" />
    </div>

    <div className="container-responsive relative z-10 text-center">
      {/* Headline */}
      <h1
        id="hero-title"
        className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight"
        style={{ color: "var(--color-text-primary)" }}
      >
        In Our Shoes
        <span
          className="block mt-2"
          style={{ color: "var(--color-primary)" }}
        >
          See the World Through New Eyes
        </span>
      </h1>

      {/* Description */}
      <p
        className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed"
        style={{ color: "var(--color-text-secondary)" }}
      >
        An empathy-driven board game helping youth understand the everyday
        experiences of persons with disabilities. Through role-play and real
        community stories,{" "}
        <em>In Our Shoes</em> challenges stereotypes and inspires inclusive
        action.
      </p>

      {/* Call-to-action buttons */}
      <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
        <a href="#about">
          <button
            className="px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            style={{
              backgroundColor: "var(--color-primary)",
              color: "var(--color-text-inverse)",
            }}
          >
            About the Project
          </button>
        </a>
        <a href="#team">
          <button
            className="px-8 py-4 text-lg font-semibold transition-all duration-300 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            style={{
              border: "2px solid var(--color-border)",
              color: "var(--color-text-secondary)",
              backgroundColor: "transparent",
            }}
          >
            Meet the Team
          </button>
        </a>
      </div>
    </div>

    {/* Decorative Animated Circles */}
    <div
      className="absolute top-1/4 left-10 w-20 h-20 rounded-full animate-pulse"
      style={{ backgroundColor: "var(--circle-color-1)" }}
      aria-hidden="true"
    />
    <div
      className="absolute bottom-1/4 right-10 w-16 h-16 rounded-full animate-pulse delay-1000"
      style={{ backgroundColor: "var(--circle-color)" }}
      aria-hidden="true"
    />
  </section>
);

export default HeroSection;
