import { CalendarCheck, ClipboardList, MessageSquare } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Entre em contato.',
    description:
      'Fale com nossa equipe e consulte a disponibilidade de atendimento.',
    icon: MessageSquare,
  },
  {
    number: '02',
    title: 'Agende sua avaliação.',
    description:
      'Consulte os horários e informações necessárias para seu atendimento.',
    icon: CalendarCheck,
  },
  {
    number: '03',
    title: 'Inicie seu acompanhamento.',
    description:
      'O profissional avaliará suas necessidades e orientará o plano de tratamento adequado.',
    icon: ClipboardList,
  },
] as const;

export function HowItWorksSection() {
  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-[#F4F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-2xl mb-10 sm:mb-16">
          <p className="text-[13px] font-semibold text-[#0E7490] mb-2.5 sm:mb-3">
            Como funciona
          </p>
          <h2 className="font-display font-bold text-[#0B1F3A] text-[clamp(1.7rem,3vw,2.6rem)] leading-[1.15] tracking-[-0.02em]">
            Seu primeiro passo começa aqui.
          </h2>
          <p className="mt-3.5 sm:mt-4 text-[15px] sm:text-[15.5px] leading-[1.65] sm:leading-[1.68] text-[#334E68]">
            Se esta é a sua primeira experiência com fisioterapia, veja como é simples dar início
            ao atendimento na Fisioclinica.
          </p>
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-7 sm:gap-10 lg:gap-12">
          {/* Linha conectora vertical no mobile */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-7 bottom-12 left-[27px] w-px bg-[#CBD8E3]"
          />

          {/* Linha conectora horizontal discreta no desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[34px] left-[56px] right-[56px] h-px bg-[#CBD8E3]"
          />

          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative flex flex-row lg:flex-col items-start gap-4 lg:gap-0">
                <div className="flex items-center gap-4 lg:mb-7 relative z-10 shrink-0">
                  <span className="w-14 h-14 lg:w-[68px] lg:h-[68px] rounded-2xl bg-white border border-[#D8E6EE] shadow-[0_10px_24px_-14px_rgba(11,31,58,0.16)] inline-flex items-center justify-center font-display text-[19px] lg:text-[22px] font-bold text-[#0B1F3A] tabular-nums shrink-0">
                    {step.number}
                  </span>
                  <span className="hidden lg:inline-flex w-10 h-10 rounded-full bg-[#F4F7FA] text-[#0E7490] items-center justify-center">
                    <Icon className="w-[18px] h-[18px]" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                </div>

                <div className="pt-0.5 lg:pt-0">
                  <div className="flex items-center gap-2 lg:block">
                    <Icon className="w-4 h-4 text-[#0E7490] lg:hidden shrink-0" strokeWidth={1.8} aria-hidden="true" />
                    <h3 className="font-display text-[18px] sm:text-[21px] font-semibold text-[#0B1F3A] leading-[1.25]">
                      {step.title}
                    </h3>
                  </div>

                  <p className="mt-2 lg:mt-3 text-[14.5px] sm:text-[15px] leading-[1.62] sm:leading-[1.68] text-[#334E68] max-w-[36ch]">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
