import { useState } from 'react';
import { Minus, Plus } from '@phosphor-icons/react';
import {
  atendimentoPassos,
  objecoesData,
  resumoDiarioTemplate,
  retomadasPosOrcamento,
  umblerTags,
} from '../data/playbookData';
import { CopyButton } from './CopyButton';

type AttendanceTab = 'fluxo' | 'retomadas' | 'objecoes' | 'resumo';

export function AttendanceSection() {
  const [activeTab, setActiveTab] = useState<AttendanceTab>('fluxo');
  const [openObjection, setOpenObjection] = useState<number | null>(0);

  const tabs: { id: AttendanceTab; label: string }[] = [
    { id: 'fluxo', label: 'Fluxo em 6 Passos' },
    { id: 'retomadas', label: 'Retomadas (+1 a +14d)' },
    { id: 'objecoes', label: 'Contorno de Objeções' },
    { id: 'resumo', label: 'Resumo Diário e Etiquetas' },
  ];

  return (
    <div className="space-y-6">
      {/* Sub-navigation tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F7F6F3] border border-[#EAEAEA] rounded-[8px]">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-[5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                isActive
                  ? 'bg-[#111111] text-white'
                  : 'text-[#787774] hover:text-[#111111] hover:bg-white/60'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Panel 1: 6-step attendance workflow */}
      {activeTab === 'fluxo' && (
        <div className="bg-white border border-[#EAEAEA] rounded-[10px] p-6 sm:p-8">
          <div className="pb-5 mb-6 border-b border-[#EAEAEA] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <h3 className="font-serif text-2xl font-medium text-[#111111]">
                Da resposta ao fechamento
              </h3>
              <p className="text-sm text-[#787774] mt-1">
                Mudança central: convidar para conhecer o espaço antes de reduzir o valor.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {atendimentoPassos.map((item) => (
              <div
                key={item.step}
                className="p-5 bg-[#FBFBFA] border border-[#EAEAEA] rounded-[8px] flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#787774]">
                    <span className="font-mono font-medium text-[#111111] tabular-nums">
                      Passo {item.step}
                    </span>
                    {item.meta && <span className="truncate">{item.meta}</span>}
                  </div>
                  <h4 className="text-base font-semibold text-[#111111] leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-sm text-[#2F3437] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Panel 2: Follow-ups after quote */}
      {activeTab === 'retomadas' && (
        <div className="bg-white border border-[#EAEAEA] rounded-[10px] overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-[#EAEAEA] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <h3 className="font-serif text-2xl font-medium text-[#111111]">
                Retomadas depois do orçamento
              </h3>
              <p className="text-sm text-[#787774] mt-1">
                Cada contato leva um elemento novo. Textos exigem modelo aprovado após janela de 24h.
              </p>
            </div>
            <span className="font-mono text-xs text-[#787774] whitespace-nowrap shrink-0">
              4 pontos de contato
            </span>
          </div>

          <div className="divide-y divide-[#EAEAEA]">
            {retomadasPosOrcamento.map((row) => (
              <div
                key={row.when}
                className="p-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#FBFBFA] transition-colors"
              >
                <div className="lg:w-56 shrink-0 space-y-0.5">
                  <div className="font-mono text-xs font-medium text-[#111111]">
                    {row.when}
                  </div>
                  <div className="text-xs text-[#787774]">{row.asset}</div>
                </div>

                <p className="flex-1 text-sm text-[#2F3437] leading-relaxed">
                  “{row.text}”
                </p>

                <div className="shrink-0">
                  <CopyButton text={row.text} label="Copiar resposta" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Panel 3: Objections Accordion (clean border-bottom + plus/minus per minimalist-ui) */}
      {activeTab === 'objecoes' && (
        <div className="bg-white border border-[#EAEAEA] rounded-[10px] p-6 sm:p-8">
          <div className="pb-5 border-b border-[#EAEAEA] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <h3 className="font-serif text-2xl font-medium text-[#111111]">
                Respostas para as objeções
              </h3>
              <p className="text-sm text-[#787774] mt-1">
                Argumentos diretos para proteger margem, valorizar inclusão completa e puxar visita.
              </p>
            </div>
            <span className="font-mono text-xs text-[#787774] whitespace-nowrap shrink-0">
              5 cenários frequentes
            </span>
          </div>

          <div>
            {objecoesData.map((item, idx) => {
              const isOpen = openObjection === idx;
              return (
                <div key={item.objection} className="border-b border-[#EAEAEA] last:border-b-0">
                  <button
                    type="button"
                    onClick={() => setOpenObjection(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="font-mono text-xs text-[#787774] tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-base font-medium text-[#111111] group-hover:text-[#787774] transition-colors">
                        A mãe diz: {item.objection}
                      </span>
                    </div>
                    <span className="text-[#111111] shrink-0">
                      {isOpen ? (
                        <Minus size={16} weight="bold" />
                      ) : (
                        <Plus size={16} weight="bold" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-6 pl-0 sm:pl-9 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-1 max-w-2xl">
                        <span className="text-xs font-medium text-[#787774]">
                          Resposta da Juliana
                        </span>
                        <p className="text-[15px] leading-relaxed text-[#2F3437]">
                          “{item.response}”
                        </p>
                      </div>
                      <CopyButton
                        text={item.response}
                        label="Copiar resposta"
                        className="self-start"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Panel 4: Daily Summary Template & Umbler Tags */}
      {activeTab === 'resumo' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white border border-[#EAEAEA] rounded-[10px] overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#F7F6F3] border-b border-[#EAEAEA]">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#DCDAD4]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#DCDAD4]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#DCDAD4]" />
                </div>
                <span className="text-xs font-medium text-[#111111]">
                  Resumo diário (preenchimento em 1 minuto)
                </span>
              </div>
              <CopyButton
                text={resumoDiarioTemplate}
                label="Copiar modelo"
                variant="solid"
              />
            </div>

            <div className="p-6 space-y-4">
              <p className="text-sm text-[#787774]">
                Substitui perguntas soltas no grupo (como ocorreu em 11 e 15/12) por um fechamento diário objetivo.
              </p>
              <pre className="p-4 bg-[#FBFBFA] border border-[#EAEAEA] rounded-[6px] font-mono text-xs sm:text-[13px] leading-relaxed text-[#111111] whitespace-pre-wrap">
                {resumoDiarioTemplate}
              </pre>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#EAEAEA] rounded-[10px] p-6 space-y-5">
            <div className="pb-4 border-b border-[#EAEAEA]">
              <h3 className="font-serif text-xl font-medium text-[#111111]">
                Etiquetas na Umbler
              </h3>
              <p className="text-xs text-[#787774] mt-1">
                Uma etiqueta por fila somada às etiquetas já existentes de pacote e mês da festa. Sem nova implementação.
              </p>
            </div>

            <div className="divide-y divide-[#EAEAEA]">
              {umblerTags.map((item) => (
                <div
                  key={item.tag}
                  className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                >
                  <code className="font-mono text-xs px-2 py-1 bg-[#F7F6F3] border border-[#EAEAEA] rounded-[4px] text-[#111111]">
                    {item.tag}
                  </code>
                  <span className="text-xs text-[#787774] text-right">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
