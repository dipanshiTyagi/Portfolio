import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, ExternalLink, Menu, X, Award, Briefcase, Code, GraduationCap } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'achievements', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              DT
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Achievements', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`hover:text-purple-400 transition-colors ${
                    activeSection === item.toLowerCase() ? 'text-purple-400' : ''
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-purple-500/20">
            <div className="px-4 py-4 space-y-3">
              {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Achievements', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left py-2 hover:text-purple-400 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-6">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center text-5xl font-bold">
              DT
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            Dipanshi Tyagi
          </h1>
          <p className="text-xl md:text-2xl text-purple-300 mb-6">
            Full Stack Developer | Machine Learning Enthusiast
          </p>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            B.Tech student at MNNIT Allahabad with expertise in building scalable web applications and ML solutions
          </p>
          <div className="flex justify-center space-x-4 mb-8">
            <a href="https://github.com/dipanshiTyagi" target="_blank" rel="noopener noreferrer" 
               className="p-3 bg-purple-600 hover:bg-purple-700 rounded-full transition-colors">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/dipanshi-tyagi-199666220/" target="_blank" rel="noopener noreferrer"
               className="p-3 bg-purple-600 hover:bg-purple-700 rounded-full transition-colors">
              <Linkedin size={24} />
            </a>
            <a href="mailto:dipanshityagi18@gmail.com"
               className="p-3 bg-purple-600 hover:bg-purple-700 rounded-full transition-colors">
              <Mail size={24} />
            </a>
          </div>
          <button
            onClick={() => scrollToSection('projects')}
            className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105"
          >
            View My Work
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <GraduationCap className="inline mr-3" size={36} />
            About Me
          </h2>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-purple-400">Education</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xl font-semibold">Motilal Nehru National Institute of Technology Allahabad</h4>
                    <p className="text-purple-300">Bachelor of Technology (B.Tech.)</p>
                    <p className="text-gray-400">2022 - Present</p>
                    <p className="text-lg font-semibold text-purple-400 mt-2">CPI: 8.02 (till 6th semester)</p>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold">Class 12th CBSE</h4>
                    <p className="text-purple-300">Senior Secondary Education</p>
                    <p className="text-gray-400">March 2022</p>
                    <p className="text-lg font-semibold text-purple-400 mt-2">94.8%</p>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-purple-400">Contact Information</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Phone className="mr-3 text-purple-400" size={20} />
                    <span>+91-7454842215</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="mr-3 text-purple-400" size={20} />
                    <a href="mailto:dipanshityagi1218@gmail.com" className="hover:text-purple-400">
                      dipanshityagi18@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center">
                    <Linkedin className="mr-3 text-purple-400" size={20} />
                    <a href="https://www.linkedin.com/in/dipanshi-tyagi-199666220/" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400">
                      linkedin.com/in/dipanshi-tyagi
                    </a>
                  </div>
                  <div className="flex items-center">
                    <Github className="mr-3 text-purple-400" size={20} />
                    <a href="https://github.com/dipanshiTyagi" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400">
                      github.com/dipanshiTyagi
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <Briefcase className="inline mr-3" size={36} />
            Experience
          </h2>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center mr-6">
                <Briefcase size={32} />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">Software Intern</h3>
                <p className="text-purple-400 text-lg mb-2">Defence Research and Development Organisation (DRDO)</p>
                <p className="text-gray-400 mb-4">May 2025 - July 2025 | Bengaluru, India</p>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    <span>Developed a GUI tool using Python, Tkinter and Matplotlib for 2D/3D antenna visualization with batch processing and REST API support</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    <span>Trained ML models using TensorFlow and scikit-learn, storing data in Postgres, cutting simulation time by 50%</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-400 mr-2">•</span>
                    <span>Integrated Genetic Algorithms for PSLL minimization, improving accuracy by 35% in a distributed setup</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <Code className="inline mr-3" size={36} />
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* MorphoWeb */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/50 transition-all transform hover:scale-105">
              <h3 className="text-2xl font-bold mb-3">MorphoWeb</h3>
              <p className="text-purple-400 mb-4">Scalable Multi-Tenant SaaS for Agencies</p>
              <p className="text-gray-300 mb-4">March 2025</p>
              <ul className="space-y-2 text-gray-300 mb-6">
                <li className="flex items-start">
                  <span className="text-purple-400 mr-2">•</span>
                  <span>Multi-architecture SaaS supporting 50+ agencies and 300+ subaccounts with isolated access and Stripe Connect billing</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-2">•</span>
                  <span>Drag-and-drop website builder with real-time collaboration</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-2">•</span>
                  <span>Containerized with Docker, 85% test coverage, CI/CD via Jenkins</span>
                </li>
              </ul>
              <div className="flex flex-wrap gap-2 mb-4">
                {['Bun', 'Next.js', 'Prisma', 'Clerk', 'Stripe', 'MySQL'].map(tech => (
                  <span key={tech} className="px-3 py-1 bg-purple-600/30 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
              <a href="https://github.com/dipanshiTyagi/morphoweb" className="inline-flex items-center text-purple-400 hover:text-purple-300">
                View Project <ExternalLink size={16} className="ml-2" />
              </a>
            </div>

            {/* VividConnect */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/50 transition-all transform hover:scale-105">
              <h3 className="text-2xl font-bold mb-3">VividConnect</h3>
              <p className="text-purple-400 mb-4">Secure Real-Time Video Conferencing Platform</p>
              <p className="text-gray-300 mb-4">December 2024</p>
              <ul className="space-y-2 text-gray-300 mb-6">
                <li className="flex items-start">
                  <span className="text-purple-400 mr-2">•</span>
                  <span>P2P conferencing with WebRTC and STUN fallback achieving &lt;200ms latency</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-2">•</span>
                  <span>REST APIs with token authentication and real-time Socket.IO communication</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-2">•</span>
                  <span>&gt;95% connection reliability across test environments</span>
                </li>
              </ul>
              <div className="flex flex-wrap gap-2 mb-4">
                {['MERN', 'WebRTC', 'Socket.IO'].map(tech => (
                  <span key={tech} className="px-3 py-1 bg-purple-600/30 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
              <a href="https://github.com/dipanshiTyagi/VividConnect" className="inline-flex items-center text-purple-400 hover:text-purple-300">
                View Project <ExternalLink size={16} className="ml-2" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Technical Skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Programming Languages', skills: ['Java', 'Python', 'JavaScript', 'TypeScript'] },
              { title: 'Software Engineering', skills: ['Algorithms', 'OS', 'DBMS', 'Data Structures', 'OOPs', 'Computer Networks'] },
              { title: 'Web Technologies', skills: ['Node.js', 'React.js', 'Next.js', 'Express.js', 'Bun', 'REST APIs'] },
              { title: 'Databases', skills: ['MongoDB', 'Prisma', 'MySQL', 'Postgres'] },
              { title: 'Cloud & DevOps', skills: ['Docker', 'Git', 'GitHub', 'Jenkins', 'CI/CD'] },
              { title: 'Machine Learning', skills: ['Genetic Algorithms', 'TensorFlow', 'Scikit-learn'] }
            ].map((category) => (
              <div key={category.title} className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20">
                <h3 className="text-xl font-bold mb-4 text-purple-400">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map(skill => (
                    <span key={skill} className="px-3 py-1 bg-purple-600/20 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <Award className="inline mr-3" size={36} />
            Achievements & Leadership
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20">
              <div className="flex items-start">
                <Award className="text-yellow-400 mr-4 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-xl font-bold mb-2">1st Rank - Chemathalon</h3>
                  <p className="text-gray-300">Outperformed 200+ participants in a coding & aptitude contest</p>
                </div>
              </div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20">
              <div className="flex items-start">
                <Award className="text-gray-400 mr-4 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-xl font-bold mb-2">2nd Rank - Hazopium</h3>
                  <p className="text-gray-300">Recognized for delivering a presentation judged on clarity, persuasion, and domain expertise</p>
                </div>
              </div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20">
              <div className="flex items-start">
                <Award className="text-orange-400 mr-4 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-xl font-bold mb-2">Finalist - uHack 2.0</h3>
                  <p className="text-gray-300">Top 4 for building a production-grade full-stack app in 36 hours</p>
                </div>
              </div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20">
              <div className="flex items-start">
                <GraduationCap className="text-purple-400 mr-4 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-xl font-bold mb-2">SMP Mentor</h3>
                  <p className="text-gray-300">Mentored junior students in academics, coding, and career development</p>
                </div>
              </div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20 md:col-span-2">
              <div className="flex items-start">
                <Code className="text-pink-400 mr-4 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-xl font-bold mb-2">Core Member - Alchemy Dramatics Club</h3>
                  <p className="text-gray-300">Managed and organized multiple stage performances, enhancing teamwork and coordination</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Let's Connect</h2>
          <p className="text-xl text-gray-300 mb-8">
            I'm always open to discussing new projects, opportunities, or just having a chat about technology!
          </p>
          <div className="flex justify-center space-x-6">
            <a
              href="mailto:dipanshityagi18@gmail.com"
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 inline-flex items-center"
            >
              <Mail className="mr-2" size={20} />
              Email Me
            </a>
            <a
              href="linkedin.com/in/dipanshi-tyagi-199666220/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-slate-800 border border-purple-500/50 rounded-full font-semibold hover:bg-slate-700 transition-all transform hover:scale-105 inline-flex items-center"
            >
              <Linkedin className="mr-2" size={20} />
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-purple-500/20">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>© 2025 Dipanshi Tyagi. Built with React and Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}