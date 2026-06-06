import { Award, Trophy, BookOpen, Code, Star, Download, ExternalLink, Image as ImageIcon } from 'lucide-react';

export default function Achievements() {
  const achievements = [
    {
      icon: Trophy,
      title: 'Google Cloud Boost Arcade',
      description: ' Completed 25+ hands-on labs and cloud quests focused on Compute Engine, IAM, Cloud Functions, and Kubernetes. Gainedpractical experience with cloud deployments, CI/CD pipelines, and DevOps workflows using Google Cloud Platform.',
      category: 'Cloud Computing',
      gradient: 'from-emerald-500 to-cyan-500',
      imagePath: '/documents/Arcade.png', 
      linkUrl: ''
    },
    {
      icon: BookOpen,
      title: 'IEEE Published Paper',
      description: 'SIGN LANGUAGE INTERPRETATION TO TEXT: A REAL-TIME CNN-BASED APPROACH',
      category: 'Research',
      gradient: 'from-cyan-500 to-blue-500',
      downloadPaperUrl: '/documents/Sign_Language_Interpretation_to_Text_A_Real-Time_CNN-Based_Approach.pdf',
      imagePath: '/documents/IEEE_2025.png',
      linkUrl: 'https://ieeexplore.ieee.org/document/11323571' 
    },
    {
      icon: Award,
      title: 'Java Full Stack - Digital Skills Readiness Program',
      description: "🚀 Grateful to receive my Java Full Stack Course Completion Certificate from Wipro TalentNext!Through the Digital Skills Readiness Program, I spent months diving deep into Java Full Stack development. Ready to leverage these skills for scalable software engineering roles! 💻🌟",
      category: 'Wipro (TalentNext)',
      gradient: 'from-emerald-500 to-cyan-500',
      imagePath: '/documents/wipro.jpg', 
      linkUrl: ''
    },
    {
      icon: Award,
      title: 'ServiceNow Certifications',
      description: "I've successfully earned the Welcome to ServiceNow Micro-Certification, mastering the core mechanics, workflows, and configuration baselines of the Now Platform. Ready to build smarter, automated enterprise solutions! 💻✨",
      category: 'ServiceNow',
      gradient: 'from-emerald-500 to-cyan-500',
      imagePath: '/documents/ServiceNow.png', 
      linkUrl: ''
    },
    {
      icon: Award,
      title: 'UI/UX Design Competition Certificate',
      description: "🎨 Excited to showcase my participation certificate from the UI/UX Design Competition at AIET!",
      category: 'UI/UX Design',
      gradient: 'from-emerald-500 to-cyan-500',
      imagePath: '/documents/UI_UX.png', 
      linkUrl: ''
    },
    {
      icon: Award,
      title: 'AINNOVATION 2025',
      description: "🚀 Thrilled to share that I have completed three Microsoft AINNOVATION 2025 Learning Challenges!",
      category: 'Microsoft',
      gradient: 'from-emerald-500 to-cyan-500',
      imagePath: '/documents/MIcrosoft.png', 
      linkUrl: ''
    },
     {
      icon: BookOpen,
      title: 'IEEE Published Paper',
      description: 'FINE-TUNING TRANSFORMER MODELS FOR LOW-RESOURCE INDIAN LANGUAGES',
      category: 'Review Paper',
      gradient: 'from-cyan-500 to-blue-500',
      downloadPaperUrl: '/documents/Fine-Turing Transformer Models.pdf',
      imagePath: '',
      linkUrl: 'https://ieeexplore.ieee.org/document/11211529' 
    },
    {
      icon: Code,
      title: 'LeetCode Achievements',
      description: '💻Solved 240+ algorithmic problems on LeetCode [✓] Earned 50 Days Badge 2025 [★]',
      category: 'Problem Solving',
      gradient: 'from-blue-500 to-emerald-500',
      imagePath: '', // Left empty so no broken image frame breaks your LeetCode layout
      linkUrl: 'https://leetcode.com/u/8jGbTHlgWp/' 
    },
    
  ];

  const certifications = [
    { name: 'Infosys Springboard', issuer: 'Infosys' },
    { name: 'Coursera Professional Certificates', issuer: 'Coursera' },
    { name: 'CodeChef Certificate', issuer: 'CodeChef' },
  ];

  return (
    <section id="achievements" className="section relative">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-1/2 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <h2 className="section-title text-center">Achievements & Certifications</h2>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20 animate-slideUp">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div
                key={index}
                className={`card group bg-gradient-to-br ${achievement.gradient}/5 hover:${achievement.gradient}/10 border-l-4 border-emerald-500/50 hover:border-emerald-500 hover:border-l-emerald-500 transition-all duration-300 rounded-xl p-6 flex flex-col justify-between`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div>
                  <div className="flex gap-4 items-start mb-4">
                    <div className="flex-shrink-0">
                      <div className={`flex items-center justify-center w-14 h-14 rounded-lg bg-gradient-to-br ${achievement.gradient} group-hover:shadow-lg transition-all duration-300`}>
                        <Icon size={28} className="text-white" />
                      </div>
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-lg font-bold mb-1 text-white group-hover:text-emerald-400 transition-colors">
                        {achievement.title}
                      </h3>
                      <p className="text-sm text-emerald-400 font-semibold mb-2">
                        {achievement.category}
                      </p>
                      <p className="text-slate-400 group-hover:text-slate-300 text-sm transition-colors leading-relaxed">
                        {achievement.description}
                      </p>
                    </div>
                  </div>

                  {/* Integrated Certificate Image Content Box */}
                  {achievement.imagePath && (
                    <div className="mt-4 mb-2 overflow-hidden rounded-lg border border-slate-700/50 bg-slate-950/40 p-2 shadow-inner group-hover:border-emerald-500/30 transition-colors">
                      <img
                        src={achievement.imagePath}
                        alt={`${achievement.title} Proof`}
                        className="w-full h-auto object-contain rounded max-h-52 mx-auto filter brightness-95 group-hover:brightness-100 transition-all duration-500"
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>

                {/* Subfooter Links Container */}
                <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-slate-700/40 w-full">
                  {achievement.downloadPaperUrl && (
                    <a
                      href={achievement.downloadPaperUrl}
                      download
                      className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 hover:border-emerald-500 hover:text-emerald-400 transition-all"
                    >
                      <Download size={13} />
                      Download Paper
                    </a>
                  )}

                  {achievement.imagePath && (
                    <a
                      href={achievement.imagePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 hover:border-emerald-500 hover:text-emerald-400 transition-all"
                    >
                      <ImageIcon size={13} />
                      View Full Image
                    </a>
                  )}

                  {achievement.linkUrl && (
                    <a
                      href={achievement.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500 hover:text-slate-950 transition-all ml-auto"
                    >
                      <span>Visit Link</span>
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>

              </div>
            );
          })}
        </div>

        {/* Certifications Section */}
        <div className="animate-slideUp" style={{ animationDelay: '0.3s' }}>
          <h3 className="text-3xl font-bold mb-12 text-white">Other Certifications</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="card group bg-slate-800/30 hover:bg-emerald-500/10 hover:border-emerald-500/50 cursor-default transition-all duration-300 rounded-xl p-5 transform hover:-translate-y-1.5 shadow-md"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-lg group-hover:shadow-lg group-hover:shadow-emerald-500/50 transition-all duration-300">
                    <Star size={16} className="text-white" />
                  </div>
                  
                </div>
                <h4 className="font-bold text-sm text-white mb-1 group-hover:text-emerald-300 transition-colors line-clamp-2">
                  {cert.name}
                </h4>
                <p className="text-xs text-slate-400">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}