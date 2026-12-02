import { IconCaret, IconTick } from './icons';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@project/components/ui/dropdown-menu';

export type Effort = 'low' | 'standard' | 'high';
const OPTIONS: { id: Effort; label: string; note: string }[] = [
  { id: 'low', label: 'Low', note: 'Fastest, short answers' },
  { id: 'standard', label: 'Standard', note: 'Balanced for most tasks' },
  { id: 'high', label: 'High', note: 'Deepest reasoning' },
];

export function ModelPicker({ value, onChange }: { value: Effort; onChange: (e: Effort) => void }) {
  const current = OPTIONS.find(o => o.id === value)!;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-muted-foreground outline-none transition-colors hover:bg-secondary hover:text-foreground">
        <span className="text-foreground">GPT-6 Luna</span>
        <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[11px] text-primary">{current.label}</span>
        <IconCaret className="h-3.5 w-3.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuLabel className="text-xs font-medium text-muted-foreground">Reasoning effort</DropdownMenuLabel>
        {OPTIONS.map(o => (
          <DropdownMenuItem key={o.id} onClick={() => onChange(o.id)} className="flex items-start gap-2">
            <div className="flex-1">
              <div className="text-sm">{o.label}</div>
              <div className="text-xs text-muted-foreground">{o.note}</div>
            </div>
            {o.id === value && <IconTick className="mt-0.5 h-4 w-4 text-primary" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
