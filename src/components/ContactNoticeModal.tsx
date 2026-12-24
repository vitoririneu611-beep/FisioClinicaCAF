import { useEffect, useState } from 'react';
import { Check, Copy, MapPin, Navigation, Phone, X } from 'lucide-react';
import { CLINIC_CONFIG, buildWhatsappMessage } from '../config/clinic';
import { WhatsappIcon } from './WhatsappIcon';

export type ContactNoticeMode = 'whatsapp' | 'phone';

interface ContactNoticeModalProps {
  isOpen: boolean;
  mode: ContactNoticeMode;
  context?: string;
  onClose: () => void;
}

/**
 * Exibido somente enquanto o número oficial de WhatsApp ou telefone
 * estiver pendente de configuração em src/config/clinic.ts.
 */
export function ContactNoticeModal({
  isOpen,
  mode,
  context,
  onClose,
}: ContactNoticeModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setCopied(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const message = buildWhatsappMessage(context);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-notice-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071629]/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="px-5 sm:px-6 py-4 sm:py-5 bg-[#0B1F3A] text-white flex items-center justify-between gap-4 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            {mode === 'whatsapp' ? (
              <WhatsappIcon variant="official" className="w-6 h-6" />
            ) : (
              <Phone className="w-5 h-5 text-[#2DD4BF] shrink-0" strokeWidth={1.9} />
            )}
            <h2 id="contact-notice-title" className="font-display text-[16px] sm:text-[17px] font-semibold">
              {mode === 'whatsapp'
                ? 'WhatsApp em confirmação'
                : 'Telefone em confirmação'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar aviso"
            className="w-9 h-9 rounded-lg text-white/80 hover:text-white hover:bg-white/10 inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-[15px] leading-[1.65] text-[#334E68]">
            {mode === 'whatsapp'
              ? 'O número oficial de WhatsApp da Fisioclinica ainda está pendente de confirmação e será vinculado em breve para abrir a conversa diretamente.'
              : 'O telefone comercial oficial da Fisioclinica ainda está pendente de confirmação e será exibido aqui assim que validado pela clínica.'}
          </p>

          {mode === 'whatsapp' && (
            <div className="rounded-xl bg-[#F4F7FA] p-4 border border-[#E1EAF0]">
              <p className="text-[12px] font-semibold text-[#0E7490] mb-1.5">
                Mensagem automática preparada
              </p>
              <p className="text-[14px] leading-[1.6] text-[#102A43]">{message}</p>
              <button
                type="button"
                onClick={handleCopyMessage}
                className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0B1F3A] hover:text-[#0E7490] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#0D9488]" />
                    <span>Mensagem copiada</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copiar mensagem</span>
                  </>
                )}
              </button>
            </div>
          )}

          <div className="pt-4 border-t border-[#EBF3F7] flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#0E7490] mt-1 shrink-0" strokeWidth={1.9} />
            <div className="text-[14px] leading-[1.6] text-[#334E68]">
              <p className="font-semibold text-[#0B1F3A]">{CLINIC_CONFIG.displayName}</p>
              <p>{CLINIC_CONFIG.address.street}</p>
              <p>
                {CLINIC_CONFIG.address.neighborhood} · {CLINIC_CONFIG.address.cityState} ·{' '}
                <span className="tabular-nums">{CLINIC_CONFIG.address.postalCode}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <a
              href={CLINIC_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0B1F3A] text-white text-[13.5px] font-semibold hover:bg-[#102A43] transition-colors"
            >
              <Navigation className="w-4 h-4 text-[#2DD4BF]" />
              <span>Como chegar no Maps</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-lg border border-[#CBD8E3] text-[#0B1F3A] text-[13.5px] font-semibold hover:bg-[#F4F7FA] transition-colors cursor-pointer"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
