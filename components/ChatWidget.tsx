"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { MessageCircle, Send, X } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

const GREETING: Msg = {
  role: "assistant",
  content:
    "Hi! I'm the Moongoon assistant. Ask me about our gloves, PPE, brands, item numbers or how to get a quote.",
};

const SUGGESTIONS = [
  "Which nitrile gloves do you carry?",
  "What SHOWA gloves do you have?",
  "How do I get a price quote?",
  "Do you have steel toe boots?",
];

const STORE_KEY = "moongoon-chat";

/** Renders the assistant's simple markdown: [links](/path), **bold**, "- " lists. */
function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) {
      const href = m[2];
      const internal = href.startsWith("/") && !href.endsWith(".pdf");
      out.push(
        internal ? (
          <Link key={`${key}-${i++}`} href={href} className="font-semibold text-brand-dark underline underline-offset-2">
            {m[1]}
          </Link>
        ) : (
          <a
            key={`${key}-${i++}`}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="font-semibold text-brand-dark underline underline-offset-2"
          >
            {m[1]}
          </a>
        ),
      );
    } else {
      out.push(<strong key={`${key}-${i++}`}>{m[3]}</strong>);
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function Rich({ text }: { text: string }) {
  const lines = text.split("\n");
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  const flush = (k: number) => {
    if (!list.length) return;
    blocks.push(
      <ul key={`ul-${k}`} className="my-1 list-disc space-y-0.5 pl-5">
        {list.map((l, j) => (
          <li key={j}>{inline(l, `li-${k}-${j}`)}</li>
        ))}
      </ul>,
    );
    list = [];
  };
  lines.forEach((line, k) => {
    const item = line.match(/^\s*[-*•]\s+(.*)$/);
    if (item) {
      list.push(item[1]);
      return;
    }
    flush(k);
    if (line.trim()) blocks.push(<p key={`p-${k}`}>{inline(line, `p-${k}`)}</p>);
  });
  flush(lines.length);
  return <div className="space-y-1.5">{blocks.map((b, i) => <Fragment key={i}>{b}</Fragment>)}</div>;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Keep the conversation while the visitor moves between pages.
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restore once after hydration
      if (saved) setMessages(JSON.parse(saved));
    } catch {}
  }, []);
  useEffect(() => {
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {}
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, open]);
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    const history = [...messages, { role: "user" as const, content: q }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    let reply = "";
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        // The greeting is UI only; the API wants the visitor's turns.
        body: JSON.stringify({ messages: history.filter((m) => m !== GREETING && m.content) }),
      });
      if (!res.body) throw new Error("no body");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        const shown = reply;
        setMessages((m) => [...m.slice(0, -1), { role: "assistant", content: shown }]);
      }
      if (!reply) throw new Error("empty");
    } catch {
      setMessages((m) => [
        ...m.slice(0, -1),
        {
          role: "assistant",
          content: "Sorry, I couldn't connect just now. Please call **201-814-0813** or email **sales@moongooncorp.com**.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  const onlyGreeting = messages.length === 1;

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Moongoon assistant"
          className="fixed bottom-24 right-4 z-40 flex h-[min(600px,calc(100dvh-8rem))] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] sm:right-6"
        >
          <div className="flex items-center justify-between gap-3 bg-panel px-4 py-3 text-white">
            <div>
              <p className="text-base font-semibold leading-tight">Moongoon Assistant</p>
              <p className="text-xs text-zinc-300">Products, brands &amp; quotes</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid size-9 place-items-center rounded-full text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-[#f6f4ef] px-3 py-4" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={
                    m.role === "user"
                      ? "max-w-[85%] rounded-2xl rounded-br-md bg-brand px-3.5 py-2.5 text-sm leading-relaxed text-panel"
                      : "max-w-[90%] rounded-2xl rounded-bl-md border border-zinc-200 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-zinc-700"
                  }
                >
                  {m.content ? (
                    m.role === "assistant" ? <Rich text={m.content} /> : m.content
                  ) : (
                    <span className="inline-flex gap-1 py-1" aria-label="Typing">
                      <span className="size-1.5 animate-bounce rounded-full bg-zinc-400" />
                      <span className="size-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:120ms]" />
                      <span className="size-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:240ms]" />
                    </span>
                  )}
                </div>
              </div>
            ))}
            {onlyGreeting && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="rounded-full border border-zinc-300 bg-white px-3 py-1.5 text-left text-xs font-medium text-zinc-700 transition-colors hover:border-brand hover:bg-[#fff6e3]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-end gap-2 border-t border-zinc-200 bg-white p-3"
          >
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              rows={1}
              maxLength={1000}
              placeholder="Type your question…"
              aria-label="Your question"
              className="max-h-28 min-h-11 flex-1 resize-none rounded-xl border border-zinc-300 px-3 py-2.5 text-sm text-panel outline-none transition-colors focus:border-brand"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand text-panel transition-colors hover:bg-[#ffb73d] disabled:opacity-40"
              aria-label="Send"
            >
              <Send size={17} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-5 right-4 z-40 grid size-14 place-items-center rounded-full bg-brand text-panel shadow-[0_12px_30px_-10px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:scale-105 sm:right-6"
        aria-label={open ? "Close chat" : "Chat with us"}
        aria-expanded={open}
      >
        {open ? <X size={24} /> : <MessageCircle size={26} />}
      </button>
    </>
  );
}
