import { Heart, ShieldCheck, Smile, UserCheck } from 'lucide-react';

const DIFFERENTIALS = [
  {
    title: 'Atendimento humanizado',
    description:
      'Acolhimento e respeito desde o primeiro contato, valorizando um ambiente tranquilo e seguro.',
    icon: Heart,
  },
  {
    title: 'Atenção às necessidades individuais',
    description:
      'Cada acompanhamento parte da escuta cuidadosa e das características particulares de cada paciente.',
    icon: UserCheck,
  },
  {
    title: 'Acompanhamento profissional',
    description:
      'Condução ética e orientações claras em cada etapa do cuidado fisioterapêutico.',
    icon: ShieldCheck,
  },
  {
    title: 'Foco na qualidade de vida',
    description:
      'Apoio contínuo à mobilidade, ao conforto e à autonomia nas atividades do cotidiano.',
    icon: Smile,
  },
] as const;

export function DifferentialsSection() {
  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-white border-t border-[#EBF3F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 sm:gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#0E7490] mb-2.5 sm:mb-3">
              Nosso cuidado
            </p>
            <h2 className="font-display font-bold text-[#0B1F3A] text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.02em]">
              Cuidado que começa com atenção.
            </h2>
          </div>
          <p className="text-[14.5px] sm:text-[15px] leading-[1.65] text-[#334E68] max-w-md">
            Trabalhamos com responsabilidade e comunicação clara para que você se sinta orientado
            em cada momento do seu atendimento.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#D8E6EE]">
          {DIFFERENTIALS.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`py-5 sm:py-10 flex flex-row sm:flex-col items-start gap-4 sm:gap-0 ${
                  index !== 0 ? 'lg:pl-8 lg:border-l lg:border-[#D8E6EE]' : ''
                } ${index % 2 === 1 ? 'sm:pl-8 sm:border-l sm:border-[#D8E6EE]' : ''} ${
                  index > 0 ? 'border-t border-[#EBF3F7] sm:border-t-0' : ''
                } ${index >= 2 ? 'sm:border-t sm:border-[#EBF3F7] lg:border-t-0' : ''} sm:pr-4`}
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#EBF3F7] text-[#0E7490] flex items-center justify-center sm:mb-6 shrink-0">
                  <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-[16px] sm:text-[17px] font-semibold text-[#0B1F3A] leading-[1.3]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 sm:mt-3 text-[14px] sm:text-[14.5px] leading-[1.6] sm:leading-[1.62] text-[#334E68]">
                    {item.description}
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
