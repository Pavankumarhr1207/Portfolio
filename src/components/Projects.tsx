import { ExternalLink, Github, LayoutGrid, BarChart3, Zap, Layers, Image } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Laptop Renting Website',
      description: 'A full-stack laptop rental platform using the MERN stack with secure user authentication, laptop booking, and rental management features. Built with REST APIs, integrated MongoDB and Razorpay payment gateway, and responsive UI design.',
      icon: LayoutGrid,
      color: 'from-emerald-500 to-cyan-500',
      year: '2026',
      features: [
        'Secure User Authentication with JWT',
        'Laptop Booking & Rental Management',
        'Razorpay Payment Gateway Integration',
        'Responsive UI Design',
      ],
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay', 'JWT'],
      
      githubUrl: 'https://github.com/Pavankumarhr1207/laptop_rental_website', 
      liveUrl: '' 
    },
    {
      title: 'Sign Language Interpretation to Text',
      description: 'An AI-based system that converts sign language gestures into text in real-time using Computer Vision and Convolutional Neural Networks (CNN). Achieved high gesture recognition accuracy with live video processing capabilities.',
      icon: BarChart3,
      color: 'from-cyan-500 to-blue-500',
      year: '2025',
      features: [
        'Real-Time Gesture Recognition',
        'High Accuracy Detection',
        'Live Video Processing',
        'Text Output Capabilities',
      ],
      technologies: ['Python', 'OpenCV', 'TensorFlow', 'CNN', 'NumPy'],
      
      githubUrl: 'https://github.com/Pavankumarhr1207/Sign-Language-Interpretation-to-Text',
      liveUrl: '' 
    },
    
    {
      title: 'Image Caption Generator',
      description: 'A hybrid deep learning model combining a VGG16 Convolutional Neural Network for neural image feature abstraction alongside an LSTM cell structure to output natural language textual captions.',
      icon: Image,
      color: 'from-blue-500 to-purple-500',
      year: '2025',
      features: [
        'Advanced VGG16 & LSTM Architecture Integration',
        'Flickr8k Model Training & Dataset Preprocessing Tokenization',
        'Deployed via Streamlit for Real-Time Predictions',
        'MobileNetV2 Optimization Reducing Memory Footprint by 40%',
      ],
      technologies: ['Python', 'Jupyter', 'TensorFlow', 'MobileNetV2', 'Pandas', 'NumPy'],
      
      githubUrl: 'https://github.com/Pavankumarhr1207/Image-Captioning-using-Deep-Learning-Techniques',
      liveUrl: ''
    },
    {
      title: 'College Fee Management System',
      description: 'A web-based financial platform built to automate fee collections, maintain secure multi-year payment historical databases, and dynamically compile structured billing analytics for internal institutional administrative audits.',
      icon: Layers,
      color: 'from-emerald-500 to-teal-500',
      year: '2024',
      features: [
        'Role-Based Administrative & Student Dashboards',
        'Automated Secure Payment & Digital Receipt Generation',
        'Reduced Processing Verification Errors by 85%',
        'Automated Database Operations & Validation',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'JSP', 'Servlet'],
      
      githubUrl: 'https://github.com/Pavankumarhr1207/College_Fee_Management',
      liveUrl: ''
    },
  ];

  return (
    <section id="projects" className="section relative">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <h2 className="section-title text-center">Featured Projects</h2>
        <p className="text-center text-slate-400 mb-16 max-w-2xl mx-auto">
          Explore some of the projects I've built that showcase my  capabilities and problem-solving approach
        </p>

        {/* Dynamic Responsively Scaling Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 animate-slideUp">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className={`group card overflow-hidden bg-gradient-to-br ${project.color}/5 hover:${project.color}/10 hover:border-emerald-500 relative transition-all duration-500 transform hover:scale-[1.03] shadow-xl flex flex-col justify-between`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.color} opacity-60 group-hover:opacity-100 transition-opacity`}></div>

                <div className="p-8 flex flex-col h-full justify-between">
                  <div>
                    <div className="flex items-start gap-4 mb-6">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${project.color} shadow-md group-hover:shadow-lg transition-all duration-300 flex-shrink-0`}>
                        <Icon size={28} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors leading-snug">{project.title}</h3>
                        <span className="text-xs font-bold text-emerald-400 mt-1 inline-block px-2 py-0.5 bg-emerald-500/10 rounded border border-emerald-500/20">{project.year}</span>
                      </div>
                    </div>

                    <p className="text-slate-400 group-hover:text-slate-300 mb-6 text-sm leading-relaxed transition-colors min-h-[4rem]">
                      {project.description}
                    </p>

                    <div className="mb-6 space-y-4">
                      <div>
                        <h4 className="font-bold text-white mb-3 text-sm flex items-center gap-2">
                          <Zap size={16} className="text-emerald-400" />
                          Key Metrics & Features
                        </h4>
                        <ul className="space-y-2">
                          {project.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-slate-300 text-xs leading-normal">
                              <span className="text-emerald-400 font-semibold select-none">✓</span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-bold text-white mb-2.5 text-sm">Tech Stack</h4>
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-1 bg-emerald-500/10 text-emerald-300 rounded-md text-[11px] font-semibold border border-emerald-500/20 hover:border-emerald-400/50 transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Dynamic Action Buttons Layout */}
                  <div className="flex gap-3 pt-4 border-t border-slate-700/40 mt-6">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 btn-primary text-xs font-bold py-2.5 flex items-center justify-center gap-2 rounded-xl border border-transparent transition-all"
                    >
                      <Github size={14} />
                      View Code
                    </a>

                    {/* Conditional rendering: Only displays when liveUrl has text */}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 btn-secondary text-xs font-bold py-2.5 flex items-center justify-center gap-2 rounded-xl transition-all"
                      >
                        <ExternalLink size={14} />
                        Live Demo
                      </a>
                    )}
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}