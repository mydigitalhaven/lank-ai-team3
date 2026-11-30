
"use client";

import { useState } from "react";
import { languages as languageCatalogue } from "./lib/languages";
import { translateText } from "./lib/translator";

const menuItems = [
  { name: "Live Interpreter", icon: "◉" },
  { name: "History", icon: "◷" },
  { name: "Saved Phrases", icon: "♡" },
  { name: "Settings", icon: "⚙" },
  { name: "My Profile", icon: "◎" },
  { name: "About LANK AI", icon: "✦" },
];

export default function Home() {
  const [sourceLanguage, setSourceLanguage] = useState("en");
  const [targetLanguage, setTargetLanguage] = useState("yo");
  const [activeMenu, setActiveMenu] = useState("Live Interpreter");
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  async function handleTranslate() {
    if (!inputText.trim()) {
      alert("Please enter a message to translate.");
      return;
    }

    setIsTranslating(true);
    setTranslatedText("");

    try {
      const result = await translateText({
        text: inputText,
        sourceLanguage,
        targetLanguage,
      });

      setTranslatedText(result.translatedText);
    } catch (error) {
      console.error("Translation error:", error);
      alert("Translation failed. Please try again.");
    } finally {
      setIsTranslating(false);
    }
  }

  function swapLanguages() {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);
  }

  function handleMenuSelect(itemName: string) {
    setActiveMenu(itemName);
    setIsMobileMenuOpen(false);
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f5f3ff] text-slate-800 md:flex">

      {/* SIDEBAR */}
      <aside className="relative z-20 flex w-full flex-col bg-gradient-to-b from-[#19143c] via-[#21194e] to-[#17132f] px-4 py-5 text-white shadow-xl md:min-h-screen md:w-[260px] md:shrink-0 md:px-5 md:py-7">

        {/* BRAND */}
        <div className="mb-7 flex items-center gap-3 px-1 md:mb-12">
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300 via-violet-400 to-fuchsia-500 text-2xl font-black text-white shadow-lg shadow-violet-950/50">
            L
            <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#21194e] bg-cyan-300" />
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-wide">
              LANK AI
            </h1>
            <p className="text-[11px] tracking-wide text-violet-200/70">
              Language without limits
            </p>
          </div>
        </div>

        {/* LANK SPACE HEADING AND MOBILE MENU BUTTON */}
        <div className="mb-3 flex items-center justify-between px-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-violet-300/60">
            LANK Space
          </p>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((current) => !current)}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-xl text-white transition hover:bg-white/20 md:hidden"
          >
            {isMobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* NAVIGATION */}
        <nav
          className={`${
            isMobileMenuOpen ? "flex" : "hidden"
          } flex-col gap-2 pb-2 md:flex md:overflow-visible md:pb-0`}
        >
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => handleMenuSelect(item.name)}
              className={`group flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-left text-xs font-semibold transition-all duration-200 md:w-full md:text-sm ${
                activeMenu === item.name
                  ? "bg-gradient-to-r from-violet-600 to-indigo-500 text-white shadow-lg shadow-violet-950/40"
                  : "text-violet-200/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-xl text-lg transition ${
                  activeMenu === item.name
                    ? "bg-white/15 text-white"
                    : "bg-white/5 text-violet-200 group-hover:bg-white/10"
                }`}
              >
                {item.icon}
              </span>
              {item.name}
            </button>
          ))}
        </nav>

        {/* SIDEBAR PROMO */}
        <div className="relative mt-8 hidden overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] p-4 md:mt-auto md:block">
          <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-violet-400/20 blur-2xl" />

          <div className="relative">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300/30 to-violet-400/30 text-2xl">
              🌍
            </div>

            <p className="text-sm font-bold">
              Communication without borders.
            </p>

            <p className="mt-2 text-xs leading-5 text-violet-200/70">
              Connecting people across languages, cultures and borders.
            </p>
          </div>
        </div>

        {/* ACCOUNT */}
        <div className="mt-3 flex items-center gap-3 border-t border-white/10 pt-4 md:mt-6 md:pt-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-300 to-violet-500 font-bold shadow-md">
            U
          </div>
          <div>
            <p className="text-sm font-semibold">My LANK Space</p>
            <p className="text-[11px] text-violet-200/60">
              Personal account
            </p>
          </div>
          <span className="ml-auto text-violet-300">•••</span>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <section className="relative min-w-0 flex-1 px-4 py-5 sm:px-7 sm:py-7 lg:px-10">

        {/* BACKGROUND DECORATION */}
        <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-violet-200/30 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-cyan-100/30 blur-3xl" />

        <div className="relative z-10">

          {/* TOP BAR */}
          <header className="mb-7 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-slate-400">
                Converse / {activeMenu}
              </p>
              <h2 className="mt-1 text-xl font-extrabold tracking-tight text-[#21194e] sm:text-2xl">
                {activeMenu}
              </h2>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-100 bg-white text-xl text-violet-600 shadow-sm">
              ♙
            </div>
          </header>

          {/* ABOUT LANK AI */}
          {activeMenu === "About LANK AI" ? (

            <div>
              <div className="relative mb-8 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#21164f] via-[#4932a5] to-[#6658df] px-6 py-10 text-white shadow-xl shadow-violet-200/60 sm:px-10 sm:py-14">

                <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border-[35px] border-white/5" />
                <div className="pointer-events-none absolute -bottom-24 right-28 h-72 w-72 rounded-full bg-violet-300/15 blur-3xl" />

                <div className="relative z-10 max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.18em] text-violet-100">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    YOUR MULTILINGUAL AI ASSISTANT
                  </span>

                  <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                    Speak. Understand.
                    <br />
                    <span className="text-cyan-200">
                      Connect with the world.
                    </span>
                  </h1>

                  <p className="mt-4 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">
                    Break language barriers with a smarter way to communicate.
                    Explore African and global languages in one platform.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-indigo-100">
                    <span className="rounded-full bg-white/10 px-3 py-2">
                      🌍 African languages
                    </span>
                    <span className="rounded-full bg-white/10 px-3 py-2">
                      ✦ Global communication
                    </span>
                    <span className="rounded-full bg-white/10 px-3 py-2">
                      🎙 Voice-first design
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-8 rounded-3xl border border-violet-100 bg-white/90 p-6 shadow-sm sm:p-8">
                <h3 className="text-xl font-extrabold text-[#21194e]">
                  Breaking language barriers across Africa and the globe.
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                  LANK AI is a voice-first multilingual AI interpreter platform
                  designed to make communication easier across different
                  languages. Its goal is to support conversations between people
                  who speak different African and international languages.
                </p>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                  The platform is being developed with a focus on accessible
                  communication, natural voice interaction and intelligent
                  translation technology.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                <div className="rounded-3xl border border-violet-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 to-fuchsia-100 text-2xl">
                    🌍
                  </div>
                  <h4 className="mt-4 font-bold text-[#21194e]">
                    African languages first
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Designed with African language communication as a priority.
                  </p>
                </div>

                <div className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-100 to-blue-100 text-2xl">
                    🎙
                  </div>
                  <h4 className="mt-4 font-bold text-[#21194e]">
                    Voice-first experience
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Built around natural spoken conversations and audio interaction.
                  </p>
                </div>

                <div className="rounded-3xl border border-fuchsia-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-100 to-violet-100 text-2xl">
                    ✦
                  </div>
                  <h4 className="mt-4 font-bold text-[#21194e]">
                    Intelligent translation
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Designed for flexible AI translation and language support.
                  </p>
                </div>

              </div>
            </div>

          ) : activeMenu === "Live Interpreter" ? (

            /* LIVE INTERPRETER */
            <div className="overflow-hidden rounded-[2rem] border border-violet-100 bg-white shadow-[0_20px_60px_rgba(91,65,180,0.10)]">

              {/* COLOURFUL INTERPRETER HEADER */}
              <div className="relative overflow-hidden bg-gradient-to-br from-[#21164f] via-[#4932a5] to-[#6557d9] px-5 py-6 text-white sm:px-8 sm:py-7">

                <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full bg-fuchsia-400/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-cyan-300/20 blur-3xl" />

                <div className="relative z-10 flex items-center justify-between gap-4">

                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-violet-100">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
                      Your AI interpreter
                    </span>

                    <h3 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                      Let&apos;s understand each other.
                    </h3>

                    <p className="mt-2 max-w-xs text-xs leading-6 text-violet-100 sm:text-sm">
                      Your words, understood across languages.
                    </p>
                  </div>

                  {/* 3D-INSPIRED VOICE ORB */}
                  <div className="relative flex h-24 w-24 shrink-0 items-center justify-center sm:h-32 sm:w-32">

                    <div className="absolute inset-0 animate-pulse rounded-full bg-cyan-300/20 blur-xl" />

                    <div className="absolute inset-2 rounded-full border border-white/20 bg-white/10 shadow-[0_0_35px_rgba(165,150,255,0.45)] backdrop-blur-md" />

                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-gradient-to-br from-cyan-300 via-violet-400 to-fuchsia-500 shadow-[inset_-8px_-8px_18px_rgba(35,20,100,0.35),0_8px_30px_rgba(0,0,0,0.25)] sm:h-24 sm:w-24">
                      <span className="text-3xl drop-shadow-lg sm:text-4xl">
                        ✦
                      </span>
                    </div>

                    <span className="absolute right-2 top-3 h-3 w-3 rounded-full bg-cyan-200 shadow-[0_0_12px_rgba(103,232,249,0.9)]" />
                    <span className="absolute bottom-3 left-1 h-2.5 w-2.5 rounded-full bg-fuchsia-200 shadow-[0_0_12px_rgba(240,171,252,0.9)]" />

                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-8">

                {/* LANGUAGE SELECTORS */}
                <div className="mb-7 grid items-end gap-3 sm:grid-cols-[1fr_auto_1fr]">

                  <div className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-white p-3">
                    <label className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-violet-500">
                      Translate from
                    </label>

                    <select
                      value={sourceLanguage}
                      onChange={(e) => setSourceLanguage(e.target.value)}
                      className="w-full rounded-xl border border-violet-100 bg-white px-3 py-3 text-sm font-semibold text-[#29204f] outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                    >
                      {languageCatalogue.map((language) => (
                        <option key={language.code} value={language.code}>
                          {language.nativeName} — {language.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    onClick={swapLanguages}
                    aria-label="Swap languages"
                    className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-fuchsia-100 bg-gradient-to-br from-fuchsia-50 to-violet-100 text-2xl font-bold text-violet-700 shadow-sm transition duration-300 hover:rotate-180 hover:scale-110 hover:shadow-lg"
                  >
                    ⇄
                  </button>

                  <div className="rounded-2xl border border-cyan-100 bg-gradient-to-br from-cyan-50 to-white p-3">
                    <label className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-cyan-600">
                      Translate to
                    </label>

                    <select
                      value={targetLanguage}
                      onChange={(e) => setTargetLanguage(e.target.value)}
                      className="w-full rounded-xl border border-cyan-100 bg-white px-3 py-3 text-sm font-semibold text-[#173c50] outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                    >
                      {languageCatalogue.map((language) => (
                        <option key={language.code} value={language.code}>
                          {language.nativeName} — {language.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* TRANSLATION PANELS */}
                <div className="grid gap-5 lg:grid-cols-2">

                  {/* INPUT PANEL */}
                  <div className="group rounded-3xl border border-violet-100 bg-gradient-to-br from-[#faf8ff] to-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-100/70">

                    <div className="mb-4 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-lg">
                          💬
                        </div>
                        <span className="text-sm font-bold text-[#29204f]">
                          Your message
                        </span>
                      </div>

                      <span className="rounded-full bg-violet-100 px-3 py-1 text-[10px] font-semibold text-violet-700">
                        {languageCatalogue.find(
                          (language) => language.code === sourceLanguage
                        )?.name ?? sourceLanguage}
                      </span>
                    </div>

                    <textarea
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder="Type your message here or record your voice..."
                      className="h-36 w-full resize-none rounded-2xl border border-violet-100/70 bg-white/80 p-4 text-sm leading-7 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-300 focus:ring-4 focus:ring-violet-100/70"
                    />

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="text-xs text-slate-400">
                        Write or speak
                      </span>

                      <button
                        onClick={() =>
                          alert("Voice recording will be connected in a later step.")
                        }
                        className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#29204f] to-[#5140a6] px-4 py-3 text-xs font-bold text-white shadow-md shadow-violet-200 transition hover:-translate-y-0.5 hover:shadow-lg"
                      >
                        🎙 Record voice
                      </button>
                    </div>
                  </div>

                  {/* OUTPUT PANEL */}
                  <div className="group rounded-3xl border border-cyan-100 bg-gradient-to-br from-[#effcff] to-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-100/70">

                    <div className="mb-4 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-100 text-lg">
                          🌍
                        </div>
                        <span className="text-sm font-bold text-[#173c50]">
                          Translation
                        </span>
                      </div>

                      <span className="rounded-full bg-cyan-100 px-3 py-1 text-[10px] font-semibold text-cyan-700">
                        {languageCatalogue.find(
                          (language) => language.code === targetLanguage
                        )?.name ?? targetLanguage}
                      </span>
                    </div>

                    <div className="flex h-36 items-center justify-center overflow-y-auto rounded-2xl border border-cyan-100 bg-white/80 p-4 text-center">

                      {translatedText ? (
                        <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
                          {translatedText}
                        </p>
                      ) : (
                        <div>
                          <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-100 to-violet-100 text-2xl text-violet-600">
                            ✦
                          </div>
                          <p className="text-sm font-medium text-slate-500">
                            Your translation will appear here.
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            Ready when you are.
                          </p>
                        </div>
                      )}

                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="text-xs text-slate-400">
                        AI translation
                      </span>

                      <button
                        onClick={() =>
                          alert("Speech playback will be connected in a later step.")
                        }
                        className="flex items-center gap-2 rounded-xl border border-cyan-100 bg-white px-4 py-3 text-xs font-bold text-cyan-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-cyan-50 hover:shadow-md"
                      >
                        🔊 Play audio
                      </button>
                    </div>
                  </div>
                </div>

                {/* TRANSLATE BUTTON */}
                <button
                  onClick={handleTranslate}
                  disabled={isTranslating}
                  className="group relative mt-7 flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-fuchsia-600 py-4 font-bold text-white shadow-[0_10px_25px_rgba(109,74,210,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(109,74,210,0.35)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <span className="relative text-xl">✦</span>
                  <span className="relative">
                    {isTranslating ? "Translating..." : "Translate message"}
                  </span>
                  <span className="relative text-lg">→</span>
                </button>

                <p className="mt-4 text-center text-xs text-slate-400">
                  One message. Two languages. A world of understanding.
                </p>

              </div>
            </div>

          ) : (

            /* OTHER SECTIONS */
            <div className="relative overflow-hidden rounded-[2rem] border border-violet-100 bg-white px-6 py-16 text-center shadow-sm">

              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-violet-100/70 blur-3xl" />

              <div className="relative">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-100 to-fuchsia-100 text-3xl text-violet-600 shadow-sm">
                  ✦
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-[#21194e]">
                  {activeMenu}
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                  This section is part of the LANK AI platform and will be
                  implemented in a later development stage.
                </p>

                <button
                  onClick={() => setActiveMenu("Live Interpreter")}
                  className="mt-6 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-violet-200 transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Return to Live Interpreter
                </button>
              </div>
            </div>
          )}

          {/* FOOTER */}
          <footer className="py-8 text-center text-[11px] font-medium tracking-wide text-slate-400">
            LANK AI · Breaking language barriers across Africa and the globe.
          </footer>

        </div>
      </section>
    </main>
  );
}
