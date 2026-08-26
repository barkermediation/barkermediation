import React, { useState } from 'react';
import {
  Phone,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  XCircle,
  Shield,
  Heart,
  Scale,
  Users,
  Calendar,
  FileText,
  Clock,
  Coins,
  Sparkles,
  HelpCircle,
  Menu,
  X,
  ExternalLink,
  MessageSquare,
  Lock,
  Compass,
  Smile,
  Home as HomeIcon
} from 'lucide-react';

const LOGO_URL = "https://barker-mediation.com/wp-content/uploads/2024/10/Barker-Mediation-Logo-1.png";
const PHONE_NUMBER = "03300 100 151";
const PHONE_HREF = "tel:03300100151";

// URLs exactly as requested
const LINKS = {
  home: "https://barker-mediation.com/",
  about: "https://barker-mediation.com/about/",
  contact: "https://barker-mediation.com/contact-us/",
  divorce: "https://barker-mediation.com/divorce-mediation/",
  financial: "https://barker-mediation.com/financial-mediation/",
  grandparent: "https://barker-mediation.com/grandparent-access-mediation/",
  parenting: "https://barker-mediation.com/parenting-plans/",
  faqs: "https://barker-mediation.com/faqs-family-mediation/",
  whyTry: "https://barker-mediation.com/why-try-family-mediation/",
  pensions: "https://barker-mediation.com/pensions-in-divorce/",
};

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      step: "01",
      title: "Initial Assessment (MIAM)",
      subtitle: "Mediation Information & Assessment Meeting",
      description: "An individual, confidential confidential meeting where a mediator explains how mediation works, assesses suitability for your situation, and answers your questions without any pressure.",
      duration: "approx. 45-60 mins",
      format: "Individual confidential meeting",
      keyFocus: "Assessing suitability & explaining options in a private space"
    },
    {
      step: "02",
      title: "Agreement & Preparation",
      subtitle: "Setting the agenda and expectations",
      description: "Both participants agree to proceed voluntarily. We establish ground rules for respectful dialogue, outline the topics you wish to cover, and prepare any necessary paperwork or financial disclosure.",
      duration: "Preparation phase",
      format: "Coordinated by your mediator",
      keyFocus: "Clear ground rules, transparency and agreed priorities"
    },
    {
      step: "03",
      title: "Joint Mediation Sessions",
      subtitle: "Calm, structured discussions",
      description: "In person or online, our impartial mediator guides constructive conversation. Each person is given equal time to speak, identify concerns, and explore practical solutions for children and finances.",
      duration: "Usually 2 to 4 sessions (90 mins each)",
      format: "Joint or shuttle mediation if preferred",
      keyFocus: "Neutral facilitation ensuring both viewpoints are heard"
    },
    {
      step: "04",
      title: "Exploring Practical Solutions",
      subtitle: "Working towards workable agreements",
      description: "You evaluate practical options for living arrangements, parenting schedules, asset division, and long-term financial stability with complete clarity on implications for everyone involved.",
      duration: "During sessions",
      format: "Collaborative problem-solving",
      keyFocus: "Realistic, durable arrangements tailored to your family"
    },
    {
      step: "05",
      title: "Outcome Documentation",
      subtitle: "Clear proposals to take forward",
      description: "Your mediator prepares formal summary documents — such as a Memorandum of Understanding and an Open Financial Statement — which you can take to a solicitor to turn into a legally binding Consent Order.",
      duration: "Final deliverable",
      format: "Detailed written documentation",
      keyFocus: "Comprehensive record of agreed terms ready for legal formalisation"
    }
  ];

  const faqs = [
    {
      question: "What is a MIAM and is it mandatory before going to court?",
      answer: "A MIAM (Mediation Information and Assessment Meeting) is an individual meeting with an accredited family mediator. Under UK family law, anyone considering making a court application regarding children or finances is generally required to attend a MIAM first, unless specific exemptions apply. It is an opportunity to explore whether your dispute can be resolved without going to court."
    },
    {
      question: "How long does family mediation usually take?",
      answer: "Most family mediation processes require between 2 to 4 joint sessions, each lasting around 90 minutes, typically spaced 1 to 3 weeks apart. This means many families reach agreed proposals within a few weeks or months, compared to the 12 to 18+ months often experienced with court timetables."
    },
    {
      question: "Are mediation agreements legally binding?",
      answer: "Agreements reached during mediation are not automatically legally binding at the moment of signing; they are written up as a 'Memorandum of Understanding' and 'Open Financial Summary'. However, you can easily take these agreed documents to a solicitor to be drafted into a legally binding Consent Order approved by the court, without the need for court hearings."
    },
    {
      question: "What happens if my ex-partner is reluctant or refuses to attend?",
      answer: "Mediation is a voluntary process. If one party is hesitant, we can contact them gently to explain how mediation works, reassuring them of its confidential, balanced, and impartial nature. If they decline or it proves unsuitable, your mediator can sign the relevant court form (such as Form C100 or Form A) to confirm you attended a MIAM."
    },
    {
      question: "Can mediation help us divide complex pensions and family property?",
      answer: "Yes. Financial mediation handles the full scope of marital assets including the family home, mortgages, savings, business interests, and pensions. In separation and divorce, pensions often represent a substantial asset; mediation ensures transparent disclosure so fair sharing or offsetting can be considered calmly."
    }
  ];

  return (
    <div className="min-h-screen bg-stone-50 text-slate-800 flex flex-col font-sans selection:bg-teal-100 selection:text-teal-900">
      
      {/* Top Reassurance & Direct Contact Bar */}
      <div id="top-bar" className="bg-slate-900 text-slate-200 text-xs sm:text-sm py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-stone-300">
            <span className="inline-block w-2 h-2 rounded-full bg-teal-400"></span>
            <span>Independent, Accredited UK Family Mediators</span>
            <span className="hidden md:inline text-slate-500">•</span>
            <span className="hidden md:inline text-slate-400">Confidential, child-centred resolution across the UK</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              id="topbar-phone-link"
              href={PHONE_HREF}
              className="flex items-center gap-1.5 font-medium text-teal-300 hover:text-teal-200 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call us: <strong className="text-white tracking-wide">{PHONE_NUMBER}</strong></span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header / Navigation */}
      <header id="site-header" className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo */}
            <a id="brand-logo-link" href={LINKS.home} className="flex items-center gap-3 group focus:outline-none">
              <img
                src={LOGO_URL}
                alt="Barker Mediation Services"
                className="h-12 sm:h-14 w-auto object-contain transition-transform group-hover:scale-102"
                onError={(e) => {
                  // Fallback in case remote image has loading delay
                  const target = e.currentTarget;
                  target.style.display = 'none';
                  const fallback = document.getElementById('logo-text-fallback');
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              <div id="logo-text-fallback" className="hidden flex-col">
                <span className="font-serif text-xl font-bold text-slate-900 tracking-tight">BARKER MEDIATION</span>
                <span className="text-[11px] tracking-widest uppercase text-teal-800 font-semibold">Family Mediation Services</span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav id="desktop-navigation" className="hidden lg:flex items-center gap-8">
              <a
                id="nav-home"
                href={LINKS.home}
                className="text-slate-900 font-medium text-sm hover:text-teal-800 transition-colors"
              >
                Home
              </a>
              <a
                id="nav-about"
                href={LINKS.about}
                className="text-slate-700 font-medium text-sm hover:text-teal-800 transition-colors"
              >
                About Us
              </a>

              {/* Services Dropdown */}
              <div className="relative group">
                <button
                  id="nav-services-button"
                  type="button"
                  onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                  onMouseEnter={() => setServicesDropdownOpen(true)}
                  className="flex items-center gap-1 text-slate-700 font-medium text-sm hover:text-teal-800 transition-colors py-2 focus:outline-none"
                  aria-expanded={servicesDropdownOpen}
                >
                  <span>Services</span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu - EXACTLY the 4 requested services */}
                <div
                  id="nav-services-dropdown"
                  onMouseLeave={() => setServicesDropdownOpen(false)}
                  className={`absolute left-0 mt-1 w-72 bg-white rounded-xl shadow-xl border border-stone-200 py-2 transition-all duration-200 ${
                    servicesDropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2 pointer-events-none'
                  }`}
                >
                  <div className="px-3 py-1.5 text-[11px] font-semibold tracking-wider text-slate-400 uppercase border-b border-stone-100 mb-1">
                    Family Mediation Services
                  </div>
                  <a
                    id="dropdown-divorce"
                    href={LINKS.divorce}
                    className="flex items-start gap-3 px-4 py-2.5 hover:bg-stone-50 text-slate-800 group/item transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-800 flex items-center justify-center shrink-0 mt-0.5 group-hover/item:bg-teal-700 group-hover/item:text-white transition-colors">
                      <Scale className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900 group-hover/item:text-teal-900">Divorce Mediation</div>
                      <p className="text-xs text-slate-500 leading-snug">Calm, structured separation without court battles</p>
                    </div>
                  </a>

                  <a
                    id="dropdown-financial"
                    href={LINKS.financial}
                    className="flex items-start gap-3 px-4 py-2.5 hover:bg-stone-50 text-slate-800 group/item transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-800 flex items-center justify-center shrink-0 mt-0.5 group-hover/item:bg-teal-700 group-hover/item:text-white transition-colors">
                      <Coins className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900 group-hover/item:text-teal-900">Financial Mediation</div>
                      <p className="text-xs text-slate-500 leading-snug">Property, assets, savings and maintenance</p>
                    </div>
                  </a>

                  <a
                    id="dropdown-grandparent"
                    href={LINKS.grandparent}
                    className="flex items-start gap-3 px-4 py-2.5 hover:bg-stone-50 text-slate-800 group/item transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-800 flex items-center justify-center shrink-0 mt-0.5 group-hover/item:bg-teal-700 group-hover/item:text-white transition-colors">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900 group-hover/item:text-teal-900">Grandparent Access Mediation</div>
                      <p className="text-xs text-slate-500 leading-snug">Preserving meaningful bonds with grandchildren</p>
                    </div>
                  </a>

                  <a
                    id="dropdown-parenting"
                    href={LINKS.parenting}
                    className="flex items-start gap-3 px-4 py-2.5 hover:bg-stone-50 text-slate-800 group/item transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-800 flex items-center justify-center shrink-0 mt-0.5 group-hover/item:bg-teal-700 group-hover/item:text-white transition-colors">
                      <Heart className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900 group-hover/item:text-teal-900">Parenting Plans</div>
                      <p className="text-xs text-slate-500 leading-snug">Tailored, child-centred future schedules</p>
                    </div>
                  </a>
                </div>
              </div>

              <a
                id="nav-contact"
                href={LINKS.contact}
                className="text-slate-700 font-medium text-sm hover:text-teal-800 transition-colors"
              >
                Contact Us
              </a>
            </nav>

            {/* Header Right CTAs */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                id="header-phone-cta"
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-stone-100 hover:bg-stone-200 border border-stone-300 rounded-lg transition-colors"
              >
                <Phone className="w-4 h-4 text-teal-700" />
                <span>{PHONE_NUMBER}</span>
              </a>

              <a
                id="header-contact-button"
                href={LINKS.contact}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-teal-800 hover:bg-teal-900 rounded-lg shadow-sm hover:shadow transition-all"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                id="mobile-header-call"
                href={PHONE_HREF}
                className="p-2 text-teal-800 bg-stone-100 hover:bg-stone-200 rounded-lg border border-stone-200"
                aria-label="Call Barker Mediation"
              >
                <Phone className="w-5 h-5" />
              </a>
              <button
                id="mobile-menu-toggle"
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-700 hover:text-slate-900 hover:bg-stone-100 rounded-lg"
                aria-label="Open menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div id="mobile-menu" className="lg:hidden border-t border-stone-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-xl">
            <div className="grid gap-1">
              <a
                id="mobile-nav-home"
                href={LINKS.home}
                className="px-3 py-2 text-base font-semibold text-slate-900 rounded-md hover:bg-stone-50"
              >
                Home
              </a>
              <a
                id="mobile-nav-about"
                href={LINKS.about}
                className="px-3 py-2 text-base font-medium text-slate-700 rounded-md hover:bg-stone-50"
              >
                About Us
              </a>
              
              <div className="py-2">
                <div className="px-3 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Our Mediation Services
                </div>
                <div className="grid gap-1 pl-2">
                  <a id="mobile-nav-divorce" href={LINKS.divorce} className="px-3 py-1.5 text-sm text-slate-700 hover:text-teal-800 flex items-center gap-2">
                    <Scale className="w-4 h-4 text-teal-700" />
                    <span>Divorce Mediation</span>
                  </a>
                  <a id="mobile-nav-financial" href={LINKS.financial} className="px-3 py-1.5 text-sm text-slate-700 hover:text-teal-800 flex items-center gap-2">
                    <Coins className="w-4 h-4 text-teal-700" />
                    <span>Financial Mediation</span>
                  </a>
                  <a id="mobile-nav-grandparent" href={LINKS.grandparent} className="px-3 py-1.5 text-sm text-slate-700 hover:text-teal-800 flex items-center gap-2">
                    <Users className="w-4 h-4 text-teal-700" />
                    <span>Grandparent Access Mediation</span>
                  </a>
                  <a id="mobile-nav-parenting" href={LINKS.parenting} className="px-3 py-1.5 text-sm text-slate-700 hover:text-teal-800 flex items-center gap-2">
                    <Heart className="w-4 h-4 text-teal-700" />
                    <span>Parenting Plans</span>
                  </a>
                </div>
              </div>

              <a
                id="mobile-nav-faqs"
                href={LINKS.faqs}
                className="px-3 py-2 text-base font-medium text-slate-700 rounded-md hover:bg-stone-50"
              >
                FAQs
              </a>
              <a
                id="mobile-nav-why-try"
                href={LINKS.whyTry}
                className="px-3 py-2 text-base font-medium text-slate-700 rounded-md hover:bg-stone-50"
              >
                Why Try Family Mediation
              </a>
              <a
                id="mobile-nav-contact"
                href={LINKS.contact}
                className="px-3 py-2 text-base font-medium text-slate-700 rounded-md hover:bg-stone-50"
              >
                Contact Us
              </a>
            </div>

            <div className="pt-3 border-t border-stone-100 flex flex-col gap-2">
              <a
                id="mobile-menu-call-cta"
                href={PHONE_HREF}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-stone-100 border border-stone-300 text-slate-900 font-semibold text-center"
              >
                <Phone className="w-4 h-4 text-teal-700" />
                <span>Call {PHONE_NUMBER}</span>
              </a>
              <a
                id="mobile-menu-contact-cta"
                href={LINKS.contact}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-teal-800 text-white font-semibold text-center hover:bg-teal-900"
              >
                <span>Book Initial Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* SECTION 1: HERO */}
      <section id="hero-section" className="relative bg-gradient-to-b from-stone-100 via-stone-50 to-white pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200/80 text-teal-900 text-xs font-semibold tracking-wide">
                <Shield className="w-3.5 h-3.5 text-teal-700" />
                <span>Barker Mediation • Accredited UK Family Mediators</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 tracking-tight leading-[1.18]">
                Your Trusted Family Mediators for a Calm, Constructive Future
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
                Separation and divorce do not need to mean adversarial courtroom battles. At <strong className="text-slate-900 font-semibold">Barker Mediation Services</strong>, we guide parents and couples through sensitive parenting arrangements, finances, and property division with dignity, neutrality, and care.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a
                  id="hero-primary-contact"
                  href={LINKS.contact}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-teal-800 hover:bg-teal-900 text-white text-base font-semibold shadow-sm hover:shadow-md transition-all text-center"
                >
                  <span>Contact Our Mediation Team</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  id="hero-phone-cta"
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white hover:bg-stone-100 text-slate-900 border border-stone-300 text-base font-semibold transition-colors text-center"
                >
                  <Phone className="w-4 h-4 text-teal-700" />
                  <span>Call {PHONE_NUMBER}</span>
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="pt-4 border-t border-stone-200 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
                  <span>Confidential & impartial</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
                  <span>Court-recognised (MIAM)</span>
                </div>
                <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                  <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
                  <span>Child-focused solutions</span>
                </div>
              </div>
            </div>

            {/* Hero Right Visual Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-stone-200/90 bg-white">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=80"
                  alt="Barker Mediation professional and supportive consultation"
                  className="w-full h-80 sm:h-96 object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex flex-col justify-end p-6 text-white">
                  <div className="space-y-1.5">
                    <span className="text-xs uppercase tracking-wider font-semibold text-teal-300">Local & Independent UK Service</span>
                    <h3 className="text-lg font-serif font-bold text-white leading-snug">
                      Resolving family disputes with humanity, clarity, and respect
                    </h3>
                    <p className="text-xs text-stone-200">
                      Helping you create practical solutions for children, home, and finances.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between px-2 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-teal-800" />
                  Private & legally compliant
                </span>
                <a href={LINKS.whyTry} className="text-teal-800 font-medium hover:underline inline-flex items-center gap-1">
                  Why Try Family Mediation <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: INTRODUCTION — Local, Independent and Human */}
      <section id="introduction-section" className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="text-xs uppercase tracking-widest font-semibold text-teal-800">
              The Barker Mediation Difference
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-slate-900 tracking-tight">
              Local, Independent, and Deeply Human Family Mediation
            </h2>
            <div className="w-12 h-1 bg-teal-700 mx-auto rounded-full mt-2"></div>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed pt-2">
              We understand that family separation is one of the most challenging experiences anyone can navigate. Barker Mediation Services provides a calm, neutral space where you and your former partner can hold constructive conversations, retain control of your decisions, and protect what matters most.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-stone-50 rounded-xl p-6 border border-stone-200 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-teal-100 text-teal-900 flex items-center justify-center font-semibold">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-semibold text-slate-900">Independent & Impartial</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We do not take sides, assign blame, or impose decisions. Our role is to maintain an equitable, balanced dialogue where both voices are respected.
              </p>
            </div>

            <div className="bg-stone-50 rounded-xl p-6 border border-stone-200 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-teal-100 text-teal-900 flex items-center justify-center font-semibold">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-semibold text-slate-900">Child-Centred Perspective</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Children thrive when their parents can cooperate. We help you draft practical, resilient parenting arrangements that prioritise children’s stability.
              </p>
            </div>

            <div className="bg-stone-50 rounded-xl p-6 border border-stone-200 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-teal-100 text-teal-900 flex items-center justify-center font-semibold">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-semibold text-slate-900">Confidential & Safe</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Discussions in mediation are private and legally privileged (without prejudice), allowing open and honest exploration without fear of court penalty.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: WHY FAMILIES CHOOSE FAMILY MEDIATION */}
      <section id="why-choose-section" className="py-14 sm:py-20 bg-stone-100 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs uppercase tracking-widest font-semibold text-teal-800">
                Constructive Resolution
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-slate-900 tracking-tight leading-tight">
                Why Families Choose Family Mediation
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Mediation gives you the autonomy to shape your family’s future, rather than having rigid court orders imposed upon your daily lives by a judge who does not know your family.
              </p>
              <div className="pt-2">
                <a
                  id="why-families-why-try-link"
                  href={LINKS.whyTry}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-teal-800 hover:text-teal-950 underline underline-offset-4"
                >
                  <span>Learn more about why to try family mediation</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-xs space-y-2">
                <div className="w-8 h-8 rounded-full bg-teal-50 text-teal-800 flex items-center justify-center">
                  <Coins className="w-4 h-4" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">Significantly Lower Cost</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Avoid thousands of pounds spent on prolonged solicitor correspondence and formal court representation.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-xs space-y-2">
                <div className="w-8 h-8 rounded-full bg-teal-50 text-teal-800 flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">Faster Resolution</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Sessions are scheduled at your pace, allowing most families to reach agreed outcomes in weeks rather than waiting a year for court.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-xs space-y-2">
                <div className="w-8 h-8 rounded-full bg-teal-50 text-teal-800 flex items-center justify-center">
                  <Compass className="w-4 h-4" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">You Remain in Control</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Decisions regarding your children and property are made collaboratively by you, tailored to your family's unique practical realities.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-xs space-y-2">
                <div className="w-8 h-8 rounded-full bg-teal-50 text-teal-800 flex items-center justify-center">
                  <Smile className="w-4 h-4" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">Reduced Emotional Conflict</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  A structured and calm setting prevents escalation, protecting ongoing co-parenting relationships and children's peace of mind.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4: WHAT FAMILY MEDIATION CAN HELP WITH */}
      <section id="what-we-help-with-section" className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="text-xs uppercase tracking-widest font-semibold text-teal-800">
              Areas of Resolution
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-slate-900 tracking-tight">
              What Family Mediation Can Help With
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              From day-to-day childcare routines to intricate pension and asset divisions, our accredited mediators support you across every aspect of separation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <div className="p-6 rounded-xl border border-stone-200 bg-stone-50/50 hover:bg-stone-50 transition-colors space-y-3">
              <div className="text-teal-800 font-semibold flex items-center gap-2">
                <Heart className="w-5 h-5" />
                <h3 className="text-base font-serif font-bold text-slate-900">Children's Living Arrangements</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Determining where children live, weekly schedules, school holidays, birthdays, special occasions, and handover arrangements.
              </p>
              <ul className="text-xs text-slate-500 space-y-1.5 pt-1">
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-700" /> Holiday & weekend rotations</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-700" /> Schooling & extracurricular choices</li>
              </ul>
            </div>

            <div className="p-6 rounded-xl border border-stone-200 bg-stone-50/50 hover:bg-stone-50 transition-colors space-y-3">
              <div className="text-teal-800 font-semibold flex items-center gap-2">
                <HomeIcon className="w-5 h-5" />
                <h3 className="text-base font-serif font-bold text-slate-900">The Family Home & Property</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Constructive plans for buying out equity, selling property, re-housing both parties, and managing tenancy or mortgage transfers.
              </p>
              <ul className="text-xs text-slate-500 space-y-1.5 pt-1">
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-700" /> Property valuation & equity sharing</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-700" /> Sustainable re-housing plans</li>
              </ul>
            </div>

            <div className="p-6 rounded-xl border border-stone-200 bg-stone-50/50 hover:bg-stone-50 transition-colors space-y-3">
              <div className="text-teal-800 font-semibold flex items-center gap-2">
                <Coins className="w-5 h-5" />
                <h3 className="text-base font-serif font-bold text-slate-900">Financial Support & Maintenance</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Establishing clear child maintenance contributions, spousal support terms, and sharing of debts or shared liabilities.
              </p>
              <ul className="text-xs text-slate-500 space-y-1.5 pt-1">
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-700" /> Transparent financial disclosure</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-700" /> Living expense budgets</li>
              </ul>
            </div>

            <div className="p-6 rounded-xl border border-stone-200 bg-stone-50/50 hover:bg-stone-50 transition-colors space-y-3">
              <div className="text-teal-800 font-semibold flex items-center gap-2">
                <FileText className="w-5 h-5" />
                <h3 className="text-base font-serif font-bold text-slate-900">Pensions in Divorce</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Understanding pension values (Cash Equivalent Transfer Values) and discussing fair pension sharing or offsetting options.
              </p>
              <a href={LINKS.pensions} className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800 hover:underline pt-1">
                Read guide on Pensions in Divorce <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="p-6 rounded-xl border border-stone-200 bg-stone-50/50 hover:bg-stone-50 transition-colors space-y-3">
              <div className="text-teal-800 font-semibold flex items-center gap-2">
                <Users className="w-5 h-5" />
                <h3 className="text-base font-serif font-bold text-slate-900">Grandparent & Extended Family Contact</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Helping grandparents re-establish regular contact with grandchildren and maintaining extended family stability.
              </p>
              <a href={LINKS.grandparent} className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800 hover:underline pt-1">
                Grandparent Access details <ArrowRight className="w-3 h-3" />
              </a>
            </div>

            <div className="p-6 rounded-xl border border-stone-200 bg-stone-50/50 hover:bg-stone-50 transition-colors space-y-3">
              <div className="text-teal-800 font-semibold flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                <h3 className="text-base font-serif font-bold text-slate-900">Communication & Future Boundaries</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Setting clear communication protocols, introducing new partners, and agreeing how to resolve future differences smoothly.
              </p>
              <ul className="text-xs text-slate-500 space-y-1.5 pt-1">
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-700" /> Respectful messaging channels</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-700" /> Review checkpoints</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: THE BARKER MEDIATION APPROACH */}
      <section id="approach-section" className="py-14 sm:py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-widest font-semibold text-teal-400">
                Our Professional Standards
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white tracking-tight leading-tight">
                The Barker Mediation Approach: Structured, Empathetic, and Neutral
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                We blend professional family mediation expertise with genuine human empathy. Our priority is creating an environment where complex feelings and practical dilemmas can be addressed calmly.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-300 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Equal Voice and Safe Space</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">Both participants have balanced space to speak without being interrupted or pressured into agreements.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-300 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Complete Confidentiality</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">Discussions remain private and cannot be used against either party in future legal proceedings.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-300 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Accredited and Legally In-Tune</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">Our documentation is structured so solicitors can efficiently convert your proposals into formal court orders.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <a
                  id="approach-contact-button"
                  href={LINKS.contact}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-semibold text-sm transition-colors"
                >
                  <span>Speak with our team</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-xl space-y-2">
                  <Scale className="w-6 h-6 text-teal-400" />
                  <h3 className="font-serif font-bold text-white text-base">Impartial Facilitation</h3>
                  <p className="text-xs text-slate-300">Strictly neutral guidance ensuring fair play without taking sides.</p>
                </div>
                <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-xl space-y-2">
                  <Heart className="w-6 h-6 text-teal-400" />
                  <h3 className="font-serif font-bold text-white text-base">Children's Best Interests</h3>
                  <p className="text-xs text-slate-300">Keeping children’s happiness, safety, and security central to every agreement.</p>
                </div>
                <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-xl space-y-2">
                  <Lock className="w-6 h-6 text-teal-400" />
                  <h3 className="font-serif font-bold text-white text-base">Private & Voluntary</h3>
                  <p className="text-xs text-slate-300">You participate freely and maintain ownership over final agreements.</p>
                </div>
                <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-xl space-y-2">
                  <Coins className="w-6 h-6 text-teal-400" />
                  <h3 className="font-serif font-bold text-white text-base">Transparent Finances</h3>
                  <p className="text-xs text-slate-300">Structured financial disclosure for durable, realistic outcomes.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 6: WHY MEDIATION INSTEAD OF COURT */}
      <section id="mediation-vs-court-section" className="py-14 sm:py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="text-xs uppercase tracking-widest font-semibold text-teal-800">
              Clear Comparison
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-slate-900 tracking-tight">
              Why Mediation Instead of Court
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Family court proceedings are often slow, adversarial, and financially exhausting. Mediation offers a dignified alternative where you decide what is best for your family.
            </p>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[640px] bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-stone-200 bg-stone-100/70">
                    <th className="p-4 sm:p-5 text-xs font-semibold uppercase tracking-wider text-slate-500 w-1/4">Key Consideration</th>
                    <th className="p-4 sm:p-5 text-sm font-serif font-bold text-teal-900 bg-teal-50/60 w-3/8 border-x border-teal-100">
                      Family Mediation (Barker Mediation)
                    </th>
                    <th className="p-4 sm:p-5 text-sm font-serif font-bold text-slate-700 w-3/8">
                      Family Court Proceedings
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-xs sm:text-sm">
                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-slate-900">Decision Maker</td>
                    <td className="p-4 sm:p-5 text-teal-950 bg-teal-50/30 border-x border-teal-100">
                      <strong className="font-semibold text-teal-900">You and your former partner</strong> agree on outcomes tailored to your life.
                    </td>
                    <td className="p-4 sm:p-5 text-slate-600">
                      A Judge or Magistrate imposes a binding legal order with limited flexibility.
                    </td>
                  </tr>

                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-slate-900">Typical Timeframe</td>
                    <td className="p-4 sm:p-5 text-teal-950 bg-teal-50/30 border-x border-teal-100">
                      <strong className="font-semibold text-teal-900">Weeks or a few months</strong>, scheduled entirely around your availability.
                    </td>
                    <td className="p-4 sm:p-5 text-slate-600">
                      Often 12 to 18+ months subject to severe court backlogs and adjournments.
                    </td>
                  </tr>

                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-slate-900">Financial Cost</td>
                    <td className="p-4 sm:p-5 text-teal-950 bg-teal-50/30 border-x border-teal-100">
                      <strong className="font-semibold text-teal-900">A fraction of court costs</strong>, shared equally between both parties.
                    </td>
                    <td className="p-4 sm:p-5 text-slate-600">
                      Tens of thousands of pounds in separate solicitor & barrister fees.
                    </td>
                  </tr>

                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-slate-900">Impact on Children</td>
                    <td className="p-4 sm:p-5 text-teal-950 bg-teal-50/30 border-x border-teal-100">
                      <strong className="font-semibold text-teal-900">Protects ongoing co-parenting</strong>, reducing stress and emotional harm.
                    </td>
                    <td className="p-4 sm:p-5 text-slate-600">
                      Adversarial environment frequently deepens resentment and conflict.
                    </td>
                  </tr>

                  <tr>
                    <td className="p-4 sm:p-5 font-semibold text-slate-900">Confidentiality</td>
                    <td className="p-4 sm:p-5 text-teal-950 bg-teal-50/30 border-x border-teal-100">
                      <strong className="font-semibold text-teal-900">Strictly private</strong> and legally privileged (without prejudice).
                    </td>
                    <td className="p-4 sm:p-5 text-slate-600">
                      Formal legal filings, public listings, and stressful cross-examinations.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 text-center">
            <a
              id="court-compare-why-link"
              href={LINKS.whyTry}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-stone-200 hover:bg-stone-300 text-slate-800 text-sm font-semibold transition-colors"
            >
              <span>Explore Why Try Family Mediation</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 7: HOW FAMILY MEDIATION WORKS (5-STEP PROCESS) */}
      <section id="how-mediation-works-section" className="py-14 sm:py-20 bg-white border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="text-xs uppercase tracking-widest font-semibold text-teal-800">
              Clear & Transparent Roadmap
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-slate-900 tracking-tight">
              How Family Mediation Works
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              A straightforward 5-step pathway designed to guide you from initial enquiry to clear, comprehensive proposals.
            </p>
          </div>

          {/* Interactive Step Navigator */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Step Selection List */}
            <div className="lg:col-span-5 space-y-3">
              {steps.map((item, idx) => (
                <button
                  key={item.step}
                  id={`step-tab-${idx}`}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-4 ${
                    activeStep === idx
                      ? 'bg-teal-50/80 border-teal-600 shadow-xs'
                      : 'bg-stone-50 border-stone-200 hover:bg-stone-100/80'
                  }`}
                >
                  <span className={`text-base font-bold font-serif ${activeStep === idx ? 'text-teal-800' : 'text-slate-400'}`}>
                    {item.step}
                  </span>
                  <div className="flex-1">
                    <h3 className={`text-sm font-semibold ${activeStep === idx ? 'text-slate-900' : 'text-slate-700'}`}>
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{item.subtitle}</p>
                  </div>
                  {activeStep === idx && (
                    <span className="text-teal-700 text-xs font-semibold flex items-center">
                      Active
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Step Detail Card */}
            <div className="lg:col-span-7 bg-stone-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <span className="text-xs uppercase tracking-wider text-teal-400 font-semibold">
                    Step {steps[activeStep].step} of 05
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mt-1">
                    {steps[activeStep].title}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-teal-500/20 text-teal-300 flex items-center justify-center font-serif font-bold">
                  {steps[activeStep].step}
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {steps[activeStep].description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="bg-slate-800/80 p-3.5 rounded-lg border border-slate-700">
                    <span className="text-[11px] uppercase tracking-wider text-slate-400 block font-medium">Format / Setting</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-200">{steps[activeStep].format}</span>
                  </div>
                  <div className="bg-slate-800/80 p-3.5 rounded-lg border border-slate-700">
                    <span className="text-[11px] uppercase tracking-wider text-slate-400 block font-medium">Expected Duration</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-200">{steps[activeStep].duration}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-teal-950/60 border border-teal-800/50 flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-semibold text-teal-300 block">Key Objective</span>
                    <span className="text-xs text-slate-300">{steps[activeStep].keyFocus}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-800">
                <span className="text-xs text-slate-400">Ready to start Step 1?</span>
                <a
                  id="step-book-cta"
                  href={LINKS.contact}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold transition-colors"
                >
                  <span>Book Initial MIAM</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 8: CHILDREN FIRST — Child-Focused Mediation */}
      <section id="children-first-section" className="py-14 sm:py-20 bg-stone-100 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-lg border border-stone-300/80 bg-white">
                <img
                  src="https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=1000&q=80"
                  alt="Happy child spending quality time with parent"
                  className="w-full h-80 sm:h-96 object-cover object-center"
                />
                <div className="p-5 bg-white border-t border-stone-200">
                  <div className="flex items-center gap-2 text-teal-800 font-semibold text-xs uppercase tracking-wider mb-1">
                    <Heart className="w-4 h-4 text-teal-700" />
                    <span>Protecting What Matters Most</span>
                  </div>
                  <h4 className="font-serif font-bold text-slate-900 text-base">
                    "Children manage parental separation far better when conflict is resolved calmly."
                  </h4>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="text-xs uppercase tracking-widest font-semibold text-teal-800">
                Child-Focused Mediation
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-slate-900 tracking-tight leading-tight">
                Putting Children First in Every Decision
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                When parents separate, children need reassurance, consistency, and an environment free from parental hostility. Our child-centred mediation process helps both parents build practical co-parenting frameworks that adapt as children grow.
              </p>

              <div className="space-y-3 pt-2">
                <div className="p-3.5 bg-white rounded-lg border border-stone-200 flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">Tailored Parenting Plans</h3>
                    <p className="text-xs text-slate-600">Creating balanced weekly schedules, school routines, and holiday allocations.</p>
                  </div>
                </div>

                <div className="p-3.5 bg-white rounded-lg border border-stone-200 flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">Shielding from Adult Conflict</h3>
                    <p className="text-xs text-slate-600">Establishing clear boundaries so adult disputes never burden the children.</p>
                  </div>
                </div>

                <div className="p-3.5 bg-white rounded-lg border border-stone-200 flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">Preserving Family Relationships</h3>
                    <p className="text-xs text-slate-600">Ensuring children maintain loving bonds with both parents and grandparents.</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  id="children-parenting-plans-link"
                  href={LINKS.parenting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-teal-800 hover:bg-teal-900 text-white text-sm font-semibold transition-colors"
                >
                  <span>Explore Parenting Plans</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 9: FEATURED SERVICES (The 4 Core Services + Pensions Spotlight) */}
      <section id="featured-services-section" className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="text-xs uppercase tracking-widest font-semibold text-teal-800">
              Specialist Services
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-slate-900 tracking-tight">
              Featured Family Mediation Services
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Explore our core mediation pathways tailored to help families navigate separation with clarity and respect.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            
            {/* Service 1: Divorce Mediation */}
            <div className="bg-stone-50 rounded-2xl border border-stone-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
              <div className="p-6 sm:p-7 flex-1 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-900 flex items-center justify-center">
                  <Scale className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold text-slate-900">Divorce Mediation</h3>
                  <p className="text-xs font-semibold text-teal-800 uppercase tracking-wider mt-0.5">Amicable Separation</p>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Support through every stage of divorce and dissolution. We help you resolve the practical, financial, and emotional aspects of ending a marriage without contested court battles.
                </p>
                <div className="pt-2">
                  <ul className="text-xs text-slate-600 space-y-1.5">
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-700" /> MIAM certificate for court exemption if needed</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-700" /> Constructive dialogue in a neutral setting</li>
                  </ul>
                </div>
              </div>
              <div className="p-4 sm:px-7 bg-stone-100/80 border-t border-stone-200 flex items-center justify-between">
                <a
                  id="service-link-divorce"
                  href={LINKS.divorce}
                  className="text-sm font-bold text-teal-900 hover:text-teal-700 inline-flex items-center gap-1.5"
                >
                  <span>Learn about Divorce Mediation</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Service 2: Financial Mediation */}
            <div className="bg-stone-50 rounded-2xl border border-stone-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
              <div className="p-6 sm:p-7 flex-1 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-900 flex items-center justify-center">
                  <Coins className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold text-slate-900">Financial Mediation</h3>
                  <p className="text-xs font-semibold text-teal-800 uppercase tracking-wider mt-0.5">Property & Asset Division</p>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Achieve transparent financial disclosure. We work together on the family home, mortgages, savings, liabilities, spousal maintenance, and fair divisions for future security.
                </p>
                <div className="pt-2">
                  <ul className="text-xs text-slate-600 space-y-1.5">
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-700" /> Complete Open Financial Summary (OFS)</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-700" /> Ready for formal Consent Order legalisation</li>
                  </ul>
                </div>
              </div>
              <div className="p-4 sm:px-7 bg-stone-100/80 border-t border-stone-200 flex items-center justify-between">
                <a
                  id="service-link-financial"
                  href={LINKS.financial}
                  className="text-sm font-bold text-teal-900 hover:text-teal-700 inline-flex items-center gap-1.5"
                >
                  <span>Learn about Financial Mediation</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Service 3: Grandparent Access Mediation */}
            <div className="bg-stone-50 rounded-2xl border border-stone-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
              <div className="p-6 sm:p-7 flex-1 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-900 flex items-center justify-center">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold text-slate-900">Grandparent Access Mediation</h3>
                  <p className="text-xs font-semibold text-teal-800 uppercase tracking-wider mt-0.5">Extended Family Bonds</p>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Separation can unintentionally break ties with grandparents. We help rebuild constructive contact, ensuring grandchildren retain their rich extended family support network.
                </p>
                <div className="pt-2">
                  <ul className="text-xs text-slate-600 space-y-1.5">
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-700" /> Non-confrontational communication</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-700" /> Structured contact schedules</li>
                  </ul>
                </div>
              </div>
              <div className="p-4 sm:px-7 bg-stone-100/80 border-t border-stone-200 flex items-center justify-between">
                <a
                  id="service-link-grandparent"
                  href={LINKS.grandparent}
                  className="text-sm font-bold text-teal-900 hover:text-teal-700 inline-flex items-center gap-1.5"
                >
                  <span>Learn about Grandparent Access</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Service 4: Parenting Plans */}
            <div className="bg-stone-50 rounded-2xl border border-stone-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
              <div className="p-6 sm:p-7 flex-1 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-900 flex items-center justify-center">
                  <Heart className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold text-slate-900">Parenting Plans</h3>
                  <p className="text-xs font-semibold text-teal-800 uppercase tracking-wider mt-0.5">Co-Parenting Schedules</p>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  A written, mutually agreed co-parenting agreement covering day-to-day care, school terms, holidays, travel, healthcare, and decision-making for your children.
                </p>
                <div className="pt-2">
                  <ul className="text-xs text-slate-600 space-y-1.5">
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-700" /> Clear guidelines reducing future confusion</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-teal-700" /> Adapts smoothly as children grow</li>
                  </ul>
                </div>
              </div>
              <div className="p-4 sm:px-7 bg-stone-100/80 border-t border-stone-200 flex items-center justify-between">
                <a
                  id="service-link-parenting"
                  href={LINKS.parenting}
                  className="text-sm font-bold text-teal-900 hover:text-teal-700 inline-flex items-center gap-1.5"
                >
                  <span>Learn about Parenting Plans</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Supporting Spotlight Card: Pensions in Divorce */}
          <div className="mt-8 bg-gradient-to-r from-teal-900 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-md">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-800/80 text-teal-200 text-xs font-semibold">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Important Financial Topic</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                  Pensions in Divorce: What You Need to Know
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Pensions are often the most valuable marital asset after the family home, yet they are frequently misunderstood or overlooked during separation. Learn how mediation addresses pension sharing, offsetting, and valuation.
                </p>
              </div>
              <a
                id="spotlight-pensions-link"
                href={LINKS.pensions}
                className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-slate-900 hover:bg-stone-100 font-semibold text-sm transition-colors"
              >
                <span>Read Pensions Guide</span>
                <ArrowRight className="w-4 h-4 text-teal-800" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 10: SHORT FAQ */}
      <section id="faq-section" className="py-14 sm:py-20 bg-stone-50 border-t border-stone-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="text-xs uppercase tracking-widest font-semibold text-teal-800">
              Got Questions?
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Clear, straightforward answers about how UK family mediation works, costs, and court requirements.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  id={`faq-card-${idx}`}
                  className="bg-white rounded-xl border border-stone-200 shadow-xs overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif font-semibold text-slate-900 text-base sm:text-lg">
                      {faq.question}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-stone-100 text-slate-600 flex items-center justify-center shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 sm:px-6 text-sm text-slate-600 leading-relaxed border-t border-stone-100 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Link to Full FAQ Page */}
          <div className="mt-10 text-center space-y-3">
            <p className="text-xs sm:text-sm text-slate-500">
              Have a specific question not listed here?
            </p>
            <a
              id="full-faqs-link"
              href={LINKS.faqs}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-stone-200 hover:bg-stone-300 text-slate-900 font-semibold text-sm transition-colors"
            >
              <HelpCircle className="w-4 h-4 text-teal-800" />
              <span>View Our Full Family Mediation FAQs</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 11: FINAL CTA */}
      <section id="final-cta-section" className="py-16 sm:py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#2dd4bf_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-950/80 border border-teal-700/60 text-teal-300 text-xs font-semibold">
            <Shield className="w-3.5 h-3.5" />
            <span>Confidential • Independent • UK-Wide</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
            Take the First Constructive Step Towards Resolution
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Reach out today to discuss your family’s situation in complete confidence. Our accredited mediation team is here to help you resolve disputes without courtroom stress.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              id="final-cta-contact"
              href={LINKS.contact}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-base shadow-lg hover:shadow-teal-900/40 transition-all text-center"
            >
              <span>Contact Us Today</span>
              <ArrowRight className="w-5 h-5" />
            </a>

            <a
              id="final-cta-phone"
              href={PHONE_HREF}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold text-base transition-colors text-center"
            >
              <Phone className="w-5 h-5 text-teal-400" />
              <span>Call {PHONE_NUMBER}</span>
            </a>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <a href={LINKS.whyTry} className="hover:text-teal-300 underline underline-offset-2">Why Try Family Mediation</a>
            <span>•</span>
            <a href={LINKS.faqs} className="hover:text-teal-300 underline underline-offset-2">Read Full FAQs</a>
            <span>•</span>
            <a href={LINKS.about} className="hover:text-teal-300 underline underline-offset-2">About Barker Mediation</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="site-footer" className="bg-slate-950 text-slate-400 text-xs sm:text-sm py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            
            {/* Column 1: Brand & Contact Info */}
            <div className="lg:col-span-2 space-y-4">
              <a href={LINKS.home} className="inline-block">
                <img
                  src={LOGO_URL}
                  alt="Barker Mediation Services"
                  className="h-12 w-auto object-contain brightness-110"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </a>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                Barker Mediation Services provides independent, accredited family mediation across the UK. Dedicated to helping parents and couples reach practical, child-focused agreements without court intervention.
              </p>
              <div className="pt-1">
                <div className="text-slate-300 font-semibold text-sm">Direct Telephone Consultation:</div>
                <a
                  id="footer-phone-number"
                  href={PHONE_HREF}
                  className="text-base font-bold text-teal-400 hover:text-teal-300 transition-colors inline-flex items-center gap-2 mt-1"
                >
                  <Phone className="w-4 h-4" />
                  <span>{PHONE_NUMBER}</span>
                </a>
              </div>
            </div>

            {/* Column 2: Navigation Links */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Main Pages</h4>
              <ul className="space-y-2 text-xs">
                <li><a id="footer-nav-home" href={LINKS.home} className="hover:text-white transition-colors">Home</a></li>
                <li><a id="footer-nav-about" href={LINKS.about} className="hover:text-white transition-colors">About Us</a></li>
                <li><a id="footer-nav-why-try" href={LINKS.whyTry} className="hover:text-white transition-colors">Why Try Family Mediation</a></li>
                <li><a id="footer-nav-faqs" href={LINKS.faqs} className="hover:text-white transition-colors">FAQs</a></li>
                <li><a id="footer-nav-contact" href={LINKS.contact} className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>

            {/* Column 3: Services (Only the 4 requested) */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Mediation Services</h4>
              <ul className="space-y-2 text-xs">
                <li><a id="footer-service-divorce" href={LINKS.divorce} className="hover:text-white transition-colors">Divorce Mediation</a></li>
                <li><a id="footer-service-financial" href={LINKS.financial} className="hover:text-white transition-colors">Financial Mediation</a></li>
                <li><a id="footer-service-grandparent" href={LINKS.grandparent} className="hover:text-white transition-colors">Grandparent Access Mediation</a></li>
                <li><a id="footer-service-parenting" href={LINKS.parenting} className="hover:text-white transition-colors">Parenting Plans</a></li>
              </ul>
            </div>

            {/* Column 4: Supporting Topics */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Useful Resources</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a id="footer-resource-pensions" href={LINKS.pensions} className="hover:text-white transition-colors flex items-center gap-1">
                    <span>Pensions in Divorce</span>
                    <ExternalLink className="w-3 h-3 text-slate-500" />
                  </a>
                </li>
                <li>
                  <a id="footer-resource-miam" href={LINKS.faqs} className="hover:text-white transition-colors">
                    MIAM Requirements
                  </a>
                </li>
                <li>
                  <a id="footer-resource-court-alt" href={LINKS.whyTry} className="hover:text-white transition-colors">
                    Court Alternative Guide
                  </a>
                </li>
              </ul>
            </div>

          </div>

          <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} Barker Mediation Services. All rights reserved.</p>
            <p className="text-slate-500 text-center sm:text-right">
              UK Family Mediation Services • Impartial, Accredited & Confidential
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}
