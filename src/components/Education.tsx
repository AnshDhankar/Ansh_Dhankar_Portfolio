import { GraduationCap, Calendar, MapPin, Award, CheckSquare } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data';

export default function Education() {
  return (
    <section id="education" className="py-24 bg-gray-900 border-t border-white/5 relative overflow-hidden">
      {/* Decorative backing pattern */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-mono text-blue-400 uppercase tracking-widest font-semibold font-mono">Academic Track</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Academic Background
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full" />
        </div>

        {/* Timeline Layout */}
        <div className="max-w-4xl mx-auto">
          <div className="relative border-l border-white/10 pl-6 sm:pl-8 ml-4 sm:ml-6 space-y-12">
            
            {EDUCATION_TIMELINE.map((edu) => (
              <div id={`edu-milestone-${edu.id}`} key={edu.id} className="relative group">
                
                {/* Timeline Node Ring */}
                <span className="absolute -left-[35px] sm:-left-[43px] top-1.5 flex items-center justify-center w-8 h-8 rounded-full bg-gray-950 border border-blue-500 text-blue-400 shadow-md transition-transform duration-300 group-hover:scale-110">
                  <GraduationCap className="w-4 h-4" />
                </span>

                {/* Milestone Detail Card */}
                <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 bg-gray-950/40 hover:border-white/10 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                    
                    {/* Header */}
                    <div className="space-y-1">
                      <span className="inline-flex items-center space-x-1.5 text-[10px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded font-semibold tracking-wider">
                        Active Education
                      </span>
                      <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                        {edu.title}
                      </h3>
                      <p className="text-sm text-gray-300 font-medium">
                        {edu.institution}
                      </p>
                    </div>

                    {/* Metadata indicators */}
                    <div className="flex flex-col space-y-1 text-xs text-gray-500 sm:text-right shrink-0">
                      <div className="flex items-center sm:justify-end space-x-1.5">
                        <Calendar className="w-3.5 h-3.5 text-blue-500/80" />
                        <span className="font-semibold text-gray-300">{edu.period}</span>
                      </div>
                      <div className="flex items-center sm:justify-end space-x-1.5">
                        <MapPin className="w-3.5 h-3.5 text-gray-500" />
                        <span>{edu.location || "India"}</span>
                      </div>
                    </div>

                  </div>

                  {/* Summary Core Description */}
                  <div className="mt-4 pt-4 border-t border-white/5 space-y-4">
                    <p className="text-sm text-gray-400 leading-relaxed font-light">
                      {edu.description}
                    </p>

                    {/* Highlighted Syllabus Subjects */}
                    {edu.highlights && (
                      <div className="space-y-2 pt-2">
                        <p className="text-xs font-mono text-gray-500 uppercase tracking-widest font-semibold flex items-center space-x-1">
                          <Award className="w-3.5 h-3.5 text-yellow-500/80" />
                          <span>Pillars & Focus Topics</span>
                        </p>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {edu.highlights.map((hil, idx) => (
                            <div key={idx} className="flex items-start space-x-2 text-xs text-gray-400">
                              <CheckSquare className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                              <span className="leading-relaxed">{hil}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                </div>

              </div>
            ))}

            {/* Simulated Anticipated Milestone Future Track */}
            <div className="relative group opacity-60">
              <span className="absolute -left-[35px] sm:-left-[43px] top-1.5 flex items-center justify-center w-8 h-8 rounded-full bg-gray-950 border border-gray-800 text-gray-600 shadow-sm">
                <Calendar className="w-3.5 h-3.5" />
              </span>
              <div className="p-4 sm:p-6 rounded-xl border border-dashed border-white/5 bg-gray-950/20 text-xs text-gray-500">
                <p className="font-semibold text-gray-400 uppercase tracking-wide">Continuous Progression Models</p>
                <p className="mt-1 font-light">Further academic specializations in NLP, High Scale Datasets modeling, deep learning architectures, and distributed systems engineering.</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
