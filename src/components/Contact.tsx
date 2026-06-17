import React, { useState } from 'react';
import { Mail, Github, Linkedin, MapPin, Copy, Check, Send, Sparkles, Building2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState<'primary' | 'academic' | null>(null);
  
  // Contacts form state
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Copy trigger
  const handleCopy = (email: string, type: 'primary' | 'academic') => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(type);
    setTimeout(() => setCopiedEmail(null), 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    // Simulate premium pipeline delivery
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setFormState({
        name: '',
        email: '',
        company: '',
        message: ''
      });
      setTimeout(() => setSuccess(false), 6000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-gray-900 border-t border-white/5 relative overflow-hidden">
      {/* Decorative backing lamps */}
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-mono text-blue-400 uppercase tracking-widest font-semibold font-mono font-semibold">Connections</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Get in touch
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* 2 Column Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-stretch">
          
          {/* Left Column: Coordinates details (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            <div className="space-y-6">
              <h3 className="font-display font-bold text-2xl text-white">
                Let's discuss opportunities!
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                I am actively seeking software development and AI/ML internship roles.
                Feel free to copy emails directly for formal outreach, reach out on social networks, or use the form to drop a quick message.
              </p>
            </div>

            {/* Structured Contact Elements Info Stack */}
            <div className="space-y-4">
              
              {/* Primary Email */}
              <div className="flex items-center justify-between p-4 rounded-xl bg-gray-950/40 border border-white/5 group">
                <div className="flex items-center space-x-3.5 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-mono text-gray-500 uppercase">Primary Email</p>
                    <p className="text-sm text-gray-200 truncate">{PERSONAL_INFO.primaryEmail}</p>
                  </div>
                </div>
                <button
                  id="copy-primary-email"
                  onClick={() => handleCopy(PERSONAL_INFO.primaryEmail, 'primary')}
                  className="p-1 px-2 text-xs rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-all flex items-center space-x-1 shrink-0"
                  title="Copy email address"
                >
                  {copiedEmail === 'primary' ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span className="hidden sm:inline text-[11px]">{copiedEmail === 'primary' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Academic Email */}
              <div className="flex items-center justify-between p-4 rounded-xl bg-gray-950/40 border border-white/5 group">
                <div className="flex items-center space-x-3.5 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-mono text-gray-500 uppercase">Academic Contact</p>
                    <p className="text-sm text-gray-200 truncate">{PERSONAL_INFO.academicEmail}</p>
                  </div>
                </div>
                <button
                  id="copy-academic-email"
                  onClick={() => handleCopy(PERSONAL_INFO.academicEmail, 'academic')}
                  className="p-1 px-2 text-xs rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-all flex items-center space-x-1 shrink-0"
                  title="Copy academic email"
                >
                  {copiedEmail === 'academic' ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span className="hidden sm:inline text-[11px]">{copiedEmail === 'academic' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Location */}
              <div className="flex items-center p-4 rounded-xl bg-gray-950/40 border border-white/5">
                <div className="flex items-center space-x-3.5">
                  <div className="w-9 h-9 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-gray-500 uppercase">Geoloc</p>
                    <p className="text-sm text-gray-200">{PERSONAL_INFO.location}</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Social Anchors Grid */}
            <div className="flex items-center space-x-4 pt-4 border-t border-white/5">
              <a
                id="footer-social-github"
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/5 font-semibold text-xs transition-all tracking-wider uppercase"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                id="footer-social-linkedin"
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30 font-semibold text-xs transition-all tracking-wider uppercase"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>

          </div>

          {/* Right Column: Contact Message form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 bg-gray-950/20 flex flex-col justify-between h-full">
              
              <form id="contact-form" onSubmit={handleSubmit} className="space-y-5">
                
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-display font-bold text-lg text-white">Direct Dispatch Board</h4>
                  <span className="text-[10px] font-mono text-gray-500 uppercase">secured transmission</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label htmlFor="name-input" className="text-[10px] font-mono text-gray-400 uppercase font-semibold">Your Name *</label>
                    <input
                      id="name-input"
                      name="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Jane Doe"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label htmlFor="email-input" className="text-[10px] font-mono text-gray-400 uppercase font-semibold">Email Address *</label>
                    <input
                      id="email-input"
                      name="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={handleInputChange}
                      placeholder="e.g. jane@company.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Company Name (Optional) */}
                <div className="space-y-1.5">
                  <label htmlFor="company-input" className="text-[10px] font-mono text-gray-400 uppercase font-semibold flex items-center space-x-1">
                    <Building2 className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span>Company (Optional)</span>
                  </label>
                  <input
                    id="company-input"
                    name="company"
                    type="text"
                    value={formState.company}
                    onChange={handleInputChange}
                    placeholder="e.g. Microsoft India"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                {/* Message descriptions */}
                <div className="space-y-1.5">
                  <label htmlFor="message-input" className="text-[10px] font-mono text-gray-400 uppercase font-semibold">How can we collaborate? *</label>
                  <textarea
                    id="message-input"
                    name="message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={handleInputChange}
                    placeholder="Write details of internship or project requirements..."
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  />
                </div>

                {/* Dispatch Trigger action */}
                <button
                  id="contact-submit-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-blue-900/20 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Dispatch Message</span>
                    </>
                  )}
                </button>

              </form>

              {/* Success validation response cards */}
              {success && (
                <div className="mt-4 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-xs flex items-start space-x-3 animate-fade-in">
                  <div className="p-1 rounded-md bg-green-500 text-black shrink-0">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h5 className="font-bold">Transmission Dispatched Successfully!</h5>
                    <p className="mt-0.5 opacity-90 leading-relaxed font-light">
                      Thank you for reaching out! This mock direct contact system simulated delivery to Ansh. For real-world collaborations, please shoot a direct email to <strong>{PERSONAL_INFO.primaryEmail}</strong>.
                    </p>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
