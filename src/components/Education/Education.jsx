import React from "react";
import { education } from "../../constants";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          My academic journey and qualifications
        </p>
      </div>

      {/* Education Cards */}
      <div className="flex flex-col gap-10">
        {education.map((edu) => (
          <div
            key={edu.id}
            className="flex flex-col sm:flex-row gap-6 items-start bg-gray-900 border border-white rounded-2xl p-6 shadow-[0_0_20px_1px_rgba(130,69,236,0.25)]"
          >
            {/* Logo */}
            <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center shrink-0">
              <img
                src={edu.img}
                alt={edu.school}
                className="w-16 h-16 object-contain"
              />
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <h3 className="text-xl font-semibold text-white">
                  {edu.school}
                </h3>
                {edu.date && (
                  <span className="text-sm text-gray-400">{edu.date}</span>
                )}
              </div>

              <p className="text-purple-400 font-medium mt-1">
                {edu.degree}
              </p>

              {edu.location && (
                <p className="text-sm text-gray-400 mt-1">
                  {edu.location}
                </p>
              )}

              <p className="text-gray-400 mt-3">
                {edu.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
