import {
  Activity,
  Bone,
  Brain,
  ClipboardCheck,
  Dumbbell,
  HandHeart,
  ShieldPlus,
  Sparkles,
} from 'lucide-react';
import { ClinicService, getConfirmedServices } from '../config/clinic';
import { SafeImage } from './SafeImage';
import { WhatsappIcon } from './WhatsappIcon';

interface ServicesSectionProps {
  onConsultService: (serviceContext: string) => void;
}

const SERVICE_ICONS = {
  'hand-heart': HandHeart,
  'clipboard-check': ClipboardCheck,
  activity: Activity,
  bone: Bone,
  'shield-plus': ShieldPlus,
  brain: Brain,
  dumbbell: Dumbbell,
  sparkles: Sparkles,
} as const;

export function ServicesSection({ onConsultService }: ServicesSectionProps) {
  const services: ClinicService[] = getConfirmedServices();

  return (
    <section id="servicos" className="py-14 sm:py-20 lg:py-28 bg-[#F4F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-2xl mb-10 sm:mb-14">
          <p className="text-[13px] font-semibold text-[#0E7490] mb-2.5 sm:mb-3">
            Serviços
          </p>
          <h2 className="font-display font-bold text-[#0B1F3A] text-[clamp(1.7rem,3vw,2.6rem)] leading-[1.15] tracking-[-0.02em]">
            Como podemos ajudar você?
          </h2>
          <p className="mt-3.5 sm:mt-4 text-[15px] sm:text-[15.5px] leading-[1.65] sm:leading-[1.68] text-[#334E68]">
            Conheça as frentes de atendimento atualmente confirmadas. Para verificar
            disponibilidade e orientações específicas, consulte nossa equipe.
          </p>
        </div>

        {/* Grid assimétrico para os 3 serviços confirmados (expande naturalmente se novas especialidades forem confirmadas) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 items-stretch">
          {services.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon] || Activity;
            return (
              <article
                key={service.id}
                className={`group flex flex-col bg-white rounded-2xl overflow-hidden shadow-[0_12px_36px_-18px_rgba(11,31,58,0.12)] transition-shadow duration-200 hover:shadow-[0_20px_48px_-20px_rgba(11,31,58,0.18)] ${
                  index === 0 && services.length === 3 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                {service.image && (
                  <div className="media-frame relative aspect-[4/3] overflow-hidden bg-[#EBF3F7]">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt || `Imagem ilustrativa de ${service.name}`}
                      loading="lazy"
                      fallbackTitle={service.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="flex flex-col flex-1 p-5 sm:p-7">
                  <div className="flex items-center justify-between gap-4 mb-4 sm:mb-5">
                    <span className="w-10 h-10 rounded-xl bg-[#EBF3F7] text-[#0E7490] inline-flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="text-[12px] font-medium text-[#627D98] tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-[19px] sm:text-[21px] font-semibold text-[#0B1F3A] leading-[1.25]">
                    {service.name}
                  </h3>

                  <p className="mt-2.5 sm:mt-3 text-[14.5px] sm:text-[15px] leading-[1.62] sm:leading-[1.65] text-[#334E68] flex-1">
                    {service.description}
                  </p>

                  <div className="mt-6 sm:mt-7 pt-4 sm:pt-5 border-t border-[#EBF3F7]">
                    <button
                      type="button"
                      onClick={() => onConsultService(service.whatsappContext)}
                      className="w-full min-h-[44px] inline-flex items-center justify-between gap-2 text-[13.5px] font-semibold text-[#0B1F3A] hover:text-[#0E7490] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] rounded-md py-1"
                    >
                      <span>CONSULTAR ATENDIMENTO</span>
                      <WhatsappIcon variant="official" className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-7 sm:mt-9 text-[13px] text-[#486581] leading-[1.6] max-w-3xl">
          Procura uma especialidade específica? Entre em contato com a recepção da Fisioclinica
          para confirmar quais modalidades estão disponíveis no momento. As fotografias acima são
          ilustrativas.
        </p>
      </div>
    </section>
  );
}
