import { useMemo, useState } from 'react';
import { Eraser, Warning } from '@phosphor-icons/react';
import { OPT_OUT_LINE, scriptsData, type QueueScripts } from '../data/playbookData';
import { CopyButton } from './CopyButton';

type VariableMap = {
  nome: string;
  aniversariante: string;
  convidada: string;
  mes_ano: string;
};

const VARIABLE_META: Record<
  keyof VariableMap,
  { token: string; label: string; placeholder: string }
> = {
  nome: { token: '[nome]', label: 'Nome da mãe', placeholder: 'Ex.: Mariana' },
  aniversariante: {
    token: '[aniversariante]',
    label: 'Aniversariante',
    placeholder: 'Ex.: Sofia',
  },
  convidada: {
    token: '[convidada]',
    label: 'Nome da convidada',
    placeholder: 'Ex.: Laura',
  },
  mes_ano: {
    token: '[mês e ano]',
    label: 'Mês e ano da última festa',
    placeholder: 'Ex.: março de 2025',
  },
};

function interpolateText(text: string, vars: VariableMap): string {
  return text
    .replace(/\[nome\]/g, vars.nome.trim() || '[nome]')
    .replace(/\[aniversariante\]/g, vars.aniversariante.trim() || '[aniversariante]')
    .replace(/\[convidada\]/g, vars.convidada.trim() || '[convidada]')
    .replace(/\[mês e ano\]/g, vars.mes_ano.trim() || '[mês e ano]');
}

function renderFormattedMessage(text: string, vars: VariableMap) {
  const filled = interpolateText(text, vars);
  const parts = filled.split(/(\[[^\]]+\])/g);

  return parts.map((part, idx) => {
    if (part.startsWith('[') && part.endsWith(']')) {
      return (
        <span
          key={idx}
          className="font-mono text-[0.9em] bg-[#FBF3DB] text-[#956400] px-1.5 py-0.5 rounded-[4px]"
        >
          {part}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function ScriptPlayground() {
  const [activeQueueId, setActiveQueueId] = useState<QueueScripts['id']>('fila1');
  const [vars, setVars] = useState<VariableMap>({
    nome: '',
    aniversariante: '',
    convidada: '',
    mes_ano: '',
  });

  const activeQueue = useMemo(
    () => scriptsData.find((q) => q.id === activeQueueId) ?? scriptsData[0],
    [activeQueueId]
  );

  const hasAnyFilled = Object.values(vars).some((v) => v.trim().length > 0);

  const handleClear = () => {
    setVars({ nome: '', aniversariante: '', convidada: '', mes_ano: '' });
  };

  return (
    <div className="space-y-6">
      {/* Queue Selector Bar */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F7F6F3] border border-[#EAEAEA] rounded-[8px]">
        {scriptsData.map((queue) => {
          const isActive = queue.id === activeQueueId;
          return (
            <button
              key={queue.id}
              type="button"
              onClick={() => setActiveQueueId(queue.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-[5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                isActive
                  ? 'bg-[#111111] text-white'
                  : 'text-[#787774] hover:text-[#111111] hover:bg-white/60'
              }`}
            >
              {queue.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Queue Context & Variable Customizer */}
      <div className="bg-white border border-[#EAEAEA] rounded-[10px] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5 border-b border-[#EAEAEA]">
          <div>
            <h3 className="font-serif text-2xl font-medium tracking-tight text-[#111111]">
              {activeQueue.label}
            </h3>
            <p className="text-sm text-[#787774] mt-1">{activeQueue.subtitle}</p>
          </div>
          <span className="font-mono text-xs text-[#787774] whitespace-nowrap shrink-0">
            {activeQueue.messages.length}{' '}
            {activeQueue.messages.length === 1 ? 'texto aprovado' : 'textos na sequência'}
          </span>
        </div>

        {/* Optional Live Variable Filler */}
        {activeQueue.variables.length > 0 && (
          <div className="bg-[#FBFBFA] border border-[#EAEAEA] rounded-[8px] p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs text-[#787774]">
                <span className="font-medium text-[#111111]">
                  Preenchimento opcional para envio rápido
                </span>
                <span className="mx-1.5" aria-hidden="true">
                  ·
                </span>
                <span>Deixe em branco para copiar com variáveis da Meta</span>
              </div>
              {hasAnyFilled && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#787774] hover:text-[#111111] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Eraser size={14} weight="bold" />
                  <span>Limpar campos</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {activeQueue.variables.map((varKey) => {
                const meta = VARIABLE_META[varKey];
                return (
                  <label key={varKey} className="block space-y-1">
                    <span className="flex items-center justify-between text-xs text-[#787774]">
                      <span>{meta.label}</span>
                      <span className="font-mono text-[11px] text-[#956400]">
                        {meta.token}
                      </span>
                    </span>
                    <input
                      type="text"
                      value={vars[varKey]}
                      onChange={(e) =>
                        setVars((prev) => ({ ...prev, [varKey]: e.target.value }))
                      }
                      placeholder={meta.placeholder}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#EAEAEA] rounded-[5px] text-[#111111] placeholder:text-[#787774]/60 focus:outline-none focus:border-[#111111] transition-colors"
                    />
                  </label>
                );
              })}
            </div>
          </div>
        )}

        {/* Rule Alert if present */}
        {activeQueue.ruleAlert && (
          <div className="flex items-start gap-3 p-4 bg-[#FDEBEC] border border-[#9F2F2D]/15 rounded-[8px] text-[#9F2F2D]">
            <Warning size={18} weight="bold" className="shrink-0 mt-0.5" />
            <p className="text-sm leading-relaxed font-medium">{activeQueue.ruleAlert}</p>
          </div>
        )}

        {/* Messages Grid inside Faux-OS Minimalist Containers */}
        <div
          className={`grid gap-6 ${
            activeQueue.messages.length > 1 ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {activeQueue.messages.map((msg) => {
            const fullCopyText = msg.includeOptOut
              ? `${interpolateText(msg.body, vars)}\n\n${OPT_OUT_LINE}`
              : interpolateText(msg.body, vars);

            return (
              <div
                key={msg.id}
                className="flex flex-col justify-between bg-white border border-[#EAEAEA] rounded-[8px] overflow-hidden transition-shadow duration-200 hover:shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
              >
                {/* Faux-OS Window Chrome */}
                <div className="flex items-center justify-between gap-4 px-4 py-3 bg-[#F7F6F3] border-b border-[#EAEAEA]">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#DCDAD4]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#DCDAD4]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#DCDAD4]" />
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#787774] truncate">
                      <span className="font-medium text-[#111111] truncate">
                        {msg.timing}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[11px] truncate">
                        {msg.templateType}
                      </span>
                    </div>
                  </div>
                  <CopyButton
                    text={fullCopyText}
                    label="Copiar texto"
                    variant="solid"
                  />
                </div>

                {/* Message Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
                  <p className="text-[15px] leading-[1.65] text-[#2F3437]">
                    {renderFormattedMessage(msg.body, vars)}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-[#EAEAEA]">
                    {msg.includeOptOut && (
                      <p className="text-xs font-mono text-[#787774]">
                        {OPT_OUT_LINE}
                      </p>
                    )}
                    {msg.note && (
                      <p className="text-xs text-[#956400] bg-[#FBF3DB] px-3 py-2 rounded-[4px]">
                        {msg.note}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
