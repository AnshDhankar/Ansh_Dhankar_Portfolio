import { Award, ShieldCheck, Calendar, BookKey, Zap } from 'lucide-react';
import { CERTIFICATIONS } from '../data';

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 bg-gray-950 relative overflow-hidden">
      {/* Visual background lights */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-mono text-purple-400 uppercase tracking-widest font-semibold font-mono">Credibility</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Certifications & Training
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
        </div>

        {/* Certificate Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {CERTIFICATIONS.map((cert) => (
            <div
              id={`cert-card-${cert.id}`}
              key={cert.id}
              className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 bg-gray-950/40 hover:border-purple-500/20 hover:scale-[1.01] transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                
                {/* Header visuals with Badge */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 group-hover:bg-purple-500/20 transition-colors shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base sm:text-lg text-white group-hover:text-purple-400 transition-colors">
                        {cert.title}
                      </h3>
                      <p className="text-xs text-gray-400 font-medium">{cert.issuer}</p>
                    </div>
                  </div>
                </div>

                {/* Date line details */}
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Issued: {cert.date}</span>
                  </div>
                  {cert.credentialId && (
                    <div className="flex items-center space-x-1">
                      <BookKey className="w-3.5 h-3.5" />
                      <span className="font-mono">ID: {cert.credentialId}</span>
                    </div>
                  )}
                </div>

                {/* Verified badge style label */}
                <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-green-500/10 border border-green-500/20 text-[10px] font-semibold text-green-400 tracking-wide uppercase">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Credential Verified Online</span>
                </div>

              </div>

              {/* Skills learned section */}
              {cert.skillsLearned && cert.skillsLearned.length > 0 && (
                <div className="mt-6 pt-4 border-t border-white/5">
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest font-semibold flex items-center space-x-1 mb-2">
                    <Zap className="w-3.5 h-3.5 text-purple-400" />
                    <span>Focus competencies</span>
                  </p>
                  
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skillsLearned.map((skill, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono text-gray-300 bg-white/5 border border-white/5 px-2 py-1 rounded"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
