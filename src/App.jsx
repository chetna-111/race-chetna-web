import React, { useState, useEffect } from "react";
import { content } from "./data/content";
import {
  Home as HomeIcon,
  Compass,
  BookOpen,
  Info,
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Mail
} from "lucide-react";

export default function App() {
  const [lang, setLang] = useState("en");
  const [page, setPage] = useState("home");
  const [selectedModelId, setSelectedModelId] = useState(null);
  const [openPhase, setOpenPhase] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const t = content[lang];
  const fontClass =
    lang === "hi"
      ? "font-['Noto_Sans_Devanagari',sans-serif]"
      : "font-['Plus_Jakarta_Sans',Inter,sans-serif]";

  const navigate = (targetPage, modelId = null) => {
    setPage(targetPage);
    setSelectedModelId(modelId);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page, selectedModelId]);

  const selectedModel = t.modelsPage.models.find(
    (m) => m.id === selectedModelId
  );

  return (
    <div
      className={`min-h-screen bg-[#FAFAF7] text-[#222826] flex flex-col pb-24 ${fontClass}`}
    >
      {/* Top Strip: ONLY place with Section 8 / MCA Regn. */}
      <div className="bg-[#1E4D3B] text-white text-center px-3 py-2 text-[11px] sm:text-xs font-medium tracking-wide">
        {t.topStrip}
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#D6DFD9] px-4 py-2.5 flex items-center justify-between">
        <button
          onClick={() => navigate("home")}
          className="flex items-center gap-2.5 text-left"
        >
          <div className="w-9 h-9 rounded-full bg-[#1E4D3B] text-white flex items-center justify-center font-bold text-xs shrink-0">
            NCD
          </div>
          <div className="leading-tight">
            <div className="font-bold text-[15px] text-[#1E4D3B]">
              {t.brandName}
            </div>
            <div className="text-[11px] text-[#C86D3B] font-semibold">
              {t.brandSub}
            </div>
          </div>
        </button>

        <div className="flex items-center gap-2">
          <div className="flex items-center bg-[#F0F4F1] rounded-full p-0.5 border border-[#D6DFD9]">
            <button
              onClick={() => setLang("en")}
              className={`px-2.5 py-1 text-xs font-semibold rounded-full transition ${
                lang === "en" ? "bg-[#1E4D3B] text-white" : "text-[#222826]"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("hi")}
              className={`px-2.5 py-1 text-xs font-semibold rounded-full transition ${
                lang === "hi" ? "bg-[#1E4D3B] text-white" : "text-[#222826]"
              }`}
            >
              हिन्दी
            </button>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-xl border border-[#D6DFD9] text-[#1E4D3B]"
            aria-label="Menu"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Dropdown Navigation */}
      {menuOpen && (
        <div className="bg-white border-b border-[#D6DFD9] px-4 py-3 flex flex-col gap-1 shadow-sm sticky top-[57px] z-30">
          {["home", "models", "guide", "about", "contact", "terms", "disclaimer"].map(
            (key) => (
              <button
                key={key}
                onClick={() => navigate(key)}
                className={`text-left px-3 py-2 rounded-xl text-[15px] transition ${
                  page === key
                    ? "bg-[#F0F4F1] text-[#1E4D3B] font-bold"
                    : "text-[#222826] hover:bg-[#F0F4F1]/60"
                }`}
              >
                {t.nav[key]}
              </button>
            )
          )}
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 w-full flex-1">
        {/* HOME PAGE */}
        {page === "home" && (
          <div className="pt-6 pb-8 space-y-6">
            <section className="text-center">
              <div className="inline-block bg-[#F0F4F1] border border-[#D6DFD9] text-[#C86D3B] text-[11px] font-bold px-3 py-1 rounded-full mb-4 tracking-wide">
                {t.home.badge}
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold text-[#1E4D3B] leading-tight mb-4">
                {t.home.headline}
              </h1>
              <p className="text-[15px] sm:text-base leading-[1.6] text-[#222826] max-w-2xl mx-auto mb-6">
                {t.home.subtext}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => navigate("models", "commandos")}
                  className="bg-[#1E4D3B] text-white font-semibold text-[15px] px-6 py-3 rounded-xl shadow-sm hover:opacity-95 transition"
                >
                  {t.home.cta1}
                </button>
                <button
                  onClick={() => navigate("guide")}
                  className="bg-[#C86D3B] text-white font-semibold text-[15px] px-6 py-3 rounded-xl shadow-sm hover:opacity-95 transition"
                >
                  {t.home.cta2}
                </button>
              </div>
            </section>

            {/* 3-Step Formula */}
            <section>
              <h2 className="text-lg sm:text-xl font-bold text-[#1E4D3B] mb-3 text-center">
                {t.home.formulaHeading}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {t.home.steps.map((s) => (
                  <div
                    key={s.num}
                    className="bg-[#F0F4F1] border border-[#D6DFD9] rounded-xl p-4 shadow-sm"
                  >
                    <div className="text-xs font-bold text-[#C86D3B] mb-1">
                      {s.num}
                    </div>
                    <h3 className="font-bold text-[16px] text-[#1E4D3B] mb-1.5">
                      {s.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#222826]">
                      {s.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Start in Your Mohalla */}
            <section className="bg-white border border-[#D6DFD9] rounded-xl p-5 shadow-sm text-center">
              <h2 className="text-lg font-bold text-[#1E4D3B] mb-2">
                {t.home.startTitle}
              </h2>
              <p className="text-[15px] leading-[1.6] text-[#222826] mb-4">
                {t.home.startText}
              </p>
              <button
                onClick={() => navigate("models")}
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#C86D3B] hover:underline"
              >
                {t.nav.models} <ArrowRight size={16} />
              </button>
            </section>
          </div>
        )}

        {/* WORKING MODELS PAGE (2x2 Grid on Desktop) */}
        {page === "models" && !selectedModel && (
          <div className="pt-6 pb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1E4D3B] mb-1">
              {t.modelsPage.heading}
            </h1>
            <p className="text-[15px] leading-[1.6] text-[#222826]/80 mb-5">
              {t.modelsPage.sub}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {t.modelsPage.models.map((m) => (
                <div
                  key={m.id}
                  onClick={() => navigate("models", m.id)}
                  className="bg-[#F0F4F1] border border-[#D6DFD9] rounded-xl p-5 shadow-sm cursor-pointer hover:border-[#1E4D3B]/50 transition flex flex-col justify-between"
                >
                  <div>
                    <div className="inline-block text-[10px] font-bold text-[#C86D3B] bg-white border border-[#D6DFD9] px-2.5 py-1 rounded-full mb-2.5">
                      {m.badge}
                    </div>
                    <h2 className="text-[17px] font-bold text-[#1E4D3B] mb-2">
                      {m.title}
                    </h2>
                    <p className="text-[15px] leading-[1.6] text-[#222826] mb-4">
                      {m.summary}
                    </p>
                  </div>
                  <div className="text-[14px] font-bold text-[#C86D3B]">
                    {t.modelsPage.readFull}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* WORKING MODEL DETAIL VIEW */}
        {page === "models" && selectedModel && (
          <div className="pt-6 pb-8">
            <button
              onClick={() => navigate("models")}
              className="text-sm font-semibold text-[#C86D3B] mb-4 inline-block"
            >
              {t.modelsPage.backBtn}
            </button>
            <div className="bg-[#F0F4F1] border border-[#D6DFD9] rounded-xl p-5 mb-5">
              <div className="text-[11px] font-bold text-[#C86D3B] mb-1">
                {selectedModel.tagline}
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#1E4D3B] mb-2">
                {selectedModel.title}
              </h1>
              <p className="text-[13px] text-[#222826]/80 font-medium">
                {selectedModel.atAGlance}
              </p>
            </div>

            <div className="space-y-6">
              {selectedModel.sections.map((sec, idx) => (
                <div key={idx} className="space-y-3">
                  <h2 className="text-lg font-bold text-[#1E4D3B]">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[15px] sm:text-base leading-[1.6] text-[#222826]"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              ))}

              {/* Photo Slots */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {selectedModel.photos.map((ph, i) => (
                  <div
                    key={i}
                    className="bg-white border border-dashed border-[#D6DFD9] rounded-xl p-4 text-xs text-[#222826]/70 text-center"
                  >
                    {ph}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SHG GUIDE & NON-MONEY HELP LEDGER */}
        {page === "guide" && (
          <div className="pt-6 pb-8 space-y-6">
            <div>
              <div className="inline-block bg-[#F0F4F1] border border-[#D6DFD9] text-[#C86D3B] text-[11px] font-bold px-3 py-1 rounded-full mb-3">
                {t.guidePage.tagline}
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#1E4D3B] mb-2">
                {t.guidePage.heading}
              </h1>
              <h2 className="text-lg font-bold text-[#C86D3B] mb-4">
                {t.guidePage.storyTitle}
              </h2>
              <div className="space-y-4">
                {t.guidePage.storyParagraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] sm:text-base leading-[1.6] text-[#222826]"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* 3 Thumb Rules */}
            <div className="bg-[#F0F4F1] border border-[#D6DFD9] rounded-xl p-5 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-[#1E4D3B]">
                {t.guidePage.thumbTitle}
              </h3>
              {t.guidePage.thumbRules.map((r, i) => (
                <div
                  key={i}
                  className="border-l-4 border-[#C86D3B] pl-3.5 py-0.5"
                >
                  <p className="font-bold text-[15px] text-[#1E4D3B] mb-1">
                    {r.quote}
                  </p>
                  <p className="text-[15px] leading-[1.6] text-[#222826]">
                    {r.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Tap-to-Expand Checklist */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-[#1E4D3B]">
                {t.guidePage.checklistTitle}
              </h3>
              {t.guidePage.phases.map((ph, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#D6DFD9] rounded-xl overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setOpenPhase(openPhase === idx ? -1 : idx)}
                    className="w-full px-4 py-3.5 flex items-center justify-between text-left font-bold text-[15px] text-[#1E4D3B]"
                  >
                    <span>{ph.title}</span>
                    {openPhase === idx ? (
                      <ChevronUp size={18} />
                    ) : (
                      <ChevronDown size={18} />
                    )}
                  </button>
                  {openPhase === idx && (
                    <div className="px-4 pb-4 space-y-2 border-t border-[#D6DFD9]/60 pt-3">
                      {ph.items.map((it, iIdx) => (
                        <p
                          key={iIdx}
                          className="text-[15px] leading-[1.6] text-[#222826]"
                        >
                          ☐ {it}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ABOUT US */}
        {page === "about" && (
          <div className="pt-6 pb-8 space-y-6">
            <div>
              <div className="inline-block bg-[#F0F4F1] border border-[#D6DFD9] text-[#C86D3B] text-[11px] font-bold px-3 py-1 rounded-full mb-3">
                {t.aboutPage.badge}
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#1E4D3B] mb-4">
                {t.aboutPage.headline}
              </h1>
              <h2 className="text-lg font-bold text-[#1E4D3B] mb-2">
                {t.aboutPage.storyTitle}
              </h2>
              <div className="space-y-4">
                {t.aboutPage.storyParagraphs.map((p, i) => (
                  <p
                    key={i}
                    className="text-[15px] sm:text-base leading-[1.6] text-[#222826]"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <div className="bg-[#F0F4F1] border border-[#D6DFD9] rounded-xl p-5 shadow-sm space-y-3">
              <h2 className="text-lg font-bold text-[#1E4D3B]">
                {t.aboutPage.philosophyTitle}
              </h2>
              {t.aboutPage.philosophyParagraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-[15px] sm:text-base leading-[1.6] text-[#222826]"
                >
                  {p}
                </p>
              ))}
            </div>

            <div className="bg-white border border-[#D6DFD9] rounded-xl p-4 text-[14px] leading-[1.6] text-[#222826]">
              <strong className="text-[#1E4D3B]">
                {t.aboutPage.atAGlanceTitle}:
              </strong>{" "}
              {t.aboutPage.atAGlanceText}
            </div>
          </div>
        )}

        {/* CONTACT */}
        {page === "contact" && (
          <div className="pt-6 pb-8 space-y-5">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1E4D3B]">
              {t.contactPage.heading}
            </h1>
            <p className="text-[15px] sm:text-base leading-[1.6] text-[#222826]">
              {t.contactPage.text}
            </p>
            <div className="bg-[#F0F4F1] border border-[#D6DFD9] rounded-xl p-5 flex items-center gap-3">
              <Mail className="text-[#C86D3B] shrink-0" size={20} />
              <div className="text-[15px]">
                <span className="font-semibold text-[#1E4D3B]">
                  {t.contactPage.emailLabel}{" "}
                </span>
                <a
                  href={`mailto:${t.contactPage.email}`}
                  className="underline font-semibold text-[#222826]"
                >
                  {t.contactPage.email}
                </a>
              </div>
            </div>
          </div>
        )}

        {/* TERMS & CONDITIONS */}
        {page === "terms" && (
          <div className="pt-6 pb-8 space-y-4">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1E4D3B]">
              {t.termsPage.heading}
            </h1>
            <div className="bg-white border border-[#D6DFD9] rounded-xl p-5 space-y-4 shadow-sm">
              {t.termsPage.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-[15px] sm:text-base leading-[1.6] text-[#222826]"
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        )}

        {/* DISCLAIMER */}
        {page === "disclaimer" && (
          <div className="pt-6 pb-8 space-y-4">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1E4D3B]">
              {t.disclaimerPage.heading}
            </h1>
            <div className="bg-[#F0F4F1] border border-[#D6DFD9] rounded-xl p-5 space-y-4 shadow-sm">
              {t.disclaimerPage.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-[15px] sm:text-base leading-[1.6] text-[#222826]"
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Clean Footer */}
      <footer className="bg-[#F0F4F1] border-t border-[#D6DFD9] px-4 py-5 mt-auto text-center text-xs space-y-2">
        <div className="font-bold text-[#1E4D3B]">{t.footer.copy}</div>
        <div className="flex flex-wrap justify-center gap-4 text-[#222826]/80 font-medium">
          <button onClick={() => navigate("contact")} className="hover:underline">
            {t.nav.contact}
          </button>
          <button onClick={() => navigate("terms")} className="hover:underline">
            {t.nav.terms}
          </button>
          <button
            onClick={() => navigate("disclaimer")}
            className="hover:underline"
          >
            {t.nav.disclaimer}
          </button>
        </div>
      </footer>

      {/* Bottom Floating Navigation Bar */}
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-50 bg-[#222826] text-white rounded-full px-2 py-1.5 shadow-lg flex items-center gap-1">
        <button
          onClick={() => navigate("home")}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition ${
            page === "home" ? "bg-[#C86D3B] text-white" : "hover:bg-white/10"
          }`}
        >
          <HomeIcon size={15} /> {t.bottomNav.home}
        </button>
        <button
          onClick={() => navigate("models")}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition ${
            page === "models" ? "bg-[#C86D3B] text-white" : "hover:bg-white/10"
          }`}
        >
          <Compass size={15} /> {t.bottomNav.models}
        </button>
        <button
          onClick={() => navigate("guide")}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition ${
            page === "guide" ? "bg-[#C86D3B] text-white" : "hover:bg-white/10"
          }`}
        >
          <BookOpen size={15} /> {t.bottomNav.guide}
        </button>
        <button
          onClick={() => navigate("about")}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition ${
            page === "about" ? "bg-[#C86D3B] text-white" : "hover:bg-white/10"
          }`}
        >
          <Info size={15} /> {t.bottomNav.about}
        </button>
      </div>
    </div>
  );
}
