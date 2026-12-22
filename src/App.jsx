import React, { useState } from "react";
import { content } from "./data/content";
import {
  Compass,
  Rocket,
  HeartHandshake,
  Menu,
  X,
  ArrowRight,
  ShieldCheck
} from "lucide-react";

export default function App() {
  const [lang, setLang] = useState("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = content[lang];

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1C1C] font-sans pb-24">
      {/* Top Strip: Race Chetna Foundation Identity */}
      <div className="bg-[#1B4332] text-white text-center px-3 py-2 leading-tight">
        <div className="text-[10px] uppercase tracking-wider opacity-85">
          {t.topStrip.welcome}
        </div>
        <div className="text-sm sm:text-base font-bold tracking-wide">
          {t.topStrip.name}
        </div>
        <div className="text-[11px] opacity-90">
          {t.topStrip.type} • {t.topStrip.reg}
        </div>
      </div>

      {/* Header / Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200 px-4 py-2.5 flex items-center justify-between">
        <button
          onClick={() => scrollTo("home")}
          className="flex items-center gap-2.5 text-left"
        >
          <div className="w-9 h-9 rounded-full bg-[#1B4332] text-white flex items-center justify-center font-bold text-sm shrink-0">
            RC
          </div>
          <div className="leading-tight">
            <div className="font-bold text-sm text-[#1B4332]">
              {t.nav.brand}
            </div>
            <div className="text-[11px] text-stone-500">{t.nav.sub}</div>
          </div>
        </button>

        <div className="flex items-center gap-2">
          {/* EN / Hindi Toggle */}
          <div className="flex items-center bg-stone-100 rounded-full p-0.5 border border-stone-200">
            <button
              onClick={() => setLang("en")}
              className={`px-2.5 py-1 text-xs font-semibold rounded-full transition ${
                lang === "en"
                  ? "bg-[#1B4332] text-white"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("hi")}
              className={`px-2.5 py-1 text-xs font-semibold rounded-full transition ${
                lang === "hi"
                  ? "bg-[#1B4332] text-white"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              हिन्दी
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-lg border border-stone-200 text-stone-700"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Dropdown Menu */}
      {menuOpen && (
        <div className="bg-white border-b border-stone-200 px-4 py-3 flex flex-col gap-2 shadow-sm sticky top-[57px] z-30">
          <button
            onClick={() => scrollTo("home")}
            className="text-left py-1.5 text-sm font-medium text-stone-700"
          >
            {t.nav.links.home}
          </button>
          <button
            onClick={() => scrollTo("initiatives")}
            className="text-left py-1.5 text-sm font-medium text-stone-700"
          >
            {t.nav.links.initiatives}
          </button>
          <button
            onClick={() => scrollTo("ledger")}
            className="text-left py-1.5 text-sm font-medium text-stone-700"
          >
            {t.nav.links.ledger}
          </button>
          <button
            onClick={() => scrollTo("pipeline")}
            className="text-left py-1.5 text-sm font-medium text-stone-700"
          >
            {t.nav.links.pipeline}
          </button>
          <button
            onClick={() => scrollTo("about")}
            className="text-left py-1.5 text-sm font-medium text-stone-700"
          >
            {t.nav.links.about}
          </button>
        </div>
      )}

      {/* Main Content Container */}
      <main className="max-w-3xl mx-auto px-4">
        {/* Hero Section (Compact mobile spacing) */}
        <section id="home" className="pt-6 pb-8 text-center">
          <div className="inline-flex items-center gap-1.5 bg-stone-100 border border-stone-200 text-[#1B4332] text-[11px] font-semibold px-3 py-1 rounded-full mb-4">
            <ShieldCheck size={14} className="text-[#C86432]" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#1B4332] leading-snug mb-2">
            {t.hero.title}
          </h1>

          <p className="text-xs sm:text-sm font-semibold text-[#C86432] mb-4">
            {t.hero.sub}
          </p>

          <p className="text-sm sm:text-base text-stone-700 leading-relaxed mb-6">
            {t.hero.desc}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => scrollTo("initiatives")}
              className="bg-[#1B4332] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-sm hover:opacity-95 transition flex items-center justify-center gap-2"
            >
              {t.hero.cta1} <ArrowRight size={16} />
            </button>
            <button
              onClick={() => scrollTo("ledger")}
              className="bg-[#C86432] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-sm hover:opacity-95 transition flex items-center justify-center gap-2"
            >
              {t.hero.cta2} <ArrowRight size={16} />
            </button>
          </div>
        </section>

        {/* Proven Initiatives */}
        <section id="initiatives" className="py-6 border-t border-stone-200">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1B4332] mb-1">
            {t.initiatives.heading}
          </h2>
          <p className="text-sm text-stone-600 mb-5">{t.initiatives.sub}</p>

          <div className="grid gap-4">
            {t.initiatives.items.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm"
              >
                <div className="inline-block text-[10px] font-bold tracking-wide text-[#C86432] bg-orange-50 border border-orange-100 px-2.5 py-1 rounded-full mb-2.5">
                  {item.badge}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#1B4332] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-stone-700 leading-relaxed">
                  {item.desc}
                </p>
                {item.btn && (
                  <button
                    onClick={() => scrollTo("ledger")}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332] hover:text-[#C86432] transition"
                  >
                    {item.btn} <ArrowRight size={15} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Nagrik Chetna Dal Story & Non-Money Help Ledger */}
        <section id="ledger" className="py-6 border-t border-stone-200">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1B4332] mb-2">
            {t.shgStory.heading}
          </h2>
          <div className="bg-[#1B4332] text-white text-[11px] font-semibold px-3 py-2 rounded-xl text-center mb-5">
            {t.shgStory.ruleStrip}
          </div>

          <h3 className="text-lg font-bold text-[#C86432] mb-3">
            {t.shgStory.storyTitle}
          </h3>

          <div className="space-y-4 text-sm sm:text-base text-stone-800 leading-relaxed">
            {t.shgStory.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* 3 Thumb Rules */}
          <div className="mt-8 bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
            <h3 className="text-base sm:text-lg font-bold text-[#1B4332] mb-4">
              {t.shgStory.rulesTitle}
            </h3>
            <div className="space-y-4">
              {t.shgStory.rules.map((r, i) => (
                <div
                  key={i}
                  className="border-l-4 border-[#C86432] pl-3.5 py-0.5"
                >
                  <p className="font-bold text-sm text-[#1B4332] mb-1">
                    {r.quote}
                  </p>
                  <p className="text-sm text-stone-700 leading-relaxed">
                    {r.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Example Card */}
          <div className="mt-5 bg-stone-100 border border-stone-200 rounded-2xl p-4">
            <h4 className="font-bold text-sm text-[#1B4332] mb-1.5">
              {t.shgStory.exampleTitle}
            </h4>
            <p className="text-sm text-stone-700 leading-relaxed">
              {t.shgStory.exampleText}
            </p>
          </div>
        </section>

        {/* Pipeline / Upcoming Initiatives */}
        <section id="pipeline" className="py-6 border-t border-stone-200">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1B4332] mb-1">
            {t.pipeline.heading}
          </h2>
          <p className="text-sm text-stone-600 mb-4">{t.pipeline.sub}</p>

          <div className="grid gap-4">
            {t.pipeline.items.map((item, i) => (
              <div
                key={i}
                className="bg-white border border-dashed border-[#1B4332]/40 rounded-2xl p-5"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-bold text-[#1B4332] bg-emerald-50 px-2.5 py-1 rounded-full">
                    {item.badge}
                  </span>
                  <span className="text-[11px] font-semibold text-[#C86432]">
                    {item.status}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#1B4332] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-stone-700 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* About RCF */}
        <section id="about" className="py-6 border-t border-stone-200">
          <h2 className="text-lg sm:text-xl font-bold text-[#1B4332] mb-2">
            {t.about.heading}
          </h2>
          <p className="text-sm text-stone-700 leading-relaxed">
            {t.about.text}
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-stone-100 border-t border-stone-200 px-4 py-6 mt-4 text-center">
        <div className="max-w-3xl mx-auto space-y-2">
          <p className="text-xs sm:text-sm font-bold text-[#1B4332]">
            {t.footer.ngo}
          </p>
          <p className="text-[11px] sm:text-xs text-stone-600 leading-relaxed">
            {t.footer.note}
          </p>
        </div>
      </footer>

      {/* Floating Bottom Bar */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-[#1C1C1C] text-white rounded-full px-2 py-1.5 shadow-lg flex items-center gap-1">
        <button
          onClick={() => scrollTo("initiatives")}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold hover:bg-white/10 transition"
        >
          <Compass size={15} /> {t.bottomNav.explore}
        </button>
        <button
          onClick={() => scrollTo("ledger")}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C86432] text-xs font-semibold hover:opacity-95 transition"
        >
          <Rocket size={15} /> {t.bottomNav.start}
        </button>
        <button
          onClick={() => scrollTo("pipeline")}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold hover:bg-white/10 transition"
        >
          <HeartHandshake size={15} /> {t.bottomNav.help}
        </button>
      </div>
    </div>
  );
}
