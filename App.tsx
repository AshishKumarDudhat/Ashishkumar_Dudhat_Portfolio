
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Download, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  ChevronRight,
  Code2,
  Briefcase,
  GraduationCap,
  Layers,
  Send,
  Menu,
  X,
  Target,
  Zap,
  CheckCircle2,
  TrendingUp,
  Globe
} from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES, PROJECTS, SKILLS } from './constants';
import { Project } from './types';

const NavLink = ({ 
  href, 
  children, 
  isActive, 
  onClick 
}: { 
  href: string; 
  children: React.ReactNode; 
  isActive: boolean;
  onClick?: (e: React.MouseEvent) => void 
}) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth',
      });
    }
    if (onClick) onClick(e);
  };

  return (
    <a 
      href={href} 
      onClick={handleClick}
      className={`relative transition-colors duration-300 text-sm font-medium tracking-wide ${
        isActive ? 'text-cyan-400' : 'text-slate-400 hover:text-cyan-400'
      }`}
    >
      {children}
      {isActive && (
        <motion.div 
          layoutId="nav-underline"
          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-cyan-400 rounded-full"
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        />
      )}
    </a>
  );
};

const SectionHeading = ({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) => (
  <div className="mb-8 md:mb-12">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-5xl font-bold font-display text-white mb-4"
    >
      {children}
    </motion.h2>
    {subtitle && <p className="text-slate-400 max-w-2xl text-base md:text-lg">{subtitle}</p>}
    <div className="h-1 w-16 md:w-20 bg-cyan-500 mt-4 rounded-full" />
  </div>
);

const CaseStudyModal = ({ project, onClose }: { project: Project; onClose: () => void }) => {
  if (!project.caseStudy) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 20, opacity: 0 }}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-800 rounded-2xl md:rounded-[32px] shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="sticky top-4 float-right mr-4 p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors z-[80]"
        >
          <X size={20} />
        </button>

        <div className="p-6 md:p-12 clear-both">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {project.tech.map((t, i) => (
              <span key={i} className="text-[10px] uppercase font-bold tracking-widest text-cyan-400 px-2 py-1 bg-cyan-400/10 rounded-md border border-cyan-400/20">
                {t}
              </span>
            ))}
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-8">{project.title}</h2>
          
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            <div className="space-y-6 md:space-y-8">
              <div>
                <h4 className="flex items-center gap-2 text-white font-bold mb-3">
                  <Target className="text-cyan-500" size={18} />
                  The Problem
                </h4>
                <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                  {project.caseStudy.problem}
                </p>
              </div>
              <div>
                <h4 className="flex items-center gap-2 text-white font-bold mb-3">
                  <Zap className="text-cyan-500" size={18} />
                  The Solution
                </h4>
                <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                  {project.caseStudy.solution}
                </p>
              </div>
            </div>

            <div className="space-y-6 md:space-y-8">
              <div>
                <h4 className="flex items-center gap-2 text-white font-bold mb-4">
                  <CheckCircle2 className="text-cyan-500" size={18} />
                  Key Features
                </h4>
                <ul className="space-y-2 md:space-y-3">
                  {project.caseStudy.keyFeatures.map((f, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-300 text-sm">
                      <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full mt-1.5 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-cyan-500/10 border border-cyan-500/20 p-5 md:p-6 rounded-2xl">
                <h4 className="flex items-center gap-2 text-cyan-400 font-bold mb-2">
                  <TrendingUp size={18} />
                  Success Metric
                </h4>
                <p className="text-slate-200 font-medium text-sm md:text-base">
                  {project.caseStudy.metrics}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['hero', 'about', 'experience', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDownloadResume = () => {
    // Standard professional portfolio approach: Point to a PDF file in the root
    const resumeUrl = "/resume/ashishkumar_dudhat_resume.pdf";
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = "Ashishkumar_Dudhat_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={`min-h-screen relative overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-300 ${selectedProject ? 'overflow-hidden' : ''}`}>
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-5%] left-[-5%] w-[40%] h-[40%] bg-cyan-900/20 rounded-full blur-[100px] md:blur-[120px]" />
        <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-indigo-900/20 rounded-full blur-[100px] md:blur-[120px]" />
      </div>

      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800/50 py-3 md:py-4 shadow-xl' : 'bg-transparent py-4 md:py-6'}`}>
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-cyan-500/20">
              AD
            </div>
            <span className="text-lg md:text-xl font-bold font-display tracking-tight hidden xs:block">Ashishkumar Dudhat</span>
          </motion.div>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <NavLink 
                key={item.href} 
                href={item.href} 
                isActive={activeSection === item.href.replace('#', '')}
              >
                {item.label}
              </NavLink>
            ))}
            <button 
              onClick={handleDownloadResume}
              className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-full text-sm font-bold transition-all duration-300 shadow-lg shadow-cyan-500/20 flex items-center gap-2 group active:scale-95"
            >
              <Download size={16} />
              Resume
            </button>
          </nav>

          <button className="md:hidden text-slate-200 p-2 hover:bg-slate-800/50 rounded-lg transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[60] bg-slate-950 flex flex-col items-center justify-center gap-6 px-6 md:hidden"
          >
            {navItems.map((item) => (
              <NavLink 
                key={item.href} 
                href={item.href} 
                isActive={activeSection === item.href.replace('#', '')}
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="text-3xl font-bold">{item.label}</span>
              </NavLink>
            ))}
            <button 
              onClick={() => { handleDownloadResume(); setIsMenuOpen(false); }}
              className="w-full max-w-xs py-4 bg-cyan-500 text-slate-950 rounded-2xl text-xl font-bold shadow-lg flex items-center justify-center gap-2 mt-4"
            >
              <Download size={24} /> Resume
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedProject && (
          <CaseStudyModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>

      <main className="relative z-10">
        <section id="hero" className="min-h-screen flex items-center px-4 md:px-6 pt-20">
          <div className="container mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center md:text-left"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs md:text-sm font-semibold mb-6 tracking-wide uppercase">
                Available for Lead Roles
              </span>
              <h1 className="text-4xl xs:text-5xl md:text-7xl font-bold font-display mb-6 leading-[1.1]">
                Lead Engineer & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Full-Stack Architect</span>
              </h1>
              <p className="text-base md:text-lg text-slate-400 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
                Transforming complex ideas into high-performance digital experiences with over 7 years of expertise in MEAN/MERN stacks and cloud deployments.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="flex-1 xs:flex-none px-6 md:px-8 py-3.5 md:py-4 bg-white text-slate-950 rounded-xl font-bold text-base md:text-lg hover:bg-slate-200 transition-all flex items-center justify-center gap-2 shadow-xl active:scale-95"
                >
                  Hire Me <Send size={18} />
                </button>
                <button 
                  onClick={() => scrollToSection('projects')}
                  className="flex-1 xs:flex-none px-6 md:px-8 py-3.5 md:py-4 bg-slate-800/50 text-white border border-slate-700 rounded-xl font-bold text-base md:text-lg hover:bg-slate-800 transition-all active:scale-95"
                >
                  View Work
                </button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="aspect-square relative flex items-center justify-center max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-indigo-600/20 rounded-3xl rotate-3 blur-2xl" />
                <div className="relative z-10 w-full h-full bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4">
                    <Code2 className="text-cyan-500/20" size={60} />
                  </div>
                  <div className="mt-6 md:mt-10">
                    <pre className="text-xs md:text-sm font-mono text-cyan-500/60 leading-relaxed overflow-x-auto">
{`const ashish = {
  role: 'Lead Engineer',
  experience: '7+ Years',
  stack: ['MERN', 'MEAN'],
  cloud: ['AWS', 'GCP'],
  values: ['Scalability', 'Reliability'],
  speed: () => optimize_performance()
};`}
                    </pre>
                  </div>
                  <div className="mt-8 md:mt-12 grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-800/40 rounded-2xl border border-slate-700/50">
                      <span className="block text-2xl font-bold text-white mb-1">7+</span>
                      <span className="text-[10px] text-slate-500 uppercase font-bold">Years of exp.</span>
                    </div>
                    <div className="p-4 bg-slate-800/40 rounded-2xl border border-slate-700/50">
                      <span className="block text-2xl font-bold text-white mb-1">10+</span>
                      <span className="text-[10px] text-slate-500 uppercase font-bold">Projects scale</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="py-16 md:py-24 px-4 md:px-6 bg-slate-900/30 scroll-mt-20">
          <div className="container mx-auto">
            <SectionHeading subtitle="Crafting digital excellence through architecture and innovation.">About Me</SectionHeading>
            <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
              <div className="lg:col-span-2">
                <p className="text-lg md:text-xl leading-relaxed text-slate-300 mb-8 italic border-l-4 border-cyan-500 pl-4 md:pl-6 py-2 bg-cyan-500/5 rounded-r-lg">
                  "{PERSONAL_INFO.summary}"
                </p>
                <div className="grid sm:grid-cols-2 gap-4 md:gap-6 mt-8">
                  <div className="p-5 md:p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-cyan-500/30 transition-all">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-cyan-500/10 text-cyan-400 rounded-xl flex items-center justify-center mb-4">
                      <Layers size={22} />
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">Performance First</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">Passionate about optimizing page loads and API response times for seamless UX.</p>
                  </div>
                  <div className="p-5 md:p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-indigo-500/30 transition-all">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-indigo-500/10 text-indigo-400 rounded-xl flex items-center justify-center mb-4">
                      <Briefcase size={22} />
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">Lead & Mentor</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">Experienced in guiding engineering teams and implementing robust agile workflows.</p>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-lg shadow-slate-950/50">
                  <h3 className="text-xl font-bold text-white mb-6">Contact Details</h3>
                  <div className="space-y-5">
                    <div className="flex items-center gap-4 group">
                      <div className="w-10 h-10 flex-shrink-0 bg-slate-800 rounded-xl flex items-center justify-center group-hover:bg-cyan-500 transition-colors">
                        <Mail size={18} />
                      </div>
                      <div className="overflow-hidden">
                        <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-widest">Email</span>
                        <a href={`mailto:${PERSONAL_INFO.email}`} className="text-slate-300 hover:text-cyan-400 text-sm block truncate">{PERSONAL_INFO.email}</a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 group">
                      <div className="w-10 h-10 flex-shrink-0 bg-slate-800 rounded-xl flex items-center justify-center group-hover:bg-cyan-500 transition-colors">
                        <Phone size={18} />
                      </div>
                      <div>
                        <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-widest">Phone</span>
                        <a href={`tel:${PERSONAL_INFO.mobile}`} className="text-slate-300 hover:text-cyan-400 text-sm">{PERSONAL_INFO.mobile}</a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 group">
                      <div className="w-10 h-10 flex-shrink-0 bg-slate-800 rounded-xl flex items-center justify-center group-hover:bg-cyan-500 transition-colors">
                        <Linkedin size={18} />
                      </div>
                      <div className="overflow-hidden">
                        <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-widest">LinkedIn</span>
                        <a href={`https://${PERSONAL_INFO.linkedin}`} target="_blank" className="text-slate-300 hover:text-cyan-400 text-sm block truncate">ashish-dudhat</a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 group">
                      <div className="w-10 h-10 flex-shrink-0 bg-slate-800 rounded-xl flex items-center justify-center group-hover:bg-cyan-500 transition-colors">
                        <MapPin size={18} />
                      </div>
                      <div>
                        <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-widest">Location</span>
                        <span className="text-slate-300 text-sm">{PERSONAL_INFO.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-indigo-600 to-cyan-600 p-6 md:p-8 rounded-2xl md:rounded-3xl text-white shadow-lg">
                  <div className="flex justify-between items-start mb-6">
                    <GraduationCap size={32} className="text-white/40" />
                  </div>
                  <h3 className="text-lg font-bold mb-1">Bachelor of IT</h3>
                  <p className="text-white/80 text-sm mb-4">Saffrony Institute of Technology</p>
                  <span className="px-3 py-1 bg-white/20 rounded-full text-[10px] font-bold uppercase tracking-widest">2013 - 2017</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="py-16 md:py-24 px-4 md:px-6 scroll-mt-20">
          <div className="container mx-auto">
            <SectionHeading subtitle="My professional journey and impact over the years.">Work Experience</SectionHeading>
            
            <div className="relative space-y-12 md:space-y-16">
              <div className="absolute left-[8px] md:left-1/2 top-4 bottom-4 w-px bg-slate-800 hidden sm:block" />

              {EXPERIENCES.map((exp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: idx * 0.1 }}
                  className={`relative flex flex-col md:flex-row gap-6 md:gap-8 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className="absolute left-[-4px] md:left-1/2 top-0 md:ml-[-12px] z-20 hidden sm:flex items-center justify-center">
                    <div className={`w-6 h-6 rounded-full border-4 border-slate-950 shadow-lg ${idx === 0 ? 'bg-cyan-500 shadow-cyan-500/30' : 'bg-slate-700'}`} />
                  </div>

                  <div className={`sm:pl-8 md:pl-0 md:w-1/2 flex flex-col ${idx % 2 === 0 ? 'md:items-end md:text-right md:pr-12' : 'md:items-start md:text-left md:pl-12'}`}>
                    <div className="flex items-center gap-3 mb-2 md:hidden">
                       <div className={`w-2.5 h-2.5 rounded-full ${idx === 0 ? 'bg-cyan-500' : 'bg-slate-700'}`} />
                       <span className="text-cyan-400 font-bold text-xs">{exp.period}</span>
                    </div>
                    
                    <span className="hidden md:block text-cyan-400 font-bold text-sm mb-2">{exp.period}</span>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2 leading-tight">{exp.role}</h3>
                    <div className={`flex items-center gap-2 text-slate-200 font-medium mb-3 ${idx % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                      <Briefcase size={16} className="text-cyan-500 flex-shrink-0" /> 
                      <span>{exp.company}</span>
                    </div>
                    <div className={`flex items-center gap-2 text-slate-500 text-sm ${idx % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                      <MapPin size={14} className="flex-shrink-0" /> {exp.location}
                    </div>
                  </div>

                  <div className={`sm:pl-8 md:pl-0 md:w-1/2 ${idx % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}>
                    <div className="bg-slate-900/50 border border-slate-800/80 p-5 md:p-8 rounded-2xl hover:border-slate-700 transition-all group backdrop-blur-sm shadow-lg shadow-slate-950/20">
                      <ul className="space-y-3 mb-6">
                        {exp.points.map((point, pIdx) => (
                          <li key={pIdx} className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                            <div className="w-1.5 h-1.5 bg-cyan-500/40 rounded-full mt-2 flex-shrink-0 group-hover:bg-cyan-500 transition-colors" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-4 border-t border-slate-800/50">
                        <div className="flex items-center gap-2 mb-2">
                           <TrendingUp size={14} className="text-cyan-500" />
                           <span className="text-[10px] uppercase font-bold text-cyan-500 tracking-widest">Key Contribution</span>
                        </div>
                        <p className="text-slate-300 text-xs md:text-sm font-medium leading-relaxed italic">
                          {exp.keyContribution}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="py-16 md:py-24 px-4 md:px-6 bg-slate-900/30 scroll-mt-20">
          <div className="container mx-auto">
            <SectionHeading subtitle="A comprehensive list of technologies and tools I master.">Technical Skills</SectionHeading>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {SKILLS.map((skill, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-2xl group hover:border-cyan-500/40 transition-all duration-300"
                >
                  <h3 className="text-lg md:text-xl font-bold text-white mb-6 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 text-sm font-bold">
                      {idx + 1}
                    </span>
                    {skill.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item, iIdx) => (
                      <span 
                        key={iIdx} 
                        className="px-3 py-1.5 md:px-4 md:py-2 bg-slate-800/50 text-slate-300 text-xs md:text-sm font-medium rounded-xl border border-slate-700/50 group-hover:border-cyan-500/20 group-hover:text-white transition-all"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="py-16 md:py-24 px-4 md:px-6 scroll-mt-20">
          <div className="container mx-auto">
            <SectionHeading subtitle="A showcase of products I've engineered and scaled.">Featured Projects</SectionHeading>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {PROJECTS.map((project, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden group hover:border-cyan-500/30 transition-all duration-500 shadow-xl shadow-slate-950/20"
                >
                  <div className="h-40 md:h-48 bg-gradient-to-br from-slate-800 to-slate-900 p-6 md:p-8 relative flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 opacity-10 group-hover:opacity-30 transition-opacity">
                      <svg width="100%" height="100%"><pattern id={`p${idx}`} patternUnits="userSpaceOnUse" width="20" height="20"><circle cx="2" cy="2" r="1" fill="white"/></pattern><rect width="100%" height="100%" fill={`url(#p${idx})`}/></svg>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-black font-display text-white z-10 group-hover:scale-110 transition-transform text-center">{project.title}</h3>
                  </div>
                  <div className="p-6 md:p-8">
                    <p className="text-slate-400 text-sm mb-6 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map((t, tIdx) => (
                        <span key={tIdx} className="text-[10px] uppercase font-bold tracking-widest text-cyan-400 px-2 py-1 bg-cyan-400/10 rounded-md border border-cyan-400/20">
                          {t}
                        </span>
                      ))}
                    </div>
                    <button 
                      onClick={() => setSelectedProject(project)}
                      className="flex items-center gap-2 text-white font-bold text-sm hover:text-cyan-400 transition-colors group/btn"
                    >
                      Explore Case Study <ExternalLink size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-16 md:py-24 px-4 md:px-6 relative overflow-hidden scroll-mt-20">
          <div className="absolute inset-0 z-0 bg-cyan-900/5 md:bg-cyan-900/10" />
          <div className="container mx-auto relative z-10">
            <div className="bg-slate-950 border border-slate-800 rounded-3xl md:rounded-[40px] p-6 md:p-8 lg:p-16 shadow-2xl shadow-cyan-500/5">
              <div className="grid lg:grid-cols-2 gap-10 md:gap-16">
                <div className="space-y-8">
                  <h2 className="text-3xl md:text-5xl font-bold font-display text-white mb-6 leading-tight">Let's build something <span className="text-cyan-500 underline decoration-cyan-500/30 underline-offset-8">extraordinary</span> together.</h2>
                  <p className="text-slate-400 text-base md:text-lg leading-relaxed">
                    Whether you have a startup idea or need to scale a complex enterprise application, I'm ready to lead the way.
                  </p>
                  
                  <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
                    <div className="flex items-center gap-4 group">
                      <div className="w-12 h-12 flex-shrink-0 bg-slate-900 rounded-2xl flex items-center justify-center text-cyan-400 border border-slate-800 group-hover:border-cyan-500/50 transition-colors">
                        <Mail size={22} />
                      </div>
                      <div className="overflow-hidden">
                        <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-0.5">Email</span>
                        <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sm md:text-base font-bold text-white hover:text-cyan-400 transition-colors block truncate">
                          {PERSONAL_INFO.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 group">
                      <div className="w-12 h-12 flex-shrink-0 bg-slate-900 rounded-2xl flex items-center justify-center text-indigo-400 border border-slate-800 group-hover:border-indigo-500/50 transition-colors">
                        <Phone size={22} />
                      </div>
                      <div className="overflow-hidden">
                        <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-0.5">Phone</span>
                        <a href={`tel:${PERSONAL_INFO.mobile}`} className="text-sm md:text-base font-bold text-white hover:text-indigo-400 transition-colors block truncate">
                          {PERSONAL_INFO.mobile}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 group">
                      <div className="w-12 h-12 flex-shrink-0 bg-slate-900 rounded-2xl flex items-center justify-center text-blue-400 border border-slate-800 group-hover:border-blue-500/50 transition-colors">
                        <Linkedin size={22} />
                      </div>
                      <div className="overflow-hidden">
                        <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-0.5">LinkedIn</span>
                        <a href={`https://${PERSONAL_INFO.linkedin}`} target="_blank" className="text-sm md:text-base font-bold text-white hover:text-blue-400 transition-colors block truncate">
                          {PERSONAL_INFO.linkedin}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 group">
                      <div className="w-12 h-12 flex-shrink-0 bg-slate-900 rounded-2xl flex items-center justify-center text-rose-400 border border-slate-800 group-hover:border-rose-500/50 transition-colors">
                        <MapPin size={22} />
                      </div>
                      <div className="overflow-hidden">
                        <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-0.5">Location</span>
                        <span className="text-sm md:text-base font-bold text-white block truncate">
                          {PERSONAL_INFO.location}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/50 p-6 md:p-8 rounded-2xl md:rounded-3xl border border-slate-800 shadow-2xl relative">
                  <form className="space-y-4 md:space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">Full Name</label>
                        <input type="text" placeholder="John Doe" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all outline-none text-sm text-white placeholder:text-slate-700" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">Email Address</label>
                        <input type="email" placeholder="john@example.com" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all outline-none text-sm text-white placeholder:text-slate-700" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">Message</label>
                      <textarea rows={4} placeholder="How can I help you?" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all outline-none text-sm text-white resize-none placeholder:text-slate-700"></textarea>
                    </div>
                    <button className="w-full py-3.5 md:py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-base md:text-lg rounded-xl transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 group active:scale-[0.98]">
                      Send Message <Send size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 md:py-12 border-t border-slate-900 bg-slate-950 px-4 md:px-6">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-cyan-500 rounded-md flex items-center justify-center font-bold text-white text-sm">AD</div>
            <span className="font-bold text-slate-300 text-base">Ashishkumar Dudhat</span>
          </div>
          <p className="text-slate-500 text-xs md:text-sm text-center">
            © {new Date().getFullYear()} Designed & Engineered with precision.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
