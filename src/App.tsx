import { useState, useEffect } from 'react';
import * as React from 'react';
import { 
  Menu, X, Sun, Moon, Download, Github, Linkedin, Mail, ExternalLink,
  User, GraduationCap, Code2, Briefcase, FolderGit2, Milestone 
} from 'lucide-react';
import Header from './components/Header';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true' ||
           window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    localStorage.setItem('darkMode', String(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);
  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  const navItems = [
    { id: 'about', label: 'About', icon: User },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'skills', label: 'Skills', icon: Code2 },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'achievements', label: 'Achievements', icon: Milestone },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  React.useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollY = window.scrollY;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop - 120 <= scrollY) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navItems]);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offsetPosition = element.offsetTop - 80;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-900 dark:bg-slate-950 text-white dark:text-slate-100 transition-colors duration-300">
        
        {/* Modern Sticky Navigation Header */}
        <nav className="sticky top-0 z-50 bg-slate-900/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-800/60 shadow-lg">
          <div className="container-custom flex items-center justify-between h-20">
            <h1 className="text-2xl font-black bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent cursor-pointer tracking-wider" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
              PK
            </h1>

            {/* Desktop Tab-Style Menu */}
            <div className="hidden lg:flex items-center gap-1 bg-slate-950/40 p-1.5 rounded-2xl border border-slate-800/40">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 select-none ${
                      isActive
                        ? 'bg-slate-800/90 text-emerald-400 shadow-md shadow-emerald-500/5 border border-slate-700/50'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/30 border border-transparent'
                    }`}
                  >
                    <IconComponent size={16} className={isActive ? 'text-emerald-400' : 'text-slate-400 group-hover:text-slate-200'} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Theme Control Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={toggleDarkMode}
                className="p-2.5 rounded-xl bg-slate-800/60 dark:bg-slate-900/60 text-slate-300 hover:text-white border border-slate-700/40 hover:border-slate-600/60 transition-all shadow-sm"
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button
                onClick={toggleMobileMenu}
                className="lg:hidden p-2.5 rounded-xl bg-slate-800 dark:bg-slate-900 border border-slate-700/40 text-slate-300"
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Dropdown Panel */}
          {mobileMenuOpen && (
            <div className="lg:hidden bg-slate-900/95 border-t border-slate-800 animate-slideDown">
              <div className="container-custom py-4 flex flex-col gap-2">
                {navItems.map((item) => {
                  const IconComponent = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`flex items-center gap-3 w-full text-left text-sm font-bold p-3 rounded-xl transition-all ${
                        isActive
                          ? 'bg-slate-800 text-emerald-400 border-l-4 border-emerald-500'
                          : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                      }`}
                    >
                      <IconComponent size={16} />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </nav>

        {/* Sections Content Entry Stream */}
        <main>
          <Header />
          <About />
          <Education />
          <Experience />
          <Skills />
          <Projects />
          <Achievements />
          <Contact />
        </main>

        {/* 🛠️ Enhanced 3-Column Footer Layout (Matches blueprint spec exactly) */}
        <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8 text-slate-400">
          <div className="container-custom max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 text-left">
            
            {/* Column 1: Bio & Overview */}
            <div>
              <h3 className="text-xl font-bold text-white mb-4">
                 <span className="text-emerald-400">Pavan Kumar HR</span>
              </h3>
              <p className="text-sm leading-relaxed mb-4 text-slate-400">
                Computer Science & Engineering Student passionate about creating innovative solutions and building software that makes a difference.
              </p>
            </div>

            {/* Column 2: Quick Navigation Links */}
            <div className="md:pl-12">
              <h3 className="text-lg font-bold text-white mb-4 tracking-wide">Quick Links</h3>
              <ul className="space-y-2.5 text-sm">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className="hover:text-emerald-400 transition-colors duration-200 text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Contact & External Profiles */}
            <div>
              <h3 className="text-lg font-bold text-white mb-4 tracking-wide">Get In Touch</h3>
              <ul className="space-y-3 text-sm mb-6">
                <li className="flex items-center gap-1.5">
                  <span className="font-semibold text-slate-300">Email:</span>
                  <a href="mailto:pavankumarhr1207@gmail.com" className="hover:text-emerald-400 transition-colors">
                    pavankumarhr1207@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="font-semibold text-slate-300">Phone:</span>
                  <a href="tel:+917483884008" className="hover:text-emerald-400 transition-colors">
                    +91 7483884008
                  </a>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="font-semibold text-slate-300">Location:</span>
                  <span className="text-slate-400">Koppa, Karnataka, India</span>
                </li>
              </ul>

              {/* Network Anchor Links Row */}
              <div className="flex flex-wrap gap-4 text-sm font-bold pt-2 border-t border-slate-900">
                <a 
                  href="https://github.com/Pavankumarhr1207" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-emerald-400 transition-colors"
                >
                  GitHub
                </a>
                <a 
                  href="https://www.linkedin.com/in/pavan-kumar-hr/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-emerald-400 transition-colors"
                >
                  LinkedIn
                </a>
                <a 
                  href="https://leetcode.com/u/8jGbTHlgWp/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-emerald-400 transition-colors"
                >
                  LeetCode
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Strip */}
          <div className="container-custom max-w-7xl mx-auto px-4 pt-8 border-t border-slate-900/60 text-center text-xs text-slate-600">
            <p>© 2026 Pavan Kumar H R. All rights reserved.</p>
          </div>
        </footer>

      </div>
    </div>
  );
}

export default App;