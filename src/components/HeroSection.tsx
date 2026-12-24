import { ArrowDownRight, MapPin } from 'lucide-react';
import { CLINIC_CONFIG, CLINIC_IMAGES } from '../config/clinic';
import { SafeImage } from './SafeImage';
import { WhatsappIcon } from './WhatsappIcon';

interface HeroSectionProps {
  onScheduleClick: (context?: string) => void;
}

export function HeroSection({ onScheduleClick }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="pt-16 lg:pt-[72px] bg-gradient-to-b from-[#F4F7FA] via-[#F7FAFC] to-white border-b border-[#EBF3F7]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Coluna Esquerda: Texto institucional */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="inline-flex items-center gap-2 text-[13px] font-medium text-[#0E7490] mb-3.5 sm:mb-5">
              <MapPin className="w-4 h-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
              <span>{CLINIC_CONFIG.locationLabel}</span>
            </p>

            <h1 className="font-display font-bold text-[#0B1F3A] text-[clamp(2rem,4.2vw,3.65rem)] leading-[1.1] tracking-[-0.025em] max-w-[17ch]">
              Movimento, cuidado e qualidade de vida.
            </h1>

            <p className="mt-4 sm:mt-6 text-[15.5px] sm:text-[17px] leading-[1.65] sm:leading-[1.68] text-[#334E68] max-w-[50ch]">
              Seu bem-estar merece atenção especializada. Conheça a Fisioclinica e encontre um
              espaço dedicado ao cuidado, à reabilitação e à sua qualidade de vida.
            </p>

            <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-3.5">
              <button
                type="button"
                onClick={() => onScheduleClick()}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 rounded-lg bg-[#0B1F3A] text-white text-[13.5px] sm:text-[14px] font-semibold tracking-[0.015em] hover:bg-[#102A43] active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] focus-visible:ring-offset-2"
              >
                <WhatsappIcon variant="official" className="w-5 h-5" />
                <span>AGENDAR UMA AVALIAÇÃO</span>
              </button>

              <a
                href="#clinica"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-lg border border-[#CBD8E3] bg-white text-[#0B1F3A] text-[13.5px] sm:text-[14px] font-semibold hover:border-[#0E7490] hover:text-[#0E7490] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] focus-visible:ring-offset-2"
              >
                <span>CONHECER A CLÍNICA</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>

            <div className="mt-7 sm:mt-10 pt-5 sm:pt-6 border-t border-[#D8E6EE] flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-y-1.5 sm:gap-x-3.5 sm:gap-y-2 text-[13px] text-[#334E68]">
              <span>Centro de Cafelândia</span>
              <span aria-hidden="true" className="hidden sm:inline text-[#94B0C2]">·</span>
              <span>Atendimento mediante agendamento</span>
              <span aria-hidden="true" className="hidden sm:inline text-[#94B0C2]">·</span>
              <span>Av. Des. Munhoz de Mello, 555</span>
            </div>
          </div>

          {/* Coluna Direita: Fotografia grande editorial */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[500px] rounded-2xl overflow-hidden bg-[#EBF3F7] shadow-[0_24px_60px_-24px_rgba(11,31,58,0.18)]">
              <SafeImage
                src={CLINIC_IMAGES.hero}
                alt="Imagem ilustrativa de um fisioterapeuta orientando um paciente em exercício de mobilidade em clínica moderna"
                loading="eager"
                fetchPriority="high"
                decoding="sync"
                fallbackTitle="Atendimento fisioterapêutico em clínica moderna"
                className="w-full h-full object-cover object-top sm:object-center"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-24 bg-gradient-to-t from-[#071629]/45 via-[#071629]/12 to-transparent" />
              <p className="pointer-events-none absolute bottom-3 right-4 sm:bottom-4 sm:right-5 text-[11px] font-medium text-white/90 tracking-[0.01em]">
                Imagem ilustrativa
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
