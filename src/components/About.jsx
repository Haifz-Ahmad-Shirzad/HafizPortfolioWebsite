
import { Code, Palette, Rocket, Users, Zap } from "lucide-react";
import profileImage from "../assets/images/hafiz.jpg";

const stats = [
  { value: "7th", label: "Semester Student" },
  { value: "10+", label: "Projects Built" },
  { value: "3", label: "Internships & Experience" },
  { value: "10+", label: "Technologies Learned" },
];

const highlights = [
  {
    icon: Code,
    title: "Clean Code",
    desc: "Building maintainable and scalable applications following software engineering principles.",
  },
  {
    icon: Palette,
    title: "Modern UI",
    desc: "Creating responsive and user-friendly interfaces with React and Tailwind CSS.",
  },
  {
    icon: Rocket,
    title: "Web Applications",
    desc: "Developing complete web applications using the JavaScript ecosystem with MongoDB and PostgreSQL.",
  },
  {
    icon: Users,
    title: "Continuous Learning",
    desc: "Always exploring new technologies, improving problem-solving skills, and growing as a software engineer.",
  },
];

const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative px-4 py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div
          data-aos="fade-up"
          className="mb-16 text-center section-title section-text"
        >
          <span className="text-sm font-medium tracking-widest uppercase text-neon">
            About Me
          </span>

          <h2
            id="about-heading"
            className="mt-3 mb-4 text-2xl font-bold md:text-5xl font-display"
          >
            <span className="text-white">Learning</span>
            <span className="text-gradient"> Building & Growing</span>
          </h2>

          <p className="max-w-2xl mx-auto text-lg text-gray-400">
            Computer Science student focused on software engineering, building
            modern, responsive, and scalable applications while continuously
            improving technical and problem-solving skills.
          </p>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left - Image/Visual */}
          <div data-aos="fade-right" data-aos-duration="800">
            <div className="relative">
              <div
                className="
                  relative
                  w-full
                  min-h-[430px]
                  sm:min-h-[520px]
                  lg:min-h-[620px]
                  rounded-3xl
                  glass-card
                  overflow-hidden
                "
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-br from-[#00ff88]/10 via-transparent to-[#b44dff]/10"
                />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div
                      className="
                        mx-auto mb-6
                        w-60 h-60
                        sm:w-60 sm:h-60
                        md:w-70 md:h-70
                        lg:w-80 lg:h-80
                        xl:w-100 xl:h-100
                        overflow-hidden
                        rounded-[10%]
                        border-2 border-[#00ff88]
                        shadow-2xl shadow-[#00ff88]/20
                        bg-[#111118]
                        shrink-0
                      "
                    >
                      <img
                        src={profileImage}
                        alt="Portrait of Hafiz Ahmad Shirzad"
                        decoding="async"
                        className="object-center w-full h-full object-fit "
                      />
                    </div>

                    <h3 className="text-xl font-bold text-white sm:text-2xl font-display">
                      Hafiz Ahmad Shirzad
                    </h3>

                    <p className="text-gray-400">
                      Computer Science Student | Software Engineer
                    </p>
                  </div>
                </div>

                {/* Decorative elements */}
                <div
                  aria-hidden="true"
                  className="absolute items-center justify-center hidden w-16 h-16 top-4 right-4 sm:flex lg:w-20 lg:h-20 rounded-2xl glass-card"
                >
                  <Code
                    className="w-8 h-8 text-[#00ff88]"
                    aria-hidden="true"
                    focusable="false"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="absolute items-center justify-center hidden bottom-4 left-4 sm:flex w-14 h-14 lg:w-16 lg:h-16 rounded-2xl glass-card"
                >
                  <Zap
                    className="w-6 h-6 text-[#ffdd57]"
                    aria-hidden="true"
                    focusable="false"
                  />
                </div>
              </div>

              {/* Glow effect behind */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-[#00ff88]/10 via-[#00d4ff]/10 to-[#b44dff]/10 blur-2xl -z-10"
              />
            </div>
          </div>

          {/* Right - Content */}
          <div data-aos="fade-left" data-aos-duration="800">
            <h3 className="mb-6 text-2xl font-bold text-white md:text-3xl font-display">
              A dedicated developer with a{" "}
              <span className="text-gradient">creative spark</span>
            </h3>

            <p className="mb-6 leading-relaxed text-gray-400">
              I am Hafiz Ahmad Shirzad, a Software Engineer and Computer
              Science student at Kandahar University, Afghanistan. I focus on
              full-stack web development, backend engineering, and building
              reliable, scalable, and maintainable software applications using
              modern technologies.
            </p>

            <p className="mb-8 leading-relaxed text-gray-400">
              Currently, I work with React, Node.js, Express.js, PostgreSQL,
              Tailwind CSS, and JavaScript. My interests include REST API
              development, database design, software architecture, and solving
              real-world problems through modern software engineering.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <div
                  key={item.title}
                  data-aos="zoom-in"
                  data-aos-delay={i * 100}
                  className="p-4 transition-all duration-300 rounded-2xl glass-card glass-card-hover"
                >
                  <item.icon
                    className="w-6 h-6 text-[#00ff88] mb-2"
                    aria-hidden="true"
                    focusable="false"
                  />

                  <h4 className="mb-1 text-sm font-semibold text-white">
                    {item.title}
                  </h4>

                  <p className="text-xs leading-relaxed text-gray-500">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          data-aos="fade-up"
          data-aos-delay="200"
          className="grid grid-cols-2 gap-6 mt-16 md:grid-cols-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="relative p-6 overflow-hidden text-center rounded-2xl glass-card shimmer"
            >
              <div className="mb-1 text-3xl font-bold md:text-4xl font-display text-gradient">
                {stat.value}
              </div>

              <div className="text-sm text-gray-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
