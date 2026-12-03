import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FolderCheck, Pause, Play, RotateCcw } from 'lucide-react';
import { UI_STRINGS, type UiStrings } from '../data/translations';
import type { InteractiveSandboxId } from '../types/portfolio';

interface InteractiveDemoSandboxProps {
  sandboxId: InteractiveSandboxId;
  ui?: UiStrings['sandboxes'];
}

/* -------------------------------------------------------------------------- */
/* 1. AutoSort Python Interactive File Organizer Simulator                    */
/* -------------------------------------------------------------------------- */
interface RawFileItem {
  name: string;
  targetFolder: string;
  renamed: string;
}

const SAMPLE_FILES: RawFileItem[] = [
  { name: 'inbound_webhook_lead.json', targetFolder: 'NexFlow_Automate/Qualified/', renamed: '2026-12_Lead_Scored_CRM.json' },
  { name: 'contract_clause_packet.pdf', targetFolder: 'NexFlow_Intelligence/RAG/', renamed: '2026-12_Contract_Indexed.pdf' },
  { name: 'support_ticket_export.csv', targetFolder: 'NexFlow_Automate/Routing/', renamed: '2026-12_Ticket_Categorized.csv' },
  { name: 'erp_inventory_feed.xlsx', targetFolder: 'NexFlow_Automate/Sync/', renamed: '2026-12_ERP_Synced_Clean.xlsx' },
  { name: 'agent_approval_audit.json', targetFolder: 'NexFlow_Systems/Logs/', renamed: '2026-12_Action_Approved_Log.json' },
];

const AutoSortSandbox: React.FC<{ strings: UiStrings['sandboxes']['autosort'] }> = ({ strings }) => {
  const [sorted, setSorted] = useState(false);

  return (
    <div className="p-4 sm:p-6 bg-slate-50 dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mono text-blue-600 dark:text-blue-400">
            nexflow-worker --pipeline automate-classify --n8n
          </p>
          <p className="text-xs text-slate-600 dark:text-zinc-300 mt-0.5">
            {sorted ? strings.doneStatus : strings.readyStatus}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSorted((s) => !s)}
          className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
        >
          {sorted ? (
            <>
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{strings.resetBtn}</span>
            </>
          ) : (
            <>
              <FolderCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{strings.runBtn}</span>
            </>
          )}
        </button>
      </div>

      <div className="space-y-2">
        {SAMPLE_FILES.map((file) => (
          <div
            key={file.name}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-lg bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 text-xs font-mono"
          >
            <span className="text-slate-600 dark:text-zinc-400">
              {sorted ? `${file.targetFolder}${file.renamed}` : `./inbox_raw/${file.name}`}
            </span>
            <span
              className={`font-semibold ${
                sorted ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
              }`}
            >
              {sorted ? strings.routedBadge : strings.queuedBadge}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Bot IA Discord / Telegram Interactive Simulator                         */
/* -------------------------------------------------------------------------- */
const DiscordBotSandbox: React.FC<{ strings: UiStrings['sandboxes']['assistant'] }> = ({
  strings,
}) => {
  const [quizIdx, setQuizIdx] = useState(0);
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(100);

  const quizzes = strings.quizzes;
  const quiz = quizzes[quizIdx] ?? quizzes[0];
  const pickedOption = pickedIdx !== null ? quiz.options[pickedIdx] : null;

  const handleAnswer = (optIdx: number, opt: string) => {
    setPickedIdx(optIdx);
    if (opt === quiz.correct) {
      setScore((s) => s + 25);
    }
  };

  const switchCmd = (idx: number) => {
    setQuizIdx(idx);
    setPickedIdx(null);
  };

  return (
    <div className="p-4 sm:p-6 bg-slate-50 dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {quizzes.map((q, idx) => (
            <button
              key={q.cmd}
              type="button"
              onClick={() => switchCmd(idx)}
              className={`px-3 py-1.5 min-h-[36px] text-xs font-mono font-medium rounded-lg border transition-colors cursor-pointer ${
                quizIdx === idx
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white dark:bg-zinc-950 text-slate-700 dark:text-zinc-200 border-slate-200 dark:border-zinc-700'
              }`}
            >
              {q.cmd}
            </button>
          ))}
        </div>

        <span className="text-xs font-mono tabular-nums font-semibold text-slate-700 dark:text-zinc-200">
          {strings.checksLabel} {score} pts
        </span>
      </div>

      <div className="p-4 rounded-xl bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 space-y-3">
        <p className="text-xs font-mono text-blue-600 dark:text-blue-400">
          {strings.consoleTitle}
        </p>
        <p className="text-xs text-slate-500 dark:text-zinc-400">{quiz.position}</p>
        <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100">{quiz.question}</p>

        <div className="flex flex-wrap gap-2 pt-1">
          {quiz.options.map((opt, optIdx) => {
            const isSelected = pickedIdx === optIdx;
            const isCorrect = opt === quiz.correct;
            let btnStyle =
              'bg-slate-100 dark:bg-zinc-800 text-slate-800 dark:text-zinc-100 border-slate-200 dark:border-zinc-700 hover:border-blue-500';
            if (pickedIdx !== null && isCorrect) {
              btnStyle = 'bg-emerald-600 text-white border-emerald-600';
            } else if (isSelected && !isCorrect) {
              btnStyle = 'bg-rose-600 text-white border-rose-600';
            }
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleAnswer(optIdx, opt)}
                className={`px-3.5 py-2 min-h-[38px] text-xs font-mono font-semibold rounded-lg border transition-colors cursor-pointer ${btnStyle}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {pickedOption !== null && (
          <p className="text-xs text-slate-600 dark:text-zinc-300 pt-1">
            {pickedOption === quiz.correct ? strings.verifiedPrefix : strings.notePrefix}
            {quiz.explanation}
          </p>
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. Operational Capacity Estimator                                          */
/* -------------------------------------------------------------------------- */
const VitrineCalcSandbox: React.FC<{ strings: UiStrings['sandboxes']['capacity'] }> = ({
  strings,
}) => {
  const [minutesPerDay, setMinutesPerDay] = useState(40);
  const [daysPerMonth, setDaysPerMonth] = useState(20);

  const hoursPerMonth = ((minutesPerDay * daysPerMonth) / 60).toFixed(1);
  const hoursPerYear = ((minutesPerDay * daysPerMonth * 12) / 60).toFixed(0);

  return (
    <div className="p-4 sm:p-6 bg-slate-50 dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5 text-xs text-slate-600 dark:text-zinc-300">
          <span>
            {strings.manualLabel}{' '}
            <strong className="font-mono text-slate-900 dark:text-zinc-100">
              {minutesPerDay} {strings.minPerDayUnit}
            </strong>
          </span>
          <input
            type="range"
            min="10"
            max="120"
            step="5"
            value={minutesPerDay}
            onChange={(e) => setMinutesPerDay(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>

        <label className="block space-y-1.5 text-xs text-slate-600 dark:text-zinc-300">
          <span>
            {strings.daysLabel}{' '}
            <strong className="font-mono text-slate-900 dark:text-zinc-100">
              {daysPerMonth} {strings.daysPerMonthUnit}
            </strong>
          </span>
          <input
            type="range"
            min="5"
            max="30"
            step="1"
            value={daysPerMonth}
            onChange={(e) => setDaysPerMonth(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-4 rounded-xl bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800">
          <p className="text-xs text-slate-500 dark:text-zinc-400">{strings.monthlyTitle}</p>
          <p className="font-display text-2xl font-bold text-blue-600 dark:text-blue-400 tabular-nums mt-1">
            {hoursPerMonth} {strings.hrsMoUnit}
          </p>
        </div>
        <div className="p-4 rounded-xl bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800">
          <p className="text-xs text-slate-500 dark:text-zinc-400">{strings.annualTitle}</p>
          <p className="font-display text-2xl font-bold text-slate-900 dark:text-zinc-50 tabular-nums mt-1">
            {hoursPerYear} {strings.hrsYrUnit}
          </p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Legacy Sandboxes Kept For Custom Demos                                     */
/* -------------------------------------------------------------------------- */
const ROWS = 8;
const COLS = 12;
const START_KEY = '1,1';
const END_KEY = '6,10';

function bfsPath(walls: Set<string>): { visited: string[]; path: string[] } {
  const queue: string[] = [START_KEY];
  const seen = new Set<string>([START_KEY]);
  const parent = new Map<string, string>();
  const visitedOrder: string[] = [];
  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  while (queue.length > 0) {
    const curr = queue.shift()!;
    visitedOrder.push(curr);
    if (curr === END_KEY) break;
    const [r, c] = curr.split(',').map(Number);
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
      const next = `${nr},${nc}`;
      if (walls.has(next) || seen.has(next)) continue;
      seen.add(next);
      parent.set(next, curr);
      queue.push(next);
    }
  }
  const path: string[] = [];
  if (seen.has(END_KEY)) {
    let trace: string | undefined = END_KEY;
    while (trace) {
      path.unshift(trace);
      trace = parent.get(trace);
    }
  }
  return { visited: visitedOrder, path };
}

const PathfinderSandbox: React.FC = () => {
  const [walls, setWalls] = useState<Set<string>>(
    () => new Set(['0,4', '1,4', '2,4', '3,4', '4,4', '5,7', '4,7', '3,7', '6,7']),
  );
  const [result, setResult] = useState<{ visited: string[]; path: string[] } | null>(() =>
    bfsPath(new Set(['0,4', '1,4', '2,4', '3,4', '4,4', '5,7', '4,7', '3,7', '6,7'])),
  );
  const toggleWall = (key: string) => {
    if (key === START_KEY || key === END_KEY) return;
    setWalls((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      setResult(bfsPath(next));
      return next;
    });
  };
  const pathSet = useMemo(() => new Set(result?.path ?? []), [result]);
  const visitedSet = useMemo(() => new Set(result?.visited ?? []), [result]);
  return (
    <div className="p-4 bg-slate-50 dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800">
      <div
        className="grid gap-1 max-w-md mx-auto select-none"
        style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: ROWS * COLS }).map((_, idx) => {
          const r = Math.floor(idx / COLS);
          const c = idx % COLS;
          const key = `${r},${c}`;
          const isStart = key === START_KEY;
          const isEnd = key === END_KEY;
          const isWall = walls.has(key);
          const isPath = pathSet.has(key);
          const isVisited = visitedSet.has(key);
          let cellClass = 'bg-white dark:bg-zinc-800 border-slate-200 dark:border-zinc-700';
          if (isStart) cellClass = 'bg-emerald-600 text-white border-emerald-600 font-bold';
          else if (isEnd) cellClass = 'bg-amber-500 text-white border-amber-500 font-bold';
          else if (isWall) cellClass = 'bg-slate-800 dark:bg-zinc-950 border-slate-700';
          else if (isPath) cellClass = 'bg-blue-600 border-blue-600';
          else if (isVisited) cellClass = 'bg-blue-100 dark:bg-blue-950/60 border-blue-200';
          return (
            <button
              key={key}
              type="button"
              onClick={() => toggleWall(key)}
              className={`aspect-square rounded border text-[10px] font-mono flex items-center justify-center cursor-pointer ${cellClass}`}
            >
              {isStart ? 'A' : isEnd ? 'B' : ''}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const OrbitalSandbox: React.FC<{ strings: UiStrings['sandboxes']['orbital'] }> = ({ strings }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [running, setRunning] = useState(true);
  const runningRef = useRef(running);
  useEffect(() => {
    runningRef.current = running;
  }, [running]);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let rafId = 0;
    let a = 0;
    const draw = () => {
      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#2563eb';
      ctx.beginPath();
      ctx.arc(260, 140, 16, 0, Math.PI * 2);
      ctx.fill();
      if (runningRef.current) a += 0.02;
      ctx.fillStyle = '#93c5fd';
      ctx.beginPath();
      ctx.arc(260 + Math.cos(a) * 80, 140 + Math.sin(a) * 80, 7, 0, Math.PI * 2);
      ctx.fill();
      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, []);
  return (
    <div className="p-4 bg-slate-50 dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 space-y-3">
      <button
        type="button"
        onClick={() => setRunning((r) => !r)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-blue-600 text-white rounded-lg cursor-pointer"
      >
        {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        <span>{running ? strings.pause : strings.resume}</span>
      </button>
      <canvas ref={canvasRef} width={520} height={280} className="w-full max-w-lg mx-auto rounded-lg" />
    </div>
  );
};

export const InteractiveDemoSandbox: React.FC<InteractiveDemoSandboxProps> = ({
  sandboxId,
  ui = UI_STRINGS.en.sandboxes,
}) => {
  switch (sandboxId) {
    case 'autosort':
      return <AutoSortSandbox strings={ui.autosort} />;
    case 'discord-bot':
      return <DiscordBotSandbox strings={ui.assistant} />;
    case 'vitrine-calc':
      return <VitrineCalcSandbox strings={ui.capacity} />;
    case 'pathfinder':
      return <PathfinderSandbox />;
    case 'orbital':
      return <OrbitalSandbox strings={ui.orbital} />;
    default:
      return <AutoSortSandbox strings={ui.autosort} />;
  }
};
