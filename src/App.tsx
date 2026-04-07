/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode } from "react";
import { motion } from "motion/react";
import { 
  Linkedin, 
  Mail, 
  ExternalLink, 
  GraduationCap, 
  Briefcase, 
  Award, 
  ChevronRight,
  Globe,
  Twitter
} from "lucide-react";

const Section = ({ children, className = "", id }: { children: ReactNode, className?: string, id?: string }) => (
  <motion.section 
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className={`py-16 px-6 md:px-12 max-w-5xl mx-auto ${className}`}
  >
    {children}
  </motion.section>
);

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold text-xl tracking-tight">PA.</span>
          <div className="flex gap-6 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
            <a href="#experience" className="hover:text-blue-600 transition-colors">Experience</a>
            <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 md:px-12 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 space-y-6"
        >
          <div className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider">
            Co-Founder @ Ivy Professional School
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900">
            Prateek <span className="text-blue-600">Agrawal</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed max-w-2xl">
            Passionate educator and entrepreneur dedicated to bridging the gap between academia and industry through data science and analytics excellence.
          </p>
          <div className="flex gap-4 pt-4">
            <a 
              href="https://www.linkedin.com/in/prateekagrawalivy/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-all hover:scale-110"
            >
              <Linkedin size={20} />
            </a>
            <a 
              href="mailto:contact@ivyproschool.com" 
              className="p-3 rounded-full bg-white border border-slate-200 text-slate-600 hover:border-blue-600 hover:text-blue-600 transition-all hover:scale-110"
            >
              <Mail size={20} />
            </a>
            <a 
              href="https://ivyproschool.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
            >
              Ivy Pro School <ExternalLink size={16} />
            </a>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
            <img 
              src="https://picsum.photos/seed/prateek/800/800" 
              alt="Prateek Agrawal" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl -z-10"></div>
        </motion.div>
      </section>

      {/* About Section */}
      <Section id="about" className="bg-white rounded-3xl shadow-sm border border-slate-100 my-12">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-1">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <span className="w-8 h-1 bg-blue-600 rounded-full"></span>
              About
            </h2>
          </div>
          <div className="md:col-span-2 space-y-6 text-slate-600 leading-relaxed">
            <p>
              Prateek Agrawal is a visionary leader in the professional education space. As the Co-founder of Ivy Professional School, he has been instrumental in shaping the careers of thousands of students in the fields of Data Science, Analytics, and Management.
            </p>
            <p>
              With a deep understanding of the evolving job market, Prateek focuses on creating industry-relevant curriculum and fostering partnerships with top-tier organizations to ensure students are day-one ready for their professional journeys.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <h4 className="font-bold text-slate-900">15+ Years</h4>
                <p className="text-sm">Industry Experience</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <h4 className="font-bold text-slate-900">25,000+</h4>
                <p className="text-sm">Students Mentored</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Experience Section */}
      <Section id="experience">
        <h2 className="text-3xl font-bold mb-12 text-center">Professional Journey</h2>
        <div className="space-y-8">
          <div className="relative pl-8 border-l-2 border-slate-200">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-sm"></div>
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
              <h3 className="text-xl font-bold text-slate-900">Co-Founder & Director</h3>
              <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">2008 - Present</span>
            </div>
            <p className="font-semibold text-slate-700 mb-2">Ivy Professional School</p>
            <p className="text-slate-600">
              Leading the strategic direction and academic excellence of one of India's premier analytics training institutes. Ivy has been consistently ranked among the top analytics schools in India.
            </p>
          </div>

          <div className="relative pl-8 border-l-2 border-slate-200">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-300 border-4 border-white shadow-sm"></div>
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
              <h3 className="text-xl font-bold text-slate-900">Corporate Trainer & Consultant</h3>
              <span className="text-sm font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">Past Roles</span>
            </div>
            <p className="font-semibold text-slate-700 mb-2">Various Global Organizations</p>
            <p className="text-slate-600">
              Conducted specialized training programs for Fortune 500 companies in data visualization, predictive modeling, and strategic analytics.
            </p>
          </div>
        </div>
      </Section>

      {/* Education & Skills */}
      <Section className="bg-slate-900 text-white rounded-3xl my-12 py-20">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <GraduationCap className="text-blue-400" /> Education
            </h2>
            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-lg">MBA</h4>
                <p className="text-slate-400 text-sm">Top Tier Business School</p>
              </div>
              <div>
                <h4 className="font-bold text-lg">Bachelor of Engineering</h4>
                <p className="text-slate-400 text-sm">Premier Engineering Institute</p>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <Award className="text-blue-400" /> Expertise
            </h2>
            <div className="flex flex-wrap gap-3">
              {["Data Science", "Business Analytics", "Machine Learning", "Strategic Leadership", "EdTech Innovation", "Corporate Training", "Curriculum Design"].map((skill) => (
                <span key={skill} className="px-4 py-2 rounded-lg bg-white/10 border border-white/10 text-sm font-medium hover:bg-white/20 transition-colors">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contact" className="text-center pb-32">
        <h2 className="text-4xl font-bold mb-6">Let's Connect</h2>
        <p className="text-slate-600 mb-10 max-w-xl mx-auto text-lg">
          Interested in collaboration, speaking engagements, or learning more about Ivy Professional School?
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <a 
            href="mailto:contact@ivyproschool.com" 
            className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-white border border-slate-200 font-bold hover:border-blue-600 hover:text-blue-600 transition-all shadow-sm"
          >
            <Mail size={20} /> Send an Email
          </a>
          <a 
            href="https://www.linkedin.com/in/prateekagrawalivy/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition-all shadow-lg"
          >
            <Linkedin size={20} /> LinkedIn Profile
          </a>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200 text-center text-slate-500 text-sm">
        <div className="max-w-5xl mx-auto px-6">
          <p>© {new Date().getFullYear()} Prateek Agrawal. All rights reserved.</p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
