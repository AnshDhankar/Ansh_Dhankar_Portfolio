import { useState } from 'react';
import { ExternalLink, Github, Filter, Code, Sparkles, BookOpen, Layers, CheckCircle } from 'lucide-react';
import { PROJECTS, Project } from '../data';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'web' | 'ml'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { value: 'all', label: 'All Projects' },
    { value: 'web', label: 'Web Applications' },
    { value: 'ml', label: 'Machine Learning' },
  ] as const;

  const filteredProjects = PROJECTS.filter((p) => {
    if (selectedCategory === 'all') return true;
    return p.category === selectedCategory;
  });

  return (
    <section id="projects" className="py-24 bg-gray-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-mono text-blue-400 uppercase tracking-widest font-semibold">Portfolio pieces</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Key Project Work
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full" />
        </div>

        {/* Filter Categories Tabs */}
        <div className="flex justify-center items-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-md">
            {categories.map((cat) => (
              <button
                id={`filter-btn-${cat.value}`}
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 sm:px-6 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  selectedCategory === cat.value
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-650/40'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((p) => (
            <div
              id={`project-card-${p.id}`}
              key={p.id}
              className={`group relative rounded-2xl bg-gray-900/60 border border-white/5 p-6 hover:border-white/15 hover:shadow-2xl hover:shadow-black/50 transition-all duration-300 flex flex-col justify-between ${
                p.featured ? 'ring-1 ring-blue-500/20 bg-gradient-to-b from-gray-900/60 to-blue-950/10' : ''
              }`}
            >
              <div>
                {/* Visual Label Banner */}
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-full uppercase tracking-widest">
                    {p.category === 'web' ? 'Web System' : 'ML Pipeline'}
                  </span>
                  
                  {p.featured && (
                    <span className="flex items-center space-x-1 text-[10px] text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5 fill-amber-400" />
                      <span>Featured</span>
                    </span>
                  )}
                </div>

                {/* Info Text */}
                <h3 className="font-display font-bold text-lg text-white mb-2 tracking-tight group-hover:text-blue-400 transition-colors">
                  {p.title}
                </h3>
                
                <p className="text-gray-400 text-sm font-light leading-relaxed mb-6 line-clamp-3">
                  {p.description}
                </p>
              </div>

              {/* Technologies List */}
              <div>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {p.technologies.slice(0, 4).map((tech, idx) => (
                    <span key={idx} className="text-[10px] font-mono text-gray-400 bg-white/5 px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                  {p.technologies.length > 4 && (
                    <span className="text-[9px] font-mono text-gray-500 bg-white/5 px-1.5 py-1 rounded">
                      +{p.technologies.length - 4} more
                    </span>
                  )}
                </div>

                {/* Read Details Interactive Card footer Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <button
                    id={`project-details-${p.id}`}
                    onClick={() => setSelectedProject(p)}
                    className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center space-x-1.5 cursor-pointer uppercase tracking-wider"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>View Project Insights</span>
                  </button>
                  
                  {p.githubUrl && (
                    <a
                      id={`project-github-${p.id}`}
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 px-2 text-xs rounded-lg text-gray-500 hover:text-white hover:bg-white/5 transition-colors flex items-center space-x-1"
                      title="View GitHub Repository"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Insights Inspector Modal */}
        {selectedProject && (
          <div
            id="project-inspector-overlay"
            className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <div
              id="project-inspector-modal"
              className="w-full max-w-2xl bg-gray-900 border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-zoom-in"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Banner Title */}
              <div className="px-6 py-5 bg-gray-950 border-b border-white/5 flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 rounded-lg bg-blue-600/10 text-blue-400 border border-blue-500/20">
                    <Code className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-blue-400 uppercase tracking-widest block">Project Spec Inspection</span>
                    <h4 className="font-display font-bold text-white text-base mt-0.5">{selectedProject.title}</h4>
                  </div>
                </div>
                <button
                  id="project-inspector-close"
                  onClick={() => setSelectedProject(null)}
                  className="text-xs bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white px-3 py-1.5 rounded-lg transition-colors font-semibold"
                >
                  Close
                </button>
              </div>

              {/* Core Specs Body */}
              <div className="p-6 md:p-8 space-y-6 overflow-y-auto max-h-[70vh]">
                <div className="space-y-2">
                  <h5 className="text-xs font-mono text-gray-500 uppercase tracking-wider font-semibold">Project objective</h5>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {selectedProject.longDescription || selectedProject.description}
                  </p>
                </div>

                {/* Tech specifications tag stack */}
                <div className="space-y-3">
                  <h5 className="text-xs font-mono text-gray-500 uppercase tracking-wider font-semibold">Technologies Utilized</h5>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech, idx) => (
                      <span key={idx} className="text-xs font-mono text-gray-300 bg-white/5 border border-white/5 px-3 py-1 rounded-lg">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project highlights detail */}
                {selectedProject.achievements && (
                  <div className="space-y-3 pt-4 border-t border-white/5">
                    <h5 className="text-xs font-mono text-gray-500 uppercase tracking-wider font-semibold">Key Achievements & Outcomes</h5>
                    <div className="space-y-2">
                      {selectedProject.achievements.map((ach, idx) => (
                        <div key={idx} className="flex items-start space-x-2.5 text-xs text-gray-400">
                          <CheckCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{ach}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Inspector actions footer */}
              <div className="px-6 py-4 bg-gray-950/50 border-t border-white/5 flex justify-end space-x-3">
                {selectedProject.githubUrl && (
                  <a
                    id="project-modal-code-link"
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-bold transition-all"
                  >
                    <Github className="w-4 h-4 text-gray-400" />
                    <span>Browse Repository</span>
                  </a>
                )}
                {selectedProject.demoUrl && selectedProject.demoUrl !== '#' && (
                  <a
                    id="project-modal-live-link"
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all"
                  >
                    <span>View System Demo</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
