import { Mail, Phone, MapPin, Linkedin, Github, Code, Send, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    }, 500);
  };

  return (
    <section id="contact" className="section relative">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl transform -translate-x-1/2"></div>
      </div>

      <div className="container-custom relative z-10">
        <h2 className="section-title text-center">Get In Touch</h2>
        <p className="text-center text-slate-400 mb-16 max-w-2xl mx-auto">
          I'm always open to discussing new opportunities, collaborating on exciting projects, or having a meaningful conversation about technology and innovation.
        </p>

        <div className="grid md:grid-cols-2 gap-16 animate-slideUp" style={{ animationDelay: '0.1s' }}>
          {/* Left Column - Contact Info */}
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-white mb-8">Let's Connect</h3>

            <div className="space-y-4">
              <a
                href="mailto:pavankumarhr1207@gmail.com"
                className="card group bg-slate-800/50 hover:from-emerald-500/20 hover:to-cyan-500/20 border-emerald-500/30 hover:border-emerald-500 flex items-start gap-4 p-6 animate-slideInLeft transform hover:scale-110"
                style={{ animationDelay: '0.1s' }}
              >
                <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 group-hover:shadow-lg group-hover:shadow-emerald-500/50 flex-shrink-0 transition-all">
                  <Mail size={26} className="text-white" />
                </div>
                <div className="flex-grow">
                  <h4 className="font-bold text-white text-lg">Email</h4>
                  <p className="text-slate-400 group-hover:text-emerald-300 transition-colors">pavankumarhr1207@gmail.com</p>
                </div>
                <ArrowRight size={20} className="text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity self-center" />
              </a>

              <a
                href="tel:+917483884008"
                className="card group bg-slate-800/50 hover:from-emerald-500/20 hover:to-cyan-500/20 border-emerald-500/30 hover:border-emerald-500 flex items-start gap-4 p-6 animate-slideInRight transform hover:scale-110"
                style={{ animationDelay: '0.2s' }}
              >
                <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 group-hover:shadow-lg group-hover:shadow-cyan-500/50 flex-shrink-0 transition-all">
                  <Phone size={26} className="text-white" />
                </div>
                <div className="flex-grow">
                  <h4 className="font-bold text-white text-lg">Phone</h4>
                  <p className="text-slate-400 group-hover:text-cyan-300 transition-colors">+91 7483884008</p>
                </div>
                <ArrowRight size={20} className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity self-center" />
              </a>

              <div className="card bg-slate-800/50 from-emerald-500/20 to-cyan-500/20 border-emerald-500/30 flex items-start gap-4 p-6">
                <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 flex-shrink-0">
                  <MapPin size={26} className="text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg">Location</h4>
                  <p className="text-slate-400">Koppa, Karnataka, India</p>
                </div>
              </div>
            </div>

            {/* Follow Me */}
            <div className="pt-8 border-t border-slate-700/50">
              <h3 className="font-bold text-white mb-6 text-lg">Follow Me</h3>
              <div className="flex gap-4">
                <a
                  href="https://github.com/Pavankumarhr1207"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-lg bg-gradient-to-br from-slate-700 to-slate-800 hover:from-emerald-500 hover:to-cyan-500 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/50 group"
                >
                  <Github size={24} className="group-hover:scale-110 transition-transform" />
                </a>
                <a
                  href="https://www.linkedin.com/in/pavan-kumar-hr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-lg bg-gradient-to-br from-slate-700 to-slate-800 hover:from-emerald-500 hover:to-cyan-500 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/50 group"
                >
                  <Linkedin size={24} className="group-hover:scale-110 transition-transform" />
                </a>
                <a
                  href="https://leetcode.com/u/8jGbTHlgWp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-lg bg-gradient-to-br from-slate-700 to-slate-800 hover:from-emerald-500 hover:to-cyan-500 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/50 group"
                >
                  <Code size={24} className="group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="card bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border-emerald-500/50">
            <h3 className="text-3xl font-bold text-white mb-8">Send Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 md:col-span-1">
                  <label className="block text-sm font-semibold text-emerald-300 mb-2">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-lg bg-slate-800/50 text-white placeholder-slate-500 border border-emerald-500/30 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all"
                    required
                  />
                </div>
                <div className="col-span-2 md:col-span-1">
                  <label className="block text-sm font-semibold text-emerald-300 mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-lg bg-slate-800/50 text-white placeholder-slate-500 border border-emerald-500/30 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-emerald-300 mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project Collaboration"
                  className="w-full px-4 py-3 rounded-lg bg-slate-800/50 text-white placeholder-slate-500 border border-emerald-500/30 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-emerald-300 mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or idea..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-slate-800/50 text-white placeholder-slate-500 border border-emerald-500/30 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all resize-none"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn-primary w-full text-lg py-4 flex items-center justify-center gap-3 group font-bold"
              >
                <Send size={20} className="group-hover:translate-x-1 transition-transform" />
                Send Message
              </button>

              {submitted && (
                <div className="p-4 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/50 text-emerald-300 rounded-lg text-center font-semibold animate-fadeIn">
                  ✓ Message sent successfully! I'll get back to you soon.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
