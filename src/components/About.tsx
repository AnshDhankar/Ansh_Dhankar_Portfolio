import { GraduationCap, Code2, BrainCircuit, BarChartHorizontal, CheckCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function About() {
  const pillars = [
    {
      icon: <Code2 className="w-5 h-5 text-blue-400" />,
      title: "Software Development",
      description: "Writing clean, efficient, and well-designed object-oriented code, particularly in Java and modern web stacks."
    },
    {
      icon: <BrainCircuit className="w-5 h-5 text-purple-400" />,
      title: "AI & ML",
      description: "Designing classifiers, statistics regressions, and preprocessing structures with python ML environments."
    },
    {
      icon: <BarChartHorizontal className="w-5 h-5 text-cyan-400" />,
      title: "Data Analytics",
      description: "Aggregating metrics and modeling responsive insights, charts, and visualizations on Power BI systems."
    },
    {
      icon: <GraduationCap className="w-5 h-5 text-indigo-400" />,
      title: "Academic Focus",
      description: "Pursuing deep knowledge in Algorithms, database design, and systems architectures at MIET, India."
    }
  ];

  return (
    <section id="about" className="py-24 bg-gray-950 relative overflow-hidden">
      {/* Decorative backdrop */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-mono text-blue-400 uppercase tracking-widest font-semibold">Get to know me</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            About Me
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Story Intro and Info Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Story intro (7 columns) */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-display font-bold text-2xl text-white">
              Passionate CSE Student specializing in <span className="text-blue-400">AI & Machine Learning</span>
            </h3>
            
            <p className="text-gray-400 leading-relaxed font-light">
              {PERSONAL_INFO.aboutMe.intro}
            </p>
            
            <p className="text-gray-400 leading-relaxed font-light">
              {PERSONAL_INFO.aboutMe.description}
            </p>

            <div className="pt-4 border-t border-white/5 space-y-3">
              <p className="text-xs font-mono text-gray-500 uppercase tracking-widest font-semibold">Core Focus Areas</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PERSONAL_INFO.aboutMe.focusAreas.map((area, index) => (
                  <div key={index} className="flex items-center space-x-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-green-400 shrink-0" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Core Pillars Cards (6 columns) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shadow-inner">
                    {pillar.icon}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base text-white">{pillar.title}</h4>
                    <p className="text-xs text-gray-500 mt-2 leading-relaxed font-light">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
