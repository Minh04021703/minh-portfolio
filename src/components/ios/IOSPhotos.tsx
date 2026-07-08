import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { mockupProjects, type Project } from "~/data/portfolioData";

interface IOSPhotosProps {
  projectsData?: Project[];
  title?: string;
  subtitle?: string;
}

export default function IOSPhotos({ 
  projectsData, 
  title = "Mockup Gallery",
  subtitle = "3D Packaging Design & Product Visualization"
}: IOSPhotosProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [imageLoaded, setImageLoaded] = useState<Record<string, boolean>>({});

  // Use provided projectsData or default to mockup projects
  const projects = projectsData || mockupProjects;

  const handleImageLoad = (id: string) => {
    setImageLoaded((prev) => ({ ...prev, [id]: true }));
  };

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {subtitle}
            </p>
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {projects.length} Projects
          </div>
        </div>
      </div>

      {/* Masonry Grid Gallery */}
      <div className="p-6">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="break-inside-avoid mb-4"
            >
              <div
                onClick={() => handleProjectClick(project)}
                className="group relative bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                {/* Image Container */}
                <div className="relative overflow-hidden">
                  {!imageLoaded[project.id] && (
                    <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse" />
                  )}
                  <img
                    src={project.imagePath}
                    alt={project.title}
                    onLoad={() => handleImageLoad(project.id)}
                    className={`w-full h-auto object-cover transition-all duration-500 group-hover:scale-110 ${
                      imageLoaded[project.id] ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  
                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <div className="text-sm font-semibold mb-1">{project.title}</div>
                      <div className="text-xs opacity-80 line-clamp-2">{project.description}</div>
                    </div>
                  </div>
                </div>

                {/* Info Section */}
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">
                    {project.description}
                  </p>
                  
                  {/* Tags */}
                  {project.tags && (
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 px-2 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center pt-14 px-4 pb-4 sm:p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-red-500/90 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors"
              >
                ✕
              </button>

              {/* Modal Content */}
              <div className="flex flex-col md:flex-row max-h-[90vh]">
                {/* Image Section */}
                <div className="flex-1 bg-gray-100 dark:bg-gray-800 flex items-center justify-center p-8">
                  <img
                    src={selectedProject.imagePath}
                    alt={selectedProject.title}
                    className="max-w-full max-h-[60vh] object-contain rounded-lg shadow-xl"
                  />
                </div>

                {/* Info Section */}
                <div className="w-full md:w-96 bg-white dark:bg-gray-900 p-6 overflow-y-auto">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    {selectedProject.title}
                  </h2>
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                        Description
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                        {selectedProject.description}
                      </p>
                    </div>

                    {selectedProject.tags && (
                      <div>
                        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Tags
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 px-3 py-1.5 rounded-full font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {selectedProject.date && (
                      <div>
                        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Date
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {selectedProject.date}
                        </p>
                      </div>
                    )}

                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="text-xs text-gray-500 dark:text-gray-500">
                        Category: <span className="font-semibold">{selectedProject.category}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
