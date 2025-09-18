const teamMembers = [
  {
    name: "Tuchlaituchtorn Tosuksri",
    img: "/assets/Teams/Angpao.png",
    role: "Project Director",
  },
  {
    name: "Nichakorn Khamtoei",
    img: "/assets/Teams/Ploy.png",
    role: "Information & Research",
  },
  {
    name: "Novanda Akbar Dwiyanto",
    img: "/assets/Teams/Novan.png",
    role: "Business & Marketing",
  },
  {
    name: "Pham Viet Ha",
    img: "/assets/Teams/Ha.png",
    role: "Workshops & Lesson Plans",
  },
  {
    name: "Pakjira Wattanakorn",
    img: "/assets/Teams/Ice.png",
    role: "Creative & Game Visuals",
  },
  {
    name: "Muhammad Nuur Iqmal Bin Abu Bakar",
    img: "/assets/Teams/Iqmal.png",
    role: "Game Development",
  },
  {
    name: "Swan Yee Htet",
    img: "/assets/Teams/Swan.jpg",
    role: "Game Development",
  },
];

const TeamSection = () => (
  <section
    id="team"
    aria-labelledby="team-title"
    className="py-24 snap-start animate-fadein-section"
    style={{ backgroundColor: "var(--color-bg)" }}
  >
    <div className="container-responsive">
      {/* Section Header */}
      <div className="max-w-4xl mx-auto text-center">
        <h2
          id="team-title"
          className="text-4xl md:text-5xl font-bold mb-8"
          style={{ color: "var(--color-text-primary)" }}
        >
          Our Team
        </h2>
        <p
          className="text-xl mb-8"
          style={{ color: "var(--color-text-secondary)" }}
        >
          A diverse group of AUS 2025 delegates working together to bring{" "}
          <span className="font-semibold">In Our Shoes</span> to life. Each of
          us contributes unique skills and perspectives to design experiences
          that inspire empathy, accessibility, and inclusion.
        </p>
      </div>

      {/* Team Grid */}
      <ul
        className="flex flex-wrap justify-center gap-6"
        role="list"
      >
        {teamMembers.map((member) => (
          <li
            key={member.name}
            className="w-full sm:w-[45%] md:w-[30%] lg:w-[22%] max-w-xs p-6 rounded-xl shadow-md flex flex-col"
            style={{ backgroundColor: "var(--color-bg-alt)" }}
          >
            {/* Image */}
            <div
              className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 mx-auto rounded-full mb-4 overflow-hidden flex items-center justify-center aspect-square"
              style={{
                background:
                  "color-mix(in srgb, var(--color-accent) 12%, transparent)",
              }}
            >
              <img
                src={member.img}
                alt={`Portrait of ${member.name}, ${member.role}`}
                className="w-full h-full object-cover object-center"
                width={160}
                height={160}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
              />
            </div>

            {/* Name & Role */}
            <h3
              className="text-2xl font-bold mb-2 text-center"
              style={{ color: "var(--color-text-primary)" }}
            >
              {member.name}
            </h3>
            <p
              className="mt-auto text-center"
              style={{ color: "var(--color-text-secondary)" }}
            >
              {member.role}
            </p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default TeamSection;
