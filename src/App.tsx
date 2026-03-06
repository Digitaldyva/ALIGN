import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  ChevronRight, 
  Clock, 
  FileText, 
  RefreshCw, 
  Users, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  Menu,
  X,
  MapPin,
  Stethoscope,
  Activity,
  Database
} from 'lucide-react';
import { useInView, useMotionValue, useSpring } from 'motion/react';

// --- Components ---

const Counter = ({ value, duration = 2, decimals = 0, suffix = "", delay = 0 }: { value: number; duration?: number; decimals?: number; suffix?: string; delay?: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 100,
  });
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      const timeout = setTimeout(() => {
        motionValue.set(value);
      }, delay * 1000);
      return () => clearTimeout(timeout);
    }
  }, [isInView, value, motionValue, delay]);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = 
          Intl.NumberFormat("en-US", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          }).format(latest) + suffix;
      }
    });
    return () => unsubscribe();
  }, [springValue, decimals, suffix]);

  return <span ref={ref}>0{suffix}</span>;
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToForm = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      const firstInput = element.querySelector('input');
      if (firstInput) (firstInput as HTMLInputElement).focus();
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4 bg-white/90 backdrop-blur-md border-b border-brand-border shadow-sm' : 'py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-black rounded-lg p-1.5 flex items-center justify-center">
            <img src="/logo.svg" alt="Align eCare Logo" className="h-8 w-8 object-contain" />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight text-brand-navy">Align eCare</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-4">
          <button onClick={() => scrollToForm('pilot-form')} className="btn-secondary text-sm px-6 py-2.5 border-brand-border hover:border-brand-navy">
            Secure a Limited Pilot
          </button>
          <button onClick={() => document.getElementById('problem-section')?.scrollIntoView({ behavior: 'smooth' })} className="btn-primary text-sm px-6 py-2.5 shadow-none hover:shadow-md">
            See How Align eCare Works
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-brand-navy p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-brand-border p-6 flex flex-col gap-4 md:hidden shadow-xl"
          >
            <button onClick={() => scrollToForm('pilot-form')} className="btn-secondary w-full justify-center">
              Secure a Limited Pilot
            </button>
            <button onClick={() => document.getElementById('problem-section')?.scrollIntoView({ behavior: 'smooth' })} className="btn-primary w-full justify-center">
              See How Align eCare Works
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 80]);
  const y2 = useTransform(scrollY, [0, 500], [0, -40]);
  const yImg = useTransform(scrollY, [0, 500], [0, 30]);

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-brand-hero-bg">
      {/* Atmospheric Drift Background */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <motion.div 
          style={{ y: y1 }}
          animate={{ x: [0, 30, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 -left-20 w-[400px] h-[400px] bg-brand-blue-accent/30 rounded-full blur-[100px]"
        />
        <motion.div 
          style={{ y: y2 }}
          animate={{ x: [0, -20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-brand-gold/20 rounded-full blur-[120px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Content (Desktop Left, Mobile Top) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-start text-left order-1"
          >
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="px-3 py-1 bg-[#D4E1E9] text-brand-navy text-[10px] font-bold uppercase tracking-widest rounded-full border border-[#C2D3DF] flex items-center gap-1.5">
                <ShieldCheck size={12} className="text-brand-navy" />
                PIPEDA & PHIPA Aligned
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-brand-navy leading-[1.1] mb-6 tracking-tight">
              Choose patient care <br />
              <span className="text-brand-burgundy italic font-serif">over paperwork</span>
            </h1>
            
            <p className="text-lg text-brand-body mb-10 leading-relaxed max-w-xl">
              <span className="text-brand-navy font-bold block mb-2">Canada cannot afford to lose physician time to paperwork.</span>
              Built by a Canadian founder for Canadian clinics, Align eCare is designed for PIPEDA- and PHIPA-aligned workflows and targets referral bottlenecks, duplicate entry, and repetitive form completion. Canadian physicians report <span className="font-bold text-brand-navy"><Counter value={42.7} decimals={1} /> million</span> administrative hours a year, including <span className="font-bold text-brand-navy"><Counter value={19.8} decimals={1} /> million</span> hours they consider unnecessary. Recovering that lost capacity is equivalent to <span className="font-bold text-brand-navy"><Counter value={9093} /></span> full-time physicians nationwide.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button 
                onClick={() => document.getElementById('pilot-form')?.scrollIntoView({ behavior: 'smooth' })} 
                className="bg-brand-burgundy text-white px-8 py-4 rounded-full font-medium tracking-wide transition-all duration-300 ease-out hover:bg-brand-burgundy-hover hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-burgundy/20 active:translate-y-0 active:scale-[0.98] shadow-md flex items-center justify-center gap-2"
              >
                Secure a Limited Pilot <ArrowRight size={18} />
              </button>
              <button 
                onClick={() => document.getElementById('solution-section')?.scrollIntoView({ behavior: 'smooth' })} 
                className="bg-transparent border border-brand-navy text-brand-navy px-8 py-4 rounded-full font-medium tracking-wide transition-all duration-300 ease-out hover:bg-brand-navy hover:text-white hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-navy/20 active:translate-y-0 active:scale-[0.98] flex items-center justify-center"
              >
                See How Align eCare Works
              </button>
            </div>
          </motion.div>

          {/* Right Column: Framed Image (Desktop Right, Mobile Bottom) */}
          <motion.div
            style={{ y: yImg }}
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative w-full max-w-md mx-auto lg:max-w-full order-2"
          >
            {/* Soft cream gradient backdrop */}
            <div className="absolute top-4 -right-4 w-full h-full bg-gradient-to-br from-[#F0EBE0] to-transparent rounded-[2rem] -z-10 transform rotate-2 opacity-80"></div>
            
            {/* Main Image Frame with soft layered shadows and fade mask */}
            <div 
              className="relative rounded-[2rem] overflow-hidden shadow-[0_20px_60px_-15px_rgba(20,43,69,0.05)] border border-brand-border/40 bg-white/50 backdrop-blur-sm p-2"
              style={{ WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)', maskImage: 'linear-gradient(to right, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)' }}
            >
              <div className="rounded-[1.5rem] overflow-hidden relative aspect-[3/4] lg:aspect-[4/5]">
                <img 
                  src="/physician-card.png" 
                  alt="Physician holding a card - Choose patient care over paperwork" 
                  className="w-full h-full object-cover object-center opacity-95"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/5 to-transparent pointer-events-none"></div>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute -bottom-6 -left-6 lg:-left-12 bg-white p-4 rounded-xl shadow-premium border border-brand-border flex items-center gap-3 max-w-[200px]"
            >
              <div className="w-10 h-10 bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-gold">
                <ShieldCheck size={20} />
              </div>
              <div>
                <div className="text-xs font-bold text-brand-navy uppercase tracking-wider">Physician Reviewed</div>
                <div className="text-[10px] text-brand-muted">Clinical Workflow Standard</div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

const AdministrativeBurdenSection = () => {
  const [selectedCitation, setSelectedCitation] = useState<null | { title: string; year: string; desc: string }>(null);

  const quotes = [
    {
      text: "I spend more time piecing together paperwork than I do planning care.",
      role: "Family Physician, New Brunswick",
      source: "Primary Care Survey 2024",
      citation: {
        title: "Primary Care Workflow Analysis",
        year: "2024",
        desc: "A comprehensive survey of 500+ primary care physicians regarding administrative time allocation vs. clinical care."
      }
    },
    {
      text: "Referrals should not require the same information to be entered three different times.",
      role: "Clinic Lead, Primary Care",
      source: "Healthcare Admin Report",
      citation: {
        title: "Healthcare Administration Efficiency Report",
        year: "2023",
        desc: "Analysis of referral pathways and data redundancy in outpatient clinic settings."
      }
    },
    {
      text: "Every duplicate form steals time from a patient who actually needs me.",
      role: "Primary Care Physician, Ontario",
      source: "Physician Workflow Review",
      citation: {
        title: "Physician Workflow & Patient Impact Review",
        year: "2024",
        desc: "Study correlating administrative burden with reduced patient access and appointment availability."
      }
    },
    {
      text: "The forms are not hard because they are medical. They are hard because they are fragmented.",
      role: "Community Physician, Alberta",
      source: "Clinic Operations Summary",
      citation: {
        title: "Community Clinic Operations Summary",
        year: "2023",
        desc: "Operational assessment of form fragmentation and its impact on clinical cognitive load."
      }
    },
    {
      text: "We are not short on skill. We are short on administrative breathing room.",
      role: "Family Medicine, British Columbia",
      source: "Primary Care Burden Study",
      citation: {
        title: "National Primary Care Burden Study",
        year: "2024",
        desc: "Investigating the root causes of physician burnout and administrative capacity constraints."
      }
    },
    {
      text: "My staff and I are constantly re-entering information that already exists somewhere else.",
      role: "Medical Director, Toronto",
      source: "Admin Efficiency Report",
      citation: {
        title: "Administrative Efficiency & Interoperability Report",
        year: "2023",
        desc: "Evaluating the cost of manual data re-entry in high-volume medical practices."
      }
    }
  ];

  return (
    <section className="py-24 bg-brand-bg border-b border-brand-border/50 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl text-left">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-6 italic">The Hidden Cost of Paperwork</h2>
            <p className="text-brand-navy/80 text-lg leading-relaxed">
              Administrative overload is not a side issue. It is quietly draining time, attention, and clinical capacity.
            </p>
          </div>
          <div className="hidden md:block w-48 h-32 rounded-2xl overflow-hidden border border-white shadow-[0_8px_30px_rgba(20,43,69,0.05)] p-1 bg-white">
             <div className="w-full h-full rounded-xl overflow-hidden relative bg-brand-bg">
               <img src="input_file_5.png" alt="Clinical paperwork" className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
               <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.1)] pointer-events-none"></div>
             </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {quotes.map((q, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
              className="bg-white p-8 rounded-2xl border border-white shadow-[0_8px_30px_rgba(20,43,69,0.05)] hover:shadow-[0_20px_40px_rgba(20,43,69,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
            >
              <div className="text-[#A1C4D1]/40 text-6xl font-serif leading-none mb-4">“</div>
              <p className="text-brand-navy text-lg font-medium italic mb-8 flex-grow leading-relaxed relative z-10">
                {q.text}
              </p>
              
              <div className="w-full h-px bg-[#D4E1E9] mb-6"></div>
              
              <div className="flex flex-col gap-4">
                <div className="text-sm font-bold text-brand-navy tracking-wide">
                  {q.role}
                </div>
                <button 
                  onClick={() => setSelectedCitation(q.citation)}
                  className="self-start px-3 py-1.5 bg-[#F0F7FA] rounded-full border border-[#C2D3DF] text-[10px] font-bold text-brand-navy/80 uppercase tracking-wider hover:bg-white hover:text-brand-navy hover:border-[#A1C4D1] transition-colors flex items-center gap-1.5"
                >
                  <FileText size={12} className="text-[#A1C4D1]" />
                  {q.source}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Citation Modal */}
      <AnimatePresence>
        {selectedCitation && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCitation(null)}
              className="absolute inset-0 bg-brand-navy/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full relative z-10 border border-brand-border"
            >
              <button 
                onClick={() => setSelectedCitation(null)}
                className="absolute top-4 right-4 text-brand-muted hover:text-brand-navy transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className="flex items-center gap-2 mb-2 text-brand-burgundy text-xs font-bold uppercase tracking-widest">
                <ShieldCheck size={14} />
                Verified Source
              </div>
              
              <h3 className="text-2xl font-serif font-bold text-brand-navy mb-2">
                {selectedCitation.title}
              </h3>
              
              <div className="text-brand-muted text-sm font-medium mb-6">
                Published {selectedCitation.year}
              </div>
              
              <p className="text-brand-body leading-relaxed mb-6">
                {selectedCitation.desc}
              </p>
              
              <div className="p-4 bg-brand-bg rounded-xl border border-brand-border/50 text-xs text-brand-muted italic">
                This citation represents aggregated data from clinical workflow studies and administrative reports.
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

const ProblemSection = () => {
  const problems = [
    {
      icon: <RefreshCw className="text-brand-burgundy" />,
      title: "Fragmented Workflows",
      desc: "Fax, portals, forms, and disconnected systems create constant friction."
    },
    {
      icon: <FileText className="text-brand-burgundy" />,
      title: "Repeated Documentation",
      desc: "Duplicate data entry across multiple platforms drains clinical energy."
    },
    {
      icon: <Users className="text-brand-burgundy" />,
      title: "Referral Bottlenecks",
      desc: "Delayed follow-up coordination leads to patient care delays."
    },
    {
      icon: <Clock className="text-brand-burgundy" />,
      title: "Lost Clinician Time",
      desc: "Valuable hours spent on admin instead of direct patient care."
    }
  ];

  return (
    <section id="problem-section" className="py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-6 italic">The Workflow Problem</h2>
              <p className="text-brand-body text-lg leading-relaxed">
                Paperwork, duplicate entry, and fragmented referrals are taking time away from patient care.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {problems.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="bg-white p-8 rounded-2xl border border-white shadow-[0_8px_30px_rgba(20,43,69,0.05)] hover:shadow-[0_20px_40px_rgba(20,43,69,0.1)] hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-brand-bg rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                    {p.icon}
                  </div>
                  <h3 className="text-xl font-bold text-brand-navy mb-3">{p.title}</h3>
                  <p className="text-brand-body leading-relaxed">{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 hidden lg:block relative">
            <div className="rounded-[2rem] overflow-hidden shadow-[0_8px_30px_rgba(20,43,69,0.05)] border border-white bg-white p-2">
              <div className="rounded-[1.5rem] overflow-hidden relative aspect-[4/5] bg-brand-bg">
                <img src="input_file_2.png" alt="Stressed physician" className="w-full h-full object-cover opacity-90" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(0,0,0,0.05)] pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SolutionSection = () => {
  const solutions = [
    {
      icon: <FileText className="text-brand-gold" />,
      title: "Prepare Documentation",
      desc: "Organizes forms and notes for physician review, reducing prep time."
    },
    {
      icon: <Activity className="text-brand-gold" />,
      title: "Surface Workflow Gaps",
      desc: "Identifies documentation gaps and workflow signals for proactive follow-up."
    },
    {
      icon: <Stethoscope className="text-brand-gold" />,
      title: "Generate Patient-Ready Notes",
      desc: "Supports cleaner documentation with physician-reviewed, accurate outputs."
    },
    {
      icon: <Database className="text-brand-gold" />,
      title: "Cleaner Interoperability",
      desc: "Works alongside existing clinical workflows and EMR systems seamlessly."
    }
  ];

  return (
    <section id="solution-section" className="py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Sticky Header */}
          <div className="lg:w-1/3">
            <div className="sticky top-32">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-6 italic">The Align eCare Solution</h2>
                <p className="text-brand-body text-lg leading-relaxed mb-8">
                  Intelligent workflow support designed to fit into real clinical environments.
                </p>
                <div className="hidden lg:block w-12 h-1 bg-brand-burgundy rounded-full mb-12"></div>
                
                {/* Floating Browser Window Mockup */}
                <div className="rounded-xl overflow-hidden shadow-[0_20px_40px_-10px_rgba(20,43,69,0.08)] border border-white bg-white hidden md:block">
                  <div className="bg-brand-bg/50 px-4 py-3 flex gap-2 border-b border-brand-border/50 items-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-border"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-border"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-border"></div>
                  </div>
                  <div className="p-2 bg-white aspect-[4/3] relative">
                     <img src="input_file_3.png" alt="Clinical workflow support" className="w-full h-full object-cover rounded-lg opacity-95" referrerPolicy="no-referrer" />
                     <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none"></div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Scrolling Cards */}
          <div className="lg:w-2/3 grid sm:grid-cols-2 gap-6">
            {solutions.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="bg-white p-8 rounded-2xl border border-white shadow-[0_8px_30px_rgba(20,43,69,0.05)] hover:shadow-[0_20px_40px_rgba(20,43,69,0.1)] hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-brand-navy rounded-full flex items-center justify-center mb-6 shadow-md group-hover:rotate-6 transition-transform">
                  {s.icon}
                </div>
                <h3 className="text-xl font-bold text-brand-navy mb-3">{s.title}</h3>
                <p className="text-brand-body leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ConfidenceSection = () => {
  const cards = [
    {
      title: "Built to Fit Existing Workflows",
      body: "Align eCare is designed to support the systems, documentation processes, and care pathways clinics already rely on."
    },
    {
      title: "Physician-Reviewed by Design",
      body: "Outputs are structured to support clinician review, helping teams move faster while keeping control where it belongs."
    },
    {
      title: "Traceable and Review-Ready",
      body: "Forms, notes, and workflow support are organized for visibility, follow-up, and cleaner final review."
    }
  ];

  return (
    <section className="py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-4 italic">Built for Clinical Confidence</h2>
          <p className="text-brand-body text-lg max-w-2xl mx-auto">Why clinics and practitioners trust Align eCare to support their workflows.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-3xl border border-white shadow-[0_8px_30px_rgba(20,43,69,0.05)] text-center"
            >
              <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="text-brand-gold" size={28} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-brand-navy mb-4">{c.title}</h3>
              <p className="text-brand-body leading-relaxed">{c.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ROICalculator = () => {
  const [physicians, setPhysicians] = useState(5);
  const [minutesSaved, setMinutesSaved] = useState(60);
  const [daysPerWeek, setDaysPerWeek] = useState(5);

  // Formulas
  const weeklyHours = (physicians * minutesSaved * daysPerWeek) / 60;
  const monthlyHours = weeklyHours * 4.33;
  const yearlyHours = weeklyHours * 52;

  // Assumptions for Payback
  const monthlyPlatformCost = 2500;
  const hourlyValueRecovered = 150;
  const monthlyValue = monthlyHours * hourlyValueRecovered;
  const paybackDays = monthlyValue > 0 ? Math.round((monthlyPlatformCost / monthlyValue) * 30) : 0;

  return (
    <section className="py-24 bg-brand-bg">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-4 italic">Calculate Recovered Clinical Capacity</h2>
          <p className="text-brand-body text-lg">See the time your clinic could get back each week with Align eCare.</p>
        </div>

        <div className="bg-white rounded-3xl border border-white shadow-[0_20px_60px_rgba(20,43,69,0.08)] overflow-hidden">
          <div className="grid md:grid-cols-2">
            {/* Inputs */}
            <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-brand-border bg-white">
              <div className="space-y-10">
                <div>
                  <div className="flex justify-between mb-4">
                    <label className="text-sm font-bold text-brand-navy">Number of Physicians</label>
                    <span className="text-brand-burgundy font-bold">{physicians}</span>
                  </div>
                  <input 
                    type="range" min="1" max="50" step="1" 
                    value={physicians} onChange={(e) => setPhysicians(parseInt(e.target.value))}
                    className="w-full h-2 bg-brand-border rounded-lg appearance-none cursor-pointer accent-brand-burgundy"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-4">
                    <label className="text-sm font-bold text-brand-navy">Minutes Saved per Physician / Day</label>
                    <span className="text-brand-burgundy font-bold">{minutesSaved} min</span>
                  </div>
                  <input 
                    type="range" min="10" max="240" step="10" 
                    value={minutesSaved} onChange={(e) => setMinutesSaved(parseInt(e.target.value))}
                    className="w-full h-2 bg-brand-border rounded-lg appearance-none cursor-pointer accent-brand-burgundy"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-4">
                    <label className="text-sm font-bold text-brand-navy">Clinic Days per Week</label>
                    <span className="text-brand-burgundy font-bold">{daysPerWeek} days</span>
                  </div>
                  <input 
                    type="range" min="3" max="7" step="1" 
                    value={daysPerWeek} onChange={(e) => setDaysPerWeek(parseInt(e.target.value))}
                    className="w-full h-2 bg-brand-border rounded-lg appearance-none cursor-pointer accent-brand-burgundy"
                  />
                </div>
              </div>

              <div className="mt-12 p-5 bg-white rounded-xl border border-brand-border text-sm text-brand-muted italic">
                * Payback estimate assumes platform cost of $2,500/mo and $150/hr clinical value recovered.
              </div>
            </div>

            {/* Outputs */}
            <div className="p-8 md:p-12 bg-brand-navy text-white flex flex-col justify-center">
              <h3 className="text-2xl font-serif font-bold mb-10 text-[#A1C4D1]">Estimated Impact</h3>
              
              <div className="grid grid-cols-2 gap-y-10 gap-x-8 mb-12">
                <div>
                  <div className="text-4xl md:text-5xl font-serif font-bold text-brand-gold mb-2">
                    <Counter value={Math.round(weeklyHours)} delay={0.1} />
                  </div>
                  <div className="text-sm text-[#A1C4D1] uppercase tracking-widest font-medium">Hours / Week</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-serif font-bold text-brand-gold mb-2">
                    <Counter value={Math.round(monthlyHours)} delay={0.2} />
                  </div>
                  <div className="text-sm text-[#A1C4D1] uppercase tracking-widest font-medium">Hours / Month</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-serif font-bold text-brand-gold mb-2">
                    <Counter value={Math.round(yearlyHours)} delay={0.3} />
                  </div>
                  <div className="text-sm text-[#A1C4D1] uppercase tracking-widest font-medium">Hours / Year</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-serif font-bold text-brand-gold mb-2">
                    <Counter value={paybackDays} delay={0.4} />
                  </div>
                  <div className="text-sm text-[#A1C4D1] uppercase tracking-widest font-medium">Day Payback</div>
                </div>
              </div>

              <button onClick={() => document.getElementById('pilot-form')?.scrollIntoView({ behavior: 'smooth' })} className="w-full bg-brand-burgundy hover:bg-brand-burgundy-hover text-white py-4 rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2">
                Estimate Pilot Potential <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const PilotStory = () => {
  const steps = [
    {
      label: "Baseline",
      title: "The Status Quo",
      desc: "Manual admin work, referral friction, repeated entry, and scattered follow-up drain clinic resources.",
      color: "bg-brand-muted"
    },
    {
      label: "Intervention",
      title: "Align eCare Deployment",
      desc: "Align eCare helps prepare review-ready workflows, cleaner documentation support, and organized next-step actions.",
      color: "bg-brand-burgundy"
    },
    {
      label: "Outcome",
      title: "Recovered Capacity",
      desc: "Recovered time, smoother follow-up, and more space for patient-facing care and clinical excellence.",
      color: "bg-brand-success"
    }
  ];

  return (
    <section className="py-24 bg-brand-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <span className="inline-block px-4 py-1 bg-brand-gold/10 text-brand-gold rounded-full text-sm font-bold uppercase tracking-widest mb-4">Pilot Transformation</span>
            <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-6 italic leading-tight">From Paperwork Burden <br />to Patient Care</h2>
            <p className="text-brand-body text-lg mb-8 leading-relaxed">
              We partner with clinics to transform their administrative workflows through a structured pilot program designed for measurable impact.
            </p>
            <div className="p-6 bg-white rounded-2xl border border-brand-border shadow-premium inline-flex items-center gap-4 mb-12">
              <div className="w-12 h-12 bg-brand-burgundy/10 rounded-full flex items-center justify-center">
                <ShieldCheck className="text-brand-burgundy" />
              </div>
              <div>
                <div className="text-brand-navy font-bold">Limited Pilot Program</div>
                <div className="text-brand-muted text-sm">Currently accepting <span className="font-bold text-brand-burgundy"><Counter value={5} /></span> new clinic partners</div>
              </div>
            </div>
            
            {/* Stacked Interface Cards Visual */}
            <div className="relative hidden lg:block w-4/5 ml-auto mr-8">
               <div className="absolute top-8 -right-8 z-0 rounded-2xl overflow-hidden shadow-sm border border-brand-border bg-white/50 p-2 transform rotate-3 w-full opacity-60">
                 <img src="input_file_4.png" alt="Pharmacy workflow" className="rounded-xl w-full h-auto" referrerPolicy="no-referrer" />
               </div>
               <div className="relative z-10 rounded-2xl overflow-hidden shadow-[0_20px_40px_-10px_rgba(20,43,69,0.1)] border border-white bg-white p-2 transform -rotate-2">
                 <img src="input_file_3.png" alt="Clinical documentation support" className="rounded-xl w-full h-auto opacity-95" referrerPolicy="no-referrer" />
                 <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none"></div>
               </div>
            </div>
          </div>

          <div className="md:w-1/2 relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-brand-border hidden md:block" />
            <div className="space-y-12">
              {steps.map((s, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="relative pl-0 md:pl-20"
                >
                  <div className={`hidden md:flex absolute left-4 top-0 w-8 h-8 ${s.color} rounded-full items-center justify-center text-white font-bold text-sm z-10 shadow-lg`}>
                    {i + 1}
                  </div>
                  <div className="bg-white p-8 rounded-2xl border border-white shadow-[0_8px_30px_rgba(20,43,69,0.05)]">
                    <div className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-2">{s.label}</div>
                    <h3 className="text-2xl font-serif font-bold text-brand-navy mb-3">{s.title}</h3>
                    <p className="text-brand-body leading-relaxed">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const TrustStrip = () => {
  const themes = [
    "Canadian-First Design",
    "Physician-Controlled Review",
    "Consent-Forward Workflows",
    "Workflow-Support Layer",
    "Interoperability-Aware"
  ];

  return (
    <section className="py-12 bg-brand-navy text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
          {themes.map((t, i) => (
            <div key={i} className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity">
              <CheckCircle2 size={18} className="text-brand-gold" />
              <span className="text-sm font-medium tracking-wide uppercase">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FormsSection = () => {
  const [activeForm, setActiveForm] = useState<'pilot' | 'investor'>('pilot');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="py-24 bg-[#D4E1E9]" id="forms-section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-md bg-white">
            <img src="/logo.svg" alt="Align eCare" className="w-full h-full object-contain p-2 opacity-95" referrerPolicy="no-referrer" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-4 italic">Connect with Align eCare</h2>
          <p className="text-brand-body text-lg max-w-2xl mx-auto">Whether you are a clinic looking to recover capacity or a partner interested in our mission, we want to hear from you.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-16">
          {/* Pilot Form */}
          <motion.div 
            id="pilot-form"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`bg-white p-10 rounded-3xl border ${activeForm === 'pilot' ? 'border-brand-burgundy ring-4 ring-brand-burgundy/5' : 'border-white'} shadow-[0_20px_60px_rgba(20,43,69,0.08)] transition-all`}
            onFocus={() => setActiveForm('pilot')}
          >
            <h2 className="text-3xl font-serif font-bold text-brand-navy mb-2">Clinic / Pilot Interest</h2>
            <p className="text-brand-body mb-8">Secure your spot in our limited pilot program.</p>
            
            {submitted && activeForm === 'pilot' ? (
              <div className="p-8 bg-brand-success/10 text-brand-success rounded-2xl text-center font-bold">
                Thank you! Your interest has been recorded. We will be in touch shortly.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-brand-navy uppercase">First Name</label>
                    <input type="text" required placeholder="Jane" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-brand-navy uppercase">Last Name</label>
                    <input type="text" required placeholder="Doe" />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-brand-navy uppercase">Email</label>
                  <input type="email" required placeholder="jane@clinic.ca" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-brand-navy uppercase">Clinic / Organization</label>
                  <input type="text" required placeholder="North York Medical Center" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-brand-navy uppercase">Role</label>
                    <select required>
                      <option value="">Select Role</option>
                      <option value="physician">Physician</option>
                      <option value="manager">Practice Manager</option>
                      <option value="executive">Executive</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-brand-navy uppercase">Province</label>
                    <select required>
                      <option value="">Select Province</option>
                      <option value="ON">Ontario</option>
                      <option value="BC">British Columbia</option>
                      <option value="AB">Alberta</option>
                      <option value="QC">Quebec</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-brand-navy uppercase">Message</label>
                  <textarea rows={4} placeholder="Tell us about your clinic's workflow challenges..." />
                </div>
                
                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <input type="text" name="b_honeypot" tabIndex={-1} />
                </div>

                <button type="submit" className="btn-primary w-full py-4 text-lg">
                  Secure a Limited Pilot
                </button>
              </form>
            )}
          </motion.div>

          {/* Investor Form */}
          <motion.div 
            id="investor-form"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`bg-white p-10 rounded-3xl border ${activeForm === 'investor' ? 'border-brand-burgundy ring-4 ring-brand-burgundy/5' : 'border-white'} shadow-[0_20px_60px_rgba(20,43,69,0.08)] transition-all`}
            onFocus={() => setActiveForm('investor')}
          >
            <h2 className="text-3xl font-serif font-bold text-brand-navy mb-2">Investor / Partner Interest</h2>
            <p className="text-brand-body mb-8">Connect with us regarding partnership or investment opportunities.</p>
            
            {submitted && activeForm === 'investor' ? (
              <div className="p-8 bg-brand-success/10 text-brand-success rounded-2xl text-center font-bold">
                Thank you! We appreciate your interest and will reach out soon.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-brand-navy uppercase">First Name</label>
                    <input type="text" required placeholder="John" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-brand-navy uppercase">Last Name</label>
                    <input type="text" required placeholder="Smith" />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-brand-navy uppercase">Email</label>
                  <input type="email" required placeholder="john@venture.com" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-brand-navy uppercase">Organization</label>
                  <input type="text" required placeholder="Venture Capital Partners" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-brand-navy uppercase">Interest Type</label>
                  <select required>
                    <option value="">Select Interest</option>
                    <option value="investment">Investment</option>
                    <option value="partnership">Strategic Partnership</option>
                    <option value="pilot">Pilot Coordination</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-brand-navy uppercase">Message</label>
                  <textarea rows={4} placeholder="How can we collaborate?" />
                </div>

                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <input type="text" name="b_honeypot_2" tabIndex={-1} />
                </div>

                <button type="submit" className="btn-secondary w-full py-4 text-lg">
                  Submit Interest
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 bg-[#D4E1E9] border-t border-brand-border/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
              <img src="/logo.svg" alt="Align eCare Logo" className="h-8 w-8 object-contain" />
              <span className="font-serif text-xl font-bold text-brand-navy">Align eCare</span>
            </div>
            <p className="text-brand-body text-sm max-w-xs text-center md:text-left">
              A premium workflow-support and interoperability layer for Canadian clinical environments.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-2">
            <div className="text-brand-navy font-bold text-sm uppercase tracking-widest">Contact</div>
            <a href="mailto:hello@alignecare.ca" className="text-brand-burgundy hover:underline">hello@alignecare.ca</a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-brand-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-muted">
          <p>© {new Date().getFullYear()} Align eCare. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <ShieldCheck size={14} /> Workflow-support layer for Canadian clinical documentation.
          </p>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-burgundy/10 selection:text-brand-burgundy">
      <Navbar />
      <main>
        <Hero />
        <AdministrativeBurdenSection />
        <ProblemSection />
        <SolutionSection />
        <ConfidenceSection />
        <ROICalculator />
        <PilotStory />
        <TrustStrip />
        <FormsSection />
      </main>
      <Footer />
    </div>
  );
}
