import { ArrowRight, FileText, Send, Code, Brain, BarChart } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
// @ts-ignore
import profilePic from '../../Images/AnshChatGPT Image Jun 14, 2026, 12_17_49 AM.png';

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-gray-950"
    >
      {/* Decorative Blur Backgrounds Pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-600/10 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-1/4 right-1/4 w-[250px] md:w-[450px] h-[250px] md:h-[450px] bg-purple-600/10 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '12s' }} />
        
        {/* Fine grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Copy and Actions */}
        <div id="hero-left" className="lg:col-span-8 flex flex-col items-start space-y-6 text-left">
          
          {/* Internship Availability Badge */}
          <div id="internship-badge" className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-semibold uppercase tracking-wider shadow-lg shadow-emerald-950/20">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span>Available for Internships</span>
          </div>
          


          {/* Majestic Hero Headings */}
          <div className="space-y-2">
            <h1 className="font-display font-light text-2xl sm:text-3xl text-gray-400 tracking-tight">
              Hello, I am <span className="font-semibold text-white">{PERSONAL_INFO.name}</span>
            </h1>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-[1.1]">
              Aspiring <span className="text-gradient-purple">Software Developer</span> & <span className="text-gradient-cyan">AI/ML Enthusiast</span>
            </h2>
          </div>

          {/* Summary */}
          <p className="max-w-xl text-gray-400 font-sans text-base sm:text-lg leading-relaxed font-light">
            B.Tech Computer Science & Engineering student specializing in AI & ML. 
            Passionate about creating modern software solutions, engineering predictive pipelines, and turning data indicators into strategic business assets.
          </p>

          {/* Hero CTAs */}
          <div id="hero-cta-group" className="flex flex-wrap gap-4 pt-2">
            <a
              id="hero-cta-projects"
              href="#projects"
              className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-semibold to-indigo-600 text-white font-semibold text-sm shadow-lg shadow-blue-900/20 hover:shadow-blue-900/40 hover:scale-105 transition-all duration-300"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              id="hero-cta-contact"
              href="#contact"
              className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-sm transition-all duration-300 hover:scale-105"
            >
              <span>Contact Me</span>
              <Send className="w-4 h-4 text-gray-400" />
            </a>

            <button
              id="hero-cta-resume"
              onClick={onOpenResume}
              className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-400 font-semibold text-sm transition-all duration-300 hover:scale-105"
            >
              <FileText className="w-4 h-4" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>

        {/* Right Side: Profile Photo with Glow Effects & Professional Borders */}
        <div id="hero-right" className="lg:col-span-4 flex justify-center lg:justify-end items-center">
          <div className="relative w-full max-w-[255px] sm:max-w-[285px] aspect-square rounded-3xl p-1 bg-gradient-to-tr from-blue-500/40 via-transparent to-purple-500/40 shadow-2xl group">
            {/* Purple/Blue Ambient Glow Shadow behind */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur opacity-40 group-hover:opacity-60 transition duration-1000 -z-10" />
            
            <div className="w-full h-full rounded-[22px] bg-gray-900 border-4 border-white shadow-xl overflow-hidden relative flex items-center justify-center">
              <img
                src={profilePic}
                alt="Ansh Dhankar"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
