import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../config/clinic';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="duvidas" className="py-14 sm:py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-[13px] font-semibold text-[#0E7490] mb-2.5 sm:mb-3">
              Dúvidas frequentes
            </p>
            <h2 className="font-display font-bold text-[#0B1F3A] text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.15] tracking-[-0.02em]">
              Perguntas sobre o atendimento.
            </h2>
            <p className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[15px] leading-[1.65] sm:leading-[1.68] text-[#334E68]">
              Reunimos orientações iniciais para facilitar seu primeiro contato com a clínica.
              Condições específicas devem ser sempre confirmadas com a recepção.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#D8E6EE]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="border-b border-[#D8E6EE]">
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggle(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      id={`faq-trigger-${item.id}`}
                      className="w-full py-5 sm:py-6 min-h-[56px] flex items-center justify-between gap-4 sm:gap-6 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] rounded-sm"
                    >
                      <span className="font-display text-[16px] sm:text-[18px] font-semibold text-[#0B1F3A] group-hover:text-[#0E7490] transition-colors leading-[1.35]">
                        {item.question}
                      </span>
                      <span
                        className={`w-9 h-9 rounded-full bg-[#F4F7FA] text-[#0B1F3A] inline-flex items-center justify-center shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 bg-[#EBF3F7] text-[#0E7490]' : ''
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${item.id}`}
                    className="accordion-content"
                    data-open={isOpen}
                  >
                    <div className="accordion-inner">
                      <p className="pb-5 sm:pb-6 pr-2 sm:pr-14 text-[14.5px] sm:text-[15.5px] leading-[1.68] sm:leading-[1.7] text-[#334E68]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
