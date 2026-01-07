import React, { useState } from "react";
import { projects } from "../../constants";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="work"
      className="py-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">PROJECTS</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A showcase of my real-world projects and technical skills
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-12 md:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-gray-900 border border-white rounded-2xl shadow-lg hover:scale-105 transition-transform"
          >
            {/* Project Image */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-56 object-cover rounded-t-2xl"
            />

            {/* Content */}
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white">
                {project.title}
              </h3>

              <p className="text-gray-400 mt-3">
                {project.description}
              </p>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-6">
                {/* GitHub */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg text-sm font-semibold border border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white transition"
                >
                  Code
                </a>

                {/* Live */}
                <a
                  href={project.webapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg text-sm font-semibold bg-purple-500 text-white hover:bg-purple-600 transition"
                >
                  Live
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Work;
