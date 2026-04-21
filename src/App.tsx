/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  Award, 
  Calendar, 
  Monitor, 
  Rocket, 
  Download, 
  Info, 
  Cpu, 
  BarChart3, 
  Users, 
  Globe, 
  Building2, 
  ArrowRight,
  FileText
} from 'lucide-react';

const Header = () => (
  <header className="bg-brand-surface/80 backdrop-blur-xl sticky top-0 z-50 shadow-prestige">
    <div className="flex justify-between items-center w-full px-6 py-4 max-w-screen-2xl mx-auto">
      <div className="text-xl font-bold text-brand-primary font-serif tracking-tight">
        IIM Indore
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm font-semibold text-brand-on-surface/60 hidden md:block">
          Senior Management Programme
        </span>
        <div className="h-6 w-px bg-slate-200 hidden md:block"></div>
        <span className="text-brand-primary font-serif font-bold tracking-tight">
          Accreditations
        </span>
      </div>
    </div>
  </header>
);

const Hero = () => (
  <section className="relative bg-brand-primary pt-16 pb-24 lg:pt-24 lg:pb-32 overflow-hidden flex items-center justify-center min-h-[800px]">
    {/* Background Image */}
    <div 
      className="absolute inset-0 z-0 opacity-20 bg-cover bg-center mix-blend-luminosity" 
      style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDqItFHBjama5u4H0ArCDIvNkPROCvqLvMJKCsjIkSs8FeHNh8f4uQYweOmuxPp_FqEq3imC6M7I7sTjYKa-48pke33wenv_RiCuVxM2ckMQAZcLVlk5a0HZJx-UKRNOOrpGwKBwGwzAP-MPM6FpS8DqDyCOfMM_Yl1gW43hhaJyb_iipQrnDrKloNB7gLWmnend7jxfjiEcKdqTgrtOS7DT8qUSiHqcgit_FhS7II0Kw3BKvu4XvL0ET4f09Ys5SxhvPeOZpgipAzr')" }}
    />
    <div className="absolute inset-0 z-0 hero-gradient opacity-90"></div>
    
    <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="lg:col-span-7 flex flex-col gap-8"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full w-fit border border-white/20">
          <Award className="w-4 h-4 text-brand-secondary fill-brand-secondary" />
          <span className="text-white text-[10px] uppercase tracking-[0.2em] font-bold">Batch 07</span>
        </div>
        <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-tight text-white font-serif">
          Lead Beyond Functions. <span className="text-brand-secondary block mt-2">Shape Business Outcomes.</span>
        </h1>
        <p className="text-lg lg:text-xl text-white/70 max-w-2xl leading-relaxed">
          Transition from functional lead to enterprise steward at India’s only Triple-Accredited SMP. A transformative journey for experienced professionals to build strategic acumen and leadership prowess.
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-4 border-t border-white/10">
          <div className="flex flex-col gap-1">
            <Calendar className="w-5 h-5 text-brand-secondary mb-1" />
            <span className="text-white text-sm font-bold">11 Months</span>
            <span className="text-white/50 text-xs">Duration</span>
          </div>
          <div className="flex flex-col gap-1">
            <Monitor className="w-5 h-5 text-brand-secondary mb-1" />
            <span className="text-white text-sm font-bold">Live Online</span>
            <span className="text-white/50 text-xs">Delivery Mode</span>
          </div>
          <div className="flex flex-col gap-1 col-span-2 md:col-span-1">
            <Rocket className="w-5 h-5 text-brand-secondary mb-1" />
            <span className="text-white text-sm font-bold">Sept 2024</span>
            <span className="text-white/50 text-xs">Start Date</span>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="lg:col-span-5 relative"
      >
        <div className="absolute -top-6 -right-6 w-24 h-24 bg-brand-secondary/20 rounded-full blur-2xl"></div>
        <div className="glass-panel p-8 rounded-xl shadow-prestige-deep relative z-10 border border-white/50">
          <h3 className="text-2xl font-bold text-brand-primary mb-2">Request Programme Brochure</h3>
          <p className="text-sm text-slate-600 mb-6">Download the comprehensive syllabus and class schedule.</p>
          <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-brand-primary uppercase tracking-widest" htmlFor="name">Full Name</label>
              <input 
                className="bg-slate-100 border-0 border-b-2 border-slate-200 focus:border-brand-primary focus:ring-0 px-4 py-3 text-sm transition-colors rounded-t-sm" 
                id="name" 
                placeholder="Enter your full name" 
                type="text"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-brand-primary uppercase tracking-widest" htmlFor="email">Work Email</label>
              <input 
                className="bg-slate-100 border-0 border-b-2 border-slate-200 focus:border-brand-primary focus:ring-0 px-4 py-3 text-sm transition-colors rounded-t-sm" 
                id="email" 
                placeholder="name@company.com" 
                type="email"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-brand-primary uppercase tracking-widest" htmlFor="experience">Total Experience</label>
              <select 
                className="bg-slate-100 border-0 border-b-2 border-slate-200 focus:border-brand-primary focus:ring-0 px-4 py-3 text-sm transition-colors rounded-t-sm text-slate-500" 
                id="experience"
              >
                <option disabled selected value="">Select years of experience</option>
                <option value="10-15">10 - 15 Years</option>
                <option value="15-20">15 - 20 Years</option>
                <option value="20+">20+ Years</option>
              </select>
            </div>
            <div className="pt-2">
              <p className="text-xs text-brand-secondary font-bold mb-3 flex items-center gap-1">
                <Info className="w-3.5 h-3.5" />
                Minimum 10+ Years Experience Required
              </p>
              <button 
                className="w-full bg-brand-secondary hover:bg-brand-secondary/90 text-white font-bold py-4 rounded-md transition-colors flex justify-center items-center gap-2 group"
                type="button"
              >
                Download Syllabus
                <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  </section>
);

const ProgrammeOverview = () => (
  <section className="py-24 bg-white relative z-20 -mt-10 mx-6 lg:mx-auto max-w-screen-xl rounded-2xl shadow-prestige px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
    <div className="flex flex-col gap-6">
      <h2 className="text-3xl lg:text-4xl font-bold text-brand-primary leading-tight">
        Transform into a Future-Ready Leader
      </h2>
      <div className="w-12 h-1 bg-brand-secondary rounded-full"></div>
      <p className="text-lg text-slate-600 leading-relaxed">
        IIM Indore’s Senior Management Programme is designed to transform experienced professionals into future-ready leaders. It provides the intellectual framework to shift from tactical execution to visionary enterprise stewardship.
      </p>
      <p className="text-md text-slate-600 leading-relaxed">
        Strengthen strategic thinking, enhance leadership effectiveness, and build the capability to navigate complex organizational challenges in a disruptive global economy.
      </p>
    </div>
    <div className="grid grid-cols-2 gap-6">
      {[
        { label: "C-SUITE ALUMNI", value: "300+" },
        { label: "EXECUTIVE FOCUS", value: "#1", offset: true },
        { label: "MIN EXPERIENCE", value: "10y+" },
        { label: "ACCREDITED", value: "Triple", offset: true }
      ].map((stat, i) => (
        <div key={i} className={`bg-brand-surface p-8 flex flex-col gap-2 rounded-xl border border-slate-100 shadow-sm ${stat.offset ? 'mt-8' : ''}`}>
          <span className="text-5xl font-bold text-brand-secondary font-serif">{stat.value}</span>
          <span className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.2em]">{stat.label}</span>
        </div>
      ))}
    </div>
  </section>
);

const StrategicEdge = () => (
  <section className="py-24 bg-slate-50">
    <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 flex flex-col gap-16">
      <div className="max-w-3xl flex flex-col gap-4">
        <span className="text-brand-secondary text-sm uppercase tracking-[0.3em] font-bold">The Curriculum Advantage</span>
        <h2 className="text-4xl lg:text-5xl font-bold text-brand-primary font-serif">Strategic Edge</h2>
        <p className="text-lg text-slate-600">Master the disciplines critical for modern enterprise leadership.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { 
            title: "Agentic AI Governance", 
            desc: "Understand the strategic implications of autonomous AI systems and establish governance frameworks for ethical deployment.",
            icon: Cpu 
          },
          { 
            title: "Boardroom Decision Models", 
            desc: "Elevate your analytical reasoning to structure complex problems and present compelling business cases at the board level.",
            icon: BarChart3 
          },
          { 
            title: "Industrial Peer Network", 
            desc: "Learn alongside a curated cohort of senior leaders across diverse sectors, expanding your perspective and professional capital.",
            icon: Users 
          },
          { 
            title: "Global Macroeconomics", 
            desc: "Navigate geopolitical shifts and macroeconomic trends to safeguard enterprise value and identify growth markets.",
            icon: Globe 
          },
          { 
            title: "Campus Immersion", 
            desc: "Experience the academic rigor of IIM Indore firsthand through an intensive on-campus module. Network deeply with faculty and peers in an environment dedicated to intellectual growth.",
            icon: Building2,
            span: "lg:col-span-2",
            bgImg: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqq-SlJ9J1Z_dMDFrQ3e25_7lU_KutSSrg9eHlOREoTH_yr3i8nYdL6PAnEWOT3aXNbHaSwHS71KKq6ofoR6HSywGYlAWsXpbT-QdA1TqVtibw4frBEH865uYl2pIFn6KPSQwFeNReSwMDUxs0tiOkwwIEv8nrGRo7vszJUWlA1XqVpN6Pb3gbt3LTfUIduPveAYp5kwyt_sJftQjcbEONBrrvRdcsHfDQoIfN5KktnsB4qMuiiuOV42RNkkio1Ld3swHrRcNF_sHK"
          }
        ].map((item, i) => (
          <motion.div 
            whileHover={{ y: -5 }}
            key={i} 
            className={`bg-white p-8 rounded-xl shadow-prestige flex flex-col gap-6 relative overflow-hidden group ${item.span || ''}`}
          >
            {item.bgImg && (
              <div 
                className="absolute inset-0 z-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-cover bg-center" 
                style={{ backgroundImage: `url(${item.bgImg})` }}
              />
            )}
            <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start md:items-center h-full">
              <div className="w-14 h-14 rounded-full bg-brand-primary/5 flex items-center justify-center shrink-0">
                <item.icon className="w-8 h-8 text-brand-primary" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-brand-primary mb-3 font-serif">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">{item.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-brand-surface py-12 px-8 mt-20 border-t border-slate-100">
    <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex flex-col gap-2 items-center md:items-start text-center md:text-left">
        <span className="font-serif font-bold text-brand-primary text-lg">IIM Indore</span>
        <span className="text-sm tracking-wide text-brand-primary/60">
          © {new Date().getFullYear()} IIM Indore. All Rights Reserved. Executive Education Division.
        </span>
      </div>
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
        {["Privacy Policy", "Terms of Service", "Contact Us", "Alumni Portal"].map((link) => (
          <a key={link} className="text-sm tracking-wide text-brand-primary/60 hover:text-brand-secondary transition-colors" href="#">
            {link}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen flex flex-col relative pb-20 md:pb-0">
      <Header />
      <main className="flex-grow">
        <Hero />
        <ProgrammeOverview />
        <StrategicEdge />
      </main>
      <Footer />

      {/* Mobile Sticky Actions */}
      <nav className="fixed bottom-0 w-full z-50 flex shadow-[0_-8px_24px_rgba(0,18,48,0.08)] bg-brand-surface md:hidden">
        <button className="flex-1 flex flex-col justify-center items-center py-4 bg-brand-primary text-white active:brightness-90 transition-all gap-1">
          <FileText className="w-5 h-5 text-brand-secondary" />
          <span className="text-[10px] uppercase tracking-widest font-bold">Apply Now</span>
        </button>
        <button className="flex-1 flex flex-col justify-center items-center py-4 bg-brand-secondary text-white active:brightness-90 transition-all gap-1">
          <Download className="w-5 h-5" />
          <span className="text-[10px] uppercase tracking-widest font-bold">Download Syllabus</span>
        </button>
      </nav>

      {/* Desktop Floating Actions */}
      <div className="hidden md:flex fixed bottom-8 right-8 z-50 flex-col gap-3 shadow-prestige bg-white p-3 rounded-2xl border border-slate-100">
        <button className="bg-brand-primary hover:bg-brand-primary/95 text-white font-bold py-3 px-6 rounded-xl transition-all flex items-center justify-between gap-4 w-64 group">
          <span className="text-sm tracking-wide">Apply Now</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
        <button className="bg-white hover:bg-slate-50 text-brand-primary border border-brand-secondary/20 font-bold py-3 px-6 rounded-xl transition-all flex items-center justify-between gap-4 w-64 group">
          <span className="text-sm tracking-wide">Download Syllabus</span>
          <Download className="w-4 h-4 text-brand-secondary group-hover:translate-y-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
}
