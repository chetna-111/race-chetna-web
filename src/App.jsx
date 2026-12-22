import React, { useState, useEffect } from "react";
import { content } from "./data/content";
import {
  Compass,
  Rocket,
  HeartHandshake,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  Home as HomeIcon
} from "lucide-react";

export default function App() {
  const [lang, setLang] = useState("en");
  const [page, setPage] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = content[lang];

  const navigate = (targetPage) => {
    setPage(targetPage);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  const navItems = [
    { id: "home", label: t.nav.links.home },
    { id: "initiatives", label: t.nav.links.initiatives },
    { id: "ledger", label: t.nav.links.ledger },
    { id: "pipeline", label: t.nav.links.pipeline },
    { id: "about", label: t.nav.links.about }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1C1C] font-sans flex flex-col pb-24">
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
          onClick={() => navigate("home")}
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
        <div className="bg-white border-b border-stone-200 px-4 py-3 flex flex-col gap-1 shadow-sm sticky top-[57px] z-30">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition ${
                page === item.id
                  ? "bg-[#1B4332]/10 text-[#1B4332] font-bold"
                  : "text-stone-700 hover:bg-stone-100"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* Main Content Container (Dedicated Page Views) */}
      <main className="max-w-3xl mx-auto px-4 w-full flex-1">
        {/* PAGE 1: HOME */}
        {page === "home" && (
          <section className="pt-6 pb-8 text-center">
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

            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
              <button
                onClick={() => navigate("initiatives")}
                className="bg-[#1B4332] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-sm hover:opacity-95 transition flex items-center justify-center gap-2"
              >
                {t.hero.cta1} <ArrowRight size={16} />
              </button>
              <button
                onClick={() => navigate("ledger")}
                className="bg-[#C86432] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-sm hover:opacity-95 transition flex items-center justify-center gap-2"
              >
                {t.hero.cta2} <ArrowRight size={16} />
              </button>
            </div>

            {/* Quick Navigation Cards on Home */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              <button
                onClick={() => navigate("pipeline")}
                className="bg-white border border-stone-200 rounded-2xl p-4 shadow-sm hover:border-[#1B4332]/40 transition"
              >
                <div className="text-[10px] font-bold text-[#C86432] uppercase mb-1">
                  {t.pipeline.heading}
                </div>
                <div className="text-sm font-bold text-[#1B4332] flex items-center justify-between">
                  <span>{t.pipeline.items[0].title}</span>
                  <ArrowRight size={15} />
                </div>
              </button>
              <button
                onClick={() => navigate("about")}
                className="bg-white border border-stone-200 rounded-2xl p-4 shadow-sm hover:border-[#1B4332]/40 transition"
              >
                <div className="text-[10px] font-bold text-[#1B4332] uppercase mb-1">
                  {t.nav.links.about}
                </div>
                <div className="text-sm font-bold text-[#1B4332] flex items-center justify-between">
                  <span>{t.nav.brand}</span>
                  <ArrowRight size={15} />
                </div>
              </button>
            </div>
          </section>
        )}

        {/* PAGE 2: INITIATIVES */}
        {page === "initiatives" && (
          <section className="pt-6 pb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1B4332] mb-1">
              {t.initiatives.heading}
            </h1>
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
                  <h2 className="text-base sm:text-lg font-bold text-[#1B4332] mb-2">
                    {item.title}
                  </h2>
                  <p className="text-sm text-stone-700 leading-relaxed">
                    {item.desc}
                  </p>
                  {item.btn && (
                    <button
                      onClick={() => navigate("ledger")}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332] hover:text-[#C86432] transition"
                    >
                      {item.btn} <ArrowRight size={15} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PAGE 3: NAGRIK CHETNA DAL / NON-MONEY HELP LEDGER */}
        {page === "ledger" && (
          <section className="pt-6 pb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1B4332] mb-2">
              {t.shgStory.heading}
            </h1>
            <div className="bg-[#1B4332] text-white text-[11px] font-semibold px-3 py-2 rounded-xl text-center mb-5">
              {t.shgStory.ruleStrip}
            </div>

            <h2 className="text-lg font-bold text-[#C86432] mb-3">
              {t.shgStory.storyTitle}
            </h2>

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
        )}

        {/* PAGE 4: PIPELINE */}
        {page === "pipeline" && (
          <section className="pt-6 pb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1B4332] mb-1">
              {t.pipeline.heading}
            </h1>
            <p className="text-sm text-stone-600 mb-5">{t.pipeline.sub}</p>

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
                  <h2 className="text-base font-bold text-[#1B4332] mb-1.5">
                    {item.title}
                  </h2>
                  <p className="text-sm text-stone-700 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PAGE 5: ABOUT RCF */}
        {page === "about" && (
          <section className="pt-6 pb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1B4332] mb-3">
              {t.about.heading}
            </h1>
            <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm">
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                {t.about.text}
              </p>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-stone-100 border-t border-stone-200 px-4 py-6 mt-auto text-center">
        <div className="max-w-3xl mx-auto space-y-2">
          <p className="text-xs sm:text-sm font-bold text-[#1B4332]">
            {t.footer.ngo}
          </p>
          <p className="text-[11px] sm:text-xs text-stone-600 leading-relaxed">
            {t.footer.note}
          </p>
        </div>
      </footer>

      {/* Floating Bottom Bar with Active Highlight */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-[#1C1C1C] text-white rounded-full px-2 py-1.5 shadow-lg flex items-center gap-1">
        <button
          onClick={() => navigate("home")}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition ${
            page === "home" ? "bg-[#C86432] text-white" : "hover:bg-white/10"
          }`}
        >
          <HomeIcon size={15} />
        </button>
        <button
          onClick={() => navigate("initiatives")}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition ${
            page === "initiatives"
              ? "bg-[#C86432] text-white"
              : "hover:bg-white/10"
          }`}
        >
          <Compass size={15} /> {t.bottomNav.explore}
        </button>
        <button
          onClick={() => navigate("ledger")}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition ${
            page === "ledger" ? "bg-[#C86432] text-white" : "hover:bg-white/10"
          }`}
        >
          <Rocket size={15} /> {t.bottomNav.start}
        </button>
        <button
          onClick={() => navigate("pipeline")}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition ${
            page === "pipeline"
              ? "bg-[#C86432] text-white"
              : "hover:bg-white/10"
          }`}
        >
          <HeartHandshake size={15} /> {t.bottomNav.help}
        </button>
      </div>
    </div>
  );
}
