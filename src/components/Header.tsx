import { useEffect, useState } from 'react';
import { ChevronDown, Sparkles, Mail, Phone, Github, Linkedin, FileText, Code2 } from 'lucide-react';

export default function Header() {
  const textSubtitles = [
    "Crafting elegant digital solutions with MERN stack expertise.",
    "Passionate about Full Stack Web Development and engineering robust platforms.",
    "Building scalable, high-performance applications that solve real-world problems."
  ];

  const [displayedText, setDisplayedText] = useState('');
  const [subtitleIndex, setSubtitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(60); // Speed of character generation

  useEffect(() => {
    const currentFullText = textSubtitles[subtitleIndex];
    
    const handleTypewriterLogic = () => {
      if (!isDeleting) {
        // Typing Phase: Add a letter
        setDisplayedText(currentFullText.substring(0, displayedText.length + 1));
        
        // When the sentence finishes typing out
        if (displayedText === currentFullText) {
          setTypingSpeed(2500); // Wait 2.5 seconds before starting to delete
          setIsDeleting(true);
        } else {
          setTypingSpeed(50); // Standard typing step pacing (ms)
        }
      } else {
        // Deleting Phase: Remove a letter
        setDisplayedText(currentFullText.substring(0, displayedText.length - 1));
        
        // When the sentence is fully cleared out
        if (displayedText === '') {
          setIsDeleting(false);
          setSubtitleIndex((prev) => (prev + 1) % textSubtitles.length);
          setTypingSpeed(300); // Subtle pause before starting next sentence
        } else {
          setTypingSpeed(25); // Faster deletion speed step pacing (ms)
        }
      }
    };

    const timer = setTimeout(handleTypewriterLogic, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, subtitleIndex, typingSpeed]);

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse2"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-bounce2"></div>
      </div>

      {/* Content */}
      <div className="container-custom text-center relative z-10">
        {/* Badge */}
        <div className="mb-8 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/50 rounded-full text-emerald-300 hover:border-emerald-400 transition-all duration-300">
            <Sparkles size={16} className="animate-spin" style={{ animationDuration: '3s' }} />
            <span className="font-semibold text-sm">Welcome to my portfolio</span>
          </div>
        </div>

        {/* Main content */}
        <div className="animate-slideUp">
          <div className="mb-8 relative inline-block group">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 rounded-full blur-2xl opacity-40 group-hover:opacity-60 animate-pulse2 transition-opacity duration-300"></div>
            <img
              src="/documents/Formal pic.jpeg" 
              alt="Pavan Kumar"
              className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full border-4 border-emerald-500/50 hover:border-emerald-400 shadow-2xl shadow-emerald-500/50 object-cover object-top transition-all duration-500 hover:shadow-emerald-500/70 group-hover:scale-105"
            />
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4 text-white animate-slideDown">
            <span className="text-gradient">Pavan Kumar H R</span>
          </h1>

          <p className="text-xl sm:text-2xl text-emerald-400 mb-2 font-semibold animate-slideInLeft" style={{ animationDelay: '0.2s' }}>
            Full Stack Developer & CS Engineer
          </p>

          <p className="text-base text-slate-400 mb-6 animate-slideInRight" style={{ animationDelay: '0.3s' }}>
            📍 Koppa, Karnataka, India
          </p>

          {/* Typewriter Output Container */}
          <div className="h-20 sm:h-16 flex items-center justify-center mb-8 max-w-2xl mx-auto">
            <p className="text-lg text-slate-400 leading-relaxed font-large tracking-wide">
              {displayedText}
              {/* Terminal-style blinking cursor line */}
              <span className="inline-block w-0.5 h-5 ml-1 bg-emerald-400 animate-[pulse_0.8s_infinite]"></span>
            </p>
          </div>

          {/* Contact Info Row */}
          <div className="flex flex-wrap justify-center gap-6 mb-12 animate-slideUp" style={{ animationDelay: '0.5s' }}>
            <a href="tel:+917483884008" className="flex items-center gap-2 text-emerald-300 hover:text-emerald-200 transition-colors group">
              <div className="p-2 bg-emerald-500/20 rounded-lg group-hover:bg-emerald-500/40 transition-colors">
                <Phone size={18} />
              </div>
              <span className="text-sm font-medium">+91 7483884008</span>
            </a>
            <a href="mailto:pavankumarhr1207@gmail.com" className="flex items-center gap-2 text-emerald-300 hover:text-emerald-200 transition-colors group">
              <div className="p-2 bg-emerald-500/20 rounded-lg group-hover:bg-emerald-500/40 transition-colors">
                <Mail size={18} />
              </div>
              <span className="text-sm font-medium">pavankumarhr1207@gmail.com</span>
            </a>
          </div>

          {/* CTA Buttons Row */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-scaleIn" style={{ animationDelay: '0.6s' }}>
            <a
              href="#contact"
              className="w-full sm:w-auto btn-primary inline-flex items-center justify-center gap-2 group hover:shadow-2xl"
            >
              <span>Get In Touch</span>
              <Sparkles size={18} className="group-hover:rotate-12 transition-transform" />
            </a>
            
            <a
              href="#projects"
              className="w-full sm:w-auto btn-secondary inline-flex items-center justify-center hover:shadow-2xl"
            >
              View My Projects
            </a>

            <a
              href="/documents/Pavan_Kumar_HR_Resume.pdf"
              download
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 hover:from-cyan-600 hover:to-blue-600 border border-cyan-500/40 text-cyan-400 hover:text-white font-bold rounded-xl text-sm transition-all duration-300 shadow-lg shadow-cyan-500/5 hover:shadow-cyan-500/20 group"
            >
              <FileText size={18} className="group-hover:scale-110 transition-transform" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-4 animate-slideUp" style={{ animationDelay: '0.7s' }}>
            <a href="https://github.com/Pavankumarhr1207" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-800/50 rounded-lg hover:bg-emerald-500/30 transition-all duration-300 hover:scale-110 text-slate-300 hover:text-emerald-300">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/pavan-kumar-hr/" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-800/50 rounded-lg hover:bg-emerald-500/30 transition-all duration-300 hover:scale-110 text-slate-300 hover:text-emerald-300">
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
    onClick={scrollToAbout}
    className="text-emerald-400 hover:text-emerald-300 animate-bounce transition-colors"
  >
    <ChevronDown size={24} />
  </button>
      </div>
    </section>
  );
}