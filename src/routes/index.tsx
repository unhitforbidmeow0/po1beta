import { createFileRoute, Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { IconLoop, IconServer, IconTicket } from '../components/icons';
import { Working } from '../components/thinking';
import { Logo, Moon, Sparkle, Wordmark } from '../components/brand';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ title: 'PlexOne: AI assistant for your game servers' }] }),
  component: Landing,
});

const ease = [0.22, 1, 0.36, 1] as const;
const rise = (d: number) => ({
  initial: { opacity: 0, y: 14, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.8, delay: d, ease },
});

const FEATURES = [
  { icon: IconServer, title: 'Knows your stack', body: 'Configs, plugins, mods and crash logs. Ask in plain words, get exact fixes.' },
  { icon: IconLoop, title: 'Scripts on request', body: 'Backups, restarts, Discord hooks. Luna drafts the script and explains each line.' },
  { icon: IconTicket, title: 'Ships the small stuff', body: 'Commission quotes, listings, server rules and docs, written in your voice.' },
];

function Landing() {
  return (
    <div className="relative min-h-dvh overflow-hidden">
      <div className="starfield pointer-events-none absolute inset-0 opacity-70" />
      <Moon className="absolute right-[8%] top-28 hidden h-28 w-28 md:block" />
      <Sparkle className="absolute left-[10%] top-[58%] h-6 w-6" />
      <Sparkle className="absolute right-[18%] top-[18%] h-5 w-5 [animation-delay:1.2s]" />
      <Sparkle className="absolute right-[12%] top-[70%] h-7 w-7 [animation-delay:2s]" />

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Wordmark />
        <Link to="/chat" className="rounded-md border border-border bg-card px-3 py-1.5 text-sm font-medium transition-colors hover:border-primary/60">
          Open chat
        </Link>
      </header>

      <main className="relative z-10 mx-auto max-w-4xl px-6 pb-24 pt-20 text-center md:pt-28">
        <motion.div {...rise(0)} className="mx-auto mb-8 w-fit rounded-full shadow-[0_0_70px_-6px_hsl(var(--glow)/0.65)]">
          <Logo working className="h-16 w-16" />
        </motion.div>
        <motion.h1 {...rise(0.08)} className="tracking-display mt-5 text-5xl font-semibold leading-[1.02] md:text-7xl">
          Introducing Plex<span className="text-primary">One</span>
        </motion.h1>
        <motion.p {...rise(0.16)} className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground md:text-xl">
          An inbuilt AI assistant for your game servers. Optimized for side jobs, automation, and more.
        </motion.p>

        <motion.div {...rise(0.26)} className="mx-auto mt-10 flex w-fit flex-col items-center gap-4 sm:flex-row">
          <Link to="/chat" className="group inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-transform active:scale-[0.98]">
            Ask Luna something
          </Link>
        </motion.div>

        <motion.div {...rise(0.36)} className="glow-ring mx-auto mt-12 flex w-fit items-center gap-5 rounded-full bg-black/60 px-6 py-3 text-sm">
          <span className="text-muted-foreground">Powered by efficiency</span>
          <span className="h-5 w-px bg-primary/70" />
          <span className="font-semibold">GPT-6 Luna</span>
        </motion.div>
      </main>

      <section className="relative z-10 mx-auto mb-28 grid max-w-5xl gap-12 px-6 md:grid-cols-[1.1fr_1fr] md:items-center">
        <div className="rounded-2xl border border-border bg-card/80 p-5 backdrop-blur">
          <div className="mb-5 ml-auto w-fit max-w-[85%] rounded-[1.1rem] rounded-br-md border border-border bg-secondary px-3.5 py-2 text-sm">
            Players get kicked with "timed out" around 9pm every night
          </div>
          <Working stage="waiting" />
        </div>
        <ul className="divide-y divide-border">
          {FEATURES.map(f => (
            <li key={f.title} className="flex gap-4 py-5 first:pt-0 last:pb-0">
              <f.icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div>
                <h3 className="font-semibold tracking-tight">{f.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <footer className="relative z-10 border-t border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-xs text-muted-foreground">
          <Wordmark className="text-sm text-foreground" />
          <span>© 2026 PlexOne</span>
        </div>
      </footer>
    </div>
  );
}
