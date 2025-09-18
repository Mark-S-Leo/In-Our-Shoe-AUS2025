import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { FaInstagram } from "react-icons/fa6";

const Footer = () => {
  const { t } = useTranslation("navigation");
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: t("main.home"), href: "#home" },
    { name: t("main.about"), href: "#about" },
    { name: t("main.team"), href: "#team" },
  ];

  const resources = [
    { name: t("main.events"), href: "#events" },
    { name: t("main.contact"), href: "#contact" },
  ];

  const socialLinks = [
    {
      name: "Instagram",
      href: "https://www.instagram.com/letswalkinourshoes__/",
      icon: <FaInstagram aria-hidden="true" />,
      gradient: true,
    },
  ];

  const handleSmoothScroll = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    if (href === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const el = document.querySelector(href);
      if (el) {
        const y = (el as HTMLElement).getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  };

  return (
    <footer
      role="contentinfo"
      style={{ backgroundColor: "var(--color-bg-alt1)", color: "var(--color-text-primary)" }}
    >
      <div className="container-responsive py-12 sm:py-16">
        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center lg:text-left">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6 justify-center lg:justify-start">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0"
                style={{ background: "linear-gradient(45deg, var(--color-primary), var(--color-accent))" }}
              >
                <img
                  src="/assets/In Our Shoe.jpg"
                  alt={t("footer.logoAlt", "In Our Shoes Logo")}
                  className="object-contain w-full h-full"
                  draggable="false"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="min-w-0 flex flex-col justify-center">
                <h3
                  className="text-2xl font-bold leading-tight"
                  style={{ color: "var(--color-text-primary1)" }}
                >
                  InOurShoes
                </h3>
                <p className="text-sm mt-1" style={{ color: "var(--color-text-secondary1)" }}>
                  {t("footer.tagline", "See the World Through New Eyes")}
                </p>
              </div>
            </div>

            <p
              className="mb-6 leading-relaxed max-w-full md:max-w-md"
              style={{ color: "var(--color-text-secondary1)" }}
            >
              {t(
                "footer.description",
                "Creating awareness and understanding through the power of storytelling and accessible design. Every story matters, every voice counts."
              )}
            </p>

            {/* Grant Badge */}
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-600 to-primary-700 px-4 py-2 rounded-full text-sm font-medium">
              <span role="img" aria-label="Award">
                🏆
              </span>
              <span>{t("footer.grant", "AUS 2025 NUSC Grant Winner")}</span>
            </div>
          </div>

          {/* Quick Links */}
          <nav
            className="min-w-0 w-full sm:w-1/2 lg:w-auto"
            aria-label={t("footer.quickLinks")}
          >
            <h4 className="text-lg font-semibold mb-6">{t("footer.quickLinks")}</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  {link.href.startsWith("#") ? (
                    <a
                      href={link.href}
                      onClick={(e) => handleSmoothScroll(e, link.href)}
                      className="hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-400 rounded-md px-1 py-1"
                      style={{ color: "var(--color-footer-text)" }}
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-400 rounded-md px-1 py-1"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources */}
          <nav
            className="min-w-0 w-full sm:w-1/2 lg:w-auto"
            aria-label={t("footer.resources")}
          >
            <h4 className="text-lg font-semibold mb-6">{t("footer.resources")}</h4>
            <ul className="space-y-3">
              {resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                    className="hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-400 rounded-md px-1 py-1"
                    style={{ color: "var(--color-text-secondary1)" }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Social Links + Accessibility */}
        <div className="border-t mt-12 pt-8" style={{ borderColor: "var(--color-text-secondary)" }}>
          <div className="flex flex-col md:flex-row justify-center lg:justify-between items-center">
            {/* Social */}
            <div className="mb-6 md:mb-0 flex flex-col items-center md:items-start">
              <h4 className="text-lg font-semibold mb-4">{t("footer.connect")}</h4>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary-400"
                    aria-label={`Follow us on ${social.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={
                      social.gradient
                        ? {
                            background:
                              "linear-gradient(45deg, #f58529, #dd2a7b, #8134af, #515bd4)",
                          }
                        : {
                            backgroundColor: "var(--color-footer-surface)",
                            border: "1px solid rgba(255,255,255,0.06)",
                          }
                    }
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Accessibility note */}
            <div className="text-center lg:text-right">
              <p className="text-sm mb-2" style={{ color: "var(--color-text-secondary)" }}>
                {t("footer.madeWith")}
              </p>
              <p className="text-xs" style={{ color: "var(--color-text-secondary)" }}>
                Built with accessibility in mind • WCAG 2.1 AA compliant
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t mt-8 pt-6" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div
            className="flex flex-col md:flex-row justify-center lg:justify-between items-center text-sm gap-3"
            style={{ color: "var(--color-footer-text)" }}
          >
            <p className="text-center lg:text-left">
              {t("footer.copyright", { year: currentYear })}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
