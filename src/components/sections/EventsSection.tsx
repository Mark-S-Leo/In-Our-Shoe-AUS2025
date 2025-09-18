import { FiMapPin, FiCalendar } from "react-icons/fi";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import "../../styles/timeline.css";

const EventsSection = () => {
  const timeline = [
    {
      title: "Welcome & Check-in",
      details:
        "Gather students, take attendance, introduce DEI and project overview.",
    },
    {
      title: "Icebreaker Games",
      details:
        "Circle Command + Form-a-Group activities to energize and connect students.",
    },
    {
      title: "Pass the Paper Challenge",
      details:
        "Team game showing how adapting together helps overcome limitations.",
    },
    {
      title: "Board Game Session",
      details:
        "Students play In Our Shoes in groups. Facilitators guide and ask reflection questions.",
    },
    {
      title: "Group Reflection",
      details:
        "Discussion: What barriers stood out? What does inclusion mean now?",
    },
    {
      title: "Wrap-up & Closing",
      details:
        "Students write reflections, take group photos, and commit to inclusive actions.",
    },
  ];

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="py-24 snap-start animate-fadein-section"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <div className="container-responsive">
        {/* Header */}
        <header className="max-w-5xl mx-auto text-center mb-12">
          <h2
            id="events-heading"
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: "var(--color-text-primary)" }}
          >
            Upcoming Workshop
          </h2>
          <p
            className="text-xl flex flex-col sm:flex-row justify-center gap-4 items-center"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {/* Location */}
            <span className="inline-flex items-center gap-2">
              <a
                href="https://maps.app.goo.gl/usXbFMtysJcVsoyeA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:underline focus:underline focus:outline-none"
                aria-label="View location of Sainampueng High School on Google Maps"
              >
                <FiMapPin className="text-lg" aria-hidden="true" />
                <span>Sainampueng High School</span>
              </a>
            </span>
            {/* Date */}
            <span className="inline-flex items-center gap-2">
              <FiCalendar className="text-lg" aria-hidden="true" />
              <time dateTime="2025-11-07">November 7, 2025</time>
            </span>
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Event Image */}
          <figure className="rounded-xl overflow-hidden shadow-md">
            <img
              src="/assets/Events/workshop.jpg"
              alt="Students participating in In Our Shoes workshop"
              className="object-cover w-full h-full"
              loading="lazy"
              width="600"
              height="400"
            />
            <figcaption className="sr-only">
              Workshop session with students at Sainampueng High School
            </figcaption>
          </figure>

          {/* Timeline */}
          <div>
            <h3
              className="text-2xl font-bold mb-6"
              style={{ color: "var(--color-text-primary)" }}
            >
              Workshop Plan
            </h3>

            <VerticalTimeline
              animate={true} // ✅ keep transition animations
              lineColor="var(--color-divider)"
              className="timeline"
            >
              {timeline.map((ev, idx) => (
                <VerticalTimelineElement
                  key={idx}
                  iconStyle={{
                    background: "var(--color-primary)",
                    color: "#fff",
                    width: "22px",
                    height: "22px",
                  }}
                  contentStyle={{
                    background: "var(--color-card-bg)",
                    color: "var(--color-text-primary)",
                    boxShadow: "none",
                    padding: "14px 18px",
                  }}
                  contentArrowStyle={{
                    borderRight: "7px solid var(--color-card-bg)",
                  }}
                  className="tight-timeline-item focus:outline-none"
                  aria-label={`Workshop activity: ${ev.title}`}
                >
                  <h4
                    className="font-bold text-lg md:text-xl mb-2"
                    style={{ color: "var(--color-text-primary)" }}
                    tabIndex={0} // makes heading focusable for keyboard users
                  >
                    {ev.title}
                  </h4>
                  <p
                    className="text-sm md:text-base leading-snug"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    {ev.details}
                  </p>
                </VerticalTimelineElement>
              ))}
            </VerticalTimeline>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
