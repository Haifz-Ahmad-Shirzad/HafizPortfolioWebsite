
// src/components/Education.jsx

const educationData = [
  {
    id: "high-school-diploma",
    year: "2018 - 2023",
    startYear: "2018",
    endYear: "2023",
    title: "High School Diploma",
    place: "Engineer Abdul Matin High School, Lashkar Gah, Helmand",
    description:
      "Graduated with first position among students. Maintained strong academic performance throughout high school and developed a strong foundation for higher education.",
  },
  {
    id: "english-language-diploma",
    year: "Completed",
    startYear: null,
    endYear: null,
    title: "English Language Diploma",
    place: "Roshan English Center, Helmand",
    description:
      "Completed English language studies with a focus on grammar, vocabulary, communication skills, and academic English proficiency.",
  },
  {
    id: "bachelor-computer-science",
    year: "2023 - Present",
    startYear: "2023",
    endYear: null,
    title: "Bachelor of Computer Science",
    place: "Faculty of Computer Science, Kandahar University",
    description:
      "Currently pursuing a Bachelor's degree in Computer Science at Kandahar University, Afghanistan, with a focus on software engineering, database systems, computer networking, artificial intelligence, and modern web development.",
  },
];

const Education = () => {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="min-h-screen px-6 py-24"
      data-aos="fade-up"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="font-semibold tracking-widest uppercase text-[#00ff88]">
            Education
          </p>

          <h2
            id="education-heading"
            className="mt-3 text-4xl font-black text-black md:text-5xl dark:text-white"
          >
            Academic Journey
          </h2>

          <p className="max-w-2xl mx-auto mt-4 text-gray-500 dark:text-gray-400">
            My academic background in Computer Science, English
            language studies, and continuous learning has shaped
            my technical foundation and software engineering
            career path.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative pl-8 border-l-2 border-[#00ff88]">
          {educationData.map((item, index) => (
            <article
              key={item.id}
              aria-labelledby={`${item.id}-heading`}
              data-aos="fade-right"
              data-aos-delay={index * 150}
              className="relative mb-12"
            >
              {/* Timeline Dot */}
              <div
                aria-hidden="true"
                className="absolute -left-[11px] top-2 w-5 h-5 rounded-full bg-[#00ff88] shadow-lg shadow-[#00ff88]/30"
              />

              {/* Card */}
              <div className="p-6 transition-all duration-300 bg-white shadow-lg dark:bg-[#111118] rounded-2xl hover:-translate-y-1">

                {/* Academic Period */}
                <span className="font-semibold text-[#00ff88]">
                  {item.startYear ? (
                    <>
                      <time dateTime={item.startYear}>
                        {item.startYear}
                      </time>

                      {" - "}

                      {item.endYear ? (
                        <time dateTime={item.endYear}>
                          {item.endYear}
                        </time>
                      ) : (
                        "Present"
                      )}
                    </>
                  ) : (
                    item.year
                  )}
                </span>

                {/* Qualification */}
                <h3
                  id={`${item.id}-heading`}
                  className="mt-2 text-2xl font-bold text-black dark:text-white"
                >
                  {item.title}
                </h3>

                {/* Institution */}
                <p className="mt-1 text-gray-500 dark:text-gray-400">
                  {item.place}
                </p>

                {/* Description */}
                <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-300">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
