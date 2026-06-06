import { BookOpen, GraduationCap, Award } from 'lucide-react';

export default function Education() {
  const education = [
    {
      period: 'Nov 2022 – May 2026',
      degree: 'Bachelor of Engineering',
      field: 'Computer Science & Engineering',
      institution: "Alva's Institute of Engineering & Technology (AIET)",
      achievement: '9.07 / 10',
      type: 'CGPA',
      icon: GraduationCap,
    },
    {
      period: 'Jun 2020 – Apr 2022',
      degree: 'Pre-University Course',
      field: 'Physics, Chemistry, Mathematics, Biology',
      institution: 'Sri J.C.B.M. College, Sringeri',
      achievement: '92.16%',
      type: 'Percentage',
      icon: BookOpen,
    },
    {
      period: 'Jun 2017 – Apr 2020',
      degree: 'High School',
      field: 'Kannada Medium',
      institution: 'Government High School, Kattinamane',
      achievement: '86.08%',
      type: 'Percentage',
      icon: Award,
    },
  ];

  return (
    <section id="education" className="section relative">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <h2 className="section-title text-center">Education</h2>
        <p className="text-center text-slate-400 mb-16">My academic journey and key achievements</p>

        {/* Timeline Container */}
        <div className="relative">
          {/* Central Vertical line (Desktop only) */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-emerald-500 via-cyan-500 to-slate-700/50"></div>

          <div className="space-y-12 md:space-y-20">
            {education.map((edu, index) => {
              const Icon = edu.icon;
              // Even index (0, 2) on the left, Odd index (1) on the right
              const isLeft = index % 2 === 0;

              return (
                <div key={index} className="relative animate-slideUp group" style={{ animationDelay: `${index * 0.2}s` }}>
                  
                  {/* Timeline dot (Centered vertically relative to the card block) */}
                  <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-1/2 z-20">
                    <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-full flex items-center justify-center border-4 border-slate-950 shadow-2xl shadow-emerald-500/50 hover:shadow-emerald-500/75 transition-all duration-300">
                      <Icon size={28} className="text-white" />
                    </div>
                  </div>

                  {/* 2-Column Layout for Desktop alternating */}
                  <div className="grid md:grid-cols-2 gap-8 md:gap-32">
                    
                    {/* Left Column Content Slot */}
                    <div className={`${isLeft ? 'md:block' : 'md:hidden order-2'}`}>
                      {isLeft && (
                        <div className="card group hover:border-emerald-500 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 hover:from-emerald-500/10 hover:to-cyan-500/10">
                          <div className="flex items-center gap-3 mb-4">
                            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-lg text-xs font-bold">
                              {edu.period}
                            </span>
                          </div>
                          <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">{edu.degree}</h3>
                          <p className="text-emerald-400 font-semibold mb-2">{edu.field}</p>
                          <p className="text-slate-400 text-sm mb-4 leading-relaxed">{edu.institution}</p>
                          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-emerald-500/20 to-emerald-500/10 border border-emerald-500/50 text-emerald-300 rounded-lg text-sm font-bold">
                            <span className="text-base">✓</span>
                            {edu.type}: {edu.achievement}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right Column Content Slot */}
                    <div className={`${!isLeft ? 'md:col-start-2' : 'md:block'}`}>
                      {!isLeft && (
                        <div className="card group hover:border-emerald-500 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 hover:from-emerald-500/10 hover:to-cyan-500/10">
                          <div className="flex items-center gap-3 mb-4">
                            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-lg text-xs font-bold">
                              {edu.period}
                            </span>
                          </div>
                          <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">{edu.degree}</h3>
                          <p className="text-emerald-400 font-semibold mb-2">{edu.field}</p>
                          <p className="text-slate-400 text-sm mb-4 leading-relaxed">{edu.institution}</p>
                          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-emerald-500/20 to-emerald-500/10 border border-emerald-500/50 text-emerald-300 rounded-lg text-sm font-bold">
                            <span className="text-base">✓</span>
                            {edu.type}: {edu.achievement}
                          </div>
                        </div>
                      )}
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}