import React, { useEffect, useState } from "react";
import axios from "axios";

export default function FeaturedProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get("/api/projects");
        setProjects(res.data);
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  if (loading) {
    return (
      <section className="py-24 text-center">
        <p className="text-gray-500 text-lg">Loading projects...</p>
      </section>
    );
  }

  return (
    <>
      {/* PROJECT GRID */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-4xl md:text-5xl font-bold text-[#3A78C2]">
            Featured Projects
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Showcasing our best work and successful client partnerships
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-16">
            {projects.map((project) => (
              <div
                key={project._id}
                className="rounded-3xl overflow-hidden shadow-xl bg-white"
              >
                {/* IMAGE */}
                <div className="relative">
                  <img
                    src={`http://localhost:5000${project.profileImage}`}
                    alt={project.name}
                    className="w-full h-72 object-cover"
                  />
                  <span className="absolute top-4 left-4 px-4 py-1 bg-teal-600 text-white text-sm rounded-full">
                    {project.category}
                  </span>
                </div>

                {/* INFO */}
                <div className="p-6 text-left">
                  <h3 className="text-2xl font-bold text-gray-800">
                    {project.name}
                  </h3>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="mt-4 text-teal-600 font-semibold flex items-center gap-2"
                  >
                    View Details →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div className="bg-white max-w-4xl w-full rounded-3xl overflow-hidden relative max-h-[90vh] overflow-y-auto">

            {/* CLOSE BUTTON */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-3xl text-gray-600 hover:text-black"
            >
              ×
            </button>

            {/* IMAGE */}
            <img
              src={`http://localhost:5000${selectedProject.profileImage}`}
              alt={selectedProject.name}
              className="w-full h-96 object-cover"
            />

            {/* CONTENT */}
            <div className="p-8 space-y-6 text-left">

              {/* Category */}
              <span className="inline-block px-4 py-1 bg-teal-600 text-white text-sm rounded-full">
                {selectedProject.category}
              </span>

              {/* Title */}
              <h2 className="text-3xl font-bold text-gray-800">
                {selectedProject.name}
              </h2>

              {/* Problem */}
              {selectedProject.problemStatement && (
                <div>
                  <h3 className="text-orange-500 font-semibold text-lg">
                    Problem
                  </h3>
                  <p className="text-gray-600">
                    {selectedProject.problemStatement}
                  </p>
                </div>
              )}

              {/* Solution */}
              {selectedProject.solution && (
                <div>
                  <h3 className="text-teal-600 font-semibold text-lg">
                    Solution
                  </h3>
                  <p className="text-gray-600">
                    {selectedProject.solution}
                  </p>
                </div>
              )}

              {/* Technologies */}
              <div>
                <h3 className="text-blue-600 font-semibold text-lg mb-2">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex gap-4 pt-6">
                {selectedProject.liveLink && (
                  <a
                    href={selectedProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold"
                  >
                    View Live
                  </a>
                )}

                <button className="flex-1 bg-teal-700 hover:bg-teal-800 text-white py-3 rounded-xl font-semibold">
                  Case Study
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
}
