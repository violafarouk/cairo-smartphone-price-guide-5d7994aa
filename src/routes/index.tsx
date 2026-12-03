import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Calculator, MessageCircle, Smartphone } from "lucide-react";

import souqPhonesImg from "@/assets/souq-phones.png";
import { buildMarketReply, type ChatMessage } from "@/lib/souq-assistant";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Souq Phone — Fair used-phone prices in Egypt" },
      {
        name: "description",
        content:
          "An AI-powered price intelligence assistant for Egypt's used-smartphone market. Estimate fair prices, get smart phone recommendations, and ask questions in Arabic.",
      },
      { property: "og:title", content: "Souq Phone — Fair used-phone prices in Egypt" },
      {
        property: "og:description",
        content:
          "An AI-powered price intelligence assistant for Egypt's used-smartphone market.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const FEATURES = [
  {
    title: "Fair price prediction",
    description: "Market ranges and trained-model estimates in seconds.",
    icon: Calculator,
  },
  {
    title: "Smart phone recommendations",
    description: "Get phone suggestions that match the specs and budget you need.",
    icon: Smartphone,
  },
  {
    title: "Arabic market assistant",
    description: "Practical answers on prices, negotiation and safe buying.",
    icon: MessageCircle,
  },
];

function Index() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    const assistantMsg: ChatMessage = {
      id: `assistant-${Date.now() + 1}`,
      role: "assistant",
      text: buildMarketReply(trimmed),
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setInput("");
  }

  return (
    <div id="top" className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="souq-hero-band pb-28 sm:pb-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <nav
            aria-label="Primary"
            className="flex items-center justify-between py-5 text-sm"
          >
            <a
              href="#top"
              className="flex shrink-0 items-center gap-2 font-display text-base font-bold whitespace-nowrap"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent font-arabic text-base font-bold text-accent-foreground">
                ج
              </span>
              <span>Souq Phone</span>
            </a>

            <div className="flex items-center gap-0.5 sm:gap-2">
              <a
                href="#top"
                className="rounded-full bg-hero-foreground/14 px-3 py-1.5 font-medium text-hero-foreground transition-colors hover:bg-hero-foreground/20 sm:px-3.5"
              >
                Home
              </a>
              <a
                href="#assistant"
                className="rounded-full px-2.5 py-1.5 text-hero-foreground/80 transition-colors hover:text-hero-foreground sm:px-3.5"
              >
                Assistant
              </a>
              <a
                href="#features"
                className="rounded-full px-2.5 py-1.5 text-hero-foreground/80 transition-colors hover:text-hero-foreground sm:px-3.5"
              >
                Features
              </a>
            </div>
          </nav>

          <div className="grid items-center gap-10 pt-8 pb-4 md:grid-cols-[1.2fr_0.8fr] md:pt-10">
            <div>
              <h1 className="font-display text-5xl font-extrabold tracking-tight leading-[1.08] sm:text-6xl">
                <span className="block text-hero-foreground">Buy Smart.</span>
                <span className="block text-accent">Sell Better.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-hero-foreground/85 sm:text-lg">
                An AI-powered price intelligence assistant for Egypt&apos;s used-smartphone
                market. Estimate fair prices, compare budget-fit alternatives, and ask your
                questions in Arabic, grounded in real market listings.
              </p>
            </div>

            <div className="flex justify-center md:justify-end">
              <img
                src={souqPhonesImg}
                alt="Two silver smartphones showing the camera and screen"
                className="souq-phone-art w-44 sm:w-52 md:w-56 select-none object-contain drop-shadow-[0_24px_34px_var(--phone-shadow)]"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section id="assistant" className="mx-auto -mt-20 max-w-3xl px-5 sm:px-8">
          <div className="souq-card p-6 sm:p-8">
            <div className="border-b border-border/80 pb-4">
              <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
                AI market assistant
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Ask about prices, negotiating and safe buying — in Arabic.
              </p>
            </div>

            <div
              dir="rtl"
              className="font-arabic mt-5 flex min-h-[180px] max-h-[340px] flex-col gap-3 overflow-y-auto"
              aria-live="polite"
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={
                    message.role === "user"
                      ? "self-start rounded-2xl rounded-tr-sm bg-primary px-4 py-2.5 text-sm leading-relaxed text-primary-foreground"
                      : "self-end rounded-2xl rounded-tl-sm border border-border bg-secondary/70 px-4 py-2.5 text-sm leading-relaxed text-foreground"
                  }
                >
                  {message.text}
                </div>
              ))}
            </div>

            <div
              dir="rtl"
              className="font-arabic mt-5 rounded-xl border border-dashed border-border bg-muted/45 px-5 py-4 text-right"
            >
              <p className="text-sm font-bold text-foreground">يقدر يساعدك في</p>
              <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                <li>· السعر العادل لموديل ومساحة معينة.</li>
                <li>· هل السعر المطلوب لقطة ولا غالي.</li>
                <li>· إزاي تفاصل وتتأكد من إيه قبل ما تدفع.</li>
              </ul>
            </div>

            <form onSubmit={handleSubmit} dir="rtl" className="font-arabic mt-5 flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="اسأل عن سعر موبايل..."
                aria-label="اسأل عن سعر موبايل"
                className="flex-1 rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-accent px-6 py-3 text-sm font-bold text-accent-foreground transition-colors hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-ring"
              >
                إرسال
              </button>
            </form>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              FEATURES
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              One assistant. Three connected tools.
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Everything you need for a smarter phone deal.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <article key={feature.title} className="souq-feature-card flex items-start gap-4 p-6">
                  <div className="souq-icon-badge flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-border/80 py-7 text-sm text-muted-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 sm:flex-row sm:px-8">
          <p>DEPI Graduation Project · Egyptian Used-Phone Price Intelligence</p>
          <p>Built from real Egyptian listings</p>
        </div>
      </footer>
    </div>
  );
}
