import { Code, Heart, Users, Zap } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Writing maintainable and efficient code',
      gradient: 'from-emerald-500 to-cyan-500',
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Love for learning and innovation',
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Users,
      title: 'Teamwork',
      description: 'Collaborative problem solving',
      gradient: 'from-blue-500 to-emerald-500',
    },
  ];

  return (
    <section id="about" className="section relative">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-emerald-500/20 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <h2 className="section-title text-center">About Me</h2>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-20 animate-slideUp">
          {/* Image with gradient border */}
          <div className="flex justify-center order-2 md:order-1">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 via-cyan-500 to-blue-500 rounded-3xl blur-3xl opacity-50 group-hover:opacity-75 transition-all duration-500 animate-pulse2"></div>
              <div className="relative w-64 h-72 bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl flex items-center justify-center border-2 border-emerald-500/50 shadow-2xl shadow-emerald-500/30 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/20 to-transparent"></div>
                <div className="relative z-10 animate-slideUp">
  <div className="mb-8 relative inline-block group">
    {/* Animated background glow */}
    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 rounded-full blur-2xl opacity-40 group-hover:opacity-60 animate-pulse2 transition-opacity duration-300"></div>
    
    {/* Profile Image */}
    <img
      src="documents/Formal pic.jpeg" 
      alt="Pavan Kumar"
      className="relative w-48 h-48 sm:w-56 sm:h-56 square-full border-4 border-emerald-500/50 hover:border-emerald-400 shadow-2xl shadow-emerald-500/50 object-cover object-top transition-all duration-500 hover:shadow-emerald-500/70 group-hover:scale-105"
    />
  </div>
</div>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="order-1 md:order-2 space-y-6">
            <p className="text-lg text-slate-300 leading-relaxed">
              Hello! I'm Pavan Kumar H R, a passionate Computer Science and Engineering student at AIET with a
              <span className="text-gradient"> strong foundation in full-stack development</span> and creative problem-solving.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              My journey in technology has been driven by curiosity and a burning desire to create meaningful solutions.
              I thrive at the intersection of innovation and practicality, building applications that don't just work—they inspire.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              Currently pursuing excellence in <span className="text-gradient">MERN stack development</span>, cloud architecture,
              and cutting-edge AI/ML applications. Let's build something extraordinary together.
            </p>
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="grid md:grid-cols-3 gap-8 animate-slideUp" style={{ animationDelay: '0.2s' }}>
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className={`card group cursor-default bg-gradient-to-br ${item.gradient}/5 hover:${item.gradient}/10 animate-scaleIn transform hover:rotate-3`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex justify-center mb-6">
                  <div className={`p-4 rounded-xl bg-gradient-to-br ${item.gradient} group-hover:shadow-lg transition-all duration-300 group-hover:shadow-emerald-500/50`}>
                    <Icon size={32} className="text-white" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 text-center">{item.title}</h3>
                <p className="text-slate-400 text-center group-hover:text-slate-300 transition-colors">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 animate-slideUp" style={{ animationDelay: '0.4s' }}>
          {[
            { number: '2+', label: 'Internships' },
            { number: '240+', label: 'DSA Problems' },
            { number: '25+', label: 'Cloud Labs' },
            { number: '10+', label: ' Projects' },
          ].map((stat, idx) => (
            <div key={idx} className="card text-center">
              <p className="text-4xl font-bold text-gradient mb-2">{stat.number}</p>
              <p className="text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
