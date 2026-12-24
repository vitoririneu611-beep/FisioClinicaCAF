import { Clock, MapPin, Phone } from 'lucide-react';
import {
  CLINIC_CONFIG,
  NAV_LINKS,
  isPhoneConfigured,
  isWhatsappConfigured,
} from '../config/clinic';
import { BrandMark } from './BrandMark';
import { WhatsappIcon } from './WhatsappIcon';

interface FooterProps {
  onScheduleClick: (context?: string) => void;
  onPhoneClick: () => void;
  onOpenPrivacy: () => void;
  onNavigateHome: () => void;
  isPrivacyPage: boolean;
}

export function Footer({
  onScheduleClick,
  onPhoneClick,
  onOpenPrivacy,
  onNavigateHome,
  isPrivacyPage,
}: FooterProps) {
  const currentYear = new Date().getFullYear();
  const phoneConfigured = isPhoneConfigured();
  const whatsappConfigured = isWhatsappConfigured();

  const handleNavClick = (href: string) => {
    if (isPrivacyPage) {
      onNavigateHome();
      window.setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  return (
    <footer className="bg-[#071629] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-12 sm:pt-16 pb-24 sm:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-9 lg:gap-8 pb-12 sm:pb-14 border-b border-white/10">
          {/* Marca */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#inicio"
              onClick={(event) => {
                if (isPrivacyPage) {
                  event.preventDefault();
                  onNavigateHome();
                }
              }}
              aria-label="Fisioclinica — Voltar ao início"
              className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
            >
              <BrandMark variant="light" />
            </a>
            <p className="text-[15px] text-[#CBD8E3] leading-[1.6] max-w-xs">
              {CLINIC_CONFIG.tagline}
            </p>
            <p className="text-[13px] text-[#94B0C2] leading-[1.6] max-w-xs">
              Clínica de fisioterapia no Centro de Cafelândia, Paraná.
            </p>
          </div>

          {/* Navegação */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-[14px] font-semibold text-white mb-4">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#CBD8E3]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(event) => {
                      if (isPrivacyPage) {
                        event.preventDefault();
                        handleNavClick(link.href);
                      }
                    }}
                    className="hover:text-[#2DD4BF] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="hover:text-[#2DD4BF] transition-colors cursor-pointer text-left"
                >
                  Política de Privacidade
                </button>
              </li>
            </ul>
          </div>

          {/* Contato e Endereço */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-[14px] font-semibold text-white mb-4">
              Contato
            </h3>
            <div className="flex items-start gap-2.5 text-[13.5px] text-[#CBD8E3] leading-[1.6]">
              <MapPin className="w-4 h-4 text-[#2DD4BF] mt-0.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
              <address className="not-italic">
                <p>{CLINIC_CONFIG.address.street}</p>
                <p>
                  {CLINIC_CONFIG.address.neighborhood} · {CLINIC_CONFIG.address.cityState}
                </p>
                <p className="tabular-nums">{CLINIC_CONFIG.address.postalCode}</p>
              </address>
            </div>

            <div className="flex items-center gap-2.5 text-[13.5px] text-[#CBD8E3]">
              <Phone className="w-4 h-4 text-[#2DD4BF] shrink-0" strokeWidth={1.8} aria-hidden="true" />
              <button
                type="button"
                onClick={onPhoneClick}
                className="hover:text-[#2DD4BF] transition-colors cursor-pointer text-left tabular-nums"
              >
                {phoneConfigured ? CLINIC_CONFIG.phoneDisplay : 'Telefone a confirmar'}
              </button>
            </div>

            <div className="flex items-center gap-2.5 text-[13.5px] text-[#CBD8E3]">
              <WhatsappIcon variant="official" className="w-[18px] h-[18px]" />
              <button
                type="button"
                onClick={() => onScheduleClick()}
                className="hover:text-[#2DD4BF] transition-colors cursor-pointer text-left py-0.5"
              >
                {whatsappConfigured ? 'WhatsApp oficial' : 'WhatsApp a confirmar'}
              </button>
            </div>
          </div>

          {/* Horários */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-[14px] font-semibold text-white mb-4">
              Horários
            </h3>
            <div className="flex items-start gap-2.5 text-[13.5px] text-[#CBD8E3] leading-[1.6]">
              <Clock className="w-4 h-4 text-[#2DD4BF] mt-0.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
              <p>
                Consulte a recepção para confirmar os dias e horários atualizados de atendimento.
              </p>
            </div>
            <a
              href="#horarios"
              onClick={(event) => {
                if (isPrivacyPage) {
                  event.preventDefault();
                  handleNavClick('#horarios');
                }
              }}
              className="inline-block mt-4 text-[13px] font-medium text-[#2DD4BF] hover:underline"
            >
              Ver quadro de horários
            </a>
          </div>
        </div>

        {/* Faixa legal */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[12.5px] text-[#94B0C2]">
          <p>
            © {currentYear} {CLINIC_CONFIG.displayName}. Todos os direitos reservados.
          </p>
          <p className="leading-[1.5]">
            Este site tem caráter institucional e não coleta dados médicos ou exames.{' '}
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="text-[#CBD8E3] hover:text-[#2DD4BF] underline underline-offset-2 transition-colors cursor-pointer"
            >
              Aviso de Privacidade (LGPD)
            </button>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
