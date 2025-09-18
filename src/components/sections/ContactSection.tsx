import { useRef, useState } from "react";
import { FiMail, FiMapPin, FiSend } from "react-icons/fi";
import emailjs from "@emailjs/browser";
import toast, { Toaster } from "react-hot-toast";

const ContactSection = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setLoading(true);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID!,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID!,
        formRef.current!,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY!
      );
      toast.success(" Message sent successfully!");
      formRef.current?.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      toast.error(" Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      role="region"
      aria-labelledby="contact-heading"
      className="py-16 px-6 theme-transition"
      style={{ backgroundColor: "var(--color-bg-alt2)" }}
    >
      {/* Toast container */}
      <Toaster position="top-right" reverseOrder={false} />

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left: Contact Info */}
        <div className="space-y-6">
          <h2
            id="contact-heading"
            className="text-3xl font-bold"
            style={{ color: "var(--color-text-primary)" }}
          >
            Get in Touch
          </h2>
          <p style={{ color: "var(--color-text-secondary)" }}>
            We’d love to hear from you! Whether you’re a teacher, student, or
            partner, reach out and let’s connect.
          </p>

          <address className="not-italic space-y-4">
            <p
              className="flex items-center"
              style={{ color: "var(--color-text-primary)" }}
            >
              <FiMail className="mr-3 text-primary-500" />
              <a
                href="mailto:inourshoe.aus2025@gmail.com"
                className="hover:underline focus:underline outline-none"
              >
                inourshoe.aus2025@gmail.com
              </a>
            </p>
            <p
              className="flex items-center"
              style={{ color: "var(--color-text-primary)" }}
            >
              <FiMapPin className="mr-3 text-primary-500" /> Bangkok, Thailand
            </p>
          </address>
        </div>

        {/* Right: Contact Form */}
        <div
          className="rounded-2xl shadow-md p-6"
          style={{ backgroundColor: "var(--color-card-bg)" }}
        >
          <form ref={formRef} onSubmit={sendEmail} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium"
                style={{ color: "var(--color-text-primary)" }}
              >
                Your Name
              </label>
              <input
                type="text"
                name="user_name"
                id="name"
                required
                className="w-full mt-1 p-3 rounded-lg border focus:ring-2 focus:ring-primary-500 focus:outline-none"
                style={{
                  borderColor: "var(--color-divider)",
                  backgroundColor: "var(--color-card-bg)",
                  color: "var(--color-text-primary)",
                }}
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium"
                style={{ color: "var(--color-text-primary)" }}
              >
                Your Email
              </label>
              <input
                type="email"
                name="user_email"
                id="email"
                required
                className="w-full mt-1 p-3 rounded-lg border focus:ring-2 focus:ring-primary-500 focus:outline-none"
                style={{
                  borderColor: "var(--color-divider)",
                  backgroundColor: "var(--color-card-bg)",
                  color: "var(--color-text-primary)",
                }}
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium"
                style={{ color: "var(--color-text-primary)" }}
              >
                Message
              </label>
              <textarea
                name="message"
                id="message"
                rows={4}
                required
                className="w-full mt-1 p-3 rounded-lg border focus:ring-2 focus:ring-primary-500 focus:outline-none"
                style={{
                  borderColor: "var(--color-divider)",
                  backgroundColor: "var(--color-card-bg)",
                  color: "var(--color-text-primary)",
                }}
              />
            </div>

            <button
              type="submit"
              aria-label="Send message"
              disabled={loading}
              className={`flex items-center justify-center w-full font-semibold py-3 px-6 rounded-lg shadow-md focus:ring-2 focus:ring-primary-500 focus:outline-none transition
                ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-primary-500 text-white hover:bg-primary-600"
                }`}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    ></path>
                  </svg>
                  Sending...
                </span>
              ) : (
                <>
                  Send Message <FiSend className="ml-2" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
