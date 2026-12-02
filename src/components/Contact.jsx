
// src/components/Contact.jsx

import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";

import {
  Send,
  Mail,
  MapPin,
  Phone,
  CheckCircle2,
  Loader2,
} from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hafizahmadshirzad@gmail.com",
    href: "mailto:hafizahmadshirzad@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Afghanistan",
    href: null,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+93 706 429 910",
    href: "tel:+93706429910",
  },
];

const socials = [
  {
    name: "GitHub",
    url: "https://github.com/Haifz-Ahmad-Shirzad",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/hafiz-ahmad-shirzad-297868335",
  },
];

const initialFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const Contact = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const resetTimeoutRef = useRef(null);
  const submittingRef = useRef(false);

  useEffect(() => {
    return () => {
      clearTimeout(resetTimeoutRef.current);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submittingRef.current) return;

    const payload = {
      from_name: formData.name.trim(),
      from_email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
      time: new Date().toLocaleString(),
    };

    if (
      !payload.from_name ||
      !payload.from_email ||
      !payload.subject ||
      !payload.message
    ) {
      toast.error("Please complete all required fields.");
      return;
    }

    const serviceId =
      import.meta.env.VITE_EMAILJS_SERVICE_ID;

    const templateId =
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

    const publicKey =
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      toast.error(
        "The contact form is temporarily unavailable. Please contact me by email."
      );
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    const toastId = toast.loading("Sending...");

    try {
      await emailjs.send(
        serviceId,
        templateId,
        payload,
        publicKey,
      );

      setIsSubmitted(true);

      toast.success("Message sent successfully!", {
        id: toastId,
      });

      setFormData(initialFormData);

      clearTimeout(resetTimeoutRef.current);

      resetTimeoutRef.current = setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error("EmailJS submission failed:", error);

      toast.error("Failed to send message. Please try again.", {
        id: toastId,
      });
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative px-4 py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div data-aos="fade-up" className="mb-16 text-center">
          <span className="text-neon text-sm font-medium tracking-widest uppercase">
            Contact
          </span>

          <h2
            id="contact-heading"
            className="mt-3 mb-4 text-4xl font-bold md:text-5xl font-display"
          >
            <span className="text-white">Get In </span>
            <span className="text-gradient">Touch</span>
          </h2>

          <p className="max-w-2xl mx-auto text-lg text-gray-400">
            Have a project idea or want to discuss software
            engineering, full-stack web development, internships,
            or professional collaboration? Feel free to contact me.
          </p>
        </div>

        <div className="grid max-w-5xl gap-8 mx-auto lg:grid-cols-3">
          {/* Contact Info Cards */}
          <div
            data-aos="fade-right"
            data-aos-duration="800"
            className="space-y-4"
          >
            {contactInfo.map((info) => {
              const ContactCard = info.href ? "a" : "div";
              const ContactIcon = info.icon;

              return (
                <ContactCard
                  key={info.label}
                  href={info.href || undefined}
                  className="block p-5 transition-all duration-300 rounded-2xl glass-card glass-card-hover"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-neon/10 flex items-center justify-center">
                      <ContactIcon
                        className="w-5 h-5 text-neon"
                        aria-hidden="true"
                        focusable="false"
                      />
                    </div>

                    <div>
                      <p className="text-xs tracking-wider text-gray-500 uppercase">
                        {info.label}
                      </p>

                      <p className="font-medium text-white">
                        {info.value}
                      </p>
                    </div>
                  </div>
                </ContactCard>
              );
            })}

            {/* Social Card */}
            <div
              role="group"
              aria-labelledby="contact-social-heading"
              className="p-5 rounded-2xl glass-card"
            >
              <p
                id="contact-social-heading"
                className="mb-3 text-xs tracking-wider text-gray-500 uppercase"
              >
                Follow Me
              </p>

              <div className="flex gap-3">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Hafiz Ahmad Shirzad on ${social.name}`}
                    className="px-4 py-2 rounded-lg glass-card text-sm text-gray-400 hover:text-neon hover:border-neon/30 transition-all"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            data-aos="fade-left"
            data-aos-duration="800"
            className="lg:col-span-2"
          >
            <form
              onSubmit={handleSubmit}
              aria-label="Contact Hafiz Ahmad Shirzad"
              aria-busy={isSubmitting}
              className="p-6 md:p-8 rounded-3xl glass-card"
            >
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-neon/10 flex items-center justify-center mb-4">
                    <CheckCircle2
                      className="w-8 h-8 text-neon"
                      aria-hidden="true"
                      focusable="false"
                    />
                  </div>

                  <h3 className="mb-2 text-xl font-bold text-white">
                    Message Sent!
                  </h3>

                  <p className="text-gray-400">
                    Thank you for reaching out. I'll get back to you soon.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid gap-4 mb-4 sm:grid-cols-2 ">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block mb-2 text-sm text-gray-400"
                      >
                        Name
                      </label>

                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        readOnly={isSubmitting}
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white/3 border border-gray-700  text-white placeholder-gray-500 focus:outline-none focus:border-neon/40 focus:ring-1 focus:ring-neon/20 transition-all"
                        placeholder="Your name"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block mb-2 text-sm text-gray-400"
                      >
                        Email
                      </label>

                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        readOnly={isSubmitting}
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white/3 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-neon/40 focus:ring-1 focus:ring-neon/20 transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="mb-4">
                    <label
                      htmlFor="contact-subject"
                      className="block mb-2 text-sm text-gray-400"
                    >
                      Subject
                    </label>

                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      readOnly={isSubmitting}
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/3 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-neon/40 focus:ring-1 focus:ring-neon/20 transition-all"
                      placeholder="Project inquiry"
                    />
                  </div>

                  {/* Message */}
                  <div className="mb-6">
                    <label
                      htmlFor="contact-message"
                      className="block mb-2 text-sm text-gray-400"
                    >
                      Message
                    </label>

                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      readOnly={isSubmitting}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/3 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-neon/40 focus:ring-1 focus:ring-neon/20 transition-all resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-linear-to-r from-neon to-neon-blue text-dark-900 font-semibold hover:shadow-xl hover:shadow-neon/30 transition-all duration-300 hover:scale-[1.02] active:scale-98 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          className="w-5 h-5 animate-spin"
                          aria-hidden="true"
                          focusable="false"
                        />

                        Sending...
                      </>
                    ) : (
                      <>
                        <Send
                          className="w-5 h-5"
                          aria-hidden="true"
                          focusable="false"
                        />

                        Send Message
                      </>
                    )}
                  </button>
                </>
              )}
            </form>

            {/* Accessible Submission Status */}
            <div
              className="sr-only"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              {isSubmitting
                ? "Sending your message."
                : isSubmitted
                  ? "Your message was sent successfully."
                  : ""}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
