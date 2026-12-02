import { createFileRoute, Link } from '@tanstack/react-router';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { Markdown } from '@project/components/markdown';
import { chat } from '../lib/chat.functions';
import { Logo, Wordmark } from '../components/brand';
import { LunaMark, Working, type Stage } from '../components/thinking';
import { ModelPicker, type Effort } from '../components/model-picker';
import { IconChevronRight, IconCompose, IconSend, IconStop } from '../components/icons';

export const Route = createFileRoute('/chat')({
  ssr: false,
  head: () => ({ meta: [{ title: 'Chat · PlexOne' }] }),
  component: ChatPage,
});

type Msg = { role: 'user' | 'assistant'; content: string };
const SUGGESTIONS = ['My Minecraft server lags every few minutes', 'Write a nightly backup script for my VPS', 'Draft rules for my Discord and server', 'How much should I charge for a custom plugin?'];
const ease = [0.22, 1, 0.36, 1] as const;
const wait = (ms: number) => new Promise(r => setTimeout(r, ms));

function ChatPage() {
  const [messages, setMessages] = useState<Msg[]>(() => JSON.parse(localStorage.getItem('plexone-chat') ?? '[]'));
  const [effort, setEffort] = useState<Effort>('standard');
  const [stage, setStage] = useState<Stage | null>(null);
  const stop = useRef(false);
  const end = useRef<HTMLDivElement>(null);
  const busy = stage !== null;

  useEffect(() => {
    if (!busy) localStorage.setItem('plexone-chat', JSON.stringify(messages));
    end.current?.scrollIntoView({ block: 'end', behavior: busy ? 'auto' : 'smooth' });
  }, [messages, busy]);

  async function send(text: string) {
    const history: Msg[] = [...messages, { role: 'user', content: text }];
    setMessages([...history, { role: 'assistant', content: '' }]);
    stop.current = false;
    setStage('queued');
    try {
      // Pacing: 0.5 to 1.5s before each request, so bursts of messages stay under the API's rate limit.
      await wait(500 + Math.random() * 1000);
      if (stop.current) throw new Error('stopped');
      setStage('waiting');
      for await (const chunk of await chat({ data: { effort, messages: history.slice(-40) } })) {
        if (stop.current) break;
        setStage('streaming');
        setMessages(m => [...m.slice(0, -1), { role: 'assistant', content: m[m.length - 1].content + chunk }]);
      }
    } catch (e) {
      if (!stop.current) toast.error(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setMessages(m => (m[m.length - 1]?.content ? m : m.slice(0, -1)));
      setStage(null);
    }
  }

  const empty = messages.length === 0;
  return (
    <div className="relative flex h-dvh flex-col">
      <div className="starfield pointer-events-none absolute inset-0 opacity-30" />
      <header className="relative z-10 flex items-center justify-between px-5 py-3.5">
        <Link to="/" className="logo-hover"><Wordmark className="text-sm" /></Link>
        <button disabled={busy || empty} onClick={() => setMessages([])} className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[13px] text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground disabled:pointer-events-none disabled:opacity-0">
          <IconCompose className="h-4 w-4" /> New chat
        </button>
      </header>
      <div className="relative z-10 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-[44rem] px-5 pb-10 pt-6">
          {empty ? <Empty onPick={send} /> : messages.map((m, i) => <Bubble key={i} msg={m} stage={i === messages.length - 1 ? stage : null} />)}
          <div ref={end} />
        </div>
      </div>
      <div className="relative z-10 px-4 pb-4">
        <Composer busy={busy} effort={effort} setEffort={setEffort} onSend={send} onStop={() => (stop.current = true)} />
        <p className="mt-2 text-center text-[11px] text-muted-foreground/70">Luna can be wrong about your setup. Check commands before running them on a live server.</p>
      </div>
    </div>
  );
}

function Empty({ onPick }: { onPick: (t: string) => void }) {
  return (
    <div className="pt-[11vh]">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, ease }} className="logo-hover mb-7 w-fit">
        <Logo className="h-11 w-11" />
      </motion.div>
      <motion.h1 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.08, ease }} className="tracking-display text-[2.1rem] font-semibold leading-tight">
        What's breaking today?
      </motion.h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.16 }} className="mt-2 text-muted-foreground">
        Paste a crash log, describe a lag spike, or ask for a script.
      </motion.p>
      <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.24 }} className="mt-9 divide-y divide-border border-y border-border">
        {SUGGESTIONS.map(s => (
          <li key={s}>
            <button onClick={() => onPick(s)} className="group flex w-full items-center justify-between py-3 text-left text-[15px] text-muted-foreground transition-colors hover:text-foreground">
              {s}
              <IconChevronRight className="h-4 w-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
            </button>
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

function Bubble({ msg, stage }: { msg: Msg; stage: Stage | null }) {
  if (msg.role === 'user')
    return (
      <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }} className="mb-7 flex justify-end">
        <div className="max-w-[85%] whitespace-pre-wrap rounded-[1.25rem] rounded-br-md border border-border bg-secondary px-4 py-2.5 text-[15px] leading-relaxed">{msg.content}</div>
      </motion.div>
    );
  return (
    <div className="mb-9">
      <AnimatePresence mode="wait" initial={false}>
        {!msg.content && stage ? (
          <motion.div key="w" exit={{ opacity: 0, transition: { duration: 0.15 } }}>
            <Working stage={stage} />
          </motion.div>
        ) : (
          <motion.div key="a" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="flex gap-3.5">
            <LunaMark working={stage === 'streaming'} />
            <div className="prose prose-invert min-w-0 max-w-none flex-1 pt-0.5 text-[15px] leading-relaxed prose-headings:tracking-tight prose-a:text-primary prose-code:text-[13px] prose-pre:rounded-xl prose-pre:border prose-pre:border-border prose-pre:bg-card">
              <Markdown>{msg.content}</Markdown>
              {stage === 'streaming' && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse rounded-full bg-primary" />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Composer({ busy, effort, setEffort, onSend, onStop }: { busy: boolean; effort: Effort; setEffort: (e: Effort) => void; onSend: (t: string) => void; onStop: () => void }) {
  const [text, setText] = useState('');
  const submit = () => {
    if (!text.trim() || busy) return;
    onSend(text.trim());
    setText('');
  };
  return (
    <div className={`mx-auto max-w-[44rem] rounded-[1.4rem] border bg-card/90 p-2 backdrop-blur transition-[box-shadow,border-color] duration-500 ${busy ? 'glow-ring border-transparent' : 'border-border focus-within:border-primary/50'}`}>
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(); } }}
        rows={1}
        aria-label="Message Luna"
        placeholder="Message Luna"
        className="max-h-48 min-h-[44px] w-full resize-none bg-transparent px-3 py-2.5 text-[15px] outline-none placeholder:text-muted-foreground/70 [field-sizing:content]"
      />
      <div className="flex items-center justify-between px-1">
        <ModelPicker value={effort} onChange={setEffort} />
        {busy ? (
          <button onClick={onStop} aria-label="Stop" className="grid h-8 w-8 place-items-center rounded-full bg-foreground text-background transition-transform active:scale-95"><IconStop className="h-4 w-4" /></button>
        ) : (
          <button onClick={submit} disabled={!text.trim()} aria-label="Send" className="grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground transition-[opacity,transform] active:scale-95 disabled:opacity-25"><IconSend className="h-4 w-4" /></button>
        )}
      </div>
    </div>
  );
}
