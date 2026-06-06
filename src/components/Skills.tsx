import { Code2, Database, Cloud, Wrench } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      category: 'Programming Languages',
      icon: Code2,
      skills: ['Java', 'C', 'Python (Basic)'],
      color: 'from-emerald-500 to-cyan-500',
    },
    {
      category: 'Web Technologies',
      icon: Code2,
      skills: ['HTML', 'CSS', 'JavaScript', 'React.js'],
      color: 'from-cyan-500 to-blue-500',
    },
    {
      category: 'Technical Skills',
      icon: Database,
      skills: ['MySQL', 'MongoDB', 'Node.js', 'Express.js'],
      color: 'from-blue-500 to-emerald-500',
    },
    {
      category: 'Developer Tools / OS',
      icon: Wrench,
      skills: ['VS Code', 'Eclipse', 'Xcode', 'Windows', 'GitHub', 'Linux/Ubuntu', 'GCP', 'LaTeX'],
      color: 'from-emerald-500 to-cyan-500',
    },
  ];

  return (
    <section id="skills" className="section relative">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-1/2 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <h2 className="section-title text-center">Skills & Expertise</h2>

        <div className="grid md:grid-cols-2 gap-8 mb-20 animate-slideUp">
          {skillCategories.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <div key={index} className="card group bg-gradient-to-br from-slate-800/30 to-slate-900/30 hover:from-slate-800/50 hover:to-slate-900/50">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${cat.color} group-hover:shadow-lg group-hover:shadow-emerald-500/50 transition-all duration-300`}>
                    <Icon size={28} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">{cat.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="skill-badge"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Skills Level Overview */}
        <div className="animate-slideUp" style={{ animationDelay: '0.2s' }}>
          <h3 className="text-3xl font-bold mb-12 text-white">Proficiency Levels</h3>
          <div className="space-y-8">
            {[
              { skill: 'Full Stack Web Development (MERN)', level: 90 },
              { skill: 'React & Frontend Development', level: 88 },
              { skill: 'Node.js & Express Backend', level: 85 },
              { skill: 'Database Design & Management', level: 80 },
              { skill: 'Problem Solving & DSA', level: 70 },
            ].map((item, index) => (
              <div key={index} className="card bg-slate-800/30">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-semibold text-slate-200">{item.skill}</span>
                  <span className="text-emerald-400 font-bold text-lg">{item.level}%</span>
                </div>
                <div className="w-full h-2 bg-slate-700/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 rounded-full transition-all duration-1000"
                    style={{ width: `${item.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
