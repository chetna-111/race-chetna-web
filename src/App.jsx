import React, { useState } from "react";
import { content } from "./data/content";

function HomeIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5" />
    </svg>
  );
}

function MenuIcon({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function CloseIcon({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function ArrowRightIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function WhatsAppIcon({ className = "w-7 h-7" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .1 5.37.1 11.96c0 2.1.55 4.16 1.6 5.97L0 24l6.24-1.64a11.9 11.9 0 0 0 5.82 1.48h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.2-1.25-6.2-3.51-8.4zm-8.46 18.34h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.22-3.7.97.99-3.6-.24-.37a9.89 9.89 0 0 1-1.52-5.26C2.18 6.46 6.62 2.02 12.06 2.02c2.64 0 5.12 1.03 6.98 2.9a9.82 9.82 0 0 1 2.9 6.98c0 5.45-4.44 9.92-9.88 9.92zm5.44-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35z" />
    </svg>
  );
}

export default function App() {
  const [lang, setLang] = useState("en");
  const [page, setPage] = useState("home");
  const [selectedModelId, setSelectedModelId] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openPhase, setOpenPhase] = useState("phase1");
  const [formState, setFormState] = useState({
    name: "",
    location: "",
    contact: "",
    startWith: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const t = content[lang];
  const fontClass =
    lang === "hi"
      ? "font-['Noto_Sans_Devanagari',sans-serif]"
      : "font-['Plus_Jakarta_Sans','Inter',sans-serif]";

  const navigate = (target, modelId = null) => {
    setPage(target);
    setSelectedModelId(modelId);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setFormState({ name: "", location: "", contact: "", startWith: "" });
  };

  const selectedModel = t.modelsPage.models.find((m) => m.id === selectedModelId);

  return (
    <div className={`min-h-screen bg-[#FAFAF7] text-[#222826] ${fontClass} flex flex-col`}>
      {/* 3-Line Identity Top Strip (Race Chetna Foundation ONLY) */}
      <div className="bg-[#1E4D3B] text-center py-2.5 px-4 border-b-2 border-[#C86D3B]">
        <div className="text-lg sm:text-xl font-bold text-white leading-tight tracking-wide">
          {t.topStrip.line1}
        </div>
        <div className="text-sm font-medium text-[#D6DFD9] leading-snug mt-0.5">
          {t.topStrip.line2}
        </div>
        <div className="text-xs text-[#F0EAE0]/90 leading-snug mt-0.5">
          {t.topStrip.line3}
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-[#FAFAF7]/95 backdrop-blur border-b border-[#D6DFD9]">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          {/* Left: Circular Home Button + Nagrik Chetna Dal Heading */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => navigate("home")}
              aria-label="Home"
              className="w-10 h-10 rounded-full bg-[#C86D3B] text-white flex items-center justify-center shrink-0 shadow-sm hover:bg-[#b55f30] transition cursor-pointer"
            >
              <HomeIcon className="w-5 h-5" />
            </button>
            <div className="min-w-0 cursor-pointer" onClick={() => navigate("home")}>
              <div className="font-bold text-[#1E4D3B] text-sm sm:text-base leading-tight truncate">
                {t.brand.name}
              </div>
              <div className="text-[11px] font-semibold text-[#C86D3B] leading-tight">
                {t.brand.sub}
              </div>
            </div>
          </div>

          {/* Right: Language Toggle + Menu Button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setLang(lang === "en" ? "hi" : "en")}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#C86D3B]/40 bg-[#F0F4F1] text-[#C86D3B] hover:bg-[#C86D3B] hover:text-white transition cursor-pointer"
            >
              {lang === "en" ? "हिन्दी" : "EN"}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle Menu"
              className="w-10 h-10 rounded-xl border border-[#D6DFD9] bg-white text-[#1E4D3B] flex items-center justify-center hover:border-[#C86D3B] hover:text-[#C86D3B] transition cursor-pointer"
            >
              {menuOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Right Top Dropdown Menu */}
        {menuOpen && (
          <div className="bg-white border-t border-[#D6DFD9] shadow-lg">
            <nav className="max-w-4xl mx-auto px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {[
                { id: "home", label: t.nav.home },
                { id: "ncdShg", label: t.nav.ncdShg },
                { id: "ledger", label: t.nav.ledger, highlight: true },
                { id: "models", label: t.nav.models },
                { id: "startGroup", label: t.nav.startGroup },
                { id: "checklist", label: t.nav.checklist },
                { id: "about", label: t.nav.about },
                { id: "contact", label: t.nav.contact },
                { id: "terms", label: t.nav.terms },
                { id: "disclaimer", label: t.nav.disclaimer },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`text-left px-4 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer ${
                    page === item.id
                      ? "bg-[#1E4D3B] text-white"
                      : item.highlight
                      ? "bg-[#C86D3B]/10 text-[#C86D3B] border border-[#C86D3B]/40 font-semibold hover:bg-[#C86D3B] hover:text-white"
                      : "text-[#222826] hover:bg-[#F0F4F1]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 pt-6 pb-28">
        {/* ================= HOME PAGE ================= */}
        {page === "home" && (
          <div className="space-y-8">
            {/* Hero Section */}
            <section className="text-center sm:text-left pt-2">
              <div className="inline-block px-3.5 py-1 rounded-full bg-[#C86D3B]/12 border border-[#C86D3B]/35 text-[#C86D3B] text-[11px] font-bold tracking-wider uppercase mb-3">
                {t.brand.tagline}
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E4D3B] tracking-tight">
                {t.brand.name}
              </h1>
              <p className="text-sm font-semibold text-[#C86D3B] mt-1">
                {t.brand.sub}
              </p>
              <p className="text-lg sm:text-xl font-semibold text-[#222826] mt-3">
                {t.brand.homeSubheading}
              </p>
              <p className="text-[15px] sm:text-base leading-[1.65] text-[#222826]/90 mt-3 max-w-3xl">
                {t.home.heroIntro}
              </p>
            </section>

            {/* 1. NEW BOX: Know More About NCD */}
            <button
              onClick={() => navigate("ncdShg")}
              className="w-full text-left bg-[#F0F4F1] hover:bg-[#e6ede8] border border-[#D6DFD9] border-l-4 border-l-[#C86D3B] rounded-xl p-5 sm:p-6 shadow-sm transition group cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#C86D3B] text-white text-[11px] font-semibold mb-2">
                    {t.home.knowMoreBox.badge}
                  </span>
                  <h2 className="text-xl font-bold text-[#1E4D3B]">
                    {t.home.knowMoreBox.title}
                  </h2>
                  <p className="text-[15px] leading-[1.6] text-[#222826]/85 mt-1">
                    {t.home.knowMoreBox.subtitle}
                  </p>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#C86D3B] text-white flex items-center justify-center shrink-0 mt-1 group-hover:translate-x-1 transition shadow-sm">
                  <ArrowRightIcon />
                </span>
              </div>
            </button>

            {/* 2. The 3-Step Chetna Formula */}
            <section>
              <h2 className="text-2xl font-bold text-[#1E4D3B] mb-4">
                {t.home.formulaTitle}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {t.home.formulaSteps.map((s) => (
                  <div
                    key={s.step}
                    className="bg-white border border-[#D6DFD9] border-t-4 border-t-[#C86D3B] rounded-xl p-5 shadow-sm"
                  >
                    <div className="text-2xl font-extrabold text-[#C86D3B] mb-2">
                      {s.step}
                    </div>
                    <h3 className="text-base font-bold text-[#1E4D3B] mb-1.5">
                      {s.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#222826]/85">
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. Start Your Mohalla Group Box */}
            <button
              onClick={() => navigate("startGroup")}
              className="w-full text-left bg-[#1E4D3B] hover:bg-[#173d2f] text-white rounded-xl p-6 shadow-md border-b-4 border-b-[#C86D3B] transition group cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#C86D3B] text-white text-[11px] font-semibold mb-2">
                    {t.home.startGroupBox.badge}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold">
                    {t.home.startGroupBox.title}
                  </h2>
                  <p className="text-[15px] leading-[1.6] text-[#D6DFD9] mt-1.5">
                    {t.home.startGroupBox.subtitle}
                  </p>
                </div>
                <span className="w-10 h-10 rounded-full bg-[#C86D3B] text-white flex items-center justify-center shrink-0 mt-1 group-hover:translate-x-1 transition shadow-sm">
                  <ArrowRightIcon />
                </span>
              </div>
            </button>

            {/* 4. Bottom Action Buttons: Explore The Commandos & SHG Guide & Rules */}
            <section className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => navigate("models", "commandos")}
                className="w-full px-5 py-3.5 rounded-xl bg-[#C86D3B] hover:bg-[#b55f30] text-white font-semibold text-sm sm:text-base shadow-sm flex items-center justify-center gap-2 transition cursor-pointer"
              >
                {t.home.bottomButtons.commandos}
                <ArrowRightIcon />
              </button>
              <button
                onClick={() => navigate("ncdShg")}
                className="w-full px-5 py-3.5 rounded-xl bg-[#F0F4F1] hover:bg-[#e6ede8] text-[#1E4D3B] border-2 border-[#C86D3B]/40 font-semibold text-sm sm:text-base shadow-sm flex items-center justify-center gap-2 transition cursor-pointer"
              >
                {t.home.bottomButtons.shgGuide}
                <ArrowRightIcon />
              </button>
            </section>
          </div>
        )}

        {/* ================= NCD SHG PAGE ================= */}
        {page === "ncdShg" && (
          <div className="space-y-6">
            <div className="inline-block px-3 py-1 rounded-full bg-[#C86D3B]/12 border border-[#C86D3B]/35 text-[#C86D3B] text-[11px] font-bold tracking-wider uppercase">
              {t.ncdShgPage.tagline}
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-[#1E4D3B]">
                {t.ncdShgPage.title}
              </h1>
              <p className="text-lg font-semibold text-[#C86D3B] mt-1.5">
                {t.ncdShgPage.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {t.ncdShgPage.principles.map((p) => (
                <span
                  key={p}
                  className="px-3 py-1 rounded-full bg-[#F0F4F1] border border-[#C86D3B]/35 text-[#1E4D3B] text-xs font-semibold"
                >
                  {p}
                </span>
              ))}
            </div>

            <div className="bg-white border border-[#D6DFD9] border-l-4 border-l-[#C86D3B] rounded-xl p-6 shadow-sm space-y-4">
              {t.ncdShgPage.paragraphs.map((para, idx) => (
                <p key={idx} className="text-[15.5px] leading-[1.7] text-[#222826]">
                  {para}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => navigate("ledger")}
                className="px-5 py-3.5 rounded-xl bg-[#C86D3B] hover:bg-[#b55f30] text-white font-semibold text-sm flex items-center justify-center gap-2 transition cursor-pointer shadow-sm"
              >
                {t.ncdShgPage.ctaLedger}
                <ArrowRightIcon />
              </button>
              <button
                onClick={() => navigate("startGroup")}
                className="px-5 py-3.5 rounded-xl bg-[#1E4D3B] hover:bg-[#173d2f] text-white font-semibold text-sm flex items-center justify-center gap-2 transition cursor-pointer shadow-sm"
              >
                {t.ncdShgPage.ctaStart}
                <ArrowRightIcon />
              </button>
            </div>
          </div>
        )}

        {/* ================= NON-MONEY HELP LEDGER PAGE ================= */}
        {page === "ledger" && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-extrabold text-[#1E4D3B]">
                {t.ledgerPage.title}
              </h1>
              <p className="text-lg font-semibold text-[#C86D3B] mt-1.5">
                {t.ledgerPage.subtitle}
              </p>
            </div>

            <div className="bg-[#C86D3B]/10 border border-[#C86D3B]/35 border-l-4 border-l-[#C86D3B] rounded-xl p-5 italic text-[#1E4D3B] font-medium text-[15.5px] leading-[1.6]">
              {t.ledgerPage.intro}
            </div>

            <div className="bg-white border border-[#D6DFD9] rounded-xl p-6 shadow-sm space-y-4">
              {t.ledgerPage.paragraphs.map((para, idx) => (
                <p key={idx} className="text-[15.5px] leading-[1.7] text-[#222826]">
                  {para}
                </p>
              ))}
            </div>

            <div className="bg-[#F0F4F1] border border-[#D6DFD9] rounded-xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-[#C86D3B] mb-3">
                {t.ledgerPage.examplesTitle}
              </h2>
              <ul className="space-y-2.5 list-disc pl-5 text-[15px] leading-[1.6] text-[#222826]">
                {t.ledgerPage.examples.map((ex, i) => (
                  <li key={i}>{ex}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* ================= START YOUR MOHALLA GROUP PAGE ================= */}
        {page === "startGroup" && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-extrabold text-[#1E4D3B]">
                {t.startGroupPage.title}
              </h1>
              <p className="text-[15.5px] leading-[1.6] text-[#222826]/85 mt-1.5">
                {t.startGroupPage.subtitle}
              </p>
            </div>

            <div className="bg-[#F0F4F1] border border-[#D6DFD9] border-l-4 border-l-[#1E4D3B] rounded-xl p-5 shadow-sm">
              <h2 className="text-lg font-bold text-[#1E4D3B] mb-3">
                {t.startGroupPage.whatToDoTitle}
              </h2>
              <ul className="space-y-2 list-disc pl-5 text-[15px] leading-[1.6]">
                {t.startGroupPage.whatToDo.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#D6DFD9] border-l-4 border-l-[#C86D3B] rounded-xl p-5 shadow-sm">
              <h2 className="text-lg font-bold text-[#C86D3B] mb-3">
                {t.startGroupPage.howToDoTitle}
              </h2>
              <ul className="space-y-2 list-disc pl-5 text-[15px] leading-[1.6]">
                {t.startGroupPage.howToDo.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#C86D3B]/45 rounded-xl p-5 shadow-sm">
              <h2 className="text-lg font-bold text-[#C86D3B] mb-3">
                {t.startGroupPage.whatNotToDoTitle}
              </h2>
              <ul className="space-y-2 list-disc pl-5 text-[15px] leading-[1.6]">
                {t.startGroupPage.whatNotToDo.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Dedicated Box linking to the separate SHG Practical Checklist page */}
            <button
              onClick={() => navigate("checklist")}
              className="w-full text-left bg-[#C86D3B] hover:bg-[#b55f30] text-white rounded-xl p-6 shadow-md transition group cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#1E4D3B] text-white text-[11px] font-semibold mb-2">
                    {t.startGroupPage.checklistBox.badge}
                  </span>
                  <h2 className="text-xl font-bold">
                    {t.startGroupPage.checklistBox.title}
                  </h2>
                  <p className="text-[15px] leading-[1.6] text-white/90 mt-1">
                    {t.startGroupPage.checklistBox.subtitle}
                  </p>
                </div>
                <span className="w-9 h-9 rounded-full bg-white/20 text-white flex items-center justify-center shrink-0 mt-1 group-hover:translate-x-1 transition">
                  <ArrowRightIcon />
                </span>
              </div>
            </button>
          </div>
        )}

        {/* ================= SHG PRACTICAL CHECKLIST PAGE ================= */}
        {page === "checklist" && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-extrabold text-[#1E4D3B]">
                {t.checklistPage.title}
              </h1>
              <p className="text-[15.5px] leading-[1.6] text-[#222826]/85 mt-1.5">
                {t.checklistPage.subtitle}
              </p>
            </div>

            <div className="space-y-3">
              {t.checklistPage.phases.map((phase) => {
                const isOpen = openPhase === phase.id;
                return (
                  <div
                    key={phase.id}
                    className={`bg-white border rounded-xl overflow-hidden shadow-sm transition ${
                      isOpen ? "border-[#C86D3B]" : "border-[#D6DFD9]"
                    }`}
                  >
                    <button
                      onClick={() => setOpenPhase(isOpen ? null : phase.id)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 bg-[#F0F4F1] hover:bg-[#e6ede8] transition cursor-pointer"
                    >
                      <span className="font-bold text-[#1E4D3B] text-base">
                        {phase.title}
                      </span>
                      <span className="w-7 h-7 rounded-full bg-[#C86D3B] text-white flex items-center justify-center font-bold text-base shrink-0">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="p-5 border-t border-[#D6DFD9]">
                        <ul className="space-y-2.5 list-disc pl-5 text-[15px] leading-[1.6]">
                          {phase.items.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= WORKING MODELS PAGE ================= */}
        {page === "models" && !selectedModel && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-extrabold text-[#1E4D3B]">
                {t.modelsPage.title}
              </h1>
              <p className="text-[15.5px] leading-[1.6] text-[#222826]/85 mt-1.5">
                {t.modelsPage.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {t.modelsPage.models.map((model) => (
                <button
                  key={model.id}
                  onClick={() => setSelectedModelId(model.id)}
                  className="text-left bg-[#F0F4F1] hover:bg-[#e6ede8] border border-[#D6DFD9] border-t-4 border-t-[#C86D3B] rounded-xl p-5 shadow-sm transition flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <h2 className="text-xl font-bold text-[#1E4D3B]">
                      {model.title}
                    </h2>
                    <p className="text-[15px] leading-[1.6] text-[#222826]/85 mt-2">
                      {model.shortDesc}
                    </p>
                  </div>
                  <div className="mt-4 text-sm font-bold text-[#C86D3B] flex items-center gap-1.5">
                    {lang === "en" ? "Read full story" : "पूरी कहानी पढ़ें"}
                    <ArrowRightIcon />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ================= SELECTED WORKING MODEL DETAIL ================= */}
        {page === "models" && selectedModel && (
          <div className="space-y-6">
            <button
              onClick={() => setSelectedModelId(null)}
              className="text-sm font-semibold text-[#C86D3B] hover:underline cursor-pointer"
            >
              ← {t.modelsPage.title}
            </button>

            <h1 className="text-3xl font-extrabold text-[#1E4D3B]">
              {selectedModel.title}
            </h1>

            <div className="bg-white border border-[#D6DFD9] rounded-xl p-6 shadow-sm space-y-4">
              {selectedModel.fullStory.map((p, i) => (
                <p key={i} className="text-[15.5px] leading-[1.7]">
                  {p}
                </p>
              ))}
            </div>

            {/* At a Glance bullets */}
            <div className="bg-[#F0F4F1] border border-[#D6DFD9] border-l-4 border-l-[#C86D3B] rounded-xl p-5 shadow-sm">
              <h2 className="text-lg font-bold text-[#1E4D3B] mb-2.5">
                {t.modelsPage.atAGlanceLabel}
              </h2>
              <ul className="space-y-2 list-disc pl-5 text-[15px] leading-[1.6]">
                {selectedModel.atAGlance.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Three Unspoken Rules — ONLY inside The Commandos chapter */}
            {selectedModel.id === "commandos" && selectedModel.unspokenRules && (
              <div className="bg-white border border-[#C86D3B]/45 rounded-xl p-6 shadow-sm space-y-4">
                <h2 className="text-xl font-bold text-[#1E4D3B]">
                  {selectedModel.unspokenRulesTitle}
                </h2>
                <div className="space-y-3">
                  {selectedModel.unspokenRules.map((rule, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-[#F0F4F1] border-l-4 border-l-[#C86D3B]"
                    >
                      <h3 className="font-bold text-[#C86D3B] text-[15px]">
                        {rule.heading}
                      </h3>
                      <p className="text-[15px] leading-[1.6] text-[#222826] mt-1">
                        {rule.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Photo Slots */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {selectedModel.photos.map((caption, idx) => (
                <div
                  key={idx}
                  className="bg-[#F0F4F1] border border-dashed border-[#C86D3B]/50 rounded-xl p-6 text-center"
                >
                  <div className="text-xs font-bold uppercase tracking-wide text-[#C86D3B]">
                    {t.modelsPage.photoSlotLabel} {idx + 1}
                  </div>
                  <div className="text-sm font-medium text-[#1E4D3B] mt-1">
                    {caption}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= ABOUT US PAGE (Race Chetna Foundation) ================= */}
        {page === "about" && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-extrabold text-[#1E4D3B]">
                {t.aboutPage.title}
              </h1>
              <p className="text-sm font-semibold text-[#C86D3B] mt-1">
                {t.aboutPage.subtitle}
              </p>
            </div>

            <div className="bg-[#F0F4F1] border border-[#D6DFD9] border-l-4 border-l-[#C86D3B] rounded-xl p-5 shadow-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-[#C86D3B]">
                {t.aboutPage.directorsLabel}
              </div>
              <div className="text-lg font-bold text-[#1E4D3B] mt-1">
                {t.aboutPage.directors}
              </div>
            </div>

            <div className="bg-white border border-[#D6DFD9] rounded-xl p-6 shadow-sm space-y-5">
              <div>
                <h2 className="text-lg font-bold text-[#1E4D3B] mb-1.5">
                  {t.aboutPage.originTitle}
                </h2>
                <p className="text-[15.5px] leading-[1.65]">
                  {t.aboutPage.originText}
                </p>
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#1E4D3B] mb-1.5">
                  {t.aboutPage.philosophyTitle}
                </h2>
                <p className="text-[15.5px] leading-[1.65]">
                  {t.aboutPage.philosophyText}
                </p>
              </div>
            </div>

            <div className="bg-[#F0F4F1] border border-[#D6DFD9] rounded-xl p-5 shadow-sm">
              <h2 className="text-lg font-bold text-[#1E4D3B] mb-2.5">
                {t.aboutPage.atAGlanceTitle}
              </h2>
              <ul className="space-y-2 list-disc pl-5 text-[15px] leading-[1.6]">
                {t.aboutPage.atAGlance.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* ================= CONTACT US PAGE ================= */}
        {page === "contact" && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-extrabold text-[#1E4D3B]">
                {t.contactPage.title}
              </h1>
              <p className="text-[15.5px] leading-[1.6] text-[#222826]/85 mt-1.5">
                {t.contactPage.subtitle}
              </p>
            </div>

            {formSubmitted ? (
              <div className="bg-[#F0F4F1] border border-[#C86D3B]/40 rounded-xl p-6 text-[#1E4D3B] font-medium">
                {t.contactPage.form.successMsg}
              </div>
            ) : (
              <form
                onSubmit={handleFormSubmit}
                className="bg-white border border-[#D6DFD9] rounded-xl p-6 shadow-sm space-y-4"
              >
                <div>
                  <label className="block text-sm font-semibold text-[#1E4D3B] mb-1">
                    {t.contactPage.form.name}
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D6DFD9] bg-[#FAFAF7] focus:outline-none focus:border-[#C86D3B]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1E4D3B] mb-1">
                    {t.contactPage.form.location}
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.location}
                    onChange={(e) => setFormState({ ...formState, location: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D6DFD9] bg-[#FAFAF7] focus:outline-none focus:border-[#C86D3B]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1E4D3B] mb-1">
                    {t.contactPage.form.contact}
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.contact}
                    onChange={(e) => setFormState({ ...formState, contact: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D6DFD9] bg-[#FAFAF7] focus:outline-none focus:border-[#C86D3B]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1E4D3B] mb-1">
                    {t.contactPage.form.startWith}
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder={t.contactPage.form.placeholderStart}
                    value={formState.startWith}
                    onChange={(e) => setFormState({ ...formState, startWith: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D6DFD9] bg-[#FAFAF7] focus:outline-none focus:border-[#C86D3B]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#C86D3B] hover:bg-[#b55f30] text-white font-semibold transition cursor-pointer shadow-sm"
                >
                  {t.contactPage.form.submit}
                </button>
              </form>
            )}

            {/* WhatsApp Placeholder Card */}
            <div className="bg-[#F0F4F1] border border-[#D6DFD9] rounded-xl p-5 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0">
                <WhatsAppIcon />
              </div>
              <div>
                <h2 className="font-bold text-[#1E4D3B] text-base">
                  {t.contactPage.whatsappTitle}
                </h2>
                <p className="text-sm text-[#222826]/85 mt-1 leading-relaxed">
                  {t.contactPage.whatsappNote}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ================= TERMS & CONDITIONS PAGE ================= */}
        {page === "terms" && (
          <div className="space-y-6">
            <h1 className="text-3xl font-extrabold text-[#1E4D3B]">
              {t.termsPage.title}
            </h1>
            <div className="bg-white border border-[#D6DFD9] rounded-xl p-6 shadow-sm space-y-5">
              {t.termsPage.sections.map((sec, i) => (
                <div key={i}>
                  <h2 className="text-lg font-bold text-[#1E4D3B] mb-1.5">
                    {sec.heading}
                  </h2>
                  <p className="text-[15.5px] leading-[1.65] text-[#222826]">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= DISCLAIMER PAGE ================= */}
        {page === "disclaimer" && (
          <div className="space-y-6">
            <h1 className="text-3xl font-extrabold text-[#1E4D3B]">
              {t.disclaimerPage.title}
            </h1>
            <div className="bg-[#F0F4F1] border border-[#C86D3B]/35 border-l-4 border-l-[#C86D3B] rounded-xl p-6 shadow-sm">
              <ul className="space-y-3 list-disc pl-5 text-[15.5px] leading-[1.65] text-[#222826]">
                {t.disclaimerPage.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </main>

      {/* Clean 1-Line Footer */}
      <footer className="bg-[#1E4D3B] text-[#D6DFD9] text-xs text-center py-3 px-4 mb-16 border-t-2 border-[#C86D3B]">
        {t.footer}
      </footer>

      {/* Floating Bottom Navigation Bar */}
      <nav className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-md bg-white/95 backdrop-blur border border-[#D6DFD9] rounded-2xl shadow-lg p-1.5 grid grid-cols-4 gap-1">
        {[
          { id: "home", label: t.nav.home },
          { id: "models", label: t.nav.models },
          { id: "ncdShg", label: t.nav.ncdShg },
          { id: "about", label: t.nav.about },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => navigate(item.id)}
            className={`py-2 px-1 rounded-xl text-[11px] sm:text-xs font-semibold transition truncate cursor-pointer ${
              page === item.id
                ? "bg-[#C86D3B] text-white shadow-sm"
                : "text-[#222826] hover:bg-[#F0F4F1]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
