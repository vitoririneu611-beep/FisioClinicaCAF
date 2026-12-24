import { WhatsappIcon } from './WhatsappIcon';

interface FloatingWhatsappButtonProps {
  onClick: () => void;
}

export function FloatingWhatsappButton({ onClick }: FloatingWhatsappButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Falar com a Fisioclinica pelo WhatsApp"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 sm:bottom-6 sm:right-6 z-30 inline-flex items-center justify-center gap-2.5 w-[52px] h-[52px] sm:w-auto sm:h-[54px] sm:px-5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_14px_30px_-8px_rgba(7,22,41,0.42)] active:scale-[0.96] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] focus-visible:ring-offset-2"
    >
      <WhatsappIcon variant="mono" className="w-[26px] h-[26px] sm:w-[22px] sm:h-[22px]" />
      <span className="hidden sm:inline text-[14px] font-semibold tracking-[0.01em] whitespace-nowrap">
        WhatsApp
      </span>
    </button>
  );
}
