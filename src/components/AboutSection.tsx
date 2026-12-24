import { Compass, HeartHandshake, MapPin } from 'lucide-react';
import { CLINIC_CONFIG, CLINIC_IMAGES } from '../config/clinic';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section id="clinica" className="py-14 sm:py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-stretch">
          {/* Fotografia do ambiente clínico */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[390px] rounded-2xl overflow-hidden bg-[#F4F7FA]">
              <SafeImage
                src={CLINIC_IMAGES.about}
                alt="Imagem ilustrativa de ambiente clínico tranquilo e organizado para atendimento fisioterapêutico"
                loading="lazy"
                fallbackTitle="Ambiente clínico dedicado ao cuidado"
                className="w-full h-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071629]/40 to-transparent" />
              <p className="pointer-events-none absolute bottom-3 left-4 sm:bottom-4 sm:left-5 text-[11px] font-medium text-white/90">
                Imagem ilustrativa de ambiente clínico
              </p>
            </div>
          </div>

          {/* Texto institucional */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4 sm:mb-5">
              {/* Elemento gráfico minimalista de movimento */}
              <svg
                width="36"
                height="16"
                viewBox="0 0 36 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shrink-0"
              >
                <path
                  d="M1 11.5C6.5 3 13 3 18 8C23 13 29.5 13 35 4.5"
                  stroke="#0E7490"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-[13px] font-semibold text-[#0E7490]">
                Sobre a clínica
              </span>
            </div>

            <h2 className="font-display font-bold text-[#0B1F3A] text-[clamp(1.7rem,3vw,2.6rem)] leading-[1.15] tracking-[-0.02em]">
              Um espaço dedicado à sua saúde e bem-estar.
            </h2>

            <p className="mt-4 sm:mt-6 text-[15.5px] sm:text-[17px] leading-[1.68] sm:leading-[1.72] text-[#334E68] max-w-[54ch]">
              A Fisioclinica é uma clínica de fisioterapia localizada no Centro de Cafelândia,
              Paraná. Nosso propósito é proporcionar cuidado e atenção às pessoas que buscam
              acompanhamento fisioterapêutico, reabilitação e mais qualidade de vida.
            </p>

            {/* Pilares institucionais discretos (compactos no mobile) */}
            <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 pt-6 sm:pt-8 border-t border-[#EBF3F7]">
              <div className="flex sm:block items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#0E7490] mt-0.5 sm:mt-0 sm:mb-3 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                <div>
                  <h3 className="font-display text-[15px] font-semibold text-[#0B1F3A]">
                    Acesso central
                  </h3>
                  <p className="mt-1 sm:mt-1.5 text-[13.5px] leading-[1.55] text-[#334E68]">
                    {CLINIC_CONFIG.address.neighborhood}, {CLINIC_CONFIG.address.cityState}.
                  </p>
                </div>
              </div>

              <div className="flex sm:block items-start gap-3.5">
                <HeartHandshake className="w-5 h-5 text-[#0E7490] mt-0.5 sm:mt-0 sm:mb-3 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                <div>
                  <h3 className="font-display text-[15px] font-semibold text-[#0B1F3A]">
                    Escuta atenta
                  </h3>
                  <p className="mt-1 sm:mt-1.5 text-[13.5px] leading-[1.55] text-[#334E68]">
                    Atenção às demandas e ao contexto de cada pessoa.
                  </p>
                </div>
              </div>

              <div className="flex sm:block items-start gap-3.5">
                <Compass className="w-5 h-5 text-[#0E7490] mt-0.5 sm:mt-0 sm:mb-3 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                <div>
                  <h3 className="font-display text-[15px] font-semibold text-[#0B1F3A]">
                    Cuidado responsável
                  </h3>
                  <p className="mt-1 sm:mt-1.5 text-[13.5px] leading-[1.55] text-[#334E68]">
                    Orientação profissional sem promessas irreais.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
