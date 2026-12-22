import React, { useState } from "react";
import {
  Search,
  CheckCircle2,
  ArrowRight,
  Compass,
  Rocket,
  HeartHandshake,
  Printer,
  Menu,
  X,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { content } from "./data/content";

export default function App() {
  const [lang, setLang] = useState("en");
  const [activePage, setActivePage] = useState("home");
  const [selectedModelId, setSelectedModelId] = useState("commandos");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Search & Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  // Non-Money Help Ledger interactive state (client-side preview)
  const [helpedItems, setHelpedItems] = useState({});
  const [toastMsg, setToastMsg] = useState("");

  // Contact form state (client-side preview)
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    contact: "",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const t = content[lang];
  const fontClass = lang === "hi" ? "font-hi" : "font-en";

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3500);
  };

  const navigate = (page, modelId = null) => {
    if (modelId) setSelectedModelId(modelId);
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleHelpClick = (id) => {
    if (helpedItems[id]) return;
    setHelpedItems((prev) => ({ ...prev, [id]: true }));
    showToast(t.ledger.helpedToast);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setFormData({ name: "", location: "", contact: "", message: "" });
  };

  const filteredModels = t.models.filter((m) => {
    const matchesFilter = activeFilter === "all" || m.category === activeFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      m.title.toLowerCase().includes(q) ||
      m.location.toLowerCase().includes(q) ||
      m.summary.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  const selectedModel =
    t.models.find((m) => m.id === selectedModelId) || t.models[0];

  const printChecklist = () => {
    window.print();
  };

  return (
    <div className={`min-h-screen flex flex-col ${fontClass} text-[#222826]`}>
      {/* Top Trust Strip */}
      <div className="no-print bg-[#1E4D3B] text-[#FAFAF7] text-xs py-2 px-4 text-center font-medium tracking-wide">
        {t.brand.trustStrip}
      </div>

      {/* Main Header / Navbar */}
      <header className="no-print sticky top-0 z-40 bg-[#FAFAF7]/95 backdrop-blur border-b border-[#D6DFD9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Logo */}
          <button
            onClick={() => navigate("home")}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="w-9 h-9 rounded-full bg-[#1E4D3B] text-[#FAFAF7] flex items-center justify-center font-bold text-sm shadow-sm">
              RC
            </div>
            <div>
              <div className="text-sm sm:text-base font-bold text-[#1E4D3B] leading-tight">
                {t.brand.sub}
              </div>
              <div className="text-[11px] text-[#5C6661] leading-tight">
                {t.brand.name}
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium">
            {[
              { id: "home", label: t.nav.home },
              { id: "about", label: t.nav.about },
              { id: "models", label: t.nav.models },
              { id: "guide", label: t.nav.guide },
              { id: "contact", label: t.nav.contact },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`transition-colors ${
                  activePage === item.id
                    ? "text-[#1E4D3B] font-semibold border-b-2 border-[#C86D3B] pb-0.5"
                    : "text-[#4A5550] hover:text-[#1E4D3B]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls: Language Toggle + CTA + Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center bg-[#F0F4F1] border border-[#D6DFD9] rounded-full p-0.5 text-xs font-semibold">
              <button
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded-full transition ${
                  lang === "en"
                    ? "bg-[#1E4D3B] text-white"
                    : "text-[#1E4D3B] hover:bg-white/60"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("hi")}
                className={`px-2.5 py-1 rounded-full transition ${
                  lang === "hi"
                    ? "bg-[#1E4D3B] text-white"
                    : "text-[#1E4D3B] hover:bg-white/60"
                }`}
              >
                हिन्दी
              </button>
            </div>

            <button
              onClick={() => navigate("start")}
              className="hidden sm:inline-flex items-center bg-[#C86D3B] hover:bg-[#b55f31] text-white text-xs font-semibold px-4 py-2 rounded-full transition shadow-sm"
            >
              {t.nav.startCta}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg border border-[#D6DFD9] bg-white text-[#1E4D3B]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FAFAF7] border-b border-[#D6DFD9] px-4 py-4 space-y-2 shadow-md">
            {[
              { id: "home", label: t.nav.home },
              { id: "about", label: t.nav.about },
              { id: "models", label: t.nav.models },
              { id: "guide", label: t.nav.guide },
              { id: "contact", label: t.nav.contact },
              { id: "start", label: t.nav.startCta },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
                  activePage === item.id
                    ? "bg-[#F0F4F1] text-[#1E4D3B] font-semibold"
                    : "text-[#3B4440] hover:bg-[#F0F4F1]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 pb-28">
        {/* HOME PAGE */}
        {activePage === "home" && (
          <div className="space-y-16">
            {/* Hero Section */}
            <section className="text-center max-w-3xl mx-auto space-y-5 pt-4">
              <div className="inline-flex items-center gap-2 bg-[#F0F4F1] border border-[#D6DFD9] text-[#1E4D3B] text-[11px] font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                <ShieldCheck size={14} className="text-[#C86D3B]" />
                {t.hero.badge}
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold text-[#1E4D3B] leading-tight">
                {t.hero.title}
              </h1>
              <p className="text-sm font-semibold text-[#C86D3B]">
                {t.hero.subTag}
              </p>
              <p className="text-base sm:text-lg text-[#414B46] leading-relaxed">
                {t.hero.intro}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => navigate("models", "commandos")}
                  className="bg-[#1E4D3B] hover:bg-[#163a2c] text-white font-semibold px-6 py-3 rounded-full text-sm transition shadow-sm"
                >
                  {t.hero.ctaPrimary}
                </button>
                <button
                  onClick={() => navigate("guide")}
                  className="bg-white hover:bg-[#F0F4F1] text-[#1E4D3B] border border-[#D6DFD9] font-semibold px-6 py-3 rounded-full text-sm transition"
                >
                  {t.hero.ctaSecondary}
                </button>
              </div>
            </section>

            {/* Search & Explore Working Models */}
            <section className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-1.5 max-w-2xl">
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#1E4D3B]">
                    {t.searchSection.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#4A5550]">
                    {t.searchSection.subtitle}
                  </p>
                </div>
                <div className="relative w-full md:w-72">
                  <Search
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7671]"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchSection.placeholder}
                    className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-[#D6DFD9] rounded-full focus:outline-none focus:ring-2 focus:ring-[#1E4D3B]/30"
                  />
                </div>
              </div>

              {/* Category Filter Chips */}
              <div className="flex flex-wrap gap-2">
                {t.searchSection.filters.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setActiveFilter(f.id)}
                    className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition ${
                      activeFilter === f.id
                        ? "bg-[#1E4D3B] text-white border-[#1E4D3B]"
                        : "bg-white text-[#3B4440] border-[#D6DFD9] hover:bg-[#F0F4F1]"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Model Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredModels.map((model) => (
                  <article
                    key={model.id}
                    className="bg-white border border-[#D6DFD9] rounded-2xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#C86D3B] bg-[#FFF4EE] border border-[#F2D5C4] px-2.5 py-0.5 rounded-full">
                          {model.num}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1E4D3B] bg-[#F0F4F1] px-2.5 py-0.5 rounded-full">
                          <CheckCircle2 size={12} />
                          {t.searchSection.verifiedBadge}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-[#1E4D3B]">
                          {model.title}
                        </h3>
                        <p className="text-xs text-[#616C67] flex items-center gap-1 mt-0.5">
                          <MapPin size={12} />
                          {model.location}
                        </p>
                      </div>
                      <p className="text-sm text-[#414B46] leading-relaxed">
                        {model.summary}
                      </p>
                    </div>
                    <button
                      onClick={() => navigate("models", model.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C86D3B] hover:text-[#1E4D3B] transition self-start"
                    >
                      {t.searchSection.viewBtn}
                    </button>
                  </article>
                ))}
              </div>
            </section>

            {/* The Chetna Formula */}
            <section className="bg-[#F0F4F1] border border-[#D6DFD9] rounded-3xl p-6 sm:p-10 space-y-6">
              <div className="max-w-2xl space-y-1.5">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1E4D3B]">
                  {t.formula.title}
                </h2>
                <p className="text-sm sm:text-base text-[#4A5550]">
                  {t.formula.subtitle}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {t.formula.steps.map((step) => (
                  <div
                    key={step.num}
                    className="bg-white border border-[#D6DFD9] rounded-2xl p-5 space-y-2.5"
                  >
                    <span className="text-xs font-bold text-[#C86D3B]">
                      STEP {step.num}
                    </span>
                    <h3 className="text-lg font-bold text-[#1E4D3B]">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#414B46] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Non-Money Help Ledger */}
            <section id="ledger" className="space-y-6">
              <div className="max-w-2xl space-y-1.5">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1E4D3B]">
                  {t.ledger.title}
                </h2>
                <p className="text-sm sm:text-base text-[#4A5550] leading-relaxed">
                  {t.ledger.subtitle}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {t.ledger.items.map((item) => {
                  const isHelped = !!helpedItems[item.id];
                  const supportersCount = item.supporters + (isHelped ? 1 : 0);
                  return (
                    <div
                      key={item.id}
                      className="bg-white border border-[#D6DFD9] rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-sm"
                    >
                      <div className="space-y-3">
                        <div>
                          <h3 className="text-lg font-bold text-[#1E4D3B]">
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#616C67]">
                            {item.location}
                          </p>
                        </div>
                        <p className="text-sm text-[#414B46] leading-relaxed">
                          {item.desc}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {item.checklist.map((tag, i) => (
                            <span
                              key={i}
                              className="text-[11px] bg-[#F0F4F1] text-[#1E4D3B] px-2.5 py-1 rounded-full font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-3 pt-2 border-t border-[#E6ECE8]">
                        <div className="flex items-center justify-between text-xs font-semibold text-[#4A5550]">
                          <span>
                            {item.progress}% {t.ledger.readyLabel}
                          </span>
                          <span>
                            {supportersCount} {t.ledger.supportersLabel}
                          </span>
                        </div>
                        <div className="w-full h-2 bg-[#E6ECE8] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#1E4D3B] rounded-full"
                            style={{ width: `${item.progress}%` }}
                          />
                        </div>
                        <button
                          onClick={() => handleHelpClick(item.id)}
                          disabled={isHelped}
                          className={`w-full py-2 rounded-full text-xs font-semibold transition ${
                            isHelped
                              ? "bg-[#F0F4F1] text-[#1E4D3B] cursor-default"
                              : "bg-[#C86D3B] hover:bg-[#b55f31] text-white"
                          }`}
                        >
                          {isHelped ? "✓ " + t.ledger.readyLabel : t.ledger.helpBtn}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ABOUT US PAGE */}
        {activePage === "about" && (
          <div className="max-w-4xl mx-auto space-y-10">
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl font-bold text-[#1E4D3B]">
                {t.about.title}
              </h1>
              {t.about.story.map((para, i) => (
                <p
                  key={i}
                  className="text-base text-[#3B4440] leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="bg-white border border-[#D6DFD9] rounded-2xl p-6 space-y-4 shadow-sm">
              <h2 className="text-xl font-bold text-[#1E4D3B]">
                {t.about.glanceTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {t.about.glance.map((g, i) => (
                  <div
                    key={i}
                    className="bg-[#F0F4F1] rounded-xl p-4 space-y-1"
                  >
                    <div className="text-xs font-bold text-[#C86D3B] uppercase">
                      {g.label}
                    </div>
                    <div className="text-sm font-medium text-[#1E4D3B]">
                      {g.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-[#1E4D3B]">
                {t.about.philosophyTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {t.about.philosophy.map((p, i) => (
                  <div
                    key={i}
                    className="bg-white border border-[#D6DFD9] rounded-2xl p-5 space-y-1.5"
                  >
                    <h3 className="font-bold text-[#1E4D3B]">{p.title}</h3>
                    <p className="text-sm text-[#4A5550] leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* WORKING MODELS PAGE (Narrative Detail View) */}
        {activePage === "models" && (
          <div className="space-y-8">
            <div className="flex flex-wrap gap-2">
              {t.models.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setSelectedModelId(m.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition ${
                    selectedModel.id === m.id
                      ? "bg-[#1E4D3B] text-white border-[#1E4D3B]"
                      : "bg-white text-[#1E4D3B] border-[#D6DFD9] hover:bg-[#F0F4F1]"
                  }`}
                >
                  {m.num}. {m.title}
                </button>
              ))}
            </div>

            <article className="bg-white border border-[#D6DFD9] rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
              <div className="space-y-2 border-b border-[#E6ECE8] pb-5">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C86D3B] uppercase">
                  <Sparkles size={14} />
                  {selectedModel.location}
                </div>
                <h1 className="text-2xl sm:text-4xl font-bold text-[#1E4D3B]">
                  {selectedModel.title}
                </h1>
                <p className="text-sm sm:text-base text-[#525E58] font-medium">
                  {selectedModel.summary}
                </p>
              </div>

              <div className="space-y-4">
                {selectedModel.story.map((para, i) => (
                  <p
                    key={i}
                    className="text-base text-[#2E3632] leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="bg-[#F0F4F1] border border-[#D6DFD9] rounded-2xl p-5 space-y-3">
                <h3 className="text-sm font-bold text-[#1E4D3B] uppercase tracking-wide flex items-center gap-2">
                  <BookOpen size={15} className="text-[#C86D3B]" />
                  {lang === "en" ? "Key Takeaways" : "मुख्य बातें"}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#2E3632]">
                  {selectedModel.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2
                        size={16}
                        className="text-[#1E4D3B] shrink-0 mt-0.5"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        )}

        {/* SHG GUIDE & RULES + PRINTABLE CHECKLIST */}
        {activePage === "guide" && (
          <div className="max-w-4xl mx-auto space-y-10">
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl font-bold text-[#1E4D3B]">
                {t.guide.title}
              </h1>
              <p className="text-base text-[#414B46] leading-relaxed">
                {t.guide.intro}
              </p>
              <button
                onClick={printChecklist}
                className="no-print inline-flex items-center gap-2 bg-[#C86D3B] hover:bg-[#b55f31] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition shadow-sm"
              >
                <Printer size={16} />
                {t.guide.checklistBtn}
              </button>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-[#1E4D3B]">
                {t.guide.stepsTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {t.guide.steps.map((s, i) => (
                  <div
                    key={i}
                    className="bg-white border border-[#D6DFD9] rounded-2xl p-5 space-y-1.5"
                  >
                    <div className="text-xs font-bold text-[#C86D3B]">
                      0{i + 1}
                    </div>
                    <h3 className="font-bold text-[#1E4D3B]">{s.title}</h3>
                    <p className="text-sm text-[#4A5550] leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#D6DFD9] rounded-2xl p-6 space-y-4">
              <h2 className="text-2xl font-bold text-[#1E4D3B]">
                {t.guide.rulesTitle}
              </h2>
              <ul className="space-y-2.5 text-sm sm:text-base text-[#2E3632]">
                {t.guide.rules.map((r, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={18}
                      className="text-[#1E4D3B] shrink-0 mt-0.5"
                    />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Print-Ready 1-Page English SHG Checklist */}
            <section
              id="printable-checklist"
              className="bg-white border-2 border-[#1E4D3B] rounded-2xl p-6 sm:p-8 space-y-4"
            >
              <div className="border-b border-[#D6DFD9] pb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-[#1E4D3B]">
                    Nagrik Chetna Dal — 1-Page SHG Starter Checklist
                  </h2>
                  <p className="text-xs text-[#616C67]">
                    Race Chetna Foundation (Section 8 Civic Initiative) • Non-Political • Local • Transparent
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-[#222826]">
                <div className="space-y-1.5">
                  <div className="font-bold text-[#1E4D3B]">1. First Meeting</div>
                  <p>☐ Gather 3–5 trusted neighbours over tea.</p>
                  <p>☐ Create a simple WhatsApp group (no formal titles).</p>
                  <p>☐ Agree on 100% zero politics & respectful dialogue.</p>
                </div>
                <div className="space-y-1.5">
                  <div className="font-bold text-[#1E4D3B]">2. First Zero-Cost Action</div>
                  <p>☐ Take clear "Before" photos of the problem spot.</p>
                  <p>☐ Do one zero-fund task (cleanup or written civic letter).</p>
                  <p>☐ Keep stamped copies of every submitted application.</p>
                </div>
                <div className="space-y-1.5">
                  <div className="font-bold text-[#1E4D3B]">3. Money & Transparency</div>
                  <p>☐ Never collect advance or open-ended monthly funds.</p>
                  <p>☐ Pool exact material cost only for an agreed task.</p>
                  <p>☐ Hand the physical register to a respected senior resident.</p>
                </div>
                <div className="space-y-1.5">
                  <div className="font-bold text-[#1E4D3B]">4. Non-Money Help</div>
                  <p>☐ Track spare paint, plants, tools & volunteered time.</p>
                  <p>☐ Protect dignity and privacy of every family/vendor.</p>
                  <p>☐ Celebrate milestones together on 26 Jan & 15 Aug.</p>
                </div>
              </div>
              <p className="text-[11px] text-[#5C6661] pt-2 border-t border-[#E6ECE8]">
                Note: This checklist is for independent local self-help groups. Do not use Race Chetna Foundation's name or logo to collect funds.
              </p>
            </section>
          </div>
        )}

        {/* START IN YOUR MOHALLA PAGE */}
        {activePage === "start" && (
          <div className="max-w-3xl mx-auto text-center space-y-6 py-8">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#F0F4F1] border border-[#D6DFD9] flex items-center justify-center text-[#1E4D3B]">
              <Rocket size={26} />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#1E4D3B]">
              {t.startPage.title}
            </h1>
            <p className="text-base sm:text-lg text-[#414B46] leading-relaxed">
              {t.startPage.body}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                onClick={() => navigate("models", "commandos")}
                className="bg-[#1E4D3B] hover:bg-[#163a2c] text-white font-semibold px-6 py-3 rounded-full text-sm transition"
              >
                {t.startPage.btn1}
              </button>
              <button
                onClick={() => navigate("guide")}
                className="bg-[#C86D3B] hover:bg-[#b55f31] text-white font-semibold px-6 py-3 rounded-full text-sm transition"
              >
                {t.startPage.btn2}
              </button>
            </div>
          </div>
        )}

        {/* CONTACT US PAGE */}
        {activePage === "contact" && (
          <div className="max-w-2xl mx-auto space-y-8">
            <div className="space-y-2 text-center">
              <h1 className="text-3xl font-bold text-[#1E4D3B]">
                {t.contact.title}
              </h1>
              <p className="text-sm sm:text-base text-[#4A5550]">
                {t.contact.subtitle}
              </p>
              <div className="inline-flex items-center gap-2 bg-[#F0F4F1] border border-[#D6DFD9] px-4 py-2 rounded-full text-sm font-semibold text-[#1E4D3B]">
                <Mail size={16} className="text-[#C86D3B]" />
                {t.contact.emailLabel}{" "}
                <a
                  href={`mailto:${t.contact.email}`}
                  className="underline hover:text-[#C86D3B]"
                >
                  {t.contact.email}
                </a>
              </div>
            </div>

            {formSubmitted ? (
              <div className="bg-[#F0F4F1] border border-[#1E4D3B] text-[#1E4D3B] rounded-2xl p-6 text-center text-sm font-medium">
                {t.contact.form.success}
              </div>
            ) : (
              <form
                onSubmit={handleFormSubmit}
                className="bg-white border border-[#D6DFD9] rounded-2xl p-6 space-y-4 shadow-sm"
              >
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#1E4D3B]">
                    {t.contact.form.name}
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-2.5 text-sm border border-[#D6DFD9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E4D3B]/30"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#1E4D3B]">
                      {t.contact.form.location}
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.location}
                      onChange={(e) =>
                        setFormData({ ...formData, location: e.target.value })
                      }
                      className="w-full px-4 py-2.5 text-sm border border-[#D6DFD9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E4D3B]/30"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#1E4D3B]">
                      {t.contact.form.contact}
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.contact}
                      onChange={(e) =>
                        setFormData({ ...formData, contact: e.target.value })
                      }
                      className="w-full px-4 py-2.5 text-sm border border-[#D6DFD9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E4D3B]/30"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#1E4D3B]">
                    {t.contact.form.message}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-2.5 text-sm border border-[#D6DFD9] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1E4D3B]/30"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#1E4D3B] hover:bg-[#163a2c] text-white font-semibold py-3 rounded-full text-sm transition"
                >
                  {t.contact.form.submit}
                </button>
              </form>
            )}

            <p className="text-xs text-center text-[#5C6661]">
              {t.contact.disclaimer}
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="no-print bg-[#1E4D3B] text-[#FAFAF7] py-8 px-4 sm:px-6 text-center text-xs space-y-2 pb-24 sm:pb-10">
        <div className="font-semibold text-sm">
          {t.brand.name} • {t.brand.sub}
        </div>
        <p className="text-[#D6DFD9]">{t.footer.identity}</p>
        <p className="text-[#C86D3B] font-semibold">{t.footer.transparency}</p>
        <p className="text-[#B8C6BE] pt-1">
          {t.contact.email} • Section 8 Regn. No. 472700 (MCA)
        </p>
      </footer>

      {/* Floating Pill Bottom Navigation */}
      <div className="no-print fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-[#222826]/95 backdrop-blur text-white px-2 py-1.5 rounded-full shadow-xl border border-white/10 flex items-center gap-1">
        <button
          onClick={() => navigate("home")}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition ${
            activePage === "home"
              ? "bg-[#C86D3B] text-white"
              : "hover:bg-white/10"
          }`}
        >
          <Compass size={15} />
          {t.bottomNav.explore}
        </button>
        <button
          onClick={() => navigate("start")}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition ${
            activePage === "start"
              ? "bg-[#C86D3B] text-white"
              : "hover:bg-white/10"
          }`}
        >
          <Rocket size={15} />
          {t.bottomNav.start}
        </button>
        <button
          onClick={() => {
            navigate("home");
            setTimeout(() => {
              document
                .getElementById("ledger")
                ?.scrollIntoView({ behavior: "smooth" });
            }, 150);
          }}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold hover:bg-white/10 transition"
        >
          <HeartHandshake size={15} />
          {t.bottomNav.help}
        </button>
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="no-print fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#1E4D3B] text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full shadow-lg border border-white/20">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
