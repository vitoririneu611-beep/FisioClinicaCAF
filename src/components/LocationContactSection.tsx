import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import {
  CLINIC_CONFIG,
  isPhoneConfigured,
} from '../config/clinic';
import { WhatsappIcon } from './WhatsappIcon';

interface LocationContactSectionProps {
  onScheduleClick: (context?: string) => void;
  onPhoneClick: () => void;
}

export function LocationContactSection({
  onScheduleClick,
  onPhoneClick,
}: LocationContactSectionProps) {
  const phoneConfigured = isPhoneConfigured();

  return (
    <section id="contato" className="py-14 sm:py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-2xl mb-10 sm:mb-14">
          <p className="text-[13px] font-semibold text-[#0E7490] mb-2.5 sm:mb-3">
            Localização e contato
          </p>
          <h2 className="font-display font-bold text-[#0B1F3A] text-[clamp(1.7rem,3vw,2.6rem)] leading-[1.15] tracking-[-0.02em]">
            Estamos em Cafelândia. Será um prazer receber você.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-10 items-stretch">
          {/* Coluna Esquerda: Informações + Ações + Horários */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-7 sm:gap-8">
            <div className="space-y-6 sm:space-y-7">
              <div className="pb-5 sm:pb-6 border-b border-[#EBF3F7]">
                <p className="font-display text-[15px] font-bold tracking-[0.05em] text-[#0B1F3A] mb-3">
                  {CLINIC_CONFIG.brandName}
                </p>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#0E7490] mt-0.5 shrink-0"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <address className="not-italic text-[15px] sm:text-[15.5px] leading-[1.62] sm:leading-[1.65] text-[#334E68]">
                    <p>{CLINIC_CONFIG.address.street}</p>
                    <p>{CLINIC_CONFIG.address.neighborhood}</p>
                    <p>{CLINIC_CONFIG.address.cityState}</p>
                    <p className="tabular-nums">{CLINIC_CONFIG.address.postalCode}</p>
                  </address>
                </div>
              </div>

              <div className="pb-5 sm:pb-6 border-b border-[#EBF3F7] flex items-start gap-3">
                <Phone
                  className="w-5 h-5 text-[#0E7490] mt-0.5 shrink-0"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[13px] font-medium text-[#627D98]">Telefone</p>
                  <p className="text-[15.5px] font-semibold text-[#0B1F3A] tabular-nums mt-0.5">
                    {phoneConfigured
                      ? CLINIC_CONFIG.phoneDisplay
                      : 'Número em confirmação oficial'}
                  </p>
                  {!phoneConfigured && (
                    <p className="text-[12px] text-[#627D98] mt-1">
                      {CLINIC_CONFIG.phonePlaceholderLabel}
                    </p>
                  )}
                </div>
              </div>

              {/* Ações principais (WhatsApp destacado no mobile) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => onScheduleClick()}
                  className="col-span-2 sm:col-span-1 sm:order-2 min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0B1F3A] text-white text-[14px] sm:text-[13.5px] font-semibold hover:bg-[#102A43] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490]"
                >
                  <WhatsappIcon variant="official" className="w-[18px] h-[18px]" />
                  <span>WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={onPhoneClick}
                  className="sm:order-1 min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#CBD8E3] bg-white text-[#0B1F3A] text-[13.5px] font-semibold hover:border-[#0E7490] hover:text-[#0E7490] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490]"
                >
                  <Phone className="w-4 h-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                  <span>Ligar</span>
                </button>

                <a
                  href={CLINIC_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:order-3 min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#CBD8E3] bg-white text-[#0B1F3A] text-[13.5px] font-semibold hover:border-[#0E7490] hover:text-[#0E7490] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490]"
                >
                  <Navigation className="w-4 h-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                  <span>Como chegar</span>
                </a>
              </div>
            </div>

            {/* Horários de atendimento */}
            <div id="horarios" className="rounded-2xl bg-[#F4F7FA] p-5 sm:p-7">
              <div className="flex items-center gap-2.5 mb-2">
                <Clock className="w-4 h-4 text-[#0E7490] shrink-0" strokeWidth={1.9} aria-hidden="true" />
                <h3 className="font-display text-[16px] font-semibold text-[#0B1F3A]">
                  Horários de atendimento
                </h3>
              </div>
              <p className="text-[13px] leading-[1.55] text-[#486581] mb-4">
                {CLINIC_CONFIG.businessHoursNote}
              </p>

              <dl className="divide-y divide-[#E1EAF0]">
                {CLINIC_CONFIG.businessHours.map((item) => (
                  <div
                    key={item.day}
                    className="py-2.5 flex items-center justify-between gap-4 text-[13.5px]"
                  >
                    <dt className="text-[#334E68] font-medium">{item.day}</dt>
                    <dd
                      className={`tabular-nums ${
                        item.confirmed
                          ? 'text-[#0B1F3A] font-semibold'
                          : 'text-[#627D98] italic'
                      }`}
                    >
                      {item.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Coluna Direita: Google Maps incorporado */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 h-[280px] sm:h-[400px] lg:h-full lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#D8E6EE] bg-[#EBF3F7]">
              <iframe
                title="Localização da Fisioclinica em Cafelândia – PR no Google Maps"
                src={CLINIC_CONFIG.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
                allowFullScreen
              />
            </div>
            <p className="mt-3 text-[12.5px] text-[#627D98] leading-[1.55]">
              Endereço exibido: {CLINIC_CONFIG.address.fullFormatted}.{' '}
              <a
                href={CLINIC_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0E7490] hover:underline font-medium"
              >
                Abrir rota no Google Maps
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
