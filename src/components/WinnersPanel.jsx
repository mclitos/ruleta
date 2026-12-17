import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Trash, Trophy } from './icons';
import { cardInkFor, copyText, formatTime } from '../lib/utils';

function winnersToText(winners) {
  const lines = winners
    .slice()
    .reverse()
    .map((winner, index) => `${index + 1}. ${winner.name} — ${formatTime(winner.at)}`);
  return [`Lista de Ganadores (${winners.length})`, ...lines].join('\n');
}

/**
 * The stored history can reach 500 entries; rendering that many animated rows
 * makes every insert recompute the layout of all of them. Showing the newest
 * slice keeps the panel cheap while Copiar still exports the whole history.
 */
const VISIBLE_LIMIT = 80;

export function WinnersPanel({ winners, palette, onClear }) {
  const [copyState, setCopyState] = useState('idle');
  const listRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  useEffect(() => {
    listRef.current?.scrollTo({ left: 0 });
  }, [winners[0]?.id]);

  const handleCopy = async () => {
    if (winners.length === 0) return;
    const ok = await copyText(winnersToText(winners));
    setCopyState(ok ? 'copied' : 'failed');
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopyState('idle'), 1800);
  };

  const copyLabel = copyState === 'copied' ? 'Copiado' : copyState === 'failed' ? 'Falló' : 'Copiar';
  const isEmpty = winners.length === 0;
  const visible = winners.slice(0, VISIBLE_LIMIT);
  const hidden = winners.length - visible.length;

  return (
    <div
      className="flex flex-col gap-4 rounded-3xl border border-transparent p-4 md:flex-row md:items-center md:gap-6 md:px-6"
      style={{
        background: `linear-gradient(var(--surface), var(--surface)) padding-box,
          linear-gradient(90deg, ${palette.length === 1 ? `${palette[0]}, ${palette[0]}` : palette.join(', ')}) border-box`,
      }}
    >
      <header className="flex flex-wrap items-center justify-between gap-2 md:shrink-0 md:flex-col md:items-start">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-xl bg-accent/12 text-accent">
            <Trophy size={18} />
          </span>
          <div>
            <h2 className="text-sm font-extrabold tracking-wide text-ink">Ganadores</h2>
            <p className="text-xs font-medium text-ink-soft">
              {winners.length === 0
                ? 'Sin sorteos todavía'
                : `${winners.length} ${winners.length === 1 ? 'guardado' : 'guardados'}`}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={handleCopy}
            disabled={isEmpty}
            aria-label="Lista de Ganadores"
            title="Lista de Ganadores"
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-bold text-ink-soft transition hover:bg-surface-2 hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
          >
            {copyState === 'copied' ? <Check size={14} /> : <Copy size={14} />}
            <span aria-hidden="true">{copyLabel}</span>
          </button>
          <button
            type="button"
            onClick={onClear}
            disabled={isEmpty}
            aria-label="Limpiar lista de ganadores"
            title="Limpiar lista de ganadores"
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-bold text-ink-soft transition hover:bg-surface-2 hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Trash size={14} />
            <span aria-hidden="true">Limpiar</span>
          </button>
        </div>
        <p role="status" aria-live="polite" className="sr-only">
          {copyState === 'copied'
            ? 'Lista de Ganadores copiada al portapapeles'
            : copyState === 'failed'
              ? 'No se pudo copiar'
              : ''}
        </p>
      </header>

      {isEmpty ? (
        <p className="text-sm text-ink-soft">
          El historial está vacío. Cada ganador aparece acá con la hora del sorteo.
        </p>
      ) : (
        <div className="min-w-0 flex-1">
          <ol
            ref={listRef}
            aria-label="Ganadores por ronda"
            tabIndex={0}
            className="flex gap-4 overflow-x-auto py-1"
          >
            <AnimatePresence initial={false}>
              {visible.map((winner, index) => {
                const number = winners.length - index;
                const color = palette[(number - 1) % palette.length];
                return (
                  <motion.li
                    key={winner.id}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="grid max-w-full shrink-0 gap-1 rounded-2xl px-4 py-2.5"
                    style={{ backgroundColor: color, color: cardInkFor(color) }}
                  >
                    <span className="text-xs font-semibold tabular-nums">
                      {index === 0 && 'Último ganador · '}Ronda {number} · {formatTime(winner.at)}
                    </span>
                    <span className="truncate font-bold" title={winner.name}>{winner.name}</span>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ol>
          {hidden > 0 && (
            <p className="pt-2 text-xs text-ink-soft">
              Mostrando los últimos {VISIBLE_LIMIT} de {winners.length}. Copiar incluye todo.
            </p>
          )}
          <p className="mt-1 text-xs text-ink-soft">Limpiar borra el historial para siempre.</p>
        </div>
      )}
    </div>
  );
}
