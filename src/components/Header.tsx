import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../config/clinic';
import { BrandMark } from './BrandMark';
import { WhatsappIcon } from './WhatsappIcon';

interface HeaderProps {
  onScheduleClick: (context?: string) => void;
  onNavigateHome: () => void;
  isPrivacyPage: boolean;
}

export function Header({ onScheduleClick, onNavigateHome, isPrivacyPage }: HeaderProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileOpen(false);
    };
    if (isMobileOpen) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  const handleLinkClick = (href: string) => {
    setIsMobileOpen(false);
    if (isPrivacyPage) {
      onNavigateHome();
      window.setTimeout(() => {
        const target = document.querySelector(href);
        target?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#D8E6EE]/90'
            : 'bg-white/90 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Zona 1: Marca */}
          <a
            href="#inicio"
            onClick={(event) => {
              if (isPrivacyPage) {
                event.preventDefault();
                onNavigateHome();
              }
            }}
            aria-label="Fisioclinica — Ir para o início"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] focus-visible:ring-offset-2 shrink-0"
          >
            <BrandMark variant="dark" />
          </a>

          {/* Zona 2: Navegação principal */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => {
                  if (isPrivacyPage) {
                    event.preventDefault();
                    handleLinkClick(link.href);
                  }
                }}
                className="relative py-1 text-[14px] font-medium text-[#334E68] hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#0E7490] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zona 3: Ação primária */}
          <div className="hidden lg:flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onScheduleClick()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1F3A] text-white text-[13px] font-semibold tracking-[0.02em] hover:bg-[#102A43] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] focus-visible:ring-offset-2"
            >
              <WhatsappIcon variant="official" className="w-[18px] h-[18px]" />
              <span>AGENDAR AVALIAÇÃO</span>
            </button>
          </div>

          {/* Gatilho Menu Mobile */}
          <button
            type="button"
            onClick={() => setIsMobileOpen(true)}
            aria-label="Abrir menu de navegação"
            aria-expanded={isMobileOpen}
            aria-controls="mobile-menu-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0B1F3A] hover:bg-[#F4F7FA] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490]"
          >
            <Menu className="w-5 h-5" strokeWidth={1.8} />
          </button>
        </div>
      </header>

      {/* Drawer Mobile */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          id="mobile-menu-drawer"
        >
          <div
            className="fixed inset-0 bg-[#071629]/45 backdrop-blur-[2px] transition-opacity"
            onClick={() => setIsMobileOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 w-[min(100vw-2rem,340px)] bg-white shadow-2xl flex flex-col justify-between p-5 sm:p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#EBF3F7]">
                <BrandMark variant="dark" />
                <button
                  type="button"
                  onClick={() => setIsMobileOpen(false)}
                  aria-label="Fechar menu"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#334E68] hover:bg-[#F4F7FA] hover:text-[#0B1F3A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490]"
                >
                  <X className="w-5 h-5" strokeWidth={1.8} />
                </button>
              </div>

              <nav className="mt-6 flex flex-col" aria-label="Navegação mobile">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(event) => {
                      if (isPrivacyPage) {
                        event.preventDefault();
                      }
                      handleLinkClick(link.href);
                    }}
                    className="py-3.5 text-[16px] font-medium text-[#102A43] border-b border-[#F4F7FA] hover:text-[#0E7490] transition-colors flex items-center justify-between"
                  >
                    <span>{link.label}</span>
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#EBF3F7] space-y-3">
              <button
                type="button"
                onClick={() => {
                  setIsMobileOpen(false);
                  onScheduleClick();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#0B1F3A] text-white text-[14px] font-semibold tracking-[0.02em] hover:bg-[#102A43] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490]"
              >
                <WhatsappIcon variant="official" className="w-5 h-5" />
                <span>AGENDAR AVALIAÇÃO</span>
              </button>
              <p className="text-[12px] text-[#334E68] text-center">
                Centro · Cafelândia – PR
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
