import { ArrowRight } from 'lucide-react';
import { CLINIC_CONFIG, isWhatsappConfigured } from '../config/clinic';
import { WhatsappIcon } from './WhatsappIcon';

interface WhatsappCtaSectionProps {
  onScheduleClick: (context?: string) => void;
}

export function WhatsappCtaSection({ onScheduleClick }: WhatsappCtaSectionProps) {
  const configured = isWhatsappConfigured();

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-[#0B1F3A] text-white relative overflow-hidden">
      {/* Geometria sutil de fundo representando movimento */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 w-[340px] sm:w-[520px] h-[340px] sm:h-[520px] opacity-[0.07]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <path
          d="M40 320C100 200 180 120 340 90"
          stroke="#2DD4BF"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M40 360C140 280 220 200 360 150"
          stroke="#FFFFFF"
          strokeWidth="12"
          strokeLinecap="round"
        />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="max-w-3xl">
          <p className="text-[13px] font-semibold text-[#2DD4BF] mb-3 sm:mb-4">
            Agendamento pelo WhatsApp
          </p>

          <h2 className="font-display font-bold text-white text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.13] tracking-[-0.02em]">
            Cuide da sua saúde. Estamos aqui para ajudar.
          </h2>

          <p className="mt-4 sm:mt-5 text-[15.5px] sm:text-[18px] leading-[1.65] text-[#CBD8E3] max-w-[54ch]">
            Entre em contato com nossa equipe e consulte informações sobre avaliações e
            atendimentos.
          </p>

          <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={() => onScheduleClick()}
              className="w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-4 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-[14.5px] sm:text-[15px] font-semibold tracking-[0.015em] active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F3A]"
            >
              <WhatsappIcon variant="official" className="w-[22px] h-[22px]" />
              <span>AGENDAR PELO WHATSAPP</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            </button>

            <span className="text-[12.5px] sm:text-[13px] text-[#94B0C2] leading-[1.5]">
              {configured
                ? 'Atendimento via WhatsApp oficial'
                : `WhatsApp em confirmação · ${CLINIC_CONFIG.whatsappPlaceholderLabel}`}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
