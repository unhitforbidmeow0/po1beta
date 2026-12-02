import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Logo } from './brand';

export type Stage = 'queued' | 'waiting' | 'streaming';

/** One beat of the bloom (1.32s). The label, bars and petals all count in this unit so they land together. */
const BEAT = 1200;
const WAITING = ['Reasoning', 'Searching', 'Drafting'];

function useStageLabel(stage: Stage) {
  const [i, setI] = useState(0);
  useEffect(() => {
    setI(0);
    if (stage !== 'waiting') return;
    const t = setInterval(() => setI(v => Math.min(v + 1, WAITING.length - 1)), BEAT * 2);
    return () => clearInterval(t);
  }, [stage]);
  if (stage === 'queued') return 'Thinking';
  if (stage === 'streaming') return 'Writing';
  return WAITING[i];
}

/** Luna's working line: the breathing bloom, a five-bar signal on the same beat, and the stage label. */
export function Working({ stage }: { stage: Stage }) {
  const label = useStageLabel(stage);
  return (
    <div className="flex items-center gap-3" role="status" aria-live="polite">
      <LunaMark working />
      <div className="flex h-3.5 items-center gap-[3.5px]" aria-hidden>
        {[0, 1, 2, 3, 4].map(n => (
          <span key={n} className="animate-bar h-full w-[3px] rounded-full bg-primary" style={{ animationDelay: `calc(var(--beat) * ${-n / 5})` }} />
        ))}
      </div>
      <div className="relative h-5 min-w-24 overflow-hidden text-sm">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={label}
            initial={{ y: 10, opacity: 0, filter: 'blur(3px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            exit={{ y: -10, opacity: 0, filter: 'blur(3px)' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="text-sheen block"
          >
            {label}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function LunaMark({ working }: { working?: boolean }) {
  return (
    <div className="relative grid h-7 w-7 shrink-0 place-items-center">
      {working && <span className="animate-halo absolute inset-[-5px] rounded-full bg-primary/40 blur-md" />}
      <Logo working={working} className="relative h-7 w-7" />
    </div>
  );
}
