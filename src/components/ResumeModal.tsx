import { X, Printer, Download, Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, EDUCATION_TIMELINE, CERTIFICATIONS } from '../data';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      id="resume-modal-overlay"
      className="fixed inset-0 z-100 flex items-center justify-center p-4 md:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto"
    >
      <div
        id="resume-modal-container"
        className="relative w-full max-w-4xl bg-gray-900 border border-white/10 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] md:max-h-[95vh] overflow-hidden"
      >
        {/* Header Actions - Hidden to Print standard outputs */}
        <div id="resume-modal-actions-header" className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-gray-950/50 print:hidden">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <h3 className="font-display font-semibold text-white text-base">Recruiter Resume Panel</h3>
          </div>
          <div className="flex items-center space-x-2">
            <button
              id="resume-print-btn"
              onClick={handlePrint}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold tracking-wider uppercase transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              id="resume-close-btn"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Contents */}
        <div 
          id="resume-sheet-container" 
          className="flex-1 overflow-y-auto p-6 md:p-10 bg-white text-gray-800 print:p-0 print:overflow-visible font-sans"
        >
          {/* Printable Warning Details - visible in screen, hides in print */}
          <div className="p-4 mb-6 rounded-xl bg-blue-50 border border-blue-100 text-blue-800 text-xs flex items-start space-x-3 print:hidden">
            <div className="p-1 rounded-md bg-blue-500 text-white shrink-0">
              <Download className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="font-bold">Pro Tip for Recruiters & Hiring Managers:</p>
              <p className="mt-0.5 opacity-90">
                Clicking the <strong>Print / PDF</strong> button above launches your system print manager. Set the destination to <strong>"Save as PDF"</strong> with backgrounds visible to download a perfectly formatted PDF copy.
              </p>
            </div>
          </div>

          {/* Actual Resume Content - Prints perfectly */}
          <div id="resume-content-sheet" className="max-w-[750px] mx-auto text-black">
            {/* Name / Title */}
            <div className="border-b-2 border-gray-900 pb-5">
              <h1 className="font-display font-extrabold text-3xl md:text-4xl text-gray-900 tracking-tight uppercase">
                {PERSONAL_INFO.name}
              </h1>
              <p className="font-display font-medium text-blue-600 text-lg uppercase tracking-wider mt-1">
                {PERSONAL_INFO.headline}
              </p>
              <p className="text-gray-500 text-xs font-medium mt-0.5">
                {PERSONAL_INFO.subHeadline} | 2024 – 2028
              </p>

              {/* Contacts Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 mt-4 text-xs font-medium text-gray-600">
                <div className="flex items-center space-x-1.5">
                  <Mail className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <span>{PERSONAL_INFO.primaryEmail}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Mail className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <span>{PERSONAL_INFO.academicEmail}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Linkedin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <span>linkedin.com/in/ansh-dhankar</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Github className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <span>github.com/anshdhankar</span>
                </div>
              </div>
            </div>

            {/* Objective */}
            <div className="mt-5">
              <h2 className="font-display font-bold text-sm tracking-widest text-gray-900 uppercase border-b border-gray-200 pb-1">
                Professional Summary
              </h2>
              <p className="text-gray-700 text-xs mt-2 leading-relaxed font-normal">
                {PERSONAL_INFO.aboutMe.intro} {PERSONAL_INFO.aboutMe.description}
              </p>
            </div>

            {/* Grid layout for Skills & Education / Certifications split */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-5">
              {/* Left Column (1/3 for core metrics) */}
              <div className="md:col-span-1 space-y-5">
                {/* Education */}
                <div>
                  <h2 className="font-display font-bold text-sm tracking-widest text-gray-900 uppercase border-b border-gray-200 pb-1">
                    Education
                  </h2>
                  {EDUCATION_TIMELINE.map((edu) => (
                    <div key={edu.id} className="mt-2.5">
                      <p className="text-xs font-bold text-gray-900 leading-tight">
                        {edu.title}
                      </p>
                      <p className="text-[11px] font-medium text-gray-600 mt-0.5">
                        {edu.institution}
                      </p>
                      <p className="text-[10px] font-semibold text-blue-600 uppercase mt-0.5">
                        {edu.period}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Key Core Skills */}
                <div>
                  <h2 className="font-display font-bold text-sm tracking-widest text-gray-900 uppercase border-b border-gray-200 pb-1">
                    Skills Summary
                  </h2>
                  
                  <div className="mt-2.5 space-y-2">
                    <div>
                      <p className="text-[11px] font-bold text-gray-800 uppercase">Languages / Tech:</p>
                      <p className="text-xs text-gray-700 leading-relaxed">
                        Java, Python, SQL, JavaScript, HTML, CSS.
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] font-bold text-gray-800 uppercase">Analytical Tooling:</p>
                      <p className="text-xs text-gray-700 leading-relaxed">
                        Power BI, Pandas, NumPy, Scikit-Learn.
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] font-bold text-gray-800 uppercase">Methodologies:</p>
                      <p className="text-xs text-gray-700 leading-relaxed">
                        Predictive Modeling, Predictive Analytics, Feature Engineering, Relational SQL, Technical Code Craft, Problem Solving.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Achievements */}
                <div>
                  <h2 className="font-display font-bold text-sm tracking-widest text-gray-900 uppercase border-b border-gray-200 pb-1">
                    Certifications
                  </h2>
                  <div className="mt-2.5 space-y-2 text-xs">
                    {CERTIFICATIONS.map(cert => (
                      <div key={cert.id} className="border-l-2 border-gray-200 pl-2">
                        <p className="font-medium text-gray-900 leading-tight text-[11px]">{cert.title}</p>
                        <p className="text-[10px] text-gray-500 mt-0.5">{cert.issuer} ({cert.date})</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column (2/3 for work / major projects) */}
              <div className="md:col-span-2 space-y-5">
                <div>
                  <h2 className="font-display font-bold text-sm tracking-widest text-gray-900 uppercase border-b border-gray-200 pb-1">
                    Key Project Work
                  </h2>
                  
                  <div className="mt-2.5 space-y-4">
                    {PROJECTS.map((proj) => (
                      <div key={proj.id} className="border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                        <div className="flex justify-between items-start">
                          <p className="text-xs font-bold text-gray-900 uppercase">
                            {proj.title} {proj.featured && <span className="text-[10px] text-blue-600 lowercase font-medium ml-1 bg-blue-50 px-1.5 py-0.5 rounded">(featured)</span>}
                          </p>
                          <span className="text-[10px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded shrink-0">
                            {proj.technologies.slice(0, 3).join(", ")}
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-600 mt-1 leading-relaxed">
                          {proj.description}
                        </p>
                        
                        {proj.achievements && proj.achievements.length > 0 && (
                          <ul className="list-disc pl-3.5 mt-1.5 space-y-0.5 text-[10.5px] text-gray-700">
                            {proj.achievements.map((ach, idx) => (
                              <li key={idx} className="leading-tight">{ach}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Additional Education Highlights */}
                <div>
                  <h2 className="font-display font-bold text-sm tracking-widest text-gray-900 uppercase border-b border-gray-200 pb-1">
                    Academic Objectives & Training
                  </h2>
                  <div className="mt-2.5 text-xs text-gray-700 space-y-1.5">
                    <p>
                      ⚡ <strong>Core Focus:</strong> Active engineering of Machine Learning classification pipelines, predictive algorithms, with a solid foundational knowledge in Object-Oriented system architectures.
                    </p>
                    <p>
                      ⚡ <strong>Skills Acquired:</strong> Solid expertise in predictive model structuring, high-accuracy statistical imputation, business analytical dashboard compilation on Power BI systems, and complete database integrations.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Signoff */}
            <div className="border-t border-gray-200 mt-8 pt-4 flex justify-between items-center text-[10px] text-gray-500">
              <p>Generated via Ansh Dhankar Portfolio</p>
              <p>Current version: 2026.1</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
