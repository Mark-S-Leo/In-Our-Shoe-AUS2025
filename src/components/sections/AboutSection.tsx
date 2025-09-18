const AboutSection = () => (
  <section
    id="about"
    role="region"
    aria-labelledby="about-heading"
    className="py-24 snap-start animate-fadein-section"
    style={{ backgroundColor: "var(--color-bg)" }}
  >
    <div className="container-responsive">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            id="about-heading"
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ color: "var(--color-text-primary)" }}
          >
            Our Mission
          </h2>
          <p
            className="text-xl max-w-3xl mx-auto"
            style={{ color: "var(--color-text-secondary)" }}
          >
            Building awareness and fostering understanding through the power of
            accessible storytelling and inclusive design.
          </p>
        </div>

        {/* Three Pillars */}
        <div className="grid md:grid-cols-3 gap-12">
          {[
            {
              title: "Accessible Design",
              description:
                "Designing tools and games that are inclusive, featuring tactile elements, sign language, and clear visuals.",
              img: "/assets/about/access.jpg",
              alt: "Accessible design illustration",
              color: "primary",
            },
            {
              title: "Community Impact",
              description:
                "Grounded in real stories from persons with disabilities in Thailand, ensuring authenticity and relevance.",
              img: "/assets/about/community.jpg",
              alt: "Community collaboration illustration",
              color: "accent",
            },
            {
              title: "Educational Outreach",
              description:
                "Empowering schools and youth through interactive learning, workshops, and guided lesson plans.",
              img: "/assets/about/education.jpg",
              alt: "Educational tools illustration",
              color: "success",
            },
          ].map((item, idx) => (
            <article
              key={idx}
              className="p-8 text-center border-0 shadow-lg hover:shadow-xl focus-within:shadow-xl transition-all duration-300 rounded-xl"
              style={{ backgroundColor: "var(--color-bg-alt)" }}
            >
              <div
                className="w-28 h-28 md:w-32 md:h-32 aspect-square rounded-2xl flex items-center justify-center mx-auto mb-6 overflow-hidden"
                style={{
                  backgroundColor:
                    item.color === "primary"
                      ? "color-mix(in srgb, var(--color-primary) 12%, transparent)"
                      : item.color === "accent"
                      ? "color-mix(in srgb, var(--color-accent) 12%, transparent)"
                      : "color-mix(in srgb, var(--color-success) 12%, transparent)",
                }}
              >
                <img
                  src={item.img}
                  alt={item.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <h3
                className="text-2xl font-bold mb-4"
                style={{ color: "var(--color-text-primary)" }}
              >
                {item.title}
              </h3>
              <p
                style={{ color: "var(--color-text-secondary)", lineHeight: 1.6 }}
              >
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
