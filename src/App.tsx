import { AttendanceSection } from './components/AttendanceSection';
import { Reveal } from './components/Reveal';
import { ScriptPlayground } from './components/ScriptPlayground';
import {
  diagnosticoInsights,
  filasData,
  regraGrupos,
} from './data/playbookData';

function getToneSurface(tone: 'red' | 'blue' | 'green' | 'yellow' | 'neutral') {
  switch (tone) {
    case 'red':
      return 'bg-[#FDEBEC] text-[#9F2F2D]';
    case 'blue':
      return 'bg-[#E1F3FE] text-[#1F6C9F]';
    case 'green':
      return 'bg-[#EDF3EC] text-[#346538]';
    case 'yellow':
      return 'bg-[#FBF3DB] text-[#956400]';
    default:
      return 'bg-[#F7F6F3] text-[#787774]';
  }
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#FBFBFA] text-[#2F3437] relative">
      {/* Subtle Ambient Radial Warmth (fixed, pointer-events-none) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none overflow-hidden z-0 no-print"
      >
        <div
          className="ambient-warmth absolute -top-40 right-[-10%] w-[640px] h-[640px] rounded-full opacity-[0.03]"
          style={{
            background:
              'radial-gradient(circle, #956400 0%, rgba(149, 100, 0, 0) 70%)',
          }}
        />
      </div>

      <main id="topo" className="relative z-10">
        {/* HERO SECTION */}
        <section className="editorial-grid-bg border-b border-[#EAEAEA]">
          <div className="max-w-5xl mx-auto px-6 py-20 lg:py-28 space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-medium tracking-[-0.03em] leading-[1.1] text-[#111111] [text-wrap:balance]">
                    Recuperação de base pelo WhatsApp e campanha perto das escolas
                  </h1>

                  <p className="text-base sm:text-[17px] leading-[1.65] text-[#2F3437] max-w-2xl">
                    A retomada começa por quem já pediu orçamento ou já esteve em uma festa — e não pelos 5.490 contatos de uma vez. O ritmo é de 20 pessoas por dia para a Juliana responder tudo com qualidade, enquanto os criativos perto das escolas entram em fevereiro na volta às aulas trabalhando presença de marca.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2 no-print">
                  <a
                    href="#scripts"
                    className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium bg-[#111111] text-white rounded-[5px] hover:bg-[#333333] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                  >
                    Ir para os Scripts
                  </a>
                </div>
              </div>

              {/* Minimalist Monochrome Continuous-Line Illustration with Single Offset Pastel Shape */}
              <div className="lg:col-span-4 flex items-center justify-center bg-white border border-[#EAEAEA] rounded-[10px] p-8">
                <svg
                  viewBox="0 0 240 220"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full max-w-[210px] h-auto"
                  role="img"
                  aria-label="Ilustração editorial minimalista representando a casa Princess House e o ciclo de atendimento"
                >
                  {/* Single offset geometric shape filled with muted pastel */}
                  <rect
                    x="118"
                    y="38"
                    width="82"
                    height="122"
                    rx="4"
                    fill="#FBF3DB"
                  />
                  {/* Continuous monochrome architectural line */}
                  <path
                    d="M42 172V88L120 34L198 88V172H42ZM94 172V122C94 107.641 105.641 96 120 96C134.359 96 146 107.641 146 122V172M120 56V74M108 66L120 56L132 66"
                    stroke="#111111"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="28"
                    y1="172"
                    x2="212"
                    y2="172"
                    stroke="#111111"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 01: DIAGNÓSTICO */}
        <section id="diagnostico" className="border-b border-[#EAEAEA]">
          <div className="max-w-5xl mx-auto px-6 py-24 space-y-12">
            <Reveal>
              <div className="max-w-2xl space-y-3">
                <div className="font-mono text-xs text-[#787774] tabular-nums">
                  01 · O porquê da abordagem
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#111111] [text-wrap:balance]">
                  O que já sabemos sobre a resposta das mães
                </h2>
                <p className="text-[15px] leading-[1.65] text-[#787774]">
                  Os testes recentes da própria equipe mostraram o que trava e o que abre diálogo no WhatsApp. Por isso o desenho desta operação evita envio frio de arte gráfica.
                </p>
              </div>
            </Reveal>

            {/* Asymmetric Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {diagnosticoInsights.map((item, idx) => (
                <Reveal key={item.id} delayMs={idx * 80}>
                  <article className="h-full bg-white border border-[#EAEAEA] rounded-[10px] p-6 sm:p-7 flex flex-col justify-between space-y-6 transition-shadow duration-200 hover:shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                    <div className="space-y-3">
                      <div className="text-xs font-mono text-[#787774]">
                        {item.date}
                      </div>
                      <h3 className="font-serif text-xl font-medium text-[#111111]">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#2F3437]">
                        {item.evidence}
                      </p>
                    </div>

                    <div
                      className={`px-3 py-2 rounded-[5px] text-xs font-medium ${getToneSurface(
                        item.tone
                      )}`}
                    >
                      Diretriz: {item.verdict}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delayMs={180}>
              <div className="bg-[#F7F6F3] border border-[#EAEAEA] rounded-[10px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-1.5 max-w-2xl">
                  <div className="text-xs font-mono text-[#787774]">
                    Regra de abertura
                  </div>
                  <p className="text-base sm:text-lg font-medium text-[#111111] leading-snug">
                    A primeira mensagem é sempre uma pergunta curta, com nome e sem imagem.
                  </p>
                </div>
                <p className="text-sm text-[#787774] sm:max-w-xs">
                  A oferta comercial só entra após a resposta da mãe ou no segundo toque, sete dias depois.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SECTION 02: FILAS E OFERTAS */}
        <section id="filas" className="bg-white border-b border-[#EAEAEA]">
          <div className="max-w-5xl mx-auto px-6 py-24 space-y-12">
            <Reveal>
              <div className="max-w-2xl space-y-3">
                <div className="font-mono text-xs text-[#787774] tabular-nums">
                  02 · Segmentação e ofertas
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#111111] [text-wrap:balance]">
                  Quem chamar, em qual ordem e com qual condição
                </h2>
                <p className="text-[15px] leading-[1.65] text-[#787774]">
                  A base é dividida em quatro filas ordenadas por proximidade de fechamento. A validade de 30/01 foi definida pela Elaine em 22/12 e substitui o prazo anterior de 30/12.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="border border-[#EAEAEA] rounded-[10px] overflow-x-auto bg-[#FBFBFA]">
                <table className="w-full text-left border-collapse min-w-[760px]">
                  <thead>
                    <tr className="border-b border-[#EAEAEA] bg-[#F7F6F3] text-xs font-medium text-[#787774]">
                      <th className="py-3.5 px-5 font-medium">Fila</th>
                      <th className="py-3.5 px-5 font-medium">Quem é</th>
                      <th className="py-3.5 px-5 font-medium">Oferta</th>
                      <th className="py-3.5 px-5 font-medium">Origem da lista</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAEAEA] bg-white text-sm">
                    {filasData.map((fila) => (
                      <tr
                        key={fila.id}
                        className="hover:bg-[#FBFBFA] transition-colors align-top"
                      >
                        <td className="py-5 px-5 whitespace-nowrap">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`font-mono text-xs px-2 py-0.5 rounded-[4px] tabular-nums ${getToneSurface(
                                fila.tone
                              )}`}
                            >
                              {fila.number}
                            </span>
                            <span className="font-semibold text-[#111111]">
                              {fila.name}
                            </span>
                          </div>
                        </td>
                        <td className="py-5 px-5 text-[#2F3437] leading-relaxed">
                          {fila.audience}
                        </td>
                        <td className="py-5 px-5 text-[#2F3437] leading-relaxed">
                          <div>{fila.offer}</div>
                          <div className="text-xs text-[#787774] mt-1">
                            {fila.ruleNote}
                          </div>
                        </td>
                        <td className="py-5 px-5 text-[#787774] leading-relaxed">
                          {fila.source}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>

            <Reveal delayMs={120}>
              <div className="bg-[#FBFBFA] border border-[#EAEAEA] rounded-[10px] p-6 space-y-2">
                <div className="font-mono text-xs text-[#1F6C9F] bg-[#E1F3FE] inline-block px-2 py-0.5 rounded-[4px]">
                  Filas 2 e 3 · Regra dos 2 meses
                </div>
                <h3 className="text-base font-semibold text-[#111111] pt-1">
                  Antecipação pelo mês do aniversário
                </h3>
                <p className="text-sm text-[#2F3437] leading-relaxed">
                  A conta é sempre dois meses antes: aniversariantes de março recebem contato em janeiro; as de abril, em fevereiro. A lógica segue a proposta da Elaine de abordar março já na abertura do ano.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SECTION 03: REGRAS DE ENVIO */}
        <section id="regras" className="border-b border-[#EAEAEA]">
          <div className="max-w-5xl mx-auto px-6 py-24 space-y-12">
            <Reveal>
              <div className="max-w-2xl space-y-3">
                <div className="font-mono text-xs text-[#787774] tabular-nums">
                  03 · Governança operacional
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#111111] [text-wrap:balance]">
                  Regras obrigatórias de envio
                </h2>
                <p className="text-[15px] leading-[1.65] text-[#787774]">
                  Critérios técnicos e de atendimento que protegem o número oficial contra bloqueios na Meta, mantêm a privacidade das crianças e evitam atritos no fluxo da Umbler.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {regraGrupos.map((group, idx) => (
                <Reveal key={group.title} delayMs={idx * 80}>
                  <div className="h-full bg-white border border-[#EAEAEA] rounded-[10px] p-6 sm:p-7 space-y-5">
                    <h3 className="font-serif text-xl font-medium text-[#111111] pb-4 border-b border-[#EAEAEA]">
                      {group.title}
                    </h3>

                    <div className="space-y-5">
                      {group.items.map((rule) => (
                        <div key={rule.number} className="space-y-1">
                          <div className="flex items-baseline gap-2.5">
                            <span className="font-mono text-xs text-[#787774] tabular-nums shrink-0">
                              {rule.number}
                            </span>
                            <h4 className="text-sm font-semibold text-[#111111]">
                              {rule.label}
                            </h4>
                          </div>
                          <p className="text-sm text-[#787774] leading-relaxed pl-6">
                            {rule.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 04: MENSAGENS PRONTAS (INTERACTIVE SCRIPT HUB) */}
        <section id="scripts" className="bg-white border-b border-[#EAEAEA]">
          <div className="max-w-5xl mx-auto px-6 py-24 space-y-10">
            <Reveal>
              <div className="max-w-2xl space-y-3">
                <div className="font-mono text-xs text-[#787774] tabular-nums">
                  04 · Ferramenta diária de disparos
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#111111] [text-wrap:balance]">
                  Mensagens prontas para copiar e enviar
                </h2>
                <p className="text-[15px] leading-[1.65] text-[#787774]">
                  Os campos entre colchetes viram variáveis no cadastro da Meta. Selecione a fila abaixo para copiar o modelo oficial ou preencha os campos para gerar a mensagem nominal na hora.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <ScriptPlayground />
            </Reveal>
          </div>
        </section>

        {/* SECTION 05: ATENDIMENTO DA JULIANA */}
        <section id="atendimento" className="border-b border-[#EAEAEA]">
          <div className="max-w-5xl mx-auto px-6 py-24 space-y-12">
            <Reveal>
              <div className="max-w-2xl space-y-3">
                <div className="font-mono text-xs text-[#787774] tabular-nums">
                  05 · Conversão após a resposta
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#111111] [text-wrap:balance]">
                  Atendimento da Juliana: visita antes de desconto
                </h2>
                <p className="text-[15px] leading-[1.65] text-[#787774]">
                  Em vez de enviar orçamento, dar um “oi” e logo baixar o valor, a mudança central é convidar a mãe para conhecer a casa. O ticket médio caiu para perto de R$ 2.857 em dezembro, e o pacote Prime entrega cerca de 30% de margem contra 15% a 20% do VIP.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <AttendanceSection />
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  );
}
