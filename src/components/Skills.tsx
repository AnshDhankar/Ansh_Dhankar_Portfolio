import { useState, useEffect } from 'react';
import { Database, Code, Brain, BarChart3, Terminal, Settings, Layers, PieChart, Flame, GitBranch, Coffee } from 'lucide-react';
import { SKILLS, Skill } from '../data';

export default function Skills() {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    // Start animation trigger
    const timer = setTimeout(() => setAnimated(true), 300);
    return () => clearTimeout(timer);
  }, []);

  // Map icon strings to Lucide components safely
  const getIcon = (iconName: string, category: string) => {
    const sizeClasses = "w-4 h-4";
    switch (iconName) {
      case "Coffee":
        return <Coffee className={`${sizeClasses} text-amber-400`} />;
      case "Layers":
        return <Layers className={`${sizeClasses} text-blue-400`} />;
      case "Database":
        return <Database className={`${sizeClasses} text-emerald-400`} />;
      case "Cpu":
        return <Code className={`${sizeClasses} text-cyan-400`} />;
      case "BarChart3":
        return <BarChart3 className={`${sizeClasses} text-indigo-400`} />;
      case "Terminal":
        return <Terminal className={`${sizeClasses} text-pink-400`} />;
      case "PieChart":
        return <PieChart className={`${sizeClasses} text-yellow-400`} />;
      case "Flame":
        return <Flame className={`${sizeClasses} text-orange-400`} />;
      case "GitBranch":
        return <GitBranch className={`${sizeClasses} text-purple-400`} />;
      default:
        return category === "technical" 
          ? <Code className={`${sizeClasses} text-blue-400`} /> 
          : <Brain className={`${sizeClasses} text-purple-400`} />;
    }
  };

  const categories = [
    {
      id: "technical",
      title: "Core Programming Languages & Systems",
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: "concept",
      title: "Engineering Concepts & Logic",
      color: "from-purple-500 to-pink-500"
    },
    {
      id: "tool",
      title: "Analytical Tools & Frameworks",
      color: "from-yellow-500 to-orange-500"
    }
  ];

  return (
    <section id="skills" className="py-24 bg-gray-900 border-y border-white/5 relative overflow-hidden">
      {/* Dynamic Background Circle */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-mono text-purple-400 uppercase tracking-widest font-semibold">Competency</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Technical Expertise
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto rounded-full" />
        </div>

        {/* 3 Column Grid for Skill Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {categories.map((cat) => {
            const filteredSkills = SKILLS.filter(s => s.category === cat.id);
            return (
              <div
                key={cat.id}
                className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 bg-gray-950/40 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display font-bold text-lg text-white mb-6 border-b border-white/5 pb-3">
                    {cat.title}
                  </h3>
                  
                  <div className="space-y-6">
                    {filteredSkills.map((skill, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center text-sm">
                          <div className="flex items-center space-x-2.5">
                            <div className="p-1.5 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                              {getIcon(skill.iconName, skill.category)}
                            </div>
                            <span className="font-medium text-gray-200">{skill.name}</span>
                          </div>
                          <span className="font-mono text-xs text-gray-400 font-semibold">{skill.level}%</span>
                        </div>
                        
                        {/* Interactive level progress bar */}
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                          <div
                            className={`h-full bg-gradient-to-r ${cat.color} rounded-full transition-all duration-1000 ease-out`}
                            style={{ width: animated ? `${skill.level}%` : '0%' }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Additional footer element indicating dedication */}
                <div className="mt-8 pt-4 border-t border-white/5 flex items-center space-x-2 text-[11px] text-gray-500 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                  <span>Self-Assessed Progress</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
