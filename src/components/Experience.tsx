import { Briefcase, Calendar, Download } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      title: 'Full Stack Web Development Intern',
      company: 'Prinston Smart Engineers',
      period: 'Jan 2026 – May 2026',
      location: 'Remote',
      responsibilities: [
        'Developed and maintained responsive web applications using HTML, CSS, JavaScript, React.js, Node.js, and MongoDB',
        'Implemented frontend and backend functionalities, integrated databases, and gained hands-on experience in full-stack development practices',
      ],
      color: 'from-emerald-500 to-cyan-500',
      certificateUrl: '/documents/Prinston_FullStack_Certificate.pdf', // Replace with your actual file path
    },
    {
      title: 'Salesforce Developer Intern (Virtual)',
      company: 'SmartBridge & Salesforce',
      period: 'May 2025 – Jul 2025',
      location: 'Remote',
      responsibilities: [
        'Completed an 8-week Salesforce Developer with Agentblazer Champion Program, gaining hands-on experience in CRM development, Apex, Lightning Web Components (LWC), and process automation',
        'Worked on Salesforce security, data management, and Trailhead projects, earning Apex Specialist and Object Relationships Superbadge credentials',
      ],
      color: 'from-cyan-500 to-blue-500',
      certificateUrl: '/documents/Salesforce_SmartBridge_Certificate.pdf', // Replace with your actual file path
    },
  ];

  return (
    <section className="section relative">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <h2 className="section-title text-center">Interships</h2>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="card group bg-gradient-to-br from-slate-800/50 to-slate-900/50 hover:from-emerald-500/10 hover:to-cyan-500/10 border border-emerald-500/30 hover:border-emerald-500 transition-all duration-300 rounded-2xl p-6"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex gap-6 flex-col md:flex-row">
                <div className="flex-shrink-0">
                  <div className={`p-4 rounded-xl bg-gradient-to-br ${exp.color} shadow-lg group-hover:shadow-2xl transition-all`}>
                    <Briefcase size={32} className="text-white" />
                  </div>
                </div>

                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                        {exp.title}
                      </h3>
                      <p className="text-lg text-emerald-400 font-semibold">{exp.company}</p>
                    </div>
                    <div className="text-left md:text-right mt-2 md:mt-0">
                      <div className="flex items-center gap-2 text-slate-400 mb-1 md:justify-end">
                        <Calendar size={16} />
                        <span className="text-sm font-medium">{exp.period}</span>
                      </div>
                      <span className="inline-block px-3 py-1 bg-slate-700/50 text-slate-300 rounded-full text-xs font-semibold">
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-slate-400 group-hover:text-slate-300 transition-colors">
                        <span className="text-emerald-400 mt-1 flex-shrink-0">▪</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Certificate Download Action */}
                  <div className="pt-4 border-t border-slate-700/40 flex justify-start">
                    <a
                      href={exp.certificateUrl}
                      download
                      className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 hover:from-emerald-500 hover:to-cyan-500 border border-emerald-500/40 text-emerald-400 hover:text-slate-950 font-bold rounded-xl text-sm transition-all duration-300 shadow-lg shadow-emerald-500/5 hover:shadow-emerald-500/20"
                    >
                      <Download size={16} />
                      Download Certificate
                    </a>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}